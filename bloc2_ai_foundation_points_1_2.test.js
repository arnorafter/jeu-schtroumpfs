const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function village(faction='blue'){
  return {
    faction,pop:20,houses:12,food:180,wood:100,stone:50,fibres:60,med:10,
    health:100,security:55,tools:0,monthIndex:0,
    buildings:{garden:1,kitchen:1,warehouse:1},
    people:Array.from({length:20},(_,i)=>({
      id:faction+'-'+i,job:'rest',role:'ordinary',health:100,fatigue:0,skill:3,traits:[],skills:{}
    })),
    animals:[],missions:[],events:[]
  };
}

test('Bloc 2 point 1: each AI faction runs its own monthly economy and workforce cycle',()=>{
  for(const faction of ['blue','black','girls']){
    const actor=village(faction);
    const before={food:actor.food,wood:actor.wood,fibres:actor.fibres};
    for(let month=0;month<12;month++){
      actor.monthIndex=month+1;
      const jobs=E.allocateAI(actor);
      const result=E.monthly(actor,month,faction,jobs,true);
      assert.ok(result&&typeof result==='object');
      assert.ok(Object.entries(jobs).filter(([job])=>job!=='rest').reduce((sum,[,n])=>sum+n,0)<=Math.floor(actor.pop*.6));
      assert.ok(actor.people.every(p=>Number.isFinite(p.fatigue)&&p.fatigue>=0&&p.fatigue<=100));
    }
    assert.ok(actor.food!==before.food||actor.wood!==before.wood||actor.fibres!==before.fibres,
      faction+' must actually execute monthly production and consumption');
  }
});

test('Bloc 2 point 2: village priorities protect medical care and food before optional staffing',()=>{
  const actor=village('blue');
  actor.food=0;
  actor.health=70;
  actor.buildings={garden:1,infirmary:1,workshop:1,kitchen:1,warehouse:1};
  actor.people[0].health=60;
  actor.people[0].illnessMonths=2;
  const jobs=E.allocateAI(actor);
  assert.equal(jobs.healer,1,'medical need receives a worker when an infirmary exists');
  assert.ok(jobs.gardener>=1,'food shortage receives active food production');
  const active=Object.entries(jobs).filter(([job])=>job!=='rest').reduce((sum,[,n])=>sum+n,0);
  assert.ok(active<=Math.floor(actor.pop*.6),'all priorities share the existing workforce cap');
  assert.equal(jobs.artisan||0,0,'optional workshop staffing cannot displace urgent priorities');
});
