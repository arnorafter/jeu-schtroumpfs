const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('a pending population arrival is welcomed after the AI completes a mushroom house',()=>{
 const actor={
  faction:'blue',monthIndex:24,pop:16,houses:8,food:500,wood:100,stone:20,fibres:100,tools:40,
  health:100,security:80,buildings:{garden:1,workshop:1,infirmary:1,watch:1,kitchen:1,warehouse:1},
  people:Array.from({length:16},(_,i)=>({id:`blue-${i+1}`,name:`Habitant ${i+1}`,job:'rest',health:100,fatigue:0,skill:2})),
  animals:[],construction:null,pendingPopulationArrival:false
 };

 const waiting=E.processPopulationGrowth(actor,24,{name:'Arrivant attendu'});
 assert.equal(waiting.reason,'housing_full');
 assert.equal(waiting.pending,true);
 assert.equal(actor.pop,16);
 assert.equal(actor.people.length,16);

 const started=E.startAIConstruction(actor);
 assert.equal(started.started,true);
 assert.equal(started.id,'house');
 assert.deepEqual(started.cost,{wood:8,stone:0,fibres:4});
 assert.equal(started.duration,2);
 assert.equal(actor.houses,8);

 for(let month=25;month<=26;month++){
  const jobs=E.allocateAI(actor);
  const monthly=E.monthly(actor,(month-1)%12,'blue',jobs,true);
  const activeBuilders=monthly.activeJobCounts?.builder??jobs.builder??0;
  const advanced=E.advanceAIConstruction(actor,activeBuilders);
  assert.equal(advanced.advanced,true,`house construction advances in month ${month}`);
 }
 assert.equal(actor.houses,9);
 assert.equal(actor.construction,null);

 const arrived=E.processPopulationGrowth(actor,27,{name:'Arrivant attendu'});
 assert.equal(arrived.ok,true);
 assert.equal(arrived.person.name,'Arrivant attendu');
 assert.equal(actor.pop,17);
 assert.equal(actor.people.length,17);
 assert.equal(actor.pendingPopulationArrival,false);
 assert.equal(actor.pop<=actor.houses*2,true);
});
