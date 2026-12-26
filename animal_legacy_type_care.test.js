const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

test('legacy animal type uses its species food cost during monthly care', () => {
  const actor = {
    food: 0.79,
    animals: [{
      id: 'legacy-stork',
      type: 'stork',
      health: 100,
      trust: 60,
      fatigue: 10,
      available: true,
      missionId: null
    }]
  };

  const result = E.careAnimals(actor);

  assert.equal(result.fed, 0, '0.79 food is not enough for a stork ration of 0.8');
  assert.equal(result.shortage, 1);
  assert.equal(result.cost, 0);
  assert.equal(actor.food, 0.79);
  assert.equal(actor.animals[0].trust, 54);
  assert.equal(actor.animals[0].health, 97);
  assert.equal(actor.animals[0].fatigue, 15);
});

test('legacy animal type uses the same food cost as expedition provisioning', () => {
  const animal = {
    id: 'legacy-stork',
    type: 'stork',
    health: 100,
    trust: 60,
    fatigue: 10,
    available: true,
    missionId: null
  };
  const actor = { food: 0.8, animals: [animal] };

  const result = E.careAnimals(actor);

  assert.equal(E.animalMissionProvisionCost(animal, 1), 0.8);
  assert.equal(result.fed, 1);
  assert.equal(result.shortage, 0);
  assert.equal(result.cost, 0.8);
  assert.equal(actor.food, 0);
  assert.equal(animal.trust, 62);
  assert.equal(animal.fatigue, 0);
});
