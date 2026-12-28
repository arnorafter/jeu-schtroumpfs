const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function playerVillage() {
  return {
    faction: 'blue',
    year: 1,
    month: 0,
    monthIndex: 0,
    pop: 5,
    houses: 3,
    food: 80,
    wood: 50,
    fibres: 20,
    stone: 0,
    med: 0,
    tools: 0,
    health: 100,
    morale: 70,
    security: 50,
    fatigue: 0,
    buildings: { garden: 1 },
    construction: { id: 'house', name: 'Maison champignon', remaining: 2, total: 2 },
    missions: [],
    ai: [],
    people: Array.from({ length: 5 }, (_, index) => ({
      id: `blue-${index + 1}`,
      name: `Habitant ${index + 1}`,
      job: 'rest',
      skill: 4,
      health: 100,
      fatigue: 0,
      traits: [],
      skills: {}
    }))
  };
}

test('player assignments drive monthly production, house construction and a valid save/reload', () => {
  const village = playerVillage();

  assert.equal(E.assignPerson(village, 'blue-1', 'gardener').ok, true);
  assert.equal(E.assignPerson(village, 'blue-2', 'builder').ok, true);
  assert.equal(E.assignPerson(village, 'blue-3', 'builder').ok, true);
  assert.equal(E.assignPerson(village, 'blue-4', 'gatherer').reason, 'workforce_capacity');

  const firstMonth = E.monthly(village, 0, 'blue', {});
  assert.equal(firstMonth.activeJobCounts.gardener, 1);
  assert.equal(firstMonth.activeJobCounts.builder, 2);
  assert.equal(firstMonth.gardenFoodProd, 5.5);
  assert.ok(firstMonth.woodProd > 0);

  const firstWork = E.advanceHouseConstruction(village, firstMonth.activeJobCounts.builder);
  assert.deepEqual(firstWork, { advanced: true, completed: false, remaining: 1 });
  assert.equal(village.houses, 3);

  village.monthIndex = 1;
  const secondMonth = E.monthly(village, 1, 'blue', {});
  assert.equal(secondMonth.activeJobCounts.builder, 2);
  const completed = E.advanceHouseConstruction(village, secondMonth.activeJobCounts.builder);
  assert.deepEqual(completed, { advanced: true, completed: true, houses: 4, capacity: 8 });
  assert.equal(village.construction, null);

  const storage = {
    value: null,
    getItem(key) { return key === 'smurfPrototypeSave' ? this.value : null; },
    setItem(key, value) { if (key === 'smurfPrototypeSave') this.value = value; }
  };
  const saved = E.writeSaveToStorage(storage, village);
  assert.equal(saved.ok, true);
  const loaded = E.readSaveFromStorage(storage);
  assert.equal(loaded.ok, true);
  assert.equal(loaded.state.houses, 4);
  assert.equal(loaded.state.people.find(person => person.id === 'blue-1').job, 'gardener');
  assert.equal(loaded.state.people.find(person => person.id === 'blue-2').job, 'builder');
  assert.equal(loaded.state.construction, null);
  assert.equal(loaded.state.food, village.food);
  assert.equal(loaded.state.wood, village.wood);
});
