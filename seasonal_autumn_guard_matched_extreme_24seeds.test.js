const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');
function seeded(seed){let value=seed>>>0;return ()=>{value=(value*1664525+1013904223)>>>0;return value/4294967296;};}
function village(faction,seed,index){
  const people=Array.from({length:15},(_,i)=>({id:`${faction}-${i+1}`,name:`Habitant ${i+1}`,job:'rest',role:'ordinary',health:100,fatigue:0,skill:2,skills:{},traits:[]}));
  const actor={faction,name:faction,aiIndex:index,pop:15,houses:8,food:145,wood:90,fibres:55,stone:28,med:24,tools:10,
    health:100,morale:78,security:55,fatigue:0,buildings:{garden:1,kitchen:1,warehouse:1,infirmary:1,watch:1,workshop:1},
    people,animals:[{id:`${faction}-squirrel`,species:'squirrel',health:90,trust:65,fatigue:0,available:true,missionId:null}],
    missions:[],construction:null,monthIndex:0,year:1,events:[],eventQueue:[],pendingEvent:null};
  E.initializeAIFaction(actor,82000+seed*211,index);return actor;
}
function simulate(useAutumnGuard){
  const total={villageMonths:0,storms:0,zeroWoodMonths:0,zeroFibresMonths:0,foodShortageMonths:0,bySeason:Object.fromEntries(['spring','summer','autumn','winter'].map(s=>[s,0])),
    byFactionSeason:Object.fromEntries(['blue','black','girls'].map(f=>[f,Object.fromEntries(['spring','summer','autumn','winter'].map(s=>[s,0]))])),
    missionsLaunched:0,missionsReturned:0,missionWorkerMonths:0,knownNodeDiscoveries:0,contacts:0,
    woodProduction:0,woodMaintenance:0,stormWoodLoss:0,tradeWoodOut:0,tradeWoodIn:0,
    byFaction:Object.fromEntries(['blue','black','girls'].map(f=>[f,{zeroWoodMonths:0,missionsLaunched:0,missionsReturned:0,knownNodes:0,contacts:0,woodProduction:0,woodMaintenance:0,stormWoodLoss:0,constructionWoodSpent:0,missionWoodDelta:0,woodTradeOut:0,woodTradeIn:0,minimumWood:Infinity,endingWood:0,missionWorkerMonths:0}]))};
  for(let seed=1;seed<=24;seed++){
    const actors=['blue','black','girls'].map((f,i)=>village(f,seed,i));
    const world=E.createSharedWorld(20261220+seed,'blue');
    const missionRandoms=actors.map((_,i)=>seeded(800000+seed*11003+i*1013));
    const diplomaticRandom=seeded(101000+seed*1291);
    const counts=actors.map(()=>({launched:0,returned:0}));
    for(let monthIndex=0;monthIndex<120;monthIndex++){
      const month=monthIndex%12,season=['spring','summer','autumn','winter'][Math.floor(month/3)];
      const weather=monthIndex%2===0?'storm':season==='winter'?'snow':'rain';
      actors.forEach((actor,i)=>{
        actor.monthIndex=monthIndex+1;actor.year=Math.floor(monthIndex/12)+1;
        const factionStats=total.byFaction[actor.faction];
        const actualMonthIndex=actor.monthIndex;
        if(!useAutumnGuard)actor.monthIndex=1;
        const jobs=E.allocateAI(actor);
        actor.monthIndex=actualMonthIndex;
        const economy=E.monthly(actor,month,actor.faction,jobs,true);
        total.woodProduction+=economy.woodProd;total.woodMaintenance+=economy.upkeep.wood;
        factionStats.woodProduction+=economy.woodProd;factionStats.woodMaintenance+=economy.upkeep.wood;
        const missionWorkers=actor.people.filter(p=>p.missionId).length;
        factionStats.missionWorkerMonths+=missionWorkers;
        if(economy.healthShortage>0)total.foodShortageMonths++;
        E.careAnimals(actor);
        const impact=E.applyWeatherImpact(actor,weather,seeded(700000+seed*10007+i*1009+monthIndex*37));
        if(weather==='storm'){total.storms++;total.stormWoodLoss+=impact.stockLoss.wood;factionStats.stormWoodLoss+=impact.stockLoss.wood;}
        if(actor.construction)E.advanceHouseConstruction(actor,economy.activeJobCounts.builder||0);
        else if(actor.wood>=8&&actor.fibres>=4&&actor.food>35&&actor.houses*2<=actor.pop+2){
          actor.wood-=8;actor.fibres-=4;factionStats.constructionWoodSpent+=8;actor.construction={id:`moderate-${seed}-${i}-${monthIndex}`,name:'Maison champignon',remaining:2,total:2};
        }
        total.missionWorkerMonths+=missionWorkers;
        const woodBeforeMission=actor.wood;
        E.advanceAIMissions(actor,{seed:20261220+seed+i,year:Math.floor(monthIndex/12)+1,monthIndex:monthIndex+1,season,weather,sharedWorld:world},missionRandoms[i]);
        factionStats.missionWoodDelta+=actor.wood-woodBeforeMission;
        const launched=actor.expeditionsLaunched||0,returned=actor.expeditionsReturned||0;
        const ld=Math.max(0,launched-counts[i].launched),rd=Math.max(0,returned-counts[i].returned);
        total.missionsLaunched+=ld;total.missionsReturned+=rd;
        total.byFaction[actor.faction].missionsLaunched+=ld;total.byFaction[actor.faction].missionsReturned+=rd;
        counts[i]={launched,returned};
        assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
        for(const resource of ['food','wood','fibres','stone','med'])assert.ok(Number.isFinite(actor[resource])&&actor[resource]>=0);
        total.villageMonths++;
      });
      const diplomacy=E.advanceAIDiplomacy(actors,world,monthIndex,diplomaticRandom);
      for(const action of diplomacy.actions){
        if(action.type==='trade'&&action.give==='wood'){
          total.tradeWoodOut+=action.giveAmount;total.tradeWoodIn+=action.giveAmount;
          total.byFaction[action.giveFaction].woodTradeOut+=action.giveAmount;
          total.byFaction[action.receiveFaction].woodTradeIn+=action.giveAmount;
        }
        if(action.type==='trade'&&action.receive==='wood'){
          total.tradeWoodOut+=action.receiveAmount;
          total.tradeWoodIn+=action.receiveAmount;
          total.byFaction[action.receiveFaction].woodTradeOut+=action.receiveAmount;
          total.byFaction[action.giveFaction].woodTradeIn+=action.receiveAmount;
        }
      }
      for(const actor of actors){
        total.byFaction[actor.faction].minimumWood=Math.min(total.byFaction[actor.faction].minimumWood,actor.wood);
        if(actor.wood===0){total.zeroWoodMonths++;total.byFaction[actor.faction].zeroWoodMonths++;total.bySeason[season]++;total.byFactionSeason[actor.faction][season]++;}
        if(actor.fibres===0)total.zeroFibresMonths++;
      }
    }
    for(const actor of actors){
      total.knownNodeDiscoveries+=(actor.knownNodes||[]).length-2;
      total.byFaction[actor.faction].knownNodes+=(actor.knownNodes||[]).length;
      const contacts=(world.contactsBy?.[actor.faction]||[]).length;
      total.contacts+=contacts;total.byFaction[actor.faction].contacts+=contacts;
      total.byFaction[actor.faction].endingWood+=actor.wood;
      const saved=E.serializeSaveState(actor);assert.equal(saved.ok,true);
      assert.equal(E.parseSaveState(saved.serialized).ok,true);
    }
  }
  assert.equal(total.villageMonths,8640);
  assert.equal(total.storms,4320);
  assert.equal(total.foodShortageMonths,0);
  assert.equal(total.zeroFibresMonths,0);
  assert.ok(total.missionsLaunched>0&&total.missionsReturned>0);
  return total;
}
test('matched 24-seed extreme-weather simulation measures autumn guard impact',()=>{
  const withAutumnGuard=simulate(true);
  const withoutAutumnGuard=simulate(false);
  assert.equal(withAutumnGuard.villageMonths,8640);
  assert.equal(withoutAutumnGuard.villageMonths,8640);
  assert.ok(withAutumnGuard.zeroWoodMonths<=withoutAutumnGuard.zeroWoodMonths,
    'autumn guard must not increase aggregate timber stockouts in the matched extreme-weather profile');
  console.log('MATCHED AUTUMN GUARD IMPACT',JSON.stringify({withAutumnGuard,withoutAutumnGuard}));
});
