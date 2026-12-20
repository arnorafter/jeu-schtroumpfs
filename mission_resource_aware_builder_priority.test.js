const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function village(faction,wood,missionWorkers=0,food=145){
  const people=Array.from({length:15},(_,i)=>({
    id:`${faction}-${i+1}`,name:`Habitant ${i+1}`,job:'rest',
    role:'ordinary',health:100,fatigue:0,skill:2,skills:{},traits:[]
  }));
  for(let i=0;i<missionWorkers;i++){
    people[i].missionId=`M${Math.floor(i/2)+1}`;
    people[i].job='rest';
  }
  return {
    faction,pop:15,people,wood,fibres:35,food,health:100,morale:75,
    buildings:{garden:1,kitchen:1,warehouse:1,infirmary:1,watch:1,workshop:1},
    animals:[],missions:missionWorkers?[{id:'M1',team:Array.from({length:missionWorkers},(_,i)=>i)}]:[]
  };
}

test('blue and girls reserve builder slots when timber is below the existing safe threshold, even during expeditions',()=>{
  for(const faction of ['blue','girls']){
    const actor=village(faction,20,2,145);
    const jobs=E.allocateAI(actor);
    assert.equal(jobs.gardener,4, faction+' keeps the planned gardener team');
    assert.equal(jobs.builder||0,2, faction+' must retain the existing two-builder timber response');
    assert.ok(jobs.gatherer>=1, faction+' keeps at least one gatherer');
    assert.equal(Object.entries(jobs).filter(([job])=>job!=='rest').reduce((a,[,count])=>a+count,0),7, faction+' respects the seven local work slots');
  }
});

test('black village keeps its existing gatherer-led timber advantage',()=>{
  const actor=village('black',20,2,145);
  const jobs=E.allocateAI(actor);
  assert.equal(jobs.builder||0,0);
  assert.ok(jobs.gatherer>=3);
});

test('food pressure still reduces the second builder target before timber priority',()=>{
  const actor=village('blue',20,2,10);
  const jobs=E.allocateAI(actor);
  assert.equal(jobs.builder||0,1);
  assert.ok(jobs.gardener>=4);
});
