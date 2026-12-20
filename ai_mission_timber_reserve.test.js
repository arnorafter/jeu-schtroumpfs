const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function actor(faction,wood){
  const people=Array.from({length:15},(_,i)=>({id:`${faction}-${i+1}`,name:`Habitant ${i+1}`,job:'rest',role:'ordinary',health:100,fatigue:0,skill:2,skills:{},traits:[]}));
  const village={faction,name:faction,aiIndex:0,pop:15,houses:8,food:145,wood,fibres:35,stone:28,med:24,tools:10,
    health:100,morale:78,security:55,fatigue:0,buildings:{garden:1,kitchen:1,warehouse:1,infirmary:1,watch:1,workshop:1},
    people,animals:[],missions:[],construction:null,monthIndex:1,year:1};
  E.initializeAIFaction(village,88001,0);
  E.allocateAI(village);
  return village;
}

test('blue and girls defer new expeditions until timber reaches their existing safety reserve',()=>{
  for(const faction of ['blue','girls']){
    const village=actor(faction,20); // Above the former 12-wood expedition gate, below the 37.5 local safety reserve.
    const before={food:village.food,wood:village.wood,fibres:village.fibres};
    const result=E.advanceAIMissions(village,{seed:88001,year:1,monthIndex:1,season:'spring',weather:'calm'},()=>0.5);
    assert.equal(result.launched,false);
    assert.equal(village.missions.length,0);
    assert.equal(village.expeditionsLaunched,0);
    assert.deepEqual({food:village.food,wood:village.wood,fibres:village.fibres},before);
  }
});

test('black villages use their existing lower timber safety reserve for expedition launches',()=>{
  const below=actor('black',15);
  const blocked=E.advanceAIMissions(below,{seed:88001,year:1,monthIndex:1,season:'calm',weather:'calm'},()=>0.5);
  assert.equal(blocked.launched,false);
  assert.equal(below.expeditionsLaunched,0);
  const above=actor('black',50);
  const allowed=E.advanceAIMissions(above,{seed:88001,year:1,monthIndex:1,season:'spring',weather:'calm'},()=>0.5);
  assert.equal(allowed.launched,true);
  assert.equal(above.expeditionsLaunched,1);
});

test('blue villages can still launch expeditions once timber is above the safety reserve',()=>{
  const village=actor('blue',50);
  const result=E.advanceAIMissions(village,{seed:88001,year:1,monthIndex:1,season:'spring',weather:'calm'},()=>0.5);
  assert.equal(result.launched,true);
  assert.equal(village.expeditionsLaunched,1);
});
