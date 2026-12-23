const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function buildFaction(faction, index) {
  const actor = {
    faction, pop:15, houses:8, buildings:{},
    food:90, wood:60, fibres:30, stone:20, med:10, tools:0,
    health:100, morale:70, security:50, monthIndex:0,
    people:Array.from({length:15}, (_, i) => ({
      id:`${faction}-${i+1}`, name:`Habitant ${i+1}`,
      role:'ordinary', job:'rest', skill:3, fatigue:0, health:100,
      skills:{}, traits:[]
    }))
  };
  E.initializeAIFaction(actor, 20261223, index);
  return actor;
}

function simulateFiftyYears(actor, faction, neutralSkills) {
  if (neutralSkills) {
    for (const person of actor.people) {
      const domain = E.JOB_SKILL[person.job];
      if (domain) person.skills[domain] = 1;
    }
  }
  const totals = {food:0, wood:0, fibres:0, tools:0};
  for (let month=0; month<600; month++) {
    const result = E.monthly(actor, month % 12, faction, {}, true);
    totals.food += result.foodProd;
    totals.wood += result.woodProd;
    totals.fibres += result.fibreProd;
    totals.tools += result.toolProd;
  }
  return {actor, totals};
}

for (const [index, faction] of ['blue','black','girls'].entries()) {
  test(`50-year monthly economy: ${faction} specialist profiles outperform neutral skill baseline`, () => {
    const profiled = buildFaction(faction, index);
    const neutral = JSON.parse(JSON.stringify(profiled));
    const specialist = simulateFiftyYears(profiled, faction, false);
    const baseline = simulateFiftyYears(neutral, faction, true);
    const specialistTotal = specialist.totals.food + specialist.totals.wood + specialist.totals.fibres + specialist.totals.tools;
    const baselineTotal = baseline.totals.food + baseline.totals.wood + baseline.totals.fibres + baseline.totals.tools;
    console.log(`50Y ${faction}: specialist=${specialistTotal.toFixed(2)}, neutral=${baselineTotal.toFixed(2)}, delta=${((specialistTotal/baselineTotal-1)*100).toFixed(2)}%`);
    assert.ok(specialistTotal > baselineTotal * 1.01,
      `${faction}: specialist output ${specialistTotal.toFixed(2)} should exceed neutral ${baselineTotal.toFixed(2)} by at least 1%`);
    assert.equal(profiled.people.length, 15);
    assert.ok(profiled.people.every(person => person.health >= 0 && person.health <= 100 && person.fatigue >= 0 && person.fatigue <= 100));
    assert.ok(Number.isFinite(profiled.food) && Number.isFinite(profiled.wood) && Number.isFinite(profiled.fibres));
  });
}
