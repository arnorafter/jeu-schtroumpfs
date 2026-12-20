const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function relation(){
  return {
    score:40,
    history:[],
    treaties:[{type:'cooperation',status:'active',startMonth:0,endMonth:12}],
    project:{type:'shared_clearing',progress:0,required:3,completed:0}
  };
}
function village(faction,wood,fibres){
  return {faction,wood,fibres,morale:70,diplomacyHistory:[]};
}

test('joint projects refuse contributions that would breach either village reserve',()=>{
  const cases=[
    {label:'first village timber',a:[13,20],b:[30,20]},
    {label:'second village timber',a:[30,20],b:[13,20]},
    {label:'first village fibres',a:[30,8],b:[30,20]},
    {label:'second village fibres',a:[30,20],b:[30,8]}
  ];
  for(const scenario of cases){
    const a=village('blue',...scenario.a);
    const b=village('black',...scenario.b);
    const rel=relation();
    const before={a:{wood:a.wood,fibres:a.fibres},b:{wood:b.wood,fibres:b.fibres}};
    const result=E.resolveJointProject(a,b,rel,1);
    assert.equal(result.ok,false,scenario.label);
    assert.equal(result.reason,'reserve',scenario.label);
    assert.deepEqual({wood:a.wood,fibres:a.fibres},before.a,scenario.label);
    assert.deepEqual({wood:b.wood,fibres:b.fibres},before.b,scenario.label);
    assert.equal(rel.project.progress,0,scenario.label);
  }
});

test('joint projects remain possible when both villages retain 12 wood and 8 fibres',()=>{
  const a=village('blue',14,9);
  const b=village('black',14,9);
  const rel=relation();
  const result=E.resolveJointProject(a,b,rel,1);
  assert.equal(result.ok,true);
  assert.equal(result.progress,1);
  assert.equal(a.wood,12);
  assert.equal(b.wood,12);
  assert.equal(a.fibres,8);
  assert.equal(b.fibres,8);
});
