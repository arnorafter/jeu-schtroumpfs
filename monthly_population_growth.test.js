const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function village(faction='blue',overrides={}){
 const people=Array.from({length:15},(_,i)=>({id:`${faction}-${i+1}`,name:`Habitant ${i+1}`,job:'rest',health:100,fatigue:0,skill:2}));
 return {faction,monthIndex:24,pop:15,houses:8,people,pendingPopulationArrival:false,...overrides};
}

test('population growth does not create an arrival before the 24-month milestone',()=>{
 const actor=village();
 const result=E.processPopulationGrowth(actor,23,{name:'Timide'});
 assert.equal(result.reason,'not_due');
 assert.equal(actor.people.length,15);
 assert.equal(actor.pendingPopulationArrival,false);
});

test('each 24-month milestone adds one resident when housing is available',()=>{
 const actor=village();
 const result=E.processPopulationGrowth(actor,24,{name:'Timide',skill:1});
 assert.equal(result.ok,true);
 assert.equal(actor.pop,16);
 assert.equal(actor.people.length,16);
 assert.equal(result.person.name,'Timide');
 assert.equal(result.person.arrivalMonth,24);
 assert.equal(result.person.job,'rest');
 assert.equal(actor.pendingPopulationArrival,false);
});

test('an arrival waits when housing is full and joins as soon as a place becomes available',()=>{
 const actor=village('black',{houses:7});
 const waiting=E.processPopulationGrowth(actor,24,{name:'Habitant attendu'});
 assert.equal(waiting.reason,'housing_full');
 assert.equal(waiting.pending,true);
 assert.equal(actor.pop,15);
 assert.equal(actor.people.length,15);
 assert.equal(actor.pendingPopulationArrival,true);
 actor.houses=8;
 const arrived=E.processPopulationGrowth(actor,25,{name:'Habitant attendu'});
 assert.equal(arrived.ok,true);
 assert.equal(arrived.person.name,'Habitant attendu');
 assert.equal(actor.pop,16);
 assert.equal(actor.pendingPopulationArrival,false);
});

test('a pending arrival is retained through multiple months without available housing',()=>{
 const actor=village('girls',{houses:7});
 assert.equal(E.processPopulationGrowth(actor,24).pending,true);
 assert.equal(E.processPopulationGrowth(actor,25).pending,true);
 assert.equal(E.processPopulationGrowth(actor,26).pending,true);
 assert.equal(actor.people.length,15);
 actor.houses=9;
 const arrived=E.processPopulationGrowth(actor,27,{name:'Arrivée différée'});
 assert.equal(arrived.ok,true);
 assert.equal(actor.people.length,16);
 assert.equal(actor.pop,16);
});

test('population growth stops at 25 residents even when a new milestone is reached',()=>{
 const people=Array.from({length:25},(_,i)=>({id:`blue-${i+1}`,job:'rest'}));
 const actor=village('blue',{people,pop:25,houses:20});
 const result=E.processPopulationGrowth(actor,24);
 assert.equal(result.reason,'population_limit');
 assert.equal(actor.people.length,25);
 assert.equal(actor.pop,25);
 assert.equal(actor.pendingPopulationArrival,false);
});

test('three factions use the same arrival cadence and generate unique resident identities',()=>{
 for(const faction of ['blue','black','girls']){
  const actor=village(faction,{houses:20});
  const first=E.processPopulationGrowth(actor,24);
  const second=E.processPopulationGrowth(actor,48);
  assert.equal(first.ok,true,faction);
  assert.equal(second.ok,true,faction);
  assert.equal(actor.people.length,17,faction);
  assert.notEqual(first.person.id,second.person.id,faction);
  assert.equal(new Set(actor.people.map(p=>p.id)).size,17,faction);
 }
});

test('three factions complete a 600-month autonomous population-growth campaign without exceeding housing or the population limit',()=>{
 for(const faction of ['blue','black','girls']){
  const actor=village(faction,{houses:13,food:120,wood:500,fibres:300,monthIndex:0});
  let arrivals=0;
  for(let month=1;month<=600;month++){
   actor.monthIndex=month;
   const jobs=E.allocateAI(actor);
   E.monthly(actor,(month-1)%12,faction,jobs,true);
   const result=E.processPopulationGrowth(actor,month,{name:`Habitant ${month}`,skill:2});
   if(result.ok)arrivals++;
   assert.ok(actor.pop<=25,faction+` population limit at month ${month}`);
   assert.ok(actor.pop<=actor.houses*2,faction+` housing capacity at month ${month}`);
  }
  assert.equal(arrivals,10,faction);
  assert.equal(actor.pop,25,faction);
  assert.equal(actor.people.length,25,faction);
  assert.equal(actor.pendingPopulationArrival,false,faction);
 }
});
