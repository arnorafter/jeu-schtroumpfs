const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('animal care normalizes invalid saved food balances before charging upkeep',()=>{
  for(const [label,food] of [['negative',-4],['NaN',NaN],['positive infinity',Infinity]]){
    const actor={food,animals:[{id:'owl-1',species:'owl',health:80,trust:50,fatigue:10}]};
    const result=E.careAnimals(actor);
    assert.equal(actor.food,0,label+' food balance');
    assert.deepEqual(result,{fed:0,shortage:1,cost:0,available:1},label+' care result');
    assert.equal(actor.animals[0].trust,44,label+' trust penalty');
    assert.equal(actor.animals[0].health,77,label+' health penalty');
  }
});

test('animal care keeps valid fractional food balances and species costs unchanged',()=>{
  const actor={food:0.75,animals:[{id:'owl-1',species:'owl',health:80,trust:50,fatigue:10}]};
  const result=E.careAnimals(actor);
  assert.deepEqual(result,{fed:1,shortage:0,cost:0.5,available:1});
  assert.equal(actor.food,0.25);
  assert.equal(actor.animals[0].trust,52);
  assert.equal(actor.animals[0].health,81);
});
