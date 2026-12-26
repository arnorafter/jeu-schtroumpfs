const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

test('legacy saves receive an independent empty research ledger without changing construction knowledge', () => {
  const legacy = {
    faction:'blue', knowledge:42, buildings:{garden:1},
    ai:[{faction:'black',knowledge:17,buildings:{workshop:1}}],
    people:[], missions:[]
  };
  const parsed = E.parseSaveState(JSON.stringify(legacy));
  assert.equal(parsed.ok, true);
  assert.deepEqual(parsed.state.research, {projects:[],activeProjectId:null,unlocks:[]});
  assert.deepEqual(parsed.state.ai[0].research, {projects:[],activeProjectId:null,unlocks:[]});
  assert.equal(parsed.state.knowledge, 42);
  assert.equal(parsed.state.ai[0].knowledge, 17);
});

test('existing research projects, active selection and unlock records survive migration and round trip', () => {
  const existing = {
    faction:'girls', knowledge:9,
    research:{
      projects:[{id:'historic-project',progress:12}],
      activeProjectId:'historic-project',
      unlocks:[{id:'historic-unlock'}]
    },
    ai:[{faction:'blue',research:{projects:[{id:'ai-project'}],unlocks:['old-unlock']}}],
    people:[],missions:[]
  };
  const parsed = E.parseSaveState(JSON.stringify(existing));
  assert.equal(parsed.ok, true);
  assert.deepEqual(parsed.state.research, existing.research);
  assert.deepEqual(parsed.state.ai[0].research, {
    projects:[{id:'ai-project'}], activeProjectId:null, unlocks:['old-unlock']
  });
  const saved = E.serializeSaveState(parsed.state);
  assert.equal(saved.ok, true);
  const restored = E.parseSaveState(saved.serialized);
  assert.equal(restored.ok, true);
  assert.deepEqual(restored.state.research, parsed.state.research);
});

test('malformed research containers and field types are rejected, not silently replaced', () => {
  for (const research of [null, [], {projects:'bad'}, {unlocks:{}}, {activeProjectId:7}]) {
    const parsed = E.parseSaveState(JSON.stringify({research,people:[],missions:[]}));
    assert.equal(parsed.ok, false, JSON.stringify(research));
    assert.equal(parsed.reason, 'invalid_research');
  }
  const ai = E.parseSaveState(JSON.stringify({
    people:[],missions:[],ai:[{research:{projects:null}}]
  }));
  assert.equal(ai.ok, false);
  assert.equal(ai.reason, 'invalid_ai_research');
});

test('research project entries require unique identities and valid non-negative progress', () => {
  const invalidLedgers = [
    {projects:[null]},
    {projects:[{}]},
    {projects:[{id:'forest_study'},{id:'forest_study'}]},
    {projects:[{id:'forest_study',progress:-1}]},
    {projects:[{id:'forest_study',progress:NaN}]}
  ];
  for (const research of invalidLedgers) {
    const parsed=E.parseSaveState(JSON.stringify({research,people:[],missions:[]}));
    assert.equal(parsed.ok,false,JSON.stringify(research));
    assert.equal(parsed.reason,'invalid_research');
  }
  const ai=E.parseSaveState(JSON.stringify({people:[],missions:[],ai:[{research:{projects:[{id:'ai-study',progress:'unfinished'}]}}]}));
  assert.equal(ai.ok,false);
  assert.equal(ai.reason,'invalid_ai_research');
});

test('a save cannot select an active project while omitting its project list', () => {
  const player=E.parseSaveState(JSON.stringify({people:[],missions:[],research:{activeProjectId:'missing'}}));
  assert.equal(player.ok,false);
  assert.equal(player.reason,'invalid_research');
  const ai=E.parseSaveState(JSON.stringify({people:[],missions:[],ai:[{research:{activeProjectId:'missing'}}]}));
  assert.equal(ai.ok,false);
  assert.equal(ai.reason,'invalid_ai_research');
  const inactive=E.parseSaveState(JSON.stringify({people:[],missions:[],research:{activeProjectId:null}}));
  assert.equal(inactive.ok,true,'an inactive partial legacy ledger may still be normalized');
});

test('a selected research project must exist in the same ledger on load and save', () => {
  const stalePlayer=E.parseSaveState(JSON.stringify({research:{projects:[{id:'other'}],activeProjectId:'missing'},people:[],missions:[]}));
  assert.equal(stalePlayer.ok,false);
  assert.equal(stalePlayer.reason,'invalid_research');
  const staleAI=E.parseSaveState(JSON.stringify({people:[],missions:[],ai:[{research:{projects:[],activeProjectId:'missing'}}]}));
  assert.equal(staleAI.ok,false);
  assert.equal(staleAI.reason,'invalid_ai_research');
  const staleSave=E.serializeSaveState({people:[],missions:[],research:{projects:[],activeProjectId:'missing'}});
  assert.equal(staleSave.ok,false);
  assert.equal(staleSave.reason,'invalid_research');
});

test('serialization refuses malformed research ledgers before writing a save', () => {
  const invalidStates = [
    {research:{projects:[{id:'x',progress:-2}]}},
    {research:{projects:[{id:'x'},{id:'x'}]}},
    {ai:[{research:{projects:[{id:'ai-x',progress:'bad'}]}}]}
  ];
  for (const state of invalidStates) {
    const result=E.serializeSaveState({...state,people:[],missions:[]});
    assert.equal(result.ok,false);
    assert.ok(['invalid_research','invalid_ai_research'].includes(result.reason));
  }
  const valid=E.serializeSaveState({research:{projects:[{id:'x',progress:2}],activeProjectId:'x',unlocks:[]},people:[],missions:[]});
  assert.equal(valid.ok,true);
});


test('inactive partial research ledgers migrate consistently for player and every AI faction', () => {
  const parsed = E.parseSaveState(JSON.stringify({
    people: [], missions: [],
    research: { activeProjectId: null, unlocks: [] },
    ai: [
      { faction: 'blue', research: { activeProjectId: null } },
      { faction: 'black', research: { unlocks: [] } },
      { faction: 'girls', research: { activeProjectId: null, unlocks: [] } }
    ]
  }));
  assert.equal(parsed.ok, true);
  assert.deepEqual(parsed.state.research, { projects: [], activeProjectId: null, unlocks: [] });
  for (const faction of parsed.state.ai) {
    assert.deepEqual(faction.research, { projects: [], activeProjectId: null, unlocks: [] }, faction.faction);
  }
  assert.notEqual(parsed.state.research, parsed.state.ai[0].research, 'player and AI ledgers must be independent');
  assert.notEqual(parsed.state.ai[0].research, parsed.state.ai[1].research, 'AI factions must not share mutable ledgers');
});


test('research assignment requires an existing active project and leaves the resident unchanged otherwise', () => {
  const resident = { id: 'p1', job: 'gatherer', health: 100, fatigue: 0 };
  const noProject = { people: [ { ...resident } ], research: { projects: [], activeProjectId: null }, monthIndex: 4 };
  const rejected = E.assignPerson(noProject, 'p1', 'research');
  assert.deepEqual(rejected, { ok: false, reason: 'no_active_research' });
  assert.equal(noProject.people[0].job, 'gatherer');
  assert.equal(noProject.people[0].assignmentMonth, undefined);

  const orphan = { people: [ { ...resident } ], research: { projects: [{ id: 'forest_study' }], activeProjectId: 'missing' } };
  assert.equal(E.assignPerson(orphan, 'p1', 'research').reason, 'no_active_research');
  assert.equal(orphan.people[0].job, 'gatherer');
});

test('research assignment succeeds when the selected project exists', () => {
  const actor = {
    pop: 2,
    people: [{ id: 'p1', job: 'gatherer', health: 100, fatigue: 0 }],
    research: { projects: [{ id: 'forest_study', progress: 0 }], activeProjectId: 'forest_study' },
    monthIndex: 7
  };
  const result = E.assignPerson(actor, 'p1', 'research');
  assert.equal(result.ok, true);
  assert.equal(result.job, 'research');
  assert.equal(actor.people[0].job, 'research');
  assert.equal(actor.people[0].assignmentMonth, 7);
});


test('manual assignment respects the monthly 60 percent workforce ceiling including mission workers', () => {
  const people = [
    { id: 'p1', job: 'gardener', health: 100, fatigue: 0 },
    { id: 'p2', job: 'gatherer', health: 100, fatigue: 0 },
    { id: 'p3', job: 'rest', health: 100, fatigue: 0 },
    { id: 'p4', job: 'rest', health: 100, fatigue: 0 },
    { id: 'p5', job: 'rest', health: 100, fatigue: 0, missionId: 'expedition-1' }
  ];
  const actor = { pop: 5, people, research: { projects: [], activeProjectId: null }, monthIndex: 2 };
  const rejected = E.assignPerson(actor, 'p3', 'builder');
  assert.deepEqual(rejected, { ok: false, reason: 'workforce_capacity' });
  assert.equal(actor.people[2].job, 'rest');
  assert.equal(actor.people[2].assignmentMonth, undefined);
  const resting = E.assignPerson(actor, 'p3', 'rest');
  assert.equal(resting.ok, true);
});

test('manual assignment does not count the same already-active resident twice', () => {
  const actor = {
    pop: 5,
    people: [
      { id: 'p1', job: 'gardener', health: 100, fatigue: 0 },
      { id: 'p2', job: 'gatherer', health: 100, fatigue: 0 },
      { id: 'p3', job: 'rest', health: 100, fatigue: 0 },
      { id: 'p4', job: 'rest', health: 100, fatigue: 0 },
      { id: 'p5', job: 'rest', health: 100, fatigue: 0 }
    ],
    monthIndex: 3
  };
  const result = E.assignPerson(actor, 'p1', 'builder');
  assert.equal(result.ok, true);
  assert.equal(actor.people[0].job, 'builder');
});


test('manual assignment counts duplicate resident identities exactly as monthly workforce resolution', () => {
  const actor = {
    pop: 5,
    people: [
      { id: 'p1', job: 'gardener', health: 100, fatigue: 0 },
      { id: 'p1', job: 'gatherer', health: 100, fatigue: 0 },
      { id: 'p2', job: 'builder', health: 100, fatigue: 0 },
      { id: 'p3', job: 'rest', health: 100, fatigue: 0 },
      { id: 'p4', job: 'rest', health: 100, fatigue: 0 }
    ],
    monthIndex: 5
  };
  const result = E.assignPerson(actor, 'p3', 'healer');
  assert.equal(result.ok, true);
  assert.equal(actor.people[0].identityConflict, false);
  assert.equal(actor.people[1].identityConflict, true);
});

test('manual assignment excludes every copy of an identity duplicated across a mission reservation', () => {
  const actor = {
    pop: 5,
    people: [
      { id: 'p1', job: 'gardener', health: 100, fatigue: 0 },
      { id: 'p1', job: 'rest', health: 100, fatigue: 0, missionId: 'expedition-1' },
      { id: 'p2', job: 'gatherer', health: 100, fatigue: 0 },
      { id: 'p3', job: 'rest', health: 100, fatigue: 0 },
      { id: 'p4', job: 'rest', health: 100, fatigue: 0 }
    ],
    monthIndex: 6
  };
  const result = E.assignPerson(actor, 'p3', 'healer');
  assert.equal(result.ok, true);
  assert.equal(actor.people[0].identityConflict, true);
  assert.equal(actor.people[1].identityConflict, true);
});


test('manual assignment cannot keep an active resident who monthly priority would exclude at the workforce cap', () => {
  const actor = {
    pop: 5,
    people: [
      { id: 'p1', job: 'gardener', health: 100, fatigue: 0, skill: 5 },
      { id: 'p2', job: 'gatherer', health: 100, fatigue: 0, skill: 5 },
      { id: 'p3', job: 'builder', health: 100, fatigue: 80, skill: 1 },
      { id: 'p4', job: 'rest', health: 100, fatigue: 0, skill: 5 },
      { id: 'p5', job: 'rest', health: 100, fatigue: 0, skill: 5, missionId: 'expedition-1' }
    ],
    monthIndex: 8
  };
  const before = { job: actor.people[2].job, assignmentMonth: actor.people[2].assignmentMonth };
  const result = E.assignPerson(actor, 'p3', 'healer');
  assert.deepEqual(result, { ok: false, reason: 'workforce_capacity' });
  assert.equal(actor.people[2].job, before.job);
  assert.equal(actor.people[2].assignmentMonth, before.assignmentMonth);
});
