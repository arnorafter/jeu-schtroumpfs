const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function seeded(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function village(faction, index) {
  const people = Array.from({ length: 20 }, (_, i) => ({
    id: faction + '-resident-' + (i + 1),
    name: 'Habitant ' + (i + 1),
    job: 'rest',
    role: 'ordinary',
    health: 100,
    fatigue: 0,
    skill: 2,
    skills: {},
    traits: []
  }));
  const actor = {
    faction, name: faction, aiIndex: index, pop: 20, houses: 12,
    food: 180, wood: 70, fibres: 45, stone: 35, med: 12, tools: 0,
    knowledge: 0, health: 100, morale: 75, security: 30, fatigue: 0,
    buildings: { garden: 1, kitchen: 1, warehouse: 1 },
    people, animals: [], missions: [], construction: null,
    monthIndex: 0, year: 1, events: [], eventQueue: [], pendingEvent: null
  };
  E.initializeAIFaction(actor, 99173 + index, index);
  return actor;
}

function roundTrip(state, label) {
  const saved = E.serializeSaveState(state);
  assert.equal(saved.ok, true, label + ': save');
  const loaded = E.parseSaveState(saved.serialized);
  assert.equal(loaded.ok, true, label + ': reload');
  return loaded.state;
}

test('three-faction economy compounds real monthly production, upkeep and construction across annual reloads', () => {
  const factions = ['blue', 'black', 'girls'];
  const initial = factions.map(village);
  let world = { ...initial[0], ai: initial.slice(1), seed: 20261226 };
  const randoms = factions.map((_, i) => seeded(20261226 + i * 997));
  const totals = Object.fromEntries(factions.map(f => [f, {
    woodUpkeep: 0, fibreUpkeep: 0, foodProduced: 0, woodProduced: 0,
    fibreProduced: 0, constructionStarts: 0, constructionCompletions: 0
  }]));

  for (let monthIndex = 0; monthIndex < 60; monthIndex++) {
    const actors = [world, ...world.ai];
    for (let i = 0; i < actors.length; i++) {
      const actor = actors[i];
      const faction = factions[i];
      actor.monthIndex = monthIndex + 1;
      actor.year = Math.floor(monthIndex / 12) + 1;
      const jobs = E.allocateAI(actor);
      const result = E.monthly(actor, monthIndex % 12, faction, jobs, i > 0);
      assert.ok(Number.isFinite(result.upkeep.wood) && result.upkeep.wood >= 0);
      assert.ok(Number.isFinite(result.upkeep.fibres) && result.upkeep.fibres >= 0);
      totals[faction].woodUpkeep += result.upkeep.wood;
      totals[faction].fibreUpkeep += result.upkeep.fibres;
      totals[faction].foodProduced += result.foodProd || 0;
      totals[faction].woodProduced += result.woodProd || 0;
      totals[faction].fibreProduced += result.fibreProd || 0;
      E.careAnimals(actor);
      E.applyWeatherImpact(actor, monthIndex % 11 === 4 ? 'storm' : monthIndex % 7 === 2 ? 'rain' : 'calm', randoms[i]);

      if (actor.construction) {
        const progress = E.advanceAIConstruction(actor, result.activeJobCounts.builder || 0);
        if (progress.completed) totals[faction].constructionCompletions++;
      } else {
        const started = E.startAIConstruction(actor);
        if (started.started) totals[faction].constructionStarts++;
      }

      for (const resource of ['food', 'wood', 'stone', 'fibres', 'med', 'tools']) {
        assert.ok(Number.isFinite(actor[resource]), faction + ' ' + resource + ' finite at month ' + (monthIndex + 1));
        assert.ok(actor[resource] >= 0, faction + ' ' + resource + ' never negative at month ' + (monthIndex + 1));
      }
      assert.deepEqual(E.auditWorkforceIntegrity(actor).issues, [], faction + ' workforce integrity');
    }

    if ((monthIndex + 1) % 12 === 0) {
      const before = [world, ...world.ai].map(actor => ({
        faction: actor.faction,
        food: actor.food, wood: actor.wood, stone: actor.stone,
        fibres: actor.fibres, med: actor.med, tools: actor.tools,
        construction: actor.construction && { ...actor.construction }
      }));
      world = roundTrip(world, 'annual checkpoint ' + (monthIndex + 1));
      const after = [world, ...world.ai].map(actor => ({
        faction: actor.faction,
        food: actor.food, wood: actor.wood, stone: actor.stone,
        fibres: actor.fibres, med: actor.med, tools: actor.tools,
        construction: actor.construction && { ...actor.construction }
      }));
      assert.deepEqual(after, before, 'all three economies and active constructions survive annual reload');
    }
  }

  for (const faction of factions) {
    const t = totals[faction];
    assert.ok(t.woodUpkeep > 0, faction + ' paid building maintenance');
    assert.ok(t.fibreUpkeep > 0, faction + ' paid fibre maintenance');
    assert.ok(t.foodProduced > 0, faction + ' produced food during the simulation');
    assert.ok(t.woodProduced > 0, faction + ' produced wood during the simulation');
    assert.ok(t.fibreProduced > 0, faction + ' produced fibres during the simulation');
    assert.ok(t.constructionStarts > 0, faction + ' autonomously started construction');
    assert.ok(t.constructionCompletions > 0, faction + ' completed at least one construction during the five-year simulation');
    assert.ok(t.constructionCompletions <= t.constructionStarts, faction + ' cannot complete more constructions than it started');
  }
  console.log('FIVE-YEAR THREE-FACTION ECONOMY', JSON.stringify(totals));
});
