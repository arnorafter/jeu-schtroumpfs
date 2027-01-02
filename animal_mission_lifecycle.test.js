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


test('mission-scoped release requires the active mission to still reference the companion',()=>{
 const actor={animals:[{id:'A1',available:false,health:100,trust:60,fatigue:10,missionId:'M1'}],missions:[{id:'M1',animalId:null}]};
 const before=JSON.stringify(actor);
 assert.equal(E.releaseAnimalFromMission(actor,'A1','M1'),null);
 assert.equal(JSON.stringify(actor),before,'orphaned reservation must not be released or fatigued');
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

test('mission return restores medical eligibility, animal care and resident production over two months',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:4,houses:2,food:100,wood:20,fibres:20,med:10,tools:0,
  morale:70,security:50,buildings:{infirmary:1},
  people:[
   {id:'P1',name:'Éclaireur',job:'gardener',missionId:'M1',fatigue:80,health:70,injuryMonths:3,healthStatus:'injured',skill:1},
   {id:'P2',name:'Soigneur',job:'healer',fatigue:80,health:100,skill:1},
   {id:'P3',name:'Repos 1',job:'rest',fatigue:0,health:100,skill:1},
   {id:'P4',name:'Repos 2',job:'rest',fatigue:0,health:100,skill:1}
  ],
  animals:[{id:'A1',species:'squirrel',health:90,trust:60,fatigue:20,available:false,missionId:'M1'}],
  missions:[{id:'M1',team:[0],animalId:'A1',remaining:0,nodeId:'clearing',retreating:true,route:{nodes:[]},resource:'wood'}],
  knownNodes:['village','clearing'],
  localNodes:{clearing:{id:'clearing',stock:0,discovered:true}}
 };
 assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
 const awayMonth=E.monthly(actor,0,'blue',{});
 assert.equal(awayMonth.peopleTreated,0);
 assert.equal(actor.people[0].missionId,'M1');
 assert.equal(actor.people[0].injuryMonths,2);
 assert.equal(actor.people[0].fatigue,84);
 const returned=E.advanceAIMissions(actor,{seed:1,monthIndex:0},()=>0.5);
 assert.equal(returned.completed.length,1);
 assert.equal(actor.people[0].missionId,undefined);
 assert.equal(actor.people[0].fatigue,81);
 assert.equal(actor.animals[0].missionId,null);
 const care=E.careAnimals(actor);
 assert.equal(care.fed,1);
 assert.equal(actor.animals[0].fatigue,22);
 assert.equal(actor.animals[0].trust,62);
 const recovery=E.monthly(actor,1,'blue',{});
 assert.equal(recovery.injuriesTreated,1);
 assert.equal(actor.people[0].injuryMonths,0);
 assert.ok(Math.abs(actor.people[0].health-(70+1.5*recovery.services.infirmary))<1e-9);
 const production=E.monthly(actor,2,'blue',{});
 assert.equal(production.activeJobCounts.gardener,1);
 assert.ok(production.foodProd>0);
 assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
});

test('mid-mission save preserves injury and exhausted companion until post-return care',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:4,houses:2,food:100,wood:20,fibres:20,med:10,tools:0,
  morale:70,security:50,buildings:{infirmary:1},
  people:[
   {id:'P1',name:'Éclaireur',job:'gardener',missionId:'M1',fatigue:80,health:70,injuryMonths:3,healthStatus:'injured',skill:1},
   {id:'P2',name:'Soigneur',job:'healer',fatigue:80,health:100,skill:1},
   {id:'P3',name:'Repos 1',job:'rest',fatigue:0,health:100,skill:1},
   {id:'P4',name:'Repos 2',job:'rest',fatigue:0,health:100,skill:1}
  ],
  animals:[{id:'A1',species:'squirrel',health:90,trust:60,fatigue:80,available:false,missionId:'M1'}],
  missions:[{id:'M1',team:[0],animalId:'A1',remaining:0,nodeId:'clearing',retreating:true,route:{nodes:[]},resource:'wood'}],
  knownNodes:['village','clearing'],
  localNodes:{clearing:{id:'clearing',stock:0,discovered:true}}
 };
 E.monthly(actor,0,'blue',{});
 const foodBeforeCare=actor.food;
 const awayCare=E.careAnimals(actor);
 assert.equal(awayCare.fed,0);
 assert.equal(actor.animals[0].fatigue,80);
 assert.equal(actor.food,foodBeforeCare);
 const saved=E.serializeSaveState(actor);
 assert.equal(saved.ok,true);
 const loaded=E.parseSaveState(saved.serialized);
 assert.equal(loaded.ok,true);
 const restored=loaded.state;
 assert.equal(restored.people[0].injuryMonths,2);
 assert.equal(restored.people[0].fatigue,84);
 assert.equal(restored.animals[0].fatigue,80);
 assert.equal(restored.animals[0].missionId,'M1');
 assert.equal(restored.animals[0].available,false);
 assert.deepEqual(E.auditWorkforceIntegrity(restored).issues,[]);
 E.advanceAIMissions(restored,{seed:1,monthIndex:0},()=>0.5);
 assert.equal(restored.people[0].missionId,undefined);
 assert.equal(restored.animals[0].missionId,null);
 assert.equal(restored.animals[0].fatigue,92);
 assert.equal(restored.animals[0].available,false);
 const returnCare=E.careAnimals(restored);
 assert.equal(returnCare.fed,1);
 assert.equal(restored.animals[0].fatigue,82);
 assert.equal(restored.animals[0].available,true);
 const recovery=E.monthly(restored,1,'blue',{});
 assert.equal(recovery.injuriesTreated,1);
 assert.equal(restored.people[0].injuryMonths,0);
 const production=E.monthly(restored,2,'blue',{});
 assert.equal(production.activeJobCounts.gardener,1);
 assert.ok(production.foodProd>0);
 assert.deepEqual(E.auditWorkforceIntegrity(restored).issues,[]);
});


test('legacy mission return restores animal availability after return fatigue',()=>{
 const actor={
  animals:[{id:'A-legacy',species:'squirrel',health:80,trust:60,fatigue:20,available:false,missionId:'M-legacy'}],
  missions:[{id:'M-legacy',team:[],animalId:null}]
 };
 const released=E.releaseMissionAnimal(actor,'M-legacy');
 assert.ok(released);
 assert.equal(released.missionId,null);
 assert.equal(released.fatigue,32);
 assert.equal(released.available,true);
 assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
});

test('animal mission reservation accepts string form of a numeric saved identity',()=>{
 const a={animals:[{id:0,health:100,trust:60,fatigue:0,available:true,missionId:null}],missions:[{id:'M0',team:[],animalId:null}]};
 const assigned=E.assignAnimalToMission(a,'0','M0');
 assert.equal(assigned.ok,true,JSON.stringify(assigned));
 assert.equal(a.missions[0].animalId,0);
 assert.equal(a.animals[0].missionId,'M0');
 const released=E.releaseAnimalFromMission(a,'0');
 assert.equal(released.missionId,null);
 assert.equal(a.missions[0].animalId,null);
});

test('legacy animalId identity is preserved when a mission is assigned and released',()=>{
 const a={animals:[{animalId:'legacy-A',health:100,trust:60,fatigue:0,available:true,missionId:null}],missions:[{id:'M-legacy',team:[],animalId:null}]};
 const assigned=E.assignAnimalToMission(a,'legacy-A','M-legacy');
 assert.equal(assigned.ok,true,JSON.stringify(assigned));
 assert.equal(a.missions[0].animalId,'legacy-A');
 assert.equal(E.releaseAnimalFromMission(a,'legacy-A').missionId,null);
 assert.equal(a.missions[0].animalId,null);
});


test('AI expedition return releases an animal companion whose identity is numeric zero',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:1,food:0,wood:0,fibres:0,
  people:[{id:'P-zero',missionId:'M-zero',fatigue:20,skill:1,health:100}],
  animals:[{id:0,species:'squirrel',health:100,trust:60,fatigue:15,available:false,missionId:'M-zero'}],
  missions:[{id:'M-zero',team:[0],animalId:0,remaining:0,nodeId:'clearing',retreating:true,route:{nodes:[]},resource:'wood'}],
  knownNodes:['village','clearing'],
  localNodes:{clearing:{id:'clearing',stock:0,discovered:true}}
 };
 const result=E.advanceAIMissions(actor,{seed:1,monthIndex:0},()=>0.5);
 assert.equal(result.completed.length,1);
 assert.equal(actor.animals[0].missionId,null);
 assert.equal(actor.animals[0].available,true);
 assert.equal(actor.animals[0].fatigue,27);
 assert.equal(actor.missions.length,0);
 assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
});


test('expedition return completes the full release and reassignment cycle without stale reservations',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:10,food:0,wood:0,fibres:0,med:0,tools:0,
  people:[
   {id:'P-cycle',name:'Éclaireur cycle',job:'rest',missionId:'M-cycle',fatigue:40,health:100,skill:2},
   {id:'P2',name:'Habitant deux',job:'rest',fatigue:0,health:100,skill:1},
   {id:'P3',name:'Habitant trois',job:'rest',fatigue:0,health:100,skill:1},
   {id:'P4',name:'Habitant quatre',job:'rest',fatigue:0,health:100,skill:1},
   {id:'P5',name:'Habitant cinq',job:'rest',fatigue:0,health:100,skill:1}
  ],
  animals:[],
  missions:[{id:'M-cycle',team:[0],remaining:0,nodeId:'clearing',retreating:true,route:{nodes:[]},resource:'wood'}],
  knownNodes:['village','clearing'],
  localNodes:{clearing:{id:'clearing',stock:0,discovered:true}}
 };
 assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
 const returned=E.advanceAIMissions(actor,{seed:1,monthIndex:0},()=>0.5);
 assert.equal(returned.completed.length,1);
 assert.equal(actor.people[0].missionId,undefined);
 assert.equal(actor.missions.length,0);
 assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
 const reassigned=E.assignPerson(actor,'P-cycle','gardener');
 assert.equal(reassigned.ok,true,JSON.stringify(reassigned));
 assert.equal(actor.people[0].job,'gardener');
 assert.equal(actor.people[0].assignmentMonth,null);
 const month=E.monthly(actor,1,'blue',{});
 assert.ok(month.activeJobCounts.gardener>=1);
 assert.ok(month.activeJobCounts.gardener<=Math.floor(actor.pop*.6));
 assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
});


test('numeric-zero animal companion reservation survives save/load and releases once on expedition return',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:1,food:0,wood:0,fibres:0,
  people:[{id:'P-zero-save',missionId:'M-zero-save',fatigue:20,skill:1,health:100}],
  animals:[{id:0,species:'squirrel',health:100,trust:60,fatigue:15,available:false,missionId:'M-zero-save'}],
  missions:[{id:'M-zero-save',team:[0],animalId:0,remaining:0,nodeId:'clearing',retreating:true,route:{nodes:[]},resource:'wood'}],
  knownNodes:['village','clearing'],
  localNodes:{clearing:{id:'clearing',stock:0,discovered:true}}
 };
 const saved=E.serializeSaveState(actor);
 assert.equal(saved.ok,true);
 const loaded=E.parseSaveState(saved.serialized);
 assert.equal(loaded.ok,true);
 const restored=loaded.state;
 assert.equal(restored.animals[0].id,0);
 assert.equal(restored.missions[0].animalId,0);
 assert.equal(restored.animals[0].missionId,'M-zero-save');
 assert.equal(restored.animals[0].available,false);
 assert.deepEqual(E.auditWorkforceIntegrity(restored).issues,[]);
 const result=E.advanceAIMissions(restored,{seed:1,monthIndex:0},()=>0.5);
 assert.equal(result.completed.length,1);
 assert.equal(restored.animals[0].id,0);
 assert.equal(restored.animals[0].missionId,null);
 assert.equal(restored.animals[0].available,true);
 assert.equal(restored.animals[0].fatigue,27);
 assert.equal(restored.missions.length,0);
 assert.deepEqual(E.auditWorkforceIntegrity(restored).issues,[]);
});


test('save-load expedition return allows resident and numeric-zero animal to be reassigned to a new mission',()=>{
 const actor={
  faction:'blue',aiIndex:0,monthIndex:2,pop:10,food:80,wood:40,fibres:20,med:5,tools:0,
  people:[
   {id:'P-cycle-save',name:'Éclaireur sauvegarde',job:'rest',missionId:'M-save-cycle',fatigue:20,health:100,skill:2},
   {id:'P2',job:'rest',fatigue:0,health:100,skill:1},
   {id:'P3',job:'rest',fatigue:0,health:100,skill:1},
   {id:'P4',job:'rest',fatigue:0,health:100,skill:1},
   {id:'P5',job:'rest',fatigue:0,health:100,skill:1}
  ],
  animals:[{id:0,species:'squirrel',health:100,trust:60,fatigue:15,available:false,missionId:'M-save-cycle'}],
  missions:[{id:'M-save-cycle',team:[0],animalId:0,remaining:0,nodeId:'clearing',retreating:true,route:{nodes:[]},resource:'wood'}],
  knownNodes:['village','clearing'],
  localNodes:{clearing:{id:'clearing',stock:0,discovered:true}}
 };
 assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
 const saved=E.serializeSaveState(actor);
 assert.equal(saved.ok,true);
 const loaded=E.parseSaveState(saved.serialized);
 assert.equal(loaded.ok,true);
 const restored=loaded.state;
 assert.equal(restored.people[0].missionId,'M-save-cycle');
 assert.equal(restored.animals[0].missionId,'M-save-cycle');
 assert.equal(restored.animals[0].available,false);
 assert.deepEqual(E.auditWorkforceIntegrity(restored).issues,[]);

 const returned=E.advanceAIMissions(restored,{seed:1,monthIndex:2},()=>0.5);
 assert.equal(returned.completed.length,1);
 assert.equal(restored.missions.length,0);
 assert.equal(restored.people[0].missionId,undefined);
 assert.equal(restored.animals[0].missionId,null);
 assert.equal(restored.animals[0].available,true);
 assert.equal(restored.animals[0].fatigue,27);
 assert.deepEqual(E.auditWorkforceIntegrity(restored).issues,[]);

 const assigned=E.assignPerson(restored,'P-cycle-save','gardener');
 assert.equal(assigned.ok,true);
 assert.equal(restored.people[0].assignmentMonth,2);
 const month=E.monthly(restored,2,'blue',{});
 assert.ok(month.activeJobCounts.gardener>=1);
 assert.ok(month.activeJobCounts.gardener<=Math.floor(restored.pop*.6));

 const nextMission={id:'M-next-cycle',team:[],animalId:null,remaining:3,nodeId:'meadow',route:{nodes:['village','meadow']},resource:'food'};
 restored.missions.push(nextMission);
 nextMission.team.push(0);
 restored.people[0].missionId=nextMission.id;
 const animalAssigned=E.assignAnimalToMission(restored,'0',nextMission.id);
 assert.equal(animalAssigned.ok,true);
 assert.equal(restored.animals[0].missionId,nextMission.id);
 assert.equal(restored.animals[0].available,false);
 assert.equal(nextMission.animalId,0);
 assert.deepEqual(E.auditWorkforceIntegrity(restored).issues,[]);

 const secondSave=E.serializeSaveState(restored);
 assert.equal(secondSave.ok,true);
 const secondLoad=E.parseSaveState(secondSave.serialized);
 assert.equal(secondLoad.ok,true);
 assert.equal(secondLoad.state.people[0].missionId,'M-next-cycle');
 assert.equal(secondLoad.state.animals[0].missionId,'M-next-cycle');
 assert.equal(secondLoad.state.animals[0].available,false);
 assert.deepEqual(E.auditWorkforceIntegrity(secondLoad.state).issues,[]);
});


test('three-month expedition preserves resident and animal reservations across monthly save-load cycles and defers care until return',()=>{
 const actor={
  faction:'blue',aiIndex:0,monthIndex:0,pop:10,food:120,wood:40,fibres:20,med:10,tools:0,
  morale:70,security:50,buildings:{infirmary:1},
  people:[
   {id:'P-long',name:'Éclaireur',job:'scout',missionId:'M-long',fatigue:50,health:70,injuryMonths:4,healthStatus:'injured',skill:2},
   {id:'P-healer',name:'Soigneur',job:'healer',fatigue:0,health:100,skill:2},
   {id:'P-rest-1',job:'rest',fatigue:0,health:100,skill:1},
   {id:'P-rest-2',job:'rest',fatigue:0,health:100,skill:1},
   {id:'P-rest-3',job:'rest',fatigue:0,health:100,skill:1}
  ],
  animals:[{id:'A-long',species:'squirrel',health:90,trust:60,fatigue:50,available:false,missionId:'M-long'}],
  missions:[{id:'M-long',team:[0],animalId:'A-long',remaining:3,nodeId:'clearing',route:{nodes:['village','clearing']},resource:'wood'}],
  knownNodes:['village','clearing'],
  localNodes:{clearing:{id:'clearing',stock:0,discovered:true}}
 };
 assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
 for(let month=0;month<3;month++){
  actor.monthIndex=month;
  const monthly=E.monthly(actor,month,'blue',{});
  assert.equal(monthly.peopleTreated,0,'a resident away on expedition cannot receive village treatment');
  assert.equal(actor.people[0].missionId,'M-long');
  assert.equal(actor.people[0].injuryMonths,3-month);
  assert.equal(actor.people[0].fatigue,54+month*4);
  const animalCare=E.careAnimals(actor);
  assert.equal(animalCare.fed,0,'the expedition companion is not fed by village animal care while away');
  assert.equal(actor.animals[0].fatigue,50);
  assert.equal(actor.animals[0].missionId,'M-long');
  assert.equal(actor.animals[0].available,false);
  actor.missions[0].remaining=2-month;
  const saved=E.serializeSaveState(actor);
  assert.equal(saved.ok,true);
  const loaded=E.parseSaveState(saved.serialized);
  assert.equal(loaded.ok,true);
  const restored=loaded.state;
  assert.deepEqual(E.auditWorkforceIntegrity(restored).issues,[]);
  assert.equal(restored.missions[0].remaining,2-month);
  assert.equal(restored.people[0].missionId,'M-long');
  assert.equal(restored.animals[0].missionId,'M-long');
  if(month<2){
   assert.equal(restored.missions.length,1);
   assert.equal(restored.missions[0].remaining,2-month);
   assert.equal(restored.people[0].missionId,'M-long');
   assert.equal(restored.animals[0].missionId,'M-long');
   assert.deepEqual(E.auditWorkforceIntegrity(restored).issues,[]);
  }else{
   const advanced=E.advanceAIMissions(restored,{seed:7,monthIndex:month},()=>0.999999);
   assert.equal(advanced.completed.length,1);
   assert.equal(restored.missions.length,0);
   assert.equal(restored.people[0].missionId,undefined);
   assert.equal(restored.people[0].injuryMonths,1);
   assert.equal(restored.people[0].fatigue,59);
   assert.equal(restored.animals[0].missionId,null);
   assert.equal(restored.animals[0].available,true);
   assert.equal(restored.animals[0].fatigue,62);
   const returnCare=E.careAnimals(restored);
   assert.equal(returnCare.fed,1);
   assert.equal(restored.animals[0].fatigue,52);
   assert.equal(restored.animals[0].available,true);
   const postReturn=E.monthly(restored,3,'blue',{});
   assert.equal(postReturn.injuriesTreated,1);
   assert.equal(restored.people[0].injuryMonths,0);
   assert.equal(restored.people[0].missionId,undefined);
   assert.deepEqual(E.auditWorkforceIntegrity(restored).issues,[]);
   const assigned=E.assignPerson(restored,'P-long','gardener');
   assert.equal(assigned.ok,true);
   const nextMonth=E.monthly(restored,4,'blue',{});
   assert.ok(nextMonth.activeJobCounts.gardener>=1);
   assert.ok(nextMonth.activeJobCounts.gardener<=Math.floor(restored.pop*.6));
   assert.deepEqual(E.auditWorkforceIntegrity(restored).issues,[]);
  }
 }
});


test('player expedition crew contains one canonical scout per resident identity',()=>{
 const actor={faction:'blue',people:[
  {id:'same-scout',job:'scout',health:100,fatigue:0,skill:3},
  {id:'same-scout',job:'scout',health:100,fatigue:0,skill:3},
  {id:'other-scout',job:'scout',health:100,fatigue:0,skill:2}
 ]};
 const crew=E.availableExpeditionScouts(actor);
 assert.deepEqual(crew.map(p=>p.index),[0,2]);
 assert.equal(actor.people[0].identityConflict,false);
 assert.equal(actor.people[1].identityConflict,true);
});

test('player expedition excludes all duplicate copies if one is reserved by a mission',()=>{
 const actor={faction:'blue',people:[
  {id:'mission-scout',job:'scout',missionId:'M1',health:100,fatigue:0,skill:3},
  {id:'mission-scout',job:'scout',health:100,fatigue:0,skill:3},
  {id:'available-scout',job:'scout',health:100,fatigue:0,skill:2}
 ]};
 const crew=E.availableExpeditionScouts(actor);
 assert.deepEqual(crew.map(p=>p.index),[2]);
 assert.equal(actor.people[0].identityConflict,true);
 assert.equal(actor.people[1].identityConflict,true);
});




test('AI expedition launch rejects malformed route duration before debiting companion provisions',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:10,food:100,wood:100,fibres:100,health:100,
  people:Array.from({length:10},(_,i)=>({id:'AI-ROUTE-'+i,job:'rest',fatigue:0,health:100,skill:1})),
  animals:[{id:'AI-ANIMAL-1',species:'squirrel',health:100,trust:60,fatigue:0,available:true,missionId:null}],
  knownNodes:['village'],
  routeGraph:{
   village:[{to:'meadow',distance:NaN,terrain:'meadow',quality:1}],
   meadow:[{to:'village',distance:NaN,terrain:'meadow',quality:1}]
  },
  localNodes:{meadow:{id:'meadow',res:'wood',stock:20,discovered:false}}
 };
 const before=JSON.stringify({food:actor.food,people:actor.people,animals:actor.animals,missions:actor.missions});
 const result=E.planAIMission(actor,{seed:1,season:'spring',weather:'calm',monthIndex:0},()=>0);
 assert.deepEqual(result,{launched:false,reason:'invalid_animal_provisions'});
 assert.equal(JSON.stringify({food:actor.food,people:actor.people,animals:actor.animals,missions:actor.missions}),before,
  'malformed route duration must not debit food or reserve residents/animals');
});

test('animal expedition provisions are prepaid for the estimated mission duration',()=>{
 assert.equal(E.animalMissionProvisionCost({species:'squirrel'},3),1.5);
 assert.equal(E.animalMissionProvisionCost({species:'stork'},3),2.4);
 assert.equal(E.animalMissionProvisionCost({species:'rabbit'},2),0.8);
 assert.equal(E.animalMissionProvisionCost({species:'unknown'},2),1);
});

test('animal mission provision cost rejects invalid durations instead of treating them as free',()=>{
 for(const duration of [NaN,Infinity,-Infinity,-1,'-0.1','','  ','Infinity','1e2','1 month',null]){
  assert.ok(Number.isNaN(E.animalMissionProvisionCost({species:'squirrel'},duration)),
   'invalid duration '+String(duration)+' must not produce a free ration');
 }
 assert.equal(E.animalMissionProvisionCost({species:'squirrel'},0),0,
  'a valid zero duration remains free');
});

test('animals on missions are excluded from recurring care and food demand but resume care after return',()=>{
 const a={food:20,animals:[
  {id:'A1',species:'squirrel',health:100,trust:60,fatigue:20,available:false,missionId:'M1'},
  {id:'A2',species:'rabbit',health:100,trust:60,fatigue:20,available:true,missionId:null}
 ]};
 const before=a.food;
 const care=E.careAnimals(a);
 assert.equal(care.fed,1);
 assert.equal(care.cost,0.4);
 assert.equal(a.food,before-0.4);
 assert.equal(a.animals[0].health,100);
 assert.equal(a.animals[0].trust,60);
 assert.equal(a.animals[0].fatigue,20);
 assert.equal(a.animals[1].trust,62);
});


test('AI expedition prepays companion provisions once for blue, black and Amazon factions',()=>{
 for(const faction of ['blue','black','girls']){
  const actor={
   faction,aiIndex:0,pop:10,food:100,wood:100,fibres:100,health:100,
   people:Array.from({length:10},(_,i)=>({id:faction+'-AI-P'+i,name:'Resident '+i,job:'rest',fatigue:0,health:100,skill:1})),
   animals:[{id:faction+'-AI-A1',species:'squirrel',health:100,trust:60,fatigue:0,available:true,missionId:null}],
   knownNodes:['village','clearing'],
   routeGraph:{village:[{to:'meadow',distance:0.1,terrain:'meadow',quality:1}],meadow:[{to:'village',distance:0.1,terrain:'meadow',quality:1}]},
   localNodes:{meadow:{id:'meadow',res:'wood',stock:20,discovered:false},clearing:{id:'clearing',res:'food',stock:20,discovered:true}}
  };
  const foodBefore=actor.food;
  const result=E.planAIMission(actor,{seed:1,season:'spring',weather:'calm',monthIndex:0},()=>0);
  assert.equal(result.launched,true,faction);
  assert.equal(result.animalProvisions,0.5,faction);
  assert.equal(result.totalProvisions,result.provisions+0.5,faction);
  assert.equal(result.mission.animalProvisions,0.5,faction);
  assert.equal(result.mission.totalProvisions,result.provisions+0.5,faction);
  assert.equal(actor.food,foodBefore-result.totalProvisions,faction);
  assert.equal(actor.animals[0].missionId,result.mission.id,faction);
  assert.ok(actor.lastAIAction.includes('0.5 animal).'),faction);
  const foodAfterLaunch=actor.food;
  const care=E.careAnimals(actor);
  assert.equal(care.fed,0,'the expedition companion must not consume monthly village food: '+faction);
  assert.equal(actor.food,foodAfterLaunch,'no second charge is made while the companion is away: '+faction);
 }
});

test('AI expedition without a companion does not charge animal provisions',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:10,food:100,wood:100,fibres:100,health:100,
  people:Array.from({length:10},(_,i)=>({id:'AI-N'+i,name:'Resident '+i,job:'rest',fatigue:0,health:100,skill:1})),
  animals:[],knownNodes:['village','clearing'],
  routeGraph:{village:[{to:'meadow',distance:0.1,terrain:'meadow',quality:1}],meadow:[{to:'village',distance:0.1,terrain:'meadow',quality:1}]},
  localNodes:{meadow:{id:'meadow',res:'wood',stock:20,discovered:false},clearing:{id:'clearing',res:'food',stock:20,discovered:true}}
 };
 const before=actor.food;
 const result=E.planAIMission(actor,{seed:1,season:'spring',weather:'calm',monthIndex:0},()=>0);
 assert.equal(result.launched,true);
 assert.equal(result.animal,null);
 assert.equal(result.animalProvisions,0);
 assert.equal(result.totalProvisions,result.provisions);
 assert.equal(actor.food,before-result.provisions);
});


test('AI food safety reserve excludes the selected autonomous companion and keeps its one-off ration',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:10,food:27.5,wood:100,fibres:100,health:100,
  people:Array.from({length:10},(_,i)=>({id:'AI-LOW-'+i,name:'Resident '+i,job:'rest',fatigue:0,health:100,skill:1})),
  animals:[{id:'AI-A-LOW',species:'squirrel',health:100,trust:60,fatigue:0,available:true,missionId:null},{id:'AI-A-REST',species:'owl',health:100,trust:60,fatigue:0,available:true,missionId:null}],
  knownNodes:['village','clearing'],
  routeGraph:{village:[{to:'meadow',distance:0.1,terrain:'meadow',quality:1}],meadow:[{to:'village',distance:0.1,terrain:'meadow',quality:1}]},
  localNodes:{meadow:{id:'meadow',res:'wood',stock:20,discovered:false},clearing:{id:'clearing',res:'food',stock:20,discovered:true}}
 };
 const result=E.planAIMission(actor,{seed:1,season:'spring',weather:'calm',monthIndex:0},()=>0);
 assert.equal(result.launched,true,'the companion is not charged a six-month village reserve while away');
 assert.equal(result.animalProvisions,0.5);
 assert.equal(actor.food,27.5-result.totalProvisions);
 assert.equal(actor.animals[1].missionId,null,'the other companion remains in the village and keeps its six-month food reserve');
});


test('legacy animalId alias remains usable after a canonical id is added',()=>{
 const animal={id:'animal-canonical-1',animalId:'animal-legacy-1',species:'owl',available:false,health:90,trust:70,fatigue:10,missionId:'M-LEGACY-1'};
 const actor={animals:[animal],missions:[{id:'M-LEGACY-1',animalId:'animal-legacy-1'}]};
 const released=E.releaseAnimalFromMission(actor,'animal-legacy-1');
 assert.equal(released,animal);
 assert.equal(animal.missionId,null);
 assert.equal(animal.available,true);
 assert.equal(animal.fatigue,22);
 assert.equal(actor.missions[0].animalId,null,'legacy reservation reference must be cleared');
});

test('legacy animalId alias can reserve an animal that also has a canonical id',()=>{
 const animal={id:'animal-canonical-2',animalId:'animal-legacy-2',species:'squirrel',available:true,health:90,trust:70,fatigue:10};
 const actor={animals:[animal],missions:[{id:'M-LEGACY-2',animalId:'animal-legacy-2'}]};
 const result=E.assignAnimalToMission(actor,'animal-legacy-2','M-LEGACY-2');
 assert.equal(result.ok,true);
 assert.equal(animal.missionId,'M-LEGACY-2');
 assert.equal(animal.available,false);
 assert.equal(actor.missions[0].animalId,'animal-canonical-2','new reservation persists the canonical id');
});

test('animal identity aliases that collide across records are rejected as ambiguous',()=>{
 const actor={animals:[
  {id:'animal-canonical-3',animalId:'legacy-collision',available:true,health:90,trust:70,fatigue:0},
  {id:'legacy-collision',animalId:'other-legacy',available:true,health:90,trust:70,fatigue:0}
 ],missions:[{id:'M-LEGACY-3',animalId:null}]};
 const before=JSON.stringify(actor);
 assert.equal(E.assignAnimalToMission(actor,'legacy-collision','M-LEGACY-3').reason,'duplicate_identity');
 assert.equal(E.releaseAnimalFromMission(actor,'legacy-collision'),null);
 assert.equal(JSON.stringify(actor),before,'ambiguous aliases must not mutate either record');
});


test('AI expedition preserves numeric-zero companion identity through reservation and return',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:10,food:100,wood:100,fibres:100,health:100,
  people:Array.from({length:10},(_,i)=>({id:'AI-ZERO-'+i,name:'Resident '+i,job:'rest',fatigue:0,health:100,skill:1})),
  animals:[{id:0,species:'squirrel',health:100,trust:60,fatigue:0,available:true,missionId:null}],
  knownNodes:['village','clearing'],
  routeGraph:{village:[{to:'meadow',distance:0.1,terrain:'meadow',quality:1}],meadow:[{to:'village',distance:0.1,terrain:'meadow',quality:1}]},
  localNodes:{meadow:{id:'meadow',res:'wood',stock:20,discovered:false},clearing:{id:'clearing',res:'food',stock:20,discovered:true}}
 };
 const launched=E.planAIMission(actor,{seed:1,season:'spring',weather:'calm',monthIndex:0},()=>0);
 assert.equal(launched.launched,true);
 assert.equal(launched.mission.animalId,0,'numeric-zero identity must be persisted on the mission');
 assert.equal(actor.animals[0].missionId,launched.mission.id);
 assert.equal(actor.animals[0].available,false);
 actor.wood=0;actor.fibres=0;
 launched.mission.remaining=0;launched.mission.retreating=true;
 const returned=E.advanceAIMissions(actor,{seed:1,monthIndex:1},()=>0.5);
 assert.equal(returned.completed.length,1);
 assert.equal(actor.animals[0].missionId,null);
 assert.equal(actor.animals[0].available,true);
 assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
});


test('expedition delay prepays one additional month for its assigned animal',()=>{
 const a=actor();
 a.food=10;
 a.animals[0].missionId='M1';a.animals[0].available=false;
 a.missions[0].animalId='A1';
 a.missions[0].remaining=2;
 a.missions[0].pendingDecision={incident:'detour'};
 a.missions[0].animalProvisions=1;
 a.missions[0].totalProvisions=3;
 const result=E.resolveExpeditionDecision(a.missions[0],a,'safe_detour');
 assert.equal(result.ok,true);
 assert.equal(a.food,9.5);
 assert.equal(a.missions[0].animalProvisions,1.5);
 assert.equal(a.missions[0].totalProvisions,3.5);
 assert.equal(a.missions[0].remaining,2,'one delay month offsets this month of travel progress');
});

test('expedition delay is rejected without charging or extending when animal provisions are unavailable',()=>{
 const a=actor();
 a.food=0;
 a.animals[0].missionId='M1';a.animals[0].available=false;
 a.missions[0].animalId='A1';
 a.missions[0].remaining=2;
 a.missions[0].pendingDecision={incident:'detour'};
 const before=JSON.stringify({food:a.food,mission:a.missions[0]});
 const result=E.resolveExpeditionDecision(a.missions[0],a,'safe_detour');
 assert.equal(result.ok,false);
 assert.equal(result.reason,'insufficient_provisions');
 assert.equal(JSON.stringify({food:a.food,mission:a.missions[0]}),before);
});

test('animal-free expedition delays do not charge animal provisions',()=>{
 const a=actor();
 a.food=10;a.missions[0].animalId=null;a.missions[0].remaining=2;
 a.missions[0].pendingDecision={incident:'detour'};
 const result=E.resolveExpeditionDecision(a.missions[0],a,'safe_detour');
 assert.equal(result.ok,true);
 assert.equal(a.food,10);
});


test('AI expedition presses on instead of adding an unfunded animal delay',()=>{
 const a=actor();
 a.aiIndex=0;a.pop=4;a.food=0;a.wood=10;a.fibres=10;a.stone=10;a.med=0;
 a.people=[];
 a.animals[0].missionId='M1';a.animals[0].available=false;
 a.missions=[{id:'M1',team:[],remaining:2,animalId:'A1',pendingDecision:{incident:'detour'},animalProvisions:1,totalProvisions:1,nodeId:'clearing',resource:'wood'}];
 a.localNodes={clearing:{id:'clearing',res:'wood',stock:10}};
 const result=E.advanceAIMissions(a,{seed:1,weather:'calm',monthIndex:1},()=>0.99);
 assert.equal(a.missions[0].pendingDecision,null,'AI must resolve the incident instead of remaining blocked');
 assert.equal(a.missions[0].lastDecision,'press_on');
 assert.equal(a.missions[0].remaining,1);
 assert.equal(a.food,0,'no unpaid ration may be charged');
 assert.equal(a.animals[0].missionId,'M1','the companion remains assigned until return');
 assert.equal(result.completed.length,0);
});


test('AI weather delay extends the route only after one more animal ration is secured',()=>{
 const a=actor();
 a.aiIndex=0;a.pop=4;a.food=1;a.people=[];
 a.animals[0].missionId='M1';a.animals[0].available=false;
 a.missions=[{id:'M1',team:[],remaining:2,animalId:'A1',nodeId:'clearing',resource:'wood',route:{roundTripDays:60,weather:'calm',risk:0,months:2,nodes:['village','clearing']},animalProvisions:1,totalProvisions:1}];
 a.localNodes={clearing:{id:'clearing',res:'wood',stock:10}};
 E.advanceAIMissions(a,{seed:1,weather:'storm',monthIndex:1},()=>0.99);
 assert.equal(a.missions[0].weatherDelayApplied,true);
 assert.equal(a.missions[0].remaining,2,'weather adds one month while the normal monthly travel tick removes one');
 assert.equal(a.food,0.5);
 assert.equal(a.missions[0].animalProvisions,1.5);
 assert.equal(a.missions[0].totalProvisions,1.5);
});

test('AI weather delay is not added when the companion ration cannot be paid',()=>{
 const a=actor();
 a.aiIndex=0;a.pop=4;a.food=0;a.people=[];
 a.animals[0].missionId='M1';a.animals[0].available=false;
 a.missions=[{id:'M1',team:[],remaining:2,animalId:'A1',nodeId:'clearing',resource:'wood',route:{roundTripDays:60,weather:'calm',risk:0,months:2,nodes:['village','clearing']},animalProvisions:1,totalProvisions:1}];
 a.localNodes={clearing:{id:'clearing',res:'wood',stock:10}};
 E.advanceAIMissions(a,{seed:1,weather:'storm',monthIndex:1},()=>0.99);
 assert.equal(a.missions[0].weatherDelayApplied,true);
 assert.equal(a.missions[0].remaining,1,'without the extra ration the mission keeps its original deadline');
 assert.equal(a.food,0);
 assert.equal(a.missions[0].animalProvisions,1);
});


test('stale expedition return cannot release an animal reserved by another mission',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:1,food:0,wood:0,fibres:0,
  people:[{id:'P1',missionId:'M1',fatigue:20,skill:1,health:100}],
  animals:[{id:'A1',species:'squirrel',health:100,trust:60,fatigue:15,available:false,missionId:'M2'}],
  missions:[
   {id:'M1',team:[0],animalId:'A1',remaining:0,nodeId:'clearing',retreating:true,route:{nodes:[]},resource:'wood'},
   {id:'M2',team:[],animalId:'A1',remaining:2,nodeId:'meadow',route:{nodes:[]},resource:'wood'}
  ],
  knownNodes:['village','clearing','meadow'],
  localNodes:{clearing:{id:'clearing',stock:0,discovered:true},meadow:{id:'meadow',stock:0,discovered:true}}
 };
 const result=E.advanceAIMissions(actor,{seed:1,monthIndex:0},()=>0.5);
 assert.equal(result.completed.length,1);
 assert.equal(actor.animals[0].missionId,'M2','the live reservation must remain untouched');
 assert.equal(actor.animals[0].available,false);
 assert.equal(actor.animals[0].fatigue,15,'a stale return must not apply return fatigue');
 assert.equal(actor.missions.some(m=>m.id==='M2'),true);
});


test('AI expedition with a lost companion reservation is cancelled without rewards',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:1,food:0,wood:0,fibres:0,
  people:[{id:'P1',missionId:'M1',fatigue:20,skill:1,health:100}],
  animals:[{id:'A1',species:'squirrel',health:100,trust:60,fatigue:15,available:true,missionId:null}],
  missions:[{id:'M1',team:[0],animalId:'A1',remaining:0,nodeId:'clearing',retreating:true,route:{nodes:[]},resource:'wood'}],
  knownNodes:['village','clearing'],
  localNodes:{clearing:{id:'clearing',stock:20,discovered:true}}
 };
 const result=E.advanceAIMissions(actor,{seed:1,monthIndex:0},()=>0.5);
 assert.equal(result.completed.length,1);
 assert.equal(result.completed[0].cancelled,true);
 assert.equal(result.completed[0].reason,'invalid_mission_animal');
 assert.equal(actor.wood,0,'a mission without its assigned companion must not collect resources');
 assert.equal(actor.people[0].missionId,undefined,'the mission team must be released');
 assert.equal(actor.animals[0].missionId,null);
 assert.equal(actor.animals[0].fatigue,15,'a lost reservation must not apply return fatigue');
 assert.equal(actor.animals[0].available,true);
 assert.equal(actor.missions.length,0);
 assert.equal(actor.expeditionsReturned||0,0);
});

test('AI expedition cancellation preserves a companion reserved by another mission',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:1,food:0,wood:0,fibres:0,
  people:[{id:'P1',missionId:'M1',fatigue:20,skill:1,health:100}],
  animals:[{id:'A1',species:'squirrel',health:100,trust:60,fatigue:15,available:false,missionId:'M2'}],
  missions:[
   {id:'M1',team:[0],animalId:'A1',remaining:0,nodeId:'clearing',retreating:true,route:{nodes:[]},resource:'wood'},
   {id:'M2',team:[],animalId:'A1',remaining:2,nodeId:'meadow',route:{nodes:[]},resource:'wood'}
  ],
  knownNodes:['village','clearing','meadow'],
  localNodes:{clearing:{id:'clearing',stock:20,discovered:true},meadow:{id:'meadow',stock:20,discovered:true}}
 };
 const result=E.advanceAIMissions(actor,{seed:1,monthIndex:0},()=>0.5);
 assert.equal(result.completed[0].reason,'invalid_mission_animal');
 assert.equal(actor.wood,0,'cancelled expedition cannot transfer its return reward');
 assert.equal(actor.animals[0].missionId,'M2');
 assert.equal(actor.animals[0].fatigue,15);
 assert.equal(actor.animals[0].available,false);
 assert.equal(actor.missions.length,1);
 assert.equal(actor.missions[0].id,'M2');
 assert.equal(actor.people[0].missionId,undefined);
});

test('AI expedition with an ambiguous duplicate companion identity is cancelled safely',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:1,food:0,wood:0,fibres:0,
  people:[{id:'P1',missionId:'M1',fatigue:20,skill:1,health:100}],
  animals:[
   {id:'A1',species:'squirrel',health:100,trust:60,fatigue:15,available:false,missionId:'M1'},
   {id:'A1',species:'owl',health:90,trust:60,fatigue:10,available:false,missionId:'M1'}
  ],
  missions:[{id:'M1',team:[0],animalId:'A1',remaining:0,nodeId:'clearing',retreating:true,route:{nodes:[]},resource:'wood'}],
  knownNodes:['village','clearing'],
  localNodes:{clearing:{id:'clearing',stock:20,discovered:true}}
 };
 const beforeFatigue=actor.animals.map(animal=>animal.fatigue);
 const result=E.advanceAIMissions(actor,{seed:1,monthIndex:0},()=>0.5);
 assert.equal(result.completed[0].reason,'invalid_mission_animal');
 assert.equal(actor.wood,0);
 assert.deepEqual(actor.animals.map(animal=>animal.fatigue),beforeFatigue,'ambiguous companions must not be mutated');
 assert.deepEqual(actor.animals.map(animal=>animal.missionId),['M1','M1'],'ambiguous reservations are not arbitrarily released');
 assert.equal(actor.people[0].missionId,undefined);
});


test('AI expedition cancellation releases a unique legacy orphaned animal reservation',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:1,food:30,wood:0,fibres:0,
  people:[{id:'P-cancel',missionId:'M-cancel',fatigue:20,health:100,skill:1}],
  animals:[{id:'A-orphan',species:'squirrel',health:100,trust:60,fatigue:15,available:false,missionId:'M-cancel'}],
  missions:[{id:'M-cancel',team:'corrupt-team',remaining:2,nodeId:'clearing',route:{nodes:['village','clearing']},resource:'wood'}],
  knownNodes:['village','clearing'],localNodes:{clearing:{id:'clearing',stock:5,discovered:true}}
 };
 const result=E.advanceAIMissions(actor,{seed:1,monthIndex:0},()=>0.5);
 assert.equal(result.completed.length,1);
 assert.equal(result.completed[0].reason,'invalid_mission_team');
 assert.equal(actor.animals[0].missionId,null);
 assert.equal(actor.animals[0].fatigue,27);
 assert.equal(actor.animals[0].available,true);
 assert.equal(actor.missions.length,0);
 assert.equal(actor.people[0].missionId,undefined);
 assert.equal(actor.wood,0,'cancelled expedition must not grant resources');
 assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
});

test('AI expedition cancellation preserves ambiguous legacy orphaned animal reservations',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:1,food:30,wood:0,fibres:0,
  people:[{id:'P-cancel-ambiguous',missionId:'M-cancel-ambiguous',fatigue:20,health:100,skill:1}],
  animals:[
   {id:'A-orphan-1',species:'squirrel',health:100,trust:60,fatigue:15,available:false,missionId:'M-cancel-ambiguous'},
   {id:'A-orphan-2',species:'owl',health:100,trust:60,fatigue:15,available:false,missionId:'M-cancel-ambiguous'}
  ],
  missions:[{id:'M-cancel-ambiguous',team:'corrupt-team',remaining:2,nodeId:'clearing',route:{nodes:['village','clearing']},resource:'wood'}],
  knownNodes:['village','clearing'],localNodes:{clearing:{id:'clearing',stock:5,discovered:true}}
 };
 const before=actor.animals.map(a=>({...a}));
 const result=E.advanceAIMissions(actor,{seed:1,monthIndex:0},()=>0.5);
 assert.equal(result.completed.length,1);
 assert.equal(result.completed[0].reason,'invalid_mission_team');
 assert.deepEqual(actor.animals,before,'ambiguous identity must not release an arbitrary companion');
 assert.equal(actor.missions.length,0);
 assert.equal(actor.wood,0,'cancelled expedition must not grant resources');
});


test('AI expedition return releases a unique companion reservation when a legacy save lost animalId',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:1,food:0,wood:0,fibres:0,
  people:[{id:'P-legacy-return',missionId:'M-legacy-return',fatigue:20,skill:1,health:100}],
  animals:[{id:'A-legacy-return',species:'squirrel',health:100,trust:60,fatigue:15,available:false,missionId:'M-legacy-return'}],
  missions:[{id:'M-legacy-return',team:[0],remaining:0,nodeId:'clearing',retreating:true,route:{nodes:['village','clearing']},resource:'wood'}],
  knownNodes:['village','clearing'],
  localNodes:{clearing:{id:'clearing',stock:20,discovered:true}}
 };
 const result=E.advanceAIMissions(actor,{seed:1,monthIndex:0},()=>0.5);
 assert.equal(result.completed.length,1);
 assert.equal(result.completed[0].mission.id,'M-legacy-return');
 assert.equal(result.completed[0].cancelled,undefined);
 assert.equal(actor.animals[0].missionId,null,'legacy companion reservation must be released on successful return');
 assert.equal(actor.animals[0].fatigue,27,'normal return fatigue must be applied once');
 assert.equal(actor.animals[0].available,true);
 assert.equal(actor.people[0].missionId,undefined);
 assert.equal(actor.missions.length,0);
 assert.equal(actor.expeditionsReturned,1);
 assert.equal(actor.wood,0,'a retreating expedition must not grant resources');
});


test('animal extension rejects negative durations without changing food or mission ledgers',()=>{
 const a=actor();
 a.food=10;
 a.animals[0].missionId='M1';a.animals[0].available=false;
 a.missions[0].animalId='A1';
 a.missions[0].provisions=2;
 a.missions[0].animalProvisions=1;
 a.missions[0].totalProvisions=3;
 for(const duration of [-1,'-0.5']){
  const before=JSON.stringify({food:a.food,mission:a.missions[0]});
  const result=E.chargeExpeditionAnimalExtension(a,a.missions[0],duration);
  assert.deepEqual(result,{ok:false,reason:'invalid_duration'});
  assert.equal(JSON.stringify({food:a.food,mission:a.missions[0]}),before);
 }
});

test('expedition extension rejects a total provision ledger that contradicts its team and animal components',()=>{
 const a=actor();
 a.food=10;
 a.animals[0].missionId='M1';a.animals[0].available=false;
 a.missions[0].animalId='A1';
 a.missions[0].provisions=2;
 a.missions[0].animalProvisions=1;
 a.missions[0].totalProvisions=2.25;
 const before=JSON.stringify({food:a.food,mission:a.missions[0]});
 const result=E.chargeExpeditionAnimalExtension(a,a.missions[0],1);
 assert.deepEqual(result,{ok:false,reason:'invalid_provision_ledger'});
 assert.equal(JSON.stringify({food:a.food,mission:a.missions[0]}),before,
  'an inconsistent persisted ledger must not debit food or be silently compounded');
});

test('expedition extension reconstructs a missing legacy total from provision components',()=>{
 const a=actor();
 a.food=10;
 a.animals[0].missionId='M1';a.animals[0].available=false;
 a.missions[0].animalId='A1';
 a.missions[0].provisions=2;
 a.missions[0].animalProvisions=1;
 delete a.missions[0].totalProvisions;
 const result=E.chargeExpeditionAnimalExtension(a,a.missions[0],1);
 assert.equal(result.ok,true);
 assert.equal(result.cost,0.5);
 assert.equal(a.food,9.5);
 assert.equal(a.missions[0].animalProvisions,1.5);
 assert.equal(a.missions[0].totalProvisions,3.5);
});

test('AI expedition launch rejects non-finite or negative food balances without mutating the village',()=>{
 const makeActor=food=>({
  faction:'blue',aiIndex:0,pop:10,food,wood:100,fibres:100,health:100,
  people:Array.from({length:10},(_,i)=>({id:'AI-FOOD-'+i,job:'rest',fatigue:0,health:100,skill:1})),
  animals:[],knownNodes:['village','clearing'],
  routeGraph:{village:[{to:'meadow',distance:0.1,terrain:'meadow',quality:1}],meadow:[{to:'village',distance:0.1,terrain:'meadow',quality:1}]},
  localNodes:{meadow:{id:'meadow',res:'wood',stock:20,discovered:false},clearing:{id:'clearing',res:'food',stock:20,discovered:true}}
 });
 for(const food of [Infinity,NaN,-1]){
  const actor=makeActor(food);
  const peopleBefore=JSON.stringify(actor.people);
  const result=E.planAIMission(actor,{seed:1,season:'spring',weather:'calm',monthIndex:0},()=>0);
  assert.deepEqual(result,{launched:false,reason:'invalid_food_balance'});
  assert.equal(actor.food,food);
  assert.equal(actor.missions?.length||0,0);
  assert.equal(JSON.stringify(actor.people),peopleBefore);
 }
});


test('animal extension rejects a total provision ledger that omits team provisions',()=>{
 const a={food:10,animals:[{id:'A1',species:'squirrel',health:100,trust:60,fatigue:0,available:false,missionId:'M1'}],missions:[]};
 const mission={id:'M1',animalId:'A1',provisions:4,animalProvisions:1,totalProvisions:1};
 const before=JSON.stringify({food:a.food,mission});
 const result=E.chargeExpeditionAnimalExtension(a,mission,1);
 assert.equal(result.ok,false);
 assert.equal(result.reason,'invalid_provision_ledger');
 assert.equal(JSON.stringify({food:a.food,mission}),before,'corrupt ledgers must not debit food or mutate totals');
});


test('animal extension keeps zero duration free and rounds a positive fraction up to one month',()=>{
 const a=actor();
 a.food=10;
 a.animals[0].missionId='M1';a.animals[0].available=false;
 a.missions[0].animalId='A1';
 a.missions[0].provisions=2;
 a.missions[0].animalProvisions=1;
 a.missions[0].totalProvisions=3;
 const before=JSON.stringify({food:a.food,mission:a.missions[0]});
 const zero=E.chargeExpeditionAnimalExtension(a,a.missions[0],0);
 assert.deepEqual(zero,{ok:true,cost:0});
 assert.equal(JSON.stringify({food:a.food,mission:a.missions[0]}),before,
  'zero duration must remain a no-op');
 const fractional=E.chargeExpeditionAnimalExtension(a,a.missions[0],0.1);
 assert.equal(fractional.ok,true);
 assert.equal(fractional.cost,0.5,'positive fractions round up to one month of companion food');
 assert.equal(a.food,9.5);
 assert.equal(a.missions[0].animalProvisions,1.5);
 assert.equal(a.missions[0].totalProvisions,3.5);
});


test('animal expedition extension rejects non-finite and malformed duration values without mutating provisions',()=>{
 const invalidDurations=[NaN,Infinity,-Infinity,'','  ','Infinity','1e2','1 month',null];
 for(const duration of invalidDurations){
  const a={food:30,animals:[{id:'A1',species:'squirrel',health:100,trust:60,fatigue:0,available:false,missionId:'M1'}],missions:[]};
  const mission={id:'M1',team:[],animalId:'A1',provisions:1,animalProvisions:0.5,totalProvisions:1.5};
  const before=JSON.stringify({food:a.food,mission,animal:a.animals[0]});
  const result=E.chargeExpeditionAnimalExtension(a,mission,duration);
  assert.equal(result.ok,false,'duration '+String(duration)+' must be rejected');
  assert.equal(result.reason,'invalid_duration');
  assert.equal(JSON.stringify({food:a.food,mission,animal:a.animals[0]}),before,'duration '+String(duration)+' must not mutate ledgers');
 }
});


test('very large finite animal extension duration fails for insufficient provisions without mutating ledgers',()=>{
 const a=actor();
 a.food=10;
 a.animals[0].missionId='M1';a.animals[0].available=false;
 a.missions[0].animalId='A1';
 a.missions[0].provisions=2;
 a.missions[0].animalProvisions=1;
 a.missions[0].totalProvisions=3;
 const before=JSON.stringify({food:a.food,mission:a.missions[0],animal:a.animals[0]});
 const result=E.chargeExpeditionAnimalExtension(a,a.missions[0],Number.MAX_VALUE);
 assert.equal(result.ok,false);
 assert.equal(result.reason,'insufficient_provisions');
 assert.ok(Number.isFinite(result.cost));
 assert.equal(JSON.stringify({food:a.food,mission:a.missions[0],animal:a.animals[0]}),before);
});


test('monthly AI cycle does not charge recurring care again for an expedition companion already prepaid',()=>{
 const actor={
  faction:'blue',aiIndex:0,pop:0,food:20,wood:20,fibres:20,med:0,tools:0,
  health:100,morale:70,security:50,fatigue:0,people:[],
  animals:[{id:'A1',species:'squirrel',health:91,trust:58,fatigue:24,available:false,missionId:'M1'}],
  missions:[{id:'M1',team:[],animalId:'A1',remaining:2,total:2,nodeId:'clearing',resource:'wood',
   route:{roundTripDays:20,weather:'calm',risk:0,months:2,nodes:['village','clearing']},
   provisions:2,animalProvisions:1,totalProvisions:3}],
  localNodes:{clearing:{id:'clearing',res:'wood',stock:10,discovered:true}}
 };
 const foodBefore=actor.food;
 const animalBefore={health:actor.animals[0].health,trust:actor.animals[0].trust,fatigue:actor.animals[0].fatigue};
 E.monthly(actor,0,'blue',{},true);
 const care=E.careAnimals(actor);
 const advance=E.advanceAIMissions(actor,{seed:1,monthIndex:0,weather:'calm'},()=>0.99);
 assert.equal(care.fed,0,'mission companion is excluded from recurring monthly care');
 assert.equal(care.cost,0);
 assert.equal(actor.food,foodBefore,'prepaid expedition ration must not be debited a second time');
 assert.deepEqual({health:actor.animals[0].health,trust:actor.animals[0].trust,fatigue:actor.animals[0].fatigue},animalBefore,
  'companion condition is unchanged while it is away');
 assert.equal(advance.active,1);
 assert.equal(actor.missions[0].remaining,1,'mission advances one month on the normal monthly cycle');
 assert.equal(actor.missions[0].animalProvisions,1);
 assert.equal(actor.missions[0].totalProvisions,3);
});

test('animal extension rejects invalid village food balances without mutating mission provisions',()=>{
 for(const food of [NaN,Infinity,-1]){
  const a=actor();
  a.food=food;
  a.animals[0].missionId='M1';a.animals[0].available=false;
  a.missions[0].animalId='A1';
  a.missions[0].provisions=2;
  a.missions[0].animalProvisions=1;
  a.missions[0].totalProvisions=3;
  const before=JSON.stringify({mission:a.missions[0],animal:a.animals[0]});
  const result=E.chargeExpeditionAnimalExtension(a,a.missions[0],1);
  assert.deepEqual(result,{ok:false,reason:'invalid_food_balance'});
  assert.equal(a.food,food);
  assert.equal(JSON.stringify({mission:a.missions[0],animal:a.animals[0]}),before,
   'invalid food balance must not mutate persisted provision ledgers');
 }
});

test('animal extension rejects insufficient food without partially debiting or mutating provision ledgers',()=>{
 const a=actor();
 a.food=0.49;
 a.animals[0].missionId='M1';a.animals[0].available=false;
 a.missions[0].animalId='A1';
 a.missions[0].provisions=2;
 a.missions[0].animalProvisions=1;
 a.missions[0].totalProvisions=3;
 const before=JSON.stringify({food:a.food,mission:a.missions[0],animal:a.animals[0]});
 const result=E.chargeExpeditionAnimalExtension(a,a.missions[0],1);
 assert.equal(result.ok,false);
 assert.equal(result.reason,'insufficient_provisions');
 assert.equal(result.cost,0.5);
 assert.equal(result.available,0.49);
 assert.equal(JSON.stringify({food:a.food,mission:a.missions[0],animal:a.animals[0]}),before,
  'an unaffordable extension must not partially debit food or mutate persisted provision ledgers');
});
