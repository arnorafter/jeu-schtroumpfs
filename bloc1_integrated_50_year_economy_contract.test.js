const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function settlement(faction, seed) {
  const people = Array.from({ length: 15 }, (_, index) => ({
    id: faction + '-' + seed + '-' + (index + 1),
    name: 'Habitant ' + (index + 1),
    role: 'ordinary',
    job: 'rest',
    skill: 2 + (index % 3),
    health: 100,
    fatigue: (index * 3) % 12,
    traits: [],
    skills: {}
  }));
  const actor = {
    faction,
    pop: 15,
    houses: 8,
    food: 150,
    wood: 110,
    fibres: 70,
    stone: 60,
    med: 24,
    tools: 12,
    knowledge: 0,
    health: 100,
    morale: 78,
    security: 70,
    fatigue: 0,
    buildings: { garden: 2, kitchen: 1, warehouse: 1, workshop: 1, infirmary: 1, watch: 1 },
    buildingCondition: { garden: 100, kitchen: 100, warehouse: 100, workshop: 100, infirmary: 100, watch: 100, house: 100 },
    people,
    animals: [
      { id: faction + '-squirrel-' + seed, species: 'squirrel', health: 90, trust: 60, fatigue: 5, available: true, missionId: null },
      { id: faction + '-owl-' + seed, species: 'owl', health: 88, trust: 58, fatigue: 8, available: true, missionId: null }
    ],
    missions: [],
    construction: null,
    monthIndex: 0,
    year: 1,
    research: {
      projects: [{ id: 'long-study-' + faction, name: 'Étude longue', progress: 0 }],
      activeProjectId: 'long-study-' + faction,
      unlocks: []
    }
  };
  Object.assign(people[0], { health: 70, illnessMonths: 6, healthStatus: 'ill' });
  E.initializeAIFaction(actor, seed, faction === 'blue' ? 0 : faction === 'black' ? 1 : 2);
  return actor;
}

test('50-year integrated economy keeps resources, fatigue, building condition, animal care and research coherent for all factions', () => {
  const summary = {};
  for (const faction of ['blue', 'black', 'girls']) {
    const actor = settlement(faction, 41000 + faction.length);
    const metrics = {
      months: 0,
      foodShortageMonths: 0,
      treatments: 0,
      animalCareEvents: 0,
      researchWorkMonths: 0,
      researchProgress: 0,
      repairs: 0,
      repairMaterials: { wood: 0, stone: 0, fibres: 0 },
      activeWorkerMonths: 0
    };

    for (let monthIndex = 0; monthIndex < 600; monthIndex++) {
      const month = monthIndex % 12;
      actor.monthIndex = monthIndex + 1;
      actor.year = Math.floor(monthIndex / 12) + 1;

      const jobs = E.allocateAI(actor);
      const result = E.monthly(actor, month, faction, jobs, true);
      metrics.months++;
      if (result.healthShortage > 0) metrics.foodShortageMonths++;
      metrics.treatments += result.peopleTreated || 0;
      metrics.researchWorkMonths += result.activeJobCounts.research || 0;
      metrics.researchProgress += result.researchProgress || 0;
      metrics.activeWorkerMonths += Object.values(result.activeJobCounts).reduce((sum, value) => sum + value, 0);

      const animalCare = E.careAnimals(actor);
      metrics.animalCareEvents += animalCare.fed || 0;

      // Repair only when wear is material; existing repair prices and thresholds are unchanged.
      for (const id of ['infirmary', 'workshop', 'watch', 'house']) {
        const condition = Number(actor.buildingCondition?.[id] ?? 100);
        if (condition <= 60) {
          const repaired = E.repairBuilding(actor, id);
          if (repaired.ok) {
            metrics.repairs++;
            for (const resource of ['wood', 'stone', 'fibres']) {
              metrics.repairMaterials[resource] += repaired.cost[resource] || 0;
            }
          }
        }
      }

      assert.ok(actor.people.every(person => Number.isFinite(person.health) && person.health >= 0 && person.health <= 100), faction + ' health bounds month ' + (monthIndex + 1));
      assert.ok(actor.people.every(person => Number.isFinite(person.fatigue) && person.fatigue >= 0 && person.fatigue <= 100), faction + ' fatigue bounds month ' + (monthIndex + 1));
      assert.ok(actor.people.filter(person => person.job !== 'rest' && !person.missionId).length <= Math.floor(actor.pop * 0.6), faction + ' workforce cap month ' + (monthIndex + 1));
      for (const resource of ['food', 'wood', 'fibres', 'stone', 'med', 'tools']) {
        assert.ok(Number.isFinite(actor[resource]) && actor[resource] >= 0, faction + ' ' + resource + ' ledger month ' + (monthIndex + 1));
      }
      for (const [id, condition] of Object.entries(actor.buildingCondition || {})) {
        assert.ok(Number.isFinite(condition) && condition >= 0 && condition <= 100, faction + ' ' + id + ' condition month ' + (monthIndex + 1));
      }
      assert.deepEqual(E.auditWorkforceIntegrity(actor).issues, [], faction + ' workforce integrity month ' + (monthIndex + 1));
    }

    assert.equal(metrics.months, 600);
    assert.ok(metrics.researchWorkMonths > 0, faction + ' research receives real workforce');
    assert.ok(metrics.researchProgress > 0, faction + ' research ledger progresses');
    assert.ok(metrics.animalCareEvents > 0, faction + ' companions receive monthly care');
    assert.ok(metrics.treatments > 0, faction + ' infirmary delivers care');
    assert.ok(metrics.repairs > 0, faction + ' worn buildings can be repaired');
    assert.equal(actor.research.projects[0].progress, 100, faction + ' research project completion is capped');
    assert.ok(actor.research.projects[0].completed, faction + ' research completion is persisted');

    const saved = E.serializeSaveState(actor);
    assert.equal(saved.ok, true, faction + ' 50-year save serializes');
    const loaded = E.parseSaveState(saved.serialized);
    assert.equal(loaded.ok, true, faction + ' 50-year save restores');
    assert.deepEqual(E.auditWorkforceIntegrity(loaded.state).issues, []);
    summary[faction] = metrics;
  }
  console.log('BLOC1-INTEGRATED-50Y-ECONOMY ' + JSON.stringify(summary));
});
