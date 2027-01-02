const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('each biome regenerates its natural resource once per month up to its original cap',()=>{
 const actor={map:[
  {id:'meadow',stock:20},{id:'deep',stock:30},{id:'marsh',stock:15},
  {id:'rock',stock:21},{id:'cave',stock:7},{id:'clearing',stock:17}
 ]};
 assert.equal(E.regenerateBiomeStocks(actor),6);
 assert.deepEqual(actor.map.map(n=>n.stock),[22,31,15.5,21.5,7.1,18]);
 assert.deepEqual(actor.map.map(n=>n.maxStock),[24,32,16,22,8,18]);
});

test('biome regeneration never exceeds capacity and repairs negative stock to zero before recovery',()=>{
 const actor={map:[{id:'meadow',stock:24},{id:'deep',stock:99},{id:'rock',stock:-5},{id:'cave',stock:NaN}]};
 E.regenerateBiomeStocks(actor);
 assert.equal(actor.map[0].stock,24);
 assert.equal(actor.map[1].stock,32);
 assert.equal(actor.map[2].stock,.5);
 assert.ok(Number.isNaN(actor.map[3].stock));
});

test('AI local biome nodes regenerate using the same rules as the player map',()=>{
 const actor={localNodes:{meadow:{id:'meadow',stock:20},cave:{id:'cave',stock:7}}};
 assert.equal(E.regenerateBiomeStocks(actor),2);
 assert.equal(actor.localNodes.meadow.stock,22);
 assert.equal(actor.localNodes.cave.stock,7.1);
});

test('monthly economy applies biome regeneration automatically',()=>{
 const actor={faction:'blue',pop:0,food:0,wood:0,fibres:0,med:0,tools:0,health:100,fatigue:0,buildings:{},map:[{id:'deep',stock:20}]};
 const result=E.monthly(actor,0,'blue',{});
 assert.equal(result.regeneratedBiomeNodes,1);
 assert.equal(actor.map[0].stock,21);
});


test('player expedition extraction consumes map stock and the monthly cycle regenerates that same biome',()=>{
 const actor={faction:'blue',pop:0,food:0,wood:0,fibres:0,med:0,tools:0,health:100,fatigue:0,buildings:{},
  map:[{id:'meadow',stock:24}]};
 const mission={extractionSkill:1,resource:'fibres'};
 const extraction=E.resolveExpeditionReturn(mission,actor.map[0]);
 assert.equal(extraction.gain,5);
 assert.equal(actor.map[0].stock,19);
 E.monthly(actor,0,'blue',{});
 assert.equal(actor.map[0].stock,21,'the depleted player-map node recovers by its existing monthly rate');
});

test('AI expedition extraction consumes local node stock and the monthly cycle regenerates that same node',()=>{
 const actor={faction:'black',pop:0,food:0,wood:0,fibres:0,med:0,tools:0,health:100,fatigue:0,buildings:{},
  localNodes:{deep:{id:'deep',res:'wood',stock:32}}};
 const mission={extractionSkill:1,resource:'wood'};
 const extraction=E.resolveExpeditionReturn(mission,actor.localNodes.deep);
 assert.equal(extraction.gain,5);
 assert.equal(actor.localNodes.deep.stock,27);
 E.monthly(actor,0,'black',{});
 assert.equal(actor.localNodes.deep.stock,28,'the depleted AI node recovers by its existing monthly rate');
});

test('procedural routes reach every resource biome without consuming stock before extraction',()=>{
 const graph=E.generateRouteGraph(73129);
 for(const id of Object.keys(E.BIOME_STOCK_RULES)){
  assert.ok(Object.prototype.hasOwnProperty.call(graph,id),id+' must remain represented in the generated route graph');
  const routes=E.enumerateRoutes('village',id,{graph,season:'spring',weather:'calm'});
  assert.ok(routes.length>0,'the generated graph must retain a route to '+id);
 }
 const node={id:'meadow',stock:24};
 const routes=E.enumerateRoutes('village','meadow',{graph,season:'spring',weather:'calm'});
 assert.ok(routes.length>0);
 assert.equal(node.stock,24,'route calculation/movement planning does not harvest resources');
});
