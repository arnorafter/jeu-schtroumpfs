const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');

const html=fs.readFileSync('index.html','utf8');
const start=html.indexOf('function nextMonth(){');
const end=html.indexOf('\nfunction ',start+1);
assert.ok(start>=0&&end>start,'monthly advancement handler must exist');
const handler=html.slice(start,end);

test('player animal care runs exactly once after monthly economy and before mission advancement',()=>{
 const economy=handler.indexOf('monthlyEconomy(state,state.faction,currentMonth,false)');
 const care=handler.indexOf('window.SmurfEngine.careAnimals(state)');
 const missions=handler.indexOf('advanceMissions()');
 assert.ok(economy>=0&&care>economy&&missions>care);
 assert.equal((handler.match(/careAnimals\(state\)/g)||[]).length,1);
});

test('each AI faction receives one monthly animal-care pass after its economy and before mission advancement',()=>{
 const economy=handler.indexOf('monthlyEconomy(a,a.faction,currentMonth,true)');
 const care=handler.indexOf('window.SmurfEngine.careAnimals(a)');
 const missions=handler.indexOf('window.SmurfEngine.advanceAIMissions(a');
 assert.ok(economy>=0&&care>economy&&missions>care);
 assert.equal((handler.match(/careAnimals\(a\)/g)||[]).length,1);
});
