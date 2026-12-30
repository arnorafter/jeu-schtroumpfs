const test=require('node:test');
const assert=require('node:assert/strict');
const Engine=require('./engine.js');

function village(people){
  return {
    faction:'blue',pop:2,food:100,wood:100,health:100,security:80,
    monthIndex:1,people,animals:[],buildings:{}
  };
}

test('AI prefers the healthier resident when fatigue, role and skills are equal',()=>{
  const actor=village([
    {id:'less-healthy',name:'Moins robuste',role:'gardener',job:'rest',fatigue:20,health:95,skill:3},
    {id:'healthy',name:'Robuste',role:'gardener',job:'rest',fatigue:20,health:100,skill:3}
  ]);
  const jobs=Engine.allocateAI(actor);
  assert.equal(jobs.gardener,1);
  assert.equal(actor.people.find(p=>p.id==='healthy').job,'gardener');
  assert.equal(actor.people.find(p=>p.id==='less-healthy').job,'rest');
});

test('AI keeps fatigue priority ahead of the health tie-break',()=>{
  const actor=village([
    {id:'tired-healthy',role:'gardener',job:'rest',fatigue:45,health:100,skill:3},
    {id:'rested',role:'gardener',job:'rest',fatigue:10,health:75,skill:3}
  ]);
  Engine.allocateAI(actor);
  assert.equal(actor.people.find(p=>p.id==='rested').job,'gardener');
  assert.equal(actor.people.find(p=>p.id==='tired-healthy').job,'rest');
});

test('medical recovery preserves established AI allocation order instead of using health as a tie-break',()=>{
  function selected(healthA,healthB){
    const people=Array.from({length:25},(_,i)=>({
      id:'resident-'+i,role:i<2?'gardener':'ordinary',job:'rest',
      fatigue:0,health:100,skill:3,skills:{},traits:[]
    }));
    people[0].health=healthA;
    people[1].health=healthB;
    people[24].health=60;
    people[24].illnessMonths=4;
    const actor=village(people);
    actor.pop=25;
    actor.buildings={infirmary:1,garden:1};
    Engine.allocateAI(actor);
    return people.slice(0,2).find(p=>p.job==='gardener')?.id;
  }
  assert.equal(selected(75,100),selected(100,75));
});

test('AI keeps skill priority ahead of the health tie-break',()=>{
  const actor=village([
    {id:'skilled',name:'Très compétent',role:'gardener',job:'rest',fatigue:20,health:95,skill:5},
    {id:'healthier',name:'En meilleure santé',role:'gardener',job:'rest',fatigue:20,health:100,skill:1}
  ]);
  Engine.allocateAI(actor);
  assert.equal(actor.people.find(p=>p.id==='skilled').job,'gardener');
  assert.equal(actor.people.find(p=>p.id==='healthier').job,'rest');
});


test('AI keeps the healthy-resident tie-break when medical needs cannot be treated without an infirmary',()=>{
  const actor=village([
    {id:'less-healthy',name:'Moins robuste',role:'gardener',job:'rest',fatigue:20,health:75,skill:3},
    {id:'healthy',name:'Robuste',role:'gardener',job:'rest',fatigue:20,health:100,skill:3}
  ]);
  actor.buildings={};
  const jobs=Engine.allocateAI(actor);
  assert.equal(jobs.gardener,1);
  assert.equal(actor.people.find(p=>p.id==='healthy').job,'gardener',
    'without an infirmary, an untreated health issue must not disable the normal health tie-break');
  assert.equal(actor.people.find(p=>p.id==='less-healthy').job,'rest');
});

test('a sick resident away on a mission does not disable the normal health tie-break',()=>{
  const actor=village([
    {id:'less-healthy',name:'Moins robuste',role:'gardener',job:'rest',fatigue:20,health:95,skill:3},
    {id:'healthy',name:'Robuste',role:'gardener',job:'rest',fatigue:20,health:100,skill:3},
    {id:'mission-sick',name:'En expédition',role:'scout',job:'scout',fatigue:20,health:60,skill:3,missionId:'expedition-1',illnessMonths:4}
  ]);
  actor.pop=2;
  actor.buildings={infirmary:1};
  const jobs=Engine.allocateAI(actor);
  assert.equal(jobs.gardener,1);
  assert.equal(actor.people.find(p=>p.id==='healthy').job,'gardener',
    'a resident away on a mission cannot receive monthly care and must not reserve the healer slot');
  assert.equal(actor.people.find(p=>p.id==='less-healthy').job,'rest');
  assert.equal(actor.people.find(p=>p.id==='mission-sick').job,'scout');
});
