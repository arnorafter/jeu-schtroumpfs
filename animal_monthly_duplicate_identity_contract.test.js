const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('monthly animal care quarantines duplicate identities without double-feeding',()=>{
  const actor={food:10,animals:[
    {id:'rabbit-1',species:'rabbit',health:80,trust:60,fatigue:10,available:true},
    {id:'rabbit-1',species:'rabbit',health:80,trust:60,fatigue:10,available:true},
    {id:'owl-1',species:'owl',health:80,trust:60,fatigue:10,available:true}
  ]};
  const result=E.careAnimals(actor);
  assert.equal(result.fed,1);
  assert.equal(result.cost,.5);
  assert.equal(actor.food,9.5);
  assert.equal(actor.animals[0].identityConflict,true);
  assert.equal(actor.animals[1].identityConflict,true);
  assert.equal(actor.animals[0].available,false);
  assert.equal(actor.animals[1].available,false);
  assert.equal(actor.animals[2].trust,62);
});

test('animal with repaired unique identity can return to normal care',()=>{
  const animal={id:'fox-1',species:'rabbit',health:80,trust:60,fatigue:10,available:false,identityConflict:true};
  const actor={food:2,animals:[animal]};
  const result=E.careAnimals(actor);
  assert.equal(result.fed,1);
  assert.equal(animal.identityConflict,false);
  assert.equal(animal.available,true);
});

test('monthly animal care quarantines canonical-to-legacy alias collisions before feeding either record',()=>{
  const actor={food:10,animals:[
    {id:'canonical-squirrel',animalId:'shared-legacy-identity',species:'squirrel',health:80,trust:60,fatigue:10,available:true},
    {id:'shared-legacy-identity',animalId:'legacy-stork',species:'stork',health:70,trust:55,fatigue:20,available:true},
    {id:'unique-owl',species:'owl',health:80,trust:60,fatigue:10,available:true}
  ]};
  const conflictedBefore=actor.animals.slice(0,2).map(animal=>({
    health:animal.health,trust:animal.trust,fatigue:animal.fatigue
  }));

  const result=E.careAnimals(actor);

  assert.deepEqual(result,{fed:1,shortage:0,cost:.5,available:1});
  assert.equal(actor.food,9.5);
  for(let i=0;i<2;i++){
    assert.equal(actor.animals[i].identityConflict,true);
    assert.equal(actor.animals[i].available,false);
    assert.deepEqual({
      health:actor.animals[i].health,
      trust:actor.animals[i].trust,
      fatigue:actor.animals[i].fatigue
    },conflictedBefore[i],'ambiguous companions are quarantined without receiving care');
  }
  assert.equal(actor.animals[2].trust,62);
  assert.equal(actor.animals[2].health,81);
});

test('monthly animal care repairs corrupt food balances before feeding and never grants free care',()=>{
  for(const food of [Number.POSITIVE_INFINITY,Number.NaN,-2]){
    const animal={id:'owl-corrupt-food',species:'owl',health:80,trust:60,fatigue:10,available:true};
    const actor={food,animals:[animal]};
    const result=E.careAnimals(actor);
    assert.deepEqual(result,{fed:0,shortage:1,cost:0,available:1});
    assert.equal(actor.food,0);
    assert.equal(animal.health,77);
    assert.equal(animal.trust,54);
    assert.equal(animal.fatigue,15);
  }
});
