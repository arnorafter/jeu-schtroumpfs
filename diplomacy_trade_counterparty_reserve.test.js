const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('autonomous trade must preserve the counterparty reserve as well as the proposer reserve',()=>{
  const proposer={faction:'blue',pop:15,food:0,wood:0,fibres:100,stone:0,med:0};
  const counterparty={faction:'black',pop:15,food:0,wood:12,fibres:0,stone:0,med:0};
  const world=E.createSharedWorld(551,'blue');
  world.contactsBy={blue:['black'],black:['blue'],girls:[]};
  world.aiRelations=[{a:'blue',b:'black',score:0,history:[],treaties:[],lastActionMonth:-1}];
  const rolls=[0.9,0.9,0.1];
  const result=E.advanceAIDiplomacy([proposer,counterparty],world,0,()=>rolls.shift()??0.9);
  assert.equal(result.actions.filter(x=>x.type==='trade').length,1,'the controlled scenario must execute the fibres-for-wood trade');
  assert.ok(counterparty.wood>=12,
    `counterparty timber reserve must remain at 12; actual stock was ${counterparty.wood}`);
});
