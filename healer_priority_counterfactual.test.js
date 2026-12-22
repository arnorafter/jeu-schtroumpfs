const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function makeSettlement(faction = 'blue') {
  const people = Array.from({ length: 25 }, (_, i) => ({
    id: `${faction}-resident-${i + 1}`,
    name: `Resident ${i + 1}`,
    job: 'rest',
    role: 'ordinary',
    health: 100,
    fatigue: 0,
    skill: 2,
    skills: {},
    traits: []
  }));
  Object.assign(people[0], { health: 62, illnessMonths: 8, healthStatus: 'ill' });
  Object.assign(people[1], { health: 66, injuryMonths: 8, healthStatus: 'injured' });

  return {
    faction,
    pop: 25,
    houses: 13,
    food: 180,
    wood: 80,
    fibres: 50,
    stone: 30,
    med: 6,
    tools: 10,
    health: 100,
    morale: 80,
    security: 80,
    fatigue: 0,
    buildings: { garden: 1, kitchen: 1, warehouse: 1, infirmary: 1, watch: 1, workshop: 1 },
    people,
    animals: [],
    missions: [],
    monthIndex: 0,
    year: 1
  };
}

function runPolicy(initial, extendedPriority) {
  const actor = JSON.parse(JSON.stringify(initial));
  const metrics = {
    healerMonths: 0,
    treatmentMonths: 0,
    totalFoodProduction: 0,
    totalWoodProduction: 0,
    totalMedicineUsed: 0
  };

  for (let month = 0; month < 60; month++) {
    actor.monthIndex = month + 1;
    actor.year = Math.floor(month / 12) + 1;

    const originalVillageHealth = actor.health;
    const needsExtendedCare = actor.people.some(p =>
      Number(p.health ?? 100) < 90 ||
      Number(p.illnessMonths) > 0 ||
      Number(p.injuryMonths) > 0
    );

    // Counterfactual only: use the existing aggregate-health trigger to reserve
    // the healer whenever an individual patient remains below 90. Restore the
    // real aggregate health before monthly simulation; production code is untouched.
    if (extendedPriority && needsExtendedCare && originalVillageHealth >= 85) {
      actor.health = 84;
    }
    const jobs = E.allocateAI(actor);
    actor.health = originalVillageHealth;

    if ((jobs.healer || 0) > 0) metrics.healerMonths++;
    const result = E.monthly(actor, month % 12, factionFor(actor), jobs, true);
    if (result.peopleTreated > 0) metrics.treatmentMonths++;
    metrics.totalFoodProduction += result.foodProd;
    metrics.totalWoodProduction += result.woodProd;
    metrics.totalMedicineUsed += result.medUse;
  }

  return {
    metrics,
    patientHealth: actor.people.slice(0, 2).map(p => Number(p.health.toFixed(2))),
    conditionsRemaining: actor.people.slice(0, 2).map(p => ({
      illnessMonths: Number(p.illnessMonths) || 0,
      injuryMonths: Number(p.injuryMonths) || 0
    })),
    finalFood: Number(actor.food.toFixed(2)),
    finalWood: Number(actor.wood.toFixed(2)),
    finalMedicine: Number(actor.med.toFixed(2))
  };
}

function factionFor(actor) {
  return actor.faction;
}

test('counterfactual healer priority to 90 improves individual recovery without changing production rules', () => {
  const factions = ['blue', 'black', 'girls'];
  const results = {};

  for (const faction of factions) {
    const initial = makeSettlement(faction);
    const current = runPolicy(initial, false);
    const extended = runPolicy(initial, true);
    results[faction] = { current, extended };

    assert.ok(current.conditionsRemaining.every(x => x.illnessMonths === 0 && x.injuryMonths === 0));
    assert.ok(extended.conditionsRemaining.every(x => x.illnessMonths === 0 && x.injuryMonths === 0));
    assert.ok(extended.patientHealth.every((health, i) => health > current.patientHealth[i]),
      `${faction}: extended priority should improve both patients' final health`);
    assert.ok(extended.metrics.healerMonths > current.metrics.healerMonths,
      `${faction}: extended priority should reserve more healer months`);
  }

  console.log('HEALER PRIORITY COUNTERFACTUAL (current vs <90):', JSON.stringify(results));
});
