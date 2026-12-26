const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function actor(people) {
  return {
    faction: 'blue',
    pop: 12,
    houses: 3,
    food: 20,
    wood: 30,
    stone: 20,
    fibres: 12,
    tools: 10,
    security: 70,
    health: 100,
    buildings: { garden: 1, kitchen: 1, warehouse: 1 },
    people
  };
}

test('AI does not build an infirmary for an ill resident away on an expedition', () => {
  const village = actor([{
    id: 'away-resident',
    name: 'Habitant en expédition',
    missionId: 'mission-1',
    health: 60,
    illnessMonths: 2,
    injuryMonths: 0
  }]);

  const result = E.startAIConstruction(village);

  assert.deepEqual(result, { started: false, reason: 'no_need' });
  assert.equal(village.wood, 30);
  assert.equal(village.fibres, 12);
  assert.equal(village.construction, undefined);
});

test('AI still builds an infirmary for an ill resident present in the village', () => {
  const village = actor([{
    id: 'local-resident',
    name: 'Habitant du village',
    health: 60,
    illnessMonths: 2,
    injuryMonths: 0
  }]);

  const result = E.startAIConstruction(village);

  assert.equal(result.started, true);
  assert.equal(result.id, 'infirmary');
  assert.equal(village.wood, 23);
  assert.equal(village.fibres, 9);
});


test('AI does not build an infirmary for a sick resident quarantined by duplicate identity', () => {
  const village = actor([
    {
      id: 'duplicate-resident',
      name: 'Copie malade',
      health: 60,
      illnessMonths: 2,
      injuryMonths: 0
    },
    {
      id: 'duplicate-resident',
      name: 'Copie au repos',
      health: 100,
      illnessMonths: 0,
      injuryMonths: 0
    }
  ]);

  const result = E.startAIConstruction(village);

  assert.deepEqual(result, { started: false, reason: 'no_need' });
  assert.equal(village.people[0].identityConflict, true);
  assert.equal(village.people[1].identityConflict, true);
  assert.equal(village.wood, 30);
  assert.equal(village.fibres, 12);
  assert.equal(village.construction, undefined);
});
