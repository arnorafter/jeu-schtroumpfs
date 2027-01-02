const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function actorWithResearcher(project=true) {
  return {
    faction:'blue', pop:2, food:100, wood:100, fibres:50, stone:30, med:10, tools:0,
    health:100, morale:75, fatigue:0, security:80,
    buildings:{}, houses:1, people:[{
      id:'blue-researcher',name:'Inventeur',job:'research',skill:3,
      health:100,fatigue:0,traits:['curieux'],skills:{research:5}
    }],
    research:project?{projects:[{id:'forest_study',name:'Étude de la forêt',progress:0}],activeProjectId:'forest_study',unlocks:[]}:{projects:[],activeProjectId:null,unlocks:[]}
  };
}

test('research is a valid assignable non-physical job', () => {
  const actor=actorWithResearcher(true);
  const result=E.assignPerson(actor,0,'research');
  assert.equal(result.ok,true);
  assert.equal(E.effectiveJob(actor.people[0]),'research');
  assert.equal(E.canWork(actor.people[0],'research'),true);
});

test('active researchers advance only the selected project and obey the shared workforce cap', () => {
  const actor=actorWithResearcher(true);
  const result=E.monthly(actor,0,'blue',{research:1},false);
  assert.equal(result.activeJobCounts.research,1);
  assert.equal(result.activeResearchProjectId,'forest_study');
  assert.ok(result.researchProgress>1);
  assert.equal(actor.research.projects[0].progress,result.researchProgress);
  assert.ok(Math.abs(actor.people[0].fatigue-(3/(E.personWorkFactor(actor.people[0],'research')/0.95)))<1e-9,'research fatigue must use the resident\'s research skill and traits');
  assert.equal(actor.knowledge,0);
});

test('researchers do not create progress without an active project', () => {
  const actor=actorWithResearcher(false);
  const result=E.monthly(actor,0,'blue',{research:1},false);
  assert.equal(result.researchProgress,0);
  assert.equal(result.activeResearchProjectId,null);
  assert.equal(result.activeJobCounts.research,0,'research without a project must not consume a workforce slot');
  assert.equal(actor.people[0].fatigue,0,'research without a project must not create fatigue');
});

test('AI assigns a researcher only when a project exists and reserves are safe', () => {
  const people=Array.from({length:15},(_,i)=>({
    id:'ai-'+i,name:'Resident '+i,job:'rest',role:'ordinary',skill:2,
    health:100,fatigue:0,traits:[],skills:{research:i===0?5:1}
  }));
  const ai={faction:'blue',pop:15,food:100,wood:100,security:80,buildings:{warehouse:1,kitchen:1},people,
    research:{projects:[{id:'forest_study',progress:0}],activeProjectId:'forest_study',unlocks:[]}};
  const jobs=E.allocateAI(ai);
  assert.equal(jobs.research,1);
  assert.ok(Object.entries(jobs).filter(([job])=>job!=='rest').reduce((sum,[,n])=>sum+n,0)<=Math.floor(ai.pop*.6));
  const noProject={...ai,people:people.map(p=>({...p,job:'rest'})),research:{projects:[],activeProjectId:null,unlocks:[]}};
  const noProjectJobs=E.allocateAI(noProject);
  assert.equal(noProjectJobs.research||0,0);
});

test('AI does not staff research when the selected project id is missing', () => {
  const people=Array.from({length:15},(_,i)=>({
    id:'invalid-project-ai-'+i,name:'Resident '+i,job:'rest',role:'ordinary',skill:2,
    health:100,fatigue:0,traits:[],skills:{research:i===0?5:1}
  }));
  const ai={faction:'blue',pop:15,food:100,wood:100,security:80,buildings:{warehouse:1,kitchen:1},people,
    research:{projects:[{id:'forest_study',progress:0}],activeProjectId:'missing-project',unlocks:[]}};
  const jobs=E.allocateAI(ai);
  assert.equal(jobs.research||0,0);
});


test('AI pauses research below either food or wood safety reserve and resumes when restored', () => {
  const makeAI=(food,wood)=>({
    faction:'blue',pop:15,food,wood,security:80,
    buildings:{warehouse:1,kitchen:1},
    people:Array.from({length:15},(_,i)=>({
      id:'reserve-ai-'+i,name:'Resident '+i,job:'rest',role:'ordinary',skill:2,
      health:100,fatigue:0,traits:[],skills:{research:i===0?5:1}
    })),
    research:{projects:[{id:'forest_study',progress:0}],activeProjectId:'forest_study',unlocks:[]}
  });
  const lowFood=E.allocateAI(makeAI(10,100));
  assert.equal(lowFood.research||0,0,'food reserve must take priority');
  const lowWood=E.allocateAI(makeAI(100,5));
  assert.equal(lowWood.research||0,0,'wood reserve must take priority');
  const safe=E.allocateAI(makeAI(100,100));
  assert.equal(safe.research,1,'research resumes once both reserves are safe');
});

test('completed research is capped at 100 percent, unlocked once and removed from active workforce', () => {
  const actor=actorWithResearcher(true);
  actor.research.projects[0].progress=99.9;
  const completed=E.monthly(actor,0,'blue',{research:1},false);
  assert.equal(actor.research.projects[0].progress,100);
  assert.equal(actor.research.projects[0].completed,true);
  assert.equal(completed.completedResearchProjectId,'forest_study');
  assert.equal(actor.research.activeProjectId,null);
  assert.deepEqual(actor.research.unlocks,[{id:'forest_study',name:'Étude de la forêt'}]);

  const fatigueAfterCompletion=actor.people[0].fatigue;
  const nextMonth=E.monthly(actor,1,'blue',{research:1},false);
  assert.equal(nextMonth.researchProgress,0);
  assert.equal(nextMonth.activeJobCounts.research,0);
  assert.equal(nextMonth.completedResearchProjectId,null);
  assert.equal(actor.research.projects[0].progress,100);
  assert.equal(actor.research.unlocks.length,1,'completion must not duplicate unlock records');
  assert.ok(actor.people[0].fatigue<fatigueAfterCompletion,'the former researcher is no longer overworked');
});
