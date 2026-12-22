const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function makeSettlement(faction) {
  const people = Array.from({ length: 25 }, (_, i) => ({
    id: faction + '-resident-' + (i + 1), name: 'Resident ' + (i + 1),
    job: 'rest', role: 'ordinary', health: 100, fatigue: 0,
    skill: 2, skills: {}, traits: []
  }));
  Object.assign(people[0], { health: 62, illnessMonths: 8, healthStatus: 'ill' });
  Object.assign(people[1], { health: 66, injuryMonths: 8, healthStatus: 'injured' });
  return {
    faction, pop: 25, houses: 13, food: 180, wood: 80, fibres: 50,
    stone: 30, med: 6, tools: 10, health: 100, morale: 80,
    security: 80, fatigue: 0,
    buildings: { garden: 1, kitchen: 1, warehouse: 1, infirmary: 1, watch: 1, workshop: 1 },
    people, animals: [], missions: [], monthIndex: 0, year: 1
  };
}

function simulate(initial) {
  const actor = JSON.parse(JSON.stringify(initial));
  const metrics = { healerMonths: 0, treatmentMonths: 0, foodProduction: 0, woodProduction: 0, medicineUsed: 0 };
  for (let month = 0; month < 60; month++) {
    actor.monthIndex = month + 1;
    actor.year = Math.floor(month / 12) + 1;
    const jobs = E.allocateAI(actor);
    if ((jobs.healer || 0) > 0) metrics.healerMonths++;
    const result = E.monthly(actor, month % 12, actor.faction, jobs, true);
    if (result.peopleTreated > 0) metrics.treatmentMonths++;
    metrics.foodProduction += result.foodProd;
    metrics.woodProduction += result.woodProd;
    metrics.medicineUsed += result.medUse;
  }
  return {
    metrics,
    patientHealth: actor.people.slice(0, 2).map(p => Number(p.health.toFixed(2))),
    conditionsRemaining: actor.people.slice(0, 2).map(p => ({
      illnessMonths: Number(p.illnessMonths) || 0,
      injuryMonths: Number(p.injuryMonths) || 0
    }))
  };
}

test('90-point healer priority sustains long-term recovery in all three factions', () => {
  for (const faction of ['blue', 'black', 'girls']) {
    const result = simulate(makeSettlement(faction));
    assert.ok(result.conditionsRemaining.every(x => x.illnessMonths === 0 && x.injuryMonths === 0), faction + ': conditions must resolve');
    assert.ok(result.patientHealth.every(health => health > 95), faction + ': both residents should recover above 95 health');
    assert.equal(result.metrics.healerMonths, 32, faction + ': healer reservation duration should match validated 90-point policy');
    assert.equal(result.metrics.treatmentMonths, 32, faction + ': treatments should continue during reserved care');
  }
});
