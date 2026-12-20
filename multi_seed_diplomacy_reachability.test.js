const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function seeded(seed) {
  let value = seed >>> 0;
  return () => { value = (value * 1664525 + 1013904223) >>> 0; return value / 4294967296; };
}
function village(faction) {
  return { faction, pop:15, food:100, wood:100, fibres:60, stone:30, med:20, morale:70, relation:0 };
}

test('multi-seed diplomacy makes cooperation and shared projects reachable without changing rules', () => {
  const aggregate = { seeds:12, pairYears:0, cooperationTreaties:0, jointProjectStages:0, completedProjects:0, expiredCooperation:0 };
  for (let seed=1; seed<=aggregate.seeds; seed++) {
    const actors=['blue','black','girls'].map(village);
    const world=E.createSharedWorld(seed,'blue');
    world.contactsBy={blue:['black','girls'],black:['blue','girls'],girls:['blue','black']};
    world.aiRelations=[
      {a:'blue',b:'black',score:40,history:[],treaties:[],lastActionMonth:-1},
      {a:'blue',b:'girls',score:40,history:[],treaties:[],lastActionMonth:-1},
      {a:'black',b:'girls',score:40,history:[],treaties:[],lastActionMonth:-1}
    ];
    const random=seeded(70000+seed*997);
    for(let month=0;month<120;month++) {
      const result=E.advanceAIDiplomacy(actors,world,month,random);
      aggregate.cooperationTreaties+=result.treaties.filter(t=>t.type==='cooperation').length;
      for(const action of result.actions) if(action.type==='joint_project') aggregate.jointProjectStages++;
    }
    for(const relation of world.aiRelations) {
      aggregate.pairYears++;
      if(relation.project?.completed) aggregate.completedProjects++;
      aggregate.expiredCooperation+=relation.treaties.filter(t=>t.type==='cooperation'&&t.status==='expired').length;
    }
  }
  assert.ok(aggregate.cooperationTreaties>0,'cooperation treaties should emerge across independent ten-year seeds');
  assert.ok(aggregate.jointProjectStages>0,'cooperation treaties should enable autonomous project progress');
  assert.ok(aggregate.completedProjects>0,'at least one shared project should complete across the seed matrix');
  console.log('MULTI-SEED DIPLOMACY METRICS',JSON.stringify(aggregate));
});

test('autonomous mutual aid activates when a contacted civilisation faces a food shortage', () => {
  const donor=village('blue'), recipient=village('black');
  donor.food=100; recipient.food=0;
  const world=E.createSharedWorld(77,'blue');
  world.contactsBy={blue:['black'],black:['blue'],girls:[]};
  const result=E.advanceAIDiplomacy([donor,recipient],world,0,()=>0.1);
  assert.equal(result.actions.filter(x=>x.type==='aid').length,1);
  assert.equal(donor.food,97);
  assert.equal(recipient.food,3);
  assert.equal(donor.diplomacyHistory[0].type,'aid_sent');
  assert.equal(recipient.diplomacyHistory[0].type,'aid_received');
});
