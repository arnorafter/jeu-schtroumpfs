const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function actor(faction,wood=30,fibres=20){
  return {faction,wood,fibres,morale:70,relation:40,diplomacyHistory:[]};
}
function project(id,status='active',extra={}){
  return {id,type:'bridge',playerFaction:'blue',partnerFaction:'girls',progress:1,required:3,status,createdMonth:0,lastProgressMonth:1,...extra};
}
function state(){
  return {
    faction:'blue',people:[],missions:[],ai:[],
    sharedWorld:{
      sharedProjects:[
        project('SP-active'),
        project('SP-paused','active',{pauseReason:'reserve',progress:0,lastProgressMonth:null}),
        project('SP-done','completed',{progress:3,completedMonth:4})
      ],
      infrastructure:[{id:'INF-existing',type:'trail',partners:['blue','girls'],completedMonth:2},{id:'INF-SP-done',type:'bridge',partners:['blue','girls'],completedMonth:4}]
    }
  };
}

test('save and load preserve active, reserve-paused and completed shared project lifecycle data',()=>{
  const original=state();
  const encoded=E.serializeSaveState(original);
  assert.equal(encoded.ok,true);
  const decoded=E.parseSaveState(encoded.serialized);
  assert.equal(decoded.ok,true);
  assert.deepEqual(decoded.state.sharedWorld,original.sharedWorld);
  assert.equal(decoded.state.sharedWorld.sharedProjects[1].pauseReason,'reserve');
  assert.equal(decoded.state.sharedWorld.sharedProjects[2].completedMonth,4);
});

test('a project saved while reserve-paused resumes once after reload when resources recover',()=>{
  const saved=state();
  saved.sharedWorld.sharedProjects=[project('SP-paused','active',{pauseReason:'reserve',progress:1,lastProgressMonth:1})];
  const decoded=E.parseSaveState(E.serializeSaveState(saved).serialized);
  assert.equal(decoded.ok,true);
  const a=actor('blue',13,9),b=actor('girls',13,9);
  const first=E.advanceSharedProjects(decoded.state.sharedWorld,[a,b],2);
  assert.deepEqual(first.advanced,[{id:'SP-paused',progress:2,type:'bridge'}]);
  const stocks={a:{wood:a.wood,fibres:a.fibres},b:{wood:b.wood,fibres:b.fibres}};
  const second=E.advanceSharedProjects(decoded.state.sharedWorld,[a,b],2);
  assert.deepEqual(second.advanced,[]);
  assert.deepEqual({wood:a.wood,fibres:a.fibres},stocks.a);
  assert.deepEqual({wood:b.wood,fibres:b.fibres},stocks.b);
});

test('completed shared project remains inert after save and reload',()=>{
  const saved=state();
  saved.sharedWorld.sharedProjects=[project('SP-done','completed',{progress:3,completedMonth:4})];
  const decoded=E.parseSaveState(E.serializeSaveState(saved).serialized);
  assert.equal(decoded.ok,true);
  const a=actor('blue'),b=actor('girls');
  const before={a:{wood:a.wood,fibres:a.fibres},b:{wood:b.wood,fibres:b.fibres},infra:decoded.state.sharedWorld.infrastructure.length};
  const result=E.advanceSharedProjects(decoded.state.sharedWorld,[a,b],5);
  assert.deepEqual(result.advanced,[]);
  assert.deepEqual(result.completed,[]);
  assert.deepEqual(result.paused,[]);
  assert.deepEqual({wood:a.wood,fibres:a.fibres},before.a);
  assert.deepEqual({wood:b.wood,fibres:b.fibres},before.b);
  assert.equal(decoded.state.sharedWorld.infrastructure.length,before.infra);
});
