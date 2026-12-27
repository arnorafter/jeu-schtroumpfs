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
  assert.equal(actor.food,19.2);
});

test('animal care accepts identical canonical and legacy aliases on one animal',()=>{
  const actor={
    food:20,
    animals:[{id:'owl-same',animalId:'owl-same',species:'owl',available:true,health:90,trust:70,fatigue:10}]
  };
  const result=E.careAnimals(actor);
  assert.equal(result.fed,1);
  assert.equal(result.shortage,0);
  assert.equal(result.cost,0.5);
  assert.equal(actor.food,19.5);
  assert.notEqual(actor.animals[0].identityConflict,true);
  assert.equal(actor.animals[0].available,true);
  assert.equal(actor.animals[0].trust,72);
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

test('animal care restores an animal after its legacy identity collision is removed',()=>{
  const actor={
    food:20,
    animals:[
      {id:'owl-canonical',animalId:'legacy-shared',species:'owl',available:true,health:90,trust:70,fatigue:10},
      {id:'stork-canonical',animalId:'legacy-shared',species:'stork',available:true,health:90,trust:70,fatigue:10}
    ]
  };
  E.careAnimals(actor);
  assert.ok(actor.animals.every(animal=>animal.identityConflict===true));
  assert.ok(actor.animals.every(animal=>animal.available===false));

  actor.animals.pop();
  const result=E.careAnimals(actor);
  assert.equal(result.fed,1);
  assert.equal(result.shortage,0);
  assert.equal(result.cost,0.5);
  assert.equal(actor.food,19.5);
  assert.equal(actor.animals[0].identityConflict,false);
  assert.equal(actor.animals[0].available,true);
  assert.equal(actor.animals[0].trust,72);
});
