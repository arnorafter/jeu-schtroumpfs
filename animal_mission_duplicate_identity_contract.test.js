const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('duplicate animal identities cannot be reserved by a mission',()=>{
  const actor={
    animals:[
      {id:'owl-1',species:'owl',available:true,health:100,trust:80,fatigue:0},
      {id:'owl-1',species:'owl',available:true,health:100,trust:80,fatigue:0}
    ],
    missions:[{id:'M1',animalId:null}]
  };
  const before=JSON.stringify(actor);
  const result=E.assignAnimalToMission(actor,'owl-1','M1');
  assert.equal(result.ok,false);
  assert.equal(result.reason,'duplicate_identity');
  assert.equal(JSON.stringify(actor),before);
});

test('unique animal identity remains reservable',()=>{
  const actor={
    animals:[{id:'squirrel-1',species:'squirrel',available:true,health:100,trust:80,fatigue:0}],
    missions:[{id:'M2',animalId:null}]
  };
  const result=E.assignAnimalToMission(actor,'squirrel-1','M2');
  assert.equal(result.ok,true);
  assert.equal(actor.animals[0].missionId,'M2');
  assert.equal(actor.missions[0].animalId,'squirrel-1');
});


test('stale quarantined animal identity cannot be reserved before monthly normalization',()=>{
  const animal={id:'owl-stale',species:'owl',available:true,health:100,trust:80,fatigue:0,identityConflict:true};
  const actor={animals:[animal],missions:[{id:'M3',animalId:null}]};
  const result=E.assignAnimalToMission(actor,'owl-stale','M3');
  assert.equal(result.ok,false);
  assert.equal(result.reason,'duplicate_identity');
  assert.equal(animal.missionId,undefined);
  assert.equal(actor.missions[0].animalId,null);
});

test('AI animal selection excludes a stale quarantined identity',()=>{
  const actor={animals:[
    {id:'owl-stale',species:'owl',available:true,health:100,trust:90,fatigue:0,identityConflict:true},
    {id:'squirrel-clean',species:'squirrel',available:true,health:90,trust:70,fatigue:5}
  ]};
  assert.equal(E.chooseAIAnimal(actor).id,'squirrel-clean');
});

test('a quarantined animal cannot be released from a mission by direct identity lookup',()=>{
  const animal={id:'owl-release-conflict',missionId:'M4',available:false,health:90,trust:80,fatigue:20,identityConflict:true};
  const mission={id:'M4',animalId:'owl-release-conflict'};
  const actor={animals:[animal],missions:[mission]};
  const before=JSON.stringify(actor);
  assert.equal(E.releaseAnimalFromMission(actor,'owl-release-conflict'),null);
  assert.equal(JSON.stringify(actor),before);
});

test('duplicate animal identities cannot release or mutate either mission record',()=>{
  const actor={
    animals:[
      {id:'duplicate-release',missionId:'M5',available:false,health:90,trust:80,fatigue:20},
      {id:'duplicate-release',missionId:'M6',available:false,health:70,trust:60,fatigue:40}
    ],
    missions:[
      {id:'M5',animalId:'duplicate-release'},
      {id:'M6',animalId:'duplicate-release'}
    ]
  };
  const before=JSON.stringify(actor);
  assert.equal(E.releaseAnimalFromMission(actor,'duplicate-release'),null);
  assert.equal(JSON.stringify(actor),before);
});


test('animals without a stable identity cannot be assigned to or released from missions',()=>{
  const animal={species:'owl',available:true,health:100,trust:80,fatigue:0};
  const mission={id:'M7',animalId:null};
  const actor={animals:[animal],missions:[mission]};
  const before=JSON.stringify(actor);
  assert.deepEqual(E.assignAnimalToMission(actor,undefined,'M7'),{ok:false,reason:'invalid_identity'});
  assert.deepEqual(E.assignAnimalToMission(actor,'','M7'),{ok:false,reason:'invalid_identity'});
  assert.equal(E.releaseAnimalFromMission(actor,undefined),null);
  assert.equal(E.releaseAnimalFromMission(actor,''),null);
  assert.equal(JSON.stringify(actor),before);
});

test('unidentified animals cannot be reserved through the literal undefined identity',()=>{
  const animal={species:'owl',available:true,health:100,trust:80,fatigue:0};
  const actor={animals:[animal],missions:[{id:'M8',animalId:null}]};
  const before=JSON.stringify(actor);
  assert.deepEqual(E.assignAnimalToMission(actor,'undefined','M8'),{ok:false,reason:'unavailable'});
  assert.equal(JSON.stringify(actor),before);
});

test('legacy animalId identity remains reservable when id is absent',()=>{
  const animal={animalId:'legacy-owl-1',species:'owl',available:true,health:100,trust:80,fatigue:0};
  const actor={animals:[animal],missions:[{id:'M9',animalId:null}]};
  const result=E.assignAnimalToMission(actor,animal.id??animal.animalId,'M9');
  assert.equal(result.ok,true);
  assert.equal(animal.missionId,'M9');
  assert.equal(actor.missions[0].animalId,'legacy-owl-1');
});

test('legacy animalId identity remains releasable when id is absent',()=>{
  const animal={animalId:'legacy-owl-return',species:'owl',available:false,health:90,trust:70,fatigue:10,missionId:'M10'};
  const actor={animals:[animal],missions:[{id:'M10',animalId:'legacy-owl-return'}]};
  const result=E.releaseAnimalFromMission(actor,'legacy-owl-return');
  assert.equal(result,animal);
  assert.equal(animal.missionId,null);
  assert.equal(animal.available,true);
  assert.equal(actor.missions[0].animalId,null);
  assert.equal(animal.fatigue,22);
});

test('reservation and release accept either stable alias while preserving the canonical id',()=>{
  const animal={id:'canonical-owl',animalId:'legacy-owl',species:'owl',available:true,health:100,trust:80,fatigue:0};
  const actor={animals:[animal],missions:[{id:'M11',animalId:null}]};
  const assigned=E.assignAnimalToMission(actor,'legacy-owl','M11');
  assert.equal(assigned.ok,true);
  assert.equal(actor.missions[0].animalId,'canonical-owl');
  assert.equal(E.releaseAnimalFromMission(actor,'legacy-owl'),animal);
  assert.equal(animal.missionId,null);
  assert.equal(actor.missions[0].animalId,null);
});


test('legacy alias shared by multiple animals is never migrated to an arbitrary mission owner',()=>{
  const state={
    faction:'blue',
    people:[],
    animals:[
      {id:'owl-canonical-1',animalId:'owl-legacy-shared',species:'owl',available:false,health:90,trust:75,fatigue:10,missionId:'M-ambiguous'},
      {id:'owl-canonical-2',animalId:'owl-legacy-shared',species:'owl',available:false,health:80,trust:65,fatigue:15,missionId:'M-ambiguous'}
    ],
    missions:[{id:'M-ambiguous',team:[],animalId:null}],
    ai:[]
  };
  const parsed=E.parseSaveState(JSON.stringify(state));
  assert.equal(parsed.ok,false);
  assert.equal(parsed.reason,'invalid_workforce_reservations');
  assert.ok(parsed.issues.some(issue=>issue.code==='orphan_animal_reservation'));
});

test('mission-side legacy alias shared by multiple animals is not rewritten by array order',()=>{
  const state={
    faction:'blue',
    people:[],
    animals:[
      {id:'owl-canonical-a',animalId:'owl-legacy-duplicate',species:'owl',available:false,health:90,trust:75,fatigue:10,missionId:null},
      {id:'owl-canonical-b',animalId:'owl-legacy-duplicate',species:'owl',available:false,health:80,trust:65,fatigue:15,missionId:null}
    ],
    missions:[{id:'M-ambiguous-side',team:[],animalId:'owl-legacy-duplicate'}],
    ai:[]
  };
  const parsed=E.parseSaveState(JSON.stringify(state));
  assert.equal(parsed.ok,false);
  assert.equal(parsed.reason,'invalid_workforce_reservations');
  assert.ok(parsed.issues.some(issue=>issue.code==='orphan_animal_reservation'));
});
