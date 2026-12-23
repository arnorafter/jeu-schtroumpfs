const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function seeded(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function village(faction, seed) {
  const people = Array.from({length:15}, (_, i) => ({
    id:`${faction}-${i+1}`, name:`Habitant ${i+1}`,
    job:'rest', role:'ordinary', health:100, fatigue:0, skill:2,
    skills:{}, traits:[]
  }));
  people[0].health=72;
  people[0].injuryMonths=4;
  people[0].healthStatus='injured';
  const actor = {
    faction, pop:15, houses:8,
    food:125, wood:75, fibres:45, stone:24, med:20, tools:8,
    knowledge:0, health:100, morale:78, security:55, fatigue:0,
    buildings:{garden:1,kitchen:1,warehouse:1,infirmary:1,watch:1,workshop:1},
    people, animals:[], missions:[], construction:null,
    monthIndex:0, year:1, events:[], eventQueue:[], pendingEvent:null
  };
  E.initializeAIFaction(actor,seed,0);
  return actor;
}

function runFiftyYears(actor, faction, seed, neutralize) {
  if (neutralize) {
    for (const person of actor.people) {
      const domain=E.JOB_SKILL[person.job];
      if (domain) person.skills[domain]=1;
    }
  }
  const random=seeded(seed+900001);
  const totals={food:0,wood:0,fibres:0,tools:0};
  let shortageMonths=0, treatedMonths=0, activeWorkerMonths=0;
  for (let monthIndex=0; monthIndex<600; monthIndex++) {
    const month=monthIndex%12;
    actor.monthIndex=monthIndex+1;
    actor.year=Math.floor(monthIndex/12)+1;
    const jobs=E.allocateAI(actor);
    const result=E.monthly(actor,month,faction,jobs,true);
    totals.food+=result.foodProd;
    totals.wood+=result.woodProd;
    totals.fibres+=result.fibreProd;
    totals.tools+=result.toolProd;
    if (result.healthShortage>0) shortageMonths++;
    if (result.peopleTreated>0) treatedMonths++;
    activeWorkerMonths+=Object.values(result.activeJobCounts).reduce((a,b)=>a+b,0);
    const weather=month%11===4?'storm':month%7===2?'rain':'calm';
    E.applyWeatherImpact(actor,weather,random);
    assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[],`${faction} seed ${seed}, month ${monthIndex+1}`);
    assert.ok(actor.people.every(p=>Number.isFinite(p.health)&&p.health>=0&&p.health<=100));
    assert.ok(actor.people.every(p=>Number.isFinite(p.fatigue)&&p.fatigue>=0&&p.fatigue<=100));
    for (const resource of ['food','wood','fibres','stone','med','tools']) {
      assert.ok(Number.isFinite(actor[resource])&&actor[resource]>=0,`${faction} ${resource} stock at month ${monthIndex+1}`);
    }
  }
  return {total:Object.values(totals).reduce((a,b)=>a+b,0),totals,shortageMonths,treatedMonths,activeWorkerMonths,final:actor};
}

test('50-year AI allocation comparison across 12 matched seeds preserves faction-specific skill gains', () => {
  const factions=['blue','black','girls'];
  const deltas=Object.fromEntries(factions.map(f=>[f,[]]));
  const aggregate=Object.fromEntries(factions.map(f=>[f,{specialist:0,neutral:0,shortageSpecialist:0,shortageNeutral:0}]));
  for (let seedIndex=0; seedIndex<12; seedIndex++) {
    const seed=61001+seedIndex*7919;
    for (const faction of factions) {
      const specialistVillage=village(faction,seed);
      const neutralVillage=JSON.parse(JSON.stringify(specialistVillage));
      const specialist=runFiftyYears(specialistVillage,faction,seed,false);
      const neutral=runFiftyYears(neutralVillage,faction,seed,true);
      aggregate[faction].specialist+=specialist.total;
      aggregate[faction].neutral+=neutral.total;
      aggregate[faction].shortageSpecialist+=specialist.shortageMonths;
      aggregate[faction].shortageNeutral+=neutral.shortageMonths;
      deltas[faction].push((specialist.total/Math.max(1,neutral.total)-1)*100);
    }
  }
  for (const faction of factions) {
    const mean=deltas[faction].reduce((a,b)=>a+b,0)/deltas[faction].length;
    console.log(`AI-50Y-12SEEDS ${faction}: meanGain=${mean.toFixed(2)}%, range=${Math.min(...deltas[faction]).toFixed(2)}..${Math.max(...deltas[faction]).toFixed(2)}%, specialistShortageMonths=${aggregate[faction].shortageSpecialist}, neutralShortageMonths=${aggregate[faction].shortageNeutral}`);
    assert.equal(deltas[faction].length,12);
    assert.ok(mean>1,`${faction}: 12-seed mean specialist production gain should exceed 1%, got ${mean.toFixed(2)}%`);
  }
});
