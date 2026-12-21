const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function seeded(seed){
  let value=seed>>>0;
  return ()=>{value=(value*1664525+1013904223)>>>0;return value/4294967296;};
}
function village(faction,seed,index){
  const people=Array.from({length:15},(_,i)=>({
    id:`${faction}-${i+1}`,name:`Habitant ${i+1}`,job:'rest',
    role:'ordinary',health:100,fatigue:0,skill:2,skills:{},traits:[]
  }));
  const actor={
    faction,name:faction,aiIndex:index,pop:15,houses:8,
    food:145,wood:90,fibres:55,stone:28,med:24,tools:10,
    knowledge:0,health:100,morale:78,security:55,fatigue:0,
    buildings:{garden:1,kitchen:1,warehouse:1,infirmary:1,watch:1,workshop:1},
    people,animals:[{id:`${faction}-squirrel`,species:'squirrel',health:90,trust:65,fatigue:0,available:true,missionId:null}],
    missions:[],construction:null,monthIndex:0,year:1,events:[],eventQueue:[],pendingEvent:null
  };
  E.initializeAIFaction(actor,seed,index);
  return actor;
}

function severeWeather(monthIndex){
  const month=monthIndex%12;
  const winter=month>=9;
  if(monthIndex%2===0)return 'storm';
  return winter?'snow':'rain';
}

test('multi-seed seasonal stress simulation preserves state invariants under frequent storms',()=>{
  const metrics={
    seeds:4,villageMonths:0,storms:0,foodShortageMonths:0,
    zeroFoodMonths:0,zeroWoodMonths:0,zeroFibresMonths:0,
    stormWoodLoss:0,stormFibreLoss:0,missionsLaunched:0,missionsReturned:0,
    minimumFood:Infinity,minimumWood:Infinity,minimumFibres:Infinity,
    byFaction:Object.fromEntries(['blue','black','girls'].map(f=>[f,{
      zeroWoodMonths:0,woodProduction:0,woodMaintenance:0,stormWoodLoss:0,
      constructionWoodSpent:0,missionWoodDelta:0,firstZeroWoodMonth:null
    }])),
    bySeason:Object.fromEntries(['spring','summer','autumn','winter'].map(s=>[s,{zeroWoodMonths:0}]))
  };
  for(let seed=1;seed<=metrics.seeds;seed++){
    const factions=['blue','black','girls'];
    const actors=factions.map((f,i)=>village(f,82000+seed*211,i));
    const randoms=actors.map((_,i)=>seeded(91000+seed*991+i*137));
    const diplomaticRandom=seeded(101000+seed*1291);
    const previousMissionCounts=actors.map(()=>({launched:0,returned:0}));
    const world=E.createSharedWorld(20261220+seed,'blue');

    for(let monthIndex=0;monthIndex<120;monthIndex++){
      const year=Math.floor(monthIndex/12)+1,month=monthIndex%12;
      const season=['spring','summer','autumn','winter'][Math.floor(month/3)];
      const weather=severeWeather(monthIndex);
      actors.forEach((actor,i)=>{
        actor.monthIndex=monthIndex+1;actor.year=year;
        const factionStats=metrics.byFaction[actor.faction];
        const jobs=E.allocateAI(actor);
        const stocksBeforeMonthly={wood:actor.wood,fibres:actor.fibres};
        const economy=E.monthly(actor,month,actor.faction,jobs,true);
        const woodCap=120+20*(actor.buildings.warehouse||0);
        const fibreCap=120+20*(actor.buildings.warehouse||0);
        const expectedWood=Math.min(woodCap,Math.max(0,stocksBeforeMonthly.wood+economy.woodProd-economy.upkeep.wood));
        const expectedFibres=Math.min(fibreCap,Math.max(0,stocksBeforeMonthly.fibres+economy.fibreProd-economy.upkeep.fibres));
        assert.ok(Math.abs(actor.wood-expectedWood)<1e-9, `${actor.faction} monthly wood production/upkeep accounting at month ${monthIndex+1}`);
        assert.ok(Math.abs(actor.fibres-expectedFibres)<1e-9, `${actor.faction} monthly fibre production/upkeep accounting at month ${monthIndex+1}`);
        factionStats.woodProduction+=economy.woodProd;
        factionStats.woodMaintenance+=economy.upkeep.wood;
        assert.ok(economy);
        if(economy.healthShortage>0)metrics.foodShortageMonths++;
        E.careAnimals(actor);
        const weatherResult=E.applyWeatherImpact(actor,weather,randoms[i]);
        if(weather==='storm'){
          metrics.storms++;
          metrics.stormWoodLoss+=weatherResult.stockLoss.wood;
          metrics.stormFibreLoss+=weatherResult.stockLoss.fibres;
          factionStats.stormWoodLoss+=weatherResult.stockLoss.wood;
        }
        if(actor.construction){
          E.advanceHouseConstruction(actor,economy.activeJobCounts.builder||0);
        }else if(actor.wood>=8&&actor.fibres>=4&&actor.food>35&&actor.houses*2<=actor.pop+2){
          actor.wood-=8;actor.fibres-=4;
          factionStats.constructionWoodSpent+=8;
          actor.construction={id:`stress-house-${seed}-${i}-${monthIndex}`,name:'Maison champignon',remaining:2,total:2};
        }
        const woodBeforeMissions=actor.wood;
        E.advanceAIMissions(actor,{seed:20261220+seed+i,year,monthIndex:monthIndex+1,season,weather,sharedWorld:world},randoms[i]);
        factionStats.missionWoodDelta+=actor.wood-woodBeforeMissions;
        const launched=actor.expeditionsLaunched||0,returned=actor.expeditionsReturned||0;
        metrics.missionsLaunched+=Math.max(0,launched-previousMissionCounts[i].launched);
        metrics.missionsReturned+=Math.max(0,returned-previousMissionCounts[i].returned);
        previousMissionCounts[i]={launched,returned};

        const audit=E.auditWorkforceIntegrity(actor);
        assert.deepEqual(audit.issues,[],`${actor.faction} workforce seed ${seed}, month ${monthIndex+1}`);
        for(const resource of ['food','wood','fibres','stone','med']){
          assert.ok(Number.isFinite(actor[resource]),`${actor.faction} ${resource} must stay finite`);
          assert.ok(actor[resource]>=0,`${actor.faction} ${resource} must not become negative`);
        }
        assert.ok(actor.people.every(p=>Number.isFinite(p.health)&&p.health>=0&&p.health<=100));
        assert.ok(actor.people.every(p=>Number.isFinite(p.fatigue)&&p.fatigue>=0&&p.fatigue<=100));
        metrics.minimumFood=Math.min(metrics.minimumFood,actor.food);
        metrics.minimumWood=Math.min(metrics.minimumWood,actor.wood);
        metrics.minimumFibres=Math.min(metrics.minimumFibres,actor.fibres);
        metrics.villageMonths++;
      });
      E.advanceAIDiplomacy(actors,world,monthIndex,diplomaticRandom);
      for(const actor of actors){
        if(actor.food===0)metrics.zeroFoodMonths++;
        if(actor.wood===0){
          metrics.zeroWoodMonths++;
          const stats=metrics.byFaction[actor.faction];
          stats.zeroWoodMonths++;
          if(stats.firstZeroWoodMonth===null)stats.firstZeroWoodMonth={seed,month:monthIndex+1,season};
          metrics.bySeason[season].zeroWoodMonths++;
        }
        if(actor.fibres===0)metrics.zeroFibresMonths++;
      }
    }
    for(const actor of actors){
      const saved=E.serializeSaveState(actor);
      assert.equal(saved.ok,true,`${actor.faction} final stress save seed ${seed}`);
      const loaded=E.parseSaveState(saved.serialized);
      assert.equal(loaded.ok,true,`${actor.faction} final stress restore seed ${seed}`);
      assert.deepEqual(E.auditWorkforceIntegrity(loaded.state).issues,[]);
      const resourceSnapshot=state=>Object.fromEntries(['food','wood','fibres','stone','med','tools'].map(key=>[key,state[key]]));
      assert.deepEqual(
        resourceSnapshot(loaded.state),
        resourceSnapshot(actor),
        `${actor.faction} resource stocks must survive final save/restore for seed ${seed}`
      );
    }
  }
  assert.equal(metrics.villageMonths,4*3*120);
  assert.equal(metrics.storms,4*3*60);
  console.log('SEASONAL STRESS METRICS',JSON.stringify(metrics));
});
