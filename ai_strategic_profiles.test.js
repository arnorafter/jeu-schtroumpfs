const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('strategic profiles match the approved faction orientations without economic bonuses',()=>{
  assert.deepEqual(E.aiStrategicProfile('blue'),{id:'cooperation_invention',priorities:['cooperation','invention']});
  assert.deepEqual(E.aiStrategicProfile('black'),{id:'recovery_opportunism',priorities:['recovery','opportunism']});
  assert.deepEqual(E.aiStrategicProfile('girls'),{id:'nature_exploration',priorities:['nature','exploration']});
  assert.equal(E.aiStrategicProfile('unknown'),null);
});

test('AI initialization stores its strategic identity without changing village stocks',()=>{
  for(const faction of ['blue','black','girls']){
    const actor={faction,food:37,wood:12,stone:8,fibres:6,tools:4,people:[]};
    E.initializeAIFaction(actor,123,0);
    assert.equal(actor.strategicProfile.id,E.aiStrategicProfile(faction).id);
    assert.deepEqual([actor.food,actor.wood,actor.stone,actor.fibres,actor.tools],[37,12,8,6,4]);
  }
});

test('strategic profiles change diplomatic choice priority without changing diplomacy rules',()=>{
  const blue={faction:'blue'},black={faction:'black'},girls={faction:'girls'};
  assert.equal(E.aiStrategicDiplomacyPreference(blue,girls),'cooperation');
  assert.equal(E.aiStrategicDiplomacyPreference(black,girls),'trade');
  assert.equal(E.aiStrategicDiplomacyPreference(girls,{faction:'girls'}),'balanced');
});

test('uninitialized legacy diplomacy actors keep the neutral compatibility path',()=>{
  const blue={faction:'blue'},black={faction:'black'};
  assert.equal(blue.strategicProfile,undefined);
  assert.equal(black.strategicProfile,undefined);
  assert.equal(E.aiStrategicDiplomacyPreference(blue,black),'trade');
});
