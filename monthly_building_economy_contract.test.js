const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('building maintenance costs use the defined house and building coefficients',()=>{
 const actor={houses:2,buildings:{garden:1,kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1}};
 const upkeep=E.maintenance(actor);
 assert.equal(upkeep.wood,0.8);
 assert.ok(Math.abs(upkeep.fibres-0.07)<1e-12);
});

test('monthly economy deducts building maintenance once from wood and fibres',()=>{
 const actor={
  faction:'blue',pop:10,houses:2,food:100,wood:20,fibres:20,med:0,tools:0,
  health:100,morale:70,security:50,fatigue:0,
  buildings:{garden:1,kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1}
 };
 const result=E.monthly(actor,0,'blue',{builder:1,gatherer:1});
 assert.equal(result.upkeep.wood,0.8);
 assert.ok(Math.abs(result.upkeep.fibres-0.07)<1e-12);
 assert.ok(Math.abs(actor.wood-(20+0.4+0.45-0.8))<1e-9);
 assert.ok(Math.abs(actor.fibres-(20+0.25-0.07))<1e-9);
});

test('staffed buildings apply their service effects and report their coverage',()=>{
 const actor={
  faction:'blue',pop:10,houses:2,food:100,wood:20,fibres:20,med:10,tools:0,
  health:80,morale:50,security:50,fatigue:0,
  buildings:{garden:1,kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1}
 };
 const result=E.monthly(actor,0,'blue',{
  cook:1,steward:1,artisan:1,healer:1,guard:1
 });
 for(const service of ['kitchen','warehouse','workshop','infirmary','watch'])assert.equal(result.services[service],1);
 assert.equal(result.toolProd,0.25);
 assert.equal(actor.tools,0.25);
 assert.equal(result.medUse,0.05);
 assert.ok(Math.abs(actor.med-10.15)<1e-9);
 assert.equal(actor.morale,51.7);
 assert.equal(actor.health,82);
 assert.equal(actor.security,51.5);
 assert.equal(actor.serviceLast.watch,1);
});

test('negative house and building counts cannot create wood or fibres through negative upkeep',()=>{
 const actor={houses:-4,buildings:{garden:-2,kitchen:-3,warehouse:-1,workshop:-5,infirmary:-2,watch:-4}};
 assert.deepEqual(E.maintenance(actor),{wood:0,fibres:0});
});

test('non-finite house and building counts cannot create negative upkeep',()=>{
 const actor={houses:Infinity,buildings:{garden:NaN,kitchen:-1,warehouse:Infinity,workshop:undefined,infirmary:-2,watch:NaN}};
 assert.deepEqual(E.maintenance(actor),{wood:0,fibres:0});
});

test('monthly economy does not credit resources from negative building upkeep',()=>{
 const actor={
  faction:'blue',pop:0,houses:-2,food:20,wood:20,fibres:20,med:0,tools:0,
  health:100,morale:70,security:50,fatigue:0,
  buildings:{garden:-1,kitchen:-1,warehouse:0,workshop:-2,infirmary:-1,watch:0}
 };
 const result=E.monthly(actor,0,'blue',{});
 assert.deepEqual(result.upkeep,{wood:0,fibres:0});
 assert.equal(actor.wood,20);
 assert.equal(actor.fibres,20);
});


test('building upkeep is charged exactly once for blue, black and Amazon monthly economies',()=>{
 for(const faction of ['blue','black','girls']){
  const actor={
   faction,pop:0,houses:2,food:100,wood:20,fibres:20,med:0,tools:0,
   health:100,morale:70,security:50,fatigue:0,people:[],animals:[],missions:[],
   buildings:{garden:1,kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1}
  };
  const result=E.monthly(actor,0,faction,{},faction!=='blue');
  assert.equal(result.upkeep.wood,0.8,faction+' wood upkeep ledger');
  assert.ok(Math.abs(result.upkeep.fibres-0.07)<1e-12,faction+' fibre upkeep ledger');
  assert.equal(actor.wood,19.2,faction+' wood charged once');
  assert.ok(Math.abs(actor.fibres-19.93)<1e-12,faction+' fibres charged once');
  assert.equal(actor.food,100,faction+' upkeep must not debit food');
 }
});

test('monthly production normalizes month 12 to the first spring month',()=>{
 const actor={pop:0,houses:0,food:0,wood:0,fibres:0,med:0,tools:0,health:100,morale:70,security:50,fatigue:0};
 const result=E.monthly(actor,12,'blue',{gardener:1,gatherer:1});
 assert.equal(result.gardenFoodProd,5);
 assert.equal(result.foodProd,6);
 assert.equal(actor.food,6);
});

test('monthly production normalizes month -1 to the last winter month without losing faction specialties',()=>{
 const blue={pop:0,houses:0,food:0,wood:0,fibres:0,med:0,tools:0,health:100,morale:70,security:50,fatigue:0};
 const blueResult=E.monthly(blue,-1,'blue',{gardener:1,gatherer:1});
 assert.equal(blueResult.gardenFoodProd,1);
 assert.equal(blueResult.foodProd,3);

 const amazons={pop:0,houses:0,food:0,wood:0,fibres:0,med:0,tools:0,health:100,morale:70,security:50,fatigue:0};
 const amazonResult=E.monthly(amazons,-1,'girls',{gardener:1,gatherer:1});
 assert.equal(amazonResult.gardenFoodProd,1);
 assert.equal(amazonResult.foodProd,3);
});


test('wrapped spring month preserves Amazon garden and black wood production specialties',()=>{
 const amazons={pop:0,houses:0,food:0,wood:0,fibres:0,med:0,tools:0,health:100,morale:70,security:50,fatigue:0};
 const amazonResult=E.monthly(amazons,12,'girls',{gardener:1});
 assert.ok(Math.abs(amazonResult.gardenFoodProd-5.33)<1e-12);

 const black={pop:0,houses:0,food:0,wood:0,fibres:0,med:0,tools:0,health:100,morale:70,security:50,fatigue:0};
 const blackResult=E.monthly(black,12,'black',{gatherer:1});
 assert.ok(Math.abs(blackResult.woodProd-0.85)<1e-12);
});

test('monthly initialization creates full condition records for constructed buildings in all factions',()=>{
 for(const faction of ['blue','black','girls']){
  const actor={faction,pop:0,houses:1,food:20,wood:20,fibres:20,med:0,tools:0,health:100,morale:70,security:50,fatigue:0,
   buildings:{garden:1,kitchen:2,warehouse:0,workshop:1},buildingCondition:{garden:72}};
  E.monthly(actor,0,faction,{});
  assert.deepEqual(actor.buildingCondition,{garden:71,kitchen:100,workshop:100,house:100},faction);
 }
});

test('monthly building condition initialization does not overwrite existing damage or create records for absent buildings',()=>{
 const actor={faction:'blue',pop:0,food:20,wood:20,fibres:20,med:0,tools:0,health:100,morale:70,security:50,fatigue:0,
  buildings:{garden:1,warehouse:0},buildingCondition:{garden:0,warehouse:43,retired:18}};
 E.monthly(actor,0,'blue',{});
 assert.deepEqual(actor.buildingCondition,{garden:0,warehouse:43,retired:18});
});


test('monthly condition initialization ignores invalid non-finite or negative building counts',()=>{
 const actor={faction:'blue',pop:0,food:20,wood:20,fibres:20,med:0,tools:0,health:100,morale:70,security:50,fatigue:0,
  buildings:{garden:Infinity,kitchen:NaN,warehouse:-1,workshop:1},buildingCondition:{warehouse:43}};
 E.monthly(actor,0,'blue',{});
 assert.deepEqual(actor.buildingCondition,{warehouse:43,workshop:100});
});


test('invalid warehouse counts cannot expand or shrink monthly storage capacities',()=>{
 for(const warehouse of [Infinity,NaN,-1]){
  const actor={faction:'blue',pop:0,houses:0,food:200,wood:200,fibres:200,med:100,tools:0,
   health:100,morale:70,security:50,fatigue:0,buildings:{warehouse}};
  E.monthly(actor,0,'blue',{});
  assert.equal(actor.food,90,'food capacity uses the safe base when warehouse count is invalid');
  assert.equal(actor.wood,120,'wood capacity uses the safe base when warehouse count is invalid');
  assert.equal(actor.fibres,120,'fibre capacity uses the safe base when warehouse count is invalid');
  assert.equal(actor.med,60,'medicine capacity uses the safe base when warehouse count is invalid');
 }
});

test('non-finite garden counts do not multiply monthly food production',()=>{
 const actor={faction:'blue',pop:0,houses:0,food:0,wood:0,fibres:0,med:0,tools:0,
  health:100,morale:70,security:50,fatigue:0,buildings:{garden:Infinity}};
 const result=E.monthly(actor,0,'blue',{gardener:1});
 assert.equal(result.gardenFoodProd,5);
 assert.equal(actor.food,5);
});


test('animal expedition provision cost rejects non-finite durations without creating non-finite totals',()=>{
 const animal={species:'squirrel'};
 for(const months of [Infinity,-Infinity,NaN]){
  assert.equal(E.animalMissionProvisionCost(animal,months),0);
 }
 const actor={food:20,animals:[{id:'squirrel-1',species:'squirrel',missionId:'mission-1'}]};
 const mission={id:'mission-1',animalId:'squirrel-1',animalProvisions:0,totalProvisions:0};
 for(const months of [Infinity,-Infinity,NaN]){
  const before=actor.food;
  const result=E.chargeExpeditionAnimalExtension(actor,mission,months);
  assert.deepEqual(result,{ok:false,reason:'invalid_duration'});
  assert.equal(actor.food,before);
  assert.equal(mission.animalProvisions,0);
  assert.equal(mission.totalProvisions,0);
 }
});

test('finite expedition animal ration durations retain monthly rounding and charging',()=>{
 const animal={species:'squirrel'};
 // Squirrel ration is 0.5 food per month; 1.2 months rounds up to 2 months.
 assert.equal(E.animalMissionProvisionCost(animal,1.2),1);
 const actor={food:10,animals:[{id:'squirrel-1',species:'squirrel',missionId:'mission-1'}]};
 const mission={id:'mission-1',animalId:'squirrel-1',animalProvisions:0,totalProvisions:0};
 const result=E.chargeExpeditionAnimalExtension(actor,mission,1.2);
 assert.equal(result.ok,true);
 assert.equal(result.cost,1);
 assert.equal(actor.food,9);
 assert.equal(mission.animalProvisions,1);
 assert.equal(mission.totalProvisions,1);
});


test('fractional saved building counts are floored consistently for upkeep, production, storage and condition records',()=>{
 const actor={faction:'blue',pop:0,houses:1.8,food:200,wood:200,fibres:200,med:100,tools:0,
  health:100,morale:70,security:50,fatigue:0,
  buildings:{garden:0.8,warehouse:1.9,workshop:0.4},
  buildingCondition:{}};
 const upkeep=E.maintenance(actor);
 assert.deepEqual(upkeep,{wood:0.2,fibres:0.02});
 const result=E.monthly(actor,0,'blue',{gardener:1});
 assert.equal(result.gardenFoodProd,5,'fractional garden must not grant a partial building bonus');
 assert.equal(result.upkeep.wood,0.2);
 assert.equal(result.upkeep.fibres,0.02);
 assert.equal(actor.food,120,'one complete warehouse gives the base 120 food capacity plus no service');
 assert.equal(actor.wood,140,'one complete warehouse gives 140 wood capacity');
 assert.equal(actor.fibres,140,'one complete warehouse gives 140 fibre capacity');
 assert.equal(actor.med,80,'one complete warehouse gives 80 medicine capacity');
 assert.deepEqual(actor.buildingCondition,{warehouse:100,house:100},'only floored complete buildings receive initial condition records');
});


test('every monthly building upkeep category uses the same whole-building count across factions',()=>{
 const buildings={garden:1.9,kitchen:1.8,warehouse:1.7,workshop:1.6,infirmary:1.5,watch:1.4};
 for(const faction of ['blue','black','girls']){
  const actor={faction,houses:1.9,buildings};
  assert.deepEqual(E.maintenance(actor),{wood:0.68,fibres:0.05},faction);
 }
 const malformed={houses:Infinity,buildings:{garden:NaN,kitchen:-2,warehouse:Infinity,workshop:-1,infirmary:NaN,watch:-Infinity}};
 assert.deepEqual(E.maintenance(malformed),{wood:0,fibres:0});
});


test('numeric-string building counts remain whole and finite in monthly upkeep',()=>{
 const actor={houses:'2.9',buildings:{garden:'3.8',kitchen:'1',warehouse:'0.9',workshop:'2.2',infirmary:'1.7',watch:'0'}};
 const upkeep=E.maintenance(actor);
 assert.ok(Math.abs(upkeep.wood-0.88)<1e-12);
 assert.ok(Math.abs(upkeep.fibres-0.09)<1e-12);
});


test('monthly ledger exposes one exact net upkeep charge without double-debiting resources',()=>{
 for(const faction of ['blue','black','girls']){
  const actor={faction,pop:0,houses:1,food:0,wood:10,fibres:10,med:0,tools:0,
   health:100,morale:70,security:50,fatigue:0,buildings:{}};
  const result=E.monthly(actor,0,faction,{});
  assert.deepEqual(result.upkeep,{wood:0.12,fibres:0.02});
  assert.equal(result.woodProd,0);
  assert.equal(result.fibreProd,0);
  assert.ok(Math.abs(result.woodNet+0.12)<1e-12);
  assert.ok(Math.abs(result.fibreNet+0.02)<1e-12);
  assert.ok(Math.abs(actor.wood-9.88)<1e-12,'wood upkeep is applied exactly once');
  assert.ok(Math.abs(actor.fibres-9.98)<1e-12,'fibre upkeep is applied exactly once');
 }
});


test('animal expedition extension rejects corrupt persisted provision ledgers without debiting village food',()=>{
 const actor={food:10,animals:[{id:'squirrel-1',species:'squirrel',missionId:'mission-1'}]};
 const cases=[
  {animalProvisions:Infinity,totalProvisions:0},
  {animalProvisions:0,totalProvisions:NaN},
  {animalProvisions:-1,totalProvisions:0},
  {animalProvisions:0,totalProvisions:-1}
 ];
 for(const ledger of cases){
  const mission={id:'mission-1',animalId:'squirrel-1',...ledger};
  const before=actor.food;
  const result=E.chargeExpeditionAnimalExtension(actor,mission,1);
  assert.deepEqual(result,{ok:false,reason:'invalid_provision_ledger'});
  assert.equal(actor.food,before);
  assert.deepEqual({animalProvisions:mission.animalProvisions,totalProvisions:mission.totalProvisions},ledger);
 }
});

test('animal expedition extension accepts absent legacy provision totals as zero',()=>{
 const actor={food:10,animals:[{id:'squirrel-1',species:'squirrel',missionId:'mission-1'}]};
 const mission={id:'mission-1',animalId:'squirrel-1'};
 const result=E.chargeExpeditionAnimalExtension(actor,mission,1);
 assert.deepEqual(result,{ok:true,cost:0.5,foodRemaining:9.5});
 assert.equal(mission.animalProvisions,0.5);
 assert.equal(mission.totalProvisions,0.5);
});


test('animals reserved by an expedition are excluded from village care until released',()=>{
 const actor={food:2,animals:[
  {id:'mission-squirrel',species:'squirrel',missionId:'expedition-1',health:80,trust:40,fatigue:20,available:false},
  {id:'village-squirrel',species:'squirrel',missionId:null,health:80,trust:40,fatigue:20,available:true}
 ]};
 const result=E.careAnimals(actor);
 assert.equal(result.fed,1);
 assert.equal(result.shortage,0);
 assert.equal(result.cost,0.5);
 assert.equal(actor.food,1.5);
 assert.deepEqual(
  {health:actor.animals[0].health,trust:actor.animals[0].trust,fatigue:actor.animals[0].fatigue},
  {health:80,trust:40,fatigue:20},
  'the expedition companion receives no village care while away'
 );
 assert.deepEqual(
  {health:actor.animals[1].health,trust:actor.animals[1].trust,fatigue:actor.animals[1].fatigue},
  {health:81,trust:42,fatigue:10},
  'the companion remaining in the village receives normal care'
 );
});

test('released expedition companions resume village care on the next care cycle',()=>{
 const actor={food:1,animals:[
  {id:'returned-squirrel',species:'squirrel',missionId:null,health:80,trust:40,fatigue:20,available:true}
 ]};
 const result=E.careAnimals(actor);
 assert.equal(result.fed,1);
 assert.equal(result.cost,0.5);
 assert.equal(actor.food,0.5);
 assert.deepEqual(
  {health:actor.animals[0].health,trust:actor.animals[0].trust,fatigue:actor.animals[0].fatigue},
  {health:81,trust:42,fatigue:10}
 );
});


test('village animal care feeds only companions covered by the remaining food balance',()=>{
 const actor={food:0.75,animals:[
  {id:'first-squirrel',species:'squirrel',missionId:null,health:80,trust:40,fatigue:20,available:true},
  {id:'second-squirrel',species:'squirrel',missionId:null,health:80,trust:40,fatigue:20,available:true}
 ]};
 const result=E.careAnimals(actor);
 assert.deepEqual(result,{fed:1,shortage:1,cost:0.5,available:2},'availability is a health/trust/fatigue threshold, not a guarantee of having been fed');
 assert.equal(actor.food,0.25,'care must not spend more food than the village has');
 assert.deepEqual(
  {health:actor.animals[0].health,trust:actor.animals[0].trust,fatigue:actor.animals[0].fatigue,available:actor.animals[0].available},
  {health:81,trust:42,fatigue:10,available:true}
 );
 assert.deepEqual(
  {health:actor.animals[1].health,trust:actor.animals[1].trust,fatigue:actor.animals[1].fatigue,available:actor.animals[1].available},
  {health:77,trust:34,fatigue:25,available:true}
 );
});

test('building counts reject coercible non-numeric types without granting upkeep or capacity',()=>{
 for(const invalid of [true,false,[],[2],{},null]){
  const actor={houses:invalid,buildings:{garden:invalid,warehouse:invalid}};
  assert.deepEqual(E.maintenance(actor),{wood:0,fibres:0},String(invalid));
  const monthlyActor={faction:'blue',pop:0,houses:0,food:200,wood:200,fibres:200,med:100,tools:0,
   health:100,morale:70,security:50,fatigue:0,buildings:{warehouse:invalid,garden:invalid}};
  const result=E.monthly(monthlyActor,0,'blue',{gardener:1});
  assert.equal(result.gardenFoodProd,5,'invalid garden values cannot grant a production bonus');
  assert.equal(monthlyActor.food,90,'invalid warehouse values cannot expand storage');
  assert.equal(monthlyActor.wood,120,'invalid warehouse values cannot expand wood storage');
  assert.equal(monthlyActor.fibres,120,'invalid warehouse values cannot expand fibre storage');
  assert.equal(monthlyActor.med,60,'invalid warehouse values cannot expand medicine storage');
  assert.deepEqual(monthlyActor.buildingCondition,{},'invalid building values cannot create condition records');
 }
});

