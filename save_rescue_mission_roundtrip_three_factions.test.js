const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function rescueWorld(faction,status){
  const owner={
    faction,name:faction,pop:5,houses:3,food:30,wood:20,fibres:10,med:3,
    people:[
      {id:faction+'-scout-1',name:'Éclaireur 1',job:'scout',health:92,fatigue:34,skill:4,skills:{exploration:4,observation:4},missionId:'rescue-'+faction},
      {id:faction+'-scout-2',name:'Éclaireur 2',job:'scout',health:88,fatigue:41,skill:3,skills:{exploration:3,observation:3},missionId:'rescue-'+faction},
      {id:faction+'-resident',name:'Habitant',job:'gardener',health:100,fatigue:5,skill:2}
    ],
    animals:[],prisoners:[],diplomacyHistory:[],
    missions:[{
      id:'rescue-'+faction,kind:'prisoner_rescue',status,team:[0,1],
      targetFaction:'black',prisonerId:faction+'-captive',approach:'cautious',
      rescueTactic:'hide',remaining:status==='travelling'?2:1,totalReturn:2,
      outcome:status==='returning'||status==='awaiting_housing'?'success':undefined,
      resolutionMonth:12,successChance:.71,resolutionRoll:.12,
      rescuedResidentName:'Habitant capturé'
    }]
  };
  const holder={
    faction:'black',name:'Village noir',pop:3,houses:3,food:20,wood:10,fibres:5,
    people:[],animals:[],missions:[],diplomacyHistory:[],
    prisoners:[{
      id:faction+'-captive',ownerFaction:faction,captorFaction:'black',capturedMonth:4,
      resident:{id:faction+'-captive',name:'Habitant capturé',health:76,fatigue:29,skill:3,job:'gatherer'}
    }]
  };
  return {owner,holder};
}

test('rescue mission state survives save/load checkpoints for all three civilizations and resumes identically',()=>{
  for(const faction of ['blue','black','girls']){
    for(const status of ['travelling','awaiting_patrol_decision','returning','awaiting_housing']){
      const {owner,holder}=rescueWorld(faction,status);
      const state={...owner,ai:[holder],seed:20261226,month:12,year:2};
      assert.deepEqual(E.auditWorkforceIntegrity(state).issues,[],faction+' '+status+' before save');
      const saved=E.serializeSaveState(state);
      assert.equal(saved.ok,true,faction+' '+status+' save: '+JSON.stringify(saved));
      const loaded=E.parseSaveState(saved.serialized);
      assert.equal(loaded.ok,true,faction+' '+status+' load: '+JSON.stringify(loaded));
      const restored=loaded.state;
      const mission=restored.missions[0];
      assert.equal(mission.status,status,faction+' '+status+' status');
      assert.equal(mission.targetFaction,'black');
      assert.equal(mission.prisonerId,faction+'-captive');
      assert.equal(mission.resolutionMonth,12);
      assert.equal(mission.successChance,.71);
      assert.equal(mission.resolutionRoll,.12);
      assert.deepEqual(mission.team,[0,1]);
      assert.ok(restored.people.slice(0,2).every(p=>p.missionId===mission.id));
      assert.equal(restored.ai[0].prisoners[0].id,faction+'-captive');
      assert.deepEqual(E.auditWorkforceIntegrity(restored).issues,[],faction+' '+status+' after load');
      const checkpoint=E.serializeSaveState(restored);
      assert.equal(checkpoint.ok,true,faction+' '+status+' second checkpoint');
      const resumed=E.parseSaveState(checkpoint.serialized);
      assert.equal(resumed.ok,true,faction+' '+status+' second load');
      assert.deepEqual(resumed.state.missions,restored.missions);
      assert.deepEqual(resumed.state.people,restored.people);
      assert.deepEqual(resumed.state.ai,restored.ai);
    }
  }
});


test('a travelling rescue mission continues its journey after loading for each civilization',()=>{
  const targets={blue:'black',black:'girls',girls:'blue'};
  for(const faction of ['blue','black','girls']){
    const {owner,holder}=rescueWorld(faction,'travelling');
    const target=targets[faction];
    holder.faction=target;
    holder.prisoners[0].ownerFaction=faction;
    holder.prisoners[0].captorFaction=target;
    owner.missions[0].targetFaction=target;
    const state={...owner,ai:[holder],seed:20261226,month:12,year:2};
    const saved=E.serializeSaveState(state);
    assert.equal(saved.ok,true,faction+' save before travel');
    const loaded=E.parseSaveState(saved.serialized);
    assert.equal(loaded.ok,true,faction+' reload before travel');
    const restored=loaded.state;
    const mission=restored.missions[0];
    const context={factions:[restored,restored.ai[0]],monthIndex:13};
    const first=E.advanceAIRescueMission(restored,mission,context,()=>.1);
    assert.equal(first.status,'travelling',faction+' first resumed month');
    assert.equal(mission.remaining,1,faction+' remaining after first resumed month');
    const second=E.advanceAIRescueMission(restored,mission,{...context,monthIndex:14},()=>.1);
    assert.equal(second.status,'awaiting_patrol_decision',faction+' arrival after reload');
    assert.equal(mission.arrivedMonth,14,faction+' arrival month');
    assert.ok(restored.people.slice(0,2).every(p=>p.missionId===mission.id),faction+' scouts stay assigned');
    assert.deepEqual(E.auditWorkforceIntegrity(restored).issues,[],faction+' workforce after resumed travel');
  }
});


test('patrol choice, rescue resolution and housing-wait return all resume after save/load for each civilization',()=>{
  const targets={blue:'black',black:'girls',girls:'blue'};
  for(const faction of ['blue','black','girls']){
    const {owner,holder}=rescueWorld(faction,'awaiting_patrol_decision');
    const target=targets[faction];
    holder.faction=target;
    holder.prisoners[0].ownerFaction=faction;
    holder.prisoners[0].captorFaction=target;
    owner.missions[0].targetFaction=target;
    owner.missions[0].remaining=1;
    owner.missions[0].total=2;
    const state={...owner,ai:[holder],seed:20261226,month:12,year:2};
    const saved=E.serializeSaveState(state);
    assert.equal(saved.ok,true,faction+' save before patrol choice');
    const loaded=E.parseSaveState(saved.serialized);
    assert.equal(loaded.ok,true,faction+' reload before patrol choice');
    const restored=loaded.state;
    const mission=restored.missions[0];
    const selected=E.chooseRescuePatrolTactic(mission,'hide',13);
    assert.equal(selected.ok,true,faction+' patrol choice');
    assert.equal(mission.status,'awaiting_resolution');
    const resolved=E.resolveRescueMission(restored,restored.ai[0],mission,13,0);
    assert.equal(resolved.ok,true,faction+' rescue resolution');
    assert.equal(resolved.outcome,'success');
    assert.equal(mission.status,'returning');
    assert.equal(restored.ai[0].prisoners.length,1,'captive remains detained until return');

    const afterResolution=E.serializeSaveState(restored);
    assert.equal(afterResolution.ok,true,faction+' save after resolution');
    const resumed=E.parseSaveState(afterResolution.serialized);
    assert.equal(resumed.ok,true,faction+' reload before return');
    const returningState=resumed.state;
    const returningMission=returningState.missions[0];
    returningState.pop=returningState.houses*2;
    const context={factions:[returningState,returningState.ai[0]],monthIndex:14};
    const blocked=E.advanceAIRescueMission(returningState,returningMission,context,()=>.1);
    assert.equal(blocked.reason,'housing',faction+' return waits for housing');
    assert.equal(returningMission.status,'awaiting_housing');
    assert.deepEqual(returningMission.team,[],faction+' released team is removed from active mission');
    assert.ok(returningState.people.slice(0,2).every(p=>!p.missionId),faction+' scouts released while waiting');
    assert.equal(returningState.ai[0].prisoners.length,1,'captive remains detained while housing is full');

    const waitingSave=E.serializeSaveState(returningState);
    assert.equal(waitingSave.ok,true,faction+' save while waiting for housing: '+JSON.stringify(waitingSave));
    const waitingLoad=E.parseSaveState(waitingSave.serialized);
    assert.equal(waitingLoad.ok,true,faction+' reload while waiting for housing');
    const ready=waitingLoad.state;
    ready.pop--;
    const finished=E.advanceAIRescueMission(ready,ready.missions[0],{factions:[ready,ready.ai[0]],monthIndex:15},()=>.1);
    assert.equal(finished.status,'completed',faction+' completion after housing frees');
    assert.equal(ready.ai[0].prisoners.length,0,faction+' captive released from holder');
    assert.equal(ready.people.filter(p=>p.id===faction+'-captive').length,1,faction+' captive restored exactly once');
    assert.ok(ready.people.slice(0,2).every(p=>!p.missionId),faction+' scouts remain available');
    assert.deepEqual(E.auditWorkforceIntegrity(ready).issues,[],faction+' workforce after complete round trip');
  }
});


test('a rescued captive remains safely detained through several saved housing-wait months for all civilizations',()=>{
  const targets={blue:'black',black:'girls',girls:'blue'};
  for(const faction of ['blue','black','girls']){
    const {owner,holder}=rescueWorld(faction,'awaiting_housing');
    const target=targets[faction];
    holder.faction=target;
    holder.prisoners[0].ownerFaction=faction;
    holder.prisoners[0].captorFaction=target;
    owner.missions[0].targetFaction=target;
    owner.missions[0].team=[];
    owner.people.slice(0,2).forEach(p=>delete p.missionId);
    owner.missions[0].remaining=0;
    owner.pop=owner.houses*2;
    const state={...owner,ai:[holder],seed:20261226,month:12,year:2};
    for(let wait=0;wait<4;wait++){
      const monthIndex=12+wait;
      const result=E.advanceAIRescueMission(state,state.missions[0],{factions:[state,state.ai[0]],monthIndex},()=>.1);
      assert.equal(result.reason,'housing',faction+' wait '+wait+' remains blocked by full housing');
      assert.equal(state.missions[0].status,'awaiting_housing');
      assert.deepEqual(state.missions[0].team,[]);
      assert.equal(state.ai[0].prisoners.length,1,faction+' captive remains with holder during wait '+wait);
      assert.equal(state.people.filter(p=>p.id===faction+'-captive').length,0,faction+' no duplicate resident during wait '+wait);
      assert.deepEqual(E.auditWorkforceIntegrity(state).issues,[],faction+' workforce remains valid during wait '+wait);
      const saved=E.serializeSaveState(state);
      assert.equal(saved.ok,true,faction+' multi-month wait save '+wait+': '+JSON.stringify(saved));
      const loaded=E.parseSaveState(saved.serialized);
      assert.equal(loaded.ok,true,faction+' multi-month wait load '+wait);
      const resumed=loaded.state;
      state.people=resumed.people;
      state.missions=resumed.missions;
      state.ai=resumed.ai;
      state.pop=resumed.pop;
      state.houses=resumed.houses;
    }
    state.pop--;
    const released=E.advanceAIRescueMission(state,state.missions[0],{factions:[state,state.ai[0]],monthIndex:16},()=>.1);
    assert.equal(released.status,'completed',faction+' completes after housing is restored');
    assert.equal(state.ai[0].prisoners.length,0,faction+' captive removed from holder exactly once');
    assert.equal(state.people.filter(p=>p.id===faction+'-captive').length,1,faction+' exactly one resident restored');
    assert.equal(E.completeRescueReturn(state,state.ai[0],state.missions[0],17).reason,'rescue_not_returning',faction+' completed rescue cannot release twice');
    assert.equal(state.people.filter(p=>p.id===faction+'-captive').length,1,faction+' second completion cannot duplicate resident');
    assert.deepEqual(E.auditWorkforceIntegrity(state).issues,[],faction+' workforce valid after prolonged wait');
  }
});
