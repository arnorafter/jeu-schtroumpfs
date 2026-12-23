const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function makeFaction(faction, seed) {
  const people = Array.from({length:15}, (_,i) => ({
    id:faction+'-'+seed+'-'+i, name:'Habitant '+(i+1), role:'ordinary',
    job:'rest', skill:1 + ((seed+i)%5), health:100, fatigue:(seed*i)%9,
    traits:[], skills:{}
  }));
  const actor = {
    faction, pop:15, houses:8, food:100, wood:100, fibres:50, stone:30,
    med:10, tools:0, health:100, morale:75, fatigue:0, security:80,
    buildings:{warehouse:1}, people, animals:[], missions:[], monthIndex:0,
    research:{projects:[{id:'forest_study',name:'Étude de la forêt',progress:0}],activeProjectId:'forest_study',unlocks:[]}
  };
  E.initializeAIFaction(actor, seed, faction==='blue'?0:faction==='black'?1:2);
  return actor;
}

test('50-year active-research campaign: 3 factions x 12 deterministic seeds', () => {
  const factions=['blue','black','girls'];
  const summary={};
  for (const faction of factions) {
    let months=0, shortages=0, researcherMonths=0, progress=0, minFood=Infinity;
    for (let seed=1; seed<=12; seed++) {
      const actor=makeFaction(faction,seed);
      let activeResearchMonths=0;
      for (let month=0; month<600; month++) {
        actor.monthIndex=month;
        const jobs=E.allocateAI(actor);
        const result=E.monthly(actor,month%12,faction,jobs,true);
        months++;
        if (result.healthShortage>0) shortages++;
        if (result.activeJobCounts.research>0) activeResearchMonths++;
        progress += result.researchProgress||0;
        minFood=Math.min(minFood,actor.food);
        assert.ok(actor.food>=0 && actor.food<=result.warehouseCap, faction+' food bounds seed '+seed+' month '+month);
        assert.ok(Object.values(result.activeJobCounts).reduce((a,b)=>a+b,0)<=Math.floor(actor.pop*.6), faction+' workforce cap');
        assert.ok(Number.isFinite(actor.research.projects[0].progress), faction+' research progress finite');
      }
      researcherMonths+=activeResearchMonths;
      assert.ok(activeResearchMonths>0, faction+' never staffed a researcher in seed '+seed);
      assert.equal(actor.research.projects[0].progress>0,true, faction+' project did not progress');
    }
    summary[faction]={months,shortages,researcherMonths,progress:Number(progress.toFixed(2)),minFood:Number(minFood.toFixed(2))};
    assert.equal(months,7200);
    assert.equal(shortages,0, faction+' food shortage months');
  }
  assert.deepEqual(Object.keys(summary).sort(),['black','blue','girls']);
  console.log('50_YEAR_RESEARCH_SIMULATION '+JSON.stringify(summary));
});
