const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('monthly production counts a duplicated resident identity only once',()=>{
  const actor={
    faction:'blue',
    pop:2,
    food:0,
    wood:0,
    fibres:0,
    med:0,
    tools:0,
    morale:70,
    health:100,
    fatigue:0,
    buildings:{},
    people:[
      {id:'resident-duplicate',job:'gardener',skill:1,health:100,fatigue:0},
      {id:'resident-duplicate',job:'gardener',skill:1,health:100,fatigue:0}
    ]
  };

  const result=E.monthly(actor,0,'blue',{});

  assert.equal(result.activeJobCounts.gardener,1);
  assert.equal(result.foodProd,4.25); // one gardener × legacy skill factor 0.85 × spring yield 5
  assert.equal(actor.people[0].identityConflict,false);
  assert.equal(actor.people[1].identityConflict,true);
  assert.equal(actor.people[0].skill,1.01);
  assert.equal(actor.people[1].skill,1);
});

test('a duplicate identity cannot replace a resident who is away on mission',()=>{
  const actor={
    faction:'blue',
    pop:2,
    food:0,
    wood:0,
    fibres:0,
    med:0,
    tools:0,
    morale:70,
    health:100,
    fatigue:0,
    buildings:{},
    people:[
      {id:'mission-duplicate',job:'gardener',missionId:'expedition-1',skill:1,health:100,fatigue:0},
      {id:'mission-duplicate',job:'gardener',skill:1,health:100,fatigue:0}
    ]
  };

  const result=E.monthly(actor,0,'blue',{});

  assert.equal(result.activeJobCounts.gardener,0);
  assert.equal(result.foodProd,0);
  assert.equal(actor.people[0].identityConflict,true);
  assert.equal(actor.people[1].identityConflict,true);
});

test('an active duplicate cannot bypass a mission reservation when record order is reversed',()=>{
  const actor={
    faction:'blue',pop:2,food:0,wood:0,fibres:0,med:0,tools:0,morale:70,health:100,fatigue:0,buildings:{},
    people:[
      {id:'mission-duplicate-reversed',job:'gardener',skill:1,health:100,fatigue:0},
      {id:'mission-duplicate-reversed',job:'gardener',missionId:'expedition-2',skill:1,health:100,fatigue:0}
    ]
  };
  const result=E.monthly(actor,0,'blue',{});
  assert.equal(result.activeJobCounts.gardener,0);
  assert.equal(result.foodProd,0);
  assert.equal(actor.people[0].identityConflict,true);
  assert.equal(actor.people[1].identityConflict,true);
});

test('manual assignment rejects numeric/string duplicate resident identities',()=>{
  const actor={monthIndex:4,people:[
    {id:7,job:'rest',health:100,fatigue:0},
    {id:'7',job:'rest',health:100,fatigue:0}
  ]};
  const result=E.assignPerson(actor,0,'gardener');
  assert.equal(result.ok,false);
  assert.equal(result.reason,'duplicate_identity');
  assert.equal(actor.people[0].job,'rest');
  assert.equal(actor.people[1].job,'rest');
});

test('manual assignment rejects duplicate zero-valued numeric/string resident identities',()=>{
  const actor={monthIndex:5,people:[
    {id:0,job:'rest',health:100,fatigue:0},
    {id:'0',job:'rest',health:100,fatigue:0}
  ]};
  const result=E.assignPerson(actor,0,'gardener');
  assert.equal(result.ok,false);
  assert.equal(result.reason,'duplicate_identity');
  assert.equal(actor.people[0].job,'rest');
  assert.equal(actor.people[1].job,'rest');
});

test('monthly identity normalization preserves numeric zero before duplicate grouping',()=>{
  const actor={
    faction:'blue',pop:2,food:0,wood:0,fibres:0,med:0,tools:0,morale:70,health:100,fatigue:0,buildings:{},
    people:[
      {id:0,job:'gardener',skill:1,health:100,fatigue:0},
      {id:'0',job:'gardener',skill:1,health:100,fatigue:0}
    ]
  };
  const result=E.monthly(actor,0,'blue',{});
  assert.equal(result.activeJobCounts.gardener,1);
  assert.equal(result.foodProd,4.25);
  assert.equal(actor.people[0].id,0);
  assert.equal(actor.people[0].identityConflict,false);
  assert.equal(actor.people[1].identityConflict,true);
});


test('workforce audit accepts a mission reservation for animal identity zero',()=>{
  const state={
    people:[],
    animals:[{id:0,missionId:'mission-zero',available:false}],
    missions:[{id:'mission-zero',team:[],animalId:0}]
  };
  const result=E.auditWorkforceIntegrity(state);
  assert.deepEqual(result.issues,[]);
});

test('legacy mission migration restores an animal reservation with identity zero',()=>{
  const state={
    people:[],
    animals:[{id:0,available:true}],
    missions:[{id:'mission-zero',team:[],animalId:0}]
  };
  const result=E.parseSaveState(JSON.stringify(state));
  assert.equal(result.ok,true);
  assert.equal(result.state.animals[0].missionId,'mission-zero');
  assert.equal(result.state.animals[0].available,false);
});

test('resident creation keeps zero-valued identity distinct from an existing zero identity',()=>{
  const actor={faction:'blue',monthIndex:6,pop:1,houses:1,people:[{id:0,job:'rest'}]};
  const result=E.addResident(actor,{id:0,name:'Nouvel habitant'});
  assert.equal(result.ok,true);
  assert.equal(result.person.id,'0-2');
  assert.equal(actor.people.length,2);
});


test('orphan reservation diagnostics retain an animal identity of zero',()=>{
  const result=E.auditWorkforceIntegrity({
    people:[],
    animals:[{id:0,missionId:'missing-mission',available:false}],
    missions:[]
  });
  assert.equal(result.issues.length,1);
  assert.equal(result.issues[0].code,'orphan_animal_reservation');
  assert.equal(result.issues[0].animalId,0);
});


test('legacy AI mission migration preserves a zero-valued animal identity',()=>{
  const state={
    people:[],
    missions:[],
    animals:[],
    ai:[{
      faction:'black',
      people:[],
      missions:[{id:'ai-mission-zero',team:[],animalId:0}],
      animals:[{id:0,available:true}]
    }]
  };
  const parsed=E.parseSaveState(JSON.stringify(state));
  assert.equal(parsed.ok,true);
  assert.equal(parsed.state.ai[0].animals[0].id,0);
  assert.equal(parsed.state.ai[0].animals[0].missionId,'ai-mission-zero');
  assert.equal(parsed.state.ai[0].animals[0].available,false);
  assert.deepEqual(E.auditWorkforceIntegrity(parsed.state.ai[0]).issues,[]);
});


test('monthly treatment reports a zero-valued resident identity without losing it',()=>{
  const actor={
    faction:'blue',
    pop:2,
    food:10,
    wood:0,
    fibres:0,
    med:1,
    tools:0,
    morale:70,
    health:100,
    fatigue:0,
    buildings:{infirmary:1},
    people:[
      {id:0,job:'healer',skill:1,health:80,fatigue:0,illnessMonths:2}
    ]
  };

  const result=E.monthly(actor,0,'blue',{});

  assert.equal(result.peopleTreated,1);
  assert.equal(result.treatedPersonId,0);
  assert.equal(actor.people[0].illnessMonths,0);
});


test('person assignment resolves a numeric resident identity passed as a string',()=>{
  const actor={pop:2,monthIndex:5,people:[{id:0,job:'rest',health:100,fatigue:0}]};
  const result=E.assignPerson(actor,'0','gardener');
  assert.equal(result.ok,true);
  assert.equal(result.person.id,0);
  assert.equal(result.job,'gardener');
  assert.equal(actor.people[0].assignmentMonth,5);
});

test('person assignment still rejects identities that collide after normalization',()=>{
  const actor={monthIndex:5,people:[
    {id:0,job:'rest',health:100,fatigue:0},
    {id:'0',job:'rest',health:100,fatigue:0}
  ]};
  const result=E.assignPerson(actor,'0','gardener');
  assert.equal(result.ok,false);
  assert.equal(result.reason,'duplicate_identity');
  assert.equal(actor.people[0].job,'rest');
  assert.equal(actor.people[1].job,'rest');
});


test('AI allocation quarantines duplicate resident identities before assigning village jobs',()=>{
  const actor={
    faction:'blue',pop:4,food:100,wood:100,fibres:30,tools:0,health:100,security:80,
    buildings:{},
    people:[
      {id:'ai-duplicate',job:'rest',skill:3,health:100,fatigue:0},
      {id:'ai-duplicate',job:'rest',skill:3,health:100,fatigue:0},
      {id:'ai-other-1',job:'rest',skill:2,health:100,fatigue:0},
      {id:'ai-other-2',job:'rest',skill:2,health:100,fatigue:0}
    ]
  };
  E.allocateAI(actor);
  assert.equal(actor.people[0].identityConflict,false);
  assert.equal(actor.people[1].identityConflict,true);
  assert.equal(actor.people[1].job,'rest','a duplicate record must not receive a fictitious village assignment');
  assert.ok(actor.people.filter(p=>p.job!=='rest'&&!p.identityConflict).length<=2);
});

test('AI allocation quarantines both sides of a duplicate identity when one record is on mission',()=>{
  const actor={
    faction:'blue',pop:4,food:100,wood:100,fibres:30,tools:0,health:100,security:80,
    buildings:{},
    people:[
      {id:'ai-mission-duplicate',job:'rest',missionId:'expedition-duplicate',skill:3,health:100,fatigue:0},
      {id:'ai-mission-duplicate',job:'rest',skill:3,health:100,fatigue:0},
      {id:'ai-other-1',job:'rest',skill:2,health:100,fatigue:0},
      {id:'ai-other-2',job:'rest',skill:2,health:100,fatigue:0}
    ],
    missions:[{id:'expedition-duplicate',team:[0]}]
  };
  E.allocateAI(actor);
  assert.equal(actor.people[0].identityConflict,true);
  assert.equal(actor.people[1].identityConflict,true);
  assert.equal(actor.people[1].job,'rest','a duplicate of a mission member must not be assigned to village work');
});


test('AI allocation clears stale jobs from quarantined duplicate identities and excludes them from job totals',()=>{
  const actor={
    faction:'blue',pop:4,food:100,wood:100,fibres:30,tools:0,health:100,security:80,
    buildings:{},
    people:[
      {id:'stale-duplicate',job:'builder',skill:3,health:100,fatigue:0},
      {id:'stale-duplicate',job:'gardener',skill:3,health:100,fatigue:0},
      {id:'valid-worker',job:'rest',skill:2,health:100,fatigue:0},
      {id:'valid-rest',job:'rest',skill:2,health:100,fatigue:0}
    ]
  };
  const jobs=E.allocateAI(actor);
  assert.equal(actor.people[0].identityConflict,true);
  assert.equal(actor.people[1].identityConflict,true);
  assert.equal(actor.people[0].job,'rest');
  assert.equal(actor.people[1].job,'rest');
  assert.equal(jobs.builder||0,0);
  assert.equal(jobs.gardener||0,1,'the valid resident may receive the gardener slot; quarantined copies remain at rest');
  assert.equal(jobs.gatherer||0,1);
  assert.equal(Object.values(jobs).reduce((sum,n)=>sum+n,0),2);
});


test('monthly simulation leaves quarantined duplicate resident records untouched',()=>{
 const actor={
  faction:'blue',pop:2,food:0,wood:20,fibres:20,med:0,tools:0,
  health:100,morale:70,security:50,fatigue:0,buildings:{},
  people:[
   {id:'duplicate-monthly',job:'gardener',health:120,fatigue:130,skill:2,illnessMonths:2,injuryMonths:1},
   {id:'duplicate-monthly',job:'builder',health:-5,fatigue:-10,skill:3,illnessMonths:3,injuryMonths:2}
  ]
 };
 const before=actor.people.map(p=>({health:p.health,fatigue:p.fatigue,illnessMonths:p.illnessMonths,injuryMonths:p.injuryMonths,job:p.job}));
 E.monthly(actor,0,'blue',{});
 actor.people.forEach((p,i)=>{
  assert.equal(p.identityConflict,true);
  assert.deepEqual({health:p.health,fatigue:p.fatigue,illnessMonths:p.illnessMonths,injuryMonths:p.injuryMonths,job:p.job},before[i]);
 });
});


test('work eligibility rejects quarantined duplicate resident records',()=>{
 const actor={people:[
  {id:'eligibility-duplicate',job:'gardener',health:100,fatigue:0},
  {id:'eligibility-duplicate',job:'gardener',health:100,fatigue:0}
 ]};
 E.monthly(actor,0,'blue',{});
 assert.equal(actor.people[0].identityConflict,false);
 assert.equal(actor.people[1].identityConflict,true);
 assert.equal(E.canWork(actor.people[0],'gardener'),true);
 assert.equal(E.canWork(actor.people[1],'gardener'),false);
});
