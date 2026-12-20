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
function simulate(seed,mode){
  const actors=['blue','black','girls'].map((f,i)=>village(f,82000+seed*211,i));
  const world=E.createSharedWorld(20261220+seed,'blue');
  const diplomaticRandom=seeded(101000+seed*1291);
  const previousMissionCounts=actors.map(()=>({launched:0,returned:0}));
  const metrics={
    villageMonths:0,storms:0,zeroWoodMonths:0,foodShortageMonths:0,
    woodProduction:0,woodMaintenance:0,stormWoodLoss:0,constructionWoodSpent:0,
    missionWoodDelta:0,missionsLaunched:0,missionsReturned:0,
    tradeWoodOut:0,tradeWoodIn:0,projectWoodSpent:0,jointProjectStages:0,
    byFaction:Object.fromEntries(['blue','black','girls'].map(f=>[f,{zeroWoodMonths:0,firstZeroWoodMonth:null}])),
    bySeason:Object.fromEntries(['spring','summer','autumn','winter'].map(s=>[s,{zeroWoodMonths:0}]))
  };
  for(let monthIndex=0;monthIndex<120;monthIndex++){
    const month=monthIndex%12,season=['spring','summer','autumn','winter'][Math.floor(month/3)];
    const weather=monthIndex%2===0?'storm':season==='winter'?'snow':'rain';
    actors.forEach((actor,i)=>{
      actor.monthIndex=monthIndex+1;actor.year=Math.floor(monthIndex/12)+1;
      const economy=E.monthly(actor,month,actor.faction,E.allocateAI(actor),true);
      metrics.woodProduction+=economy.woodProd;
      metrics.woodMaintenance+=economy.upkeep.wood;
      if(economy.healthShortage>0)metrics.foodShortageMonths++;
      E.careAnimals(actor);
      const weatherRandom=seeded(700000+seed*10007+i*1009+monthIndex*37);
      const impact=E.applyWeatherImpact(actor,weather,weatherRandom);
      if(weather==='storm'){metrics.storms++;metrics.stormWoodLoss+=impact.stockLoss.wood;}
      if(actor.construction){
        E.advanceHouseConstruction(actor,economy.activeJobCounts.builder||0);
      }else if(actor.wood>=8&&actor.fibres>=4&&actor.food>35&&actor.houses*2<=actor.pop+2){
        actor.wood-=8;actor.fibres-=4;metrics.constructionWoodSpent+=8;
        actor.construction={id:`factor-house-${mode}-${seed}-${i}-${monthIndex}`,name:'Maison champignon',remaining:2,total:2};
      }
      if(mode!=='economy'){
        const beforeMissionWood=actor.wood;
        const missionRandom=seeded(800000+seed*11003+i*1013+monthIndex*41);
        E.advanceAIMissions(actor,{seed:20261220+seed+i,year:Math.floor(monthIndex/12)+1,monthIndex:monthIndex+1,season,weather,sharedWorld:world},missionRandom);
        metrics.missionWoodDelta+=actor.wood-beforeMissionWood;
        const launched=actor.expeditionsLaunched||0,returned=actor.expeditionsReturned||0;
        metrics.missionsLaunched+=Math.max(0,launched-previousMissionCounts[i].launched);
        metrics.missionsReturned+=Math.max(0,returned-previousMissionCounts[i].returned);
        previousMissionCounts[i]={launched,returned};
      }
      assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
      for(const resource of ['food','wood','fibres','stone','med']){
        assert.ok(Number.isFinite(actor[resource])&&actor[resource]>=0);
      }
      metrics.villageMonths++;
    });
    if(mode==='missions_diplomacy'){
      const diplomacy=E.advanceAIDiplomacy(actors,world,monthIndex,diplomaticRandom);
      for(const action of diplomacy.actions){
        if(action.type==='trade'&&action.give==='wood')metrics.tradeWoodOut+=action.giveAmount;
        if(action.type==='trade'&&action.receive==='wood')metrics.tradeWoodIn+=action.receiveAmount;
        if(action.type==='joint_project'){metrics.projectWoodSpent+=4;metrics.jointProjectStages++;}
      }
    }
    actors.forEach(actor=>{
      if(actor.wood===0){
        metrics.zeroWoodMonths++;
        const stats=metrics.byFaction[actor.faction];
        stats.zeroWoodMonths++;
        if(stats.firstZeroWoodMonth===null)stats.firstZeroWoodMonth={seed,month:monthIndex+1,season};
        metrics.bySeason[season].zeroWoodMonths++;
      }
    });
  }
  for(const actor of actors){
    const saved=E.serializeSaveState(actor);
    assert.equal(saved.ok,true,`${mode} ${actor.faction} save seed ${seed}`);
    const loaded=E.parseSaveState(saved.serialized);
    assert.equal(loaded.ok,true,`${mode} ${actor.faction} restore seed ${seed}`);
  }
  return metrics;
}

test('factorial storm simulation isolates economy, missions and diplomacy with matched seeds',()=>{
  const results={economy:{byFaction:{},bySeason:{}},missions:{byFaction:{},bySeason:{}},missions_diplomacy:{byFaction:{},bySeason:{}}};
  for(let seed=1;seed<=4;seed++){
    for(const mode of Object.keys(results)){
      const metrics=simulate(seed,mode);
      for(const [key,value] of Object.entries(metrics)){
        if(typeof value==='number')results[mode][key]=(results[mode][key]||0)+value;
        else if(key==='byFaction'||key==='bySeason'){
          for(const [group,stats] of Object.entries(value)){
            results[mode][key][group]=results[mode][key][group]||{zeroWoodMonths:0,firstZeroWoodMonth:null};
            results[mode][key][group].zeroWoodMonths+=stats.zeroWoodMonths;
            if(results[mode][key][group].firstZeroWoodMonth===null&&stats.firstZeroWoodMonth)
              results[mode][key][group].firstZeroWoodMonth=stats.firstZeroWoodMonth;
          }
        }
      }
    }
  }
  for(const mode of Object.keys(results)){
    assert.equal(results[mode].villageMonths,4*3*120);
    assert.equal(results[mode].storms,4*3*60);
  }
  console.log('FACTORIAL SEASONAL SYSTEMS COMPARISON',JSON.stringify(results));
});
