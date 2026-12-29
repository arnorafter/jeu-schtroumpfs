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


test('player save and reload preserves an active expedition and all linked progress',()=>{
  const storage=memoryStorage();
  const original={
    faction:'blue',year:4,monthIndex:7,food:83,wood:41,fibres:26,med:9,
    pop:4,houses:2,buildings:{infirmary:1,workshop:1},
    people:[
      {id:'player-scout-1',name:'Éclaireur',job:'scout',missionId:'PLAYER-M1',health:86,fatigue:42,skill:3,traits:['observateur']},
      {id:'player-helper-2',name:'Aide',job:'rest',health:100,fatigue:12,skill:2}
    ],
    animals:[{id:'PLAYER-A1',species:'squirrel',health:91,trust:72,fatigue:18,available:false,missionId:'PLAYER-M1'}],
    missions:[{
      id:'PLAYER-M1',type:'discovery',status:'active',team:[0],animalId:'PLAYER-A1',
      remaining:2,nodeId:'clearing',targetNodeId:'deep',resource:'wood',
      route:{nodes:['village','clearing','deep'],index:1},
      provisions:6,startedMonth:5,progress:1
    }],
    knownNodes:['village','clearing'],
    localNodes:{clearing:{id:'clearing',stock:12,discovered:true},deep:{id:'deep',stock:7,discovered:false}},
    log:['Expédition PLAYER-M1 lancée','Équipe et compagnon réservés']
  };
  const write=E.writeSaveToStorage(()=>storage,original);
  assert.equal(write.ok,true);
  const resumed=E.readSaveFromStorage(()=>storage);
  assert.equal(resumed.ok,true);
  const state=resumed.state;
  assert.equal(state.year,4);
  assert.equal(state.monthIndex,7);
  assert.equal(state.food,83);
  assert.equal(state.wood,41);
  assert.deepEqual(state.missions,original.missions);
  assert.deepEqual(state.knownNodes,original.knownNodes);
  assert.deepEqual(state.localNodes,original.localNodes);
  assert.equal(state.people[0].missionId,'PLAYER-M1');
  assert.equal(state.animals[0].missionId,'PLAYER-M1');
  assert.equal(state.animals[0].available,false);
  assert.deepEqual(E.auditWorkforceIntegrity(state).issues,[]);
  // A resumed save remains serializable, so a second checkpoint cannot lose the expedition.
  const second=E.serializeSaveState(state);
  assert.equal(second.ok,true);
  assert.equal(E.parseSaveState(second.serialized).ok,true);
});


test('save and reload preserves an AI rescue waiting for housing and resumes it without duplication',()=>{
  const storage=memoryStorage();
  const mission={id:'AI-RESCUE-HOUSING',kind:'prisoner_rescue',status:'awaiting_housing',
    targetFaction:'black',prisonerId:'blue-captive',outcome:'success',team:[0],remaining:0};
  const owner={
    faction:'blue',name:'Village bleu',pop:2,houses:1,food:30,wood:20,fibres:10,stone:5,med:3,
    people:[{id:'blue-resident-1',name:'Habitant',job:'rest',missionId:'AI-RESCUE-HOUSING',health:100,fatigue:0}],
    prisoners:[],missions:[mission],animals:[],diplomacyHistory:[]
  };
  const holder={
    faction:'black',name:'Village noir',pop:1,houses:2,people:[],missions:[],animals:[],
    prisoners:[{id:'blue-captive',ownerFaction:'blue',captorFaction:'black',
      resident:{id:'blue-captive',name:'Schtroumpf capturé',health:82,fatigue:18,skill:3,job:'gatherer'}}]
  };
  const original={...validState(),ai:[owner,holder],missions:[],animals:[]};
  const write=E.writeSaveToStorage(()=>storage,original);
  assert.equal(write.ok,true);
  const loaded=E.readSaveFromStorage(()=>storage);
  assert.equal(loaded.ok,true);
  const resumedOwner=loaded.state.ai.find(f=>f.faction==='blue');
  const resumedHolder=loaded.state.ai.find(f=>f.faction==='black');
  const resumedMission=resumedOwner.missions[0];
  assert.equal(resumedMission.status,'awaiting_housing');
  assert.deepEqual(resumedMission.team,[0]);
  assert.equal(resumedHolder.prisoners.length,1);
  assert.equal(resumedOwner.people.filter(p=>p.id==='blue-captive').length,0);

  const context={factions:[resumedOwner,resumedHolder],monthIndex:12,seed:12};
  const stillBlocked=E.advanceAIRescueMission(resumedOwner,resumedMission,context,()=>0);
  assert.equal(stillBlocked.reason,'housing');
  assert.equal(resumedMission.status,'awaiting_housing');
  assert.deepEqual(resumedMission.team,[]);
  assert.equal(resumedOwner.people[0].missionId,undefined);
  assert.equal(resumedHolder.prisoners.length,1);
  assert.equal(resumedOwner.people.filter(p=>p.id==='blue-captive').length,0);

  resumedOwner.pop--;
  const completed=E.advanceAIRescueMission(resumedOwner,resumedMission,context,()=>0);
  assert.equal(completed.status,'completed');
  assert.equal(resumedMission.status,'completed');
  assert.equal(resumedHolder.prisoners.length,0);
  assert.equal(resumedOwner.people.filter(p=>p.id==='blue-captive').length,1);
  assert.equal(resumedOwner.people.filter(p=>p.id==='blue-captive')[0].name,'Schtroumpf capturé');
  assert.equal(E.auditWorkforceIntegrity(resumedOwner).issues.length,0);
});
