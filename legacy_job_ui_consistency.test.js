const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('index.html', 'utf8');
const controller = fs.readFileSync('controller.check.js', 'utf8');
const extract = (source, pattern, label) => {
  const match = source.match(pattern);
  assert.ok(match, `${label} helper must exist`);
  return match[0];
};
const helper = extract(html, /function effectiveJob\(p\)\{[^}]*\}/, 'effectiveJob');
const countHelper = extract(html, /function countJobs\(people\)\{[\s\S]*?return out\}/, 'countJobs');
const effectiveJob = new Function(`${helper}; return effectiveJob;`)();
const countJobs = new Function(`${helper}; ${countHelper}; return countJobs;`)();

assert.equal(effectiveJob({job:'woodcutter_old'}), 'rest');
assert.equal(effectiveJob({job:undefined}), 'rest');
assert.equal(effectiveJob({job:'rest'}), 'rest');
assert.equal(effectiveJob({job:'gardener'}), 'gardener');
assert.equal(effectiveJob({job:'scout'}), 'scout');
const counts = countJobs([
  {job:'woodcutter_old'}, {job:undefined}, {job:'rest'},
  {job:'gardener'}, {job:'scout'}, {job:'builder',missionId:'M1'}
]);
assert.deepEqual(counts, {gardener:1,gatherer:0,builder:0,healer:0,scout:1,rest:3});
assert.match(html, /function workPotential\(p\)\{const job=effectiveJob\(p\)/);
assert.match(html, /Ancien poste inconnu — repos effectif/);
assert.match(html, /effectiveJob\(p\)==='rest'\?'Repos':'Actif'/);
assert.match(controller, /function effectiveJob\(p\)/);
assert.match(controller, /const job=effectiveJob\(p\);out\[job\]/);
console.log('LEGACY JOB UI CONSISTENCY PASS — stale and missing jobs display/count as rest; valid roles remain unchanged.');
