const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('monthly harvest and extraction already scale with domain skills',()=>{
 const make=(job,skills)=>({faction:'blue',pop:0,food:0,wood:20,fibres:20,med:0,tools:0,health:100,fatigue:0,buildings:{warehouse:1},people:[{id:job,job,health:100,fatigue:0,skill:1,skills}]});
 const low=make('gatherer',{observation:1}),high=make('gatherer',{observation:5});
 assert.ok(E.monthly(high,0,'blue',{}).foodProd>E.monthly(low,0,'blue',{}).foodProd);
 const lowGarden=make('gardener',{agriculture:1}),highGarden=make('gardener',{agriculture:5});
 assert.ok(E.monthly(highGarden,0,'blue',{}).gardenFoodProd>E.monthly(lowGarden,0,'blue',{}).gardenFoodProd);
});

test('expedition extraction yield increases modestly with scout exploration skill',()=>{
 assert.equal(E.expeditionExtractionYield(1),5);
 assert.equal(E.expeditionExtractionYield(3),5.5);
 assert.equal(E.expeditionExtractionYield(5),6);
 assert.equal(E.expeditionExtractionYield(99),6);
 assert.equal(E.expeditionExtractionYield(NaN),5);
});

test('expedition return uses the team skill yield and remains capped by node stock',()=>{
 const ordinary={stock:20,res:'wood'};
 const expert={stock:20,res:'wood'};
 const scarce={stock:2,res:'wood'};
 assert.equal(E.resolveExpeditionReturn({resource:'wood',extractionSkill:1},ordinary).gain,5);
 assert.equal(E.resolveExpeditionReturn({resource:'wood',extractionSkill:5},expert).gain,6);
 assert.equal(E.resolveExpeditionReturn({resource:'wood',extractionSkill:5},scarce).gain,2);
 assert.equal(ordinary.stock,15);
 assert.equal(expert.stock,14);
});

test('player and AI missions persist average exploration skill for extraction on return',()=>{
 const fs=require('node:fs');
 const html=fs.readFileSync('./index.html','utf8');
 const engine=fs.readFileSync('./engine.js','utf8');
 assert.match(html,/let extractionSkill=team\.reduce\(\(sum,x\)=>sum\+Number\(x\.person\?\.skills\?\.exploration\?\?x\.person\?\.skill\?\?1\),0\)/);
 assert.match(engine,/const extractionSkill=team\.reduce\(\(sum,index\)=>sum\+Number\(actor\.people\[index\]\?\.skills\?\.exploration\?\?actor\.people\[index\]\?\.skill\?\?1\),0\)/);
});
