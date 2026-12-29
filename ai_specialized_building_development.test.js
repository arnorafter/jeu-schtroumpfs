const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function village(overrides={}) {
  return {
    faction:'black', pop:15, houses:8, food:60, wood:30, stone:12, fibres:12,
    tools:2, health:100, security:50, buildings:{garden:1,kitchen:1,warehouse:1},
    people:Array.from({length:15},(_,i)=>({
      id:`P${i+1}`,name:`Habitant ${i+1}`,role:'ordinary',job:'rest',
      skill:2,fatigue:0,health:100,skills:{artisanat:4,agriculture:4,observation:4}
    })),
    ...overrides
  };
}

test('AI settlement starts its workshop with the same validated cost and duration as the player',()=>{
  const a=village();
  const result=E.startAIConstruction(a);
  assert.equal(result.started,true);
  assert.equal(result.id,'workshop');
  assert.deepEqual(result.cost,{wood:8,stone:4,fibres:0});
  assert.equal(result.duration,3);
  assert.deepEqual([a.wood,a.stone,a.fibres],[22,8,12]);
  assert.deepEqual(a.construction,{id:'workshop',name:'Atelier',remaining:3,total:3});
});

test('AI workshop construction pauses without one active builder and completes after three builder months',()=>{
  const a=village();
  E.startAIConstruction(a);
  const paused=E.advanceAIConstruction(a,0);
  assert.equal(paused.reason,'builders_required');
  assert.equal(a.construction.remaining,3);
  assert.equal(E.advanceAIConstruction(a,1).remaining,2);
  assert.equal(E.advanceAIConstruction(a,1).remaining,1);
  const done=E.advanceAIConstruction(a,1);
  assert.equal(done.completed,true);
  assert.equal(a.buildings.workshop,1);
  assert.deepEqual(a.buildingCondition,{workshop:100},'completed AI buildings enter play at full condition immediately');
  assert.equal(a.construction,null);
});

test('AI house construction retains its two-builder gate and exact housing increase',()=>{
  const a=village({pop:16,food:60,buildings:{garden:1,kitchen:1,warehouse:1,workshop:1},tools:20});
  const started=E.startAIConstruction(a);
  assert.equal(started.id,'house');
  assert.equal(E.advanceAIConstruction(a,1).reason,'builders_required');
  assert.equal(E.advanceAIConstruction(a,2).remaining,1);
  assert.equal(E.advanceAIConstruction(a,2).completed,true);
  assert.equal(a.houses,9);
});

test('AI builds an infirmary only when medical need exists and resources cover its cost',()=>{
  const a=village({people:village().people.map((p,i)=>i===0?{...p,injuryMonths:3}:p)});
  const started=E.startAIConstruction(a);
  assert.equal(started.id,'infirmary');
  assert.deepEqual(started.cost,{wood:7,stone:0,fibres:3});
  assert.deepEqual([a.wood,a.fibres],[23,9]);
  assert.equal(E.advanceAIConstruction(a,1).remaining,2);
});

test('AI watchtower responds to low security and never spends materials it does not have',()=>{
  const a=village({security:35,buildings:{garden:1,kitchen:1,warehouse:1,workshop:1}});
  a.wood=5;
  const blocked=E.startAIConstruction(a);
  assert.equal(blocked.started,false);
  assert.deepEqual([a.wood,a.stone],[5,12]);
  a.wood=6;
  const started=E.startAIConstruction(a);
  assert.equal(started.id,'watch');
  assert.deepEqual([a.wood,a.stone],[0,7]);
  assert.equal(E.advanceAIConstruction(a,1).remaining,1);
  assert.equal(E.advanceAIConstruction(a,1).completed,true);
  assert.equal(a.buildings.watch,1);
  assert.equal(a.buildingCondition.watch,100);
});

test('AI artisans are assigned to an existing workshop and produce tools through monthly economy',()=>{
  const a=village({buildings:{garden:1,kitchen:1,warehouse:1,workshop:1},tools:0});
  const jobs=E.allocateAI(a);
  assert.equal(jobs.artisan,1);
  const result=E.monthly(a,0,'black',jobs,true);
  assert.ok(result.toolProd>0);
  assert.ok(a.tools>0);
  assert.equal(result.services.workshop,1);
});

test('AI does not start a second construction while one is already active',()=>{
  const a=village({construction:{id:'workshop',name:'Atelier',remaining:2,total:3}});
  const result=E.startAIConstruction(a);
  assert.equal(result.reason,'construction_active');
  assert.equal(a.wood,30);
});


test('AI building completion preserves an explicit pre-existing condition record',()=>{
 const a=village({construction:{id:'workshop',name:'Atelier',remaining:1,total:3},buildingCondition:{workshop:64}});
 const done=E.advanceAIConstruction(a,1);
 assert.equal(done.completed,true);
 assert.equal(a.buildingCondition.workshop,64);
});


test('AI construction plans keep the player-validated costs and durations for shared buildings',()=>{
 const fs=require('node:fs');
 const html=fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
 const engine=fs.readFileSync(require('node:path').join(__dirname,'engine.js'),'utf8');
 const readEntries=(source,pattern)=>{
  const match=source.match(pattern);
  assert.ok(match,'construction configuration must remain discoverable');
  return Object.fromEntries([...match[1].matchAll(/([a-z]+):\\{([^}]*)\\}/g)].map(([,id,body])=>[
   id,Object.fromEntries([...body.matchAll(/([a-z]+):([0-9]+)/g)].map(([,key,value])=>[key,Number(value)]))
  ]));
 };
 const playerCosts=readEntries(html,/let costs=\\{([\\s\\S]*?)\\}\\[id\\]/);
 const playerDurations=Object.fromEntries([...html.match(/let duration=\\{([^}]+)\\}/)[1].matchAll(/([a-z]+):([0-9]+)/g)].map(([,id,value])=>[id,Number(value)]));
 const aiPlans=readEntries(engine,/const AI_BUILDING_PLANS=\\{([\\s\\S]*?)\\n  \\};/);
 for(const id of ['house','workshop','infirmary','watch']){
  assert.deepEqual(
   {wood:aiPlans[id].wood,stone:aiPlans[id].stone||0,fibres:aiPlans[id].fibres||0,duration:aiPlans[id].duration},
   {wood:playerCosts[id].wood,stone:playerCosts[id].stone||0,fibres:playerCosts[id].fibres||0,duration:playerDurations[id]},
   `${id} AI plan must match the player's shared building contract`
  );
 }
});
