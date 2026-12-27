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
    {id:'less-healthy',name:'Moins robuste',role:'gardener',job:'rest',fatigue:20,health:75,skill:3},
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
