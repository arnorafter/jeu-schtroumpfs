const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const E=require('./engine.js');
const html=fs.readFileSync('./index.html','utf8');

test('player expedition crew contains one canonical scout per resident identity',()=>{
 const actor={faction:'blue',people:[
  {id:'same-scout',job:'scout',health:100,fatigue:0,skill:3},
  {id:'same-scout',job:'scout',health:100,fatigue:0,skill:3},
  {id:'other-scout',job:'scout',health:100,fatigue:0,skill:2}
 ]};
 const crew=E.availableExpeditionScouts(actor);
 assert.deepEqual(crew.map(p=>p.index),[0,2]);
 assert.equal(actor.people[0].identityConflict,false);
 assert.equal(actor.people[1].identityConflict,true);
 assert.deepEqual(E.auditWorkforceIntegrity(actor).issues.filter(x=>x.code==='duplicate_person_identity').length,1);
});

test('player expedition excludes every copy when a duplicate identity conflicts with a mission reservation',()=>{
 const actor={faction:'blue',people:[
  {id:'mission-scout',job:'scout',missionId:'M1',health:100,fatigue:0,skill:3},
  {id:'mission-scout',job:'scout',health:100,fatigue:0,skill:3},
  {id:'available-scout',job:'scout',health:100,fatigue:0,skill:2}
 ]};
 const crew=E.availableExpeditionScouts(actor);
 assert.deepEqual(crew.map(p=>p.index),[2]);
 assert.equal(actor.people[0].identityConflict,true);
 assert.equal(actor.people[1].identityConflict,true);
});

test('player expedition handler uses the engine-validated unique scout pool',()=>{
 const start=html.indexOf('function expedition(){');
 const end=html.indexOf('function registerPlayerWorldDiscovery',start);
 assert.ok(start>=0&&end>start);
 const handler=html.slice(start,end);
 assert.match(handler,/SmurfEngine\.availableExpeditionScouts\(state\)/);
 assert.doesNotMatch(handler,/state\.people\.map\(\(p,i\)=>\(\{\.\.\.p,index:i\}\)\)\.filter\(p=>p\.job==='scout'/);
});
