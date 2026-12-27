const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('legacy animal alias migrates to the canonical identity when loading a saved mission',()=>{
  const saved={
    faction:'blue',
    people:[],
    animals:[{
      id:'animal-canonical-1',animalId:'animal-legacy-1',species:'owl',
      available:true,health:90,trust:75,fatigue:10,missionId:null
    }],
    missions:[{id:'mission-legacy-1',animalId:'animal-legacy-1',team:[]}],
    ai:[]
  };

  const loaded=E.parseSaveState(JSON.stringify(saved));
  assert.equal(loaded.ok,true);
  assert.equal(loaded.state.animals[0].missionId,'mission-legacy-1');
  assert.equal(loaded.state.animals[0].available,false);
  assert.equal(loaded.state.missions[0].animalId,'animal-canonical-1');
});
