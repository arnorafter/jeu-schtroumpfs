const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function validState(){
  return {
    faction:'blue',year:1,month:0,people:[{id:'p1',job:'rest',health:100,fatigue:0}],
    missions:[],animals:[],ai:[],events:[],eventQueue:[],pendingEvent:null,
    log:['Départ du village']
  };
}
function memoryStorage(initial=null){
  return {
    value:initial,
    getItem(){return this.value;},
    setItem(key,value){this.value=value;}
  };
}

test('local save writes and reloads the complete game state',()=>{
  const storage=memoryStorage();
  const original=validState();
  const written=E.writeSaveToStorage(()=>storage,original);
  assert.equal(written.ok,true);
  assert.ok(written.bytes>0);
  const loaded=E.readSaveFromStorage(()=>storage);
  assert.equal(loaded.ok,true);
  assert.equal(loaded.state.faction,'blue');
  assert.equal(loaded.state.year,1);
  assert.deepEqual(loaded.state.people,original.people);
  assert.deepEqual(loaded.state.log,original.log);
});

test('invalid game state never overwrites the last valid save',()=>{
  const storage=memoryStorage();
  assert.equal(E.writeSaveToStorage(storage,validState()).ok,true);
  const before=storage.value;
  const corrupt={people:[{id:'p1',missionId:'missing'}],missions:[],animals:[]};
  const result=E.writeSaveToStorage(storage,corrupt);
  assert.equal(result.ok,false);
  assert.equal(storage.value,before);
  assert.equal(E.readSaveFromStorage(storage).ok,true);
});

test('missing browser storage is reported without throwing',()=>{
  assert.deepEqual(E.writeSaveToStorage(undefined,validState()),{ok:false,reason:'storage_unavailable'});
  assert.deepEqual(E.readSaveFromStorage(undefined),{ok:false,reason:'storage_unavailable'});
});

test('storage quota errors are recoverable and preserve the previous save',()=>{
  const storage=memoryStorage('previous-valid-save');
  storage.setItem=()=>{const e=new Error('full');e.name='QuotaExceededError';throw e;};
  const result=E.writeSaveToStorage(storage,validState());
  assert.equal(result.ok,false);
  assert.equal(result.reason,'storage_quota');
  assert.equal(storage.value,'previous-valid-save');
});

test('browser security errors are recoverable for both save and load',()=>{
  const writeBlocked={setItem(){const e=new Error('blocked');e.name='SecurityError';throw e;}};
  const readBlocked={getItem(){const e=new Error('blocked');e.name='SecurityError';throw e;}};
  assert.equal(E.writeSaveToStorage(writeBlocked,validState()).reason,'storage_denied');
  assert.equal(E.readSaveFromStorage(readBlocked).reason,'storage_denied');
});

test('missing save and malformed save are distinguished',()=>{
  assert.equal(E.readSaveFromStorage(memoryStorage()).reason,'no_save');
  assert.equal(E.readSaveFromStorage(memoryStorage('{broken')).reason,'invalid_json');
});
