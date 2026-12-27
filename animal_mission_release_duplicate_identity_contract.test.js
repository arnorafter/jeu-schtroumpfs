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
