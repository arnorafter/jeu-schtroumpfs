const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function village(faction, id) {
  return {
    faction,
    name: faction + ' village',
    year: 7,
    month: 4,
    food: 71,
    wood: 24,
    fibres: 19,
    med: 8,
    pop: 3,
    houses: 2,
    people: [
      { id: id + '-p1', name: 'Resident 1', job: 'gardener', health: 94, fatigue: 12, skill: 3 },
      { id: id + '-p2', name: 'Resident 2', job: 'rest', health: 100, fatigue: 4, skill: 2 }
    ],
    animals: [],
    missions: [],
    diplomacyHistory: [{ type: 'contact', month: 18, faction: faction }],
    buildings: { garden: 2, warehouse: 1 }
  };
}

test('complete three-faction world survives storage save, load and a second checkpoint', () => {
  const player = village('blue', 'blue');
  const black = village('black', 'black');
  const girls = village('girls', 'girls');
  const actors = [player, black, girls];
  const world = E.createSharedWorld(20261226, 'blue');
  world.contactsBy = {
    blue: ['black', 'girls'],
    black: ['blue', 'girls'],
    girls: ['blue', 'black']
  };
  world.aiRelations = [
    { a: 'blue', b: 'black', score: 18, history: [{ month: 3, type: 'trade' }], treaties: [], lastActionMonth: 17 },
    { a: 'blue', b: 'girls', score: 22, history: [{ month: 5, type: 'visit' }], treaties: [], lastActionMonth: 19 },
    { a: 'black', b: 'girls', score: 14, history: [], treaties: [], lastActionMonth: 16 }
  ];
  world.sharedProjects = [{ id: 'bridge-blue-black', type: 'bridge', playerFaction: 'blue', partnerFaction: 'black', progress: 2, required: 4, status: 'active', createdMonth: 2, lastProgressMonth: 3 }];
  world.infrastructure = [{ id: 'bridge-1', type: 'bridge', from: 'clearing', to: 'north' }];

  const state = {
    ...player,
    ai: [black, girls],
    sharedWorld: world,
    seed: 20261226,
    eventQueue: [{ kind: 'village', title: 'Rain' }],
    pendingEvent: { kind: 'village', title: 'Harvest' },
    diplomacyHistory: [{ type: 'treaty', rival: 'black', month: 20 }]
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
  assert.deepEqual(loaded.state.sharedWorld.contactsBy, world.contactsBy);
  assert.deepEqual(loaded.state.sharedWorld.aiRelations, world.aiRelations);
  assert.deepEqual(loaded.state.sharedWorld.sharedProjects, world.sharedProjects);
  assert.deepEqual(loaded.state.sharedWorld.infrastructure, world.infrastructure);
  assert.deepEqual(loaded.state.eventQueue, state.eventQueue);
  assert.deepEqual(loaded.state.pendingEvent, state.pendingEvent);
  assert.deepEqual(loaded.state.diplomacyHistory, state.diplomacyHistory);
  assert.deepEqual(loaded.state.ai.map(x => x.faction), ['black', 'girls']);
  assert.deepEqual(loaded.state.ai.map(x => x.people.map(p => p.id)), [
    ['black-p1', 'black-p2'],
    ['girls-p1', 'girls-p2']
  ]);

  const secondSave = E.serializeSaveState(loaded.state);
  assert.equal(secondSave.ok, true, JSON.stringify(secondSave));
  const secondLoad = E.parseSaveState(secondSave.serialized);
  assert.equal(secondLoad.ok, true, JSON.stringify(secondLoad));
  assert.deepEqual(secondLoad.state.sharedWorld, loaded.state.sharedWorld);
  assert.deepEqual(secondLoad.state.ai, loaded.state.ai);
  assert.deepEqual(secondLoad.state.people, loaded.state.people);
});
