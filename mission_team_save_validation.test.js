const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

test('save parser rejects an explicitly malformed mission team instead of silently emptying it', () => {
  const result = E.parseSaveState(JSON.stringify({
    people: [{ id: 'blue-1', missionId: 'exp-1' }],
    missions: [{ id: 'exp-1', team: { member: 0 } }]
  }));
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'invalid_mission_team');
});

test('save parser rejects malformed mission teams in AI villages', () => {
  const result = E.parseSaveState(JSON.stringify({
    people: [],
    missions: [],
    ai: [{ people: [], missions: [{ id: 'ai-exp-1', team: '0' }] }]
  }));
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'invalid_ai_mission_team');
});

test('legacy saves with an omitted mission team remain migratable', () => {
  const result = E.parseSaveState(JSON.stringify({
    people: [{ id: 'blue-1', missionId: 'exp-1' }],
    missions: [{ id: 'exp-1' }]
  }));
  assert.equal(result.ok, true);
  assert.deepEqual(result.state.missions[0].team, [0]);
});

test('valid mission team arrays remain accepted', () => {
  const result = E.parseSaveState(JSON.stringify({
    people: [{ id: 'blue-1', missionId: 'exp-1' }],
    missions: [{ id: 'exp-1', team: [0] }]
  }));
  assert.equal(result.ok, true);
  assert.deepEqual(result.state.missions[0].team, [0]);
});


test('save parser rejects mission records without a usable identity', () => {
  for (const mission of [null, {}, { id: '   ', team: [] }, 'not-a-mission']) {
    const result = E.parseSaveState(JSON.stringify({ people: [], missions: [mission] }));
    assert.equal(result.ok, false);
    assert.equal(result.reason, 'invalid_mission_record');
  }
});

test('save parser rejects malformed mission records in AI villages', () => {
  const result = E.parseSaveState(JSON.stringify({
    people: [], missions: [], ai: [{ people: [], missions: [{ team: [] }] }]
  }));
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'invalid_ai_mission_record');
});

test('save serializer rejects malformed mission records before writing', () => {
  for (const mission of [null, {}, { id: '' }, 42]) {
    const result = E.serializeSaveState({ people: [], missions: [mission] });
    assert.equal(result.ok, false);
    assert.equal(result.reason, 'invalid_mission_record');
  }
});
