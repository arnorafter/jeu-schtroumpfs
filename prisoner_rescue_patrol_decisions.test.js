const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function mission(){
  return {id:'rescue-4-1',kind:'prisoner_rescue',status:'awaiting_patrol_decision',
    remaining:0,team:[0,1],prisonerId:'captif-1',targetFaction:'black'};
}

test('rescue patrol can record the camouflage choice without inventing a success probability',()=>{
  const m=mission();
  const result=E.chooseRescuePatrolTactic(m,'hide',8);
  assert.equal(result.ok,true);
  assert.equal(m.rescueTactic,'hide');
  assert.equal(m.rescueTacticLabel,'Se cacher');
  assert.equal(m.tacticChosenMonth,8);
  assert.equal(m.status,'awaiting_resolution');
  assert.equal(m.retreating,false);
});

test('rescue patrol can record the opening choice without inventing a success probability',()=>{
  const m=mission();
  const result=E.chooseRescuePatrolTactic(m,'opening',9);
  assert.equal(result.ok,true);
  assert.equal(m.rescueTactic,'opening');
  assert.equal(m.rescueTacticLabel,'Profiter d’une ouverture');
  assert.equal(m.status,'awaiting_resolution');
});

test('rescue patrol retreat is recorded as a one-month return and does not release the captive',()=>{
  const m=mission();
  const result=E.chooseRescuePatrolTactic(m,'retreat',10);
  assert.equal(result.ok,true);
  assert.equal(m.status,'retreating');
  assert.equal(m.remaining,1);
  assert.equal(m.retreating,true);
  assert.equal(m.prisonerId,'captif-1');
});

test('invalid or duplicate rescue patrol decisions do not alter the mission',()=>{
  const m=mission();
  const before=JSON.stringify(m);
  assert.deepEqual(E.chooseRescuePatrolTactic(m,'fight',11),{ok:false,reason:'invalid_choice'});
  assert.equal(JSON.stringify(m),before);
  E.chooseRescuePatrolTactic(m,'hide',11);
  const chosen=JSON.stringify(m);
  assert.deepEqual(E.chooseRescuePatrolTactic(m,'opening',12),{ok:false,reason:'no_patrol_decision'});
  assert.equal(JSON.stringify(m),chosen);
});
