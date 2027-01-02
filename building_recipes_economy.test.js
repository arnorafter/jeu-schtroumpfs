const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('building recipes are centralized and define exact materials, duration and workforce',()=>{
 const expected={
  house:{name:'Maison champignon',wood:8,stone:0,fibres:4,duration:2,builders:2},
  garden:{name:'Potager',wood:5,stone:0,fibres:2,duration:2,builders:1},
  workshop:{name:'Atelier',wood:8,stone:4,fibres:0,duration:3,builders:1},
  infirmary:{name:'Infirmerie',wood:7,stone:0,fibres:3,duration:3,builders:1},
  watch:{name:'Tour de guet',wood:6,stone:5,fibres:0,duration:2,builders:1}
 };
 assert.deepEqual(E.BUILDING_RECIPES,expected);
 assert.equal(E.AI_BUILDING_PLANS,E.BUILDING_RECIPES);
});

test('AI construction deducts the exact shared recipe and stores its duration',()=>{
 const actor={pop:20,houses:0,food:100,wood:20,stone:10,fibres:10,tools:0,health:100,security:20,buildings:{},people:[]};
 const result=E.startAIConstruction(actor);
 assert.equal(result.started,true);
 assert.equal(result.id,'workshop');
 assert.deepEqual(result.cost,{wood:8,stone:4,fibres:0});
 assert.deepEqual({wood:actor.wood,stone:actor.stone,fibres:actor.fibres},{wood:12,stone:6,fibres:10});
 assert.equal(actor.construction.remaining,3);
});

test('player construction reads the same central recipe and duration',()=>{
 const fs=require('node:fs');
 const html=fs.readFileSync('./index.html','utf8');
 assert.match(html,/let recipe=window\.SmurfEngine\.BUILDING_RECIPES\[id\]/);
 assert.match(html,/remaining:recipe\.duration,total:recipe\.duration/);
});

test('monthly building effects remain explicit and bounded',()=>{
 const actor={faction:'blue',pop:0,food:0,wood:0,fibres:0,med:0,tools:0,health:100,fatigue:0,buildings:{garden:2,warehouse:2,workshop:1,kitchen:1}};
 const result=E.monthly(actor,0,'blue',{gardener:1,artisan:1,cook:1,steward:1});
 assert.equal(result.gardenBonus,1.2);
 assert.equal(result.warehouseCap,157.5);
 assert.equal(result.woodCap,160);
 assert.equal(result.fibreCap,160);
 assert.equal(result.toolProd,.25);
 assert.equal(result.services.kitchen,1);
});


test('all existing building types have explicit monthly upkeep and the combined ledger charges it once',()=>{
 const single={
  house:{wood:.12,fibres:.02},garden:{wood:.08,fibres:0},kitchen:{wood:.08,fibres:0},
  warehouse:{wood:.08,fibres:0},workshop:{wood:.12,fibres:.02},infirmary:{wood:.08,fibres:.01},
  watch:{wood:.12,fibres:0}
 };
 for(const [id,expected] of Object.entries(single)){
  const actor={houses:id==='house'?1:0,buildings:id==='house'?{}:{[id]:1}};
  assert.deepEqual(E.maintenance(actor),expected,id+' upkeep');
 }
 const all={houses:1,buildings:{garden:1,kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1}};
 assert.deepEqual(E.maintenance(all),{wood:.68,fibres:.05});
 const monthlyActor={faction:'blue',pop:0,food:0,wood:10,fibres:10,med:0,tools:0,health:100,fatigue:0,
  houses:1,buildings:{garden:1,kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1}};
 const result=E.monthly(monthlyActor,0,'blue',{});
 assert.equal(result.upkeep.wood,.68);
 assert.equal(result.upkeep.fibres,.05);
 assert.equal(monthlyActor.wood,9.32);
 assert.equal(monthlyActor.fibres,9.95);
});

test('each repairable building uses its shared recipe for proportional repair costs',()=>{
 for(const id of Object.keys(E.BUILDING_RECIPES)){
  const actor={houses:id==='house'?1:0,buildings:id==='house'?{}:{[id]:1},
   buildingCondition:{[id]:50},wood:100,stone:100,fibres:100};
  const recipe=E.BUILDING_RECIPES[id];
  const result=E.repairBuilding(actor,id);
  assert.equal(result.ok,true,id+' repair');
  assert.deepEqual(result.cost,{wood:Math.ceil(recipe.wood*.5),stone:Math.ceil(recipe.stone*.5),fibres:Math.ceil(recipe.fibres*.5)});
  assert.equal(actor.buildingCondition[id],100);
 }
});
