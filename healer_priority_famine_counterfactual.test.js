const test = require('node:test');
const assert = require('node:assert/strict');
const engine = require('./engine.js');

function makeFamineActor(faction) {
  return {
    faction, pop: 25, food: 0, wood: 20, fibres: 20, stone: 20, med: 6, tools: 4,
    morale: 65, health: 90, fatigue: 0, security: 55, monthIndex: 0,
    buildings: { kitchen: 1, warehouse: 1, workshop: 1, infirmary: 1, watch: 1 },
    people: Array.from({ length: 25 }, (_, i) => ({
      id: faction + '-medical-' + i,
      job: 'rest',
      skill: 3,
      health: i === 0 ? 62 : i === 1 ? 66 : 100,
      fatigue: 0,
      ...(i === 0 ? { injuryMonths: 8, healthStatus: 'injured' } : {}),
      ...(i === 1 ? { illnessMonths: 8, healthStatus: 'ill' } : {})
    }))
  };
}

function simulate(initial, extendedPriority, months = 60) {
  const actor = JSON.parse(JSON.stringify(initial));
  const metrics = {
    famineMonths: 0,
    shortageResidents: 0,
    treatedMonths: 0,
    healerMonths: 0,
    foodProduction: 0,
    medicineUsed: 0,
    firstFoodRecoveryMonth: null,
    firstBothConditionsClearedMonth: null,
    firstFullHealthRecoveryMonth: null
  };

  for (let month = 0; month < months; month++) {
    actor.monthIndex = month;
    const originalVillageHealth = actor.health;
    const patientBelow90 = actor.people.some(p =>
      Number(p.health ?? 100) < 90 ||
      Number(p.illnessMonths) > 0 ||
      Number(p.injuryMonths) > 0
    );

    // Isolated counterfactual: use the existing aggregate-health trigger to
    // reserve a healer while any resident remains below 90. Restore the true
    // village health before monthly() so only allocation priority is compared.
    if (extendedPriority && patientBelow90 && originalVillageHealth >= 85) {
      actor.health = 84;
    }
    const jobs = engine.allocateAI(actor);
    actor.health = originalVillageHealth;

    const seasonMonth = month < 6 ? 9 : month % 12;
    const result = engine.monthly(actor, seasonMonth, initial.faction, jobs, true);

    if (result.healthShortage > 0) {
      metrics.famineMonths++;
      metrics.shortageResidents += result.healthShortage;
    }
    if (result.peopleTreated > 0) metrics.treatedMonths++;
    if ((result.activeJobCounts.healer || 0) > 0) metrics.healerMonths++;
    metrics.foodProduction += result.foodProd;
    metrics.medicineUsed += result.medUse;

    if (metrics.firstFoodRecoveryMonth === null && actor.food >= 25) {
      metrics.firstFoodRecoveryMonth = month + 1;
    }
    const injured = actor.people[0];
    const ill = actor.people[1];
    if (metrics.firstBothConditionsClearedMonth === null &&
        injured.injuryMonths === 0 && ill.illnessMonths === 0) {
      metrics.firstBothConditionsClearedMonth = month + 1;
    }
    if (metrics.firstFullHealthRecoveryMonth === null &&
        actor.health >= 90 && injured.health >= 90 && ill.health >= 90) {
      metrics.firstFullHealthRecoveryMonth = month + 1;
    }

    const active = Object.values(result.activeJobCounts).reduce((sum, n) => sum + n, 0);
    assert.ok(active <= Math.floor(actor.pop * 0.6), initial.faction + ' workforce cap exceeded in month ' + month);
    assert.deepEqual(engine.auditWorkforceIntegrity(actor).issues, [], initial.faction + ' integrity failure in month ' + month);
    assert.ok(Number.isFinite(actor.food) && actor.food >= 0 && actor.food <= 135);
    assert.ok(Number.isFinite(actor.med) && actor.med >= 0 && actor.med <= 80);
    for (const person of actor.people) {
      assert.ok(person.health >= 0 && person.health <= 100);
      assert.ok(person.fatigue >= 0 && person.fatigue <= 100);
      assert.ok((person.injuryMonths || 0) >= 0 && Number.isFinite(person.injuryMonths || 0));
      assert.ok((person.illnessMonths || 0) >= 0 && Number.isFinite(person.illnessMonths || 0));
    }
  }

  return {
    metrics: {
      ...metrics,
      foodProduction: Number(metrics.foodProduction.toFixed(3)),
      medicineUsed: Number(metrics.medicineUsed.toFixed(3))
    },
    endingFood: Number(actor.food.toFixed(2)),
    endingHealth: Number(actor.health.toFixed(2)),
    injuredHealth: Number(actor.people[0].health.toFixed(2)),
    illHealth: Number(actor.people[1].health.toFixed(2)),
    injuryMonths: actor.people[0].injuryMonths || 0,
    illnessMonths: actor.people[1].illnessMonths || 0
  };
}

test('extended healer priority is compared against the exact V219 famine scenario', () => {
  const results = {};
  for (const faction of ['blue', 'black', 'girls']) {
    const initial = makeFamineActor(faction);
    const current = simulate(initial, false);
    const extended = simulate(initial, true);
    const extended72 = simulate(initial, true, 72);
    results[faction] = { current, extended, extended72 };

    assert.equal(current.injuryMonths, 0, faction + ' current-policy injury must resolve');
    assert.equal(current.illnessMonths, 0, faction + ' current-policy illness must resolve');
    assert.equal(extended.injuryMonths, 0, faction + ' extended-policy injury must resolve');
    assert.equal(extended.illnessMonths, 0, faction + ' extended-policy illness must resolve');
    assert.ok(extended.metrics.healerMonths > current.metrics.healerMonths,
      faction + ' extended policy should reserve more healer months');
    assert.ok(extended.injuredHealth > current.injuredHealth,
      faction + ' extended policy should improve injured resident health');
    assert.ok(extended.illHealth > current.illHealth,
      faction + ' extended policy should improve ill resident health');
    assert.ok(current.metrics.firstFoodRecoveryMonth !== null);
    assert.ok(extended.metrics.firstFoodRecoveryMonth !== null);
    assert.ok(extended72.injuredHealth >= 90 && extended72.illHealth >= 90,
      faction + ' extended priority should restore both residents to at least 90 by month 72');
    assert.ok(extended72.metrics.firstFullHealthRecoveryMonth !== null,
      faction + ' extended priority should record the full-recovery month');
  }

  console.log('V219 FAMINE COUNTERFACTUAL (current vs <90):', JSON.stringify(results));
});
