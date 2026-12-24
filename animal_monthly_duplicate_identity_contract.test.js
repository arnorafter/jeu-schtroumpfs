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
