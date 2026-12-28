const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

test('legacy resident IDs are normalized with the saved player faction', () => {
  const cases = [
    { faction: 'blue', expected: 'blue-1' },
    { faction: 'black', expected: 'black-1' },
    { faction: 'girls', expected: 'girls-1' }
  ];
  for (const { faction, expected } of cases) {
    const state = { faction, people: [{ name: 'Ancien habitant' }] };
    const people = E.normalizeSavedResidents(state);
    assert.equal(people[0].id, expected, faction);
    assert.equal(state.people, people);
    assert.equal(people[0].health, 100);
    assert.equal(people[0].fatigue, 0);
    assert.equal(people[0].healthStatus, 'stable');
    assert.deepEqual(people[0].traits, []);
  }
});

test('resident normalization preserves explicit identity and gameplay fields', () => {
  const resident = {
    personId: 'girls-legacy-7', name: 'Amazone', emoji: '🌸', origin: 'creation_prototype',
    role: 'scout', job: 'gatherer', skill: 4, skills: { observation: 5 },
    traits: ['curious', 'brave'], health: 83, fatigue: 12, arrivalMonth: 9
  };
  const state = { faction: 'girls', people: [resident] };
  const [loaded] = E.normalizeSavedResidents(state);
  assert.equal(loaded.id, 'girls-legacy-7');
  for (const key of ['personId', 'name', 'emoji', 'origin', 'role', 'job', 'skill', 'health', 'fatigue', 'arrivalMonth']) {
    assert.deepEqual(loaded[key], resident[key], key);
  }
  assert.deepEqual(loaded.skills, resident.skills);
  assert.deepEqual(loaded.traits, resident.traits);
});

test('resident identity and profile survive a complete save parse round-trip', () => {
  for (const faction of ['blue', 'black', 'girls']) {
    const state = {
      faction, pop: 1, people: [{
        id: faction + '-resident-1', name: 'Habitant', emoji: faction === 'blue' ? '🧢' : faction === 'black' ? '🌑' : '🌸',
        origin: 'adaptation_univers_jeu', role: 'newcomer', job: 'rest', skill: 3,
        skills: { observation: 4 }, traits: ['curious'], health: 91, fatigue: 8, arrivalMonth: 5
      }]
    };
    const serialized = E.serializeSaveState(state);
    assert.equal(serialized.ok, true, faction);
    const parsed = E.parseSaveState(serialized.serialized);
    assert.equal(parsed.ok, true, faction);
    assert.deepEqual(parsed.state.people, state.people, faction);
    assert.equal(parsed.state.faction, faction);
  }
});
