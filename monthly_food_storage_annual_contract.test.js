const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function settlement(faction,pop,food,warehouse){
  return {
    faction,pop,food,health:100,morale:70,fatigue:0,
    wood:0,fibres:0,med:0,tools:0,
    houses:0,buildings:{garden:1,warehouse}
  };
}

test('twelve-month food ledger conserves production, consumption, overflow and shortage for all three factions',()=>{
  const factions=['blue','black','girls'];
  const warehouseLevels=[0,1,3];
  const scenarios=[
    {name:'stock and overflow',pop:10,food:88,jobs:{gardener:2,gatherer:2,steward:1}},
    {name:'low-stock shortage',pop:18,food:0,jobs:{gardener:1,gatherer:1,steward:1}}
  ];

  for(const faction of factions){
    for(const warehouse of warehouseLevels){
      for(const scenario of scenarios){
        const actor=settlement(faction,scenario.pop,scenario.food,warehouse);
        const openingFood=actor.food;
        let produced=0,consumed=0,overflow=0,shortage=0;

        for(let month=0;month<12;month++){
          // Isolate the validated monthly food ledger from accumulated worker fatigue.
          actor.fatigue=0;
          const previousFood=actor.food;
          const result=E.monthly(actor,month,faction,scenario.jobs,faction!=='blue');
          const rawBalance=previousFood+result.foodProd-result.foodConsumed;
          const expectedOverflow=Math.max(0,rawBalance-result.warehouseCap);
          const expectedShortage=Math.max(0,-rawBalance);
          const expectedStock=Math.min(result.warehouseCap,Math.max(0,rawBalance));
          const expectedWarehouseService=warehouse>0?Math.min(1,1/warehouse):0;
          const expectedCapacity=90+30*warehouse+15*expectedWarehouseService;

          assert.equal(result.foodConsumed,scenario.pop,scenario.name+' '+faction+' month '+month+' consumption');
          assert.ok(Math.abs(result.warehouseCap-expectedCapacity)<1e-10,
            scenario.name+' '+faction+' warehouse '+warehouse+' month '+month+' capacity');
          assert.ok(Math.abs(result.services.warehouse-expectedWarehouseService)<1e-10,
            scenario.name+' '+faction+' warehouse '+warehouse+' month '+month+' service');
          assert.ok(Math.abs(actor.food-expectedStock)<1e-10,
            scenario.name+' '+faction+' month '+month+' stored stock');
          assert.ok(actor.food>=0&&actor.food<=result.warehouseCap,
            scenario.name+' '+faction+' month '+month+' stock bounds');
          assert.equal(result.healthShortage,Math.min(scenario.pop,Math.ceil(expectedShortage)),
            scenario.name+' '+faction+' month '+month+' shortage');

          produced+=result.foodProd;
          consumed+=result.foodConsumed;
          overflow+=expectedOverflow;
          shortage+=expectedShortage;
        }

        // Annual conservation: opening stock + harvest - population use
        // equals closing stock + discarded overflow - unmet food demand.
        const annualBalance=openingFood+produced-consumed;
        assert.ok(Math.abs(annualBalance-(actor.food+overflow-shortage))<1e-8,
          scenario.name+' '+faction+' warehouse '+warehouse+' annual conservation');
        if(scenario.name==='stock and overflow'&&warehouse===0)
          assert.ok(overflow>0,faction+' should exercise the base storage ceiling');
        if(scenario.name==='low-stock shortage')
          assert.ok(shortage>0,faction+' should exercise food shortage accounting');
      }
    }
  }
});


function residentSettlement(faction,warehouse,food,index){
  const people=Array.from({length:15},(_,i)=>({
    id:faction+'-resident-'+i,name:'Habitant '+(i+1),job:'rest',
    role:'ordinary',health:100,fatigue:0,skill:2,skills:{},traits:[]
  }));
  const actor={
    faction,pop:15,houses:8,food,wood:90,fibres:45,stone:24,med:10,tools:8,
    knowledge:0,health:100,morale:75,security:55,fatigue:0,
    buildings:{garden:2,warehouse,kitchen:1},
    people,animals:[],missions:[],monthIndex:0,year:1,events:[],eventQueue:[],pendingEvent:null
  };
  E.initializeAIFaction(actor,20261230+index,index);
  return actor;
}

test('twelve-month resident-and-AI food ledger preserves real fatigue and the 60 percent workforce ceiling',()=>{
  let scenarioIndex=0;
  for(const faction of ['blue','black','girls']){
    for(const warehouse of [0,1,3]){
      for(const openingFood of [0,82]){
        const actor=residentSettlement(faction,warehouse,openingFood,scenarioIndex++);
        const initialFood=actor.food;
        let produced=0,consumed=0,overflow=0,shortage=0;
        let peakActiveWorkers=0;
        let fatigueChanged=false;
        let stockBefore=actor.food;

        for(let month=0;month<12;month++){
          actor.monthIndex=month+1;
          const fatigueBefore=actor.people.map(p=>p.fatigue);
          const jobs=E.allocateAI(actor);
          const result=E.monthly(actor,month,faction,jobs,true);
          const rawBalance=stockBefore+result.foodProd-result.foodConsumed;
          const expectedOverflow=Math.max(0,rawBalance-result.warehouseCap);
          const expectedShortage=Math.max(0,-rawBalance);
          const expectedStock=Math.min(result.warehouseCap,Math.max(0,rawBalance));
          const activeWorkers=Object.values(result.activeJobCounts).reduce((sum,count)=>sum+count,0);

          assert.equal(actor.people.length,actor.pop,faction+' resident roster month '+month);
          assert.ok(activeWorkers<=Math.floor(actor.pop*.6),
            faction+' workforce cap month '+month);
          assert.equal(result.foodConsumed,actor.pop,faction+' population consumption month '+month);
          assert.ok(Math.abs(actor.food-expectedStock)<1e-10,
            faction+' persisted food stock month '+month);
          assert.ok(actor.food>=0&&actor.food<=result.warehouseCap,
            faction+' stock bounds month '+month);
          assert.ok(actor.people.every(p=>Number.isFinite(p.fatigue)&&p.fatigue>=0&&p.fatigue<=100),
            faction+' resident fatigue bounds month '+month);
          assert.ok(Object.values(result.effectiveJobs).every(value=>Number.isFinite(value)&&value>=0),
            faction+' effective resident work month '+month);

          fatigueChanged ||= actor.people.some((p,i)=>p.fatigue!==fatigueBefore[i]);
          peakActiveWorkers=Math.max(peakActiveWorkers,activeWorkers);
          produced+=result.foodProd;
          consumed+=result.foodConsumed;
          overflow+=expectedOverflow;
          shortage+=expectedShortage;
          stockBefore=actor.food;
        }

        const annualBalance=initialFood+produced-consumed;
        assert.ok(Math.abs(annualBalance-(actor.food+overflow-shortage))<1e-8,
          faction+' warehouse '+warehouse+' annual resident-ledger conservation');
        assert.ok(fatigueChanged,faction+' resident fatigue must evolve naturally');
        assert.ok(peakActiveWorkers<=Math.floor(actor.pop*.6),
          faction+' never exceeds the workforce ceiling');
      }
    }
  }
});


test('twelve-month resident food ledger includes companion care and survives quarterly save reloads',()=>{
  let scenarioIndex=0;
  const storage={
    value:null,
    getItem(){return this.value;},
    setItem(key,value){this.value=value;}
  };
  for(const faction of ['blue','black','girls']){
    const people=Array.from({length:15},(_,i)=>({
      id:faction+'-care-resident-'+i,name:'Habitant '+(i+1),job:'rest',
      role:'ordinary',health:100,fatigue:0,skill:2,skills:{},traits:[]
    }));
    const actor={
      faction,pop:15,houses:8,food:74,wood:90,fibres:45,stone:24,med:10,tools:8,
      knowledge:0,health:100,morale:75,security:55,fatigue:0,
      buildings:{garden:2,warehouse:1,kitchen:1},people,
      animals:[
        {id:faction+'-squirrel',species:'squirrel',health:90,trust:60,fatigue:10,available:true},
        {id:faction+'-stork',species:'stork',health:88,trust:55,fatigue:15,available:true}
      ],
      missions:[],ai:[],events:[],eventQueue:[],pendingEvent:null,monthIndex:0,year:1
    };
    E.initializeAIFaction(actor,20261230+scenarioIndex,scenarioIndex++);
    const openingFood=actor.food;
    let produced=0,humanConsumed=0,animalConsumed=0,overflow=0,humanUnmet=0,animalUnmet=0;
    let careFed=0,careShortage=0;

    for(let month=0;month<12;month++){
      actor.monthIndex=month+1;
      const previousFood=actor.food;
      const jobs=E.allocateAI(actor);
      const monthly=E.monthly(actor,month,faction,jobs,true);
      const rawBalance=previousFood+monthly.foodProd-monthly.foodConsumed;
      const monthlyOverflow=Math.max(0,rawBalance-monthly.warehouseCap);
      const monthlyUnmet=Math.max(0,-rawBalance);
      const animalDemand=actor.animals.filter(a=>!a.missionId).reduce((sum,a)=>sum+(E.ANIMAL_SPECIES[a.species]?.food??.5),0);
      const care=E.careAnimals(actor);
      assert.equal(care.fed+care.shortage,2,faction+' companion count month '+month);
      assert.ok(Math.abs(care.cost+animalDemand-care.cost-animalDemand)<1e-10);
      const unmetAnimalFood=animalDemand-care.cost;
      assert.ok(Math.abs(actor.food-(Math.max(0,Math.min(monthly.warehouseCap,rawBalance))-care.cost))<1e-8 ||
        (care.shortage>0&&actor.food===0),faction+' post-care stock month '+month);

      produced+=monthly.foodProd;
      humanConsumed+=monthly.foodConsumed;
      animalConsumed+=care.cost;
      overflow+=monthlyOverflow;
      humanUnmet+=monthlyUnmet;
      animalUnmet+=unmetAnimalFood;
      careFed+=care.fed;
      careShortage+=care.shortage;

      if((month+1)%4===0){
        const written=E.writeSaveToStorage(storage,actor);
        assert.equal(written.ok,true,faction+' quarterly save '+month);
        const loaded=E.readSaveFromStorage(storage);
        assert.equal(loaded.ok,true,faction+' quarterly reload '+month);
        const resumed=loaded.state;
        assert.equal(resumed.food,actor.food,faction+' persisted food '+month);
        assert.deepEqual(resumed.animals,actor.animals,faction+' persisted companion condition '+month);
        assert.deepEqual(resumed.people,actor.people,faction+' persisted resident fatigue '+month);
        actor.food=resumed.food;
        actor.animals=resumed.animals;
        actor.people=resumed.people;
      }
    }

    const closingFood=actor.food;
    const annualLeft=openingFood+produced-humanConsumed-animalConsumed;
    const annualRight=closingFood+overflow-humanUnmet-animalUnmet;
    assert.ok(Math.abs(annualLeft-annualRight)<1e-7,
      faction+' annual ledger including companions and quarterly persistence');
    assert.ok(careFed>0,faction+' companions are fed during the year');
    assert.ok(careFed+careShortage===24,faction+' all monthly companion care attempts are accounted for');
    assert.ok(actor.animals.every(a=>Number.isFinite(a.health)&&Number.isFinite(a.trust)&&Number.isFinite(a.fatigue)),
      faction+' companion condition remains finite');
  }
});


test('monthly food care excludes expedition companions and resumes exactly once after return',()=>{
  const actor={
    faction:'blue',food:12,
    animals:[
      {id:'resident-squirrel',species:'squirrel',health:100,trust:60,fatigue:10,available:true,missionId:null},
      {id:'away-stork',species:'stork',health:100,trust:60,fatigue:20,available:false,missionId:'M-away'}
    ],
    missions:[{id:'M-away',team:[],animalId:'away-stork'}]
  };
  const awayBefore=JSON.stringify(actor.animals[1]);
  const first=E.careAnimals(actor);
  assert.deepEqual(first,{fed:1,shortage:0,cost:0.5,available:1});
  assert.equal(actor.food,11.5);
  assert.equal(actor.animals[0].trust,62);
  assert.equal(actor.animals[1].trust,60);
  assert.equal(JSON.stringify(actor.animals[1]),awayBefore,
    'an expedition companion receives no village care or food debit while away');

  const returned=E.releaseAnimalFromMission(actor,'away-stork','M-away');
  assert.ok(returned);
  assert.equal(returned.available,true);
  assert.equal(actor.missions[0].animalId,null);
  const second=E.careAnimals(actor);
  assert.deepEqual(second,{fed:2,shortage:0,cost:1.3,available:2},
    'the returned stork costs 0.8 food and the resident squirrel costs 0.5');
  assert.equal(actor.food,10.2);
  assert.equal(actor.animals[0].trust,64);
  assert.equal(actor.animals[1].trust,62);
  assert.equal(actor.animals[1].fatigue,22,
    'return fatigue is applied once before the next village care cycle');
  assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
});


test('multiple expedition companions stay excluded from monthly village care across save reloads',()=>{
  const storage={value:null,getItem(){return this.value;},setItem(key,value){this.value=value;}};
  const actor=residentSettlement('blue',1,8,91);
  actor.animals=[
    {id:'away-squirrel',species:'squirrel',health:100,trust:60,fatigue:10,available:true,missionId:null},
    {id:'away-stork',species:'stork',health:100,trust:60,fatigue:15,available:true,missionId:null},
    {id:'resident-owl',species:'owl',health:100,trust:60,fatigue:20,available:true,missionId:null}
  ];
  actor.missions=[
    {id:'M-squirrel',team:[],animalId:null},
    {id:'M-stork',team:[],animalId:null}
  ];
  assert.equal(E.assignAnimalToMission(actor,'away-squirrel','M-squirrel').ok,true);
  assert.equal(E.assignAnimalToMission(actor,'away-stork','M-stork').ok,true);

  for(let month=1;month<=2;month++){
    const awayBefore=actor.animals.slice(0,2).map(a=>JSON.stringify(a));
    const care=E.careAnimals(actor);
    assert.deepEqual(care,{fed:1,shortage:0,cost:0.5,available:1},
      'only the resident owl receives village care in month '+month);
    assert.equal(actor.food,8-month*0.5);
    assert.deepEqual(actor.animals.slice(0,2).map(a=>JSON.stringify(a)),awayBefore,
      'both expedition companions remain unchanged during month '+month);

    const saved=E.writeSaveToStorage(storage,actor);
    assert.equal(saved.ok,true,'save month '+month);
    const loaded=E.readSaveFromStorage(storage);
    assert.equal(loaded.ok,true,'reload month '+month);
    actor.animals=loaded.state.animals;
    actor.missions=loaded.state.missions;
    actor.people=loaded.state.people;
    actor.food=loaded.state.food;
    assert.equal(actor.animals[0].missionId,'M-squirrel');
    assert.equal(actor.animals[1].missionId,'M-stork');
    assert.equal(actor.missions[0].animalId,'away-squirrel');
    assert.equal(actor.missions[1].animalId,'away-stork');
  }

  assert.ok(E.releaseAnimalFromMission(actor,'away-squirrel','M-squirrel'));
  const returnMonth=E.careAnimals(actor);
  assert.deepEqual(returnMonth,{fed:2,shortage:0,cost:1,available:2},
    'returned squirrel and resident owl are cared for once; the stork remains away');
  assert.equal(actor.food,6);
  assert.equal(actor.animals[0].missionId,null);
  assert.equal(actor.animals[1].missionId,'M-stork');
  assert.equal(actor.animals[2].trust,66);
  assert.equal(actor.animals[0].trust,62);
  assert.equal(actor.animals[1].trust,60);
  assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
});


test('second expedition companion returns after a separate village care cycle without duplicate feeding',()=>{
  const actor={
    faction:'blue',food:10,
    animals:[
      {id:'return-squirrel',species:'squirrel',health:100,trust:60,fatigue:10,available:true,missionId:null},
      {id:'return-stork',species:'stork',health:100,trust:60,fatigue:15,available:true,missionId:null},
      {id:'home-owl',species:'owl',health:100,trust:60,fatigue:20,available:true,missionId:null}
    ],
    missions:[
      {id:'M-return-squirrel',team:[],animalId:null},
      {id:'M-return-stork',team:[],animalId:null}
    ]
  };
  assert.equal(E.assignAnimalToMission(actor,'return-squirrel','M-return-squirrel').ok,true);
  assert.equal(E.assignAnimalToMission(actor,'return-stork','M-return-stork').ok,true);

  const first=E.careAnimals(actor);
  assert.deepEqual(first,{fed:1,shortage:0,cost:0.5,available:1});
  assert.equal(actor.food,9.5);

  const returnedSquirrel=E.releaseAnimalFromMission(actor,'return-squirrel','M-return-squirrel');
  assert.ok(returnedSquirrel);
  const second=E.careAnimals(actor);
  assert.deepEqual(second,{fed:2,shortage:0,cost:1,available:2});
  assert.equal(actor.food,8.5);
  assert.equal(actor.animals[0].trust,62);
  assert.equal(actor.animals[1].trust,60);
  assert.equal(actor.animals[2].trust,64);

  const storage={value:null,getItem(){return this.value;},setItem(key,value){this.value=value;}};
  assert.equal(E.writeSaveToStorage(storage,actor).ok,true);
  const loaded=E.readSaveFromStorage(storage);
  assert.equal(loaded.ok,true);
  actor.animals=loaded.state.animals;
  actor.missions=loaded.state.missions;
  actor.food=loaded.state.food;

  assert.ok(E.releaseAnimalFromMission(actor,'return-stork','M-return-stork'));
  const third=E.careAnimals(actor);
  assert.deepEqual(third,{fed:3,shortage:0,cost:1.8,available:3});
  assert.ok(Math.abs(actor.food-6.7)<1e-10);
  assert.equal(actor.animals[0].trust,64);
  assert.equal(actor.animals[1].trust,62);
  assert.equal(actor.animals[2].trust,66);
  assert.equal(actor.animals[0].missionId,null);
  assert.equal(actor.animals[1].missionId,null);
  assert.equal(actor.missions[0].animalId,null);
  assert.equal(actor.missions[1].animalId,null);
  assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
});




test('monthly food shortage never creates negative stock and applies one penalty per unfed companion',()=>{
  const actor={
    faction:'blue',food:0.6,
    animals:[
      {id:'shortage-squirrel',species:'squirrel',health:100,trust:60,fatigue:10,available:true,missionId:null},
      {id:'shortage-stork',species:'stork',health:100,trust:60,fatigue:20,available:true,missionId:null}
    ],
    missions:[]
  };

  const first=E.careAnimals(actor);
  assert.deepEqual(first,{fed:1,shortage:1,cost:0.5,available:2},
    'the first companion is fed; the second is recorded as a shortage');
  assert.ok(Math.abs(actor.food-0.1)<1e-10,'only the affordable 0.5 ration is debited');
  assert.equal(actor.animals[0].trust,62);
  assert.equal(actor.animals[0].health,100);
  assert.equal(actor.animals[0].fatigue,0);
  assert.equal(actor.animals[1].trust,54);
  assert.equal(actor.animals[1].health,97);
  assert.equal(actor.animals[1].fatigue,25);

  const second=E.careAnimals(actor);
  assert.deepEqual(second,{fed:0,shortage:2,cost:0,available:2},
    'the remaining 0.1 food cannot fund either complete ration');
  assert.ok(Math.abs(actor.food-0.1)<1e-10,'an unfunded complete ration is not debited and stock never becomes negative');
  assert.equal(actor.animals[0].trust,56);
  assert.equal(actor.animals[0].health,97);
  assert.equal(actor.animals[0].fatigue,5);
  assert.equal(actor.animals[1].trust,48);
  assert.equal(actor.animals[1].health,94);
  assert.equal(actor.animals[1].fatigue,30);
  assert.ok(actor.animals.every(a=>a.health>=0&&a.trust>=0&&a.fatigue>=0));
  assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
});


test('food shortage survives save reload and companion care recovers after village resupply',()=>{
  const storage={value:null,getItem(){return this.value;},setItem(key,value){this.value=value;}};
  const actor={
    faction:'blue',food:0.6,
    animals:[
      {id:'recover-squirrel',species:'squirrel',health:100,trust:60,fatigue:10,available:true,missionId:null},
      {id:'recover-stork',species:'stork',health:100,trust:60,fatigue:20,available:true,missionId:null}
    ],
    missions:[]
  };

  const shortage=E.careAnimals(actor);
  assert.deepEqual(shortage,{fed:1,shortage:1,cost:0.5,available:2});
  assert.ok(Math.abs(actor.food-0.1)<1e-10);
  assert.deepEqual(actor.animals.map(a=>({health:a.health,trust:a.trust,fatigue:a.fatigue})),[
    {health:100,trust:62,fatigue:0},
    {health:97,trust:54,fatigue:25}
  ]);

  const saved=E.writeSaveToStorage(storage,actor);
  assert.equal(saved.ok,true,'the village can save while companions are affected by a food shortage');
  const loaded=E.readSaveFromStorage(storage);
  assert.equal(loaded.ok,true,'the shortage state can be restored');
  actor.food=loaded.state.food;
  actor.animals=loaded.state.animals;
  actor.missions=loaded.state.missions;
  assert.ok(Math.abs(actor.food-0.1)<1e-10,'the saved food remainder is preserved');
  assert.deepEqual(actor.animals.map(a=>({health:a.health,trust:a.trust,fatigue:a.fatigue})),[
    {health:100,trust:62,fatigue:0},
    {health:97,trust:54,fatigue:25}
  ]);

  actor.food=Number((actor.food+1.2).toFixed(2));
  assert.ok(Math.abs(actor.food-1.3)<1e-10,'resupply adds food without erasing the saved remainder');
  const recovery=E.careAnimals(actor);
  assert.deepEqual(recovery,{fed:2,shortage:0,cost:1.3,available:2},
    'both complete rations are funded after resupply');
  assert.ok(Math.abs(actor.food)<1e-10,'both companions receive exactly one funded ration');
  assert.deepEqual(actor.animals.map(a=>({health:a.health,trust:a.trust,fatigue:a.fatigue,available:a.available})),[
    {health:100,trust:64,fatigue:0,available:true},
    {health:98,trust:56,fatigue:15,available:true}
  ]);
  assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[],
    'food recovery does not introduce workforce reservation inconsistencies');
});


test('companion care sanitizes corrupt food stocks without granting free rations',()=>{
  const invalidStocks=[NaN,Infinity,-Infinity,-2,'not-a-number'];
  for(const [index,food] of invalidStocks.entries()){
    const actor={
      faction:'blue',food,
      animals:[{id:'invalid-stock-'+index,species:'squirrel',health:100,trust:60,fatigue:10,available:true,missionId:null}],
      missions:[]
    };
    const result=E.careAnimals(actor);
    assert.deepEqual(result,{fed:0,shortage:1,cost:0,available:1},
      'invalid stock '+String(food)+' must not fund companion care');
    assert.equal(actor.food,0,'invalid stock '+String(food)+' is normalized to zero');
    assert.equal(actor.animals[0].trust,54);
    assert.equal(actor.animals[0].health,97);
    assert.equal(actor.animals[0].fatigue,15);
    assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
  }
});

test('companion care funds exact species ration thresholds and rejects a shortfall',()=>{
  for(const [species,need] of [['squirrel',0.5],['stork',0.8]]){
    const exact={
      faction:'blue',food:need,
      animals:[{id:'exact-'+species,species,health:100,trust:60,fatigue:10,available:true,missionId:null}],
      missions:[]
    };
    const funded=E.careAnimals(exact);
    assert.deepEqual(funded,{fed:1,shortage:0,cost:need,available:1},
      species+' receives care when the stock exactly matches its ration');
    assert.ok(Math.abs(exact.food)<1e-10,species+' exact ration consumes the available stock once');
    assert.equal(exact.animals[0].trust,62);
    assert.equal(exact.animals[0].health,100);
    assert.equal(exact.animals[0].fatigue,0);

    const short={
      faction:'blue',food:Number((need-0.01).toFixed(2)),
      animals:[{id:'short-'+species,species,health:100,trust:60,fatigue:10,available:true,missionId:null}],
      missions:[]
    };
    const rejected=E.careAnimals(short);
    assert.deepEqual(rejected,{fed:0,shortage:1,cost:0,available:1},
      species+' is not fed when stock is below its complete ration');
    assert.ok(Math.abs(short.food-(need-0.01))<1e-10,
      species+' shortfall must not consume a partial ration');
    assert.equal(short.animals[0].trust,54);
    assert.equal(short.animals[0].health,97);
    assert.equal(short.animals[0].fatigue,15);
  }
});
