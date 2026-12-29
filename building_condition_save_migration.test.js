const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('legacy save migration initializes condition for each existing player building',()=>{
  const original={faction:'blue',buildings:{garden:2,kitchen:1,warehouse:0},people:[],missions:[],animals:[],ai:[]};
  const parsed=E.parseSaveState(JSON.stringify(original));
  assert.equal(parsed.ok,true);
  assert.deepEqual(parsed.state.buildingCondition,{garden:100,kitchen:100});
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

test('building condition survives the real local-storage write and reload path',()=>{
  let stored=null;
  const storage={
    getItem(){return stored;},
    setItem(key,value){stored=value;}
  };
  const state={
    faction:'blue',year:1,month:0,people:[],missions:[],animals:[],
    buildings:{garden:1,kitchen:1},buildingCondition:{garden:74,kitchen:100},
    ai:[{
      faction:'black',people:[],missions:[],animals:[],
      buildings:{garden:1,workshop:1},buildingCondition:{garden:52,workshop:88}
    }],
    eventQueue:[],pendingEvent:null
  };
  const written=E.writeSaveToStorage(()=>storage,state);
  assert.equal(written.ok,true);
  const loaded=E.readSaveFromStorage(()=>storage);
  assert.equal(loaded.ok,true);
  assert.deepEqual(loaded.state.buildingCondition,state.buildingCondition);
  assert.deepEqual(loaded.state.ai[0].buildingCondition,state.ai[0].buildingCondition);
});

test('legacy save loaded through local storage receives condition defaults without losing game data',()=>{
  let stored=JSON.stringify({
    faction:'blue',year:3,month:4,food:57,people:[],missions:[],animals:[],
    buildings:{garden:2,kitchen:1},
    ai:[{faction:'black',people:[],missions:[],animals:[],buildings:{workshop:1}}],
    eventQueue:[],pendingEvent:null
  });
  const storage={getItem(){return stored;},setItem(key,value){stored=value;}};
  const loaded=E.readSaveFromStorage(()=>storage);
  assert.equal(loaded.ok,true);
  assert.deepEqual(loaded.state.buildingCondition,{garden:100,kitchen:100});
  assert.deepEqual(loaded.state.ai[0].buildingCondition,{workshop:100});
  assert.equal(loaded.state.year,3);
  assert.equal(loaded.state.month,4);
  assert.equal(loaded.state.food,57);
});


test('migration does not create condition records for buildings at level zero',()=>{
  const original={people:[],missions:[],animals:[],buildings:{garden:2,warehouse:0,workshop:'0'},ai:[]};
  const parsed=E.parseSaveState(JSON.stringify(original));
  assert.equal(parsed.ok,true);
  assert.deepEqual(parsed.state.buildingCondition,{garden:100});
});

test('explicit condition records are preserved even when the building level is zero',()=>{
  const original={people:[],missions:[],animals:[],buildings:{warehouse:0},buildingCondition:{warehouse:41},ai:[]};
  const parsed=E.parseSaveState(JSON.stringify(original));
  assert.equal(parsed.ok,true);
  assert.deepEqual(parsed.state.buildingCondition,{warehouse:41});
});


test('parser rejects malformed player building condition instead of silently discarding it',()=>{
  const parsed=E.parseSaveState(JSON.stringify({people:[],missions:[],animals:[],buildings:{garden:1},buildingCondition:[100],ai:[]}));
  assert.equal(parsed.ok,false);
  assert.equal(parsed.reason,'invalid_building_condition');
});

test('parser rejects malformed AI building condition instead of silently discarding it',()=>{
  const parsed=E.parseSaveState(JSON.stringify({people:[],missions:[],animals:[],buildings:{garden:1},ai:[{people:[],missions:[],animals:[],buildings:{workshop:1},buildingCondition:null}]}));
  assert.equal(parsed.ok,false);
  assert.equal(parsed.reason,'invalid_ai_building_condition');
});

test('parser rejects non-numeric player building condition entries',()=>{
  const parsed=E.parseSaveState(JSON.stringify({people:[],missions:[],animals:[],buildings:{garden:1},buildingCondition:{garden:'74'},ai:[]}));
  assert.equal(parsed.ok,false);
  assert.equal(parsed.reason,'invalid_building_condition');
});

test('parser rejects non-finite or non-numeric AI building condition entries',()=>{
  const parsed=E.parseSaveState(JSON.stringify({people:[],missions:[],animals:[],buildings:{garden:1},ai:[{people:[],missions:[],animals:[],buildings:{workshop:1},buildingCondition:{workshop:null}}]}));
  assert.equal(parsed.ok,false);
  assert.equal(parsed.reason,'invalid_ai_building_condition');
});

test('parser rejects building condition below zero or above one hundred',()=>{
  for(const value of [-0.01,100.01]){
    const parsed=E.parseSaveState(JSON.stringify({people:[],missions:[],animals:[],buildings:{garden:1},buildingCondition:{garden:value},ai:[]}));
    assert.equal(parsed.ok,false);
    assert.equal(parsed.reason,'invalid_building_condition');
  }
});

test('parser rejects out-of-range AI building condition independently',()=>{
  for(const value of [-1,101]){
    const parsed=E.parseSaveState(JSON.stringify({people:[],missions:[],animals:[],buildings:{garden:1},ai:[{people:[],missions:[],animals:[],buildings:{workshop:1},buildingCondition:{workshop:value}}]}));
    assert.equal(parsed.ok,false);
    assert.equal(parsed.reason,'invalid_ai_building_condition');
  }
});


test('multi-level gardens and their condition survive player and AI save/reload without level loss',()=>{
  const state={
    faction:'blue',year:4,month:7,people:[],missions:[],animals:[],
    buildings:{garden:4,kitchen:1,warehouse:1},
    buildingCondition:{garden:67,kitchen:100,warehouse:92},
    ai:[{
      faction:'black',people:[],missions:[],animals:[],
      buildings:{garden:3,workshop:1},
      buildingCondition:{garden:81,workshop:100}
    },{
      faction:'girls',people:[],missions:[],animals:[],
      buildings:{garden:2},
      buildingCondition:{garden:56}
    }],
    eventQueue:[],pendingEvent:null
  };
  let stored=null;
  const storage={getItem(){return stored;},setItem(key,value){stored=value;}};
  const written=E.writeSaveToStorage(()=>storage,state);
  assert.equal(written.ok,true);
  const loaded=E.readSaveFromStorage(()=>storage);
  assert.equal(loaded.ok,true);
  assert.equal(loaded.state.buildings.garden,4);
  assert.equal(loaded.state.ai[0].buildings.garden,3);
  assert.equal(loaded.state.ai[1].buildings.garden,2);
  assert.deepEqual(loaded.state.buildingCondition,state.buildingCondition);
  assert.deepEqual(loaded.state.ai.map(f=>f.buildingCondition),state.ai.map(f=>f.buildingCondition));
});


test('serializer rejects invalid player building condition before a save can be written',()=>{
  for(const value of [null,[],{garden:'74'},{garden:-1},{garden:101},{garden:NaN}]){
    const result=E.serializeSaveState({people:[],missions:[],buildings:{garden:1},buildingCondition:value,ai:[]});
    assert.equal(result.ok,false);
    assert.equal(result.reason,'invalid_building_condition');
  }
});

test('serializer rejects invalid AI building condition before a save can be written',()=>{
  for(const value of [null,[],{garden:'74'},{garden:-1},{garden:101},{garden:Infinity}]){
    const result=E.serializeSaveState({people:[],missions:[],buildings:{garden:1},ai:[{people:[],missions:[],buildings:{garden:1},buildingCondition:value}]});
    assert.equal(result.ok,false);
    assert.equal(result.reason,'invalid_ai_building_condition');
  }
});

test('invalid building condition never overwrites an existing local save',()=>{
  let stored='previous-valid-save';
  const storage={getItem(){return stored;},setItem(key,value){stored=value;}};
  const result=E.writeSaveToStorage(()=>storage,{people:[],missions:[],buildings:{garden:1},buildingCondition:{garden:101},ai:[]});
  assert.equal(result.ok,false);
  assert.equal(result.reason,'invalid_building_condition');
  assert.equal(stored,'previous-valid-save');
});
