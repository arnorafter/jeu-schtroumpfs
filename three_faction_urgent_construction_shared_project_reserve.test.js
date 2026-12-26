const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function village(faction, overrides = {}) {
  return {
    faction, known: true, relation: 30, morale: 70,
    pop: 12, houses: 8, health: 70, security: 50,
    food: 80, wood: 20, stone: 0, fibres: 12, tools: 10,
    people: [{ id: faction + '-patient', health: 60, illnessMonths: 1 }],
    buildings: {}, construction: null,
    diplomacyHistory: [],
    ...overrides
  };
}

function sharedProject(id, partnerFaction) {
  return {
    id, type: 'bridge', playerFaction: 'blue', partnerFaction,
    progress: 0, required: 3, status: 'active',
    createdMonth: 0, lastProgressMonth: null
  };
}

test('urgent infirmary construction cannot bypass protected reserves when two shared projects compete for the same village', () => {
  const blue = village('blue');
  const black = village('black', { wood: 13, fibres: 9, health: 100, people: [] });
  const girls = village('girls', { wood: 13, fibres: 9, health: 100, people: [] });
  const world = {
    infrastructure: [],
    sharedProjects: [
      sharedProject('blue-black-bridge', 'black'),
      sharedProject('blue-girls-bridge', 'girls')
    ]
  };

  const construction = E.startAIConstruction(blue);
  assert.equal(construction.started, true);
  assert.equal(construction.id, 'infirmary');
  assert.deepEqual(construction.cost, { wood: 7, stone: 0, fibres: 3 });
  assert.deepEqual(
    { wood: blue.wood, fibres: blue.fibres },
    { wood: 13, fibres: 9 },
    'the urgent medical building spends only its declared cost'
  );

  const month = E.advanceSharedProjects(world, [blue, black, girls], 1);
  assert.deepEqual(month.advanced, [
    { id: 'blue-black-bridge', progress: 1, type: 'bridge' }
  ]);
  assert.deepEqual(month.paused, ['blue-girls-bridge']);
  assert.equal(world.sharedProjects[0].lastProgressMonth, 1);
  assert.equal(world.sharedProjects[1].pauseReason, 'reserve');

  for (const actor of [blue, black, girls]) {
    assert.ok(actor.wood >= 12, actor.faction + ' keeps the protected wood reserve');
    assert.ok(actor.fibres >= 8, actor.faction + ' keeps the protected fibre reserve');
    assert.ok(Number.isFinite(actor.wood) && Number.isFinite(actor.fibres));
  }
  assert.equal(blue.wood, 12);
  assert.equal(blue.fibres, 8);
  assert.equal(black.wood, 12);
  assert.equal(black.fibres, 8);
  assert.equal(girls.wood, 13);
  assert.equal(girls.fibres, 9);
  assert.ok(blue.construction, 'the infirmary chantier remains active while diplomacy is processed');

  const repeated = E.advanceSharedProjects(world, [blue, black, girls], 1);
  assert.deepEqual(repeated.advanced, []);
  // A still-unaffordable project remains reported as paused on retry; this is
  // not a second debit or progression event.
  assert.deepEqual(repeated.paused, ['blue-girls-bridge']);
  assert.equal(world.sharedProjects[0].progress, 1);
  assert.equal(world.sharedProjects[1].progress, 0);
  assert.equal(blue.wood, 12);
  assert.equal(blue.fibres, 8);
  assert.equal(black.wood, 12);
  assert.equal(black.fibres, 8);
  assert.equal(girls.wood, 13);
  assert.equal(girls.fibres, 9);
});
