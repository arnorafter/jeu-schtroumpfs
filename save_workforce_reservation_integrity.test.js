const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');
function validState(){return {faction:'blue',people:[{id:'p1',job:'rest',missionId:'M1'},{id:'p2',job:'rest',missionId:null}],missions:[{id:'M1',team:[0]}],animals:[]};}
test('save parser accepts a consistent mission reservation and round-trips it',()=>{const state=validState();const encoded=E.serializeSaveState(state);assert.equal(encoded.ok,true);const decoded=E.parseSaveState(encoded.serialized);assert.equal(decoded.ok,true);assert.equal(decoded.state.people[0].missionId,'M1');assert.deepEqual(E.auditWorkforceIntegrity(decoded.state).issues,[]);});
test('save parser rejects double-assigned residents instead of loading an ambiguous mission state',()=>{const state={people:[{id:'p1',missionId:'M1'},{id:'p2',missionId:'M1'}],missions:[{id:'M1',team:[0,1]},{id:'M2',team:[1]}],animals:[]};const result=E.parseSaveState(JSON.stringify(state));assert.equal(result.ok,false);assert.equal(result.reason,'invalid_workforce_reservations');assert.ok(result.issues.some(x=>x.code==='double_mission_assignment'));});
test('save parser rejects the same resident listed twice in one mission team',()=>{const state={people:[{id:'p1',missionId:'M1'}],missions:[{id:'M1',team:[0,0]}],animals:[]};const result=E.parseSaveState(JSON.stringify(state));assert.equal(result.ok,false);assert.equal(result.reason,'invalid_workforce_reservations');assert.ok(result.issues.some(x=>x.code==='double_mission_assignment'&&x.duplicateWithinMission===true));});
test('save parser rejects duplicate mission identifiers',()=>{const state={people:[{id:'p1',missionId:'M1'}],missions:[{id:'M1',team:[0]},{id:'M1',team:[0]}],animals:[]};const result=E.parseSaveState(JSON.stringify(state));assert.equal(result.ok,false);assert.equal(result.reason,'invalid_workforce_reservations');assert.ok(result.issues.some(x=>x.code==='duplicate_mission_identity'));});
test('save parser rejects orphan reservations and animal double booking',()=>{const orphan={people:[{id:'p1',missionId:'MISSING'}],missions:[],animals:[]};assert.equal(E.parseSaveState(JSON.stringify(orphan)).reason,'invalid_workforce_reservations');const animal={people:[{id:'p1',missionId:'M1'},{id:'p2',missionId:'M2'}],missions:[{id:'M1',team:[0],animalId:'A1'},{id:'M2',team:[1],animalId:'A1'}],animals:[{id:'A1',missionId:'M1',available:false}]};const result=E.parseSaveState(JSON.stringify(animal));assert.equal(result.reason,'invalid_workforce_reservations');assert.ok(result.issues.some(x=>x.code==='double_animal_assignment'));});
test('AI faction reservation corruption is rejected with its faction index',()=>{const state={people:[],missions:[],animals:[],ai:[{faction:'black',people:[{id:'b1',missionId:'AI-M'},{id:'b1',missionId:'AI-M'}],missions:[{id:'AI-M',team:[0,1]}],animals:[]}]};const result=E.parseSaveState(JSON.stringify(state));assert.equal(result.ok,false);assert.equal(result.reason,'invalid_ai_workforce_reservations');assert.equal(result.factionIndex,0);});
test('failed reservation validation never overwrites the last valid browser save',()=>{const storage={value:JSON.stringify(validState()),getItem(){return this.value;},setItem(k,v){this.value=v;}};const corrupt={people:[{id:'p1',missionId:'M1'}],missions:[],animals:[]};const before=storage.value;const result=E.writeSaveToStorage(storage,corrupt);assert.equal(result.ok,false);assert.equal(result.reason,'invalid_workforce_reservations');assert.equal(storage.value,before);});
test('legacy saves without active reservations remain compatible',()=>{const legacy={faction:'girls',people:[{name:'Ancien habitant',job:'rest'}],missions:[],ai:[]};const result=E.parseSaveState(JSON.stringify(legacy));assert.equal(result.ok,true);});
test('save validation treats numeric and string resident ids as the same identity',()=>{
 const state={people:[{id:7},{id:'7'}],missions:[],animals:[]};
 const result=E.serializeSaveState(state);
 assert.equal(result.ok,false);
 assert.equal(result.reason,'invalid_workforce_reservations');
 assert.ok(result.issues.some(x=>x.code==='duplicate_person_identity'&&x.firstIndex===0&&x.index===1));
});
test('save validation treats numeric and string animal ids as the same identity',()=>{
 const state={people:[],missions:[],animals:[{id:12},{animalId:'12'}]};
 const result=E.serializeSaveState(state);
 assert.equal(result.ok,false);
 assert.equal(result.reason,'invalid_workforce_reservations');
 assert.ok(result.issues.some(x=>x.code==='duplicate_animal_identity'&&x.firstIndex===0&&x.index===1));
});

test('resident creation avoids an id collision across numeric and string forms',()=>{
 const actor={faction:'blue',houses:2,pop:1,monthIndex:0,people:[{id:7}]};
 const result=E.addResident(actor,{id:'7'});
 assert.equal(result.ok,true);
 assert.equal(result.person.id,'7-2');
 assert.equal(new Set(actor.people.map(p=>String(p.id||p.personId))).size,2);
});
