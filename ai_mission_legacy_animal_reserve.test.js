const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function villageWithRemainingAnimal(animal) {
  return {
    faction: 'blue',
    aiIndex: 0,
    pop: 10,
    food: 28,
    wood: 100,
    fibres: 100,
    tools: 1,
    health: 100,
    people: Array.from({ length: 10 }, (_, i) => ({
      id: 'resident-' + (i + 1),
      name: 'Habitant ' + (i + 1),
      job: 'rest',
      health: 100,
      fatigue: 0,
      skill: 1
    })),
    animals: [
      { id: 'mission-companion', species: 'squirrel', health: 100, trust: 100, fatigue: 0, available: true, missionId: null },
      animal
    ],
    missions: [],
    knownNodes: ['village', 'clearing'],
    routeGraph: {
      village: [{ to: 'meadow', distance: 0.1, terrain: 'meadow', quality: 1 }],
      meadow: [{ to: 'village', distance: 0.1, terrain: 'meadow', quality: 1 }]
    },
    localNodes: {
      meadow: { id: 'meadow', res: 'wood', stock: 20, discovered: false },
      clearing: { id: 'clearing', res: 'food', stock: 20, discovered: true }
    }
  };
}

test('AI expedition reserve counts the real species food cost for a legacy animal staying home', () => {
  const legacy = villageWithRemainingAnimal({
    id: 'legacy-stork',
    type: 'stork',
    health: 100,
    trust: 60,
    fatigue: 0,
    available: true,
    missionId: null
  });
  const current = villageWithRemainingAnimal({
    id: 'current-stork',
    species: 'stork',
    health: 100,
    trust: 60,
    fatigue: 0,
    available: true,
    missionId: null
  });

  const context = { seed: 1, season: 'spring', weather: 'calm', monthIndex: 0 };
  const legacyBefore = legacy.food;
  const currentBefore = current.food;
  const legacyResult = E.planAIMission(legacy, context, () => 0);
  const currentResult = E.planAIMission(current, context, () => 0);

  assert.equal(currentResult.launched, false);
  assert.equal(currentResult.reason, 'reserve_food');
  assert.equal(legacyResult.launched, false, 'legacy type must not understate the remaining animal reserve');
  assert.equal(legacyResult.reason, 'reserve_food');
  assert.equal(legacy.food, legacyBefore, 'a blocked expedition must not debit food');
  assert.equal(current.food, currentBefore);
  assert.equal(legacy.animals[1].missionId, null, 'the animal staying home must not be reserved');
  assert.equal(legacy.missions.length, 0);
});
