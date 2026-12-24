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
