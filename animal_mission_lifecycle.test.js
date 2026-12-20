const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function actor(){
 return {food:30,animals:[{id:'A1',species:'squirrel',health:100,trust:60,fatigue:0,available:true,missionId:null}],missions:[{id:'M1',team:[],animalId:null},{id:'M2',team:[],animalId:null}]};
}

test('animal assignment links both sides of the mission reservation',()=>{
 const a=actor();const result=E.assignAnimalToMission(a,'A1','M1');
 assert.equal(result.ok,true);assert.equal(a.animals[0].missionId,'M1');assert.equal(a.animals[0].available,false);assert.equal(a.missions[0].animalId,'A1');
 assert.deepEqual(E.auditWorkforceIntegrity(a).issues,[]);
});

test('animal cannot be reserved by two missions',()=>{
 const a=actor();assert.equal(E.assignAnimalToMission(a,'A1','M1').ok,true);
 const second=E.assignAnimalToMission(a,'A1','M2');
 assert.equal(second.ok,false);assert.equal(second.reason,'unavailable');
 assert.equal(a.missions[1].animalId,null);
});

test('mission cannot replace an already reserved different animal',()=>{
 const a=actor();a.animals.push({id:'A2',health:100,trust:60,fatigue:0,available:true,missionId:null});
 a.missions[0].animalId='A2';
 const result=E.assignAnimalToMission(a,'A1','M1');
 assert.equal(result.ok,false);assert.equal(result.reason,'mission_has_animal');
 assert.equal(a.animals[0].missionId,null);
});

test('assignment rejects missing mission when mission registry exists',()=>{
 const a=actor();const result=E.assignAnimalToMission(a,'A1','MISSING');
 assert.equal(result.ok,false);assert.equal(result.reason,'mission_not_found');assert.equal(a.animals[0].missionId,null);
});

test('release clears both sides and leaves a valid save state',()=>{
 const a=actor();E.assignAnimalToMission(a,'A1','M1');
 const released=E.releaseAnimalFromMission(a,'A1');
 assert.equal(released.missionId,null);assert.equal(a.missions[0].animalId,null);
 assert.deepEqual(E.auditWorkforceIntegrity(a).issues,[]);
});
