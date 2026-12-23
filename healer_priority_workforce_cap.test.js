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
})

test('mission-constrained medical priority skips an exhausted resident and assigns an eligible rested resident', () => {
  const actor = settlement();
  actor.people[0].fatigue = 95; // medically urgent, but cannot take any active job
  actor.people[1].fatigue = 88; // eligible but nearly exhausted
  actor.people[2].fatigue = 30; // best available healer candidate
  actor.people[3].fatigue = 55;
  actor.people[4].fatigue = 70;

  const jobs = E.allocateAI(actor);
  const healer = actor.people.find(p => !p.missionId && p.job === 'healer');
  const activeWorkers = actor.people.filter(p => p.missionId || p.job !== 'rest').length;

  assert.equal(jobs.healer, 1, 'medical need must reserve the remaining workforce slot');
  assert.equal(healer.id, 'resident-3', 'the exhausted patient must not be assigned; the least-fatigued eligible resident takes care');
  assert.equal(actor.people[0].job, 'rest');
  assert.equal(activeWorkers, 6, 'mission workers plus the healer must remain under the 60% cap');
  assert.equal(actor.people.filter(p => p.missionId).length, 5, 'mission reservations must remain intact');
  assert.deepEqual(E.auditWorkforceIntegrity(actor).issues, []);
});
;

test('a resident away on mission does not reserve a healer slot when nobody in the village needs care', () => {
  const actor = settlement();
  actor.people.forEach(person => { delete person.missionId; });
  actor.missions = [];
  const patient = actor.people[0];
  patient.health = 70;
  patient.injuryMonths = 3;
  patient.missionId = 'medical-patient-mission';
  actor.missions.push({ id: 'medical-patient-mission', team: [0] });

  const jobs = E.allocateAI(actor);

  assert.equal(jobs.healer || 0, 0, 'a patient on mission cannot receive monthly infirmary treatment');
  assert.equal(patient.job, 'rest', 'mission reservation remains untouched');
  assert.equal(patient.missionId, 'medical-patient-mission');
  assert.deepEqual(E.auditWorkforceIntegrity(actor).issues, []);
});
