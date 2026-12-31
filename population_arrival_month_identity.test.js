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

test('addResident honors an explicit arrival month and preserves the legacy clock fallback',()=>{
 const actor={faction:'blue',monthIndex:31,pop:1,houses:2,people:[{id:'blue-1',job:'rest'}]};
 const explicit=E.addResident(actor,{id:'blue-explicit',name:'Arrivant explicite',arrivalMonth:24});
 assert.equal(explicit.ok,true);
 assert.equal(explicit.person.arrivalMonth,24);
 const legacy=E.addResident(actor,{id:'blue-legacy',name:'Arrivant historique'});
 assert.equal(legacy.ok,true);
 assert.equal(legacy.person.arrivalMonth,31);
});
