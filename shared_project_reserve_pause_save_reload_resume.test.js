const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function village(faction) {
  return {
    faction,
    pop: 12,
    houses: 8,
    health: 100,
    morale: 70,
    relation: 30,
    food: 40,
    wood: 12,
    stone: 0,
    fibres: 8,
    tools: 0,
    people: [],
    buildings: {},
    construction: null
  };
}

function saveAndReload(world) {
  const saved = E.serializeSaveState({ sharedWorld: world });
  assert.equal(saved.ok, true, 'a paused shared project must remain saveable');
  return JSON.parse(saved.serialized).sharedWorld;
}

test('a reserve-paused shared project survives save/reload, resumes after real stock recovery and cannot double-charge after another reload', () => {
  const blue = village('blue');
  const black = village('black');
  let world = {
    infrastructure: [],
    sharedProjects: [{
      id: 'save-resume-blue-black-bridge',
      type: 'bridge',
      playerFaction: 'blue',
      partnerFaction: 'black',
      progress: 0,
      required: 3,
      status: 'active',
      createdMonth: 0,
      lastProgressMonth: null
    }]
  };

  const firstAttempt = E.advanceSharedProjects(world, [blue, black], 1);
  assert.deepEqual(firstAttempt.advanced, []);
  assert.deepEqual(firstAttempt.paused, ['save-resume-blue-black-bridge']);
  assert.equal(world.sharedProjects[0].pauseReason, 'reserve');
  assert.deepEqual(
    [blue.wood, blue.fibres, black.wood, black.fibres],
    [12, 8, 12, 8],
    'the first pause must not debit either participant'
  );

  world = saveAndReload(world);
  assert.equal(world.sharedProjects[0].pauseReason, 'reserve');
  assert.equal(world.sharedProjects[0].progress, 0);

  // Simulate real resource recovery between months; do not bypass the reserve
  // rule or modify project progress directly.
  blue.wood += 1;
  blue.fibres += 1;
  black.wood += 1;
  black.fibres += 1;

  const resumed = E.advanceSharedProjects(world, [blue, black], 2);
  assert.deepEqual(resumed.advanced, [{
    id: 'save-resume-blue-black-bridge',
    progress: 1,
    type: 'bridge'
  }]);
  assert.deepEqual(resumed.paused, []);
  assert.equal(world.sharedProjects[0].progress, 1);
  assert.equal(world.sharedProjects[0].lastProgressMonth, 2);
  assert.deepEqual(
    [blue.wood, blue.fibres, black.wood, black.fibres],
    [12, 8, 12, 8],
    'each partner contributes exactly one unit and retains protected reserves'
  );

  // Persist the successful contribution, reload, then retry the same month.
  world = saveAndReload(world);
  const stocksAfterReload = [blue.wood, blue.fibres, black.wood, black.fibres];
  const retry = E.advanceSharedProjects(world, [blue, black], 2);
  assert.deepEqual(retry.advanced, []);
  assert.deepEqual(retry.completed, []);
  assert.deepEqual(retry.paused, []);
  assert.equal(world.sharedProjects[0].progress, 1);
  assert.deepEqual(
    [blue.wood, blue.fibres, black.wood, black.fibres],
    stocksAfterReload,
    'same-month retry after reload must not debit resources twice'
  );

  const integrity = E.auditSharedProjectIntegrity({ sharedWorld: world });
  assert.deepEqual(integrity.issues, []);
});
