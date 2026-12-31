const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const E=require('./engine.js');

test('malformed animal registries are treated as empty by mission helper operations',()=>{
 for(const animals of [{legacy:'broken'},'broken-registry',42]){
  const actor={animals};
  assert.doesNotThrow(()=>E.chooseAIAnimal(actor));
  assert.equal(E.chooseAIAnimal(actor),null);
  assert.equal(E.assignAnimalToMission(actor,'A1','M1').reason,'unavailable');
  assert.equal(E.releaseAnimalFromMission(actor,'A1'),null);
  assert.equal(actor.animals,animals,'helpers must not silently rewrite the persisted registry');
 }
});

test('AI expedition with a malformed animal registry is cancelled without crashing or granting rewards',()=>{
 for(const animals of [{legacy:'broken'},'broken-registry',42]){
  const actor={
   faction:'blue',aiIndex:0,pop:1,food:0,wood:0,fibres:0,
   people:[{id:'P1',missionId:'M1',fatigue:20,skill:1,health:100}],
   animals,
   missions:[{id:'M1',team:[0],animalId:'A1',remaining:0,nodeId:'clearing',retreating:true,route:{nodes:[]},resource:'wood'}],
   knownNodes:['village','clearing'],
   localNodes:{clearing:{id:'clearing',stock:20,discovered:true}}
  };
  const result=E.advanceAIMissions(actor,{seed:1,monthIndex:0},()=>0.5);
  assert.equal(result.completed.length,1);
  assert.equal(result.completed[0].cancelled,true);
  assert.equal(result.completed[0].reason,'invalid_mission_animal');
  assert.equal(actor.wood,0,'invalid companion must not produce expedition rewards');
  assert.equal(actor.people[0].missionId,undefined,'the resident reservation must be released');
  assert.equal(actor.missions.length,0);
  assert.equal(actor.animals,animals,'mission cleanup must preserve the malformed source value for recovery');
 }
});

test('player expedition return validates companions without calling filter on a malformed registry',()=>{
 const html=fs.readFileSync('index.html','utf8');
 const start=html.indexOf('function advanceMissions(){');
 const end=html.indexOf('\\nfunction ',start+1);
 assert.ok(start>=0&&end>start,'player mission advancement handler must exist');
 const handler=html.slice(start,end);
 assert.match(handler,/Array\.isArray\(state\.animals\)\?state\.animals:\[\]/);
});
