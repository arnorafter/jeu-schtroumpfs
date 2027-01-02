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
