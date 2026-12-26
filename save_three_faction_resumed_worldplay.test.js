const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function village(faction) {
  return {
    faction, name: faction + ' village', year: 7, month: 4,
    food: 71, wood: 24, fibres: 19, med: 8, tools: 4,
    pop: 3, houses: 2, morale: 70, security: 50,
    people: [
      { id: faction + '-p1', name: 'Resident 1', job: 'gardener', health: 94, fatigue: 12, skill: 3 },
      { id: faction + '-p2', name: 'Resident 2', job: 'rest', health: 100, fatigue: 4, skill: 2 }
    ],
    animals: [], missions: [],
    buildings: { garden: 2, warehouse: 1 },
    diplomacyHistory: []
  };
}

test('three-faction world resumes economy, queued events and autonomous cooperation after storage reload', () => {
  const blue = village('blue');
  const black = village('black');
  const girls = village('girls');
  const world = E.createSharedWorld(20261226, 'blue');
  world.contactsBy = {
    blue: ['black', 'girls'],
    black: ['blue', 'girls'],
    girls: ['blue', 'black']
  };
  world.aiRelations = [
    { a: 'blue', b: 'black', score: 18, history: [], treaties: [], lastActionMonth: 21 },
    { a: 'blue', b: 'girls', score: 22, history: [], treaties: [], lastActionMonth: 21 },
    {
      a: 'black', b: 'girls', score: 35, history: [], lastActionMonth: 18,
      treaties: [{ type: 'cooperation', status: 'active', startMonth: 0, endMonth: 40 }],
      project: { type: 'bridge', progress: 1, required: 3, completed: 0 }
    }
  ];
  world.sharedProjects = [{
    id: 'bridge-blue-black', type: 'bridge', playerFaction: 'blue',
    partnerFaction: 'black', progress: 1, required: 3, status: 'active',
    createdMonth: 2, lastProgressMonth: 3
  }];
  world.infrastructure = [];

  const state = {
    ...blue,
    ai: [black, girls],
    sharedWorld: world,
    seed: 20261226,
    eventQueue: [{ kind: 'village', title: 'Rain' }],
    pendingEvent: { kind: 'village', title: 'Harvest' }
  };
  const storage = {
    value: null,
    getItem() { return this.value; },
    setItem(key, value) { this.value = value; }
  };

  const saved = E.writeSaveToStorage(() => storage, state);
  assert.equal(saved.ok, true, JSON.stringify(saved));
  const loaded = E.readSaveFromStorage(() => storage);
  assert.equal(loaded.ok, true, JSON.stringify(loaded));

  const resumed = loaded.state;
  const actors = [resumed, ...resumed.ai];
  assert.deepEqual(actors.map(x => x.faction), ['blue', 'black', 'girls']);
  assert.deepEqual(resumed.sharedWorld.contactsBy, world.contactsBy);
  assert.equal(resumed.sharedWorld.aiRelations[2].project.progress, 1);

  // The pending event and queue remain actionable, not merely serializable.
  assert.equal(resumed.pendingEvent.title, 'Harvest');
  assert.equal(E.completePendingEvent(resumed).title, 'Rain');
  assert.equal(resumed.pendingEvent.title, 'Rain');

  // Each faction advances its normal monthly economy after reload.
  const beforeFood = actors.map(x => x.food);
  const monthlyResults = actors.map((actor, index) =>
    E.monthly(actor, 4, actor.faction, {}, index > 0)
  );
  for (let i = 0; i < actors.length; i++) {
    assert.ok(monthlyResults[i].foodProd > 0, actors[i].faction + ' resumes food production');
    assert.ok(actors[i].food !== beforeFood[i], actors[i].faction + ' monthly stocks advance');
  }

  // The persisted cooperation treaty resumes its next scheduled project action.
  const diplomacy = E.advanceAIDiplomacy(actors, resumed.sharedWorld, 21, () => 0.1);
  assert.ok(diplomacy.actions.some(action =>
    action.type === 'joint_project' && action.a === 'black' && action.b === 'girls'
  ), JSON.stringify(diplomacy));
  const relation = resumed.sharedWorld.aiRelations.find(x => x.a === 'black' && x.b === 'girls');
  assert.equal(relation.project.progress, 2);
  assert.equal(relation.project.completed, 0);
  assert.ok(relation.history.some(x => x.type === 'joint_project_progress'));

  // A second storage checkpoint retains both the changed economy and live diplomacy state.
  const checkpoint = E.writeSaveToStorage(() => storage, resumed);
  assert.equal(checkpoint.ok, true, JSON.stringify(checkpoint));
  const restored = E.readSaveFromStorage(() => storage);
  assert.equal(restored.ok, true, JSON.stringify(restored));
  assert.deepEqual(restored.state.aiRelations, undefined);
  const restoredRelation = restored.state.sharedWorld.aiRelations.find(x => x.a === 'black' && x.b === 'girls');
  assert.equal(restoredRelation.project.progress, 2);
  assert.equal(restoredRelation.project.completed, 0);
  assert.equal(restored.state.sharedWorld.sharedProjects[0].status, 'active');
  assert.equal(restored.state.pendingEvent.title, 'Rain');
  assert.deepEqual(restored.state.eventQueue, []);
  for (const faction of ['blue', 'black', 'girls']) {
    const actor = faction === 'blue' ? restored.state : restored.state.ai.find(x => x.faction === faction);
    assert.ok(actor.food > 0, faction + ' retains post-reload food stocks');
    assert.deepEqual(E.auditWorkforceIntegrity(actor).issues, [], faction + ' workforce integrity');
  }
});


test('shared cooperation project advances once per quarter across multiple post-reload months', () => {
  const blue = village('blue');
  const black = village('black');
  const girls = village('girls');
  const world = E.createSharedWorld(20261227, 'blue');
  world.contactsBy = { blue: [], black: ['girls'], girls: ['black'] };
  world.aiRelations = [{
    a: 'black', b: 'girls', score: 35, history: [], lastActionMonth: 18,
    treaties: [{ type: 'cooperation', status: 'active', startMonth: 0, endMonth: 40 }],
    project: { type: 'bridge', progress: 1, required: 3, completed: 0 }
  }];
  world.infrastructure = [];
  const state = { ...blue, ai: [black, girls], sharedWorld: world, seed: 20261227 };
  const storage = {
    value: null,
    getItem() { return this.value; },
    setItem(key, value) { this.value = value; }
  };

  const firstSave = E.writeSaveToStorage(() => storage, state);
  assert.equal(firstSave.ok, true, JSON.stringify(firstSave));
  const firstLoad = E.readSaveFromStorage(() => storage);
  assert.equal(firstLoad.ok, true, JSON.stringify(firstLoad));
  let resumed = firstLoad.state;
  let actors = [resumed, ...resumed.ai];

  // First eligible quarter: one contribution only, even if the same month is processed twice.
  for (const actor of actors) E.monthly(actor, 0, actor.faction, {}, actor.faction !== 'blue');
  const firstQuarter = E.advanceAIDiplomacy(actors, resumed.sharedWorld, 21, () => 0.1);
  assert.equal(firstQuarter.actions.filter(a => a.type === 'joint_project').length, 1);
  assert.equal(resumed.sharedWorld.aiRelations[0].project.progress, 2);
  const duplicateQuarter = E.advanceAIDiplomacy(actors, resumed.sharedWorld, 21, () => 0.1);
  assert.equal(duplicateQuarter.actions.length, 0);
  assert.equal(resumed.sharedWorld.aiRelations[0].project.progress, 2);

  const checkpoint = E.writeSaveToStorage(() => storage, resumed);
  assert.equal(checkpoint.ok, true, JSON.stringify(checkpoint));
  const checkpointLoad = E.readSaveFromStorage(() => storage);
  assert.equal(checkpointLoad.ok, true, JSON.stringify(checkpointLoad));
  resumed = checkpointLoad.state;
  actors = [resumed, ...resumed.ai];

  // Intervening months advance village economies but cannot advance a quarterly project.
  for (const month of [22, 23]) {
    for (const actor of actors) E.monthly(actor, month % 12, actor.faction, {}, actor.faction !== 'blue');
    const result = E.advanceAIDiplomacy(actors, resumed.sharedWorld, month, () => 0.1);
    assert.equal(result.actions.length, 0);
    assert.equal(resumed.sharedWorld.aiRelations[0].project.progress, 2);
  }

  // The next quarter completes the project and materializes its shared bridge once.
  for (const actor of actors) E.monthly(actor, 0, actor.faction, {}, actor.faction !== 'blue');
  const completion = E.advanceAIDiplomacy(actors, resumed.sharedWorld, 24, () => 0.1);
  assert.equal(completion.actions.filter(a => a.type === 'joint_project' && a.completed).length, 1);
  assert.equal(resumed.sharedWorld.aiRelations[0].project.progress, 3);
  assert.equal(resumed.sharedWorld.aiRelations[0].project.completed, 1);
  assert.equal(resumed.sharedWorld.infrastructure.filter(x => x.type === 'bridge').length, 1);
  const duplicateCompletion = E.advanceAIDiplomacy(actors, resumed.sharedWorld, 24, () => 0.1);
  assert.equal(duplicateCompletion.actions.length, 0);
  assert.equal(resumed.sharedWorld.infrastructure.filter(x => x.type === 'bridge').length, 1);

  const finalSave = E.writeSaveToStorage(() => storage, resumed);
  assert.equal(finalSave.ok, true, JSON.stringify(finalSave));
  const finalLoad = E.readSaveFromStorage(() => storage);
  assert.equal(finalLoad.ok, true, JSON.stringify(finalLoad));
  assert.equal(finalLoad.state.sharedWorld.aiRelations[0].project.completed, 1);
  assert.equal(finalLoad.state.sharedWorld.infrastructure.filter(x => x.type === 'bridge').length, 1);
  for (const actor of [finalLoad.state, ...finalLoad.state.ai]) {
    assert.deepEqual(E.auditWorkforceIntegrity(actor).issues, [], actor.faction + ' after multi-month reload');
  }
});
