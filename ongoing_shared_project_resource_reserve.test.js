const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function actor(faction,wood,fibres){
  return {faction,wood,fibres,morale:70,relation:40,diplomacyHistory:[]};
}
function activeWorld(){
  return {infrastructure:[],sharedProjects:[{
    id:'SP-blue-girls-1',type:'bridge',playerFaction:'blue',partnerFaction:'girls',
    progress:0,required:3,status:'active',createdMonth:0,lastProgressMonth:null
  }]};
}

test('ongoing shared projects pause before crossing either participant wood or fibre reserve',()=>{
  const cases=[
    {label:'first participant wood',a:[12,20],b:[20,20]},
    {label:'second participant wood',a:[20,20],b:[12,20]},
    {label:'first participant fibres',a:[20,8],b:[20,20]},
    {label:'second participant fibres',a:[20,20],b:[20,8]}
  ];
  for(const scenario of cases){
    const a=actor('blue',...scenario.a),b=actor('girls',...scenario.b),world=activeWorld();
    const before={a:{wood:a.wood,fibres:a.fibres},b:{wood:b.wood,fibres:b.fibres}};
    const result=E.advanceSharedProjects(world,[a,b],1);
    assert.deepEqual(result.advanced,[],scenario.label);
    assert.deepEqual(result.paused,['SP-blue-girls-1'],scenario.label);
    assert.equal(world.sharedProjects[0].pauseReason,'reserve',scenario.label);
    assert.equal(world.sharedProjects[0].progress,0,scenario.label);
    assert.deepEqual({wood:a.wood,fibres:a.fibres},before.a,scenario.label);
    assert.deepEqual({wood:b.wood,fibres:b.fibres},before.b,scenario.label);
  }
});

test('ongoing shared projects progress when both participants retain the protected reserves',()=>{
  const a=actor('blue',13,9),b=actor('girls',13,9),world=activeWorld();
  const result=E.advanceSharedProjects(world,[a,b],1);
  assert.deepEqual(result.advanced,[{id:'SP-blue-girls-1',progress:1,type:'bridge'}]);
  assert.deepEqual(result.paused,[]);
  assert.equal(world.sharedProjects[0].progress,1);
  assert.equal(a.wood,12);assert.equal(b.wood,12);
  assert.equal(a.fibres,8);assert.equal(b.fibres,8);
});


test('a reserve-paused shared project resumes on a later month when both villages recover',()=>{
  const a=actor('blue',12,20),b=actor('girls',20,8),world=activeWorld();
  const paused=E.advanceSharedProjects(world,[a,b],1);
  assert.deepEqual(paused.paused,['SP-blue-girls-1']);
  assert.equal(world.sharedProjects[0].status,'active');
  assert.equal(world.sharedProjects[0].pauseReason,'reserve');
  a.wood=13;b.fibres=9;
  const resumed=E.advanceSharedProjects(world,[a,b],2);
  assert.deepEqual(resumed.advanced,[{id:'SP-blue-girls-1',progress:1,type:'bridge'}]);
  assert.deepEqual(resumed.paused,[]);
  assert.equal(world.sharedProjects[0].progress,1);
  assert.equal(world.sharedProjects[0].lastProgressMonth,2);
  assert.equal(a.wood,12);assert.equal(a.fibres,19);
  assert.equal(b.wood,19);assert.equal(b.fibres,8);
  assert.equal('pauseReason' in world.sharedProjects[0],false);
});

test('a resumed shared project cannot charge twice in the same month',()=>{
  const a=actor('blue',13,9),b=actor('girls',13,9),world=activeWorld();
  const first=E.advanceSharedProjects(world,[a,b],1);
  const stocks={a:{wood:a.wood,fibres:a.fibres},b:{wood:b.wood,fibres:b.fibres}};
  const second=E.advanceSharedProjects(world,[a,b],1);
  assert.deepEqual(first.advanced,[{id:'SP-blue-girls-1',progress:1,type:'bridge'}]);
  assert.deepEqual(second.advanced,[]);
  assert.deepEqual(second.completed,[]);
  assert.deepEqual(second.paused,[]);
  assert.deepEqual({wood:a.wood,fibres:a.fibres},stocks.a);
  assert.deepEqual({wood:b.wood,fibres:b.fibres},stocks.b);
  assert.equal(world.sharedProjects[0].progress,1);
});
