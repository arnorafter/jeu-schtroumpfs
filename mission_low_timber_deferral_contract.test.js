const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function village(faction,wood){
  const people=Array.from({length:15},(_,i)=>({id:`${faction}-${i+1}`,name:`Habitant ${i+1}`,job:'rest',role:'ordinary',health:100,fatigue:0,skill:2,skills:{},traits:[]}));
  const actor={faction,name:faction,pop:15,houses:8,food:145,wood,fibres:35,stone:28,med:24,tools:10,
    health:100,morale:78,security:55,people,animals:[],missions:[],missionCooldown:0,expeditionsLaunched:0,expeditionsReturned:0};
  E.initializeAIFaction(actor,82111,faction==='blue'?0:faction==='black'?1:2);
  return actor;
}

test('AI defers a new expedition below each civilization timber safety reserve without mutation',()=>{
  const cases=[['blue',30],['girls',30],['black',17]];
  for(const [faction,wood] of cases){
    const actor=village(faction,wood);
    const before={food:actor.food,wood:actor.wood,fibres:actor.fibres,people:actor.people.map(p=>p.missionId||null)};
    const result=E.planAIMission(actor,{season:'autumn',weather:'calm',monthIndex:7,year:1,seed:82111},()=>.5);
    assert.equal(result.launched,false,faction);
    assert.equal(result.reason,'reserve_materials',faction);
    assert.equal(actor.food,before.food,faction);
    assert.equal(actor.wood,before.wood,faction);
    assert.equal(actor.fibres,before.fibres,faction);
    assert.equal(actor.missions.length,0,faction);
    assert.equal(actor.expeditionsLaunched,0,faction);
    assert.deepEqual(actor.people.map(p=>p.missionId||null),before.people,faction);
  }
});

test('AI may launch a new expedition once timber is back above the faction safety reserve',()=>{
  for(const [faction,wood] of [['blue',38],['girls',38],['black',19]]){
    const actor=village(faction,wood);
    const result=E.planAIMission(actor,{season:'autumn',weather:'calm',monthIndex:7,year:1,seed:82111},()=>.5);
    assert.equal(result.launched,true,faction);
    assert.equal(actor.missions.length,1,faction);
    assert.equal(actor.expeditionsLaunched,1,faction);
  }
});
