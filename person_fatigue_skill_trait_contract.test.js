const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function actor(person){
  return {
    faction:'blue',pop:2,houses:0,food:100,wood:20,fibres:20,med:0,tools:0,
    health:100,morale:70,security:50,fatigue:0,buildings:{warehouse:1},people:[person]
  };
}

test('level-one resident keeps the existing baseline fatigue load',()=>{
  const village=actor({id:'base',job:'gatherer',health:100,fatigue:0,skill:1});
  E.monthly(village,0,'blue',{});
  assert.equal(village.people[0].fatigue,5);
});

test('higher job skill reduces fatigue for the same active work',()=>{
  const novice=actor({id:'novice',job:'gardener',health:100,fatigue:0,skill:1,skills:{agriculture:1}});
  const expert=actor({id:'expert',job:'gardener',health:100,fatigue:0,skill:1,skills:{agriculture:5}});
  E.monthly(novice,0,'blue',{});
  E.monthly(expert,0,'blue',{});
  assert.ok(expert.people[0].fatigue<novice.people[0].fatigue);
  assert.equal(novice.people[0].fatigue,5);
  assert.ok(Math.abs(expert.people[0].fatigue-(5/(1.05/0.95)))<1e-9);
});

test('positive and negative job traits change fatigue in the expected direction',()=>{
  const neutral=actor({id:'neutral',job:'gatherer',health:100,fatigue:0,skill:1});
  const curious=actor({id:'curious',job:'gatherer',health:100,fatigue:0,skill:1,traits:['curieux']});
  const grumpy=actor({id:'grumpy',job:'cook',health:100,fatigue:0,skill:1,traits:['grognon']});
  const neutralCook=actor({id:'neutral-cook',job:'cook',health:100,fatigue:0,skill:1});
  E.monthly(neutral,0,'blue',{});
  E.monthly(curious,0,'blue',{});
  E.monthly(grumpy,0,'blue',{});
  E.monthly(neutralCook,0,'blue',{});
  assert.ok(curious.people[0].fatigue<neutral.people[0].fatigue);
  assert.ok(grumpy.people[0].fatigue>neutralCook.people[0].fatigue);
});

test('forced rest recovery remains unchanged by job skill and traits',()=>{
  const resting=actor({id:'resting',job:'gardener',health:100,fatigue:50,skill:5,skills:{agriculture:5},traits:['patient']});
  resting.pop=1;
  const result=E.monthly(resting,0,'blue',{});
  assert.equal(resting.people[0].fatigue,42.2);
  assert.equal(resting.people[0].forcedRest,true);
  assert.equal(result.activeJobCounts.gardener||0,0);
});
