const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function village(overrides={}) {
 return {faction:'blue',pop:10,houses:5,food:100,wood:100,stone:100,fibres:100,tools:20,
  health:100,security:70,buildings:{},people:[],...overrides};
}

test('AI construction prioritizes food production before tools when food reserve is unsafe',()=>{
 const actor=village({food:0,tools:0});
 const result=E.startAIConstruction(actor);
 assert.equal(result.started,true);
 assert.equal(result.id,'garden');
});

test('AI construction prioritizes urgent medical care over housing and optional tools',()=>{
 const actor=village({pop:10,houses:5,food:50,tools:0,health:70});
 const result=E.startAIConstruction(actor);
 assert.equal(result.started,true);
 assert.equal(result.id,'infirmary');
});

test('AI construction prioritizes housing before workshop when food reserve is safe',()=>{
 const actor=village({pop:10,houses:5,food:50,tools:0});
 const result=E.startAIConstruction(actor);
 assert.equal(result.started,true);
 assert.equal(result.id,'house');
});

test('AI construction skips an unaffordable higher-priority building and starts the next affordable need',()=>{
 const actor=village({food:0,wood:0,stone:10,fibres:10,tools:0});
 const result=E.startAIConstruction(actor);
 assert.equal(result.started,true);
 assert.equal(result.id,'workshop');
});
