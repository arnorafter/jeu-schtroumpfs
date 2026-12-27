const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('save validation rejects a mission reservation for a missing animal',()=>{
 const state={people:[{id:'p1',missionId:'M1'}],missions:[{id:'M1',team:[0],animalId:'missing-animal'}],animals:[]};
 const result=E.parseSaveState(JSON.stringify(state));
 assert.equal(result.ok,false);
 assert.equal(result.reason,'invalid_workforce_reservations');
 assert.ok(result.issues.some(x=>x.code==='orphan_animal_reservation'&&x.animalId==='missing-animal'));
});

test('save validation rejects an animal whose missionId disagrees with its mission',()=>{
 const state={people:[{id:'p1',missionId:'M1'}],missions:[{id:'M1',team:[0],animalId:'A1'}],animals:[{id:'A1',missionId:'M2'}]};
 const result=E.parseSaveState(JSON.stringify(state));
 assert.equal(result.ok,false);
 assert.ok(result.issues.some(x=>x.code==='animal_mission_id_mismatch'));
});

test('save validation rejects an animal reservation without a matching mission record',()=>{
 const state={people:[],missions:[],animals:[{id:'A1',missionId:'MISSING'}]};
 const result=E.parseSaveState(JSON.stringify(state));
 assert.equal(result.ok,false);
 assert.ok(result.issues.some(x=>x.code==='orphan_animal_reservation'&&x.missionId==='MISSING'));
});

test('save validation rejects duplicate animal identities',()=>{
 const state={people:[],missions:[],animals:[{id:'A1'},{id:'A1'}]};
 const result=E.parseSaveState(JSON.stringify(state));
 assert.equal(result.ok,false);
 assert.ok(result.issues.some(x=>x.code==='duplicate_animal_identity'));
});

test('save validation accepts identical canonical and legacy aliases on one animal',()=>{
 const state={people:[],missions:[],animals:[{id:'A1',animalId:'A1',missionId:null,available:true}]};
 const result=E.parseSaveState(JSON.stringify(state));
 assert.equal(result.ok,true,JSON.stringify(result.issues||result));
});

test('animal records without mission reservations remain valid',()=>{
 const state={people:[],missions:[],animals:[{id:'A1',missionId:null}]};
 assert.equal(E.parseSaveState(JSON.stringify(state)).ok,true);
});

test('save validation rejects collisions across canonical and legacy animal aliases',()=>{
 const state={
  people:[],
  missions:[{id:'M1',team:[],animalId:'A1'}],
  animals:[
   {id:'A1',animalId:'legacy-shared',missionId:'M1',available:false},
   {id:'A2',animalId:'legacy-shared',missionId:null,available:true}
  ]
 };
 const result=E.parseSaveState(JSON.stringify(state));
 assert.equal(result.ok,false);
 assert.ok(result.issues.some(x=>x.code==='duplicate_animal_identity'&&x.animalId==='legacy-shared'));
});
