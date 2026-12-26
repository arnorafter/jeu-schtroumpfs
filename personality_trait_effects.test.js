const test=require('node:test');
const assert=require('node:assert/strict');
const engine=require('./engine.js');

test('duplicate copies of the same personality trait do not stack its work effect',()=>{
  const single=engine.personWorkFactor({skill:1,traits:['curieux']},'scout');
  const repeated=engine.personWorkFactor({skill:1,traits:['curieux','curieux','curieux']},'scout');
  assert.equal(repeated,single);
});

test('French and canonical aliases of one trait count as one personality trait',()=>{
  const french=engine.personWorkFactor({skill:1,traits:['curieux']},'scout');
  const mixed=engine.personWorkFactor({skill:1,traits:['curieux','curious']},'scout');
  assert.equal(mixed,french);
});

test('two genuinely different traits still contribute their separate job effects',()=>{
  const curious=engine.personWorkFactor({skill:1,traits:['curieux']},'scout');
  const cautious=engine.personWorkFactor({skill:1,traits:['prudent']},'scout');
  const combined=engine.personWorkFactor({skill:1,traits:['curieux','prudent']},'scout');
  assert.ok(combined>curious);
  assert.ok(combined>cautious);
  assert.equal(combined,curious+0.02);
});
