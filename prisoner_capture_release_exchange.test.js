const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function village(faction, overrides = {}) {
  return {
    faction, pop: 2, houses: 3, food: 20, wood: 30, fibres: 20,
    stone: 15, med: 8, tools: 5, relation: -30,
    people: [{
      id: faction + '-resident-1', name: faction + ' Habitant',
      job: 'gardener', role: 'ordinary', health: 73, fatigue: 41,
      skill: 4, skills: { agriculture: 5, construction: 3 },
      traits: ['patient'], illnessMonths: 1, injuryMonths: 0
    }],
    prisoners: [], diplomacyHistory: [],
    ...overrides
  };
}

function capturePair() {
  const captor = village('blue');
  const owner = village('black');
  const result = E.resolveCapture(captor, owner, { score: -30, treaties: [] }, 7);
  assert.equal(result.ok, true);
  return { captor, owner, prisoner: result.captive };
}

test('capture removes one ordinary resident, costs two rations and preserves the complete resident record', () => {
  const captor = village('blue');
  const owner = village('black', {
    pop: 3,
    people: [
      { id: 'mission', name: 'En mission', missionId: 'M1', role: 'ordinary' },
      { id: 'special', name: 'Personnage unique', unique: true, role: 'special' },
      { id: 'ordinary', name: 'Habitant ordinaire', role: 'ordinary', health: 73, fatigue: 41,
        skill: 4, skills: { agriculture: 5 }, traits: ['patient'], illnessMonths: 1 }
    ]
  });
  const beforeFood = captor.food;

  const result = E.resolveCapture(captor, owner, { score: -30, treaties: [] }, 7);

  assert.equal(result.ok, true);
  assert.equal(result.prisonerId, 'ordinary');
  assert.equal(captor.food, beforeFood - 2);
  assert.equal(owner.pop, 2);
  assert.deepEqual(owner.people.map(p => p.id), ['mission', 'special']);
  assert.deepEqual(result.captive.resident, {
    id: 'ordinary', name: 'Habitant ordinaire', role: 'ordinary',
    health: 73, fatigue: 41, skill: 4, skills: { agriculture: 5 },
    traits: ['patient'], illnessMonths: 1
  });
  assert.equal(result.captive.ownerFaction, 'black');
  assert.equal(result.captive.captorFaction, 'blue');
  assert.equal(captor.prisoners.length, 1);
});

test('capture is rejected when relations are not sufficiently degraded without changing either village', () => {
  const captor = village('blue');
  const owner = village('black');
  const before = JSON.stringify({ captor, owner });

  const result = E.resolveCapture(captor, owner, { score: -19, treaties: [] }, 7);

  assert.deepEqual(result, { ok: false, reason: 'relation' });
  assert.equal(JSON.stringify({ captor, owner }), before);
});

test('an active non-aggression pact blocks capture without spending provisions', () => {
  const captor = village('blue');
  const owner = village('black');
  const before = { food: captor.food, pop: owner.pop, people: owner.people.length };
  const result = E.resolveCapture(captor, owner, {
    score: -50,
    treaties: [{ type: 'non_aggression', status: 'active', endMonth: 9 }]
  }, 7);

  assert.deepEqual(result, { ok: false, reason: 'non_aggression_pact' });
  assert.deepEqual({ food: captor.food, pop: owner.pop, people: owner.people.length }, before);
});

test('mission members and unique characters cannot be captured', () => {
  const captor = village('blue');
  const owner = village('black', {
    people: [
      { id: 'mission', name: 'En mission', missionId: 'M1', role: 'ordinary' },
      { id: 'special', name: 'Personnage unique', unique: true, role: 'special' }
    ]
  });
  const result = E.resolveCapture(captor, owner, -30, 7);

  assert.deepEqual(result, { ok: false, reason: 'no_eligible_resident' });
  assert.equal(captor.food, 20);
  assert.equal(owner.pop, 2);
  assert.equal(captor.prisoners.length, 0);
});

test('capture respects the three-prisoner limit and insufficient provisions', () => {
  const captor = village('blue', { prisoners: [{ id: 'p1' }, { id: 'p2' }, { id: 'p3' }] });
  const owner = village('black');
  const capped = E.resolveCapture(captor, owner, -30, 7);
  assert.deepEqual(capped, { ok: false, reason: 'capacity' });
  captor.prisoners = [];
  captor.food = 1;
  const noFood = E.resolveCapture(captor, owner, -30, 7);
  assert.deepEqual(noFood, { ok: false, reason: 'provisions' });
  assert.equal(owner.people.length, 1);
  assert.equal(owner.pop, 2);
});

test('release without ransom restores the resident and all individual attributes', () => {
  const { captor, owner, prisoner } = capturePair();
  const result = E.resolvePrisonerRelease(owner, captor, prisoner.id, {}, 8);

  assert.equal(result.ok, true);
  assert.equal(result.prisonerId, prisoner.id);
  assert.equal(owner.pop, 2);
  assert.deepEqual(owner.people[0], {
    id: 'black-resident-1', name: 'black Habitant', job: 'gardener',
    role: 'ordinary', health: 73, fatigue: 41, skill: 4,
    skills: { agriculture: 5, construction: 3 }, traits: ['patient'],
    illnessMonths: 1, injuryMonths: 0
  });
  assert.equal(captor.prisoners.length, 0);
});

test('release with ransom transfers only the verified amount and leaves no negative stock', () => {
  const { captor, owner, prisoner } = capturePair();
  const beforeOwner = owner.food;
  const beforeHolder = captor.food;
  const result = E.resolvePrisonerRelease(owner, captor, prisoner.id, { resource: 'food', amount: 4 }, 8);

  assert.equal(result.ok, true);
  assert.equal(owner.food, beforeOwner - 4);
  assert.equal(captor.food, beforeHolder + 4);
  assert.ok(owner.food >= 0);
  assert.equal(captor.prisoners.length, 0);
});

test('release refuses unavailable ransom or full housing without any partial transfer', () => {
  const a = capturePair();
  const before = { ownerFood: a.owner.food, holderFood: a.captor.food, prisoners: a.captor.prisoners.length, pop: a.owner.pop };
  const ransom = E.resolvePrisonerRelease(a.owner, a.captor, a.prisoner.id, { resource: 'wood', amount: 999 }, 8);
  assert.deepEqual(ransom, { ok: false, reason: 'ransom_unavailable' });
  assert.deepEqual({ ownerFood: a.owner.food, holderFood: a.captor.food, prisoners: a.captor.prisoners.length, pop: a.owner.pop }, before);

  a.owner.pop = a.owner.houses * 2;
  const housing = E.resolvePrisonerRelease(a.owner, a.captor, a.prisoner.id, {}, 8);
  assert.deepEqual(housing, { ok: false, reason: 'housing' });
  assert.equal(a.captor.prisoners.length, 1);
  assert.equal(a.owner.people.length, 0);
});

test('reciprocal exchange restores both original residents atomically', () => {
  const blue = village('blue');
  const black = village('black');
  const blueCaptures = E.resolveCapture(blue, black, -30, 2);
  const blackCaptures = E.resolveCapture(black, blue, -30, 2);
  assert.equal(blueCaptures.ok, true);
  assert.equal(blackCaptures.ok, true);

  const result = E.resolvePrisonerExchange(blue, black, blueCaptures.prisonerId, blackCaptures.prisonerId, 3);

  assert.equal(result.ok, true);
  assert.equal(blue.pop, 2);
  assert.equal(black.pop, 2);
  assert.equal(blue.people[0].id, 'blue-resident-1');
  assert.equal(black.people[0].id, 'black-resident-1');
  assert.equal(blue.prisoners.length, 0);
  assert.equal(black.prisoners.length, 0);
});

test('reciprocal exchange checks both housing capacities before moving either resident', () => {
  const blue = village('blue');
  const black = village('black');
  const blueCaptures = E.resolveCapture(blue, black, -30, 2);
  const blackCaptures = E.resolveCapture(black, blue, -30, 2);
  black.pop = black.houses * 2;

  const result = E.resolvePrisonerExchange(blue, black, blueCaptures.prisonerId, blackCaptures.prisonerId, 3);

  assert.deepEqual(result, { ok: false, reason: 'housing' });
  assert.equal(blue.people.length, 0);
  assert.equal(black.people.length, 0);
  assert.equal(blue.prisoners.length, 1);
  assert.equal(black.prisoners.length, 1);
});

test('captured resident and custody metadata survive a complete save and reload', () => {
  const player = village('blue');
  const rival = village('black');
  const captured = E.resolveCapture(player, rival, -30, 11);
  assert.equal(captured.ok, true);
  const world = E.createSharedWorld(20261226, 'blue');
  const state = {
    ...player,
    ai: [rival, village('girls')],
    sharedWorld: world,
    seed: 20261226,
    missions: [],
    eventQueue: [],
    pendingEvent: null
  };

  const saved = E.serializeSaveState(state);
  assert.equal(saved.ok, true, JSON.stringify(saved));
  const loaded = E.parseSaveState(saved.serialized);
  assert.equal(loaded.ok, true, JSON.stringify(loaded));
  assert.deepEqual(loaded.state.prisoners, player.prisoners);
  assert.deepEqual(loaded.state.ai[0].people, rival.people);
  assert.equal(loaded.state.prisoners[0].resident.health, 73);
  assert.equal(loaded.state.prisoners[0].resident.fatigue, 41);
  assert.deepEqual(loaded.state.prisoners[0].resident.skills, { agriculture: 5, construction: 3 });
});

test('release refuses duplicate custody records without transferring ransom or restoring twice',()=>{
  const {captor,owner,prisoner}=capturePair();
  captor.prisoners.push({...prisoner});
  const before=JSON.stringify({captor,owner});
  assert.deepEqual(E.resolvePrisonerRelease(owner,captor,prisoner.id,{resource:'food',amount:3},9),
    {ok:false,reason:'duplicate_prisoner_records'});
  assert.equal(JSON.stringify({captor,owner}),before);
});
test('reciprocal exchange refuses duplicate custody on either side atomically',()=>{
  const blue=village('blue'),black=village('black');
  const fromBlue=E.resolveCapture(blue,black,-30,2);
  const fromBlack=E.resolveCapture(black,blue,-30,2);
  assert.equal(fromBlue.ok,true);assert.equal(fromBlack.ok,true);
  blue.prisoners.push({...fromBlue.captive});
  const before=JSON.stringify({blue,black});
  assert.deepEqual(E.resolvePrisonerExchange(blue,black,fromBlue.prisonerId,fromBlack.prisonerId,3),
    {ok:false,reason:'duplicate_prisoner_records'});
  assert.equal(JSON.stringify({blue,black}),before);
});
test('reciprocal exchange refuses duplicate custody on the second side atomically',()=>{
  const blue=village('blue'),black=village('black');
  const fromBlue=E.resolveCapture(blue,black,-30,2);
  const fromBlack=E.resolveCapture(black,blue,-30,2);
  assert.equal(fromBlue.ok,true);assert.equal(fromBlack.ok,true);
  black.prisoners.push({...fromBlack.captive});
  const before=JSON.stringify({blue,black});
  assert.deepEqual(E.resolvePrisonerExchange(blue,black,fromBlue.prisonerId,fromBlack.prisonerId,3),
    {ok:false,reason:'duplicate_prisoner_records'});
  assert.equal(JSON.stringify({blue,black}),before);
});

test('capture refuses an identity already used by a resident in the captor faction without mutation',()=>{
  const captor=village('blue');
  const owner=village('black',{people:[{id:'blue-resident-1',name:'Identité déjà présente'}]});
  const before=JSON.stringify({captor,owner});
  assert.deepEqual(E.resolveCapture(captor,owner,-30,7),{ok:false,reason:'identity_conflict'});
  assert.equal(JSON.stringify({captor,owner}),before);
});

test('capture refuses an identity already present in either faction custody records without mutation',()=>{
  const captor=village('blue',{prisoners:[{id:'black-captured-7-1',ownerFaction:'black'}]});
  const owner=village('black',{people:[{name:'Habitant sans identifiant'}]});
  const before=JSON.stringify({captor,owner});
  assert.deepEqual(E.resolveCapture(captor,owner,-30,7),{ok:false,reason:'identity_conflict'});
  assert.equal(JSON.stringify({captor,owner}),before);
});

test('capture refuses a resident identity that collides with an existing custody record on the target side',()=>{
  const captor=village('blue');
  const owner=village('black',{
    people:[{id:'black-captured-7-1',name:'Habitant'}],
    prisoners:[{id:'black-captured-7-1',ownerFaction:'black',captorFaction:'amazon'}]
  });
  const before=JSON.stringify({captor,owner});
  assert.deepEqual(E.resolveCapture(captor,owner,-30,7),{ok:false,reason:'identity_conflict'});
  assert.equal(JSON.stringify({captor,owner}),before);
});

test('capture skips a colliding resident identity and selects the next safe ordinary resident',()=>{
  const captor=village('blue',{
    people:[{id:'black-resident-1',name:'Identité déjà utilisée par le captor'}]
  });
  const owner=village('black',{
    pop:3,
    people:[
      {id:'black-resident-1',name:'Collision',role:'ordinary'},
      {id:'black-resident-2',name:'Candidat sûr',role:'ordinary',health:81,traits:['calme']}
    ]
  });
  const beforeFood=captor.food;
  const result=E.resolveCapture(captor,owner,-30,7);
  assert.equal(result.ok,true);
  assert.equal(result.prisonerId,'black-resident-2');
  assert.equal(result.captive.resident.name,'Candidat sûr');
  assert.deepEqual(owner.people.map(p=>p.id),['black-resident-1']);
  assert.equal(owner.pop,2);
  assert.equal(captor.food,beforeFood-2);
  assert.equal(captor.prisoners.length,1);
});
