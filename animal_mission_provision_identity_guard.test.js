const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('mission animal provisions reject ambiguous canonical and legacy identities without charging either animal',()=>{
  const actor={
    food:10,
    animals:[
      {id:'animal-a',animalId:'legacy-shared',species:'squirrel',missionId:'M1'},
      {id:'legacy-shared',species:'owl',missionId:'M2'}
    ]
  };
  const mission={id:'M1',animalId:'legacy-shared',animalProvisions:1,totalProvisions:2};
  const before=JSON.stringify({food:actor.food,animals:actor.animals,mission});
  const result=E.chargeExpeditionAnimalExtension(actor,mission,1);
  assert.deepEqual(result,{ok:false,reason:'duplicate_identity'});
  assert.equal(JSON.stringify({food:actor.food,animals:actor.animals,mission}),before);
});

test('mission animal provisions reject a quarantined companion identity',()=>{
  const actor={food:10,animals:[{id:'A1',species:'squirrel',identityConflict:true,missionId:'M1'}]};
  const mission={id:'M1',animalId:'A1',animalProvisions:0,totalProvisions:1};
  const result=E.chargeExpeditionAnimalExtension(actor,mission,1);
  assert.deepEqual(result,{ok:false,reason:'duplicate_identity'});
  assert.equal(actor.food,10);
  assert.equal(mission.animalProvisions,0);
});

test('mission animal provisions still charge the uniquely identified legacy companion',()=>{
  const actor={food:10,animals:[{animalId:'legacy-owl',type:'owl',missionId:'M1'}]};
  const mission={id:'M1',animalId:'legacy-owl',animalProvisions:0,totalProvisions:1};
  const result=E.chargeExpeditionAnimalExtension(actor,mission,1);
  assert.equal(result.ok,true);
  assert.equal(result.cost,0.5);
  assert.equal(actor.food,9.5);
  assert.equal(mission.animalProvisions,0.5);
  assert.equal(mission.totalProvisions,1.5);
});

test('mission extension cannot charge an animal whose reservation belongs to another mission',()=>{
  const actor={food:10,animals:[{
    id:'animal-reserved-elsewhere',species:'stork',missionId:'M2',available:false
  }]};
  const mission={id:'M1',animalId:'animal-reserved-elsewhere',animalProvisions:1,totalProvisions:2};
  const before=JSON.stringify({food:actor.food,animals:actor.animals,mission});

  const result=E.chargeExpeditionAnimalExtension(actor,mission,1);

  assert.deepEqual(result,{ok:false,reason:'invalid_reservation'});
  assert.equal(JSON.stringify({food:actor.food,animals:actor.animals,mission}),before);
});

test('mission extension cannot charge an animal whose reservation link is missing',()=>{
  const actor={food:10,animals:[{
    id:'animal-orphaned',species:'owl',missionId:null,available:true
  }]};
  const mission={id:'M3',animalId:'animal-orphaned',animalProvisions:0,totalProvisions:1};
  const before=JSON.stringify({food:actor.food,animals:actor.animals,mission});

  const result=E.chargeExpeditionAnimalExtension(actor,mission,1);

  assert.deepEqual(result,{ok:false,reason:'invalid_reservation'});
  assert.equal(JSON.stringify({food:actor.food,animals:actor.animals,mission}),before);
});

test('mission animal provisions reject non-finite or negative food balances without mutation',()=>{
  for(const food of [Number.POSITIVE_INFINITY,Number.NaN,-0.5]){
    const actor={food,animals:[{id:'A1',species:'squirrel',missionId:'M1',available:false}]};
    const mission={id:'M1',animalId:'A1',animalProvisions:0,totalProvisions:1};
    const beforeFood=actor.food;
    const beforeMission=JSON.stringify(mission);
    const result=E.chargeExpeditionAnimalExtension(actor,mission,1);
    assert.deepEqual(result,{ok:false,reason:'invalid_food_balance'});
    assert.equal(Object.is(actor.food,beforeFood),true,'invalid food balance must remain untouched');
    assert.equal(JSON.stringify(mission),beforeMission,'mission provision ledgers must remain untouched');
  }
});

test('mission animal provisions preserve legacy missing-food behavior as an unfunded balance',()=>{
  const actor={animals:[{id:'A1',species:'squirrel',missionId:'M1',available:false}]};
  const mission={id:'M1',animalId:'A1',animalProvisions:0,totalProvisions:1};
  const result=E.chargeExpeditionAnimalExtension(actor,mission,1);
  assert.deepEqual(result,{ok:false,reason:'insufficient_provisions',cost:0.5,available:0});
  assert.equal(actor.food,undefined);
  assert.equal(mission.animalProvisions,0);
  assert.equal(mission.totalProvisions,1);
});

test('animal adoption rejects invalid food balances before creating roster or charging',()=>{
  for(const food of [Number.POSITIVE_INFINITY,Number.NaN,-0.5]){
    const actor={food};
    const offer={species:'squirrel'};
    const result=E.adoptAnimal(actor,offer,'Pistache');
    assert.deepEqual(result,{ok:false,reason:'invalid_food_balance'});
    assert.equal(Object.is(actor.food,food),true);
    assert.equal(Object.hasOwn(actor,'animals'),false,'failed adoption must not create an animal roster');
  }
});

test('animal adoption preserves insufficient-food behavior for legacy missing balance',()=>{
  const actor={};
  const result=E.adoptAnimal(actor,{species:'squirrel'},'Pistache');
  assert.deepEqual(result,{ok:false,reason:'insufficient_food'});
  assert.deepEqual(actor.animals,[]);
});


test('expedition animal duration rejects implicit boolean and array coercions without changing ledgers',()=>{
  for(const months of [true,false,[],[1],{},null]){
    const actor={food:10,animals:[{id:'A1',species:'squirrel',missionId:'M1',available:false}]};
    const mission={id:'M1',animalId:'A1',animalProvisions:0,totalProvisions:1};
    const before=JSON.stringify({food:actor.food,mission});
    assert.deepEqual(E.chargeExpeditionAnimalExtension(actor,mission,months),{ok:false,reason:'invalid_duration'},String(months));
    assert.equal(JSON.stringify({food:actor.food,mission}),before,String(months));
  }
});

test('expedition animal duration keeps numeric and decimal-string compatibility',()=>{
  const actor={food:10,animals:[{id:'A1',species:'squirrel',missionId:'M1',available:false}]};
  const mission={id:'M1',animalId:'A1',animalProvisions:0,totalProvisions:1};
  const result=E.chargeExpeditionAnimalExtension(actor,mission,' 1.2 ');
  assert.equal(result.ok,true);
  assert.equal(result.cost,1);
  assert.equal(actor.food,9);
  assert.equal(mission.animalProvisions,1);
  assert.equal(E.animalMissionProvisionCost({species:'squirrel'},true),0);
});
