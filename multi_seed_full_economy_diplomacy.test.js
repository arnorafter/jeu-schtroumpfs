const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function seeded(seed) {
  let value = seed >>> 0;
  return () => { value = (value * 1664525 + 1013904223) >>> 0; return value / 4294967296; };
}
function settlement(faction, seed, index) {
  const people = Array.from({length:15}, (_, i) => ({
    id: `${faction}-${i+1}`, name:`Habitant ${i+1}`, job:'rest',
    role:'ordinary', health:100, fatigue:0, skill:2, skills:{}, traits:[]
  }));
  const actor = {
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

test('multi-seed full-economy diplomacy preserves village and workforce invariants over ten years', () => {
  const metrics = {
    seeds:8, villageMonths:0, contacts:0, aidActions:0, cooperationTreaties:0,
    jointProjectStages:0, completedProjects:0, foodShortageMonths:0,
    zeroFoodMonths:0, zeroWoodMonths:0, zeroFibresMonths:0,
    missionsLaunched:0, missionsReturned:0, treatments:0
  };

  for (let seed=1; seed<=metrics.seeds; seed++) {
    const factions=['blue','black','girls'];
    const actors=factions.map((f,i)=>settlement(f,50000+seed*101,i));
    const randoms=actors.map((_,i)=>seeded(61000+seed*997+i*113));
    const previousMissionCounts=actors.map(()=>({launched:0,returned:0}));
    const diplomaticRandom=seeded(71000+seed*1297);
    const world=E.createSharedWorld(20261220+seed,'blue');

    for (let monthIndex=0; monthIndex<120; monthIndex++) {
      const year=Math.floor(monthIndex/12)+1, month=monthIndex%12;
      const season=['spring','summer','autumn','winter'][Math.floor(month/3)];
      const weather=month%11===4?'storm':month%7===2?'rain':'calm';

      actors.forEach((actor,i) => {
        actor.monthIndex=monthIndex+1; actor.year=year;
        const jobs=E.allocateAI(actor);
        const economy=E.monthly(actor,month,actor.faction,jobs,true);
        assert.ok(economy, `${actor.faction} economy result month ${monthIndex+1}`);
        if (economy.healthShortage>0) metrics.foodShortageMonths++;
        if (economy.peopleTreated>0) metrics.treatments++;
        E.careAnimals(actor);
        E.applyWeatherImpact(actor,weather,randoms[i]);

        if (actor.construction) {
          const progress=E.advanceHouseConstruction(actor,economy.activeJobCounts.builder||0);
          if(progress.advanced) actor.constructionMonths=(actor.constructionMonths||0)+1;
        } else if(actor.wood>=8&&actor.fibres>=4&&actor.food>35&&actor.houses*2<=actor.pop+2) {
          actor.wood-=8; actor.fibres-=4;
          actor.construction={id:`house-${seed}-${i}-${monthIndex}`,name:'Maison champignon',remaining:2,total:2};
        }

        const mission=E.advanceAIMissions(actor,{
          seed:20261220+seed+i,year,monthIndex:monthIndex+1,season,weather,sharedWorld:world
        },randoms[i]);
        assert.ok(mission);
        const launched=actor.expeditionsLaunched||0, returned=actor.expeditionsReturned||0;
        metrics.missionsLaunched+=Math.max(0,launched-previousMissionCounts[i].launched);
        metrics.missionsReturned+=Math.max(0,returned-previousMissionCounts[i].returned);
        previousMissionCounts[i]={launched,returned};

        const audit=E.auditWorkforceIntegrity(actor);
        assert.deepEqual(audit.issues,[],`${actor.faction} workforce integrity seed ${seed}, month ${monthIndex+1}`);
        assert.ok(actor.people.every(p=>Number.isFinite(p.health)&&p.health>=0&&p.health<=100));
        assert.ok(actor.people.every(p=>Number.isFinite(p.fatigue)&&p.fatigue>=0&&p.fatigue<=100));
        assert.ok(actor.food>=0&&actor.wood>=0&&actor.fibres>=0&&actor.med>=0&&actor.stone>=0);
        metrics.villageMonths++;
        if(actor.food===0)metrics.zeroFoodMonths++;
        if(actor.wood===0)metrics.zeroWoodMonths++;
        if(actor.fibres===0)metrics.zeroFibresMonths++;
      });

      const diplomacy=E.advanceAIDiplomacy(actors,world,monthIndex,diplomaticRandom);
      metrics.contacts+=diplomacy.contacts;
      for(const action of diplomacy.actions) {
        if(action.type==='aid') {
          metrics.aidActions++;
          const donor=actors.find(a=>a.faction===action.donor);
          assert.ok(donor, 'aid donor must be a live faction');
          if(action.resource==='food') {
            assert.ok(donor.food >= donor.pop*1.5+2,
              `food aid must preserve donor reserve: ${donor.faction} month ${monthIndex+1}`);
          }
        }
        if(action.type==='joint_project') {
          metrics.jointProjectStages++;
          if(action.completed)metrics.completedProjects++;
        }
      }
      metrics.cooperationTreaties+=diplomacy.treaties.filter(t=>t.type==='cooperation').length;
      for(const relation of world.aiRelations||[]) {
        assert.ok(relation.score>=-100&&relation.score<=100);
      }
    }

    for(const actor of actors) {
      const saved=E.serializeSaveState(actor);
      assert.equal(saved.ok,true,`${actor.faction} final save seed ${seed}`);
      const loaded=E.parseSaveState(saved.serialized);
      assert.equal(loaded.ok,true,`${actor.faction} final restore seed ${seed}`);
      assert.deepEqual(E.auditWorkforceIntegrity(loaded.state).issues,[]);
      assert.equal(loaded.state.food,actor.food);
      assert.equal(loaded.state.wood,actor.wood);
      assert.equal(loaded.state.fibres,actor.fibres);
    }
  }

  assert.equal(metrics.villageMonths,8*3*120);
  assert.ok(metrics.contacts>0,'economic simulation should establish diplomatic contacts');
  assert.ok(metrics.cooperationTreaties>0,'cooperation should emerge in the real economy');
  // A stochastic economy is not required to fund a shared project above protected reserves.
  // Deterministic funded progress and reserve refusal are covered in joint_project_resource_reserve.test.js.
  console.log('FULL-ECONOMY DIPLOMACY METRICS',JSON.stringify(metrics));
});
