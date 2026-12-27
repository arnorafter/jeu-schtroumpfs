const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function village(pop=10,job='rest'){
  return {
    faction:'blue',pop,food:100,wood:100,fibres:20,stone:20,med:10,tools:5,
    morale:70,health:100,fatigue:0,security:100,monthIndex:0,
    buildings:{garden:1,infirmary:0,warehouse:0,workshop:0,kitchen:0},
    people:Array.from({length:10},(_,i)=>({
      id:'resident-'+i,job,role:job==='scout'?'scout':null,skill:3,
      health:100,fatigue:0
    }))
  };
}

test('invalid declared population produces zero capacity consistently in AI, manual work, monthly production and missions',()=>{
  const ai=village('not-a-number');
  E.allocateAI(ai);
  assert.equal(ai.people.filter(p=>p.job!=='rest'&&!p.missionId).length,0);

  const manual=village('not-a-number');
  assert.equal(E.assignPerson(manual,'resident-0','gardener').reason,'workforce_capacity');

  const monthly=village('not-a-number','gardener');
  const production=E.monthly(monthly,0,'blue',{});
  assert.equal(Object.values(production.activeJobCounts).reduce((a,b)=>a+b,0),0);

  const expedition=village('not-a-number','scout');
  const result=E.reserveMissionTeam(expedition,{id:'invalid-pop-mission',team:[0]});
  assert.equal(result.ok,false);
  assert.equal(result.reason,'mission_work_cap');
  assert.equal(result.workCap,0);
  assert.equal(result.alreadyOnMission,0);
});

test('numeric-string population uses the same floor 60 percent cap for manual assignments',()=>{
  const actor=village('10');
  const results=Array.from({length:7},(_,i)=>E.assignPerson(actor,'resident-'+i,'gardener'));
  assert.equal(results.filter(r=>r.ok).length,6);
  assert.equal(results[6].ok,false);
  assert.equal(results[6].reason,'workforce_capacity');
});

test('numeric-string population uses the same cap for monthly production and AI allocation',()=>{
  const monthly=village('10','gardener');
  const production=E.monthly(monthly,0,'blue',{});
  const active=Object.values(production.activeJobCounts).reduce((a,b)=>a+b,0);
  assert.equal(active,6);

  const ai=village('10');
  const jobs=E.allocateAI(ai);
  assert.ok(Object.entries(jobs).filter(([job])=>job!=='rest').reduce((sum,[,count])=>sum+count,0)<=6);
});

test('mission reservations share the same cap and count existing expedition members',()=>{
  const actor=village('10','scout');
  const first=E.reserveMissionTeam(actor,{id:'mission-one',team:[0,1,2,3,4,5]});
  assert.equal(first.ok,true);
  assert.equal(first.workCap,6);
  assert.equal(first.alreadyOnMission,0);

  const second=E.reserveMissionTeam(actor,{id:'mission-two',team:[6]});
  assert.equal(second.ok,false);
  assert.equal(second.reason,'mission_work_cap');
  assert.equal(second.workCap,6);
  assert.equal(second.alreadyOnMission,6);
});
