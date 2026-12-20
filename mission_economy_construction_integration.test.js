const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const E = require('./engine.js');
const html = fs.readFileSync('./index.html', 'utf8');

function actorWithJobs(jobs, missionIndex = -1) {
  const people = jobs.map((job, i) => ({
    id: `P${i+1}`, job, health: 100, fatigue: 0,
    skills: {construction: 5, agriculture: 5}
  }));
  if (missionIndex >= 0) people[missionIndex].missionId = 'M1';
  return {
    pop: people.length, people, food: 30, wood: 30, fibres: 20,
    med: 0, tools: 0, houses: 5, buildings: {},
    construction: {id:'house', remaining:2, total:2},
    missions: missionIndex >= 0 ? [{id:'M1', team:[missionIndex]}] : []
  };
}

test('mission absence reduces real monthly food output and counts against the shared work cap', () => {
  const jobs = [...Array(6).fill('gardener'), ...Array(4).fill('rest')];
  const baseline = actorWithJobs(jobs);
  const away = actorWithJobs(jobs, 0);
  const baseMonth = E.monthly(baseline, 0, 'blue', {}, false);
  const awayMonth = E.monthly(away, 0, 'blue', {}, false);
  assert.equal(baseMonth.activeJobCounts.gardener, 6);
  assert.equal(awayMonth.activeJobCounts.gardener, 5);
  assert.ok(awayMonth.foodProd < baseMonth.foodProd,
    'an expedition gardener must no longer contribute to village food production');
});

test('mission absence can suspend a house chantier and return restores its two-builder gate', () => {
  const actor = actorWithJobs(['builder','builder', ...Array(8).fill('rest')], 0);
  const awayMonth = E.monthly(actor, 0, 'blue', {}, false);
  assert.equal(awayMonth.activeJobCounts.builder, 1);
  const paused = E.advanceHouseConstruction(actor, awayMonth.activeJobCounts.builder);
  assert.equal(paused.advanced, false);
  assert.equal(paused.reason, 'builders_required');
  assert.equal(actor.construction.remaining, 2);

  delete actor.people[0].missionId;
  actor.missions = [];
  const returnMonth = E.monthly(actor, 0, 'blue', {}, false);
  assert.equal(returnMonth.activeJobCounts.builder, 2);
  const resumed = E.advanceHouseConstruction(actor, returnMonth.activeJobCounts.builder);
  assert.equal(resumed.advanced, true);
  assert.equal(resumed.remaining, 1);
});

test('player and AI production loops both pass the same monthly result to construction', () => {
  assert.match(html, /function monthlyEconomy\(actor, faction, month, isAI=false\)[\s\S]*SmurfEngine\.monthly\(actor,month,faction,jobs,isAI\)/);
  assert.match(html, /function advanceConstruction\(monthResult\)[\s\S]*monthResult\?\.activeJobCounts\?\.builder/);
  assert.match(html, /function advanceAIConstruction\(actor,monthResult\)[\s\S]*monthResult\?\.activeJobCounts\?\.builder/);
  assert.match(html, /const aiMonthResult=monthlyEconomy\(a,a\.faction,currentMonth,true\)[\s\S]*advanceAIConstruction\(a,aiMonthResult\)/);
});
