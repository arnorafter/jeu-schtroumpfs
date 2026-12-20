const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function seeded(seed) {
  let value = seed >>> 0;
  return () => { value = (value * 1664525 + 1013904223) >>> 0; return value / 4294967296; };
}
function makeVillage(faction, seed, index) {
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

function simulate(seed,diplomacyEnabled) {
  const factions=['blue','black','girls'];
  const actors=factions.map((f,i)=>makeVillage(f,50000+seed*101,i));
  const randoms=actors.map((_,i)=>seeded(61000+seed*997+i*113));
  const diplomaticRandom=seeded(71000+seed*1297);
  const world=E.createSharedWorld(20261220+seed,'blue');
  const metrics={
    villageMonths:0,foodShortageMonths:0,zeroFoodMonths:0,zeroWoodMonths:0,
    zeroFibresMonths:0,woodProduction:0,woodMaintenance:0,stormWoodLoss:0,
    constructionWoodSpent:0,missionWoodDelta:0,tradeWoodOut:0,tradeWoodIn:0,
    projectWoodSpent:0,aidActions:0,cooperationTreaties:0,jointProjectStages:0,
    missionsLaunched:0,missionsReturned:0
  };
  const missionCounts=actors.map(()=>({launched:0,returned:0}));
  for(let monthIndex=0;monthIndex<120;monthIndex++){
    const year=Math.floor(monthIndex/12)+1,month=monthIndex%12;
    const season=['spring','summer','autumn','winter'][Math.floor(month/3)];
    const weather=month%11===4?'storm':month%7===2?'rain':'calm';
    actors.forEach((actor,i)=>{
      actor.monthIndex=monthIndex+1;actor.year=year;
      const beforeWood=actor.wood;
      const jobs=E.allocateAI(actor);
      const economy=E.monthly(actor,month,actor.faction,jobs,true);
      metrics.woodProduction+=economy.woodProd;
      metrics.woodMaintenance+=economy.upkeep.wood;
      if(economy.healthShortage>0)metrics.foodShortageMonths++;
      E.careAnimals(actor);
      const weatherResult=E.applyWeatherImpact(actor,weather,randoms[i]);
      metrics.stormWoodLoss+=weatherResult.stockLoss.wood;
      if(actor.construction){
        const result=E.advanceHouseConstruction(actor,economy.activeJobCounts.builder||0);
      }else if(actor.wood>=8&&actor.fibres>=4&&actor.food>35&&actor.houses*2<=actor.pop+2){
        actor.wood-=8;actor.fibres-=4;
        metrics.constructionWoodSpent+=8;
        actor.construction={id:`house-${seed}-${i}-${monthIndex}`,name:'Maison champignon',remaining:2,total:2};
      }
      const afterKnownCosts=actor.wood;
      E.advanceAIMissions(actor,{seed:20261220+seed+i,year,monthIndex:monthIndex+1,season,weather,sharedWorld:world},randoms[i]);
      metrics.missionWoodDelta+=actor.wood-afterKnownCosts;
      const launched=actor.expeditionsLaunched||0,returned=actor.expeditionsReturned||0;
      metrics.missionsLaunched+=Math.max(0,launched-missionCounts[i].launched);
      metrics.missionsReturned+=Math.max(0,returned-missionCounts[i].returned);
      missionCounts[i]={launched,returned};
      const audit=E.auditWorkforceIntegrity(actor);
      assert.deepEqual(audit.issues,[],`${actor.faction} workforce seed ${seed}, month ${monthIndex+1}`);
      assert.ok(actor.people.every(p=>Number.isFinite(p.health)&&p.health>=0&&p.health<=100));
      assert.ok(actor.people.every(p=>Number.isFinite(p.fatigue)&&p.fatigue>=0&&p.fatigue<=100));
      assert.ok(actor.food>=0&&actor.wood>=0&&actor.fibres>=0&&actor.med>=0&&actor.stone>=0);
      metrics.villageMonths++;
    });
    if(diplomacyEnabled){
      const diplomacy=E.advanceAIDiplomacy(actors,world,monthIndex,diplomaticRandom);
      metrics.aidActions+=diplomacy.actions.filter(x=>x.type==='aid').length;
      metrics.cooperationTreaties+=diplomacy.treaties.filter(x=>x.type==='cooperation').length;
      for(const action of diplomacy.actions){
        if(action.type==='trade'&&action.give==='wood')metrics.tradeWoodOut+=action.giveAmount;
        if(action.type==='trade'&&action.receive==='wood')metrics.tradeWoodIn+=action.receiveAmount;
        if(action.type==='joint_project')metrics.projectWoodSpent+=4;
        if(action.type==='joint_project')metrics.jointProjectStages++;
      }
    }
    for(const actor of actors){
      if(actor.food===0)metrics.zeroFoodMonths++;
      if(actor.wood===0)metrics.zeroWoodMonths++;
      if(actor.fibres===0)metrics.zeroFibresMonths++;
    }
  }
  return metrics;
}

test('paired ten-year economy isolates the effect of autonomous diplomacy on scarce timber',()=>{
  const aggregate={seeds:8,withoutDiplomacy:{},withDiplomacy:{}};
  const keys=['villageMonths','foodShortageMonths','zeroFoodMonths','zeroWoodMonths','zeroFibresMonths',
    'woodProduction','woodMaintenance','stormWoodLoss','constructionWoodSpent','missionWoodDelta',
    'tradeWoodOut','tradeWoodIn','projectWoodSpent','aidActions','cooperationTreaties',
    'jointProjectStages','missionsLaunched','missionsReturned'];
  for(const key of keys){aggregate.withoutDiplomacy[key]=0;aggregate.withDiplomacy[key]=0;}
  for(let seed=1;seed<=aggregate.seeds;seed++){
    const baseline=simulate(seed,false),active=simulate(seed,true);
    for(const key of keys){aggregate.withoutDiplomacy[key]+=baseline[key];aggregate.withDiplomacy[key]+=active[key];}
  }
  assert.equal(aggregate.withoutDiplomacy.villageMonths,8*3*120);
  assert.equal(aggregate.withDiplomacy.villageMonths,8*3*120);
  assert.equal(aggregate.withoutDiplomacy.zeroFoodMonths,0);
  assert.equal(aggregate.withDiplomacy.zeroFoodMonths,0);
  console.log('PAIRED ECONOMY DIPLOMACY COMPARISON',JSON.stringify(aggregate));
});
