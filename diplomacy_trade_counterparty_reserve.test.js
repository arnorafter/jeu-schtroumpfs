const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function tradeWorld(){
  const world=E.createSharedWorld(551,'blue');
  world.contactsBy={blue:['black'],black:['blue'],girls:[]};
  world.aiRelations=[{a:'blue',b:'black',score:0,history:[],treaties:[],lastActionMonth:-1}];
  return world;
}
function controlledRolls(){
  const rolls=[0.9,0.9,0.1];
  return ()=>rolls.shift()??0.9;
}

test('autonomous trade is refused when it would breach the counterparty timber reserve',()=>{
  const proposer={faction:'blue',pop:15,food:0,wood:0,fibres:100,stone:0,med:0};
  const counterparty={faction:'black',pop:15,food:0,wood:12,fibres:0,stone:0,med:0};
  const result=E.advanceAIDiplomacy([proposer,counterparty],tradeWorld(),0,controlledRolls());
  assert.equal(result.actions.filter(x=>x.type==='trade').length,0);
  assert.equal(counterparty.wood,12);
  assert.equal(proposer.wood,0);
});

test('autonomous trade remains possible when both parties retain their reserves',()=>{
  const proposer={faction:'blue',pop:15,food:0,wood:0,fibres:100,stone:0,med:0};
  const counterparty={faction:'black',pop:15,food:0,wood:16,fibres:0,stone:0,med:0};
  const result=E.advanceAIDiplomacy([proposer,counterparty],tradeWorld(),0,controlledRolls());
  assert.equal(result.actions.filter(x=>x.type==='trade').length,1);
  assert.equal(counterparty.wood,12);
  assert.equal(proposer.wood,4);
});
