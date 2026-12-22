const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function settlement() {
  const people = Array.from({ length: 10 }, (_, i) => ({
    id: 'resident-' + (i + 1), name: 'Resident ' + (i + 1),
    job: 'rest', role: 'ordinary', health: 100, fatigue: 0,
    skill: 2, skills: {}, traits: []
  }));
  people[0].health = 89;
  // Five residents are already committed to missions: exactly one of the
  // six workforce slots allowed by the 60% cap remains available.
  const missions = [];
  for (let i = 5; i < 10; i++) {
    const id = 'mission-' + i;
    people[i].missionId = id;
    missions.push({ id, team: [i] });
  }
  return {
    faction: 'blue', pop: 10, houses: 5, food: 100, wood: 80,
    fibres: 40, stone: 20, med: 10, tools: 10, health: 100,
    morale: 80, security: 80, fatigue: 0,
    buildings: { infirmary: 1, garden: 1, warehouse: 1, workshop: 1 },
    people, animals: [], missions, monthIndex: 1, year: 1
  };
}

test('medical reservation takes the only remaining slot without exceeding the 60% cap', () => {
  const actor = settlement();
  const jobs = E.allocateAI(actor);
  const activeWorkers = actor.people.filter(p => p.missionId || p.job !== 'rest').length;

  assert.equal(jobs.healer, 1, 'the remaining workforce slot must go to the healer');
  assert.equal(activeWorkers, 6, 'five mission workers plus one village worker must respect the six-person cap');
  assert.equal(actor.people.filter(p => !p.missionId && p.job === 'healer').length, 1);
  assert.equal(actor.people.filter(p => !p.missionId && p.job === 'gardener').length, 0);
  assert.equal(actor.people.filter(p => !p.missionId && p.job === 'gatherer').length, 0);
  assert.deepEqual(E.auditWorkforceIntegrity(actor).issues, []);
});
