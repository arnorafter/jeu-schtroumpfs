const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function mission(){
  return {id:'rescue-4-1',kind:'prisoner_rescue',status:'awaiting_patrol_decision',
    remaining:0,total:3,team:[0,1],prisonerId:'captif-1',targetFaction:'black'};
}

test('rescue patrol can record the camouflage choice without inventing a success probability',()=>{
  const m=mission();
  const result=E.chooseRescuePatrolTactic(m,'hide',8);
  assert.equal(result.ok,true);
  assert.equal(m.rescueTactic,'hide');
  assert.equal(m.rescueTacticLabel,'Se cacher');
  assert.equal(m.tacticChosenMonth,8);
  assert.equal(m.status,'awaiting_resolution');
  assert.equal(m.retreating,false);
});

test('rescue patrol can record the opening choice without inventing a success probability',()=>{
  const m=mission();
  const result=E.chooseRescuePatrolTactic(m,'opening',9);
  assert.equal(result.ok,true);
  assert.equal(m.rescueTactic,'opening');
  assert.equal(m.rescueTacticLabel,'Profiter d’une ouverture');
  assert.equal(m.status,'awaiting_resolution');
});

test('rescue patrol retreat is recorded as a one-month return and does not release the captive',()=>{
  const m=mission();
  const result=E.chooseRescuePatrolTactic(m,'retreat',10);
  assert.equal(result.ok,true);
  assert.equal(m.status,'retreating');
  assert.equal(m.remaining,3);
  assert.equal(m.retreating,true);
  assert.equal(m.prisonerId,'captif-1');
});

test('invalid or duplicate rescue patrol decisions do not alter the mission',()=>{
  const m=mission();
  const before=JSON.stringify(m);
  assert.deepEqual(E.chooseRescuePatrolTactic(m,'fight',11),{ok:false,reason:'invalid_choice'});
  assert.equal(JSON.stringify(m),before);
  E.chooseRescuePatrolTactic(m,'hide',11);
  const chosen=JSON.stringify(m);
  assert.deepEqual(E.chooseRescuePatrolTactic(m,'opening',12),{ok:false,reason:'no_patrol_decision'});
  assert.equal(JSON.stringify(m),chosen);
});


test('a chosen rescue patrol tactic survives saving and reloading the campaign',()=>{
  const m=mission();
  E.chooseRescuePatrolTactic(m,'hide',11);
  const state={
    faction:'blue',name:'Village bleu',pop:4,houses:3,food:9,wood:10,fibres:10,stone:10,
    people:[
      {id:'s1',name:'Éclaireur 1',job:'scout',health:100,fatigue:15,skill:4,missionId:m.id},
      {id:'s2',name:'Éclaireur 2',job:'scout',health:100,fatigue:20,skill:3,missionId:m.id},
      {id:'p3',name:'Habitant 3',job:'gardener',health:100,fatigue:0,skill:2},
      {id:'p4',name:'Habitant 4',job:'gatherer',health:100,fatigue:0,skill:2}
    ],
    missions:[m],prisoners:[],ai:[],seed:1234,year:1,month:0,
    sharedWorld:E.createSharedWorld(1234,'blue'),eventQueue:[],pendingEvent:null,log:[]
  };
  const saved=E.serializeSaveState(state);
  assert.equal(saved.ok,true,JSON.stringify(saved));
  const loaded=E.parseSaveState(saved.serialized);
  assert.equal(loaded.ok,true,JSON.stringify(loaded));
  const restored=loaded.state.missions.find(x=>x.id===m.id);
  assert.equal(restored.status,'awaiting_resolution');
  assert.equal(restored.rescueTactic,'hide');
  assert.equal(restored.rescueTacticLabel,'Se cacher');
  assert.equal(restored.tacticChosenMonth,11);
});

function rescueAssessmentFixture(){
  const mission={id:'rescue-assessment-1',kind:'prisoner_rescue',status:'awaiting_resolution',rescueTactic:'hide',approach:'cautious',prisonerId:'captive-1',targetFaction:'black',team:[0,1],animalId:'stork-1'};
  const owner={faction:'blue',people:[
    {id:'scout-1',name:'Éclaireur 1',missionId:mission.id,skill:4,fatigue:20,health:90,skills:{exploration:5,observation:4,protection:3},traits:['prudent']},
    {id:'scout-2',name:'Éclaireur 2',missionId:mission.id,skill:3,fatigue:40,health:80}
  ],animals:[{id:'stork-1',species:'stork',missionId:mission.id}]};
  const holder={faction:'black',security:65,prisoners:[{id:'captive-1',ownerFaction:'blue',name:'Captif'}]};
  return {owner,holder,mission};
}

test('rescue assessment safely accepts null preparation',()=>{
  const {owner,holder,mission}=rescueAssessmentFixture();
  const result=E.buildRescueAssessment(owner,holder,mission,null);
  assert.equal(result.ok,true);
  assert.deepEqual(result.assessment.preparation,{equipment:null,routePrepared:false,diversionPrepared:false,hideoutPrepared:false});
  assert.equal(result.assessment.animal.id,'stork-1');
  assert.deepEqual(result.assessment.missingFactors,[]);
});

test('rescue assessment rejects an animal not reserved by this mission',()=>{
  const {owner,holder,mission}=rescueAssessmentFixture();
  owner.animals[0].missionId='another-mission';
  const result=E.buildRescueAssessment(owner,holder,mission,{});
  assert.equal(result.ok,true);
  assert.equal(result.assessment.animal,null);
  assert.deepEqual(result.assessment.missingFactors,['assigned_animal']);
});

test('rescue assessment reports a missing assigned animal without blocking other factors',()=>{
  const {owner,holder,mission}=rescueAssessmentFixture();
  owner.animals=[];
  const result=E.buildRescueAssessment(owner,holder,mission,{routePrepared:true,diversionPrepared:true});
  assert.equal(result.ok,true);
  assert.equal(result.assessment.targetSecurity,65);
  assert.equal(result.assessment.preparation.routePrepared,true);
  assert.equal(result.assessment.preparation.diversionPrepared,true);
  assert.deepEqual(result.assessment.missingFactors,['assigned_animal']);
});

test('rescue assessment reports unknown target security as a missing factor',()=>{
  const {owner,holder,mission}=rescueAssessmentFixture();
  holder.security=null;
  mission.animalId=null;
  const result=E.buildRescueAssessment(owner,holder,mission,{});
  assert.equal(result.ok,true);
  assert.equal(result.assessment.targetSecurity,null);
  assert.deepEqual(result.assessment.missingFactors,['target_security']);
});
