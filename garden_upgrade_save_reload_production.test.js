const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function village(gardenLevel) {
  return {
    faction: 'blue',
    pop: 5,
    houses: 2,
    food: 20,
    wood: 30,
    fibres: 20,
    stone: 10,
    med: 0,
    tools: 0,
    health: 100,
    morale: 70,
    fatigue: 0,
    buildings: { garden: gardenLevel },
    people: Array.from({ length: 5 }, (_, index) => ({
      id: 'gardener-' + (index + 1),
      name: 'Jardinier ' + (index + 1),
      job: index < 2 ? 'gardener' : index === 2 ? 'gatherer' : 'rest',
      health: 100,
      fatigue: 0,
      skill: 2,
      traits: [],
      missionId: null
    })),
    animals: [],
    missions: [],
    ai: [],
    monthIndex: 0,
    year: 1
  };
}

function saveReload(state) {
  const saved = E.serializeSaveState(state);
  assert.equal(saved.ok, true, 'the upgraded village can be saved');
  const loaded = E.parseSaveState(saved.serialized);
  assert.equal(loaded.ok, true, 'the upgraded village save can be reloaded');
  return loaded.state;
}

test('a completed garden upgrade survives save/reload and increases cultivated food production', () => {
  const levelOne = village(1);
  const levelTwo = saveReload(village(2));

  assert.equal(levelTwo.buildings.garden, 2, 'the second potager level is preserved by the save');
  const baseline = E.monthly(levelOne, 0, 'blue', {}, false);
  const upgraded = E.monthly(levelTwo, 0, 'blue', {}, false);

  assert.equal(baseline.gardenBonus, 1.1);
  assert.equal(upgraded.gardenBonus, 1.2);
  assert.ok(upgraded.gardenFoodProd > baseline.gardenFoodProd,
    'the reloaded second level must improve cultivated harvest');
  assert.ok(Math.abs(upgraded.gardenFoodProd - 10.8) < 1e-9,
    'two active gardeners at skill 2 produce 10.8 cultivated food at garden level 2');
  assert.ok(Math.abs(baseline.gardenFoodProd - 9.9) < 1e-9,
    'the same two gardeners produce 9.9 cultivated food at garden level 1');
  assert.equal(upgraded.foodProd - upgraded.gardenFoodProd,
    baseline.foodProd - baseline.gardenFoodProd,
    'potager upgrades do not increase the gathering contribution');
});
