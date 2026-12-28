const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function fixture(personMissionId, team = [0], missionId = 'exp-1') {
  return {
    actor: {
      people: [{ id: 'blue-1', job: 'scout', missionId: personMissionId, fatigue: 10, health: 100 }],
      missions: []
    },
    mission: { id: missionId, team, remaining: 2, pendingDecision: { incident: 'fatigue' } }
  };
}

test('an expedition decision cannot change a resident reserved by another mission', () => {
  const { actor, mission } = fixture('exp-2');
  const result = E.resolveExpeditionDecision(mission, actor, 'press_on');
  assert.equal(result.ok, true);
  assert.equal(result.teamSize, 0);
  assert.equal(actor.people[0].fatigue, 10);
  assert.equal(actor.people[0].missionId, 'exp-2');
});

test('an expedition decision applies fatigue only to its own reserved team', () => {
  const { actor, mission } = fixture('exp-1');
  const result = E.resolveExpeditionDecision(mission, actor, 'press_on');
  assert.equal(result.ok, true);
  assert.equal(result.teamSize, 1);
  assert.equal(actor.people[0].fatigue, 19);
  assert.equal(actor.people[0].missionId, 'exp-1');
});

test('duplicate resident indexes receive expedition effects only once', () => {
  const { actor, mission } = fixture('exp-1', [0, 0]);
  const result = E.resolveExpeditionDecision(mission, actor, 'press_on');
  assert.equal(result.ok, true);
  assert.equal(result.teamSize, 1);
  assert.equal(actor.people[0].fatigue, 19);
});

test('a mission without an identity cannot claim any resident reservation', () => {
  const { actor, mission } = fixture('exp-1', [0], undefined);
  delete mission.id;
  const result = E.resolveExpeditionDecision(mission, actor, 'press_on');
  assert.equal(result.ok, true);
  assert.equal(result.teamSize, 0);
  assert.equal(actor.people[0].fatigue, 10);
  assert.equal(actor.people[0].missionId, 'exp-1');
});
