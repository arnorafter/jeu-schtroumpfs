const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function settlement(patientHealth, condition = {}) {
  const people = Array.from({ length: 10 }, (_, i) => ({
    id: `resident-${i + 1}`,
    name: `Resident ${i + 1}`,
    job: 'rest',
    role: 'ordinary',
    health: 100,
    fatigue: 0,
    skill: 2,
    skills: {},
    traits: []
  }));
  Object.assign(people[0], { health: patientHealth }, condition);
  return {
    faction: 'blue',
    pop: people.length,
    houses: 5,
    food: 100,
    wood: 80,
    fibres: 40,
    stone: 20,
    med: 10,
    tools: 10,
    health: 100,
    morale: 80,
    security: 80,
    fatigue: 0,
    buildings: { infirmary: 1, garden: 1, warehouse: 1, workshop: 1 },
    people,
    animals: [],
    missions: [],
    monthIndex: 1,
    year: 1
  };
}

test('AI reserves a healer below 75 individual health, but not at 75 without active condition', () => {
  const belowThreshold = settlement(74.99);
  const atThreshold = settlement(75);

  const belowJobs = E.allocateAI(belowThreshold);
  const atJobs = E.allocateAI(atThreshold);

  assert.equal(belowJobs.healer, 1, '74.99 health triggers medical workforce reservation');
  assert.equal(atJobs.healer || 0, 0, '75 health does not trigger reservation when village health is normal and no condition is active');
  assert.equal(belowThreshold.people.filter(p => p.job === 'healer').length, 1);
  assert.equal(atThreshold.people.filter(p => p.job === 'healer').length, 0);
});

test('active illness or injury continues to reserve a healer at 75 or above', () => {
  for (const condition of [{ illnessMonths: 1 }, { injuryMonths: 1 }]) {
    const actor = settlement(75, condition);
    const jobs = E.allocateAI(actor);
    assert.equal(jobs.healer, 1);
  }
});
