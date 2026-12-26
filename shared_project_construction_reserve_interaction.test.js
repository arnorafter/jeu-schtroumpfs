const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

test('AI construction cannot make a shared-project contribution consume protected reserves', () => {
  const player = {
    faction: 'blue', known: true, relation: 30,
    wood: 8, fibres: 8, stone: 0, tools: 10,
    health: 70, pop: 12, houses: 8,
    people: [{ id: 'patient-blue', health: 60, illnessMonths: 1 }],
    buildings: {}, construction: null
  };
  const partner = {
    faction: 'black', known: true, relation: 30,
    wood: 13, fibres: 9, stone: 0, tools: 10,
    health: 100, pop: 12, houses: 8, people: [], buildings: {}
  };
  const world = { sharedProjects: [], infrastructure: [] };
  const started = E.startSharedProject(player, partner, world, 'bridge', 0);
  assert.equal(started.ok, true, 'the bilateral project is registered');
  assert.equal(started.project.progress, 0);

  const construction = E.startAIConstruction(player);
  assert.equal(construction.started, true);
  assert.equal(construction.id, 'infirmary');
  assert.deepEqual(construction.cost, { wood: 7, stone: 0, fibres: 3 });
  assert.deepEqual(
    { wood: player.wood, fibres: player.fibres },
    { wood: 1, fibres: 5 },
    'construction spends only its declared cost; the shared project does not silently debit'
  );

  const blocked = E.advanceSharedProjects(world, [player, partner], 1);
  assert.deepEqual(blocked.advanced, []);
  assert.deepEqual(blocked.paused, [started.project.id]);
  assert.equal(world.sharedProjects[0].pauseReason, 'reserve');
  assert.deepEqual(
    { wood: player.wood, fibres: player.fibres, partnerWood: partner.wood, partnerFibres: partner.fibres },
    { wood: 1, fibres: 5, partnerWood: 13, partnerFibres: 9 },
    'a reserve-blocked project must not debit either participant'
  );

  player.wood = 13;
  player.fibres = 9;
  const resumed = E.advanceSharedProjects(world, [player, partner], 2);
  assert.deepEqual(resumed.advanced, [{ id: started.project.id, progress: 1, type: 'bridge' }]);
  assert.deepEqual(
    { wood: player.wood, fibres: player.fibres, partnerWood: partner.wood, partnerFibres: partner.fibres },
    { wood: 12, fibres: 8, partnerWood: 12, partnerFibres: 8 },
    'a resumed contribution leaves the protected 12-wood / 8-fibre reserves intact'
  );
});
