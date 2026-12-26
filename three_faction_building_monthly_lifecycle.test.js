const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function seededSettlement(faction) {
  const people = Array.from({ length: 15 }, (_, i) => ({
    id: faction + '-resident-' + (i + 1),
    name: faction + ' resident ' + (i + 1),
    job: i < 4 ? 'gardener' : i < 7 ? 'builder' : 'rest',
    role: i < 4 ? 'gardener' : i < 7 ? 'builder' : 'ordinary',
    health: 100, fatigue: 0, skill: 2, traits: [], missionId: null
  }));
  return {
    faction, pop: 15, houses: 7, food: 220, wood: 80, stone: 30,
    fibres: 30, tools: 0, med: 20, knowledge: 0, health: 100,
    morale: 75, security: 55, fatigue: 0,
    buildings: { garden: 1, kitchen: 1, warehouse: 1, infirmary: 1, watch: 1 },
    buildingCondition: { garden: 100, kitchen: 100, warehouse: 100, infirmary: 100, watch: 100 },
    people, animals: [], missions: [], construction: null,
    research: { projects: [], activeProjectId: null, unlocks: [] },
    events: [], eventQueue: [], pendingEvent: null, monthIndex: 0, year: 1
  };
}

function roundTrip(actor, label) {
  const saved = E.serializeSaveState(actor);
  assert.equal(saved.ok, true, label + ': save accepted');
  const loaded = E.parseSaveState(saved.serialized);
  assert.equal(loaded.ok, true, label + ': reload accepted');
  return loaded.state;
}

test('three factions complete multi-month AI building cycles across interruptions and monthly save/reload', () => {
  const factions = ['blue', 'black', 'girls'];
  const actors = factions.map(seededSettlement);
  const completed = Object.fromEntries(factions.map(f => [f, []]));

  for (let month = 0; month < 6; month++) {
    for (const actor of actors) {
      actor.monthIndex = month + 1;
      actor.year = 1;
      // Deliberately interrupt builder availability in month 1; the project must wait.
      const interrupt = month === 1;
      actor.people.forEach((person, index) => {
        if (index < 4) person.job = 'gardener';
        else if (index < 7) person.job = interrupt ? 'rest' : 'builder';
        else person.job = 'rest';
      });
      const economy = E.monthly(actor, month, actor.faction, {}, true);
      assert.ok(economy, actor.faction + ': monthly economy runs');
      const activeBuilders = economy.activeJobCounts.builder || 0;

      if (!actor.construction) {
        const start = E.startAIConstruction(actor);
        if (month === 0) {
          assert.equal(start.started, true, actor.faction + ': workshop starts');
          assert.equal(start.id, 'workshop');
        }
      }

      if (actor.construction) {
        const before = actor.construction.remaining;
        const result = E.advanceAIConstruction(actor, activeBuilders);
        if (interrupt && actor.construction.id === 'workshop') {
          assert.equal(result.reason, 'builders_required', actor.faction + ': construction waits during workforce interruption');
          assert.equal(actor.construction.remaining, before);
        } else if (result.completed) {
          completed[actor.faction].push(result.id);
        }
      }

      assert.deepEqual(E.auditWorkforceIntegrity(actor).issues, [], actor.faction + ': workforce remains valid');
      assert.ok(['food', 'wood', 'stone', 'fibres', 'tools', 'med'].every(key => Number.isFinite(actor[key]) && actor[key] >= 0),
        actor.faction + ': stocks stay finite and non-negative');
      const saved = roundTrip(actor, actor.faction + ' month ' + (month + 1));
      assert.deepEqual(saved.construction, actor.construction, actor.faction + ': active construction survives reload');
      assert.deepEqual(saved.buildings, actor.buildings, actor.faction + ': building registry survives reload');
      assert.equal(saved.houses, actor.houses, actor.faction + ': housing count survives reload');
      Object.assign(actor, saved);
    }
  }

  for (const actor of actors) {
    assert.equal(actor.buildings.workshop, 1, actor.faction + ': workshop exists exactly once');
    assert.equal(actor.houses, 8, actor.faction + ': one house completes after the workshop');
    assert.deepEqual(completed[actor.faction], ['workshop', 'house'],
      actor.faction + ': workshop then house each complete exactly once');
    assert.equal(actor.construction, null, actor.faction + ': no stale completed construction remains');
    const snapshot = JSON.parse(JSON.stringify(actor));
    assert.deepEqual(E.advanceAIConstruction(actor, 3), {
      advanced: false, completed: false, reason: 'no_construction'
    });
    assert.deepEqual(actor, snapshot, actor.faction + ': completed projects cannot be applied twice');
  }
});
