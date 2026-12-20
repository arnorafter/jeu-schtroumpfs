const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function state(playerFaction,partnerFaction){
  return {
    faction:'blue',people:[],missions:[],ai:[],
    sharedWorld:{
      sharedProjects:[{
        id:'SP-invalid-participants',type:'bridge',playerFaction,partnerFaction,
        progress:0,required:3,status:'active',createdMonth:0,lastProgressMonth:0
      }],
      infrastructure:[]
    }
  };
}

test('save integrity rejects shared projects with unknown player or partner factions',()=>{
  for(const [player,partner] of [['unknown','girls'],['blue','unknown']]){
    const source=state(player,partner);
    const parsed=E.parseSaveState(JSON.stringify(source));
    assert.equal(parsed.ok,false);
    assert.equal(parsed.reason,'invalid_shared_project_integrity');
    assert.ok(parsed.issues.some(issue=>issue.code==='invalid_shared_project_participants'));
    const serialized=E.serializeSaveState(source);
    assert.equal(serialized.ok,false);
    assert.equal(serialized.reason,'invalid_shared_project_integrity');
    assert.ok(serialized.issues.some(issue=>issue.code==='invalid_shared_project_participants'));
  }
});

test('save integrity rejects a shared project whose two participants are the same faction',()=>{
  const parsed=E.parseSaveState(JSON.stringify(state('blue','blue')));
  assert.equal(parsed.ok,false);
  assert.equal(parsed.reason,'invalid_shared_project_integrity');
  assert.ok(parsed.issues.some(issue=>issue.code==='invalid_shared_project_participants'));
});
