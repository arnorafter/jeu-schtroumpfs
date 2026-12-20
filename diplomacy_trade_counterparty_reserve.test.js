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

test('autonomous trade is refused when it would breach any counterparty resource reserve',()=>{
  const cases=[
    {label:'food',give:'med',receive:'food',a:{med:4},b:{food:18.75},reserve:18.75},
    {label:'wood',give:'fibres',receive:'wood',a:{fibres:100},b:{wood:12},reserve:12},
    {label:'fibres',give:'wood',receive:'fibres',a:{wood:16},b:{fibres:8},reserve:8},
    {label:'stone',give:'stone',receive:'wood',a:{stone:8},b:{wood:12},reserve:12},
    {label:'medicine',give:'food',receive:'med',a:{food:25},b:{med:2},reserve:2}
  ];
  for(const scenario of cases){
    const proposer={faction:'blue',pop:15,food:0,wood:0,fibres:0,stone:0,med:0,...scenario.a};
    const counterparty={faction:'black',pop:15,food:0,wood:0,fibres:0,stone:0,med:0,...scenario.b};
    const before=counterparty[scenario.receive];
    const result=E.advanceAIDiplomacy([proposer,counterparty],tradeWorld(),0,controlledRolls());
    assert.equal(result.actions.filter(x=>x.type==='trade').length,0,`${scenario.label} trade must be refused`);
    assert.equal(counterparty[scenario.receive],before,`${scenario.label} reserve must remain untouched`);
  }
});

test('autonomous trade remains possible when both parties retain their reserves',()=>{
  const proposer={faction:'blue',pop:15,food:0,wood:0,fibres:100,stone:0,med:0};
  const counterparty={faction:'black',pop:15,food:0,wood:22,fibres:0,stone:0,med:0};
  const result=E.advanceAIDiplomacy([proposer,counterparty],tradeWorld(),0,controlledRolls());
  assert.equal(result.actions.filter(x=>x.type==='trade').length,1);
  assert.equal(counterparty.wood,18);
  assert.equal(proposer.wood,4);
});
