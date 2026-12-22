const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('audit rejects a mission team member whose resident record has no matching reservation',()=>{
 const state={people:[{id:'p1',missionId:null}],missions:[{id:'M1',team:[0]}],animals:[]};
 const result=E.auditWorkforceIntegrity(state);
 assert.ok(result.issues.some(x=>x.code==='missing_person_reservation_link'&&x.personIndex===0&&x.missionId==='M1'));
});

test('audit rejects a mission animal whose animal record has no matching reservation',()=>{
 const state={people:[],missions:[{id:'M1',team:[],animalId:'A1'}],animals:[{id:'A1',missionId:null,available:true}]};
 const result=E.auditWorkforceIntegrity(state);
 assert.ok(result.issues.some(x=>x.code==='missing_animal_reservation_link'&&x.animalId==='A1'&&x.missionId==='M1'));
});

test('audit rejects a reserved animal still marked available',()=>{
 const state={people:[],missions:[{id:'M1',team:[],animalId:'A1'}],animals:[{id:'A1',missionId:'M1',available:true}]};
 const result=E.auditWorkforceIntegrity(state);
 assert.ok(result.issues.some(x=>x.code==='reserved_animal_available'&&x.animalId==='A1'));
});

test('legacy parser repairs a mission-side-only resident reservation',()=>{
 const state={people:[{id:'p1',job:'rest'}],missions:[{id:'M1',team:[0]}],animals:[]};
 const parsed=E.parseSaveState(JSON.stringify(state));
 assert.equal(parsed.ok,true);
 assert.equal(parsed.state.people[0].missionId,'M1');
 assert.deepEqual(E.auditWorkforceIntegrity(parsed.state).issues,[]);
});

test('legacy parser repairs a resident-side-only mission reservation',()=>{
 const state={people:[{id:'p1',missionId:'M1'}],missions:[{id:'M1',team:[]}],animals:[]};
 const parsed=E.parseSaveState(JSON.stringify(state));
 assert.equal(parsed.ok,true);
 assert.deepEqual(parsed.state.missions[0].team,[0]);
 assert.deepEqual(E.auditWorkforceIntegrity(parsed.state).issues,[]);
});

test('legacy parser repairs a mission-side-only animal reservation and marks it unavailable',()=>{
 const state={people:[],missions:[{id:'M1',team:[],animalId:'A1'}],animals:[{id:'A1',available:true}]};
 const parsed=E.parseSaveState(JSON.stringify(state));
 assert.equal(parsed.ok,true);
 assert.equal(parsed.state.animals[0].missionId,'M1');
 assert.equal(parsed.state.animals[0].available,false);
 assert.deepEqual(E.auditWorkforceIntegrity(parsed.state).issues,[]);
});

test('legacy parser repairs an animal-side-only reservation when the mission is unambiguous',()=>{
 const state={people:[],missions:[{id:'M1',team:[]}],animals:[{id:'A1',missionId:'M1',available:true}]};
 const parsed=E.parseSaveState(JSON.stringify(state));
 assert.equal(parsed.ok,true);
 assert.equal(parsed.state.missions[0].animalId,'A1');
 assert.equal(parsed.state.animals[0].available,false);
 assert.deepEqual(E.auditWorkforceIntegrity(parsed.state).issues,[]);
});

test('legacy parser does not overwrite conflicting resident or animal reservations',()=>{
 const state={
  people:[{id:'p1',missionId:'M2'}],
  missions:[{id:'M1',team:[0]},{id:'M2',team:[]}],
  animals:[{id:'A1',missionId:'M2',available:false}],
  extra:1
 };
 state.missions[0].animalId='A1';
 const parsed=E.parseSaveState(JSON.stringify(state));
 assert.equal(parsed.ok,false);
 assert.equal(parsed.reason,'invalid_workforce_reservations');
 assert.ok(parsed.issues.some(x=>x.code==='mission_id_mismatch'));
 assert.ok(parsed.issues.some(x=>x.code==='animal_mission_id_mismatch'));
});

test('serialization refuses a one-sided reservation until it is normalized',()=>{
 const state={people:[{id:'p1'}],missions:[{id:'M1',team:[0]}],animals:[]};
 const serialized=E.serializeSaveState(state);
 assert.equal(serialized.ok,false);
 assert.equal(serialized.reason,'invalid_workforce_reservations');
});

test('legacy parser migrates one-sided reservations in AI factions too',()=>{
 const state={people:[],missions:[],animals:[],ai:[{
  faction:'black',
  people:[{id:'ai-p1',missionId:null}],
  missions:[{id:'AI-M1',team:[0]}],
  animals:[{id:'AI-A1',available:true}],
  extra:1
 }]};
 state.ai[0].missions[0].animalId='AI-A1';
 const parsed=E.parseSaveState(JSON.stringify(state));
 assert.equal(parsed.ok,true);
 assert.equal(parsed.state.ai[0].people[0].missionId,'AI-M1');
 assert.equal(parsed.state.ai[0].animals[0].missionId,'AI-M1');
 assert.equal(parsed.state.ai[0].animals[0].available,false);
 assert.deepEqual(E.auditWorkforceIntegrity(parsed.state.ai[0]).issues,[]);
});

test('audit rejects a mission animal when the save has no animal collection',()=>{
 const state={people:[],missions:[{id:'M1',team:[],animalId:'A1'}]};
 const result=E.auditWorkforceIntegrity(state);
 assert.ok(result.issues.some(x=>x.code==='orphan_animal_reservation'&&x.animalId==='A1'));
});

test('legacy migration preserves numeric zero when restoring an animal-side-only reservation',()=>{
 const state={people:[],missions:[{id:'M-zero',team:[]}],animals:[{id:0,missionId:'M-zero',available:true}]};
 const parsed=E.parseSaveState(JSON.stringify(state));
 assert.equal(parsed.ok,true);
 assert.equal(parsed.state.missions[0].animalId,0);
 assert.equal(typeof parsed.state.missions[0].animalId,'number');
 assert.equal(parsed.state.animals[0].missionId,'M-zero');
 assert.equal(parsed.state.animals[0].available,false);
 assert.deepEqual(E.auditWorkforceIntegrity(parsed.state).issues,[]);
});
