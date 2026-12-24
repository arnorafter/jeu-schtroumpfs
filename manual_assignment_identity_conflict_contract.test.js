const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function actor(people){
  return {pop:people.length,monthIndex:4,people,research:{projects:[]}};
}

test('manual assignment accepts the canonical record and quarantines its duplicate',()=>{
  const a=actor([
    {id:'P1',job:'rest',fatigue:0,health:100,skill:1},
    {id:'P1',job:'rest',fatigue:0,health:100,skill:1}
  ]);
  const canonical=E.assignPerson(a,0,'gardener');
  assert.equal(canonical.ok,true);
  assert.equal(a.people[0].job,'gardener');
  assert.equal(a.people[1].identityConflict,true);
  const duplicate=E.assignPerson(a,1,'builder');
  assert.equal(duplicate.ok,false);
  assert.equal(duplicate.reason,'duplicate_identity');
  assert.equal(a.people[1].job,'rest');
});

test('manual assignment quarantines every copy when duplicate identity conflicts with a mission',()=>{
  const a=actor([
    {id:'P2',job:'rest',missionId:'M1',fatigue:0,health:100,skill:1},
    {id:'P2',job:'rest',fatigue:0,health:100,skill:1}
  ]);
  const result=E.assignPerson(a,1,'gardener');
  assert.equal(result.ok,false);
  assert.equal(result.reason,'duplicate_identity');
  assert.equal(a.people[0].identityConflict,true);
  assert.equal(a.people[1].identityConflict,true);
  assert.equal(a.people[1].job,'rest');
});
