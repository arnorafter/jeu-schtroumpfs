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


test('a project paused for a missing participant resumes when both villages return',()=>{
  const world={sharedProjects:[project('SP-return','active',{progress:1,lastProgressMonth:1})],infrastructure:[]};
  const blue=actor('blue',30,20);
  const girls=actor('girls',30,20);
  const absent=E.advanceSharedProjects(world,[blue],2);
  assert.deepEqual(absent.paused,['SP-return']);
  assert.equal(world.sharedProjects[0].status,'paused');
  assert.equal(world.sharedProjects[0].pauseReason,'participant_missing');
  const before={blue:{wood:blue.wood,fibres:blue.fibres},girls:{wood:girls.wood,fibres:girls.fibres}};
  const resumed=E.advanceSharedProjects(world,[blue,girls],3);
  assert.deepEqual(resumed.advanced,[{id:'SP-return',progress:2,type:'bridge'}]);
  assert.equal(world.sharedProjects[0].status,'active');
  assert.equal(world.sharedProjects[0].pauseReason,undefined);
  assert.equal(blue.wood,before.blue.wood-1);
  assert.equal(blue.fibres,before.blue.fibres-1);
  assert.equal(girls.wood,before.girls.wood-1);
  assert.equal(girls.fibres,before.girls.fibres-1);
  const repeated=E.advanceSharedProjects(world,[blue,girls],3);
  assert.deepEqual(repeated.advanced,[]);
  assert.equal(blue.wood,before.blue.wood-1);
  assert.equal(girls.wood,before.girls.wood-1);
});


test('a shared project pauses without debiting either village when a faction has duplicate actor records, then resumes when unique',()=>{
  const world={sharedProjects:[project('SP-ambiguous', 'active', {progress:1,lastProgressMonth:1})],infrastructure:[]};
  const blue=actor('blue',30,20),duplicateBlue=actor('blue',50,40),girls=actor('girls',30,20);
  const ambiguous=E.advanceSharedProjects(world,[blue,duplicateBlue,girls],2);
  assert.deepEqual(ambiguous.advanced,[]);
  assert.deepEqual(ambiguous.paused,['SP-ambiguous']);
  assert.equal(world.sharedProjects[0].status,'paused');
  assert.equal(world.sharedProjects[0].pauseReason,'participant_ambiguous');
  assert.deepEqual({wood:blue.wood,fibres:blue.fibres},{wood:30,fibres:20});
  assert.deepEqual({wood:duplicateBlue.wood,fibres:duplicateBlue.fibres},{wood:50,fibres:40});
  assert.deepEqual({wood:girls.wood,fibres:girls.fibres},{wood:30,fibres:20});
  const resumed=E.advanceSharedProjects(world,[blue,girls],3);
  assert.deepEqual(resumed.advanced,[{id:'SP-ambiguous',progress:2,type:'bridge'}]);
  assert.equal(world.sharedProjects[0].status,'active');
  assert.equal(world.sharedProjects[0].pauseReason,undefined);
  assert.deepEqual({wood:blue.wood,fibres:blue.fibres},{wood:29,fibres:19});
  assert.deepEqual({wood:girls.wood,fibres:girls.fibres},{wood:29,fibres:19});
});


test('participant-missing pause survives save/load and resumes exactly once when the village returns',()=>{
  const world={sharedProjects:[project('SP-missing-roundtrip','active',{progress:1,lastProgressMonth:1})],infrastructure:[]};
  const blue=actor('blue',30,20),girls=actor('girls',30,20);
  const paused=E.advanceSharedProjects(world,[blue],2);
  assert.deepEqual(paused.paused,['SP-missing-roundtrip']);
  assert.equal(world.sharedProjects[0].pauseReason,'participant_missing');

  const source=state();
  source.sharedWorld={sharedProjects:world.sharedProjects,infrastructure:[]};
  const encoded=E.serializeSaveState(source);
  assert.equal(encoded.ok,true);
  const decoded=E.parseSaveState(encoded.serialized);
  assert.equal(decoded.ok,true);
  assert.equal(decoded.state.sharedWorld.sharedProjects[0].status,'paused');
  assert.equal(decoded.state.sharedWorld.sharedProjects[0].pauseReason,'participant_missing');

  const before={blue:{wood:blue.wood,fibres:blue.fibres},girls:{wood:girls.wood,fibres:girls.fibres}};
  const resumed=E.advanceSharedProjects(decoded.state.sharedWorld,[blue,girls],3);
  assert.deepEqual(resumed.advanced,[{id:'SP-missing-roundtrip',progress:2,type:'bridge'}]);
  assert.equal(decoded.state.sharedWorld.sharedProjects[0].status,'active');
  assert.equal(decoded.state.sharedWorld.sharedProjects[0].pauseReason,undefined);
  assert.deepEqual({wood:blue.wood,fibres:blue.fibres},{wood:before.blue.wood-1,fibres:before.blue.fibres-1});
  assert.deepEqual({wood:girls.wood,fibres:girls.fibres},{wood:before.girls.wood-1,fibres:before.girls.fibres-1});

  const repeated=E.advanceSharedProjects(decoded.state.sharedWorld,[blue,girls],3);
  assert.deepEqual(repeated.advanced,[]);
  assert.deepEqual({wood:blue.wood,fibres:blue.fibres},{wood:before.blue.wood-1,fibres:before.blue.fibres-1});
  assert.deepEqual({wood:girls.wood,fibres:girls.fibres},{wood:before.girls.wood-1,fibres:before.girls.fibres-1});
});
