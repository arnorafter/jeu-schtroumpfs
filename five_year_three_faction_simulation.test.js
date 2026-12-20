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

function settlement(faction, index) {
  const people = Array.from({length:15}, (_, i) => ({
    id: `${faction}-${i+1}`,
    name: `Habitant ${i+1}`,
    job: 'rest',
    role: 'ordinary',
    health: 100,
    fatigue: 0,
    skill: 2,
    skills: {},
    traits: []
  }));
  people[0].health = 72;
  people[0].injuryMonths = 4;
  people[0].healthStatus = 'injured';
  const actor = {
    faction, name: faction, aiIndex:index, pop:15, houses:8,
    food:125, wood:75, fibres:45, stone:24, med:20, tools:8,
    knowledge:0, health:100, morale:78, security:55, fatigue:0,
    buildings:{garden:1,kitchen:1,warehouse:1,infirmary:1,watch:1,workshop:1},
    people, animals:[{id:`${faction}-squirrel`,species:'squirrel',health:90,trust:65,fatigue:0,available:true,missionId:null}],
    missions:[], construction:{id:'house',name:'Maison champignon',remaining:2,total:2},
    monthIndex:0, year:1, events:[], eventQueue:[], pendingEvent:null
  };
  E.initializeAIFaction(actor, 20261220 + index, index);
  return actor;
}

test('three-civilisation simulation remains coherent across five complete years', () => {
  const factions = ['blue','black','girls'];
  const actors = factions.map((f,i)=>settlement(f,i));
  const randoms = actors.map((_,i)=>seeded(7001+i*97));
  const world = E.createSharedWorld(20261220,'blue');
  const metrics = Object.fromEntries(factions.map(f=>[f,{launched:0,returned:0,treated:0,constructionMonths:0,foodShortageMonths:0,saveRoundTrips:0}]));

  for (let monthIndex=0; monthIndex<60; monthIndex++) {
    const year = Math.floor(monthIndex/12)+1;
    const month = monthIndex%12;
    const season = ['spring','summer','autumn','winter'][Math.floor(month/3)];
    const weather = month%11===4 ? 'storm' : month%7===2 ? 'rain' : 'calm';

    actors.forEach((actor,i) => {
      const faction = factions[i];
      const random = randoms[i];
      actor.monthIndex = monthIndex+1;
      actor.year = year;

      const jobs = E.allocateAI(actor);
      const result = E.monthly(actor,month,faction,jobs,true);
      if (result.healthShortage>0) metrics[faction].foodShortageMonths++;
      if (result.peopleTreated>0) metrics[faction].treated++;
      E.careAnimals(actor);
      E.applyWeatherImpact(actor,weather,random);

      if (actor.construction) {
        const progress = E.advanceHouseConstruction(actor,result.activeJobCounts.builder||0);
        if (progress.advanced) metrics[faction].constructionMonths++;
      } else if (actor.wood>=8 && actor.fibres>=4 && actor.food>35 && actor.houses*2<=actor.pop+2) {
        actor.wood-=8; actor.fibres-=4;
        actor.construction={id:'house',name:'Maison champignon',remaining:2,total:2};
      }

      const missionResult = E.advanceAIMissions(actor,{
        seed:20261220+i,year,monthIndex:monthIndex+1,season,weather,sharedWorld:world
      },random);
      metrics[faction].launched = actor.expeditionsLaunched||0;
      metrics[faction].returned = actor.expeditionsReturned||0;

      const audit = E.auditWorkforceIntegrity(actor);
      assert.deepEqual(audit.issues,[],`${faction} workforce integrity at month ${monthIndex+1}`);
      assert.ok(actor.people.every(p=>Number.isFinite(p.health)&&p.health>=0&&p.health<=100),`${faction} resident health bounds`);
      assert.ok(actor.people.every(p=>Number.isFinite(p.fatigue)&&p.fatigue>=0&&p.fatigue<=100),`${faction} resident fatigue bounds`);
      assert.ok(actor.animals.every(a=>a.health>=0&&a.health<=100&&a.trust>=0&&a.trust<=100),`${faction} animal bounds`);
      assert.ok(actor.food>=0&&actor.wood>=0&&actor.fibres>=0, `${faction} stocks never negative`);

      if (month===11) {
        if (actor.pop<actor.houses*2 && actor.food>25) {
          const arrival=E.addResident(actor,{id:`${faction}-annual-arrival-${year}`,name:'Nouvel habitant',skill:2});
          if(arrival.ok) assert.equal(actor.people.length,actor.pop);
        }
        const saved=E.serializeSaveState(actor);
        assert.equal(saved.ok,true,`${faction} save serialization at year ${year}: ${saved.reason}`);
        const loaded=E.parseSaveState(saved.serialized);
        assert.equal(loaded.ok,true,`${faction} save parsing at year ${year}: ${loaded.reason}`);
        assert.deepEqual(E.auditWorkforceIntegrity(loaded.state).issues,[]);
        metrics[faction].saveRoundTrips++;
      }
    });
  }

  actors.forEach((actor,i)=>{
    const faction=factions[i];
    assert.ok(metrics[faction].launched>=2,`${faction} should launch several expeditions over five years`);
    assert.ok(metrics[faction].returned>=1,`${faction} should complete at least one expedition over five years`);
    assert.equal(metrics[faction].saveRoundTrips,5);
    assert.ok(metrics[faction].constructionMonths>=2,`${faction} construction should advance`);
    assert.ok(metrics[faction].treated>=1,`${faction} infirmary should treat a resident condition`);
  });
  assert.equal(world.version,1);
  console.log('FIVE-YEAR THREE-FACTION METRICS', JSON.stringify(metrics));
});
