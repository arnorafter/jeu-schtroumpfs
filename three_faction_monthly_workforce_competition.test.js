const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function village(faction){
  const people=Array.from({length:20},(_,i)=>({
    id:`${faction}-${i+1}`,
    name:`Habitant ${i+1}`,
    role:i<2?'scout':i<7?'gardener':i<9?'cook':i<11?'steward':i<13?'builder':i<14?'healer':'ordinary',
    job:i<2?'scout':i<7?'gardener':i<9?'cook':i<11?'steward':i<13?'builder':i<14?'healer':'rest',
    health:100,fatigue:0,skill:2,skills:{agriculture:3,construction:3},traits:[]
  }));
  return {
    faction,pop:20,houses:10,food:55,wood:40,fibres:25,stone:20,med:10,tools:4,
    health:100,morale:70,security:55,fatigue:0,
    buildings:{garden:1,kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1},
    people,animals:[],missions:[],construction:null,monthIndex:1,year:1
  };
}

test('three factions arbitrate mission crews against monthly food, services, upkeep and construction workforce',()=>{
  const results={};
  for(const faction of ['blue','black','girls']){
    const actor=village(faction);
    const before={food:actor.food,wood:actor.wood,fibres:actor.fibres};
    const mission={id:`${faction}-expedition-1`,team:[0,1]};
    const reserved=E.reserveMissionTeam(actor,mission);
    assert.equal(reserved.ok,true,`${faction} mission crew reservation`);
    actor.missions.push(mission);

    const jobs=E.allocateAI(actor);
    const missionWorkers=actor.people.filter(p=>!!p.missionId&&!p.identityConflict).length;
    const plannedWorkers=Object.entries(jobs).filter(([job])=>job!=='rest').reduce((sum,[,n])=>sum+(Number(n)||0),0);
    assert.equal(missionWorkers,2);
    assert.ok(plannedWorkers<=10,`${faction} AI allocation must leave two of the twelve work slots to the mission`);

    actor.construction={id:'house',remaining:2,total:2};
    const economy=E.monthly(actor,0,faction,jobs,true);
    const activeWorkers=Object.values(economy.activeJobCounts).reduce((sum,n)=>sum+(Number(n)||0),0);
    assert.ok(activeWorkers+missionWorkers<=12,`${faction} monthly workers plus expedition crew must respect the 60% cap`);
    assert.equal(economy.upkeep.wood,E.maintenance(actor).wood);
    assert.equal(economy.upkeep.fibres,E.maintenance(actor).fibres);
    assert.ok(Math.abs(actor.wood-Math.max(0,Math.min(economy.woodCap,before.wood+economy.woodProd-economy.upkeep.wood)))<1e-9);
    assert.ok(Math.abs(actor.fibres-Math.max(0,Math.min(economy.fibreCap,before.fibres+economy.fibreProd-economy.upkeep.fibres)))<1e-9);
    assert.ok(economy.foodProd>=0);
    assert.ok(Object.values(economy.services).every(v=>v>=0&&v<=1));
    const construction=E.advanceHouseConstruction(actor,economy.activeJobCounts.builder||0);
    assert.equal(construction.advanced,(economy.activeJobCounts.builder||0)>=2);
    assert.equal(actor.construction.remaining,construction.advanced?1:2);
    assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[],`${faction} workforce and mission reservation integrity`);

    results[faction]={
      missionWorkers,plannedWorkers,activeWorkers,
      builders:economy.activeJobCounts.builder||0,
      foodProduced:Number(economy.foodProd.toFixed(3)),
      woodNet:Number(economy.woodNet.toFixed(3)),
      fibreNet:Number(economy.fibreNet.toFixed(3)),
      services:economy.services,
      houseConstructionAdvanced:construction.advanced
    };
  }
  console.log('THREE-FACTION MONTHLY WORKFORCE COMPETITION',JSON.stringify(results));
});
