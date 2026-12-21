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
