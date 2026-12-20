const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function village(faction,monthIndex,wood=20,security=55,food=145){
  const people=Array.from({length:15},(_,i)=>({id:faction+'-'+(i+1),name:'Habitant '+(i+1),job:'rest',role:'ordinary',health:100,fatigue:0,skill:2,skills:{},traits:[]}));
  return {faction,pop:15,monthIndex,wood,fibres:35,food,health:100,security,morale:75,people,animals:[],
    buildings:{garden:1,kitchen:1,warehouse:1,infirmary:1,watch:1,workshop:1},missions:[]};
}

test('blue and girls move one gatherer to guard in autumn when timber is low and food is safe',()=>{
  for(const faction of ['blue','girls']){
    const spring=E.allocateAI(village(faction,1));
    const autumn=E.allocateAI(village(faction,7));
    assert.equal(spring.guard||0,0);
    assert.equal(autumn.guard||0,1);
    assert.equal(autumn.gardener||0,4);
    assert.equal(autumn.gatherer||0,2);
    assert.equal(autumn.builder||0,2);
  }
});

test('a guard is assigned through the normal priority when the work cap leaves a slot',()=>{
  const actor=village('blue',7,20,55,145);
  actor.pop=20;
  actor.people=Array.from({length:20},(_,i)=>({id:'blue-large-'+(i+1),name:'Habitant '+(i+1),job:'rest',role:'ordinary',health:100,fatigue:0,skill:2,skills:{},traits:[]}));
  const jobs=E.allocateAI(actor);
  assert.equal(jobs.guard||0,1);
  assert.equal(jobs.gatherer||0,4);
});

test('allocation does not add a guard when food safety or higher security prevents it',()=>{
  const foodPressure=village('blue',7,20,55,10);
  const secureVillage=village('blue',7,20,80,145);
  assert.equal(E.allocateAI(foodPressure).guard||0,0);
  assert.equal(E.allocateAI(secureVillage).guard||0,0);
});

test('black village retains its existing gatherer-led timber allocation',()=>{
  const autumnBlack=village('black',7);
  const blackJobs=E.allocateAI(autumnBlack);
  assert.equal(blackJobs.guard||0,1);
  assert.equal(blackJobs.gatherer||0,3);
  assert.equal(blackJobs.builder||0,0);
});
