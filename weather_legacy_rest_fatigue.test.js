const assert = require('node:assert/strict');
const E = require('./engine.js');
const actor = {
  faction: 'blue', pop: 3, food: 50, wood: 10, fibres: 10, morale: 70,
  buildings: {},
  people: [
    {id:'legacy-rest', fatigue:12, health:100},
    {id:'explicit-rest', job:'rest', fatigue:15, health:100},
    {id:'active', job:'gardener', fatigue:0, health:100}
  ]
};
E.monthly(actor, 0, 'blue', {});
const legacyRest = actor.people.find(p => p.id === 'legacy-rest');
const explicitRest = actor.people.find(p => p.id === 'explicit-rest');
const active = actor.people.find(p => p.id === 'active');
const before = [legacyRest.fatigue, explicitRest.fatigue, active.fatigue];
assert.equal(legacyRest.job, undefined);
assert.equal(legacyRest.forcedRest, false);
E.applyWeatherImpact(actor, 'storm', () => .99);
assert.equal(legacyRest.fatigue, before[0]);
assert.equal(explicitRest.fatigue, before[1]);
assert.ok(active.fatigue > before[2]);
console.log('WEATHER LEGACY REST PASS');
