const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');
test('persistent storage: already persistent does not prompt again',async()=>{const r=await E.requestPersistentStorage({persisted:async()=>true,persist:async()=>{throw Error('must not call')}});assert.deepEqual(r,{ok:true,supported:true,persistent:true,already:true});});
test('persistent storage: asks once and reports grant',async()=>{let calls=0;const r=await E.requestPersistentStorage({persisted:async()=>false,persist:async()=>{calls++;return true}});assert.equal(calls,1);assert.equal(r.persistent,true);assert.equal(r.reason,'granted');});
test('persistent storage: denial remains non-blocking',async()=>{const r=await E.requestPersistentStorage({persisted:async()=>false,persist:async()=>false});assert.equal(r.ok,true);assert.equal(r.persistent,false);assert.equal(r.reason,'denied');});
test('persistent storage: unsupported browser remains non-blocking',async()=>{const r=await E.requestPersistentStorage(undefined);assert.deepEqual(r,{ok:true,supported:false,persistent:false,reason:'unsupported'});});
test('persistent storage: security exception is converted to a recoverable result',async()=>{const r=await E.requestPersistentStorage({persist:async()=>{const e=new Error('blocked');e.name='SecurityError';throw e}});assert.equal(r.ok,true);assert.equal(r.reason,'denied');});