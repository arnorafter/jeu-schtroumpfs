const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('population arrival records the milestone month even when the village clock is stale',()=>{
 const actor={
  faction:'blue',monthIndex:23,pop:15,houses:8,
  people:Array.from({length:15},(_,i)=>({id:`blue-${i+1}`,job:'rest'}))
 };
 const result=E.processPopulationGrowth(actor,24,{name:'Arrivant du mois 24'});
 assert.equal(result.ok,true);
 assert.equal(result.person.arrivalMonth,24);
 assert.equal(actor.people.at(-1).arrivalMonth,24);
});
