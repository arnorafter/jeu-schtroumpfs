const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('animal care quarantines every animal involved in a cross canonical/legacy identity collision',()=>{
  const actor={
    food:20,
    animals:[
      {id:'shared-identity',animalId:'legacy-one',species:'owl',available:true,health:90,trust:70,fatigue:10},
      {id:'canonical-two',animalId:'shared-identity',species:'squirrel',available:true,health:80,trust:60,fatigue:20},
      {id:'clean-third',animalId:'legacy-three',species:'stork',available:true,health:90,trust:70,fatigue:10}
    ]
  };
  const result=E.careAnimals(actor);
  assert.equal(actor.animals[0].identityConflict,true);
  assert.equal(actor.animals[1].identityConflict,true);
  assert.equal(actor.animals[0].available,false);
  assert.equal(actor.animals[1].available,false);
  assert.notEqual(actor.animals[2].identityConflict,true);
  assert.equal(result.fed,1);
  assert.equal(actor.food,19.5);
});

test('animals sharing a legacy alias are both quarantined during care',()=>{
  const actor={
    food:20,
    animals:[
      {id:'owl-a',animalId:'old-shared',species:'owl',available:true,health:90,trust:70,fatigue:10},
      {id:'owl-b',animalId:'old-shared',species:'owl',available:true,health:90,trust:70,fatigue:10}
    ]
  };
  const result=E.careAnimals(actor);
  assert.equal(result.fed,0);
  assert.ok(actor.animals.every(animal=>animal.identityConflict===true&&animal.available===false));
  assert.equal(actor.food,20);
});
