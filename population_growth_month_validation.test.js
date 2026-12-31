const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function village(pending = true) {
  return {
    faction: 'blue',
    monthIndex: 23,
    pop: 1,
    houses: 2,
    pendingPopulationArrival: pending,
    people: [{ id: 'blue-1', name: 'Habitant initial', job: 'rest' }]
  };
}

test('population growth rejects non-finite and non-integer month values without consuming a pending arrival', () => {
  for (const month of [Infinity, -Infinity, NaN, 24.5, 0, -1, Number.MAX_SAFE_INTEGER + 1, true, false, [], [24], {}, null]) {
    const actor = village(true);
    const before = actor.people.slice();
    const result = E.processPopulationGrowth(actor, month, { id: 'blue-arrival', name: 'Arrivant' });
    assert.deepEqual(result, { ok: false, reason: 'invalid_month' }, String(month));
    assert.equal(actor.pendingPopulationArrival, true, String(month));
    assert.equal(actor.pop, 1, String(month));
    assert.deepEqual(actor.people, before, String(month));
  }
});

test('population growth accepts a valid integer month supplied as a numeric string', () => {
  const actor = village(false);
  const result = E.processPopulationGrowth(actor, ' 24 ', { id: 'blue-arrival-24', name: 'Arrivant du mois 24' });
  assert.equal(result.ok, true);
  assert.equal(result.person.arrivalMonth, 24);
  assert.equal(actor.pendingPopulationArrival, false);
  assert.equal(actor.pop, 2);
});

test('an invalid month cannot trigger an arrival even when housing is available', () => {
  const actor = village(false);
  const result = E.processPopulationGrowth(actor, 24.1, { id: 'blue-invalid-arrival' });
  assert.equal(result.reason, 'invalid_month');
  assert.equal(actor.people.length, 1);
  assert.equal(actor.pop, 1);
  assert.equal(actor.pendingPopulationArrival, false);
});


test('population growth rejects values that only coerce to a number', () => {
  for (const month of [true, false, [], [24], {}, null, '24.0', '+24']) {
    const actor = village(false);
    const result = E.processPopulationGrowth(actor, month, { id: 'blue-coerced-arrival' });
    assert.equal(result.reason, 'invalid_month', String(month));
    assert.equal(actor.people.length, 1, String(month));
    assert.equal(actor.pendingPopulationArrival, false, String(month));
  }
});
