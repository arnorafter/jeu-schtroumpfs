const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function validWorld(){
  return {
    faction:'blue',people:[],missions:[],ai:[],
    sharedWorld:{
      sharedProjects:[{id:'SP-bridge',type:'bridge',playerFaction:'blue',partnerFaction:'girls',progress:3,required:3,status:'completed',createdMonth:0,completedMonth:3}],
      infrastructure:[{id:'INF-SP-bridge',type:'bridge',partners:['blue','girls'],completedMonth:3}]
    }
  };
}
function codes(result){return (result.issues||[]).map(issue=>issue.code);}

test('save integrity accepts a completed project with its matching infrastructure',()=>{
  const state=validWorld();
  const encoded=E.serializeSaveState(state);
  assert.equal(encoded.ok,true);
  const decoded=E.parseSaveState(encoded.serialized);
  assert.equal(decoded.ok,true);
  assert.deepEqual(E.auditSharedProjectIntegrity(decoded.state).issues,[]);
});

test('save integrity rejects duplicate shared project identifiers',()=>{
  const state=validWorld();
  state.sharedWorld.sharedProjects.push({...state.sharedWorld.sharedProjects[0],type:'trail'});
  const result=E.parseSaveState(JSON.stringify(state));
  assert.equal(result.ok,false);
  assert.equal(result.reason,'invalid_shared_project_integrity');
  assert.ok(codes(result).includes('duplicate_shared_project_identity'));
});

test('save integrity rejects duplicate infrastructure identifiers and duplicate built routes',()=>{
  const state=validWorld();
  state.sharedWorld.infrastructure.push({...state.sharedWorld.infrastructure[0],type:'bridge'});\n  state.sharedWorld.infrastructure.push({...state.sharedWorld.infrastructure[0],id:'INF-SP-bridge-duplicate'});
  const result=E.parseSaveState(JSON.stringify(state));
  assert.equal(result.ok,false);
  assert.equal(result.reason,'invalid_shared_project_integrity');
  assert.ok(codes(result).includes('duplicate_shared_infrastructure_identity'));
  assert.ok(codes(result).includes('duplicate_shared_infrastructure'));
});

test('save integrity rejects a completed project without matching infrastructure',()=>{
  const state=validWorld();
  state.sharedWorld.infrastructure=[];
  const result=E.parseSaveState(JSON.stringify(state));
  assert.equal(result.ok,false);
  assert.equal(result.reason,'invalid_shared_project_integrity');
  assert.ok(codes(result).includes('completed_shared_project_missing_infrastructure'));
});

test('save integrity rejects completed projects whose recorded progress is incomplete',()=>{
  const state=validWorld();
  state.sharedWorld.sharedProjects[0].progress=2;
  const result=E.serializeSaveState(state);
  assert.equal(result.ok,false);
  assert.equal(result.reason,'invalid_shared_project_integrity');
  assert.ok(codes(result).includes('completed_shared_project_incomplete'));
});

test('save integrity rejects non-array shared project collections',()=>{
  const state=validWorld();
  state.sharedWorld.sharedProjects={id:'SP-corrupt'};
  const result=E.parseSaveState(JSON.stringify(state));
  assert.equal(result.ok,false);
  assert.equal(result.reason,'invalid_shared_project_integrity');
  assert.ok(codes(result).includes('invalid_shared_projects'));
});
