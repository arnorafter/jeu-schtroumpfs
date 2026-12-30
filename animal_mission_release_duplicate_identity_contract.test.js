const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('duplicate animal identities cannot release an arbitrary mission reservation',()=>{
  const actor={
    animals:[
      {id:'owl-1',species:'owl',available:false,health:90,trust:70,fatigue:10,missionId:'M1'},
      {id:'owl-1',species:'owl',available:false,health:95,trust:80,fatigue:5,missionId:null}
    ],
    missions:[{id:'M1',animalId:'owl-1'}]
  };
  const before=JSON.stringify(actor);
  const result=E.releaseAnimalFromMission(actor,'owl-1');
  assert.equal(result,null);
  assert.equal(JSON.stringify(actor),before);
});

test('unique animal release clears its reservation and applies return fatigue',()=>{
  const actor={
    animals:[{id:'squirrel-1',species:'squirrel',available:false,health:90,trust:70,fatigue:10,missionId:'M2'}],
    missions:[{id:'M2',animalId:'squirrel-1'}]
  };
  const result=E.releaseAnimalFromMission(actor,'squirrel-1');
  assert.equal(result,actor.animals[0]);
  assert.equal(result.missionId,null);
  assert.equal(result.fatigue,22);
  assert.equal(result.available,true);
  assert.equal(actor.missions[0].animalId,null);
});

test('legacy animal alias releases its unique canonical reservation safely',()=>{
  const actor={
    animals:[{id:'owl-canonical',animalId:'owl-legacy',species:'owl',available:false,health:90,trust:70,fatigue:10,missionId:'M3'}],
    missions:[{id:'M3',animalId:'owl-legacy'}]
  };
  const result=E.releaseAnimalFromMission(actor,'owl-legacy');
  assert.equal(result,actor.animals[0]);
  assert.equal(result.missionId,null);
  assert.equal(result.fatigue,22);
  assert.equal(result.available,true);
  assert.equal(actor.missions[0].animalId,null);
});


test('legacy mission with a missing animalId safely releases its single orphaned companion',()=>{
  const actor={
    animals:[{id:'owl-orphan',species:'owl',available:false,health:90,trust:70,fatigue:10,missionId:'M4'}],
    missions:[{id:'M4'}]
  };
  const result=E.releaseMissionAnimal(actor,'M4',null);
  assert.equal(result,actor.animals[0]);
  assert.equal(result.missionId,null);
  assert.equal(result.fatigue,22);
  assert.equal(result.available,true);
});

test('ambiguous orphaned companion reservations are preserved rather than released by array order',()=>{
  const actor={
    animals:[
      {id:'owl-orphan-a',species:'owl',available:false,health:90,trust:70,fatigue:10,missionId:'M5'},
      {id:'owl-orphan-b',species:'owl',available:false,health:90,trust:70,fatigue:10,missionId:'M5'}
    ],
    missions:[{id:'M5'}]
  };
  const before=JSON.stringify(actor);
  assert.equal(E.releaseMissionAnimal(actor,'M5',null),null);
  assert.equal(JSON.stringify(actor),before);
});

test('missing animalId does not override a conflicting explicit mission animal identity',()=>{
  const actor={
    animals:[{id:'owl-orphan',species:'owl',available:false,health:90,trust:70,fatigue:10,missionId:'M6'}],
    missions:[{id:'M6',animalId:'another-animal'}]
  };
  const before=JSON.stringify(actor);
  assert.equal(E.releaseMissionAnimal(actor,'M6',null),null);
  assert.equal(JSON.stringify(actor),before);
});


test('animal release normalizes a legacy numeric-string fatigue before applying return fatigue',()=>{
  const animal={id:'legacy-fatigue-owl',species:'owl',available:false,health:90,trust:70,fatigue:'10',missionId:'M12'};
  const actor={animals:[animal],missions:[{id:'M12',animalId:'legacy-fatigue-owl'}]};
  const result=E.releaseAnimalFromMission(actor,'legacy-fatigue-owl');
  assert.equal(result,animal);
  assert.equal(animal.fatigue,22);
  assert.equal(animal.missionId,null);
  assert.equal(animal.available,true);
  assert.equal(actor.missions[0].animalId,null);
});

test('animal release repairs non-finite legacy fatigue before applying return fatigue',()=>{
  for(const fatigue of [Number.POSITIVE_INFINITY,Number.NaN]){
    const animal={id:'corrupt-fatigue-owl',species:'owl',available:false,health:90,trust:70,fatigue,missionId:'M13'};
    const actor={animals:[animal],missions:[{id:'M13',animalId:'corrupt-fatigue-owl'}]};
    const result=E.releaseAnimalFromMission(actor,'corrupt-fatigue-owl');
    assert.equal(result,animal);
    assert.equal(animal.fatigue,12);
    assert.equal(animal.missionId,null);
    assert.equal(animal.available,true);
    assert.equal(actor.missions[0].animalId,null);
  }
});

test('mission-scoped legacy release normalizes non-finite fatigue consistently',()=>{
  for(const fatigue of [Number.POSITIVE_INFINITY,Number.NEGATIVE_INFINITY,Number.NaN]){
    const animal={id:'legacy-mission-fatigue',species:'owl',available:false,health:90,trust:70,fatigue,missionId:'M14'};
    const actor={animals:[animal],missions:[{id:'M14',animalId:null}]};
    const result=E.releaseMissionAnimal(actor,'M14',null);
    assert.equal(result,animal);
    assert.equal(animal.fatigue,12);
    assert.equal(animal.missionId,null);
    assert.equal(animal.available,true);
  }
});
