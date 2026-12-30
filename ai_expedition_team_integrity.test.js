const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function actorWithBrokenExpedition(team, people) {
  const mission = {
    id: 'AI0-1',
    nodeId: 'deep',
    resource: 'wood',
    team,
    remaining: 0,
    total: 1
  };
  return {
    faction: 'blue',
    aiIndex: 0,
    pop: 2,
    food: 20,
    wood: 3,
    people,
    missions: [mission],
    localNodes: { deep: { id: 'deep', res: 'wood', stock: 5, discovered: false } },
    missionCooldown: 1,
    expeditionsReturned: 0,
    expeditionsLaunched: 1
  };
}

test('AI expedition with a resident reserved by another mission is cancelled without reward', () => {
  const actor = actorWithBrokenExpedition([0, 1], [
    { id: 'p1', job: 'rest', missionId: 'other-mission', fatigue: 10 },
    { id: 'p2', job: 'rest', missionId: 'AI0-1', fatigue: 10 }
  ]);
  const result = E.advanceAIMissions(actor, { seed: 1, monthIndex: 1 }, () => 0.99);
  assert.equal(result.completed[0].cancelled, true);
  assert.equal(result.completed[0].reason, 'invalid_mission_team');
  assert.equal(actor.wood, 3);
  assert.equal(actor.localNodes.deep.stock, 5);
  assert.equal(actor.expeditionsReturned, 0);
  assert.deepEqual(actor.missions, []);
  assert.equal(actor.people[0].missionId, 'other-mission');
  assert.equal(actor.people[1].missionId, undefined);
});

test('AI expedition with a missing team member is cancelled and releases only its valid member', () => {
  const actor = actorWithBrokenExpedition([0, 1], [
    { id: 'p1', job: 'rest', missionId: 'AI0-1', fatigue: 10 }
  ]);
  const result = E.advanceAIMissions(actor, { seed: 1, monthIndex: 1 }, () => 0.99);
  assert.equal(result.completed[0].cancelled, true);
  assert.equal(result.completed[0].reason, 'invalid_mission_team');
  assert.equal(actor.wood, 3);
  assert.equal(actor.localNodes.deep.stock, 5);
  assert.equal(actor.expeditionsReturned, 0);
  assert.equal(actor.people[0].missionId, undefined);
  assert.deepEqual(actor.missions, []);
});

test('AI expedition with duplicate indexes keeps one valid resident and applies return effects once', () => {
  const actor = actorWithBrokenExpedition([0, 0], [
    { id: 'p1', job: 'rest', missionId: 'AI0-1', fatigue: 10 }
  ]);
  const result = E.advanceAIMissions(actor, { seed: 1, monthIndex: 1 }, () => 0.99);
  assert.equal(result.completed[0].cancelled, undefined);
  assert.equal(actor.wood, 8);
  assert.equal(actor.localNodes.deep.stock, 0);
  assert.equal(actor.expeditionsReturned, 1);
  assert.equal(actor.people[0].missionId, undefined);
  assert.equal(actor.people[0].fatigue, 7);
  assert.deepEqual(actor.missions, []);
});

test('AI expedition cancellation clears orphaned reservations outside its declared team', () => {
  const actor = actorWithBrokenExpedition([0, 1], [
    { id: 'p1', job: 'rest', missionId: 'other-mission', fatigue: 10 },
    { id: 'p2', job: 'rest', missionId: 'AI0-1', fatigue: 10 },
    { id: 'p3', job: 'rest', missionId: 'AI0-1', fatigue: 4 }
  ]);
  const result = E.advanceAIMissions(actor, { seed: 1, monthIndex: 1 }, () => 0.99);
  assert.equal(result.completed[0].cancelled, true);
  assert.equal(result.completed[0].reason, 'invalid_mission_team');
  assert.deepEqual(actor.missions, []);
  assert.equal(actor.people[0].missionId, 'other-mission');
  assert.equal(actor.people[1].missionId, undefined);
  assert.equal(actor.people[2].missionId, undefined);
  assert.equal(actor.people[2].fatigue, 4);
  assert.equal(actor.expeditionsReturned, 0);
});

test('AI expedition with an invalid companion releases every reservation owned by the cancelled mission', () => {
  const actor = actorWithBrokenExpedition([0, 1], [
    { id: 'p1', job: 'rest', missionId: 'AI0-1', fatigue: 10 },
    { id: 'p2', job: 'rest', missionId: 'AI0-1', fatigue: 8 },
    { id: 'p3', job: 'rest', missionId: 'AI0-1', fatigue: 4 },
    { id: 'p4', job: 'rest', missionId: 'other-mission', fatigue: 6 }
  ]);
  actor.pop = 4;
  actor.missions[0].animalId = 'missing-wolf';
  const result = E.advanceAIMissions(actor, { seed: 1, monthIndex: 1 }, () => 0.99);
  assert.equal(result.completed[0].cancelled, true);
  assert.equal(result.completed[0].reason, 'invalid_mission_animal');
  assert.deepEqual(actor.missions, []);
  assert.equal(actor.people[0].missionId, undefined);
  assert.equal(actor.people[1].missionId, undefined);
  assert.equal(actor.people[2].missionId, undefined);
  assert.equal(actor.people[2].fatigue, 4);
  assert.equal(actor.people[3].missionId, 'other-mission');
  assert.equal(actor.expeditionsReturned, 0);
});


test('AI expedition return clears stale same-mission reservations outside the team without granting return bonuses',()=>{
 const actor=actorWithBrokenExpedition([0,1],[
  {id:'p1',job:'rest',missionId:'AI0-1',fatigue:20,skill:1},
  {id:'p2',job:'rest',missionId:'AI0-1',fatigue:30,skill:2},
  {id:'p3',job:'rest',missionId:'AI0-1',fatigue:4,skill:1},
  {id:'p4',job:'rest',missionId:'other-mission',fatigue:6,skill:1}
 ]);
 actor.pop=4;
 const result=E.advanceAIMissions(actor,{seed:1,monthIndex:1},()=>0.99);
 assert.equal(result.completed.length,1);
 assert.equal(result.completed[0].cancelled,undefined);
 assert.equal(actor.missions.length,0);
 assert.equal(actor.people[0].missionId,undefined);
 assert.equal(actor.people[0].fatigue,17);
 assert.equal(actor.people[0].skill,1.05);
 assert.equal(actor.people[1].missionId,undefined);
 assert.equal(actor.people[1].fatigue,27);
 assert.equal(actor.people[1].skill,2.05);
 assert.equal(actor.people[2].missionId,undefined);
 assert.equal(actor.people[2].fatigue,4);
 assert.equal(actor.people[2].skill,1);
 assert.equal(actor.people[3].missionId,'other-mission');
 assert.equal(actor.people[3].fatigue,6);
 assert.equal(actor.expeditionsReturned,1);
});
