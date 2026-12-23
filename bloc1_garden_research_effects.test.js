const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function settlement(faction, gardenLevel) {
  return {
    faction,
    pop: 0,
    food: 0,
    wood: 30,
    fibres: 20,
    stone: 20,
    med: 10,
    tools: 0,
    knowledge: 0,
    health: 100,
    morale: 70,
    security: 50,
    fatigue: 0,
    houses: 0,
    buildings: { garden: gardenLevel }
  };
}

test('garden levels apply a transparent 10% food-yield bonus', () => {
  for (const faction of ['blue', 'black', 'girls']) {
    const noGarden = settlement(faction, 0);
    const oneGarden = settlement(faction, 1);
    const twoGardens = settlement(faction, 2);

    const base = E.monthly(noGarden, 0, faction, { gardener: 2 }, true);
    const one = E.monthly(oneGarden, 0, faction, { gardener: 2 }, true);
    const two = E.monthly(twoGardens, 0, faction, { gardener: 2 }, true);

    const factionSeasonalYield = faction === 'girls' ? 0.66 : 0;
    const rawYield = 10 + factionSeasonalYield;
    assert.equal(base.gardenBonus, 1);
    assert.equal(one.gardenBonus, 1.1);
    assert.equal(two.gardenBonus, 1.2);
    assert.ok(Math.abs(base.foodProd - rawYield) < 1e-9);
    assert.ok(Math.abs(one.foodProd - rawYield * 1.1) < 1e-9);
    assert.ok(Math.abs(two.foodProd - rawYield * 1.2) < 1e-9);
  }
});

test('all three factions gain practical knowledge from active builders at the same base rate', () => {
  for (const faction of ['blue', 'black', 'girls']) {
    const actor = settlement(faction, 0);
    E.monthly(actor, 0, faction, { builder: 2 }, true);
    assert.equal(actor.knowledge, 0.5, faction);
  }
});

test('garden bonus does not inflate food collected by gatherers', () => {
  for (const faction of ['blue', 'black', 'girls']) {
    const noGarden = settlement(faction, 0);
    const withGarden = settlement(faction, 2);
    const base = E.monthly(noGarden, 0, faction, { gatherer: 2 }, true);
    const boosted = E.monthly(withGarden, 0, faction, { gatherer: 2 }, true);
    assert.equal(base.foodProd, 2);
    assert.equal(boosted.foodProd, 2);
    assert.equal(boosted.gardenBonus, 1.2);
  }
});
