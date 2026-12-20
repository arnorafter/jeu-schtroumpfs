const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function village(faction,wood,fibres=40){
  const people=Array.from({length:15},(_,i)=>({id:`${faction}-${i+1}`,name:`Habitant ${i+1}`,job:'rest',role:'ordinary',health:100,fatigue:0,skill:2,skills:{},traits:[]}));
  return {faction,pop:15,food:145,wood,fibres,stone:28,med:24,health:100,security:55,morale:75,people,missions:[],buildings:{}};
}
function controlledRandom(){const values=[0.5,0.5,0];let index=0;return ()=>values[index++]??0.5;}

test('AI trade must not export girls timber below their existing operational safety reserve',()=>{
  const blue=village('blue',60,40);
  const girls=village('girls',20,40);
  const world=E.createSharedWorld(20261220,'blue');
  world.contactsBy.blue=['girls'];
  world.contactsBy.girls=['blue'];
  const result=E.advanceAIDiplomacy([blue,girls],world,0,controlledRandom());
  const girlsExportedWood=result.actions.some(a=>a.type==='trade'&&a.receive==='wood'&&a.receiveFaction==='girls');
  assert.equal(girlsExportedWood,false,'girls must not export timber while below their 37.5-wood operational reserve');
  const blueSentWood=result.actions.some(a=>a.type==='trade'&&a.give==='wood'&&a.giveFaction==='blue'&&a.receiveFaction==='girls');
  assert.equal(blueSentWood,true,'the trade may instead flow toward the village with the timber shortage');
  assert.equal(girls.wood,24);
  assert.equal(blue.wood,56);
});

test('black village uses its lower operational timber reserve of 18 in AI trade',()=>{
  const blue=village('blue',60,40);
  const black=village('black',15,40);
  const world=E.createSharedWorld(20261222,'blue');
  world.contactsBy.blue=['black'];world.contactsBy.black=['blue'];
  const result=E.advanceAIDiplomacy([blue,black],world,0,controlledRandom());
  const blackExportedWood=result.actions.some(a=>a.type==='trade'&&a.receive==='wood'&&a.receiveFaction==='black');
  assert.equal(blackExportedWood,false,'black village must keep at least 18 wood');
  const blueSentWood=result.actions.some(a=>a.type==='trade'&&a.give==='wood'&&a.giveFaction==='blue'&&a.receiveFaction==='black');
  assert.equal(blueSentWood,true);
  assert.equal(black.wood,19);
  assert.equal(blue.wood,56);
});

test('AI trade keeps the hard timber reserve of 12 and the faction-specific operational reserve',()=>{
  const blue=village('blue',40,40);
  const girls=village('girls',38,40);
  const world=E.createSharedWorld(20261221,'blue');
  world.contactsBy.blue=['girls'];world.contactsBy.girls=['blue'];
  const result=E.advanceAIDiplomacy([blue,girls],world,0,controlledRandom());
  const girlsExportedWood=result.actions.some(a=>a.type==='trade'&&a.receive==='wood'&&a.receiveFaction==='girls');
  assert.equal(girlsExportedWood,false,'a 4-wood contribution would leave 34, below 37.5');
  assert.ok(girls.wood>=38);
});
