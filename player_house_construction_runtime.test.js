const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function houseProject(remaining = 2) {
  return {
    houses: 7,
    construction: { id: 'house', name: 'Maison champignon', remaining, total: 2 }
  };
}

test('house construction does not progress or mutate housing with fewer than two active builders', () => {
  for (const activeBuilders of [0, 1]) {
    const village = houseProject();
    const before = structuredClone(village);
    const result = E.advanceHouseConstruction(village, activeBuilders);
    assert.equal(result.advanced, false);
    assert.equal(result.completed, false);
    assert.equal(result.reason, 'builders_required');
    assert.deepEqual(village, before, 'insufficient builders leave the whole project unchanged');
  }
});

test('house construction consumes one month of work when two active builders are available', () => {
  const village = houseProject(2);
  const result = E.advanceHouseConstruction(village, 2);
  assert.deepEqual(result, { advanced: true, completed: false, remaining: 1 });
  assert.equal(village.construction.remaining, 1);
  assert.equal(village.houses, 7, 'housing capacity is not granted before completion');
});

test('completed house construction grants exactly one house and cannot be applied twice', () => {
  const village = houseProject(1);
  const completed = E.advanceHouseConstruction(village, 2);
  assert.deepEqual(completed, { advanced: true, completed: true, houses: 8, capacity: 16 });
  assert.equal(village.construction, null);
  const afterCompletion = structuredClone(village);
  const repeated = E.advanceHouseConstruction(village, 2);
  assert.deepEqual(repeated, { advanced: false, completed: false, reason: 'no_construction' });
  assert.deepEqual(village, afterCompletion, 'a completed house cannot increase housing twice');
});
