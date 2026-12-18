const assert = require('node:assert/strict');
const E = require('./engine.js');

const actor = {
  faction: 'blue', pop: 5, houses: 3, food: 100, wood: 20, fibres: 20,
  morale: 80, buildings: {}, people: [
    {id:'p1',job:'gardener',fatigue:0,health:100},
    {id:'p2',job:'gatherer',fatigue:0,health:100},
    {id:'p3',job:'builder',fatigue:0,health:100},
    {id:'p4',job:'scout',fatigue:80,health:100},
    {id:'p5',job:'artisan',fatigue:90,health:100}
  ]
};
const month = E.monthly(actor, 1, 'blue', {});
assert.equal(month.activeJobCounts.gardener + month.activeJobCounts.gatherer + month.activeJobCounts.builder + month.activeJobCounts.scout + month.activeJobCounts.artisan, 3);
const resting = actor.people.filter(p => p.forcedRest);
assert.equal(resting.length, 2);
const before = resting.map(p => p.fatigue);
E.applyWeatherImpact(actor, 'storm', () => .99);
resting.forEach((p,i) => assert.equal(p.fatigue, before[i], 'forced-rest resident must not receive weather fatigue'));
const active = actor.people.filter(p => !p.forcedRest && p.job !== 'rest' && !p.missionId);
assert.ok(active.length > 0);
assert.ok(active.every(p => p.fatigue > 0));
console.log('WEATHER FORCED-REST PASS — storm fatigue applies only to working residents, not residents resting under the 60% cap.');
