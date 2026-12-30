const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function villageWithAnimal(animal) {
  return {
    faction: 'blue',
    pop: 20,
    food: 18,
    wood: 100,
    security: 90,
    buildings: { garden: 1, kitchen: 1, warehouse: 1 },
    animals: animal ? [animal] : [],
    people: Array.from({ length: 20 }, (_, i) => ({
      id: 'resident-' + (i + 1),
      name: 'Habitant ' + (i + 1),
      role: 'ordinary',
      job: 'rest',
      health: 100,
      fatigue: 0,
      skill: 2,
      traits: [],
      skills: {}
    }))
  };
}

test('AI food reserve planning counts the species cost of a legacy animal type', () => {
  const actor = villageWithAnimal({
    id: 'legacy-stork',
    type: 'stork',
    health: 100,
    trust: 60,
    fatigue: 0,
    available: true,
    missionId: null
  });

  const jobs = E.allocateAI(actor);

  // 20 residents require a base safety reserve of 30 food over the full
  // planning horizon; the stork adds 0.8 * 6 = 4.8. With 18 food,
  // the AI must prioritize one additional gardener.
  assert.equal(jobs.gardener, 6);
  assert.equal(jobs.gatherer, 4);
});

test('AI food reserve planning uses the same demand for current and legacy animal identities', () => {
  const legacy = villageWithAnimal({ id: 'legacy-stork', type: 'stork', health: 100, trust: 60, fatigue: 0, available: true });
  const current = villageWithAnimal({ id: 'current-stork', species: 'stork', health: 100, trust: 60, fatigue: 0, available: true });

  assert.deepEqual(E.allocateAI(legacy), E.allocateAI(current));
});


test('AI food reserve ignores quarantined companions that cannot receive monthly care', () => {
  const ordinaryVillage = villageWithAnimal(null);
  const quarantinedVillage = villageWithAnimal({
    id: 'quarantined-stork',
    species: 'stork',
    health: 100,
    trust: 60,
    fatigue: 0,
    available: false,
    identityConflict: true,
    missionId: null
  });
  ordinaryVillage.food = 32;
  quarantinedVillage.food = 32;

  const ordinaryJobs = E.allocateAI(ordinaryVillage);
  const quarantinedJobs = E.allocateAI(quarantinedVillage);

  assert.deepEqual(
    quarantinedJobs,
    ordinaryJobs,
    'an identity-conflicted companion is excluded from care and must not inflate the AI food reserve'
  );
});


test('AI food reserve excludes duplicate animal identities before monthly care quarantines them', () => {
  const ordinaryVillage = villageWithAnimal(null);
  const duplicateVillage = villageWithAnimal(null);
  duplicateVillage.animals = [
    { id: 'shared-animal-id', species: 'squirrel', health: 100, trust: 60, fatigue: 0, available: true },
    { id: 'shared-animal-id', species: 'stork', health: 100, trust: 60, fatigue: 0, available: true }
  ];
  ordinaryVillage.food = 32;
  duplicateVillage.food = 32;

  const ordinaryJobs = E.allocateAI(ordinaryVillage);
  const duplicateJobs = E.allocateAI(duplicateVillage);

  assert.deepEqual(
    duplicateJobs,
    ordinaryJobs,
    'animal identities that the monthly care pass will quarantine must not inflate food demand in advance'
  );
  assert.ok(duplicateVillage.animals.every(animal => animal.identityConflict !== true),
    'allocation must calculate safe demand without mutating the saved animal records'
  );
});

test('AI food reserve excludes canonical-to-legacy animal identity alias collisions', () => {
  const ordinaryVillage = villageWithAnimal(null);
  const aliasCollisionVillage = villageWithAnimal(null);
  aliasCollisionVillage.food = 32;
  ordinaryVillage.food = 32;
  aliasCollisionVillage.animals = [
    {
      id: 'canonical-squirrel',
      animalId: 'shared-legacy-identity',
      species: 'squirrel',
      health: 100,
      trust: 60,
      fatigue: 0,
      available: true
    },
    {
      id: 'shared-legacy-identity',
      animalId: 'legacy-stork',
      species: 'stork',
      health: 100,
      trust: 60,
      fatigue: 0,
      available: true
    }
  ];

  const before = JSON.stringify(aliasCollisionVillage.animals);
  assert.deepEqual(
    E.allocateAI(aliasCollisionVillage),
    E.allocateAI(ordinaryVillage),
    'both records sharing an identity through canonical/legacy aliases are excluded from reserve demand'
  );
  assert.equal(JSON.stringify(aliasCollisionVillage.animals), before,
    'reserve planning detects cross-alias collisions without mutating saved companions');
});
