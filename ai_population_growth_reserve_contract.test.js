const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function village({houses=6,food=15}={}){
 return {faction:'blue',pop:10,houses,food,animals:[],
  people:Array.from({length:10},(_,i)=>({id:`blue-${i+1}`,name:`Habitant ${i+1}`}))};
}

test('AI population arrival waits until the food safety reserve can support growth',()=>{
 const actor=village({food:14.99});
 const blocked=E.processPopulationGrowth(actor,24,{id:'arrival-24'},{requireFoodReserve:true});
 assert.equal(blocked.ok,false);
 assert.equal(blocked.reason,'food_reserve');
 assert.equal(blocked.pending,true);
 assert.equal(actor.pop,10);
 assert.equal(actor.people.length,10);
 assert.equal(actor.pendingPopulationArrival,true);
 actor.food=15;
 const arrived=E.processPopulationGrowth(actor,25,{id:'arrival-24'},{requireFoodReserve:true});
 assert.equal(arrived.ok,true);
 assert.equal(actor.pop,11);
 assert.equal(actor.people.length,11);
 assert.equal(actor.pendingPopulationArrival,false);
});

test('AI population arrival never bypasses the existing two-residents-per-house limit',()=>{
 const actor=village({houses:5,food:100});
 const result=E.processPopulationGrowth(actor,24,{id:'arrival-24'},{requireFoodReserve:true});
 assert.equal(result.ok,false);
 assert.equal(result.reason,'housing_full');
 assert.equal(actor.pop,10);
 assert.equal(actor.people.length,10);
 assert.equal(actor.pendingPopulationArrival,true);
});

test('player population growth keeps its existing behavior when no AI reserve option is supplied',()=>{
 const actor=village({food:0});
 const result=E.processPopulationGrowth(actor,24,{id:'player-arrival'});
 assert.equal(result.ok,true);
 assert.equal(actor.pop,11);
});
