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
