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

function aiVillage(faction, index) {
  const people = Array.from({length:20}, (_, i) => ({
    id: `${faction}-resident-${i+1}`,
    name: `Habitant ${i+1}`,
    job: 'rest',
    role: 'ordinary',
    health: 100,
    fatigue: 0,
    skill: 2,
    skills: {},
    traits: []
  }));
  people[0].health = 68;
  people[0].injuryMonths = 5;
  people[0].healthStatus = 'injured';
  const actor = {
    faction, name: faction, aiIndex:index, pop:20, houses:12,
    food:300, wood:120, fibres:70, stone:50, med:20, tools:0,
    knowledge:0, health:100, morale:75, security:30, fatigue:0,
    buildings:{garden:1,kitchen:1,warehouse:1},
    people, animals:[], missions:[], construction:null,
    monthIndex:0, year:1, events:[], eventQueue:[], pendingEvent:null
  };
  E.initializeAIFaction(actor, 99173+index, index);
  return actor;
}

test('three AI factions autonomously develop specialist buildings over three years', () => {
  const factions = ['blue','black','girls'];
  const actors = factions.map(aiVillage);
  const randoms = actors.map((_,i)=>seeded(5101+i*113));
  const stats = Object.fromEntries(factions.map(f=>[f,{
    started:{garden:0,workshop:0,infirmary:0,watch:0,house:0},
    completed:{garden:0,workshop:0,infirmary:0,watch:0,house:0},
    constructionMonths:0,toolProduction:0,gardenFoodProduction:0,foodShortageMonths:0
  }]));

  for (let monthIndex=0; monthIndex<36; monthIndex++) {
    const month=monthIndex%12;
    const year=Math.floor(monthIndex/12)+1;
    actors.forEach((actor,i)=>{
      const faction=factions[i], random=randoms[i];
      actor.monthIndex=monthIndex+1;
      actor.year=year;

      const jobs=E.allocateAI(actor);
      const result=E.monthly(actor,month,faction,jobs,true);
      if(result.healthShortage>0)stats[faction].foodShortageMonths++;
      stats[faction].toolProduction+=result.toolProd||0;
      stats[faction].gardenFoodProduction+=result.gardenFoodProd||0;
      E.careAnimals(actor);
      E.applyWeatherImpact(actor,month%11===4?'storm':month%7===2?'rain':'calm',random);

      if(actor.construction){
        const progress=E.advanceAIConstruction(actor,result.activeJobCounts.builder||0);
        if(progress.advanced)stats[faction].constructionMonths++;
        if(progress.completed){
          stats[faction].completed[progress.id]++;
          if(progress.id!=='house'){
            assert.equal(actor.buildingCondition?.[progress.id],100,
              `${faction} must expose a completed specialist building at full condition in the same month`);
          }
        }
      } else {
        const started=E.startAIConstruction(actor);
        if(started.started)stats[faction].started[started.id]++;
      }

      assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[],`${faction} workforce integrity at month ${monthIndex+1}`);
      assert.ok(actor.people.every(p=>Number.isFinite(p.health)&&p.health>=0&&p.health<=100),`${faction} resident health bounds`);
      assert.ok(actor.people.every(p=>Number.isFinite(p.fatigue)&&p.fatigue>=0&&p.fatigue<=100),`${faction} resident fatigue bounds`);
      assert.ok(actor.food>=0&&actor.wood>=0&&actor.stone>=0&&actor.fibres>=0, `${faction} resources never negative`);
      assert.ok(actor.people.filter(p=>p.job!=='rest'&&!p.missionId).length<=Math.floor(actor.pop*.6),`${faction} respects the 60% workforce cap`);
    });
  }

  actors.forEach((actor,i)=>{
    const faction=factions[i], s=stats[faction];
    assert.ok(s.gardenFoodProduction>0,`${faction} should produce cultivated food through its garden: ${JSON.stringify(s)}`);
    assert.ok(s.completed.infirmary>=1,`${faction} should complete its medically-triggered infirmary: ${JSON.stringify(s)}`);
    assert.ok(s.completed.workshop>=1,`${faction} should complete a workshop: ${JSON.stringify(s)}`);
    assert.ok(s.completed.watch>=1,`${faction} should complete a watchtower: ${JSON.stringify(s)}`);
    assert.ok(s.toolProduction>0,`${faction} workshop should feed the tool economy`);
    assert.equal(actor.buildings.infirmary,1);
    assert.equal(actor.buildings.workshop,1);
    assert.equal(actor.buildings.watch,1);
  });
  console.log('THREE-FACTION AUTONOMOUS BUILDING METRICS',JSON.stringify(stats));
});


test('three AI factions integrate garden construction into a real food-stress cycle', () => {
  const factions=['blue','black','girls'];
  const actors=factions.map((faction,index)=>{
    const actor=aiVillage(faction,index);
    actor.food=0;
    actor.buildings={garden:1,kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1};
    actor.people.forEach(person=>{person.health=100;person.injuryMonths=0;});
    return actor;
  });
  const stats=Object.fromEntries(factions.map(f=>[f,{started:0,completed:0,gardenFood:0,foodAtEnd:0}]));

  actors.forEach((actor,index)=>{
    const faction=factions[index];
    const start=E.startAIConstruction(actor);
    assert.equal(start.started,true,`${faction} should react to an actual food reserve deficit`);
    assert.equal(start.id,'garden');
    stats[faction].started++;
  });

  for(let monthIndex=0;monthIndex<8;monthIndex++){
    actors.forEach((actor,index)=>{
      const faction=factions[index];
      actor.monthIndex=monthIndex+1;
      const jobs=E.allocateAI(actor);
      const result=E.monthly(actor,monthIndex%12,faction,jobs,true);
      stats[faction].gardenFood+=result.gardenFoodProd||0;
      if(actor.construction){
        const progress=E.advanceAIConstruction(actor,result.activeJobCounts.builder||0);
        if(progress.completed&&progress.id==='garden')stats[faction].completed++;
      }
      assert.deepEqual(E.auditWorkforceIntegrity(actor).issues,[],`${faction} workforce integrity during garden recovery`);
      assert.ok(actor.food>=0&&actor.wood>=0&&actor.fibres>=0,`${faction} resources remain non-negative`);
    });
  }

  actors.forEach((actor,index)=>{
    const faction=factions[index],s=stats[faction];
    assert.equal(s.completed,1,`${faction} must finish its garden upgrade: ${JSON.stringify(s)}`);
    assert.equal(actor.buildings.garden,2);
    assert.ok(s.gardenFood>0,`${faction} must generate cultivated food during recovery`);
    s.foodAtEnd=actor.food;
  });
  console.log('THREE-FACTION GARDEN RECOVERY METRICS',JSON.stringify(stats));
});
