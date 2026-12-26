const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function village(faction) {
  return {
    faction, pop: 20, houses: 0, health: 100, security: 50,
    food: 0, wood: 12, stone: 0, fibres: 8, tools: 0,
    buildings: {}, construction: null,
    people: Array.from({ length: 20 }, (_, i) => ({
      id: faction + '-winter-' + (i + 1),
      name: 'Gatherer ' + (i + 1),
      job: 'gatherer',
      role: 'ordinary',
      health: 100,
      fatigue: 0,
      skill: 2,
      skills: {},
      traits: []
    }))
  };
}

test('winter low-stock villages preserve shared-project reserves until real gathering production restores affordability', () => {
  const blue = village('blue');
  const girls = village('girls');
  const world = {
    infrastructure: [],
    sharedProjects: [{
      id: 'winter-low-stock-blue-girls',
      type: 'bridge',
      playerFaction: 'blue',
      partnerFaction: 'girls',
      progress: 0,
      required: 2,
      status: 'active',
      createdMonth: 0,
      lastProgressMonth: null
    }]
  };

  const paused = E.advanceSharedProjects(world, [blue, girls], 1);
  assert.deepEqual(paused.advanced, []);
  assert.deepEqual(paused.paused, ['winter-low-stock-blue-girls']);
  assert.equal(world.sharedProjects[0].pauseReason, 'reserve');
  assert.equal(blue.wood, 12);
  assert.equal(blue.fibres, 8);
  assert.equal(girls.wood, 12);
  assert.equal(girls.fibres, 8);

  // Month 10 is in winter (season index 3): food yield is at its lowest.
  // Gatherers still produce wood and fibres; no artificial stock injection is used.
  const blueMonth = E.monthly(blue, 9, 'blue', {}, false);
  const girlsMonth = E.monthly(girls, 9, 'girls', {}, true);
  assert.ok(blueMonth.woodProd > 0 && blueMonth.fibreProd > 0);
  assert.ok(girlsMonth.woodProd > 0 && girlsMonth.fibreProd > 0);
  assert.ok(blue.food >= 0 && blue.food < blue.pop, 'winter food balance remains finite and below full demand');
  assert.ok(girls.food >= 0 && girls.food < girls.pop, 'winter food balance remains finite and below full demand');

  const resumed = E.advanceSharedProjects(world, [blue, girls], 2);
  assert.equal(resumed.advanced.length, 1);
  assert.equal(resumed.advanced[0].id, 'winter-low-stock-blue-girls');
  assert.deepEqual(resumed.paused, []);
  for (const actor of [blue, girls]) {
    assert.ok(actor.wood >= 12, actor.faction + ' keeps the 12-wood reserve');
    assert.ok(actor.fibres >= 8, actor.faction + ' keeps the 8-fibre reserve');
    for (const resource of ['food', 'wood', 'stone', 'fibres', 'tools']) {
      assert.ok(Number.isFinite(actor[resource]), actor.faction + ' ' + resource + ' remains finite');
      assert.ok(actor[resource] >= 0, actor.faction + ' ' + resource + ' never becomes negative');
    }
    assert.deepEqual(E.auditWorkforceIntegrity(actor).issues, []);
  }
  assert.equal(world.sharedProjects[0].progress, 1);

  const repeated = E.advanceSharedProjects(world, [blue, girls], 2);
  assert.deepEqual(repeated.advanced, []);
  assert.deepEqual(repeated.completed, []);
  assert.equal(world.sharedProjects[0].progress, 1, 'same-month retry cannot double-charge either village');
});
