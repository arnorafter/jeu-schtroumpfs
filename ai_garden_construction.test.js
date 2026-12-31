const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function village(overrides={}){
 return {
  faction:'blue',pop:12,houses:12,food:10,wood:20,stone:20,fibres:10,tools:40,
  health:100,security:80,
  buildings:{garden:1,kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1},
  people:Array.from({length:12},(_,i)=>({id:'P'+(i+1),job:'rest',health:100,fatigue:0,skill:2})),
  animals:[],construction:null,
  ...overrides
 };
}

test('AI starts a garden upgrade when food falls below its existing recurring safety reserve',()=>{
 const actor=village({food:10});
 const result=E.startAIConstruction(actor);
 assert.equal(result.started,true);
 assert.equal(result.id,'garden');
 assert.deepEqual(result.cost,{wood:5,stone:0,fibres:2});
 assert.equal(result.duration,2);
 assert.deepEqual([actor.wood,actor.stone,actor.fibres],[15,20,8]);
 assert.deepEqual(actor.construction,{id:'garden',name:'Potager',remaining:2,total:2});
});

test('AI garden upgrade completes after the player-validated two builder-months and increments the level',()=>{
 const actor=village({food:10,buildings:{garden:1,kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1},buildingCondition:{garden:67}});
 assert.equal(E.startAIConstruction(actor).id,'garden');
 assert.equal(E.advanceAIConstruction(actor,1).remaining,1);
 const done=E.advanceAIConstruction(actor,1);
 assert.equal(done.completed,true);
 assert.equal(actor.buildings.garden,2);
 assert.equal(actor.buildingCondition.garden,67,'an explicit condition record must not be overwritten');
 assert.equal(actor.construction,null);
});

test('completed AI garden upgrade immediately improves cultivated food production',()=>{
 const actor=village({pop:2,houses:10,food:0,wood:20,fibres:10,people:[
  {id:'gardener-1',job:'gardener',health:100,fatigue:0,skill:2}
 ],buildings:{garden:1,kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1}});
 assert.equal(E.startAIConstruction(actor).id,'garden');
 E.advanceAIConstruction(actor,1);
 E.advanceAIConstruction(actor,1);
 const result=E.monthly(actor,0,'blue',{},true);
 assert.equal(actor.buildings.garden,2);
 assert.equal(result.gardenBonus,1.2);
 assert.equal(result.gardenFoodProd,6);
});

test('AI does not spend on a garden when the existing food safety reserve is already covered',()=>{
 const actor=village({food:100});
 const result=E.startAIConstruction(actor);
 assert.equal(result.started,false);
 assert.equal(result.reason,'no_need');
 assert.equal(actor.buildings.garden,1);
 assert.deepEqual([actor.wood,actor.fibres],[20,10]);
});

test('AI garden priority includes the recurring food demand of animals staying in the village',()=>{
 const actor=village({food:20,animals:[{id:'A1',species:'squirrel',health:100,trust:60,fatigue:0}]});
 const result=E.startAIConstruction(actor);
 assert.equal(result.started,true);
 assert.equal(result.id,'garden','animal food demand raises the same reserve threshold used by AI workforce allocation');
});

test('duplicate animal identities do not inflate the AI garden food reserve',()=>{
 const actor=village({food:20,animals:[
  {id:'duplicate-animal',species:'squirrel'},
  {id:'duplicate-animal',species:'squirrel'}
 ]});
 const result=E.startAIConstruction(actor);
 assert.equal(result.started,false);
 assert.equal(result.reason,'no_need','ambiguous duplicate animals are quarantined from recurring food demand');
 assert.equal(actor.buildings.garden,1);
});

test('AI garden construction uses the exact player cost and duration contract',()=>{
 const fs=require('node:fs');
 const html=fs.readFileSync('index.html','utf8');
 const engine=fs.readFileSync('engine.js','utf8');
 const costs=html.match(/let costs=\{([\s\S]*?)\}\[id\]/);
 const durations=html.match(/let duration=\{([^}]+)\}/);
 const plans=engine.match(/const AI_BUILDING_PLANS=\{([\s\S]*?)\n  \};/);
 assert.ok(costs&&durations&&plans);
 const gardenCost=costs[1].match(/garden:\{([^}]+)\}/);
 const gardenPlan=plans[1].match(/garden:\{([^}]+)\}/);
 assert.ok(gardenCost&&gardenPlan);
 assert.match(gardenCost[1],/wood:5/);
 assert.match(gardenCost[1],/fibres:2/);
 assert.match(durations[1],/garden:2/);
 assert.match(gardenPlan[1],/wood:5/);
 assert.match(gardenPlan[1],/fibres:2/);
 assert.match(gardenPlan[1],/duration:2/);
});
