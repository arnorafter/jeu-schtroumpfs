const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('each AI faction receives one persistent strategic personality for the current game',()=>{
 const actors=['blue','black','girls'].map((faction,index)=>({faction,people:[]}));
 actors.forEach((actor,index)=>E.initializeAIFaction(actor,2027,index));
 for(const actor of actors)assert.ok(E.AI_STRATEGIC_PERSONALITIES.includes(actor.strategicPersonality));
 const before=actors.map(actor=>actor.strategicPersonality);
 actors.forEach((actor,index)=>E.initializeAIFaction(actor,9999,index));
 assert.deepEqual(actors.map(actor=>actor.strategicPersonality),before);
});

test('strategic personality assignment is deterministic but changes with the game seed',()=>{
 const first=E.aiStrategicPersonality(2027,0,'blue');
 assert.equal(E.aiStrategicPersonality(2027,0,'blue'),first);
 assert.ok(E.AI_STRATEGIC_PERSONALITIES.includes(first));
 const variants=new Set(Array.from({length:20},(_,seed)=>E.aiStrategicPersonality(seed+1,0,'blue')));
 assert.ok(variants.size>1);
});

test('commercial, cautious and ambitious personalities influence diplomacy preference',()=>{
 assert.equal(E.aiStrategicDiplomacyPreference({faction:'girls',strategicPersonality:'commercial'},{faction:'blue'}),'trade');
 assert.equal(E.aiStrategicDiplomacyPreference({faction:'girls',strategicPersonality:'cautious'},{faction:'black'}),'cooperation');
 assert.equal(E.aiStrategicDiplomacyPreference({faction:'girls',strategicPersonality:'ambitious'},{faction:'black'}),'cooperation');
 assert.equal(E.aiStrategicDiplomacyPreference({faction:'girls',strategicPersonality:'independent'},{faction:'black'}),'independent');
});
