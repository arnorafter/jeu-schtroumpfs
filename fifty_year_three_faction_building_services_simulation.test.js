const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function seeded(seed) {
  let value = seed >>> 0;
  return () => { value = (value * 1664525 + 1013904223) >>> 0; return value / 4294967296; };
}

function village(faction, seed, index) {
  const people = Array.from({length:15}, (_, i) => ({
    id: `${faction}-${seed}-${i+1}`,
    name: `Habitant ${i+1}`,
    job:'rest', role:'ordinary', health:100, fatigue:0, skill:2,
    skills:{}, traits:[]
  }));
  people[0].health=68;
  people[0].injuryMonths=5;
  people[0].healthStatus='injured';
  people[1].health=72;
  people[1].illnessMonths=4;
  people[1].healthStatus='ill';
  const actor = {
    faction, name:faction, aiIndex:index, pop:15, houses:8,
    food:150, wood:70, fibres:45, stone:30, med:18, tools:0,
    knowledge:0, health:100, morale:75, security:32, fatigue:0,
    buildings:{garden:1,kitchen:1,warehouse:1},
    people,
    animals:[
      {id:`${faction}-squirrel-${seed}`,species:'squirrel',name:'Écureuil',health:85,trust:55,fatigue:0,available:true,missionId:null},
      {id:`${faction}-owl-${seed}`,species:'owl',name:'Chouette',health:90,trust:60,fatigue:0,available:true,missionId:null}
    ],
    missions:[], construction:null, monthIndex:0, year:1,
    events:[], eventQueue:[], pendingEvent:null
  };
  E.initializeAIFaction(actor,seed,index);
  return actor;
}

test('three factions sustain building services, care, animals and construction over 50 years on 12 matched seeds', () => {
  const factions=['blue','black','girls'];
  const metrics=Object.fromEntries(factions.map(f=>[f,{
    villageMonths:0, foodShortageMonths:0, zeroFoodMonths:0, zeroWoodMonths:0,
    zeroFibresMonths:0, foodProduction:0, gardenBonusMonths:0, gardenBonusFood:0,
    toolProduction:0, treatments:0, animalFedMonths:0,
    builderAssigned:0, builderActive:0, builderEffectiveWork:0,
    missionWorkerMonths:0, totalFatigue:0,
    constructionStarted:0, constructionCompleted:{workshop:0,infirmary:0,watch:0,house:0},
    constructionPaused:0, storms:0, missionsLaunched:0, missionsReturned:0,
    knowledgeGained:0, maxFoodShortage:0
  }]));

  for(let seedIndex=0;seedIndex<12;seedIndex++){
    const seed=82001+seedIndex*7919;
    const actors=factions.map((f,i)=>village(f,seed,i));
    const randoms=actors.map((_,i)=>seeded(seed+100003+i*997));
    const world=E.createSharedWorld(seed,'blue');
    const missionCounters=actors.map(()=>({launched:0,returned:0}));
    const diplomaticRandom=seeded(seed+900007);

    for(let monthIndex=0;monthIndex<600;monthIndex++){
      const month=monthIndex%12;
      const year=Math.floor(monthIndex/12)+1;
      const season=['spring','summer','autumn','winter'][Math.floor(month/3)];
      actors.forEach((actor,i)=>{
        const faction=factions[i], random=randoms[i];
        actor.monthIndex=monthIndex+1;
        actor.year=year;

        const jobs=E.allocateAI(actor);
        const knowledgeBefore=Number(actor.knowledge)||0;
        const economy=E.monthly(actor,month,faction,jobs,true);
        assert.ok(economy, `${faction} economy result at month ${monthIndex+1}`);
        metrics[faction].villageMonths++;
        metrics[faction].foodProduction+=economy.foodProd||0;
        if(economy.gardenBonus>1){
          metrics[faction].gardenBonusMonths++;
          metrics[faction].gardenBonusFood+=(economy.gardenFoodProd||0)*(1-1/economy.gardenBonus);
        }
        metrics[faction].knowledgeGained+=(Number(actor.knowledge)||0)-knowledgeBefore;
        metrics[faction].builderAssigned+=jobs.builder||0;
        metrics[faction].builderActive+=economy.activeJobCounts.builder||0;
        metrics[faction].builderEffectiveWork+=economy.effectiveJobs.builder||0;
        metrics[faction].missionWorkerMonths+=actor.people.filter(p=>!!p.missionId&&!p.identityConflict).length;
        metrics[faction].totalFatigue+=actor.people.reduce((sum,p)=>sum+(Number(p.fatigue)||0),0)/Math.max(1,actor.people.length);
        if(economy.healthShortage>0){
          metrics[faction].foodShortageMonths++;
          metrics[faction].maxFoodShortage=Math.max(metrics[faction].maxFoodShortage,economy.healthShortage);
        }
        if(actor.food===0)metrics[faction].zeroFoodMonths++;
        if(actor.wood===0)metrics[faction].zeroWoodMonths++;
        if(actor.fibres===0)metrics[faction].zeroFibresMonths++;
        metrics[faction].toolProduction+=economy.toolProd||0;
        metrics[faction].treatments+=economy.peopleTreated||0;

        const animalCare=E.careAnimals(actor);
        metrics[faction].animalFedMonths+=animalCare.fed||0;

        if(actor.construction){
          const progress=E.advanceAIConstruction(actor,economy.activeJobCounts.builder||0);
          if(progress.advanced&&progress.completed)metrics[faction].constructionCompleted[progress.id]++;
          if(!progress.advanced&&progress.reason==='builders_required')metrics[faction].constructionPaused++;
        }else{
          const started=E.startAIConstruction(actor);
          if(started.started)metrics[faction].constructionStarted++;
        }

        const weatherRoll=random();
        const weather=weatherRoll<.08?'storm':weatherRoll<.25?'rain':'calm';
        if(weather==='storm')metrics[faction].storms++;
        E.applyWeatherImpact(actor,weather,random);

        const mission=E.advanceAIMissions(actor,{
          seed:seed+indexSafe(i),year,monthIndex:monthIndex+1,season,weather,sharedWorld:world
        },random);
        assert.ok(mission);
        const launched=actor.expeditionsLaunched||0;
        const returned=actor.expeditionsReturned||0;
        metrics[faction].missionsLaunched+=Math.max(0,launched-missionCounters[i].launched);
        metrics[faction].missionsReturned+=Math.max(0,returned-missionCounters[i].returned);
        missionCounters[i]={launched,returned};

        E.updateSharedWorldDiscovery(world,faction,actor.knownNodes||['clearing'],year,monthIndex+1);
        E.resolveVillageThreat(actor,random);

        const audit=E.auditWorkforceIntegrity(actor);
        assert.deepEqual(audit.issues,[],`${faction} workforce integrity seed ${seed} month ${monthIndex+1}`);
        assert.ok(actor.people.every(p=>Number.isFinite(p.health)&&p.health>=0&&p.health<=100),`${faction} health bounds`);
        assert.ok(actor.people.every(p=>Number.isFinite(p.fatigue)&&p.fatigue>=0&&p.fatigue<=100),`${faction} fatigue bounds`);
        for(const resource of ['food','wood','fibres','stone','med','tools']){
          assert.ok(Number.isFinite(actor[resource])&&actor[resource]>=0,`${faction} ${resource} stock at month ${monthIndex+1}`);
        }
        assert.ok(actor.people.filter(p=>p.job!=='rest'&&!p.missionId).length<=Math.floor(actor.pop*.6),`${faction} 60% workforce cap`);
      });
      E.advanceAIDiplomacy(actors,world,monthIndex,diplomaticRandom);
    }

    actors.forEach((actor,i)=>{
      const faction=factions[i],m=metrics[faction];
      assert.equal(actor.buildings.garden,1,`${faction} garden retained after 50 years, seed ${seed}`);
      assert.equal(actor.buildings.infirmary,1,`${faction} infirmary after 50 years, seed ${seed}`);
      assert.equal(actor.buildings.workshop,1,`${faction} workshop after 50 years, seed ${seed}`);
      assert.equal(actor.buildings.watch,1,`${faction} watchtower after 50 years, seed ${seed}`);
      const saved=E.serializeSaveState(actor);
      assert.equal(saved.ok,true,`${faction} save after 50 years, seed ${seed}`);
      const loaded=E.parseSaveState(saved.serialized);
      assert.equal(loaded.ok,true,`${faction} restore after 50 years, seed ${seed}`);
      assert.deepEqual(E.auditWorkforceIntegrity(loaded.state).issues,[]);
    });
  }

  for(const faction of factions){
    const m=metrics[faction];
    assert.equal(m.villageMonths,12*600);
    assert.ok(m.constructionCompleted.infirmary>=12,`${faction} infirmaries completed: ${JSON.stringify(m)}`);
    assert.ok(m.constructionCompleted.workshop>=12,`${faction} workshops completed: ${JSON.stringify(m)}`);
    assert.ok(m.constructionCompleted.watch>=12,`${faction} watchtowers completed: ${JSON.stringify(m)}`);
    assert.ok(m.toolProduction>0,`${faction} tools production`);
    assert.ok(m.treatments>0,`${faction} medical care`);
    assert.ok(m.animalFedMonths>0,`${faction} animal care`);
    assert.ok(m.gardenBonusMonths>0,`${faction} garden yield bonus applied`);
    assert.ok(m.gardenBonusFood>0,`${faction} additional food from garden levels`);
    assert.ok(m.foodProduction>0,`${faction} food production over 50 years`);
    assert.ok(m.knowledgeGained>0,`${faction} practical knowledge ledger`);
    assert.ok(m.builderAssigned>0,`${faction} builders assigned over 50 years`);
    assert.ok(m.builderActive>0,`${faction} builders active over 50 years`);
    const diagnostic={...m,
      meanAssignedBuildersPerMonth:m.builderAssigned/m.villageMonths,
      meanActiveBuildersPerMonth:m.builderActive/m.villageMonths,
      meanEffectiveBuilderWorkPerMonth:m.builderEffectiveWork/m.villageMonths,
      meanMissionWorkersPerMonth:m.missionWorkerMonths/m.villageMonths,
      meanFatigue:m.totalFatigue/m.villageMonths
    };
    console.log(`BUILDERS-50Y-DIAGNOSTIC ${faction}: ${JSON.stringify(diagnostic)}`);
    console.log(`BUILDINGS-50Y-12SEEDS ${faction}: ${JSON.stringify(m)}`);
  }
});

function indexSafe(i){ return i+1; }


function gardenTestVillage(faction, gardenLevel) {
  return {
    faction, pop:0, food:0, wood:30, fibres:20, stone:20, med:10,
    tools:0, knowledge:0, health:100, morale:70, security:50, fatigue:0,
    houses:0, buildings:{garden:gardenLevel}
  };
}

test('garden levels boost cultivated harvest by 10 percent per level for all factions', () => {
  for (const faction of ['blue','black','girls']) {
    const base=E.monthly(gardenTestVillage(faction,0),0,faction,{gardener:2},true);
    const level1=E.monthly(gardenTestVillage(faction,1),0,faction,{gardener:2},true);
    const level2=E.monthly(gardenTestVillage(faction,2),0,faction,{gardener:2},true);
    const raw=10+(faction==='girls'?.66:0);
    assert.equal(base.gardenBonus,1);
    assert.equal(level1.gardenBonus,1.1);
    assert.equal(level2.gardenBonus,1.2);
    assert.ok(Math.abs(base.gardenFoodProd-raw)<1e-9);
    assert.ok(Math.abs(level1.gardenFoodProd-raw*1.1)<1e-9);
    assert.ok(Math.abs(level2.gardenFoodProd-raw*1.2)<1e-9);
  }
});

test('garden bonus does not increase wild gathering for any faction', () => {
  for (const faction of ['blue','black','girls']) {
    const base=E.monthly(gardenTestVillage(faction,0),0,faction,{gatherer:2},true);
    const boosted=E.monthly(gardenTestVillage(faction,2),0,faction,{gatherer:2},true);
    assert.equal(base.foodProd,2);
    assert.equal(boosted.foodProd,2);
    assert.equal(boosted.gardenBonus,1.2);
  }
});

test('all three factions gain practical knowledge at the same base rate from builders', () => {
  for (const faction of ['blue','black','girls']) {
    const actor=gardenTestVillage(faction,0);
    E.monthly(actor,0,faction,{builder:2},true);
    assert.equal(actor.knowledge,.5,faction);
  }
});
