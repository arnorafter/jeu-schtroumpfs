const test = require('node:test');
const assert = require('node:assert/strict');
const engine = require('./engine.js');

function makeFamineActor(faction) {
  return {
    faction, pop: 25, food: 0, wood: 20, fibres: 20, stone: 20, med: 6, tools: 4,
    morale: 65, health: 90, fatigue: 0, security: 55, monthIndex: 0,
    buildings: { kitchen: 1, warehouse: 1, workshop: 1, infirmary: 1, watch: 1 },
    people: Array.from({ length: 25 }, (_, i) => ({
      id: faction + '-medical-' + i, job: 'rest', skill: 3,
      health: i === 0 ? 62 : i === 1 ? 66 : 100, fatigue: 0,
      ...(i === 0 ? { injuryMonths: 8, healthStatus: 'injured' } : {}),
      ...(i === 1 ? { illnessMonths: 8, healthStatus: 'ill' } : {})
    }))
  };
}

function simulate(initial, months = 60) {
  const actor = JSON.parse(JSON.stringify(initial));
  const metrics = {
    famineMonths: 0, shortageResidents: 0, treatedMonths: 0, healerMonths: 0,
    foodProduction: 0, medicineUsed: 0, firstFoodRecoveryMonth: null,
    firstBothConditionsClearedMonth: null, firstFullHealthRecoveryMonth: null
  };

  for (let month = 0; month < months; month++) {
    actor.monthIndex = month;
    const jobs = engine.allocateAI(actor);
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
    if (metrics.firstFoodRecoveryMonth === null && actor.food >= 25) metrics.firstFoodRecoveryMonth = month + 1;
    const injured = actor.people[0], ill = actor.people[1];
    if (metrics.firstBothConditionsClearedMonth === null && injured.injuryMonths === 0 && ill.illnessMonths === 0) {
      metrics.firstBothConditionsClearedMonth = month + 1;
    }
    if (metrics.firstFullHealthRecoveryMonth === null && actor.health >= 90 && injured.health >= 90 && ill.health >= 90) {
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
    metrics: { ...metrics, foodProduction: Number(metrics.foodProduction.toFixed(3)), medicineUsed: Number(metrics.medicineUsed.toFixed(3)) },
    endingFood: Number(actor.food.toFixed(2)), endingHealth: Number(actor.health.toFixed(2)),
    injuredHealth: Number(actor.people[0].health.toFixed(2)), illHealth: Number(actor.people[1].health.toFixed(2)),
    injuryMonths: actor.people[0].injuryMonths || 0, illnessMonths: actor.people[1].illnessMonths || 0
  };
}

test('90-point healer priority preserves the V219 famine recovery and reaches full health sooner', () => {
  for (const faction of ['blue', 'black', 'girls']) {
    const initial = makeFamineActor(faction);
    const sixty = simulate(initial, 60);
    const oneTwenty = simulate(initial, 120);
    assert.equal(sixty.metrics.famineMonths, 9, faction + ': famine duration remains nine months');
    assert.equal(sixty.metrics.shortageResidents, 69, faction + ': shortage exposure remains 69 person-months');
    assert.equal(sixty.metrics.firstFoodRecoveryMonth, 14, faction + ': food recovery remains month 14');
    assert.equal(sixty.metrics.firstBothConditionsClearedMonth, 6, faction + ': conditions resolve at month 6');
    assert.equal(sixty.metrics.healerMonths, 60, faction + ': healer remains prioritized throughout the 60-month recovery horizon');
    assert.ok(sixty.injuredHealth > 83 && sixty.illHealth > 83, faction + ': both patients improve by month 60');
    assert.ok(oneTwenty.metrics.firstFullHealthRecoveryMonth >= 84 && oneTwenty.metrics.firstFullHealthRecoveryMonth <= 87,
      faction + ': all health values should recover to 90 between months 84 and 87');
    assert.equal(oneTwenty.metrics.healerMonths, 90, faction + ': 90 healer months expected over ten years');
    assert.ok(oneTwenty.injuredHealth >= 97 && oneTwenty.illHealth >= 98, faction + ': both patients should recover strongly by month 120');
  }
});
