const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const E=require('./engine.js');

test('expedition tool wear is one tool per 10 round-trip distance units, rounded up',()=>{
  assert.equal(E.expeditionToolCost(2),1);
  assert.equal(E.expeditionToolCost(5),1);
  assert.equal(E.expeditionToolCost(5.01),2);
  assert.equal(E.expeditionToolCost(10),2);
  assert.equal(E.expeditionToolCost(12.5),3);
});

test('invalid route distances never create a tool debit',()=>{
  for(const distance of [0,-1,NaN,Infinity,'bad',null,undefined]){
    assert.equal(E.expeditionToolCost(distance),0,String(distance));
  }
});

test('AI expedition launch checks and prepays tool wear, records it, and refunds it if animal reservation fails',()=>{
  const source=fs.readFileSync('./engine.js','utf8');
  const start=source.indexOf('function planAIMission(');
  const end=source.indexOf('function planAIRescueMission(',start);
  const fn=source.slice(start,end);
  assert.match(fn,/const toolCost=expeditionToolCost\(pick\.route\.distance\)/);
  assert.match(fn,/reason:'insufficient_tools'/);
  assert.match(fn,/actor\.tools=Number\(\(savedTools-toolCost\)\.toFixed\(2\)\)/);
  assert.match(fn,/totalProvisions,toolCost,launchedAt:/);
  assert.match(fn,/actor\.tools\+=toolCost/);
});

test('player expedition launch checks and prepays the same round-trip tool cost',()=>{
  const html=fs.readFileSync('./index.html','utf8');
  const start=html.indexOf('function expedition(){');
  const end=html.indexOf('function registerPlayerWorldDiscovery',start);
  const fn=html.slice(start,end);
  assert.match(fn,/expeditionToolCost\(route\.distance\)/);
  assert.match(fn,/Pas assez d’outils/);
  assert.match(fn,/state\.tools=Number\(\(Number\(state\.tools\)-toolCost\)\.toFixed\(2\)\)/);
  assert.match(fn,/toolCost\};const reservation=/);
  assert.match(fn,/state\.tools=Number\(\(Number\(state\.tools\)\+toolCost\)\.toFixed\(2\)\)/);
});
