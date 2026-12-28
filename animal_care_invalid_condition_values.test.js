const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('animal care repairs non-finite persisted condition values before applying care',()=>{
  const actor={food:0.5,animals:[{
    id:'owl-corrupt',species:'owl',health:NaN,trust:Infinity,fatigue:NaN
  }]};
  const result=E.careAnimals(actor);
  assert.deepEqual(result,{fed:1,shortage:0,cost:0.5,available:1});
  assert.equal(actor.food,0);
  assert.equal(actor.animals[0].health,100);
  assert.equal(actor.animals[0].trust,52);
  assert.equal(actor.animals[0].fatigue,0);
  assert.equal(actor.animals[0].available,true);
});

test('animal care clamps finite out-of-range persisted condition values',()=>{
  const actor={food:0,animals:[{
    id:'owl-out-of-range',species:'owl',health:140,trust:-12,fatigue:140
  }]};
  const result=E.careAnimals(actor);
  assert.deepEqual(result,{fed:0,shortage:1,cost:0,available:0});
  assert.equal(actor.animals[0].health,97);
  assert.equal(actor.animals[0].trust,0);
  assert.equal(actor.animals[0].fatigue,100);
});
