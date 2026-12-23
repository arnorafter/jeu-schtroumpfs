const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('legacy save migration initializes condition for each existing player building',()=>{
  const original={faction:'blue',buildings:{garden:2,kitchen:1,warehouse:0},people:[],missions:[],animals:[],ai:[]};
  const parsed=E.parseSaveState(JSON.stringify(original));
  assert.equal(parsed.ok,true);
  assert.deepEqual(parsed.state.buildingCondition,{garden:100,kitchen:100,warehouse:100});
  assert.deepEqual(parsed.state.buildings,original.buildings);
});

test('legacy save migration initializes AI building condition independently',()=>{
  const original={people:[],missions:[],animals:[],buildings:{garden:1},ai:[
    {faction:'black',people:[],missions:[],animals:[],buildings:{workshop:2,watchtower:1}},
    {faction:'girls',people:[],missions:[],animals:[],buildings:{garden:3}}
  ]};
  const parsed=E.parseSaveState(JSON.stringify(original));
  assert.equal(parsed.ok,true);
  assert.deepEqual(parsed.state.buildingCondition,{garden:100});
  assert.deepEqual(parsed.state.ai[0].buildingCondition,{workshop:100,watchtower:100});
  assert.deepEqual(parsed.state.ai[1].buildingCondition,{garden:100});
});

test('migration preserves existing condition values and fills only missing buildings',()=>{
  const original={people:[],missions:[],animals:[],buildings:{garden:2,kitchen:1},buildingCondition:{garden:63,legacyBuilding:17},ai:[]};
  const parsed=E.parseSaveState(JSON.stringify(original));
  assert.equal(parsed.ok,true);
  assert.deepEqual(parsed.state.buildingCondition,{garden:63,legacyBuilding:17,kitchen:100});
});

test('building condition migration is idempotent after repeated save and load',()=>{
  const original={people:[],missions:[],animals:[],buildings:{garden:1,kitchen:1},ai:[]};
  const first=E.parseSaveState(JSON.stringify(original));
  assert.equal(first.ok,true);
  const serialized=E.serializeSaveState(first.state);
  assert.equal(serialized.ok,true);
  const second=E.parseSaveState(serialized.serialized);
  assert.equal(second.ok,true);
  assert.deepEqual(second.state.buildingCondition,first.state.buildingCondition);
});
