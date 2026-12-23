const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function settlement(faction) {
  return {
    faction, pop: 1, food: 20, wood: 30, fibres: 20, med: 10, tools: 0,
    morale: 70, health: 100, security: 50, fatigue: 0,
    buildings: { garden: 1, kitchen: 1, warehouse: 1, workshop: 1, infirmary: 1, watch: 1 }
  };
}

test('all five staffed building services are refreshed and applied for each faction', () => {
  for (const faction of ['blue', 'black', 'girls']) {
    const actor = settlement(faction);
    const before = { morale: actor.morale, security: actor.security, tools: actor.tools, med: actor.med };
    const result = E.monthly(actor, 1, faction, {
      gardener: 1, cook: 1, steward: 1, artisan: 1, healer: 1, guard: 1
    }, true);

    assert.deepEqual(result.services, {
      kitchen: 1, warehouse: 1, workshop: 1, infirmary: 1, watch: 1
    }, faction);
    assert.deepEqual(actor.serviceLast, result.services, faction);
    assert.equal(result.toolProd, 0.25, faction);
    assert.equal(actor.tools, before.tools + 0.25, faction);
    assert.equal(actor.morale, before.morale + 1.7, faction);
    assert.equal(actor.security, before.security + 1.5, faction);
    assert.equal(result.warehouseCap, 135, faction);
    assert.equal(result.medUse, 0.05, faction);
    assert.equal(actor.med, before.med + result.effectiveJobs.healer * 0.2 - 0.05, faction);
    assert.equal(result.gardenBonus, 1.1, faction);
  }
});

test('building service coverage is bounded and absent buildings cannot report a service', () => {
  const actor = settlement('blue');
  actor.buildings = { kitchen: 2, workshop: 1 };
  const result = E.monthly(actor, 1, 'blue', { cook: 1, artisan: 3, guard: 4 }, true);

  assert.equal(result.services.kitchen, 0.5);
  assert.equal(result.services.workshop, 1);
  assert.equal(result.services.watch, 0);
  assert.equal(result.services.infirmary, 0);
  assert.equal(result.services.warehouse, 0);
  assert.deepEqual(actor.serviceLast, result.services);
});
