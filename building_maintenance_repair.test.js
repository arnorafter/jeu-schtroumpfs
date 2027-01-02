const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('each existing building loses one condition point per month',()=>{
 const actor={pop:0,food:0,wood:50,fibres:50,stone:50,med:0,tools:0,health:100,morale:70,
  houses:2,buildings:{garden:1,workshop:1,watch:0},buildingCondition:{house:100,garden:100,workshop:45},
  people:[]};
 E.monthly(actor,0,'blue',{});
 assert.deepEqual(actor.buildingCondition,{house:99,garden:99,workshop:44});
 assert.equal(actor.buildingCondition.watch,undefined);
});

test('repair restores one building to 100 and charges proportional construction materials',()=>{
 const actor={houses:2,buildings:{garden:1},buildingCondition:{house:99,garden:50},
  wood:20,stone:10,fibres:10};
 const result=E.repairBuilding(actor,'garden');
 assert.equal(result.ok,true);
 assert.deepEqual(result.cost,{wood:3,stone:0,fibres:1});
 assert.equal(actor.buildingCondition.garden,100);
 assert.deepEqual({wood:actor.wood,stone:actor.stone,fibres:actor.fibres},{wood:17,stone:10,fibres:9});
});

test('repair refuses missing buildings and insufficient materials without changing state',()=>{
 const actor={houses:0,buildings:{garden:1},buildingCondition:{garden:0},wood:0,stone:0,fibres:0};
 assert.equal(E.repairBuilding(actor,'house').reason,'building_not_found');
 const result=E.repairBuilding(actor,'garden');
 assert.equal(result.reason,'insufficient_materials');
 assert.equal(actor.buildingCondition.garden,0);
 assert.equal(actor.wood,0);
});
