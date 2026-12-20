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
function simulate(stormInterval){
  const metrics={villageMonths:0,storms:0,zeroWoodMonths:0,foodShortageMonths:0,byFaction:{}};
  for(const faction of ['blue','black','girls']){
    metrics.byFaction[faction]={zeroWoodMonths:0,woodProduction:0,woodMaintenance:0,stormWoodLoss:0,constructionWoodSpent:0,endingWood:0};
  }
  for(let seed=1;seed<=4;seed++){
    const factions=['blue','black','girls'];
    const actors=factions.map((f,i)=>village(f,82000+seed*211,i));
    for(let monthIndex=0;monthIndex<120;monthIndex++){
      const month=monthIndex%12,season=['spring','summer','autumn','winter'][Math.floor(month/3)];
      const isStorm=monthIndex%stormInterval===0;
      const weather=isStorm?'storm':season==='winter'?'snow':'rain';
      actors.forEach((actor,i)=>{
        const stats=metrics.byFaction[actor.faction];
        actor.monthIndex=monthIndex+1;actor.year=Math.floor(monthIndex/12)+1;
        const economy=E.monthly(actor,month,actor.faction,E.allocateAI(actor),true);
        stats.woodProduction+=economy.woodProd;
        stats.woodMaintenance+=economy.upkeep.wood;
        if(economy.healthShortage>0)metrics.foodShortageMonths++;
        E.careAnimals(actor);
        const weatherRandom=seeded(700000+seed*10007+i*1009+monthIndex*37);
        const impact=E.applyWeatherImpact(actor,weather,weatherRandom);
        if(isStorm){metrics.storms++;stats.stormWoodLoss+=impact.stockLoss.wood;}
        if(actor.construction){
          E.advanceHouseConstruction(actor,economy.activeJobCounts.builder||0);
        }else if(actor.wood>=8&&actor.fibres>=4&&actor.food>35&&actor.houses*2<=actor.pop+2){
          actor.wood-=8;actor.fibres-=4;stats.constructionWoodSpent+=8;
          actor.construction={id:`compare-house-${stormInterval}-${seed}-${i}-${monthIndex}`,name:'Maison champignon',remaining:2,total:2};
        }
        assert.ok(actor.wood>=0&&actor.fibres>=0&&actor.food>=0);
        metrics.villageMonths++;
      });
      actors.forEach(actor=>{
        if(actor.wood===0){metrics.zeroWoodMonths++;metrics.byFaction[actor.faction].zeroWoodMonths++;}
      });
    }
    actors.forEach(actor=>{metrics.byFaction[actor.faction].endingWood+=actor.wood;});
  }
  return metrics;
}

test('paired seasonal economy compares one storm every two months with one every four months',()=>{
  const extreme=simulate(2);
  const moderate=simulate(4);
  assert.equal(extreme.villageMonths,4*3*120);
  assert.equal(moderate.villageMonths,4*3*120);
  assert.equal(extreme.storms,4*3*60);
  assert.equal(moderate.storms,4*3*30);
  assert.ok(extreme.zeroWoodMonths>=moderate.zeroWoodMonths,
    'the more frequent storm profile should not improve aggregate timber stockouts');
  console.log('SEASONAL FREQUENCY COMPARISON',JSON.stringify({extreme,moderate}));
});
