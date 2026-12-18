const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const E = require('./engine.js');

test('the engine exposes one interpretation for valid and legacy job values', () => {
  const valid = ['gardener','gatherer','builder','healer','scout','rest','cook','artisan','steward','guard'];
  for (const job of valid) assert.equal(E.effectiveJob({job}), job);
  for (const person of [null, undefined, {}, {job:null}, {job:'woodcutter_old'}, {job:'unknown'}, {job:42}]) {
    assert.equal(E.effectiveJob(person), 'rest');
  }
  assert.equal(E.canWork({job:'woodcutter_old',health:100,fatigue:0}), E.canWork({job:'rest',health:100,fatigue:0}));
});

test('main UI and controller delegate to the engine contract', () => {
  const html = fs.readFileSync('index.html','utf8');
  const controller = fs.readFileSync('controller.check.js','utf8');
  for (const source of [html,controller]) {
    assert.match(source, /function effectiveJob\(p\)\{return window\.SmurfEngine\?\.effectiveJob\(p\)\?\?'rest'\}/);
  }
  assert.match(html, /function workPotential\(p\)\{const job=effectiveJob\(p\)/);
  assert.match(html, /function countJobs\(people\)[\s\S]*?const job=effectiveJob\(p\)/);
});

test('unknown legacy jobs remain persisted while food advice reports effective rest', () => {
  const resident = {id:'legacy',name:'Ancien poste',job:'woodcutter_old',fatigue:8,health:100,skill:3};
  const actor = {people:[resident]};
  const before = JSON.stringify(resident);
  const advice = E.suggestFoodReassignments(actor,3);
  assert.equal(JSON.stringify(resident),before);
  assert.equal(resident.job,'woodcutter_old');
  assert.equal(advice.length,1);
  assert.equal(advice[0].currentJob,'rest');
  assert.ok(['gardener','gatherer'].includes(advice[0].suggestedJob));
});
