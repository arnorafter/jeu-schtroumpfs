const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function seeded(seed) {
  let value = seed >>> 0;
  return () => { value = (value * 1664525 + 1013904223) >>> 0; return value / 4294967296; };
}
function settlement(faction, index) {
  const people = Array.from({length:15}, (_, i) => ({
    id: `${faction}-${i+1}`, name:`Habitant ${i+1}`, job:'rest',
    role:'ordinary', health:100, fatigue:0, skill:2, skills:{}, traits:[]
  }));
  return {
    faction,name:faction,aiIndex:index,pop:15,houses:8,
    food:145,wood:90,fibres:55,stone:28,med:24,tools:10,
    knowledge:0,health:100,morale:78,security:55,fatigue:0,
    buildings:{garden:1,kitchen:1,warehouse:1,infirmary:1,watch:1,workshop:1},
    people,animals:[{id:`${faction}-squirrel`,species:'squirrel',health:90,trust:65,fatigue:0,available:true,missionId:null}],
    missions:[],construction:null,monthIndex:0,year:1,events:[],eventQueue:[],pendingEvent:null
  };
}

test('ten-year shared-world simulation runs autonomous diplomacy between all three civilisations', () => {
  const factions=['blue','black','girls'];
  const actors=factions.map(settlement);
  const randoms=actors.map((_,i)=>seeded(9011+i*113));
  const diplomaticRandom=seeded(77123);
  const world=E.createSharedWorld(20261221,'blue');
  const metrics={
    contactPairs:new Set(), sightings:0, diplomaticTurns:0, visits:0, trades:0,
    aid:0, treaties:0, jointProjectStages:0, jointProjectsCompleted:0
  };

  for(let monthIndex=0;monthIndex<120;monthIndex++){
    const year=Math.floor(monthIndex/12)+1, month=monthIndex%12;
    const season=['spring','summer','autumn','winter'][Math.floor(month/3)];
    const weather=month%11===4?'storm':month%7===2?'rain':'calm';
    actors.forEach((actor,i)=>{
      actor.monthIndex=monthIndex+1;actor.year=year;
      const jobs=E.allocateAI(actor);
      const economy=E.monthly(actor,month,actor.faction,jobs,true);
      E.careAnimals(actor); E.applyWeatherImpact(actor,weather,randoms[i]);
      const mission=E.advanceAIMissions(actor,{
        seed:20261221+i,year,monthIndex:monthIndex+1,season,weather,sharedWorld:world
      },randoms[i]);
      const audit=E.auditWorkforceIntegrity(actor);
      assert.deepEqual(audit.issues,[],`${actor.faction} workforce integrity month ${monthIndex+1}`);
      assert.ok(actor.food>=0&&actor.wood>=0&&actor.fibres>=0,`${actor.faction} stocks non-negative`);
      assert.ok(actor.people.every(p=>p.health>=0&&p.health<=100&&p.fatigue>=0&&p.fatigue<=100));
      assert.ok(economy&&mission);
    });

    const diplomacy=E.advanceAIDiplomacy(actors,world,monthIndex,diplomaticRandom);
    metrics.diplomaticTurns+=diplomacy.contacts>0?1:0;
    for(const action of diplomacy.actions){
      if(action.type==='visit')metrics.visits++;
      if(action.type==='trade')metrics.trades++;
      if(action.type==='aid')metrics.aid++;
      if(action.type==='joint_project')metrics.jointProjectStages++;
    }
    metrics.treaties+=diplomacy.treaties.length;
    for(const relation of world.aiRelations||[]){
      if(relation.firstContactMonth!==undefined)metrics.contactPairs.add([relation.a,relation.b].sort().join(':'));
      if(relation.project?.completed)metrics.jointProjectsCompleted++;
      assert.ok(relation.score>=-100&&relation.score<=100,'relationship score remains bounded');
      for(const treaty of relation.treaties||[]){
        assert.ok(treaty.endMonth>=treaty.startMonth,'treaty dates remain ordered');
        assert.ok(['active','expired'].includes(treaty.status),'treaty status remains valid');
      }
    }
    assert.ok(Object.values(world.contactsBy||{}).every(list=>new Set(list).size===list.length),'no duplicate contacts');
    assert.ok(actors.every(a=>a.food>=0&&a.wood>=0&&a.fibres>=0&&a.med>=0&&a.stone>=0),'all village stocks remain non-negative');
  }

  assert.equal(metrics.contactPairs.size,3,'all three bilateral pairs should establish contact within ten years');
  assert.ok(metrics.diplomaticTurns>0,'diplomacy should run after first contacts');
  assert.ok(metrics.visits+metrics.trades+metrics.aid+metrics.jointProjectStages>0,'the autonomous world should produce diplomatic actions');
  console.log('TEN-YEAR DIPLOMACY METRICS',JSON.stringify({...metrics,contactPairs:[...metrics.contactPairs].sort(),relations:(world.aiRelations||[]).map(r=>({a:r.a,b:r.b,score:r.score,treaties:r.treaties.map(t=>({type:t.type,status:t.status,startMonth:t.startMonth,endMonth:t.endMonth})),project:r.project||null}))}));
});


test('ten-year three-faction diplomacy and village economies survive annual save/reload checkpoints', () => {
  const factions=['blue','black','girls'];
  let actors=factions.map(settlement);
  const randoms=actors.map((_,i)=>seeded(9011+i*113));
  const diplomaticRandom=seeded(77123);
  let world=E.createSharedWorld(20261221,'blue');
  let state={...actors[0],ai:actors.slice(1),sharedWorld:world,seed:20261221};
  const storage={
    value:null,
    getItem(){return this.value;},
    setItem(key,value){this.value=value;}
  };
  const metrics={annualReloads:0,contactPairs:new Set(),diplomaticActions:0,saveFailures:0};

  for(let monthIndex=0;monthIndex<120;monthIndex++){
    const year=Math.floor(monthIndex/12)+1, month=monthIndex%12;
    const season=['spring','summer','autumn','winter'][Math.floor(month/3)];
    const weather=month%11===4?'storm':month%7===2?'rain':'calm';
    actors=[state,...(state.ai||[])];
    world=state.sharedWorld;
    actors.forEach((actor,i)=>{
      actor.monthIndex=monthIndex+1;actor.year=year;
      const jobs=E.allocateAI(actor);
      const economy=E.monthly(actor,month,actor.faction,jobs,i>0);
      E.careAnimals(actor);
      E.applyWeatherImpact(actor,weather,randoms[i]);
      const mission=E.advanceAIMissions(actor,{
        seed:20261221+i,year,monthIndex:monthIndex+1,season,weather,sharedWorld:world
      },randoms[i]);
      assert.ok(economy&&mission,actor.faction+' monthly systems run after any prior reload');
      assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[],actor.faction+' workforce month '+(monthIndex+1));
      assert.ok(actor.food>=0&&actor.wood>=0&&actor.fibres>=0&&actor.med>=0&&actor.stone>=0,
        actor.faction+' resources remain non-negative');
      assert.ok(actor.people.every(p=>p.health>=0&&p.health<=100&&p.fatigue>=0&&p.fatigue<=100),
        actor.faction+' resident bounds');
    });

    const diplomacy=E.advanceAIDiplomacy(actors,world,monthIndex,diplomaticRandom);
    metrics.diplomaticActions+=diplomacy.actions.length;
    for(const relation of world.aiRelations||[]){
      if(relation.firstContactMonth!==undefined)metrics.contactPairs.add([relation.a,relation.b].sort().join(':'));
      assert.ok(relation.score>=-100&&relation.score<=100,'relationship score remains bounded');
      for(const treaty of relation.treaties||[]){
        assert.ok(treaty.endMonth>=treaty.startMonth,'treaty dates remain ordered');
        assert.ok(['active','expired'].includes(treaty.status),'treaty status remains valid');
      }
    }

    if(month===11){
      const saved=E.writeSaveToStorage(()=>storage,state);
      assert.equal(saved.ok,true,'year '+year+' save: '+JSON.stringify(saved));
      const loaded=E.readSaveFromStorage(()=>storage);
      assert.equal(loaded.ok,true,'year '+year+' reload: '+JSON.stringify(loaded));
      state=loaded.state;
      actors=[state,...state.ai];
      world=state.sharedWorld;
      assert.deepEqual(actors.map(actor=>actor.faction),factions,'all three factions survive year '+year+' reload');
      for(const actor of actors){
        assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[],actor.faction+' after year '+year+' reload');
      }
      metrics.annualReloads++;
    }
  }

  assert.equal(metrics.annualReloads,10,'one successful save/reload per simulated year');
  assert.equal(metrics.contactPairs.size,3,'all bilateral faction contacts persist across reloads');
  assert.ok(metrics.diplomaticActions>0,'autonomous diplomacy continues after reloads');
  assert.ok((state.sharedWorld.aiRelations||[]).length>=3,'all faction relationships remain in the saved world');
  for(const actor of [state,...state.ai]){
    assert.ok(actor.food>=0&&actor.wood>=0&&actor.fibres>=0&&actor.med>=0&&actor.stone>=0);
    assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[],actor.faction+' final workforce integrity');
  }
  console.log('TEN-YEAR SAVE/RELOAD DIPLOMACY METRICS',JSON.stringify({
    annualReloads:metrics.annualReloads,
    contactPairs:[...metrics.contactPairs].sort(),
    diplomaticActions:metrics.diplomaticActions,
    relations:(state.sharedWorld.aiRelations||[]).map(r=>({a:r.a,b:r.b,score:r.score,treaties:r.treaties.length,project:r.project||null}))
  }));
});


test('save/reload preserves the complete three-faction diplomatic world and identical next-turn behavior',()=>{
  const factions=['blue','black','girls'];
  const actors=factions.map((faction,index)=>settlement(faction,index));
  const world=E.createSharedWorld(887766,'blue');
  const allRegions=['meadow','deep','marsh','rock','cave','clearing'];
  for(const faction of factions){
    E.updateSharedWorldDiscovery(world,faction,allRegions,4,47);
  }
  const initialDiplomacy=E.advanceAIDiplomacy(actors,world,48,seeded(4488));
  assert.equal((world.aiRelations||[]).length,3);
  assert.ok(initialDiplomacy.contacts>=3);
  for(const relation of world.aiRelations){
    relation.history.push({type:'checkpoint',monthIndex:48});
    relation.treaties.push({
      type:'non_aggression',status:'active',startMonth:48,endMonth:59
    });
  }
  world.sharedProjects=[{
    id:'SP-persistence-check',type:'trail',playerFaction:'blue',partnerFaction:'girls',
    progress:1,required:3,status:'active',createdMonth:40,lastProgressMonth:47
  }];
  world.infrastructure=[{
    id:'INF-existing-check',type:'trail',partners:['blue','girls'],completedMonth:39
  }];
  const source={...actors[0],ai:actors.slice(1),sharedWorld:world,seed:887766};
  const expected=JSON.parse(JSON.stringify(source));
  // Match the documented additive migrations applied by parseSaveState to every village.
  for(const village of [expected,...expected.ai]){
    village.buildingCondition=Object.fromEntries(
      Object.entries(village.buildings||{}).filter(([,level])=>Number(level)>0).map(([id])=>[id,100])
    );
    village.research={projects:[],activeProjectId:null,unlocks:[]};
  }
  const encoded=E.serializeSaveState(source);
  assert.equal(encoded.ok,true,'three-faction world must serialize: '+JSON.stringify(encoded));
  const decoded=E.parseSaveState(encoded.serialized);
  assert.equal(decoded.ok,true,'three-faction world must reload: '+JSON.stringify(decoded));
  assert.deepEqual(decoded.state.sharedWorld,expected.sharedWorld,
    'discovery, sightings, contacts, diplomatic history, treaties, projects and infrastructure survive exactly');
  assert.deepEqual(decoded.state.ai,expected.ai,
    'both autonomous settlements retain their complete saved state');
  assert.deepEqual(decoded.state.people,expected.people,
    'player settlement residents survive the checkpoint');

  const resumed=decoded.state;
  const expectedAfter=JSON.parse(JSON.stringify(expected));
  const expectedActors=[expectedAfter,...expectedAfter.ai];
  const resumedActors=[resumed,...resumed.ai];
  const nextExpected=E.advanceAIDiplomacy(expectedActors,expectedAfter.sharedWorld,49,seeded(99001));
  const nextResumed=E.advanceAIDiplomacy(resumedActors,resumed.sharedWorld,49,seeded(99001));
  assert.deepEqual(nextResumed,nextExpected,
    'the first diplomatic turn after reload must match uninterrupted execution');
  assert.deepEqual(resumed.sharedWorld,expectedAfter.sharedWorld,
    'diplomatic world must remain behaviorally identical after the checkpoint');
  assert.deepEqual(resumed.ai,expectedAfter.ai,
    'autonomous factions must continue identically after the checkpoint');
  assert.deepEqual(resumed.people,expectedAfter.people,
    'player faction state must remain unchanged by the checkpoint');
});


test('shared infrastructure projects resume identically after save/reload across twelve deterministic worlds',()=>{
  const factions=['blue','black','girls'];
  const projectPairs=[
    {id:'SP-blue-black',type:'bridge',playerFaction:'blue',partnerFaction:'black'},
    {id:'SP-blue-girls',type:'boardwalk',playerFaction:'blue',partnerFaction:'girls'},
    {id:'SP-black-girls',type:'trail',playerFaction:'black',partnerFaction:'girls'}
  ];
  for(let seed=1;seed<=12;seed++){
    const actors=factions.map((faction,index)=>{
      const actor=settlement(faction,index);
      actor.wood=90+seed;
      actor.fibres=55+seed;
      actor.relation=35;
      return actor;
    });
    const world=E.createSharedWorld(70000+seed,'blue');
    world.sharedProjects=projectPairs.map(project=>({
      ...project,progress:1,required:3,status:'active',createdMonth:0,lastProgressMonth:1
    }));
    world.infrastructure=[];
    const source={...actors[0],ai:actors.slice(1),sharedWorld:world,seed:70000+seed};
    const expected=JSON.parse(JSON.stringify(source));
    for(const village of [expected,...expected.ai]){
      village.buildingCondition=Object.fromEntries(
        Object.entries(village.buildings||{}).filter(([,level])=>Number(level)>0).map(([id])=>[id,100])
      );
      village.research={projects:[],activeProjectId:null,unlocks:[]};
    }
    const encoded=E.serializeSaveState(source);
    assert.equal(encoded.ok,true,'seed '+seed+' project world must serialize');
    const decoded=E.parseSaveState(encoded.serialized);
    assert.equal(decoded.ok,true,'seed '+seed+' project world must reload');

    const expectedActors=[expected,...expected.ai];
    const resumedActors=[decoded.state,...decoded.state.ai];
    const continuous=E.advanceSharedProjects(expected.sharedWorld,expectedActors,2);
    const resumed=E.advanceSharedProjects(decoded.state.sharedWorld,resumedActors,2);
    assert.deepEqual(resumed,continuous,'seed '+seed+' project progression must match');
    assert.deepEqual(decoded.state.sharedWorld,expected.sharedWorld,'seed '+seed+' project/infrastructure ledger must match');
    assert.deepEqual(decoded.state.ai,expected.ai,'seed '+seed+' autonomous partner reserves and histories must match');
    assert.deepEqual(
      [decoded.state.wood,decoded.state.fibres,decoded.state.relation],
      [expected.wood,expected.fibres,expected.relation],
      'seed '+seed+' player partner contribution must match'
    );
    assert.equal(resumed.advanced.length,3,'seed '+seed+' all three bilateral projects advance once');
    assert.equal(decoded.state.sharedWorld.sharedProjects.every(project=>project.progress===2),true);
    assert.equal(decoded.state.sharedWorld.infrastructure.length,0,'no infrastructure is completed prematurely');

    const continuousAgain=E.advanceSharedProjects(expected.sharedWorld,expectedActors,2);
    const resumedAgain=E.advanceSharedProjects(decoded.state.sharedWorld,resumedActors,2);
    assert.deepEqual(resumedAgain,continuousAgain,'seed '+seed+' duplicate same-month calls must be idempotent');
    assert.deepEqual(resumedAgain.advanced,[],'seed '+seed+' no project receives a second monthly debit');
  }
});


test('paused shared projects resume safely after resource shortage, missing partner and ambiguous faction identity',()=>{
  const makeProjectWorld=(actors,id='SP-resume')=>{
    const world=E.createSharedWorld(88000,'blue');
    world.sharedProjects=[{
      id,type:'trail',playerFaction:'blue',partnerFaction:'black',
      progress:1,required:3,status:'active',createdMonth:0,lastProgressMonth:1
    }];
    return world;
  };
  const saveReload=state=>{
    const encoded=E.serializeSaveState(state);
    assert.equal(encoded.ok,true,'paused project state serializes');
    const decoded=E.parseSaveState(encoded.serialized);
    assert.equal(decoded.ok,true,'paused project state reloads');
    return decoded.state;
  };

  // Case 1: resource reserve pause survives a checkpoint and advances only after both partners recover.
  {
    const blue=settlement('blue',0),black=settlement('black',1);
    for(const actor of [blue,black]){actor.wood=12;actor.fibres=8;}
    const world=makeProjectWorld([blue,black],'SP-resource-resume');
    let state={...blue,ai:[black],sharedWorld:world,seed:88001};
    const first=E.advanceSharedProjects(world,[state,...state.ai],2);
    assert.deepEqual(first.paused,['SP-resource-resume']);
    assert.equal(world.sharedProjects[0].status,'active');
    assert.equal(world.sharedProjects[0].pauseReason,'reserve');
    state=saveReload(state);
    for(const actor of [state,...state.ai]){actor.wood=20;actor.fibres=15;}
    const resumed=E.advanceSharedProjects(state.sharedWorld,[state,...state.ai],3);
    assert.deepEqual(resumed.advanced,[{id:'SP-resource-resume',progress:2,type:'trail'}]);
    assert.equal(state.sharedWorld.sharedProjects[0].pauseReason,undefined);
    assert.equal(state.sharedWorld.sharedProjects[0].progress,2);
    assert.equal(state.wood,19);
    assert.equal(state.fibres,14);
    assert.equal(state.ai[0].wood,19);
    assert.equal(state.ai[0].fibres,14);
  }

  // Case 2: a missing partner pauses the project; the saved project resumes when that faction returns.
  {
    const blue=settlement('blue',0);
    const world=makeProjectWorld([blue],'SP-missing-resume');
    let state={...blue,ai:[],sharedWorld:world,seed:88002};
    const first=E.advanceSharedProjects(world,[state],2);
    assert.deepEqual(first.paused,['SP-missing-resume']);
    assert.equal(world.sharedProjects[0].status,'paused');
    assert.equal(world.sharedProjects[0].pauseReason,'participant_missing');
    state=saveReload(state);
    state.ai=[settlement('black',1)];
    const resumed=E.advanceSharedProjects(state.sharedWorld,[state,...state.ai],3);
    assert.deepEqual(resumed.advanced,[{id:'SP-missing-resume',progress:2,type:'trail'}]);
    assert.equal(state.sharedWorld.sharedProjects[0].status,'active');
    assert.equal(state.sharedWorld.sharedProjects[0].pauseReason,undefined);
  }

  // Case 3: duplicate faction identity never chooses an arbitrary partner; uniqueness restores progress.
  {
    const blue=settlement('blue',0),black=settlement('black',1),duplicate=settlement('black',2);
    const world=makeProjectWorld([blue,black,duplicate],'SP-ambiguous-resume');
    const first=E.advanceSharedProjects(world,[blue,black,duplicate],2);
    assert.deepEqual(first.paused,['SP-ambiguous-resume']);
    assert.equal(world.sharedProjects[0].status,'paused');
    assert.equal(world.sharedProjects[0].pauseReason,'participant_ambiguous');
    const resumed=E.advanceSharedProjects(world,[blue,black],3);
    assert.deepEqual(resumed.advanced,[{id:'SP-ambiguous-resume',progress:2,type:'trail'}]);
    assert.equal(world.sharedProjects[0].status,'active');
    assert.equal(world.sharedProjects[0].pauseReason,undefined);
  }
});


test('shared projects do not catch up missed months and recover from zero-stock pauses across annual checkpoints',()=>{
  const makeState=(withPartner=true,id='SP-long-pause')=>{
    const blue=settlement('blue',0);
    const black=withPartner?settlement('black',1):null;
    const world=E.createSharedWorld(99001,'blue');
    world.sharedProjects=[{
      id,type:'trail',playerFaction:'blue',partnerFaction:'black',
      progress:1,required:3,status:'active',createdMonth:0,lastProgressMonth:1
    }];
    return {...blue,ai:black?[black]:[],sharedWorld:world,seed:99001};
  };
  const checkpoint=state=>{
    const saved=E.serializeSaveState(state);
    assert.equal(saved.ok,true,'long-pause checkpoint serializes');
    const loaded=E.parseSaveState(saved.serialized);
    assert.equal(loaded.ok,true,'long-pause checkpoint reloads');
    return loaded.state;
  };

  // A true zero-stock shortage is distinct from a protected-reserve pause and never creates negative stocks.
  {
    const state=makeState(true,'SP-zero-stock');
    state.wood=0;state.fibres=0;
    state.ai[0].wood=0;state.ai[0].fibres=0;
    const paused=E.advanceSharedProjects(state.sharedWorld,[state,...state.ai],2);
    assert.deepEqual(paused.paused,['SP-zero-stock']);
    assert.equal(state.sharedWorld.sharedProjects[0].pauseReason,'resources');
    assert.equal(state.sharedWorld.sharedProjects[0].progress,1);
    assert.equal(state.wood,0);assert.equal(state.fibres,0);
    assert.equal(state.ai[0].wood,0);assert.equal(state.ai[0].fibres,0);
    const resumedState=checkpoint(state);
    for(const actor of [resumedState,...resumedState.ai]){actor.wood=30;actor.fibres=20;}
    const resumed=E.advanceSharedProjects(resumedState.sharedWorld,[resumedState,...resumedState.ai],3);
    assert.deepEqual(resumed.advanced,[{id:'SP-zero-stock',progress:2,type:'trail'}]);
    assert.equal(resumedState.wood,29);assert.equal(resumedState.fibres,19);
    assert.equal(resumedState.ai[0].wood,29);assert.equal(resumedState.ai[0].fibres,19);
  }

  // A missing partner is absent for a full year and multiple save/reload checkpoints.
  {
    let state=makeState(false,'SP-year-long-absence');
    for(let month=2;month<=6;month++){
      const result=E.advanceSharedProjects(state.sharedWorld,[state,...state.ai],month);
      if(month===2)assert.deepEqual(result.paused,['SP-year-long-absence']);
      else assert.deepEqual(result.paused,[],'already-paused projects are not reported as newly paused again');
      assert.deepEqual(result.advanced,[]);
      assert.equal(state.sharedWorld.sharedProjects[0].status,'paused');
      assert.equal(state.sharedWorld.sharedProjects[0].pauseReason,'participant_missing');
      assert.equal(state.sharedWorld.sharedProjects[0].progress,1);
    }
    state=checkpoint(state);
    for(let month=7;month<=12;month++){
      const result=E.advanceSharedProjects(state.sharedWorld,[state,...state.ai],month);
      assert.deepEqual(result.advanced,[]);
      assert.equal(state.sharedWorld.sharedProjects[0].status,'paused');
      assert.equal(state.sharedWorld.sharedProjects[0].progress,1);
    }
    state=checkpoint(state);
    for(let month=13;month<=14;month++){
      const result=E.advanceSharedProjects(state.sharedWorld,[state,...state.ai],month);
      assert.deepEqual(result.advanced,[]);
      assert.equal(state.sharedWorld.sharedProjects[0].progress,1);
    }
    state.ai=[settlement('black',1)];
    const resumed=E.advanceSharedProjects(state.sharedWorld,[state,...state.ai],15);
    assert.deepEqual(resumed.advanced,[{id:'SP-year-long-absence',progress:2,type:'trail'}],
      'returning partner advances one stage, never receives retroactive catch-up');
    assert.equal(state.sharedWorld.sharedProjects[0].status,'active');
    assert.equal(state.sharedWorld.sharedProjects[0].progress,2);
    assert.equal(state.wood,89);assert.equal(state.fibres,54);
    assert.equal(state.ai[0].wood,89);assert.equal(state.ai[0].fibres,54);
    const sameMonth=E.advanceSharedProjects(state.sharedWorld,[state,...state.ai],15);
    assert.deepEqual(sameMonth.advanced,[],'the resumed stage cannot be charged twice in the same month');
  }
});


test('completed shared projects stay immutable after partner return, save/reload and later months',()=>{
  const blue=settlement('blue',0),black=settlement('black',1);
  blue.relation=black.relation=35;
  blue.morale=black.morale=78;
  const world=E.createSharedWorld(120026,'blue');
  world.sharedProjects=[{
    id:'SP-complete-on-return',type:'trail',playerFaction:'blue',partnerFaction:'black',
    progress:2,required:3,status:'active',createdMonth:0,lastProgressMonth:4
  }];
  let state={...blue,ai:[],sharedWorld:world,seed:120026};

  const absent=E.advanceSharedProjects(state.sharedWorld,[state],5);
  assert.deepEqual(absent.paused,['SP-complete-on-return']);
  assert.equal(state.sharedWorld.sharedProjects[0].status,'paused');
  assert.equal(state.sharedWorld.infrastructure.length,0);

  const saved=E.serializeSaveState(state);
  assert.equal(saved.ok,true,'paused near-complete project serializes');
  const loaded=E.parseSaveState(saved.serialized);
  assert.equal(loaded.ok,true,'paused near-complete project reloads');
  state=loaded.state;
  state.ai=[settlement('black',1)];
  state.ai[0].relation=35;state.ai[0].morale=78;

  const completed=E.advanceSharedProjects(state.sharedWorld,[state,...state.ai],6);
  assert.deepEqual(completed.advanced,[{id:'SP-complete-on-return',progress:3,type:'trail'}]);
  assert.equal(completed.completed.length,1);
  assert.equal(state.sharedWorld.sharedProjects[0].status,'completed');
  assert.equal(state.sharedWorld.sharedProjects[0].completedMonth,6);
  assert.equal(state.sharedWorld.infrastructure.length,1);
  assert.equal(state.sharedWorld.infrastructure[0].id,'INF-SP-complete-on-return');
  assert.equal(state.relation,40);assert.equal(state.ai[0].relation,40);
  assert.equal(state.morale,80);assert.equal(state.ai[0].morale,80);
  const completedHistory=actor=>actor.diplomacyHistory.filter(entry=>entry.type==='shared_project_completed').length;
  assert.equal(completedHistory(state),1);
  assert.equal(completedHistory(state.ai[0]),1);

  const afterCompletion=E.serializeSaveState(state);
  assert.equal(afterCompletion.ok,true,'completed project and infrastructure serialize');
  const finalReload=E.parseSaveState(afterCompletion.serialized);
  assert.equal(finalReload.ok,true,'completed project and infrastructure reload');
  state=finalReload.state;
  const actors=[state,...state.ai];
  const stocks=actors.map(actor=>[actor.wood,actor.fibres,actor.relation,actor.morale]);
  const infrastructure=JSON.parse(JSON.stringify(state.sharedWorld.infrastructure));
  const history=actors.map(actor=>actor.diplomacyHistory.filter(entry=>entry.type==='shared_project_completed').length);

  const later=E.advanceSharedProjects(state.sharedWorld,actors,7);
  assert.deepEqual(later,{advanced:[],completed:[],paused:[]},
    'a completed project is immutable in every later month');
  assert.deepEqual(actors.map(actor=>[actor.wood,actor.fibres,actor.relation,actor.morale]),stocks,
    'later months cannot debit resources or repeat completion bonuses');
  assert.deepEqual(state.sharedWorld.infrastructure,infrastructure,
    'later months cannot duplicate the completed infrastructure');
  assert.deepEqual(actors.map(actor=>actor.diplomacyHistory.filter(entry=>entry.type==='shared_project_completed').length),history,
    'completion history is recorded exactly once');
  assert.deepEqual(E.auditSharedProjectIntegrity(state).issues,[],
    'completed project and infrastructure registry remain consistent');
  assert.deepEqual(E.auditSharedProjectIntegrity({sharedWorld:{
    sharedProjects:state.sharedWorld.sharedProjects,
    infrastructure:[...infrastructure,{...infrastructure[0],id:'INF-duplicate'}]
  }}).issues.map(issue=>issue.code),['duplicate_shared_infrastructure'],
  'integrity audit rejects a duplicate logical infrastructure');
});


test('completed shared infrastructure shortens routes only for its two partner factions',()=>{
  const world=E.createSharedWorld(120027,'blue');
  world.infrastructure=[{
    id:'INF-partner-only-trail',type:'trail',label:'Sentier balisé',emoji:'🪧',
    edge:['meadow','deep'],factor:.88,partners:['blue','black'],completedMonth:6
  }];
  const baseline=JSON.parse(JSON.stringify(E.ROUTE_GRAPH));
  const blueGraph=E.applySharedInfrastructure(E.ROUTE_GRAPH,world.infrastructure,'blue');
  const blackGraph=E.applySharedInfrastructure(E.ROUTE_GRAPH,world.infrastructure,'black');
  const girlsGraph=E.applySharedInfrastructure(E.ROUTE_GRAPH,world.infrastructure,'girls');
  const distance=(graph,from,to)=>graph[from].find(edge=>edge.to===to).distance;

  assert.equal(distance(blueGraph,'meadow','deep'),3.52);
  assert.equal(distance(blueGraph,'deep','meadow'),3.52);
  assert.equal(distance(blackGraph,'meadow','deep'),3.52);
  assert.equal(distance(blackGraph,'deep','meadow'),3.52);
  assert.equal(distance(girlsGraph,'meadow','deep'),4);
  assert.equal(distance(girlsGraph,'deep','meadow'),4);
  assert.deepEqual(E.ROUTE_GRAPH,baseline,'applying a shared route bonus must not mutate the common base graph');

  const unrelated=E.applySharedInfrastructure(E.ROUTE_GRAPH,world.infrastructure,'unknown');
  assert.equal(distance(unrelated,'meadow','deep'),4,
    'a faction outside the partnership receives no infrastructure bonus');
});


test('three simultaneous bilateral projects respect cumulative shared-village reserves and persist once',()=>{
  const factions=['blue','black','girls'];
  const actors=factions.map((faction,index)=>{
    const actor=settlement(faction,index);
    actor.wood=14;actor.fibres=10;actor.relation=35;actor.morale=70;
    return actor;
  });
  const world=E.createSharedWorld(120028,'blue');
  world.sharedProjects=[
    {id:'SP-concurrent-blue-black',type:'bridge',playerFaction:'blue',partnerFaction:'black',progress:2,required:3,status:'active',createdMonth:0,lastProgressMonth:1},
    {id:'SP-concurrent-blue-girls',type:'boardwalk',playerFaction:'blue',partnerFaction:'girls',progress:2,required:3,status:'active',createdMonth:0,lastProgressMonth:1},
    {id:'SP-concurrent-black-girls',type:'trail',playerFaction:'black',partnerFaction:'girls',progress:2,required:3,status:'active',createdMonth:0,lastProgressMonth:1}
  ];
  const state={...actors[0],ai:actors.slice(1),sharedWorld:world,seed:120028};
  const completed=E.advanceSharedProjects(world,[state,...state.ai],2);
  assert.equal(completed.advanced.length,3,'all three bilateral projects advance in the same month');
  assert.equal(completed.completed.length,3,'all three infrastructures are completed once');
  assert.deepEqual(world.infrastructure.map(item=>item.id).sort(),[
    'INF-SP-concurrent-black-girls','INF-SP-concurrent-blue-black','INF-SP-concurrent-blue-girls'
  ]);
  for(const actor of [state,...state.ai]){
    assert.equal(actor.wood,12,actor.faction+' pays exactly two wood contributions');
    assert.equal(actor.fibres,8,actor.faction+' pays exactly two fibre contributions');
    assert.equal(actor.relation,45,actor.faction+' receives one +5 completion bonus for each of its two completed projects');
    assert.equal(actor.morale,74,actor.faction+' receives one +2 morale bonus per completed project');
  }
  assert.deepEqual(E.auditSharedProjectIntegrity(state).issues,[],
    'all completed projects have one matching infrastructure and unique identities');

  const saved=E.serializeSaveState(state);
  assert.equal(saved.ok,true,'three completed infrastructures serialize together');
  const loaded=E.parseSaveState(saved.serialized);
  assert.equal(loaded.ok,true,'three completed infrastructures reload together');
  const resumed=loaded.state;
  const before=JSON.parse(JSON.stringify(resumed));
  const later=E.advanceSharedProjects(resumed.sharedWorld,[resumed,...resumed.ai],3);
  assert.deepEqual(later,{advanced:[],completed:[],paused:[]});
  assert.deepEqual(resumed.sharedWorld,before.sharedWorld,'completed infrastructure ledger is stable after reload');
  assert.deepEqual([resumed.wood,resumed.fibres,resumed.relation,resumed.morale],
    [before.wood,before.fibres,before.relation,before.morale]);
  assert.deepEqual(resumed.ai,before.ai,'partner reserves and bonuses remain stable after reload');
});


// Exhaustive six-order permutation check; this intentionally measures current queue priority without changing the validated economy rules.
test('simultaneous-project stock arbitration is bounded and exposes insertion-order priority at reserve threshold',()=>{
  const base=[
    {id:'SP-order-blue-black',type:'bridge',playerFaction:'blue',partnerFaction:'black'},
    {id:'SP-order-blue-girls',type:'boardwalk',playerFaction:'blue',partnerFaction:'girls'},
    {id:'SP-order-black-girls',type:'trail',playerFaction:'black',partnerFaction:'girls'}
  ];
  const permutations=items=>items.length===1?[items]:items.flatMap((item,index)=>
    permutations(items.filter((_,i)=>i!==index)).map(rest=>[item,...rest]));
  const outcomes=permutations(base).map(order=>{
    const actors=['blue','black','girls'].map((faction,index)=>{
      const actor=settlement(faction,index);
      actor.wood=13;actor.fibres=9;
      return actor;
    });
    const world=E.createSharedWorld(120029,'blue');
    world.sharedProjects=order.map(project=>({
      ...project,progress:0,required:5,status:'active',createdMonth:0,lastProgressMonth:1
    }));
    const result=E.advanceSharedProjects(world,actors,2);
    assert.equal(result.advanced.length,1,'each faction has resources for only one shared contribution');
    assert.equal(result.paused.length,2,'projects blocked by protected reserves remain pending');
    assert.deepEqual(actors.map(actor=>[actor.wood,actor.fibres]).sort((a,b)=>a[0]-b[0]),[[12,8],[12,8],[13,9]],
      'the two selected participants contribute once and the third keeps its stock; no faction spends below reserve');
    assert.deepEqual(world.infrastructure,[],'no incomplete project creates infrastructure');
    assert.equal(world.sharedProjects.filter(p=>p.status==='active').length,3,
      'resource-paused projects remain active and resumable rather than being terminally suspended');
    assert.deepEqual(world.sharedProjects.filter(p=>p.pauseReason==='reserve').length,2);
    return result.advanced[0].id;
  });
  assert.equal(new Set(outcomes).size,3,
    'with scarce resources, the first eligible project in the stored order receives priority');
  assert.deepEqual(new Set(outcomes),new Set(base.map(project=>project.id)),
    'all three possible first-project priorities appear across the six permutations');
});


test('three concurrent shared projects complete exactly once across ten annual save/reload checkpoints',()=>{
  const factions=['blue','black','girls'];
  const actors=factions.map((faction,index)=>{
    const actor=settlement(faction,index);
    actor.wood=500;actor.fibres=500;actor.relation=35;actor.morale=70;
    return actor;
  });
  const world=E.createSharedWorld(120030,'blue');
  world.sharedProjects=[
    {id:'SP-decade-blue-black',type:'bridge',playerFaction:'blue',partnerFaction:'black',progress:0,required:120,status:'active',createdMonth:0,lastProgressMonth:0},
    {id:'SP-decade-blue-girls',type:'boardwalk',playerFaction:'blue',partnerFaction:'girls',progress:0,required:120,status:'active',createdMonth:0,lastProgressMonth:0},
    {id:'SP-decade-black-girls',type:'trail',playerFaction:'black',partnerFaction:'girls',progress:0,required:120,status:'active',createdMonth:0,lastProgressMonth:0}
  ];
  let state={...actors[0],ai:actors.slice(1),sharedWorld:world,seed:120030};
  let annualReloads=0;

  for(let month=1;month<=120;month++){
    const currentActors=[state,...state.ai];
    const result=E.advanceSharedProjects(state.sharedWorld,currentActors,month);
    assert.equal(result.advanced.length,3,'all three partnerships contribute in month '+month);
    assert.equal(result.completed.length,month===120?3:0,'completion occurs only at the tenth-year boundary');
    for(const project of state.sharedWorld.sharedProjects){
      assert.equal(project.progress,month,'project progress survives each monthly transition');
      assert.equal(project.status,month===120?'completed':'active');
    }
    for(const actor of currentActors){
      assert.equal(actor.wood,500-month*2,actor.faction+' wood contribution total at month '+month);
      assert.equal(actor.fibres,500-month*2,actor.faction+' fibre contribution total at month '+month);
      assert.ok(actor.wood>=12&&actor.fibres>=8,'protected reserves remain intact');
    }

    if(month%12===0){
      const saved=E.serializeSaveState(state);
      assert.equal(saved.ok,true,'year '+(month/12)+' save serializes all three in-progress projects');
      const loaded=E.parseSaveState(saved.serialized);
      assert.equal(loaded.ok,true,'year '+(month/12)+' reload restores the shared world');
      state=loaded.state;
      const reloadedActors=[state,...state.ai];
      assert.deepEqual(state.sharedWorld.sharedProjects.map(p=>[p.id,p.progress,p.status,p.lastProgressMonth]),
        currentActors.length?[
          ['SP-decade-blue-black',month,month===120?'completed':'active',month],
          ['SP-decade-blue-girls',month,month===120?'completed':'active',month],
          ['SP-decade-black-girls',month,month===120?'completed':'active',month]
        ]:[]);
      assert.equal(state.sharedWorld.infrastructure.length,month===120?3:0);
      assert.deepEqual(reloadedActors.map(actor=>[actor.wood,actor.fibres]),currentActors.map(actor=>[actor.wood,actor.fibres]));
      annualReloads++;
    }
  }

  assert.equal(annualReloads,10,'ten annual checkpoints completed');
  const actorsAfter=[state,...state.ai];
  assert.equal(state.sharedWorld.infrastructure.length,3,'one infrastructure per bilateral project');
  assert.deepEqual(state.sharedWorld.infrastructure.map(item=>item.id).sort(),[
    'INF-SP-decade-black-girls','INF-SP-decade-blue-black','INF-SP-decade-blue-girls'
  ]);
  for(const actor of actorsAfter){
    assert.equal(actor.relation,45,actor.faction+' receives exactly two bilateral completion bonuses');
    assert.equal(actor.morale,74,actor.faction+' receives exactly two completion morale bonuses');
    assert.equal(actor.diplomacyHistory.filter(entry=>entry.type==='shared_project_completed').length,2,
      actor.faction+' records one completion for each of its two partnerships');
  }
  const stable=JSON.parse(JSON.stringify(state));
  for(let month=121;month<=132;month++){
    const result=E.advanceSharedProjects(state.sharedWorld,[state,...state.ai],month);
    assert.deepEqual(result,{advanced:[],completed:[],paused:[]});
  }
  assert.deepEqual(state.sharedWorld,stable.sharedWorld,'no duplicate infrastructure after the decade and its following year');
  assert.deepEqual([state,...state.ai].map(actor=>[actor.wood,actor.fibres,actor.relation,actor.morale,actor.diplomacyHistory]),
    [stable,...stable.ai].map(actor=>[actor.wood,actor.fibres,actor.relation,actor.morale,actor.diplomacyHistory]),
    'no extra resource debit or repeated completion history after the decade');
  assert.deepEqual(E.auditSharedProjectIntegrity(state).issues,[]);
});


test('seasonal village economy applies all four harvest yields and faction specialties without stock underflow',()=>{
  const factions=['blue','black','girls'];
  const expectedYield=[5,6,3,1];
  const rows=[];
  for(const faction of factions){
    for(let month=0;month<12;month++){
      const actor=settlement(faction,0);
      delete actor.people; // Exercise the engine's aggregate workforce path with explicit monthly jobs.
      actor.pop=15;actor.food=30;actor.wood=30;actor.fibres=30;actor.fatigue=0;
      const jobs={gardener:2,gatherer:3,builder:1,healer:0,scout:0,rest:0,cook:0,artisan:0,steward:0,guard:0,research:0};
      const season=Math.floor(month/3);
      const result=E.monthly(actor,month,faction,jobs,true);
      const girlsSpringExtra=faction==='girls'&&season===0?2*.33:0;
      const expectedGarden=(2*expectedYield[season]+girlsSpringExtra)*1.1;
      const expectedGather=3*(season===3?2:1);
      assert.ok(Math.abs(result.gardenFoodProd-expectedGarden)<1e-9,faction+' garden harvest month '+month);
      assert.ok(Math.abs(result.foodProd-(expectedGarden+expectedGather))<1e-9,faction+' total harvest month '+month);
      assert.ok(actor.food>=0&&actor.wood>=0&&actor.fibres>=0,'stocks never become negative');
      assert.ok(actor.food<=result.warehouseCap&&actor.wood<=result.woodCap&&actor.fibres<=result.fibreCap,'warehouse caps are respected');
      if(faction==='black')assert.ok(result.woodProd>0,'black village receives its existing wood-gathering specialty');
      rows.push({faction,month,season,foodProd:result.foodProd,woodProd:result.woodProd,fibreProd:result.fibreProd,food:actor.food,wood:actor.wood,fibres:actor.fibres});
    }
  }
  for(const faction of factions){
    const seasonal=rows.filter(row=>row.faction===faction);
    assert.equal(seasonal.length,12);
    for(let season=0;season<4;season++){
      const quarter=seasonal.filter(row=>row.season===season);
      assert.equal(quarter.length,3,'each season has exactly three monthly production cycles');
      assert.ok(quarter.every(row=>Number.isFinite(row.foodProd)&&row.foodProd>=0));
    }
  }
  const blueSpring=rows.find(row=>row.faction==='blue'&&row.month===0);
  const girlsSpring=rows.find(row=>row.faction==='girls'&&row.month===0);
  assert.ok(girlsSpring.foodProd>blueSpring.foodProd,'girls spring specialty remains active');
  const blueWinter=rows.find(row=>row.faction==='blue'&&row.month===9);
  const blueSummer=rows.find(row=>row.faction==='blue'&&row.month===3);
  assert.ok(blueWinter.foodProd<blueSummer.foodProd,'winter harvest is lower than summer harvest');
});


test('seasonal harvest calculations use real assigned residents and preserve faction bonuses',()=>{
  const factions=['blue','black','girls'];
  const yields=[5,6,3,1];
  for(const faction of factions){
    for(let month=0;month<12;month++){
      const actor=settlement(faction,0);
      actor.food=30;actor.wood=30;actor.fibres=30;actor.fatigue=0;
      actor.people.forEach((person,index)=>{
        person.job=index<2?'gardener':index<5?'gatherer':index===5?'builder':'rest';
        person.skill=2;person.health=100;person.fatigue=0;
      });
      const season=Math.floor(month/3);
      const result=E.monthly(actor,month,faction,{},true);
      const workerFactor=0.9; // skill 2, no traits, full health and zero fatigue
      const girlsSpringExtra=faction==='girls'&&season===0?2*workerFactor*0.33:0;
      const expectedGarden=(2*workerFactor*yields[season]+girlsSpringExtra)*1.1;
      const expectedGather=3*workerFactor*(season===3?2:1);
      assert.equal(result.activeJobCounts.gardener,2,faction+' gardeners month '+month);
      assert.equal(result.activeJobCounts.gatherer,3,faction+' gatherers month '+month);
      assert.ok(Math.abs(result.gardenFoodProd-expectedGarden)<1e-9,
        faction+' resident garden harvest month '+month);
      assert.ok(Math.abs(result.foodProd-(expectedGarden+expectedGather))<1e-9,
        faction+' resident total harvest month '+month);
      assert.ok(actor.food>=0&&actor.wood>=0&&actor.fibres>=0,
        faction+' resident-path stocks remain non-negative month '+month);
      assert.ok(actor.food<=result.warehouseCap&&actor.wood<=result.woodCap&&actor.fibres<=result.fibreCap,
        faction+' resident-path storage caps hold month '+month);
    }
  }
});


test('research progress advances only for residents assigned to a real active project',()=>{
  const actor=settlement('blue',0);
  actor.food=100;
  actor.research={projects:[{id:'research-seasonal-tools',progress:2}],activeProjectId:'research-seasonal-tools',unlocks:[]};
  actor.people.forEach((person,index)=>{
    person.job=index<2?'research':'rest';
    person.fatigue=0;person.health=100;person.skill=2;
  });
  const result=E.monthly(actor,0,'blue',{},false);
  assert.equal(result.activeResearchProjectId,'research-seasonal-tools');
  assert.equal(result.activeJobCounts.research,2);
  assert.ok(result.researchProgress>0);
  assert.ok(Math.abs(actor.research.projects[0].progress-(2+result.researchProgress))<1e-9,
    'only effective research work is added to the selected project');

  actor.research.activeProjectId=null;
  const before=actor.research.projects[0].progress;
  const noProject=E.monthly(actor,1,'blue',{},false);
  assert.equal(noProject.activeResearchProjectId,null);
  assert.equal(noProject.researchProgress,0);
  assert.equal(noProject.activeJobCounts.research,0);
  assert.equal(actor.research.projects[0].progress,before,
    'research residents are not counted as active workers without a selected project');
});


test('unknown shared project types are quarantined without charging village resources',()=>{
  const blue=settlement('blue',0),black=settlement('black',1);
  const world=E.createSharedWorld(120031,'blue');
  world.sharedProjects=[{
    id:'SP-legacy-unknown-type',type:'old_bridge_v0',
    playerFaction:'blue',partnerFaction:'black',
    progress:2,required:3,status:'active',createdMonth:0,lastProgressMonth:1
  }];
  const before=[blue,black].map(actor=>({
    wood:actor.wood,fibres:actor.fibres,relation:actor.relation,
    morale:actor.morale,diplomacyHistory:actor.diplomacyHistory||[]
  }));

  const result=E.advanceSharedProjects(world,[blue,black],2);

  assert.deepEqual(result,{advanced:[],completed:[],paused:['SP-legacy-unknown-type']});
  assert.equal(world.sharedProjects[0].status,'paused');
  assert.equal(world.sharedProjects[0].pauseReason,'invalid_project_type');
  assert.deepEqual([blue,black].map(actor=>({
    wood:actor.wood,fibres:actor.fibres,relation:actor.relation,
    morale:actor.morale,diplomacyHistory:actor.diplomacyHistory||[]
  })),before,'quarantining an invalid legacy project must have no economic or diplomatic side effects');
  assert.deepEqual(world.infrastructure,[],'an unknown project must never create an undefined infrastructure');
});


test('malformed null entries in the shared project ledger do not interrupt valid projects',()=>{
  const blue=settlement('blue',0),black=settlement('black',1);
  const world=E.createSharedWorld(120032,'blue');
  world.sharedProjects=[null,{
    id:'SP-valid-after-null',type:'trail',playerFaction:'blue',partnerFaction:'black',
    progress:0,required:3,status:'active',createdMonth:0,lastProgressMonth:1
  }];
  const result=E.advanceSharedProjects(world,[blue,black],2);
  assert.deepEqual(result.advanced,[{id:'SP-valid-after-null',progress:1,type:'trail'}]);
  assert.equal(blue.wood,89);assert.equal(blue.fibres,54);
  assert.equal(black.wood,89);assert.equal(black.fibres,54);
});
