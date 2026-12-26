const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('AI keeps a selected research slot when optional services compete for the 60% workforce cap',()=>{
  const actor={
    faction:'blue',
    pop:20,
    health:50,
    food:100,
    wood:100,
    tools:0,
    security:50,
    buildings:{infirmary:1,workshop:1,kitchen:1,warehouse:1},
    construction:{id:'house',remaining:2},
    research:{projects:[{id:'forest-knowledge',progress:0}],activeProjectId:'forest-knowledge',unlocks:[]},
    people:Array.from({length:20},(_,i)=>({
      id:'resident-'+i,
      name:'Resident '+i,
      health:100,
      fatigue:0,
      skill:3,
      skills:{agriculture:3,observation:3,construction:3,research:3,soin:3,protection:3,artisanat:3,cuisine:3,organization:3},
      job:'rest'
    }))
  };
  const jobs=E.allocateAI(actor);
  assert.equal(jobs.research,1);
  assert.ok(Object.entries(jobs).filter(([job])=>job!=='rest').reduce((sum,[,n])=>sum+n,0)<=Math.floor(actor.pop*.6));
  assert.equal(jobs.healer,1,'urgent medical care remains staffed');
  assert.equal(jobs.builder,2,'active construction retains its two builders');
});
