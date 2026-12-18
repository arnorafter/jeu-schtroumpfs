const assert = require('node:assert/strict');
const fs = require('node:fs');
const E = require('./engine.js');

const html = fs.readFileSync('index.html', 'utf8');
const controller = fs.readFileSync('controller.check.js', 'utf8');
const helperPattern = /function effectiveJob\(p\)\{[^}]*\}/;
const htmlHelper = html.match(helperPattern)?.[0];
const controllerHelper = controller.match(helperPattern)?.[0];
assert.ok(htmlHelper, 'main UI must expose the effective-job adapter');
assert.ok(controllerHelper, 'controller check must expose the effective-job adapter');
assert.match(htmlHelper, /window\.SmurfEngine\?\.effectiveJob\(p\)/);
assert.match(controllerHelper, /window\.SmurfEngine\?\.effectiveJob\(p\)/);
assert.doesNotMatch(htmlHelper, /gardener.*gatherer.*builder/);
assert.doesNotMatch(controllerHelper, /gardener.*gatherer.*builder/);
const uiEffectiveJob = new Function('window', `${htmlHelper}; return effectiveJob;`)({SmurfEngine:E});
const controllerEffectiveJob = new Function('window', `${controllerHelper}; return effectiveJob;`)({SmurfEngine:E});
const countHelper = html.match(/function countJobs\(people\)\{[\s\S]*?return out\}/)?.[0];
assert.ok(countHelper, 'UI workforce counter must exist');
const countJobs = new Function('effectiveJob', `${countHelper}; return countJobs;`)(E.effectiveJob);
const valid = ['gardener','gatherer','builder','healer','scout','rest','cook','artisan','steward','guard'];
for (const job of valid) {
  const person = {job};
  assert.equal(E.effectiveJob(person), job);
  assert.equal(uiEffectiveJob(person), job);
  assert.equal(controllerEffectiveJob(person), job);
}
for (const person of [{job:'woodcutter_old'}, {job:undefined}, {}, null, {job:17}]) {
  assert.equal(E.effectiveJob(person), 'rest');
  assert.equal(uiEffectiveJob(person), 'rest');
  assert.equal(controllerEffectiveJob(person), 'rest');
}
assert.equal(E.canWork({job:'woodcutter_old',health:100,fatigue:0}), E.canWork({job:'rest',health:100,fatigue:0}));
const counts = countJobs([
  {job:'woodcutter_old'}, {job:undefined}, {job:'rest'},
  {job:'gardener'}, {job:'scout'}, {job:'builder',missionId:'M1'}
]);
assert.deepEqual(counts, {gardener:1,gatherer:0,builder:0,healer:0,scout:1,rest:3});
assert.match(html, /function workPotential\(p\)\{const job=effectiveJob\(p\)/);
assert.match(html, /Ancien poste inconnu — repos effectif/);
assert.match(html, /effectiveJob\(p\)==='rest'\?'Repos':'Actif'/);
console.log('LEGACY JOB SINGLE SOURCE PASS — engine, UI and controller share one effective-job contract.');
