const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');
function village(faction){
  return {faction,pop:10,people:[],diplomaticContacts:[],missions:[],missionCooldown:0};
}
test('sabotage planning accepts only the three documented operation types against a known faction',()=>{
  const actor=village('blue'),target=village('black');
  assert.deepEqual(E.AI_SABOTAGE_OPERATIONS,['delay_production','disrupt_construction','divert_expedition']);
  assert.equal(E.startAISabotageMission(actor,target,'delay_production').reason,'target_not_known');
  actor.diplomaticContacts=['black'];
  const result=E.startAISabotageMission(actor,target,'delay_production',7);
  assert.equal(result.ok,true);
  assert.equal(result.mission.kind,'sabotage');
  assert.equal(result.mission.operation,'delay_production');
  assert.equal(result.mission.status,'awaiting_resolution');
  assert.equal(E.startAISabotageMission(actor,target,'disrupt_construction').reason,'busy_or_cooldown');
});
test('sabotage planning rejects unsupported operations without changing the village',()=>{
  const actor=village('blue'),target=village('black');
  actor.diplomaticContacts=['black'];
  const result=E.startAISabotageMission(actor,target,'destroy_village',3);
  assert.equal(result.ok,false);
  assert.equal(result.reason,'invalid_operation');
  assert.equal(actor.missions.length,0);
});

test('monthly mission tick keeps sabotage pending and never grants expedition rewards',()=>{
  const actor=village('blue'),target=village('black');
  actor.diplomaticContacts=['black'];
  const started=E.startAISabotageMission(actor,target,'disrupt_construction',7);
  const tick=E.advanceAIMissions(actor,{monthIndex:8,factions:[actor,target],seed:5},()=>0.99);
  assert.equal(tick.completed.some(x=>x.mission===started.mission&&x.pending===true),true);
  assert.equal(actor.missions.includes(started.mission),true);
  assert.equal(started.mission.status,'awaiting_resolution');
  assert.equal(actor.expeditionsReturned||0,0);
});

test('monthly tick cancels a corrupted sabotage order without expedition rewards',()=>{
  const actor=village('blue'),target=village('black');
  actor.diplomaticContacts=['black'];
  const started=E.startAISabotageMission(actor,target,'disrupt_construction',7);
  started.mission.operation='destroy_village';
  const tick=E.advanceAIMissions(actor,{monthIndex:8,factions:[actor,target],seed:5},()=>0.99);
  assert.equal(tick.completed.some(x=>x.mission===started.mission&&x.cancelled===true&&x.reason==='invalid_sabotage_order'),true);
  assert.equal(actor.missions.includes(started.mission),false);
  assert.equal(actor.expeditionsReturned||0,0);
});

test('explicit sabotage success is recorded on the target and removes the active order',()=>{
  const actor=village('blue'),target=village('black');
  actor.diplomaticContacts=['black'];
  const started=E.startAISabotageMission(actor,target,'delay_production',7);
  const tick=E.advanceAIMissions(actor,{monthIndex:8,factions:[actor,target],sabotageOutcomes:{[started.mission.id]:'success'}},()=>0.99);
  assert.equal(tick.completed.some(x=>x.mission===started.mission&&x.sabotage?.outcome==='success'),true);
  assert.equal(actor.missions.includes(started.mission),false);
  assert.equal(target.sabotageHistory[0].operation,'delay_production');
  assert.equal(target.sabotageHistory[0].outcome,'success');
});
test('explicit sabotage failure records suspicion and diplomatic history',()=>{
  const actor=village('blue'),target=village('black');
  actor.diplomaticContacts=['black'];
  const started=E.startAISabotageMission(actor,target,'divert_expedition',7);
  const tick=E.advanceAIMissions(actor,{monthIndex:8,factions:[actor,target],sabotageOutcomes:{[started.mission.id]:'failure'}},()=>0.99);
  assert.equal(tick.completed.some(x=>x.mission===started.mission&&x.sabotage?.outcome==='failure'),true);
  assert.equal(target.suspicionByFaction.blue,1);
  assert.equal(target.diplomacyHistory[0].type,'sabotage_suspected');
  assert.equal(actor.missions.includes(started.mission),false);
});
test('invalid explicit sabotage outcome leaves the mission pending',()=>{
  const actor=village('blue'),target=village('black');
  actor.diplomaticContacts=['black'];
  const started=E.startAISabotageMission(actor,target,'disrupt_construction',7);
  const tick=E.advanceAIMissions(actor,{monthIndex:8,factions:[actor,target],sabotageOutcomes:{[started.mission.id]:'maybe'}},()=>0.99);
  assert.equal(tick.completed.some(x=>x.mission===started.mission&&x.pending===true&&x.reason==='invalid_outcome'),true);
  assert.equal(actor.missions.includes(started.mission),true);
});
