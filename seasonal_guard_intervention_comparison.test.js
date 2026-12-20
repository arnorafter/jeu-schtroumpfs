const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function seeded(seed){let value=seed>>>0;return ()=>{value=(value*1664525+1013904223)>>>0;return value/4294967296;};}
function village(faction,seed,index){
  const people=Array.from({length:15},(_,i)=>({id:`${faction}-${i+1}`,name:`Habitant ${i+1}`,job:'rest',role:'ordinary',health:100,fatigue:0,skill:2,skills:{},traits:[]}));
  const actor={faction,name:faction,aiIndex:index,pop:15,houses:8,food:145,wood:90,fibres:55,stone:28,med:24,tools:10,knowledge:0,health:100,morale:78,security:55,fatigue:0,
    buildings:{garden:1,kitchen:1,warehouse:1,infirmary:1,watch:1,workshop:1},people,
    animals:[{id:`${faction}-squirrel`,species:'squirrel',health:90,trust:65,fatigue:0,available:true,missionId:null}],
    missions:[],construction:null,monthIndex:0,year:1,events:[],eventQueue:[],pendingEvent:null};
  E.initializeAIFaction(actor,seed,index);return actor;
}
function simulate(seed,guardMode){
  const actors=['blue','black','girls'].map((f,i)=>village(f,82000+seed*211,i));
  const world=E.createSharedWorld(20261220+seed,'blue');
  const diplomaticRandom=seeded(101000+seed*1291);
  const missionCounts=actors.map(()=>({launched:0,returned:0}));
  const stats={villageMonths:0,storms:0,zeroWoodMonths:0,zeroFibresMonths:0,foodShortageMonths:0,
    guardedStorms:0,unguardedStorms:0,lowWoodUnguardedStorms:0,woodProduction:0,woodMaintenance:0,
    stormWoodLoss:0,stormFibreLoss:0,missionsLaunched:0,missionsReturned:0,tradeWoodOut:0,tradeWoodIn:0,
    byFaction:Object.fromEntries(['blue','black','girls'].map(f=>[f,{zeroWoodMonths:0,guardedStorms:0,unguardedStorms:0,guardReassignments:0,foodShortageMonths:0}]))};
  for(let monthIndex=0;monthIndex<120;monthIndex++){
    const month=monthIndex%12,season=['spring','summer','autumn','winter'][Math.floor(month/3)];
    const weather=monthIndex%2===0?'storm':season==='winter'?'snow':'rain';
    actors.forEach((actor,i)=>{
      actor.monthIndex=monthIndex+1;actor.year=Math.floor(monthIndex/12)+1;
      const jobs=E.allocateAI(actor);
      if(guardMode&&actor.faction!=='black'&&!(actor.people||[]).some(p=>!p.missionId&&p.job==='guard')&&actor.wood<37.5&&(actor.security??50)<75&&(guardMode==='all_low_stock_months'||(guardMode==='storm_only'&&weather==='storm')||(guardMode==='autumn_only'&&season==='autumn')||(guardMode==='autumn_winter'&&(season==='autumn'||season==='winter')))){
        const replacement=actor.people.filter(p=>!p.missionId&&p.job==='gatherer').sort((a,b)=>(b.fatigue||0)-(a.fatigue||0))[0];
        if(replacement){replacement.job='guard';stats.byFaction[actor.faction].guardReassignments++;}
      }
      const economy=E.monthly(actor,month,actor.faction,jobs,true);
      stats.woodProduction+=economy.woodProd;stats.woodMaintenance+=economy.upkeep.wood;
      if(economy.healthShortage>0){stats.foodShortageMonths++;stats.byFaction[actor.faction].foodShortageMonths++;}
      E.careAnimals(actor);
      const impact=E.applyWeatherImpact(actor,weather,seeded(700000+seed*10007+i*1009+monthIndex*37));
      if(weather==='storm'){
        stats.storms++;stats.stormWoodLoss+=impact.stockLoss.wood;stats.stormFibreLoss+=impact.stockLoss.fibres;
        if(impact.guarded){stats.guardedStorms++;stats.byFaction[actor.faction].guardedStorms++;}
        else{stats.unguardedStorms++;stats.byFaction[actor.faction].unguardedStorms++;}
        if(actor.wood<37.5&&!impact.guarded)stats.lowWoodUnguardedStorms++;
      }
      if(actor.construction)E.advanceHouseConstruction(actor,economy.activeJobCounts.builder||0);
      else if(actor.wood>=8&&actor.fibres>=4&&actor.food>35&&actor.houses*2<=actor.pop+2){
        actor.wood-=8;actor.fibres-=4;actor.construction={id:`guard-house-${guardMode}-${seed}-${i}-${monthIndex}`,name:'Maison champignon',remaining:2,total:2};
      }
      const missionRandom=seeded(800000+seed*11003+i*1013+monthIndex*41);
      E.advanceAIMissions(actor,{seed:20261220+seed+i,year:Math.floor(monthIndex/12)+1,monthIndex:monthIndex+1,season,weather,sharedWorld:world},missionRandom);
      const launched=actor.expeditionsLaunched||0,returned=actor.expeditionsReturned||0;
      stats.missionsLaunched+=Math.max(0,launched-missionCounts[i].launched);
      stats.missionsReturned+=Math.max(0,returned-missionCounts[i].returned);
      missionCounts[i]={launched,returned};
      assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[]);
      for(const resource of ['food','wood','fibres','stone','med'])assert.ok(Number.isFinite(actor[resource])&&actor[resource]>=0);
      stats.villageMonths++;
    });
    const diplomacy=E.advanceAIDiplomacy(actors,world,monthIndex,diplomaticRandom);
    for(const action of diplomacy.actions){
      if(action.type==='trade'&&action.give==='wood')stats.tradeWoodOut+=action.giveAmount;
      if(action.type==='trade'&&action.receive==='wood')stats.tradeWoodIn+=action.receiveAmount;
    }
    actors.forEach(actor=>{
      if(actor.wood===0){stats.zeroWoodMonths++;stats.byFaction[actor.faction].zeroWoodMonths++;}
      if(actor.fibres===0)stats.zeroFibresMonths++;
    });
  }
  return stats;
}
test('guard intervention comparison measures timber protection against food and fibre trade-offs',()=>{
  const baseline={},stormOnly={},autumnOnly={},autumnWinter={},allLowStockMonths={};
  for(let seed=1;seed<=12;seed++){
    for(const [target,mode] of [[baseline,false],[stormOnly,'storm_only'],[autumnOnly,'autumn_only'],[autumnWinter,'autumn_winter'],[allLowStockMonths,'all_low_stock_months']]){
      const m=simulate(seed,mode);
      for(const [k,v] of Object.entries(m)){
        if(typeof v==='number')target[k]=(target[k]||0)+v;
        else if(k==='byFaction')for(const [f,x] of Object.entries(v)){
          target.byFaction=target.byFaction||Object.fromEntries(['blue','black','girls'].map(n=>[n,{zeroWoodMonths:0,guardedStorms:0,unguardedStorms:0,guardReassignments:0,foodShortageMonths:0}]));
          for(const [metric,value] of Object.entries(x))target.byFaction[f][metric]+=value;
        }
      }
    }
  }
  assert.equal(baseline.villageMonths,4320);assert.equal(stormOnly.villageMonths,4320);assert.equal(autumnOnly.villageMonths,4320);assert.equal(autumnWinter.villageMonths,4320);assert.equal(allLowStockMonths.villageMonths,4320);
  assert.equal(baseline.storms,2160);assert.equal(stormOnly.storms,2160);assert.equal(autumnOnly.storms,2160);assert.equal(autumnWinter.storms,2160);assert.equal(allLowStockMonths.storms,2160);
  console.log('GUARD INTERVENTION COMPARISON',JSON.stringify({baseline,stormOnly,autumnOnly,autumnWinter,allLowStockMonths}));
});
