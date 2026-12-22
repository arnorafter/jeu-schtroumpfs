const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function settlement(patientHealth, condition = {}, villageHealth = 100) {
  const people = Array.from({ length: 10 }, (_, i) => ({
    id: `resident-${i + 1}`, name: `Resident ${i + 1}`, job: 'rest',
    role: 'ordinary', health: 100, fatigue: 0, skill: 2, skills: {}, traits: []
  }));
  Object.assign(people[0], { health: patientHealth }, condition);
  return {
    faction: 'blue', pop: people.length, houses: 5, food: 100, wood: 80,
    fibres: 40, stone: 20, med: 10, tools: 10, health: villageHealth,
    morale: 80, security: 80, fatigue: 0,
    buildings: { infirmary: 1, garden: 1, warehouse: 1, workshop: 1 },
    people, animals: [], missions: [], monthIndex: 1, year: 1
  };
}

test('AI reserves a healer while an individual resident is strictly below 90 health', () => {
  for (const health of [74.99, 75, 89.99]) {
    const actor = settlement(health);
    const jobs = E.allocateAI(actor);
    assert.equal(jobs.healer, 1, health + ' health must trigger medical reservation');
    assert.equal(actor.people.filter(p => p.job === 'healer').length, 1);
  }
  const atThreshold = settlement(90);
  const jobs = E.allocateAI(atThreshold);
  assert.equal(jobs.healer || 0, 0, '90 health does not trigger reservation without another medical need');
});

test('active illness or injury continues to reserve a healer at or above 90', () => {
  for (const condition of [{ illnessMonths: 1 }, { injuryMonths: 1 }]) {
    const actor = settlement(90, condition);
    assert.equal(E.allocateAI(actor).healer, 1);
  }
});

test('aggregate village health below 85 continues to reserve a healer', () => {
  const actor = settlement(95, {}, 84.99);
  assert.equal(E.allocateAI(actor).healer, 1);
});
