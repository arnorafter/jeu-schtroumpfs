const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function village(faction,monthIndex,wood=20,security=55,food=145){
  const people=Array.from({length:15},(_,i)=>({id:`${faction}-${i+1}`,name:`Habitant ${i+1}`,job:'rest',role:'ordinary',health:100,fatigue:0,skill:2,skills:{},traits:[]}));
  return {faction,pop:15,monthIndex,wood,fibres:35,food,health:100,security,morale:75,people,animals:[],
    buildings:{garden:1,kitchen:1,warehouse:1,infirmary:1,watch:1,workshop:1},missions:[]};
}

test('blue and girls reserve one guard slot in autumn when timber is low and food is safe',()=>{
  for(const faction of ['blue','girls']){
    const actor=village(faction,7);
    const jobs=E.allocateAI(actor);
    assert.equal(jobs.guard||0,1);
    assert.equal(jobs.builder||0,2);
    assert.equal(jobs.gatherer||0,2);
    assert.equal(jobs.gardener||0,4);
  }
});

test('autumn timber guard does not add a second guard when one is already assigned',()=>{
  const actor=village('blue',7,20,55,145);
  actor.pop=20;
  actor.people=Array.from({length:20},(_,i)=>({id:`blue-large-${i+1}`,name:`Habitant ${i+1}`,job:'rest',role:'ordinary',health:100,fatigue:0,skill:2,skills:{},traits:[]}));
  const jobs=E.allocateAI(actor);
  assert.equal(jobs.guard||0,1);
  assert.equal(jobs.gatherer||0,4);
});

test('autumn timber guard does not override food safety or higher security',()=>{
  const foodPressure=village('blue',7,20,55,10);
  const secureVillage=village('blue',7,20,80,145);
  assert.equal(E.allocateAI(foodPressure).guard||0,0);
  assert.equal(E.allocateAI(secureVillage).guard||0,0);
});

test('season-independent allocation and black gatherer-led timber advantage remain unchanged',()=>{
  const springBlue=village('blue',1);
  const autumnBlack=village('black',7);
  const springJobs=E.allocateAI(springBlue);
  const blackJobs=E.allocateAI(autumnBlack);
  assert.equal(springJobs.guard||0,0);
  assert.equal(blackJobs.guard||0,1);
  assert.equal(blackJobs.gatherer||0,3);
  assert.equal(blackJobs.builder||0,0);
});

test('autumn timber guard provides real storm protection after the monthly allocation',()=>{
  const actor=village('blue',7);
  const jobs=E.allocateAI(actor);
  const month=E.monthly(actor,6,'blue',jobs,true);
  assert.equal(month.activeJobCounts.guard,1);
  assert.ok(month.services.watch>=0.5);
  actor.wood=20;actor.fibres=20;
  const impact=E.applyWeatherImpact(actor,'storm',()=>0.5);
  assert.equal(impact.guarded,true);
  assert.equal(impact.stockLoss.wood,1);
  assert.equal(impact.stockLoss.fibres,0);
});
