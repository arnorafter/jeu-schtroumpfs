const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');
const fs=require('node:fs');
const html=fs.readFileSync('./index.html','utf8');

test('mission reservation rejects a crew larger than the shared 60% cap without mutation',()=>{
 const actor={pop:2,people:[{id:'p1',job:'scout',health:100,fatigue:0},{id:'p2',job:'scout',health:100,fatigue:0}],missions:[],animals:[]};
 const before=JSON.stringify(actor);const result=E.reserveMissionTeam(actor,{id:'M1',team:[0,1]});
 assert.equal(result.ok,false);assert.equal(result.reason,'mission_work_cap');assert.equal(result.workCap,1);assert.equal(JSON.stringify(actor),before);
});
test('existing expedition members reduce remaining mission capacity',()=>{
 const actor={pop:5,people:[{id:'p1',job:'scout',health:100,fatigue:0,missionId:'M0'},{id:'p2',job:'scout',health:100,fatigue:0},{id:'p3',job:'scout',health:100,fatigue:0},{id:'p4',job:'rest',health:100,fatigue:0},{id:'p5',job:'rest',health:100,fatigue:0}],missions:[{id:'M0',team:[0]}],animals:[]};
 const before=JSON.stringify(actor);const result=E.reserveMissionTeam(actor,{id:'M1',team:[1,2,3]});
 assert.equal(result.ok,false);assert.equal(result.reason,'mission_work_cap');assert.equal(result.alreadyOnMission,1);assert.equal(JSON.stringify(actor),before);
});
test('player expedition UI limits the team to available 60% mission slots',()=>{
 const start=html.indexOf('function expedition(){');const end=html.indexOf('\\nfunction ',start+10);const body=html.slice(start,end<0?html.length:end);
 assert.match(body,/missionCap=Math\\.max\\(1,Math\\.floor\\(\\(Number\\(state\\.pop\\)\\|\\|state\\.people\\.length\\)\\*\\.6\\)\\)/);
 assert.match(body,/missionSlots=Math\\.max\\(0,missionCap-state\\.people\\.filter\\(p=>!!p\\.missionId\\)\\.length\\)/);
 assert.match(body,/scouts\\.slice\\(0,Math\\.min\\(2,missionSlots\\)\\)/);
});
