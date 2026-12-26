const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function village(faction,overrides={}){
  return {
    faction,name:faction==='blue'?'Village bleu':'Village noir',
    pop:4,houses:3,food:12,people:[
      {id:faction+'-scout-1',name:'Éclaireur 1',job:'scout',role:'ordinary',health:100,fatigue:10,skill:4},
      {id:faction+'-scout-2',name:'Éclaireur 2',job:'scout',role:'ordinary',health:100,fatigue:20,skill:3},
      {id:faction+'-resident-3',name:'Habitant 3',job:'gardener',role:'ordinary',health:100,fatigue:0,skill:2},
      {id:faction+'-resident-4',name:'Habitant 4',job:'gatherer',role:'ordinary',health:100,fatigue:0,skill:2}
    ],
    missions:[],prisoners:[],diplomacyHistory:[],
    ...overrides
  };
}
function holder(){
  return village('black',{
    prisoners:[{
      id:'blue-captive-1',name:'Habitant capturé',ownerFaction:'blue',captorFaction:'black',
      resident:{id:'blue-captive-1',name:'Habitant capturé',role:'ordinary',health:73,fatigue:41,skill:4}
    }]
  });
}

test('rescue launch with cautious approach reserves up to two scouts and spends three provisions once',()=>{
  const owner=village('blue'), captor=holder();
  const result=E.startRescueMission(owner,captor,'blue-captive-1','cautious',17);
  assert.equal(result.ok,true);
  assert.equal(result.mission.kind,'prisoner_rescue');
  assert.equal(result.mission.targetFaction,'black');
  assert.equal(result.mission.prisonerId,'blue-captive-1');
  assert.equal(result.mission.approach,'cautious');
  assert.equal(result.mission.remaining,3);
  assert.equal(result.mission.total,3);
  assert.deepEqual(result.mission.team,[0,1]);
  assert.equal(owner.food,9);
  assert.equal(owner.people[0].missionId,result.mission.id);
  assert.equal(owner.people[1].missionId,result.mission.id);
  assert.equal(captor.prisoners.length,1);
});

test('rescue launch with rapid approach uses two months and still spends only three provisions',()=>{
  const owner=village('blue'), captor=holder();
  const result=E.startRescueMission(owner,captor,'blue-captive-1','rapid',18);
  assert.equal(result.ok,true);
  assert.equal(result.mission.remaining,2);
  assert.equal(result.mission.total,2);
  assert.equal(result.mission.approach,'rapid');
  assert.equal(owner.food,9);
});

test('rescue launch never takes more scouts than the remaining workforce capacity',()=>{
  const owner=village('blue',{pop:2,people:[
    {id:'one-scout',job:'scout',health:100,fatigue:0,skill:3},
    {id:'resting',job:'rest',health:100,fatigue:0,skill:2}
  ]});
  const result=E.startRescueMission(owner,holder(),'blue-captive-1','cautious',19);
  assert.equal(result.ok,true);
  assert.deepEqual(result.mission.team,[0]);
  assert.equal(owner.food,9);
});

test('rescue launch is refused when the home village has no housing place',()=>{
  const owner=village('blue',{pop:6,houses:3}), captor=holder();
  const before=JSON.stringify({owner,captor});
  const result=E.startRescueMission(owner,captor,'blue-captive-1','cautious',20);
  assert.deepEqual(result,{ok:false,reason:'housing'});
  assert.equal(JSON.stringify({owner,captor}),before);
});

test('rescue launch is refused when three provisions are unavailable without reserving scouts',()=>{
  const owner=village('blue',{food:2}), captor=holder();
  const beforePeople=JSON.stringify(owner.people);
  const result=E.startRescueMission(owner,captor,'blue-captive-1','rapid',21);
  assert.deepEqual(result,{ok:false,reason:'provisions'});
  assert.equal(JSON.stringify(owner.people),beforePeople);
  assert.equal(owner.food,2);
  assert.equal(owner.missions.length,0);
});

test('rescue launch requires a prisoner belonging to the player and a valid approach',()=>{
  const owner=village('blue'), captor=holder();
  assert.deepEqual(E.startRescueMission(owner,captor,'unknown','cautious',22),{ok:false,reason:'prisoner_not_found'});
  assert.deepEqual(E.startRescueMission(owner,captor,'blue-captive-1','reckless',22),{ok:false,reason:'invalid_approach'});
  assert.equal(owner.food,12);
  assert.equal(owner.missions.length,0);
});

test('rescue launch is refused when no eligible scout is available',()=>{
  const owner=village('blue',{people:[
    {id:'tired-scout',job:'scout',health:100,fatigue:95,skill:4},
    {id:'worker',job:'gardener',health:100,fatigue:0,skill:2},
    {id:'worker-2',job:'gatherer',health:100,fatigue:0,skill:2},
    {id:'worker-3',job:'builder',health:100,fatigue:0,skill:2}
  ]});
  const result=E.startRescueMission(owner,holder(),'blue-captive-1','cautious',23);
  assert.deepEqual(result,{ok:false,reason:'no_scouts'});
  assert.equal(owner.food,12);
  assert.equal(owner.missions.length,0);
});

test('rescue mission reservations and approach survive save and reload',()=>{
  const owner=village('blue'), captor=holder();
  const result=E.startRescueMission(owner,captor,'blue-captive-1','rapid',24);
  assert.equal(result.ok,true);
  const state={
    ...owner,ai:[captor,village('girls')],seed:20261226,year:2,month:0,
    sharedWorld:E.createSharedWorld(20261226,'blue'),eventQueue:[],pendingEvent:null
  };
  const saved=E.serializeSaveState(state);
  assert.equal(saved.ok,true,JSON.stringify(saved));
  const loaded=E.parseSaveState(saved.serialized);
  assert.equal(loaded.ok,true,JSON.stringify(loaded));
  const mission=loaded.state.missions.find(m=>m.id===result.mission.id);
  assert.equal(mission.kind,'prisoner_rescue');
  assert.equal(mission.approach,'rapid');
  assert.equal(mission.remaining,2);
  assert.deepEqual(mission.team,[0,1]);
  assert.equal(loaded.state.people[0].missionId,mission.id);
  assert.equal(loaded.state.people[1].missionId,mission.id);
});
