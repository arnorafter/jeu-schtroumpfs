const test=require('node:test');
const assert=require('node:assert/strict');
const engine=require('../engine.js');

function village(){
  const jobs=['gardener','gatherer','builder','healer','scout','cook','artisan','steward','guard','rest','rest','rest','rest','rest','rest'];
  return {
    faction:'blue',pop:15,food:500,wood:100,fibres:100,stone:50,med:60,tools:20,
    morale:70,health:100,fatigue:0,monthIndex:0,
    buildings:{kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1},
    people:jobs.map((job,i)=>({
      id:'resident-'+i,job,skill:3,health:100,fatigue:(i%5)*4,
      traits:i===0?['diligent']:i===1?['curious']:[],
      ...(i===2?{injuryMonths:3,healthStatus:'injured'}:{}),
      ...(i===3?{illnessMonths:4,healthStatus:'ill'}:{}),
      ...(i===14?{missionId:'mission-1'}:{})
    }))
  };
}

test('50-year individual fatigue and rotation simulation preserves monthly workforce invariants',()=>{
  const actor=village();
  let observedRecovery=false;
  for(let month=0;month<600;month++){
    actor.monthIndex=month;
    const fatigueBefore=new Map(actor.people.map(p=>[p.id,p.fatigue]));
    const result=engine.monthly(actor,month%12,'blue',{});
    const active=Object.values(result.activeJobCounts).reduce((sum,n)=>sum+n,0);
    const missionWorkers=actor.people.filter(p=>p.missionId).length;
    assert.ok(active+missionWorkers<=Math.floor(actor.pop*.6),`workforce cap including expedition members exceeded at month ${month}: ${active}+${missionWorkers}`);
    assert.equal(actor.people.length,15);
    for(const person of actor.people){
      assert.ok(person.fatigue>=0&&person.fatigue<=100,`fatigue out of bounds at month ${month} for ${person.id}`);
      assert.ok(person.health>=0&&person.health<=100,`health out of bounds at month ${month} for ${person.id}`);
      if(fatigueBefore.get(person.id)>=50&&person.fatigue<fatigueBefore.get(person.id)) observedRecovery=true;
    }
    assert.equal(new Set(actor.people.map(p=>p.id)).size,15,'resident identities must remain unique');
  }
  assert.ok(observedRecovery,'rotation must produce measurable recovery for a resident previously at 50+ fatigue');
});

test('injury and health gates affect active work eligibility without changing validated thresholds',()=>{
  const injured={id:'injured',job:'builder',health:80,fatigue:20,injuryMonths:1};
  const lowHealth={id:'low-health',job:'gardener',health:49,fatigue:20};
  const exhausted={id:'exhausted',job:'cook',health:80,fatigue:89};
  const fit={id:'fit',job:'builder',health:50,fatigue:88};
  assert.equal(engine.canWork(injured),false);
  assert.equal(engine.canWork(lowHealth),false);
  assert.equal(engine.canWork(exhausted),false);
  assert.equal(engine.canWork(fit),true);
});

test('personality, health and illness modifiers remain bounded and deterministic',()=>{
  const base={skill:3,health:100,traits:[]};
  const diligent={...base,traits:['diligent']};
  const sick={...base,illnessMonths:2};
  assert.ok(engine.personWorkFactor(diligent,'gardener')>engine.personWorkFactor(base,'gardener'));
  assert.equal(engine.illnessWorkFactor(sick),.85);
  assert.equal(engine.healthFactor(49),.7);
  assert.equal(engine.healthFactor(25),.7);
  assert.equal(engine.healthFactor(24),0);
});
