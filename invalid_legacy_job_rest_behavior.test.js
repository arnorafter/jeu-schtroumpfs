const assert = require('node:assert/strict');
const E = require('./engine.js');

// A stale/unknown assignment must not become unpaid, fatigue-producing work.
// Keep the raw value untouched: this is compatibility handling, not save repair.
const actor = {
  faction: 'blue', pop: 2, food: 40, wood: 10, fibres: 10, morale: 70,
  buildings: {},
  people: [
    {id:'legacy-invalid-job', job:'woodcutter_old', fatigue:30, health:100},
    {id:'valid-worker', job:'gardener', fatigue:0, health:100}
  ]
};
E.monthly(actor, 0, 'blue', {});
const invalid = actor.people[0];
const worker = actor.people[1];
assert.equal(invalid.job, 'woodcutter_old', 'unknown persisted job is not silently rewritten');
assert.equal(invalid.forcedRest, false, 'unknown job is treated as rest, not forced rest');
assert.ok(invalid.fatigue < 30, 'unknown-job resident recovers fatigue as a resting resident');
assert.equal(worker.forcedRest, false, 'valid worker remains active under the 60% cap');
assert.ok(worker.fatigue > 0, 'valid worker receives normal work fatigue');
const beforeInvalid = invalid.fatigue;
const beforeWorker = worker.fatigue;
E.applyWeatherImpact(actor, 'storm', () => .99);
assert.equal(invalid.fatigue, beforeInvalid, 'unknown-job resident is protected from storm fatigue');
assert.ok(worker.fatigue > beforeWorker, 'active worker still receives storm fatigue');
console.log('INVALID LEGACY JOB PASS — unknown assignment preserved but handled as rest; active worker remains productive.');
