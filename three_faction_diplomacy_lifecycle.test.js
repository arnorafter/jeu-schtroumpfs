const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function village(faction, overrides = {}) {
  return {
    faction, pop: 12, houses: 8, food: 80, wood: 30, fibres: 20,
    stone: 12, med: 8, tools: 5, morale: 70, relation: 0,
    people: [], missions: [], ...overrides
  };
}

function contacts(world, pairs) {
  world.contactsBy = world.contactsBy || {};
  for (const [a, b] of pairs) {
    world.contactsBy[a] = [...new Set([...(world.contactsBy[a] || []), b])];
    world.contactsBy[b] = [...new Set([...(world.contactsBy[b] || []), a])];
  }
}

test('three-faction diplomacy: contacts gate treaties, trade, aid and shared projects', () => {
  const blue = village('blue');
  const black = village('black');
  const girls = village('girls');
  const actors = [blue, black, girls];
  const world = E.createSharedWorld(1512026, 'blue');

  // A treaty cannot be initiated without reciprocal discovery/contact.
  const hidden = E.advanceAIDiplomacy(actors, world, 0, () => 0);
  assert.equal(hidden.contacts, 0);
  assert.equal(hidden.actions.length, 0);

  // Once contact is reciprocal, the relationship can produce a non-aggression treaty.
  contacts(world, [['blue', 'black']]);
  world.aiRelations = [{a:'blue',b:'black',score:20,history:[],treaties:[],lastActionMonth:-1}];
  const treatyTurn = E.advanceAIDiplomacy(actors, world, 0, () => 0.1);
  assert.ok(treatyTurn.treaties.some(t => t.type === 'non_aggression'));
  const relation = world.aiRelations.find(r => r.a === 'blue' && r.b === 'black');
  assert.equal(relation.treaties[0].status, 'active');

  // Expiry is processed even on a month with no quarterly diplomatic action.
  relation.treaties[0].endMonth = 2;
  E.advanceAIDiplomacy(actors, world, 3, () => 0.99);
  assert.equal(relation.treaties[0].status, 'expired');

  // A reciprocal contact enables a resource-balanced autonomous trade.
  // Isolate this pair so a separate blue-black trade cannot affect the pair totals.
  world.contactsBy = {};
  contacts(world, [['black', 'girls']]);
  const beforeTrade = {
    blackWood: black.wood, blackFibres: black.fibres,
    girlsWood: girls.wood, girlsFibres: girls.fibres
  };
  const tradeTurn = E.advanceAIDiplomacy(actors, world, 6, () => 0.3);
  assert.ok(tradeTurn.actions.some(a => a.type === 'trade'));
  assert.equal(black.wood + girls.wood, beforeTrade.blackWood + beforeTrade.girlsWood);
  assert.equal(black.fibres + girls.fibres, beforeTrade.blackFibres + beforeTrade.girlsFibres);
  assert.ok(black.diplomacyHistory.some(x => x.type === 'ai_trade'));
  assert.ok(girls.diplomacyHistory.some(x => x.type === 'ai_trade'));

  // Mutual aid respects donor reserves and transfers only the declared quantity.
  const donorFood = blue.food;
  const recipientFood = girls.food;
  const aid = E.resolveMutualAid(blue, girls, 'food', 3, 7);
  assert.equal(aid.ok, true);
  assert.equal(blue.food, donorFood - 3);
  assert.equal(girls.food, recipientFood + 3);
  const unsafeAid = E.resolveMutualAid(blue, girls, 'food', 999, 8);
  assert.equal(unsafeAid.ok, false);
  assert.equal(unsafeAid.reason, 'reserve');

  // A cooperation treaty funds a three-stage project; completion changes the shared map.
  const cooperation = {a:'black',b:'girls',score:35,history:[],treaties:[
    {type:'cooperation',status:'active',startMonth:0,endMonth:20}
  ],lastActionMonth:-1};
  const before = world.infrastructure?.length || 0;
  for (let month = 1; month <= 3; month++) {
    const result = E.resolveJointProject(black, girls, cooperation, month, world);
    assert.equal(result.ok, true);
  }
  assert.equal(cooperation.project.completed, 1);
  assert.equal((world.infrastructure || []).length, before + 1);
  assert.equal(world.infrastructure.at(-1).type, 'bridge');
  assert.ok(black.morale > 70 && girls.morale > 70);

  // Diplomatic history and current stocks survive a save round-trip.
  for (const actor of actors) {
    const saved = E.serializeSaveState(actor);
    assert.equal(saved.ok, true);
    const loaded = E.parseSaveState(saved.serialized);
    assert.equal(loaded.ok, true);
    assert.deepEqual(loaded.state.diplomacyHistory, actor.diplomacyHistory);
    assert.equal(loaded.state.food, actor.food);
  }
});
