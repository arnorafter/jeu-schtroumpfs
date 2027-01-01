const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('building maintenance charges only whole non-negative finite building counts',()=>{
 const actor={
  houses:2.9,
  buildings:{
   garden:1.8,
   kitchen:-2,
   warehouse:Infinity,
   workshop:0.9,
   infirmary:'2',
   watch:1.9
  }
 };
 const before=JSON.stringify(actor,(key,value)=>value===Infinity?'Infinity':value);
 const cost=E.maintenance(actor);
 assert.deepEqual(cost,{wood:0.6,fibres:0.06});
 assert.equal(JSON.stringify(actor,(key,value)=>value===Infinity?'Infinity':value),before,
  'maintenance calculation must not rewrite saved building quantities');
});

test('missing and non-numeric building counts do not create maintenance charges',()=>{
 const actor={buildings:{garden:null,kitchen:'not-a-number',warehouse:NaN,workshop:{count:4}}};
 assert.deepEqual(E.maintenance(actor),{wood:0,fibres:0});
});
