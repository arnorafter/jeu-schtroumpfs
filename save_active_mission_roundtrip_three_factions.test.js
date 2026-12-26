const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function activeExpedition(faction){
 return {
  faction,aiIndex:0,pop:4,houses:2,food:100,wood:20,fibres:20,med:10,tools:0,
  morale:70,security:50,buildings:{infirmary:1},
  people:[
   {id:faction+'-P1',name:'Éclaireur',job:'gardener',missionId:faction+'-M1',fatigue:40,health:90,injuryMonths:0,healthStatus:'healthy',skill:1},
   {id:faction+'-P2',name:'Soigneur',job:'healer',fatigue:80,health:100,skill:1},
   {id:faction+'-P3',name:'Repos 1',job:'rest',fatigue:0,health:100,skill:1},
   {id:faction+'-P4',name:'Repos 2',job:'rest',fatigue:0,health:100,skill:1}
  ],
  animals:[{id:faction+'-A1',species:'squirrel',health:90,trust:60,fatigue:15,available:false,missionId:faction+'-M1'}],
  missions:[{id:faction+'-M1',team:[0],animalId:faction+'-A1',remaining:0,nodeId:'clearing',retreating:true,route:{nodes:[]},resource:'wood'}],
  knownNodes:['village','clearing'],
  localNodes:{clearing:{id:'clearing',stock:0,discovered:true}}
 };
}

test('active expedition save/load/return and post-return care stay coherent for all three factions',()=>{
 for(const faction of ['blue','black','girls']){
  const original=activeExpedition(faction);
  assert.deepEqual(E.auditWorkforceIntegrity(original).issues,[],faction+' before save');
  const encoded=E.serializeSaveState(original);
  assert.equal(encoded.ok,true,faction+' save');
  const decoded=E.parseSaveState(encoded.serialized);
  assert.equal(decoded.ok,true,faction+' load');
  const actor=decoded.state;
  assert.equal(actor.faction,faction);
  assert.equal(actor.people[0].missionId,faction+'-M1');
  assert.equal(actor.animals[0].missionId,faction+'-M1');
  assert.equal(actor.animals[0].available,false);
  assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[],faction+' restored reservations');

  const awayMonth=E.monthly(actor,0,faction,{});
  assert.ok(awayMonth);
  const returned=E.advanceAIMissions(actor,{seed:3100,monthIndex:0},()=>0.5);
  assert.equal(returned.completed.length,1,faction+' returns once');
  assert.equal(actor.people[0].missionId,undefined);
  assert.equal(actor.animals[0].missionId,null);
  assert.equal(actor.animals[0].available,true);
  assert.equal(actor.missions.length,0);
  assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[],faction+' after return');

  const care=E.careAnimals(actor);
  assert.equal(care.fed,1,faction+' companion receives care');
  const recovery=E.monthly(actor,1,faction,{});
  assert.equal(recovery.injuriesTreated,1,faction+' infirmary resumes care');
  const economy=E.monthly(actor,2,faction,{});
  assert.equal(economy.activeJobCounts.gardener,1,faction+' returned resident resumes work');
  assert.ok(economy.foodProd>0,faction+' production resumes');
  assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[],faction+' final integrity');
 }
});
