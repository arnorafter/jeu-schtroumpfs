const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function village(overrides={}) {
 return {faction:'blue',pop:10,houses:5,food:100,wood:100,stone:100,fibres:100,tools:20,
  health:100,security:70,buildings:{},people:[],...overrides};
}

test('AI construction gives urgent medical care first priority',()=>{
 const actor=village({health:70,tools:0,food:0,security:10});
 const result=E.startAIConstruction(actor);
 assert.equal(result.started,true);
 assert.equal(result.id,'infirmary');
});

test('AI construction prioritizes workshop before defence and garden when tools are below eight',()=>{
 const actor=village({tools:0,food:0,security:10});
 const result=E.startAIConstruction(actor);
 assert.equal(result.started,true);
 assert.equal(result.id,'workshop');
});

test('AI construction prioritizes defence when food reserves are safe and security is critically low',()=>{
 const actor=village({tools:20,food:100,security:20});
 const result=E.startAIConstruction(actor);
 assert.equal(result.started,true);
 assert.equal(result.id,'watch');
});

test('AI construction starts a garden when recurring food reserves are unsafe and higher priorities are met',()=>{
 const actor=village({food:0,tools:20,security:70});
 const result=E.startAIConstruction(actor);
 assert.equal(result.started,true);
 assert.equal(result.id,'garden');
});

test('AI construction skips an unaffordable higher-priority building and starts the next affordable need',()=>{
 const actor=village({health:70,food:100,tools:0,fibres:0});
 const result=E.startAIConstruction(actor);
 assert.equal(result.started,true);
 assert.equal(result.id,'workshop');
});

test('Bloc 2 point 2: housing pressure is evaluated when food reserves are sufficient',()=>{
 const actor=village({pop:12,houses:5,food:100,tools:20,security:70,health:100,
  buildings:{garden:1,workshop:1,watch:1}});
 const result=E.startAIConstruction(actor);
 assert.equal(result.started,true);
 assert.equal(result.id,'house');
 assert.equal(actor.houses,5,'housing capacity changes only when construction completes');
});

test('Bloc 2 point 2: food shortage takes precedence over housing expansion',()=>{
 const actor=village({pop:12,houses:5,food:0,tools:20,security:70,health:100,
  buildings:{garden:1,workshop:1,watch:1}});
 const result=E.startAIConstruction(actor);
 assert.equal(result.started,true);
 assert.equal(result.id,'garden');
 assert.equal(actor.houses,5,'AI must not spend resources on housing during a food shortage');
});
