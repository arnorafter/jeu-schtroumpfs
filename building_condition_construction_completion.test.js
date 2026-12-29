const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');

const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');

test('player construction completion initializes a newly built structure immediately',()=>{
 const start=html.indexOf('function advanceConstruction(monthResult){');
 const end=html.indexOf('\nfunction nextMonth(){',start);
 assert.ok(start>=0&&end>start,'player construction helper must exist');
 const helper=html.slice(start,end);
 const level=helper.indexOf('state.buildings[c.id]=');
 const condition=helper.indexOf('state.buildingCondition[c.id]=100');
 const finish=helper.indexOf('state.construction=null');
 assert.ok(level>=0&&condition>level&&finish>condition,
  'building level, initial condition and construction closure must happen in that order');
 assert.match(helper,/hasOwnProperty\.call\(state\.buildingCondition,c\.id\)/,
  'an explicit existing condition must not be overwritten');
});

test('player and AI use the same full-condition default for newly completed buildings',()=>{
 const start=html.indexOf('function advanceConstruction(monthResult){');
 const end=html.indexOf('\nfunction nextMonth(){',start);
 const player=html.slice(start,end);
 assert.match(player,/state\.buildingCondition\[c\.id\]=100/);
 const engine=fs.readFileSync(path.join(__dirname,'engine.js'),'utf8');
 const aiStart=engine.indexOf('function advanceAIConstruction(actor,activeBuilders=0){');
 const aiEnd=engine.indexOf('\n  function availableExpeditionScouts',aiStart);
 assert.ok(aiStart>=0&&aiEnd>aiStart,'AI construction engine function must exist');
 const ai=engine.slice(aiStart,aiEnd);
 assert.match(ai,/condition\[c\.id\]=100/);
});
