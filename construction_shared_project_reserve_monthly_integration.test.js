const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function village(faction, overrides = {}) {
  return {
    faction, pop: 10, houses: 0, health: 100, security: 50,
    food: 100, wood: faction === 'blue' ? 18 : 13, stone: 4, fibres: faction === 'blue' ? 10 : 9, tools: 0,
    buildings: {}, construction: null,
    people: Array.from({ length: 5 }, (_, i) => ({ id: faction + '-gatherer-' + i, job: 'gatherer', health: 100, fatigue: 0, skill: 2, traits: [] })),
    morale: 70, relation: 40, diplomacyHistory: [],
    ...overrides
  };
}

function world() {
  return {
    infrastructure: [],
    sharedProjects: [{
      id: 'SP-blue-girls-reserve-integration',
      type: 'bridge',
      playerFaction: 'blue',
      partnerFaction: 'girls',
      progress: 0,
      required: 3,
      status: 'active',
      createdMonth: 0,
      lastProgressMonth: null
    }]
  };
}

test('AI construction spending makes a shared project pause at protected reserves, then monthly production lets it resume exactly once', () => {
  const blue = village('blue');
  const girls = village('girls', { wood: 13, fibres: 9 });
  const shared = world();

  // The monthly economy is run before the AI construction decision.
  E.monthly(blue, 0, 'blue', {}, false);
  E.monthly(girls, 0, 'girls', {}, true);

  const blueWoodBeforeConstruction = blue.wood;
  const started = E.startAIConstruction(blue);
  assert.equal(started.started, true);
  assert.equal(started.id, 'workshop');
  assert.deepEqual(started.cost, { wood: 8, stone: 4, fibres: 0 });
  assert.equal(blue.wood, blueWoodBeforeConstruction - started.cost.wood);
  assert.equal(blue.stone, 0);
  assert.ok(blue.construction, 'the workshop chantier remains active');

  const paused = E.advanceSharedProjects(shared, [blue, girls], 1);
  assert.deepEqual(paused.advanced, []);
  assert.deepEqual(paused.paused, ['SP-blue-girls-reserve-integration']);
  assert.equal(shared.sharedProjects[0].pauseReason, 'reserve');
  assert.equal(shared.sharedProjects[0].progress, 0);
  const girlsStocksWhilePaused = { wood: girls.wood, fibres: girls.fibres };
  assert.ok(girls.wood >= 13);
  assert.ok(girls.fibres >= 9);

  // The next monthly harvest replenishes enough material without altering the
  // construction cost or weakening the protected shared-project reserve.
  E.monthly(blue, 1, 'blue', { gatherer: 5 }, false);
  assert.ok(blue.wood >= 13);
  assert.ok(blue.fibres >= 9);
  const resumed = E.advanceSharedProjects(shared, [blue, girls], 2);
  assert.equal(resumed.advanced.length, 1);
  assert.equal(resumed.advanced[0].id, 'SP-blue-girls-reserve-integration');
  assert.deepEqual(resumed.paused, []);
  assert.equal(shared.sharedProjects[0].progress, 1);
  assert.ok(blue.wood >= 12);
  assert.ok(blue.fibres >= 8);
  assert.equal(girls.wood, girlsStocksWhilePaused.wood - 1);
  assert.equal(girls.fibres, girlsStocksWhilePaused.fibres - 1);
  assert.ok(blue.construction, 'shared-project resumption does not erase the active workshop chantier');

  const stocksAfterContribution = {
    blue: { wood: blue.wood, fibres: blue.fibres },
    girls: { wood: girls.wood, fibres: girls.fibres }
  };
  const duplicate = E.advanceSharedProjects(shared, [blue, girls], 2);
  assert.deepEqual(duplicate.advanced, []);
  assert.deepEqual(duplicate.completed, []);
  assert.deepEqual(duplicate.paused, []);
  assert.deepEqual({ wood: blue.wood, fibres: blue.fibres }, stocksAfterContribution.blue);
  assert.deepEqual({ wood: girls.wood, fibres: girls.fibres }, stocksAfterContribution.girls);
  assert.equal(shared.sharedProjects[0].progress, 1);
});
