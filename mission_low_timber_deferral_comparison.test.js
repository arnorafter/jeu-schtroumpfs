const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function seeded(seed){let value=seed>>>0;return ()=>{value=(value*1664525+1013904223)>>>0;return value/4294967296;};}
function village(faction,seed,index){
  const people=Array.from({length:15},(_,i)=>({id:`${faction}-${i+1}`,name:`Habitant ${i+1}`,job:'rest',role:'ordinary',health:100,fatigue:0,skill:2,skills:{},traits:[]}));
  const actor={faction,name:faction,aiIndex:index,pop:15,houses:8,food:145,wood:90,fibres:55,stone:28,med:24,tools:10,
    knowledge:0,health:100,morale:78,security:55,fatigue:0,
    buildings:{garden:1,kitchen:1,warehouse:1,infirmary:1,watch:1,workshop:1},people,
    animals:[{id:`${faction}-squirrel`,species:'squirrel',health:90,trust:65,fatigue:0,available:true,missionId:null}],
    missions:[],construction:null,monthIndex:0,year:1,events:[],eventQueue:[],pendingEvent:null};
  E.initializeAIFaction(actor,82000+seed*211,index);return actor;
}
function simulate(seed,deferLowWoodLaunches){
  const actors=['blue','black','girls'].map((f,i)=>village(f,seed,i));
  const world=E.createSharedWorld(20261220+seed,'blue');
  const diplomaticRandom=seeded(101000+seed*1291);
  const missionRandoms=actors.map((_,i)=>seeded(800000+seed*11003+i*1013));
  const counts=actors.map(()=>({launched:0,returned:0}));
  const stats={villageMonths:0,storms:0,zeroWoodMonths:0,foodShortageMonths:0,zeroFibresMonths:0,
    woodProduction:0,woodMaintenance:0,stormWoodLoss:0,stormFibreLoss:0,constructionWoodSpent:0,
    missionsLaunched:0,missionsReturned:0,missionWorkerMonths:0,blockedLaunchMonths:0,
    tradeWoodOut:0,tradeWoodIn:0,byFaction:Object.fromEntries(['blue','black','girls'].map(f=>[f,{
      zeroWoodMonths:0,missionsLaunched:0,missionsReturned:0,missionWorkerMonths:0,blockedLaunchMonths:0,
      woodProduction:0,woodMaintenance:0,stormWoodLoss:0,constructionWoodSpent:0
    }]))};
  for(let monthIndex=0;monthIndex<120;monthIndex++){
    const month=monthIndex%12,season=['spring','summer','autumn','winter'][Math.floor(month/3)];
    const weather=monthIndex%2===0?'storm':season==='winter'?'snow':'rain';
    actors.forEach((actor,i)=>{
      const factionStats=stats.byFaction[actor.faction];
      actor.monthIndex=monthIndex+1;actor.year=Math.floor(monthIndex/12)+1;
      const economy=E.monthly(actor,month,actor.faction,E.allocateAI(actor),true);
      stats.woodProduction+=economy.woodProd;stats.woodMaintenance+=economy.upkeep.wood;
      factionStats.woodProduction+=economy.woodProd;factionStats.woodMaintenance+=economy.upkeep.wood;
      if(economy.healthShortage>0)stats.foodShortageMonths++;
      E.careAnimals(actor);
      const impact=E.applyWeatherImpact(actor,weather,seeded(700000+seed*10007+i*1009+monthIndex*37));
      if(weather==='storm'){
        stats.storms++;stats.stormWoodLoss+=impact.stockLoss.wood;stats.stormFibreLoss+=impact.stockLoss.fibres;
        factionStats.stormWoodLoss+=impact.stockLoss.wood;
      }
      if(actor.construction)E.advanceHouseConstruction(actor,economy.activeJobCounts.builder||0);
      else if(actor.wood>=8&&actor.fibres>=4&&actor.food>35&&actor.houses*2<=actor.pop+2){
        actor.wood-=8;actor.fibres-=4;stats.constructionWoodSpent+=8;factionStats.constructionWoodSpent+=8;
        actor.construction={id:`mission-deferral-${seed}-${i}-${monthIndex}`,name:'Maison champignon',remaining:2,total:2};
      }
      if(deferLowWoodLaunches&&!actor.missions.length){
        const threshold=actor.faction==='black'?Math.max(18,actor.pop*1.2):Math.max(30,actor.pop*2.5);
        if(actor.wood<threshold){actor.missionCooldown=Math.max(2,actor.missionCooldown||0);stats.blockedLaunchMonths++;factionStats.blockedLaunchMonths++;}
      }
      const activeMissionWorkers=actor.people.filter(p=>p.missionId).length;
      stats.missionWorkerMonths+=activeMissionWorkers;factionStats.missionWorkerMonths+=activeMissionWorkers;
      E.advanceAIMissions(actor,{seed:20261220+seed+i,year:Math.floor(monthIndex/12)+1,monthIndex:monthIndex+1,season,weather,sharedWorld:world},missionRandoms[i]);
      const launched=actor.expeditionsLaunched||0,returned=actor.expeditionsReturned||0;
      const newLaunches=Math.max(0,launched-counts[i].launched),newReturns=Math.max(0,returned-counts[i].returned);
      stats.missionsLaunched+=newLaunches;stats.missionsReturned+=newReturns;
      factionStats.missionsLaunched+=newLaunches;factionStats.missionsReturned+=newReturns;
      counts[i]={launched,returned};
      assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
      for(const resource of ['food','wood','fibres','stone','med'])assert.ok(Number.isFinite(actor[resource])&&actor[resource]>=0);
      stats.villageMonths++;
    });
    const diplomacy=E.advanceAIDiplomacy(actors,world,monthIndex,diplomaticRandom);
    for(const action of diplomacy.actions){
      if(action.type==='trade'&&action.give==='wood')stats.tradeWoodOut+=action.giveAmount;
      if(action.type==='trade'&&action.receive==='wood')stats.tradeWoodIn+=action.receiveAmount;
    }
    for(const actor of actors)if(actor.wood===0){stats.zeroWoodMonths++;stats.byFaction[actor.faction].zeroWoodMonths++;}
    for(const actor of actors)if(actor.fibres===0)stats.zeroFibresMonths++;
  }
  for(const actor of actors){
    const saved=E.serializeSaveState(actor);assert.equal(saved.ok,true);
    assert.equal(E.parseSaveState(saved.serialized).ok,true);
  }
  return stats;
}
test('matched seasonal simulation measures deferring new expeditions below timber safety reserve',()=>{
  const baseline={},deferred={};
  for(let seed=1;seed<=12;seed++){
    for(const [target,flag] of [[baseline,false],[deferred,true]]){
      const m=simulate(seed,flag);
      for(const [k,v] of Object.entries(m)){
        if(typeof v==='number')target[k]=(target[k]||0)+v;
        else if(k==='byFaction')for(const [f,x] of Object.entries(v)){
          target.byFaction=target.byFaction||Object.fromEntries(['blue','black','girls'].map(n=>[n,{zeroWoodMonths:0,missionsLaunched:0,missionsReturned:0,missionWorkerMonths:0,blockedLaunchMonths:0,woodProduction:0,woodMaintenance:0,stormWoodLoss:0,constructionWoodSpent:0}]));
          for(const [metric,value] of Object.entries(x))target.byFaction[f][metric]+=value;
        }
      }
    }
  }
  assert.equal(baseline.villageMonths,4320);assert.equal(deferred.villageMonths,4320);
  assert.equal(baseline.storms,2160);assert.equal(deferred.storms,2160);
  console.log('MISSION LOW-TIMBER DEFERRAL COMPARISON',JSON.stringify({baseline,deferred}));
});
