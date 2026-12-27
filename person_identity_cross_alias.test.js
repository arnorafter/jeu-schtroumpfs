const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('save validation rejects a legacy resident alias shared by distinct canonical identities',()=>{
  const state={people:[
    {id:'resident-canonical-a',personId:'resident-legacy-shared',job:'rest'},
    {id:'resident-canonical-b',personId:'resident-legacy-shared',job:'rest'}
  ],missions:[],animals:[]};
  const result=E.serializeSaveState(state);
  assert.equal(result.ok,false);
  assert.equal(result.reason,'invalid_workforce_reservations');
  assert.ok(result.issues.some(issue=>issue.code==='duplicate_person_identity'
    &&issue.personId==='resident-legacy-shared'&&issue.firstIndex===0&&issue.index===1));
});

test('save validation deduplicates identical canonical and legacy aliases on one resident',()=>{
  const state={people:[{id:'resident-same',personId:'resident-same',job:'rest'}],missions:[],animals:[]};
  const result=E.serializeSaveState(state);
  assert.equal(result.ok,true);
});

test('monthly allocation quarantines every resident involved in a cross-alias collision',()=>{
  const actor={faction:'blue',pop:4,food:100,wood:50,people:[
    {id:'resident-a',personId:'legacy-shared',job:'gardener',skill:3,health:100,fatigue:0},
    {id:'resident-b',personId:'legacy-shared',job:'gatherer',skill:3,health:100,fatigue:0},
    {id:'resident-clean',job:'rest',skill:2,health:100,fatigue:0}
  ]};
  E.allocateAI(actor);
  assert.equal(actor.people[0].identityConflict,true);
  assert.equal(actor.people[1].identityConflict,true);
  assert.equal(actor.people[0].job,'rest');
  assert.equal(actor.people[1].job,'rest');
  assert.equal(actor.people[2].identityConflict,false);
});

test('manual assignment by a shared legacy alias cannot choose an arbitrary resident',()=>{
  const actor={faction:'blue',pop:4,people:[
    {id:'resident-a',personId:'legacy-shared',job:'rest',skill:3,health:100,fatigue:0},
    {id:'resident-b',personId:'legacy-shared',job:'rest',skill:3,health:100,fatigue:0}
  ]};
  const before=JSON.stringify(actor);
  const result=E.assignPerson(actor,'legacy-shared','gardener');
  assert.equal(result.ok,false);
  assert.equal(result.reason,'duplicate_identity');
  assert.equal(JSON.stringify(actor),before);
});

test('manual assignment accepts a unique legacy alias without replacing the canonical identity',()=>{
  const person={id:'resident-canonical',personId:'resident-legacy',job:'rest',skill:3,health:100,fatigue:0};
  const actor={faction:'blue',pop:2,people:[person]};
  const result=E.assignPerson(actor,'resident-legacy','gardener');
  assert.equal(result.ok,true);
  assert.equal(result.person,person);
  assert.equal(person.id,'resident-canonical');
  assert.equal(person.personId,'resident-legacy');
  assert.equal(person.job,'gardener');
});
