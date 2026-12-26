const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function village(construction) {
  return {
    faction: 'black',
    pop: 10,
    houses: 10,
    food: 80,
    wood: 100,
    stone: 30,
    fibres: 30,
    tools: 40,
    security: 80,
    health: 100,
    buildings: { garden: 1, kitchen: 1, warehouse: 1 },
    construction,
    people: Array.from({ length: 10 }, (_, i) => ({
      id: 'resident-' + (i + 1),
      name: 'Habitant ' + (i + 1),
      job: 'rest',
      role: 'ordinary',
      health: 100,
      fatigue: 0,
      skill: 2,
      skills: {},
      traits: []
    }))
  };
}

test('unknown legacy construction is quarantined without losing its record or spending more resources', () => {
  const damaged = { id: 'removed_building', name: 'Ancien bâtiment', remaining: 2, total: 3 };
  const actor = village(damaged);
  const before = { wood: actor.wood, stone: actor.stone, fibres: actor.fibres };

  const result = E.advanceAIConstruction(actor, 10);

  assert.equal(result.advanced, false);
  assert.equal(result.completed, false);
  assert.equal(result.reason, 'unknown_building');
  assert.equal(result.quarantined, true);
  assert.equal(actor.construction, null);
  assert.deepEqual(actor.constructionIssues, [{ ...damaged, reason: 'invalid_building' }]);
  assert.deepEqual({ wood: actor.wood, stone: actor.stone, fibres: actor.fibres }, before);
});

test('unknown construction does not reserve builder jobs and AI can resume normal planning', () => {
  const actor = village({ id: 'removed_building', remaining: 2, total: 3 });

  const recovery = E.advanceAIConstruction(actor, 10);
  assert.equal(recovery.quarantined, true);
  const jobs = E.allocateAI(actor);

  assert.equal(actor.construction, null);
  assert.equal(actor.constructionIssues[0].reason, 'invalid_building');
  assert.equal(jobs.builder || 0, 0);
  assert.ok(jobs.gardener > 0 || jobs.gatherer > 0);
  const next = E.startAIConstruction(actor);
  assert.notEqual(next.reason, 'construction_active');
});

test('starting a new AI project clears an invalid legacy construction instead of staying blocked', () => {
  const actor = village({ id: 'removed_building', remaining: 1, total: 1, source: 'ai' });

  const recovered = E.advanceAIConstruction(actor, 10);
  assert.equal(recovered.quarantined, true);
  const result = E.startAIConstruction(actor);

  assert.notEqual(result.reason, 'construction_active');
  assert.equal(actor.construction, null);
  assert.equal(actor.constructionIssues[0].reason, 'invalid_building');
});

test('legacy player house projects are not quarantined as unknown AI buildings', () => {
  const project = { id: 'mission-deferral-1', name: 'Maison champignon', remaining: 2, total: 2 };
  const actor = village(project);

  E.allocateAI(actor);

  assert.equal(actor.construction, project);
  assert.equal(actor.constructionIssues, undefined);
  assert.equal(actor.construction.remaining, 2);
  assert.equal(actor.construction.source, undefined);
  assert.equal(actor.construction && E.advanceHouseConstruction(actor, 2).advanced, true);
});
