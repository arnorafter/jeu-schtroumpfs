const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function actor(){
 return {food:30,animals:[{id:'A1',species:'squirrel',health:100,trust:60,fatigue:0,available:true,missionId:null}],missions:[{id:'M1',team:[],animalId:null},{id:'M2',team:[],animalId:null}]};
}

test('animal assignment links both sides of the mission reservation',()=>{
 const a=actor();const result=E.assignAnimalToMission(a,'A1','M1');
 assert.equal(result.ok,true);assert.equal(a.animals[0].missionId,'M1');assert.equal(a.animals[0].available,false);assert.equal(a.missions[0].animalId,'A1');
 assert.deepEqual(E.auditWorkforceIntegrity(a).issues,[]);
});

test('animal cannot be reserved by two missions',()=>{
 const a=actor();assert.equal(E.assignAnimalToMission(a,'A1','M1').ok,true);
 const second=E.assignAnimalToMission(a,'A1','M2');
 assert.equal(second.ok,false);assert.equal(second.reason,'unavailable');
 assert.equal(a.missions[1].animalId,null);
});

test('mission cannot replace an already reserved different animal',()=>{
 const a=actor();a.animals.push({id:'A2',health:100,trust:60,fatigue:0,available:true,missionId:null});
 a.missions[0].animalId='A2';
 const result=E.assignAnimalToMission(a,'A1','M1');
 assert.equal(result.ok,false);assert.equal(result.reason,'mission_has_animal');
 assert.equal(a.animals[0].missionId,null);
});

test('assignment rejects missing mission when mission registry exists',()=>{
 const a=actor();const result=E.assignAnimalToMission(a,'A1','MISSING');
 assert.equal(result.ok,false);assert.equal(result.reason,'mission_not_found');assert.equal(a.animals[0].missionId,null);
});

test('release clears both sides and leaves a valid save state',()=>{
 const a=actor();E.assignAnimalToMission(a,'A1','M1');
 const released=E.releaseAnimalFromMission(a,'A1');
 assert.equal(released.missionId,null);assert.equal(a.missions[0].animalId,null);
 assert.deepEqual(E.auditWorkforceIntegrity(a).issues,[]);
});


test('duplicate resident index receives only one expedition decision effect',()=>{
 const a={people:[{id:'P1',missionId:'M1',fatigue:20,health:100}],med:0};
 const mission={id:'M1',team:[0,0],remaining:2,pendingDecision:{incident:'detour'}};
 const result=E.resolveExpeditionDecision(mission,a,'press_on');
 assert.equal(result.ok,true);
 assert.equal(result.teamSize,1);
 assert.equal(a.people[0].fatigue,27);
 assert.equal(mission.remaining,1);
});

test('duplicate resident index receives only one expedition return bonus',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:1,food:0,wood:0,fibres:0,
  people:[{id:'P1',missionId:'M1',fatigue:20,skill:1,health:100}],
  animals:[],
  missions:[{id:'M1',team:[0,0],remaining:0,nodeId:'clearing',retreating:true,route:{nodes:[]},resource:'wood'}],
  knownNodes:['village','clearing'],
  localNodes:{clearing:{id:'clearing',stock:0,discovered:true}}
 };
 const result=E.advanceAIMissions(actor,{seed:1,monthIndex:0},()=>0.5);
 assert.equal(actor.people[0].missionId,undefined);
 assert.equal(actor.people[0].fatigue,17);
 assert.equal(actor.people[0].skill,1.05);
 assert.equal(actor.expeditionsReturned,1);
 assert.equal(result.completed.length,1);
});

test('active expedition and animal companion survive save/load and release exactly once on return',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:1,food:0,wood:0,fibres:0,
  people:[{id:'P1',missionId:'M1',fatigue:20,skill:1,health:100}],
  animals:[{id:'A1',species:'squirrel',health:100,trust:60,fatigue:15,available:false,missionId:'M1'}],
  missions:[{id:'M1',team:[0],animalId:'A1',remaining:0,nodeId:'clearing',retreating:true,route:{nodes:[]},resource:'wood'}],
  knownNodes:['village','clearing'],
  localNodes:{clearing:{id:'clearing',stock:0,discovered:true}}
 };
 const saved=E.serializeSaveState(actor);
 assert.equal(saved.ok,true);
 const loaded=E.parseSaveState(saved.serialized);
 assert.equal(loaded.ok,true);
 assert.deepEqual(E.auditWorkforceIntegrity(loaded.state).issues,[]);
 const result=E.advanceAIMissions(loaded.state,{seed:1,monthIndex:0},()=>0.5);
 assert.equal(result.completed.length,1);
 assert.equal(loaded.state.people[0].missionId,undefined);
 assert.equal(loaded.state.animals[0].missionId,null);
 assert.equal(loaded.state.animals[0].available,true);
 assert.equal(loaded.state.animals[0].fatigue,27);
 assert.equal(loaded.state.missions.length,0);
 assert.deepEqual(E.auditWorkforceIntegrity(loaded.state).issues,[]);
});
