const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

test('legacy unknown assignment receives the same monthly rest health recovery as explicit rest', () => {
  const makeActor = job => ({
    faction: 'blue',
    pop: 1,
    houses: 1,
    food: 10,
    wood: 10,
    fibres: 10,
    med: 0,
    tools: 0,
    buildings: {},
    people: [{ id: 'legacy-rest-1', job, health: 80, fatigue: 20 }]
  });

  const explicitRest = makeActor('rest');
  const legacyRest = makeActor('woodcutter_old');

  E.monthly(explicitRest, 0, 'blue', {}, false);
  E.monthly(legacyRest, 0, 'blue', {}, false);

  assert.equal(explicitRest.people[0].health, 80.5);
  assert.equal(legacyRest.people[0].health, explicitRest.people[0].health);
  assert.equal(legacyRest.people[0].job, 'woodcutter_old');
  assert.equal(legacyRest.people[0].forcedRest, false);
});
