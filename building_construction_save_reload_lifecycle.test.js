const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function settlement(overrides = {}) {
  const people = Array.from({ length: 8 }, (_, index) => ({
    id: 'builder-' + (index + 1),
    name: 'Builder ' + (index + 1),
    job: 'builder',
    health: 100,
    fatigue: 0,
    skill: 2,
    traits: [],
    missionId: null
  }));
  return {
    faction: 'blue',
    pop: 8,
    houses: 4,
    food: 100,
    wood: 40,
    stone: 20,
    fibres: 20,
    tools: 0,
    health: 100,
    security: 60,
    morale: 70,
    fatigue: 0,
    buildings: { garden: 1, kitchen: 1, warehouse: 1, infirmary: 1, watch: 1 },
    buildingCondition: { garden: 100, kitchen: 100, warehouse: 100, infirmary: 100, watch: 100 },
    people,
    animals: [],
    missions: [],
    construction: null,
    research: { projects: [], activeProjectId: null, unlocks: [] },
    events: [],
    eventQueue: [],
    pendingEvent: null,
    monthIndex: 0,
    year: 1,
    ai: [],
    ...overrides
  };
}

function saveReload(state, label) {
  const saved = E.serializeSaveState(state);
  assert.equal(saved.ok, true, label + ': save succeeds');
  const loaded = E.parseSaveState(saved.serialized);
  assert.equal(loaded.ok, true, label + ': reload succeeds');
  return loaded.state;
}

test('AI building projects survive save/reload, wait for builders, complete once and do not duplicate', () => {
  let state = settlement({ pop: 8, houses: 4, tools: 0 });
  const start = E.startAIConstruction(state);
  assert.equal(start.started, true);
  assert.equal(start.id, 'workshop');
  assert.deepEqual(start.cost, { wood: 8, stone: 4, fibres: 0 });
  assert.equal(state.wood, 32);
  assert.equal(state.stone, 16);
  assert.equal(state.construction.remaining, 3);

  const blocked = E.advanceAIConstruction(state, 0);
  assert.equal(blocked.advanced, false);
  assert.equal(blocked.reason, 'builders_required');
  assert.equal(state.construction.remaining, 3, 'no progress without the required builder');

  assert.equal(E.advanceAIConstruction(state, 1).remaining, 2);
  state = saveReload(state, 'workshop month 1');
  assert.equal(state.construction.id, 'workshop');
  assert.equal(state.construction.remaining, 2);
  assert.equal(E.advanceAIConstruction(state, 1).remaining, 1);
  state = saveReload(state, 'workshop month 2');
  assert.equal(state.construction.remaining, 1);

  const completed = E.advanceAIConstruction(state, 1);
  assert.equal(completed.completed, true);
  assert.equal(state.buildings.workshop, 1);
  assert.equal(state.construction, null);
  const stable = JSON.parse(JSON.stringify(state));
  assert.deepEqual(E.advanceAIConstruction(state, 1), {
    advanced: false, completed: false, reason: 'no_construction'
  });
  assert.deepEqual(state, stable, 'completed building cannot be applied a second time');
  const nextProject = E.startAIConstruction(state);
  assert.equal(nextProject.started, true);
  assert.equal(nextProject.id, 'house', 'the completed workshop is not selected again; the next eligible project is a house');
  assert.equal(state.buildings.workshop, 1, 'the completed workshop remains present exactly once');

  // A second construction exercises the house branch and its distinct two-builder rule.
  state = settlement({
    pop: 8, houses: 4, tools: 10,
    buildings: { garden: 1, kitchen: 1, warehouse: 1, infirmary: 1, watch: 1, workshop: 1 }
  });
  const houseStart = E.startAIConstruction(state);
  assert.equal(houseStart.started, true);
  assert.equal(houseStart.id, 'house');
  assert.equal(state.houses, 4);
  assert.equal(E.advanceAIConstruction(state, 1).reason, 'builders_required');
  assert.equal(state.construction.remaining, 2);
  assert.equal(E.advanceAIConstruction(state, 2).remaining, 1);
  state = saveReload(state, 'house month 1');
  assert.equal(state.houses, 4);
  assert.equal(state.construction.remaining, 1);
  const houseComplete = E.advanceAIConstruction(state, 2);
  assert.equal(houseComplete.completed, true);
  assert.equal(state.houses, 5);
  assert.equal(state.construction, null);
  const finalState = JSON.parse(JSON.stringify(state));
  assert.deepEqual(E.advanceAIConstruction(state, 2), {
    advanced: false, completed: false, reason: 'no_construction'
  });
  assert.deepEqual(state, finalState, 'completed house and capacity are not granted twice');
});

test('player house construction remains blocked below two builders and completes only once', () => {
  let state = settlement({
    houses: 2,
    construction: { id: 'player-house', name: 'Maison', remaining: 2, total: 2 }
  });
  const blocked = E.advanceHouseConstruction(state, 1);
  assert.equal(blocked.advanced, false);
  assert.equal(blocked.reason, 'builders_required');
  assert.equal(state.houses, 2);
  assert.equal(state.construction.remaining, 2);

  assert.equal(E.advanceHouseConstruction(state, 2).remaining, 1);
  state = saveReload(state, 'player house month 1');
  assert.equal(state.construction.remaining, 1);
  const completed = E.advanceHouseConstruction(state, 2);
  assert.equal(completed.completed, true);
  assert.equal(state.houses, 3);
  assert.equal(state.construction, null);
  const stable = JSON.parse(JSON.stringify(state));
  assert.deepEqual(E.advanceHouseConstruction(state, 2), {
    advanced: false, completed: false, reason: 'no_construction'
  });
  assert.deepEqual(state, stable, 'player house cannot be granted twice after completion');
});
