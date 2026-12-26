const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function fixture(){
  const mission={id:'rescue-1',kind:'prisoner_rescue',status:'awaiting_resolution',
    approach:'cautious',rescueTactic:'hide',prisonerId:'captif-1',team:[0,1],animalId:'bird-1'};
  const owner={faction:'blue',people:[
    {id:'s1',name:'Éclaireur 1',job:'scout',missionId:mission.id,skill:4,
      skills:{exploration:5,observation:4,protection:3},fatigue:20,health:90,traits:['curieux']},
    {id:'s2',name:'Éclaireur 2',job:'scout',missionId:mission.id,skill:3,
      skills:{exploration:3,observation:5,protection:4},fatigue:40,health:80,traits:['prudent']}
  ],animals:[{id:'bird-1',species:'stork',missionId:mission.id}]};
  const holder={faction:'black',security:65,prisoners:[
    {id:'captif-1',ownerFaction:'blue',name:'Habitant capturé'}
  ]};
  return {owner,holder,mission};
}

test('rescue assessment exposes auditable team, fatigue, health, tactic, security and preparation without inventing a chance',()=>{
  const {owner,holder,mission}=fixture();
  const result=E.buildRescueAssessment(owner,holder,mission,{equipment:'rope',routePrepared:true,diversionPrepared:true});
  assert.equal(result.ok,true);
  assert.equal(result.assessment.teamSize,2);
  assert.equal(result.assessment.averageSkill,3.5);
  assert.equal(result.assessment.averageExplorationSkill,4);
  assert.equal(result.assessment.averageFatigue,30);
  assert.equal(result.assessment.averageHealth,85);
  assert.equal(result.assessment.targetSecurity,65);
  assert.equal(result.assessment.tactic,'hide');
  assert.equal(result.assessment.animal.species,'stork');
  assert.deepEqual(result.assessment.preparation,{equipment:'rope',routePrepared:true,diversionPrepared:true,hideoutPrepared:false});
  assert.equal(Object.hasOwn(result.assessment,'successChance'),false);
  assert.equal(mission.status,'awaiting_resolution');
});

test('rescue assessment refuses a mission before a valid patrol tactic has been chosen',()=>{
  const {owner,holder,mission}=fixture();
  mission.status='awaiting_patrol_decision';
  assert.deepEqual(E.buildRescueAssessment(owner,holder,mission),{ok:false,reason:'rescue_not_ready'});
});

test('rescue assessment refuses a prisoner who is no longer held by the target faction',()=>{
  const {owner,holder,mission}=fixture();
  holder.prisoners=[];
  assert.deepEqual(E.buildRescueAssessment(owner,holder,mission),{ok:false,reason:'prisoner_not_found'});
});

test('rescue assessment refuses broken or duplicate scout reservations without mutating state',()=>{
  const {owner,holder,mission}=fixture();
  owner.people[1].missionId='another-mission';
  const before=JSON.stringify({owner,holder,mission});
  assert.deepEqual(E.buildRescueAssessment(owner,holder,mission),{ok:false,reason:'team_reservation_invalid'});
  assert.equal(JSON.stringify({owner,holder,mission}),before);
});
