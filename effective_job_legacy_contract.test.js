const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

test('known jobs retain their effective value and unknown legacy jobs resolve to rest', () => {
  for (const job of ['gardener','gatherer','builder','healer','scout','rest','cook','artisan','steward','guard']) {
    assert.equal(E.effectiveJob({job}), job);
    assert.equal(E.effectiveJob(job), job);
  }
  for (const person of [null, undefined, {}, {job:null}, {job:'woodcutter_old'}, {job:'unknown'}, {job:42}]) {
    assert.equal(E.effectiveJob(person), 'rest');
  }
});

test('legacy job normalization never rewrites the saved assignment', () => {
  const person = {id:'legacy-1', job:'woodcutter_old', health:100, fatigue:20};
  assert.equal(E.effectiveJob(person), 'rest');
  assert.equal(person.job, 'woodcutter_old');
  assert.equal(E.canWork(person), true);
  assert.equal(person.job, 'woodcutter_old');
});

test('monthly economy does not count an unknown legacy job as active production', () => {
  const person = {id:'legacy-2', job:'woodcutter_old', health:100, fatigue:20, skill:3};
  const actor = {faction:'blue', pop:1, houses:1, people:[person], food:10, wood:10, fibres:10, med:0, tools:0, buildings:{}};
  const result = E.monthly(actor, 0, 'blue', {}, false);
  assert.equal(result.activeJobCounts.woodcutter_old, undefined);
  assert.equal(result.activeJobCounts.gardener, 0);
  assert.equal(result.foodProd, 0);
  assert.equal(person.job, 'woodcutter_old');
  assert.equal(person.forcedRest, false);
  assert.equal(person.fatigue, 12.2);
});


test('a resolved duplicate identity does not leave a resident permanently unassignable', () => {
  const first = {id:'same-id', job:'rest', health:100, fatigue:0};
  const second = {id:'same-id', job:'rest', health:100, fatigue:0};
  const actor = {faction:'blue', pop:2, monthIndex:4, people:[first, second]};
  E.monthly(actor, 0, 'blue', {}, false);
  assert.equal(second.identityConflict, true, 'the duplicate is detected during the monthly pass');
  actor.people.splice(0, 1);
  const result = E.assignPerson(actor, 'same-id', 'gatherer');
  assert.equal(result.ok, true);
  assert.equal(second.job, 'gatherer');
  assert.equal(second.identityConflict, false);
});
