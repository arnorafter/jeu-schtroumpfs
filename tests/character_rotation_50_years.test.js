const test=require('node:test');
const assert=require('node:assert/strict');
const engine=require('../engine.js');

function village(){
  const jobs=['gardener','gatherer','builder','healer','scout','cook','artisan','steward','guard','rest','rest','rest','rest','rest','rest'];
  return {
    faction:'blue',pop:15,food:500,wood:100,fibres:100,stone:50,med:60,tools:20,
    morale:70,health:100,fatigue:0,monthIndex:0,
    buildings:{kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1},
    people:jobs.map((job,i)=>({
      id:'resident-'+i,job,skill:3,health:100,fatigue:(i%5)*4,
      traits:i===0?['diligent']:i===1?['curious']:[],
      ...(i===2?{injuryMonths:3,healthStatus:'injured'}:{}),
      ...(i===3?{illnessMonths:4,healthStatus:'ill'}:{}),
      ...(i===14?{missionId:'mission-1'}:{})
    }))
  };
}

test('50-year individual fatigue and rotation simulation preserves monthly workforce invariants',()=>{
  const actor=village();
  let observedRecovery=false;
  for(let month=0;month<600;month++){
    actor.monthIndex=month;
    const fatigueBefore=new Map(actor.people.map(p=>[p.id,p.fatigue]));
    const result=engine.monthly(actor,month%12,'blue',{});
    const active=Object.values(result.activeJobCounts).reduce((sum,n)=>sum+n,0);
    const missionWorkers=actor.people.filter(p=>p.missionId).length;
    assert.ok(active+missionWorkers<=Math.floor(actor.pop*.6),`workforce cap including expedition members exceeded at month ${month}: ${active}+${missionWorkers}`);
    assert.equal(actor.people.length,15);
    for(const person of actor.people){
      assert.ok(person.fatigue>=0&&person.fatigue<=100,`fatigue out of bounds at month ${month} for ${person.id}`);
      assert.ok(person.health>=0&&person.health<=100,`health out of bounds at month ${month} for ${person.id}`);
      if(fatigueBefore.get(person.id)>=50&&person.fatigue<fatigueBefore.get(person.id)) observedRecovery=true;
    }
    assert.equal(new Set(actor.people.map(p=>p.id)).size,15,'resident identities must remain unique');
  }
  assert.ok(observedRecovery,'rotation must produce measurable recovery for a resident previously at 50+ fatigue');
});

test('injury and health gates affect active work eligibility without changing validated thresholds',()=>{
  const injured={id:'injured',job:'builder',health:80,fatigue:20,injuryMonths:1};
  const lowHealth={id:'low-health',job:'gardener',health:49,fatigue:20};
  const exhausted={id:'exhausted',job:'cook',health:80,fatigue:89};
  const fit={id:'fit',job:'builder',health:50,fatigue:88};
  assert.equal(engine.canWork(injured),false);
  assert.equal(engine.canWork(lowHealth),false);
  assert.equal(engine.canWork(exhausted),false);
  assert.equal(engine.canWork(fit),true);
});

test('personality, health and illness modifiers remain bounded and deterministic',()=>{
  const base={skill:3,health:100,traits:[]};
  const diligent={...base,traits:['diligent']};
  const sick={...base,illnessMonths:2};
  assert.ok(engine.personWorkFactor(diligent,'gardener')>engine.personWorkFactor(base,'gardener'));
  assert.equal(engine.illnessWorkFactor(sick),.85);
  assert.equal(engine.healthFactor(49),.7);
  assert.equal(engine.healthFactor(25),.7);
  assert.equal(engine.healthFactor(24),0);
});


test('50-year seasonal AI workforce and companion-care cycle preserves invariants for all three factions',()=>{
  const factions=['blue','black','girls'];
  const metrics={};
  for(const faction of factions){
    const actor={
      faction,pop:15,food:260,wood:100,fibres:80,stone:40,med:40,tools:20,
      morale:70,health:100,fatigue:0,security:55,monthIndex:0,
      buildings:{kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1},
      people:Array.from({length:15},(_,i)=>({
        id:faction+'-resident-'+i,
        name:'Habitant '+i,
        job:'rest',
        skill:2+(i%3),
        health:100,
        fatigue:(i%4)*5,
        ...(i===3?{injuryMonths:3,healthStatus:'injured'}:{}),
        ...(i===4?{illnessMonths:4,healthStatus:'ill'}:{})
      })),
      animals:[
        {id:faction+'-squirrel',species:'squirrel',health:90,trust:65,fatigue:10,available:true},
        {id:faction+'-rabbit',species:'rabbit',health:85,trust:60,fatigue:15,available:true}
      ]
    };
    let monthsWithFoodShortage=0, monthsWithCareShortage=0, maxActive=0;
    for(let month=0;month<600;month++){
      actor.monthIndex=month;
      const jobs=engine.allocateAI(actor);
      const result=engine.monthly(actor,month%12,faction,jobs,true);
      const care=engine.careAnimals(actor);
      if(result.healthShortage>0)monthsWithFoodShortage++;
      if(care.shortage>0)monthsWithCareShortage++;
      const active=Object.values(result.activeJobCounts).reduce((sum,n)=>sum+n,0);
      const missionWorkers=actor.people.filter(p=>p.missionId).length;
      maxActive=Math.max(maxActive,active+missionWorkers);
      assert.ok(active+missionWorkers<=Math.floor(actor.pop*.6),faction+' workforce cap exceeded in month '+month);
      assert.equal(new Set(actor.people.map(p=>p.id)).size,actor.people.length);
      assert.deepEqual(engine.auditWorkforceIntegrity(actor).issues,[]);
      for(const person of actor.people){
        assert.ok(Number.isFinite(person.health)&&person.health>=0&&person.health<=100,faction+' resident health invalid in month '+month);
        assert.ok(Number.isFinite(person.fatigue)&&person.fatigue>=0&&person.fatigue<=100,faction+' resident fatigue invalid in month '+month);
        assert.ok((person.injuryMonths||0)>=0&&Number.isFinite(person.injuryMonths||0));
        assert.ok((person.illnessMonths||0)>=0&&Number.isFinite(person.illnessMonths||0));
      }
      for(const key of ['food','wood','fibres','med','tools']){
        assert.ok(Number.isFinite(actor[key])&&actor[key]>=0,faction+' '+key+' became invalid in month '+month);
      }
      assert.ok(actor.food<=90+30*(actor.buildings.warehouse||0)+15,'food exceeded warehouse capacity');
      assert.ok(actor.wood<=120+20*(actor.buildings.warehouse||0),'wood exceeded warehouse capacity');
      assert.ok(actor.fibres<=120+20*(actor.buildings.warehouse||0),'fibres exceeded warehouse capacity');
      assert.ok(actor.med<=60+20*(actor.buildings.warehouse||0),'medicine exceeded warehouse capacity');
      assert.ok(actor.tools<=40,'tools exceeded storage capacity');
      if(month%12===10){
        engine.applyWeatherImpact(actor,'storm',()=>0.999999);
      }
    }
    metrics[faction]={months:600,monthsWithFoodShortage,monthsWithCareShortage,maxActive};
  }
  assert.deepEqual(Object.keys(metrics),factions);
  console.log('50-YEAR SEASONAL AI METRICS',JSON.stringify(metrics));
});



test('two-year severe reserve recovery under consecutive seasonal storms reports shortages and preserves faction invariants',()=>{
  const metrics={};
  for(const faction of ['blue','black','girls']){
    const actor={
      faction,pop:10,food:8,wood:2,fibres:1,stone:10,med:0,tools:0,
      morale:70,health:100,fatigue:0,security:35,monthIndex:0,
      buildings:{kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1},
      people:Array.from({length:10},(_,i)=>({id:faction+'-shock-'+i,job:'rest',skill:2+(i%3),health:100,fatigue:0})),
      animals:[
        {id:faction+'-shock-squirrel',species:'squirrel',health:80,trust:55,fatigue:20,available:true},
        {id:faction+'-shock-rabbit',species:'rabbit',health:80,trust:55,fatigue:20,available:true}
      ]
    };
    let foodShortageMonths=0,careShortageMonths=0,stormWoodLoss=0,stormFibreLoss=0;
    let firstStableMonth=null,lowestFood=actor.food,lowestHealth=actor.health;
    const monthlyRows=[];
    for(let month=0;month<24;month++){
      actor.monthIndex=month;
      const jobs=engine.allocateAI(actor);
      const result=engine.monthly(actor,month%12,faction,jobs,true);
      const care=engine.careAnimals(actor);
      if(result.healthShortage>0)foodShortageMonths++;
      if(care.shortage>0)careShortageMonths++;
      // Four successive storms at the start of the test, then two consecutive
      // autumn storms in each year: deterministic maximum stock-loss rolls.
      const consecutiveShock=month<4;
      const autumnShock=month%12===8||month%12===9;
      if(consecutiveShock||autumnShock){
        const impact=engine.applyWeatherImpact(actor,'storm',()=>0.999999);
        stormWoodLoss+=impact.stockLoss.wood;
        stormFibreLoss+=impact.stockLoss.fibres;
      }
      lowestFood=Math.min(lowestFood,actor.food);
      lowestHealth=Math.min(lowestHealth,actor.health);
      if(firstStableMonth===null&&actor.food>=10&&actor.health>=80&&actor.animals.every(a=>a.health>=50&&a.trust>=40))firstStableMonth=month+1;
      const active=Object.values(result.activeJobCounts).reduce((sum,n)=>sum+n,0);
      assert.ok(active<=Math.floor(actor.pop*.6),faction+' workforce cap exceeded in month '+month);
      assert.deepEqual(engine.auditWorkforceIntegrity(actor).issues,[]);
      assert.equal(new Set(actor.people.map(p=>p.id)).size,actor.people.length);
      for(const person of actor.people){
        assert.ok(Number.isFinite(person.health)&&person.health>=0&&person.health<=100);
        assert.ok(Number.isFinite(person.fatigue)&&person.fatigue>=0&&person.fatigue<=100);
      }
      for(const animal of actor.animals){
        assert.ok(Number.isFinite(animal.health)&&animal.health>=0&&animal.health<=100);
        assert.ok(Number.isFinite(animal.trust)&&animal.trust>=0&&animal.trust<=100);
      }
      for(const key of ['food','wood','fibres','med','tools'])assert.ok(Number.isFinite(actor[key])&&actor[key]>=0,faction+' '+key+' invalid in month '+month);
      assert.ok(actor.food<=135&&actor.wood<=140&&actor.fibres<=140&&actor.med<=80&&actor.tools<=40);
      monthlyRows.push({month:month+1,food:Number(actor.food.toFixed(2)),health:Number(actor.health.toFixed(2)),morale:Number(actor.morale.toFixed(2)),animalHealth:actor.animals.map(a=>Number(a.health.toFixed(2)))});
    }
    metrics[faction]={months:24,foodShortageMonths,careShortageMonths,stormWoodLoss,stormFibreLoss,lowestFood:Number(lowestFood.toFixed(2)),lowestHealth:Number(lowestHealth.toFixed(2)),endingFood:Number(actor.food.toFixed(2)),endingWood:Number(actor.wood.toFixed(2)),endingHealth:Number(actor.health.toFixed(2)),endingMorale:Number(actor.morale.toFixed(2)),endingAnimals:actor.animals.map(a=>({health:Number(a.health.toFixed(2)),trust:Number(a.trust.toFixed(2)),available:a.available})),firstStableMonth,monthlyRows};
  }
  console.log('TWO-YEAR SEVERE-RESERVE STORM RECOVERY METRICS',JSON.stringify(metrics));
  assert.deepEqual(Object.keys(metrics),['blue','black','girls']);
});

test('four-year low-reserve seasonal economy reports faction shortages without breaking stock and workforce invariants',()=>{
  const metrics={};
  for(const faction of ['blue','black','girls']){
    const actor={
      faction,pop:10,food:20,wood:5,fibres:3,stone:10,med:0,tools:0,
      morale:70,health:100,fatigue:0,security:45,monthIndex:0,
      buildings:{infirmary:1,watch:1},
      people:Array.from({length:10},(_,i)=>({
        id:faction+'-lean-'+i,job:'rest',skill:2+(i%2),health:100,fatigue:0
      })),
      animals:[
        {id:faction+'-lean-squirrel',species:'squirrel',health:80,trust:55,fatigue:20,available:true},
        {id:faction+'-lean-rabbit',species:'rabbit',health:80,trust:55,fatigue:20,available:true}
      ]
    };
    const bySeason={spring:0,summer:0,autumn:0,winter:0};
    const seasons=['spring','summer','autumn','winter'];
    let careShortageMonths=0,foodShortageMonths=0;
    for(let month=0;month<48;month++){
      actor.monthIndex=month;
      const season=seasons[month%12<3?0:month%12<6?1:month%12<9?2:3];
      const jobs=engine.allocateAI(actor);
      const result=engine.monthly(actor,month%12,faction,jobs,true);
      if(result.healthShortage>0){foodShortageMonths++;bySeason[season]++;}
      const care=engine.careAnimals(actor);
      if(care.shortage>0)careShortageMonths++;
      const active=Object.values(result.activeJobCounts).reduce((sum,n)=>sum+n,0);
      assert.ok(active<=Math.floor(actor.pop*.6),faction+' lean workforce cap exceeded in month '+month);
      assert.deepEqual(engine.auditWorkforceIntegrity(actor).issues,[]);
      for(const person of actor.people){
        assert.ok(person.health>=0&&person.health<=100);
        assert.ok(person.fatigue>=0&&person.fatigue<=100);
      }
      for(const key of ['food','wood','fibres','med','tools']){
        assert.ok(Number.isFinite(actor[key])&&actor[key]>=0,faction+' lean '+key+' invalid in month '+month);
      }
      if(month%12===10)engine.applyWeatherImpact(actor,'storm',()=>0.999999);
    }
    metrics[faction]={months:48,foodShortageMonths,careShortageMonths,foodShortagesBySeason:bySeason,endingFood:Number(actor.food.toFixed(2)),endingWood:Number(actor.wood.toFixed(2)),endingHealth:Number(actor.health.toFixed(2))};
  }
  console.log('FOUR-YEAR LOW-RESERVE ECONOMY METRICS',JSON.stringify(metrics));
  assert.deepEqual(Object.keys(metrics),['blue','black','girls']);
});



test('prolonged winter food shortage with simultaneous illness and injury preserves care priority and recovery',()=>{
  const metrics={};
  for(const faction of ['blue','black','girls']){
    const actor={
      faction,pop:25,food:0,wood:20,fibres:20,stone:20,med:6,tools:4,
      morale:65,health:90,fatigue:0,security:55,monthIndex:0,
      buildings:{kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1},
      people:Array.from({length:25},(_,i)=>({
        id:faction+'-medical-'+i,job:'rest',skill:3,health:i===0?62:i===1?66:100,fatigue:0,
        ...(i===0?{injuryMonths:8,healthStatus:'injured'}:{}),
        ...(i===1?{illnessMonths:8,healthStatus:'ill'}:{})
      }))
    };
    let famineMonths=0,shortageResidents=0,treatedMonths=0,injuryTreatments=0,illnessTreatments=0;
    let firstFoodRecoveryMonth=null,firstBothConditionsClearedMonth=null,firstFullHealthRecoveryMonth=null;
    const history=[];
    for(let month=0;month<60;month++){
      actor.monthIndex=month;
      const jobs=engine.allocateAI(actor);
      // First six turns deliberately hold the economy in winter to test a sustained
      // seasonal food deficit; the remaining turns follow the normal calendar.
      const seasonMonth=month<6?9:month%12;
      const result=engine.monthly(actor,seasonMonth,faction,jobs,true);
      if(result.healthShortage>0){famineMonths++;shortageResidents+=result.healthShortage;}
      if(result.peopleTreated>0)treatedMonths++;
      injuryTreatments+=result.injuriesTreated||0;
      illnessTreatments+=result.illnessCasesTreated||0;
      if(firstFoodRecoveryMonth===null&&actor.food>=25)firstFoodRecoveryMonth=month+1;
      const injured=actor.people[0],ill=actor.people[1];
      if(firstBothConditionsClearedMonth===null&&injured.injuryMonths===0&&ill.illnessMonths===0)firstBothConditionsClearedMonth=month+1;
      if(firstFullHealthRecoveryMonth===null&&actor.health>=90&&injured.health>=90&&ill.health>=90)firstFullHealthRecoveryMonth=month+1;
      const active=Object.values(result.activeJobCounts).reduce((sum,n)=>sum+n,0);
      assert.ok(active<=Math.floor(actor.pop*.6),faction+' workforce cap exceeded in month '+month);
      assert.deepEqual(engine.auditWorkforceIntegrity(actor).issues,[],faction+' integrity failure in month '+month);
      assert.ok(Number.isFinite(actor.food)&&actor.food>=0&&actor.food<=135);
      assert.ok(Number.isFinite(actor.med)&&actor.med>=0&&actor.med<=80);
      for(const person of actor.people){
        assert.ok(person.health>=0&&person.health<=100,faction+' resident health invalid in month '+month);
        assert.ok(person.fatigue>=0&&person.fatigue<=100,faction+' resident fatigue invalid in month '+month);
        assert.ok((person.injuryMonths||0)>=0&&Number.isFinite(person.injuryMonths||0));
        assert.ok((person.illnessMonths||0)>=0&&Number.isFinite(person.illnessMonths||0));
      }
      history.push({month:month+1,seasonMonth,food:Number(actor.food.toFixed(2)),shortage:result.healthShortage,health:Number(actor.health.toFixed(2)),injuryMonths:injured.injuryMonths||0,illnessMonths:ill.illnessMonths||0,injuredHealth:Number(injured.health.toFixed(2)),illHealth:Number(ill.health.toFixed(2)),healer:result.activeJobCounts.healer||0,treated:result.peopleTreated||0});
    }
    const injured=actor.people[0],ill=actor.people[1];
    const injuredReturn=engine.assignPerson(actor,injured.id,'gardener');
    const illReturn=engine.assignPerson(actor,ill.id,'gatherer');
    assert.equal(injuredReturn.ok,true,faction+' recovered injured resident could not return to production');
    assert.equal(illReturn.ok,true,faction+' recovered ill resident could not return to production');
    metrics[faction]={months:60,famineMonths,shortageResidents,treatedMonths,injuryTreatments,illnessTreatments,firstFoodRecoveryMonth,firstBothConditionsClearedMonth,firstFullHealthRecoveryMonth,endingFood:Number(actor.food.toFixed(2)),endingHealth:Number(actor.health.toFixed(2)),injuryMonths:injured.injuryMonths||0,illnessMonths:ill.illnessMonths||0,injuredHealth:Number(injured.health.toFixed(2)),illHealth:Number(ill.health.toFixed(2)),returnJobs:{injured:injuredReturn.job,ill:illReturn.job},history};
    assert.ok(famineMonths>=1,faction+' scenario failed to produce food shortage');
    assert.ok(treatedMonths>=1,faction+' infirmary never treated a resident');
    assert.equal(injured.injuryMonths||0,0,faction+' injury did not resolve');
    assert.equal(ill.illnessMonths||0,0,faction+' illness did not resolve');
    assert.ok(firstFoodRecoveryMonth!==null,faction+' food reserve never recovered to population level');
    assert.ok(actor.health>=0&&actor.health<=100,faction+' final village health out of bounds');
    assert.ok(injured.health>=0&&injured.health<=100&&ill.health>=0&&ill.health<=100,faction+' final patient health out of bounds');
  }
  console.log('PROLONGED FOOD SHORTAGE + SIMULTANEOUS MEDICAL RECOVERY METRICS',JSON.stringify(metrics));
  assert.deepEqual(Object.keys(metrics),['blue','black','girls']);
});


test('four-year emergency recovery survives consecutive autumn and winter storms from zero reserves',()=>{
  const metrics={};
  for(const faction of ['blue','black','girls']){
    const actor={
      faction,pop:10,food:0,wood:0,fibres:0,stone:0,med:0,tools:0,
      morale:55,health:100,fatigue:0,security:40,monthIndex:0,
      buildings:{infirmary:1,watch:1},
      people:Array.from({length:10},(_,i)=>({
        id:faction+'-emergency-'+i,job:'rest',skill:2+(i%2),health:100,fatigue:0,
        ...(i===0?{injuryMonths:4,healthStatus:'injured'}:{}),
        ...(i===1?{illnessMonths:4,healthStatus:'ill'}:{})
      })),
      animals:[
        {id:faction+'-emergency-squirrel',species:'squirrel',health:75,trust:50,fatigue:25,available:true},
        {id:faction+'-emergency-rabbit',species:'rabbit',health:75,trust:50,fatigue:25,available:true}
      ]
    };
    let foodShortageMonths=0,careShortageMonths=0,stormMonths=0;
    for(let month=0;month<48;month++){
      actor.monthIndex=month;
      const jobs=engine.allocateAI(actor);
      const result=engine.monthly(actor,month%12,faction,jobs,true);
      if(result.healthShortage>0)foodShortageMonths++;
      const care=engine.careAnimals(actor);
      if(care.shortage>0)careShortageMonths++;
      if(month%12===9||month%12===10||month%12===11){
        engine.applyWeatherImpact(actor,'storm',()=>0.999999);
        stormMonths++;
      }
      assert.deepEqual(engine.auditWorkforceIntegrity(actor).issues,[],faction+' integrity failure in month '+month);
      assert.ok(Object.values(result.activeJobCounts).reduce((sum,n)=>sum+n,0)<=Math.floor(actor.pop*.6),faction+' workforce cap exceeded in month '+month);
      for(const key of ['food','wood','fibres','med','tools']){
        assert.ok(Number.isFinite(actor[key])&&actor[key]>=0,faction+' invalid '+key+' in month '+month);
      }
      assert.ok(actor.health>=0&&actor.health<=100,faction+' village health out of bounds');
      for(const person of actor.people){
        assert.ok(person.health>=0&&person.health<=100,faction+' resident health out of bounds');
        assert.ok(person.fatigue>=0&&person.fatigue<=100,faction+' resident fatigue out of bounds');
      }
      for(const animal of actor.animals){
        assert.ok(animal.health>=0&&animal.health<=100,faction+' animal health out of bounds');
        assert.ok(animal.fatigue>=0&&animal.fatigue<=100,faction+' animal fatigue out of bounds');
      }
    }
    metrics[faction]={months:48,stormMonths,foodShortageMonths,careShortageMonths,endingFood:Number(actor.food.toFixed(2)),endingHealth:Number(actor.health.toFixed(2))};
  }
  console.log('FOUR-YEAR EMERGENCY RECOVERY METRICS',JSON.stringify(metrics));
  assert.deepEqual(Object.keys(metrics),['blue','black','girls']);
});



test('AI expedition planning quarantines duplicate resident identities',()=>{
  const actor=village();
  actor.people=Array.from({length:15},(_,i)=>({
    id:i<2?'duplicate-scout':'unique-scout-'+i,
    job:'rest',skill:3,health:100,fatigue:0
  }));
  actor.food=500;actor.wood=100;actor.fibres=100;
  const result=engine.planAIMission(actor,{seed:77,season:'spring',weather:'calm'},()=>0.1);
  assert.equal(result.launched,true,'a valid team of two distinct residents should remain');
  const team=result.mission.team.map(index=>actor.people[index]);
  assert.equal(team.length,2);
  assert.equal(new Set(team.map(p=>String(p.id))).size,2,'one identity must never occupy two expedition places');
  assert.ok(team.every(p=>!p.identityConflict),'quarantined duplicate records must not leave the village');
  const duplicateCopies=actor.people.filter(p=>p.id==='duplicate-scout');
  assert.equal(duplicateCopies.length,2);
  assert.equal(duplicateCopies.filter(p=>p.identityConflict).length,1,'one canonical duplicate identity may remain, but the extra copy must be quarantined');
  const auditIssues=engine.auditWorkforceIntegrity(actor).issues;
  assert.equal(auditIssues.filter(issue=>issue.code==='duplicate_person_identity').length,1,'integrity audit must continue to flag the retained source duplicate');
});

test('medical reservation does not create a phantom healer when every resident is unavailable',()=>{
  const actor={
    faction:'blue',pop:10,food:40,wood:40,fibres:20,stone:20,med:10,tools:5,
    morale:65,health:80,fatigue:0,monthIndex:0,
    buildings:{infirmary:1,kitchen:1,warehouse:1,workshop:1},
    people:Array.from({length:10},(_,i)=>({
      id:'unavailable-'+i,job:'rest',skill:3,
      health:i===0?70:100,fatigue:95,
      ...(i===0?{injuryMonths:3,healthStatus:'injured'}:{})
    }))
  };
  const jobs=engine.allocateAI(actor);
  const missionWorkers=actor.people.filter(p=>p.missionId).length;
  const activeWorkers=actor.people.filter(p=>p.job!=='rest'&&!p.missionId).length;
  assert.equal(jobs.healer||0,0,'no exhausted resident may be assigned to medical care');
  assert.equal(activeWorkers,0,'unavailable residents must remain at rest');
  assert.equal(missionWorkers+activeWorkers,0);
  assert.ok(missionWorkers+activeWorkers<=Math.floor(actor.pop*.6));
  assert.deepEqual(engine.auditWorkforceIntegrity(actor).issues,[]);
});


test('legacy animalId companion can be reserved and released without losing mission identity',()=>{
  const actor={
    animals:[{animalId:'legacy-squirrel-7',species:'squirrel',health:80,trust:60,fatigue:10,available:true}],
    missions:[{id:'legacy-mission-7',animalId:null}]
  };
  const reserved=engine.assignAnimalToMission(actor,'legacy-squirrel-7','legacy-mission-7');
  assert.equal(reserved.ok,true);
  assert.equal(reserved.animal.missionId,'legacy-mission-7');
  assert.equal(reserved.animal.available,false);
  assert.equal(actor.missions[0].animalId,'legacy-squirrel-7');

  const released=engine.releaseAnimalFromMission(actor,'legacy-squirrel-7');
  assert.ok(released);
  assert.equal(released.missionId,null);
  assert.equal(released.available,true);
  assert.equal(released.fatigue,22);
  assert.equal(actor.missions[0].animalId,null);
  assert.equal(engine.releaseAnimalFromMission(actor,'legacy-squirrel-7'),released);
});

test('legacy animalId release refuses ambiguous records and preserves every reservation',()=>{
  const actor={
    animals:[
      {animalId:'duplicate-legacy',missionId:'mission-a',health:90,trust:70,fatigue:10,available:false},
      {animalId:'duplicate-legacy',missionId:'mission-b',health:90,trust:70,fatigue:10,available:false}
    ],
    missions:[{id:'mission-a',animalId:'duplicate-legacy'},{id:'mission-b',animalId:'duplicate-legacy'}]
  };
  assert.equal(engine.releaseAnimalFromMission(actor,'duplicate-legacy'),null);
  assert.deepEqual(actor.animals.map(a=>a.missionId),['mission-a','mission-b']);
  assert.deepEqual(actor.missions.map(m=>m.animalId),['duplicate-legacy','duplicate-legacy']);
});
