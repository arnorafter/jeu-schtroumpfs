const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function makeFaction(faction,overrides={}){
  const people=[
    {id:`${faction}-scout-1`,name:'Éclaireur 1',job:'scout',role:'ordinary',skill:4,health:100,fatigue:10,skills:{exploration:4,observation:4},traits:[]},
    {id:`${faction}-scout-2`,name:'Éclaireur 2',job:'scout',role:'ordinary',skill:3,health:100,fatigue:15,skills:{exploration:3,observation:3},traits:[]},
    {id:`${faction}-resident-3`,name:'Habitant 3',job:'gardener',role:'ordinary',skill:2,health:100,fatigue:0},
    {id:`${faction}-resident-4`,name:'Habitant 4',job:'gatherer',role:'ordinary',skill:2,health:100,fatigue:0}
  ];
  return {faction,name:`Village ${faction}`,pop:4,houses:3,food:20,wood:20,fibres:10,stone:10,med:2,people,missions:[],prisoners:[],animals:[],diplomacyHistory:[],...overrides};
}
function pair(ownerOverrides={}){
  const owner=makeFaction('blue',ownerOverrides);
  const holder=makeFaction('black',{prisoners:[{
    id:'blue-captive',name:'Habitant capturé',ownerFaction:'blue',captorFaction:'black',capturedMonth:1,
    resident:{id:'blue-captive',name:'Habitant capturé',health:78,fatigue:32,skill:3,job:'gatherer'}
  }]});
  return {owner,holder,context:{factions:[owner,holder],monthIndex:2,seed:17}};
}
function snapshot(owner){return JSON.stringify({food:owner.food,pop:owner.pop,people:owner.people.map(p=>({id:p.id,missionId:p.missionId,job:p.job,health:p.health,fatigue:p.fatigue})),missions:owner.missions});}

test('AI rescue does not spend the last two food units during a shortage',()=>{
  const {owner,holder,context}=pair({food:2});
  const before=snapshot(owner);
  const result=E.planAIRescueMission(owner,context,()=>.9);
  assert.deepEqual(result,{launched:false,reason:'provisions'});
  assert.equal(snapshot(owner),before);
  assert.equal(holder.prisoners.length,1);
});

test('AI rescue respects saturated housing before reserving scouts or provisions',()=>{
  const {owner,holder,context}=pair({pop:6,food:20});
  const before=snapshot(owner);
  const result=E.planAIRescueMission(owner,context,()=>.9);
  assert.deepEqual(result,{launched:false,reason:'housing'});
  assert.equal(snapshot(owner),before);
  assert.equal(holder.prisoners.length,1);
});

test('AI rescue does not dispatch injured or exhausted scouts',()=>{
  const {owner,holder,context}=pair();
  owner.people.filter(p=>p.job==='scout').forEach((p,i)=>{p.health=i===0?20:35;p.fatigue=100;});
  assert.equal(E.availableExpeditionScouts(owner).length,0);
  const before=snapshot(owner);
  const result=E.planAIRescueMission(owner,context,()=>.9);
  assert.deepEqual(result,{launched:false,reason:'no_scouts'});
  assert.equal(snapshot(owner),before);
  assert.equal(holder.prisoners.length,1);
});

test('rescue already underway returns its team safely through food shortage, injuries and full housing',()=>{
  const {owner,holder,context}=pair();
  const launched=E.planAIRescueMission(owner,context,()=>.9);
  assert.equal(launched.launched,true);
  const mission=launched.mission;
  const random=()=>0;
  for(let month=3;month<=5;month++){
    context.monthIndex=month;
    E.advanceAIRescueMission(owner,mission,context,random);
  }
  assert.equal(mission.status,'awaiting_patrol_decision');
  context.monthIndex=6;
  E.advanceAIRescueMission(owner,mission,context,random);
  assert.equal(mission.status,'returning');
  owner.food=0;
  owner.pop=owner.houses*2;
  mission.team.forEach(i=>{owner.people[i].health=25;owner.people[i].fatigue=100;});
  context.monthIndex=7;
  const waiting=E.advanceAIRescueMission(owner,mission,context,random);
  assert.equal(waiting.reason,'housing');
  assert.equal(mission.status,'awaiting_housing');
  assert.ok(mission.team.every(i=>!owner.people[i].missionId));
  assert.equal(holder.prisoners.length,1);
  owner.pop--;
  context.monthIndex=8;
  const returned=E.advanceAIRescueMission(owner,mission,context,random);
  assert.equal(returned.status,'completed');
  assert.equal(owner.people.filter(p=>p.id==='blue-captive').length,1);
  assert.equal(holder.prisoners.length,0);
  assert.equal(owner.food,0);
  assert.ok(owner.people.every(p=>!p.missionId));
});

test('24 deterministic stress seeds never mutate a village when rescue prerequisites fail',()=>{
  for(let seed=1;seed<=24;seed++){
    const {owner,holder,context}=pair({food:seed%3===0?2:20,pop:seed%3===1?6:4});
    if(seed%3===2)owner.people.filter(p=>p.job==='scout').forEach(p=>{p.health=20;p.fatigue=100;});
    context.seed=seed;
    const before=snapshot(owner);
    const result=E.planAIRescueMission(owner,context,()=>.9);
    assert.equal(result.launched,false,`seed ${seed}: aucun départ ne doit contourner les prérequis`);
    assert.equal(snapshot(owner),before,`seed ${seed}: village modifié malgré le refus`);
    assert.equal(holder.prisoners.length,1,`seed ${seed}: détention modifiée malgré le refus`);
  }
});
