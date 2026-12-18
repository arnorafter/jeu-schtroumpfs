const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('monthly cycle quarantines every copy of a duplicated identity independent of array order',()=>{
  for(const people of [
    [{id:'dup',job:'gardener',health:100,fatigue:0},{id:'dup',job:'gatherer',health:100,fatigue:0},{id:'unique',job:'rest',health:100,fatigue:0}],
    [{id:'unique',job:'rest',health:100,fatigue:0},{id:'dup',job:'gatherer',health:100,fatigue:0},{id:'dup',job:'gardener',health:100,fatigue:0}]
  ]){
    const actor={faction:'blue',pop:3,food:30,wood:0,fibres:0,med:0,health:100,morale:70,buildings:{},people};
    const result=E.monthly(actor,0,'blue',{},false);
    const duplicates=actor.people.filter(p=>p.id==='dup');
    assert.equal(duplicates.length,2);
    assert.ok(duplicates.every(p=>p.identityConflict));
    assert.equal(result.effectiveJobs.gardener||0,0);
    assert.equal(result.effectiveJobs.gatherer||0,0);
    assert.equal(result.activeJobCounts.gardener||0,0);
    assert.equal(result.activeJobCounts.gatherer||0,0);
    assert.equal(actor.people.find(p=>p.id==='unique').identityConflict,false);
  }
});
