const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('building maintenance costs use the defined house and building coefficients',()=>{
 const actor={houses:2,buildings:{garden:1,kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1}};
 const upkeep=E.maintenance(actor);
 assert.equal(upkeep.wood,0.8);
 assert.ok(Math.abs(upkeep.fibres-0.07)<1e-12);
});

test('monthly economy deducts building maintenance once from wood and fibres',()=>{
 const actor={
  faction:'blue',pop:10,houses:2,food:100,wood:20,fibres:20,med:0,tools:0,
  health:100,morale:70,security:50,fatigue:0,
  buildings:{garden:1,kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1}
 };
 const result=E.monthly(actor,0,'blue',{builder:1,gatherer:1});
 assert.equal(result.upkeep.wood,0.8);
 assert.ok(Math.abs(result.upkeep.fibres-0.07)<1e-12);
 assert.ok(Math.abs(actor.wood-(20+0.4+0.45-0.8))<1e-9);
 assert.ok(Math.abs(actor.fibres-(20+0.25-0.07))<1e-9);
});

test('staffed buildings apply their service effects and report their coverage',()=>{
 const actor={
  faction:'blue',pop:10,houses:2,food:100,wood:20,fibres:20,med:10,tools:0,
  health:80,morale:50,security:50,fatigue:0,
  buildings:{garden:1,kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1}
 };
 const result=E.monthly(actor,0,'blue',{
  cook:1,steward:1,artisan:1,healer:1,guard:1
 });
 for(const service of ['kitchen','warehouse','workshop','infirmary','watch'])assert.equal(result.services[service],1);
 assert.equal(result.toolProd,0.25);
 assert.equal(actor.tools,0.25);
 assert.equal(result.medUse,0.05);
 assert.ok(Math.abs(actor.med-10.15)<1e-9);
 assert.equal(actor.morale,51.7);
 assert.equal(actor.health,82);
 assert.equal(actor.security,51.5);
 assert.equal(actor.serviceLast.watch,1);
});
