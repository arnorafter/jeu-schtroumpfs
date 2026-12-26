const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function village(overrides = {}) {
  return {
    faction: 'blue', pop: 12, houses: 8, food: 100,
    wood: 6, stone: 4, fibres: 2, tools: 0,
    health: 70, security: 30,
    people: [{ id: 'patient-1', health: 60, illnessMonths: 2, injuryMonths: 0 }],
    buildings: { garden: 1, kitchen: 1, warehouse: 1 },
    construction: null,
    ...overrides
  };
}

test('AI construction skips an unaffordable medical priority and selects the next affordable plan without overspending', () => {
  const actor = village({ wood: 8, stone: 4, fibres: 2 });
  const result = E.startAIConstruction(actor);
  assert.equal(result.started, true);
  assert.equal(result.id, 'workshop');
  assert.deepEqual(result.cost, { wood: 8, stone: 4, fibres: 0 });
  assert.equal(actor.wood, 0);
  assert.equal(actor.stone, 0);
  assert.equal(actor.fibres, 2, 'fibres remain untouched when the infirmary is unaffordable');
  assert.equal(actor.construction.id, 'workshop');
});

test('AI construction starts nothing when every candidate exceeds available stocks and preserves all resources', () => {
  const actor = village({ wood: 5, stone: 2, fibres: 1 });
  const before = { wood: actor.wood, stone: actor.stone, fibres: actor.fibres };
  const result = E.startAIConstruction(actor);
  assert.equal(result.started, false);
  assert.equal(result.reason, 'resources');
  assert.deepEqual(
    { wood: actor.wood, stone: actor.stone, fibres: actor.fibres },
    before,
    'an unaffordable construction must not debit any resource'
  );
  assert.equal(actor.construction, null);
});

test('AI construction uses exact affordability boundaries and never creates negative stocks', () => {
  const actor = village({ health: 70, people: [{ id: 'patient-2', health: 60, illnessMonths: 1 }], wood: 7, stone: 0, fibres: 3, tools: 10, security: 60 });
  const result = E.startAIConstruction(actor);
  assert.equal(result.started, true);
  assert.equal(result.id, 'infirmary');
  assert.equal(actor.wood, 0);
  assert.equal(actor.fibres, 0);
  for (const key of ['wood', 'stone', 'fibres']) assert.ok(actor[key] >= 0);
});
