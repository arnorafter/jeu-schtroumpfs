const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function oneResident(){
 return {faction:'blue',pop:1,food:40,wood:40,fibres:20,stone:20,med:10,tools:5,
  morale:65,health:100,fatigue:0,monthIndex:0,
  buildings:{garden:1,infirmary:1},
  people:[{id:'only-resident',job:'gardener',skill:3,health:100,fatigue:0}]};
}

test('one resident cannot exceed the shared 60 percent workforce cap in monthly production',()=>{
 const actor=oneResident();
 const result=E.monthly(actor,0,'blue',{});
 assert.equal(result.activeJobCounts.gardener,0);
 assert.equal(result.effectiveJobs.gardener,0);
 assert.equal(actor.people[0].fatigue,0);
});

test('AI allocation leaves the sole resident resting when floor(population times 60 percent) is zero',()=>{
 const actor=oneResident();
 E.allocateAI(actor);
 assert.equal(actor.people.filter(p=>p.job!=='rest'&&!p.missionId).length,0);
 assert.equal(actor.people[0].job,'rest');
});

test('manual assignment respects a zero workforce capacity for a one-resident village',()=>{
 const actor=oneResident();
 actor.people[0].job='rest';
 const result=E.assignPerson(actor,'only-resident','gardener');
 assert.equal(result.ok,false);
 assert.equal(result.reason,'workforce_capacity');
 assert.equal(actor.people[0].job,'rest');
});

test('expedition reservation cannot bypass a zero workforce capacity in a one-resident village',()=>{
 const actor=oneResident();
 actor.people[0].job='scout';
 actor.people[0].role='scout';
 const mission={id:'too-small-expedition',team:[0]};
 const before=JSON.stringify(actor.people);
 const result=E.reserveMissionTeam(actor,mission);
 assert.equal(result.ok,false);
 assert.equal(result.reason,'mission_work_cap');
 assert.equal(result.workCap,0);
 assert.equal(result.alreadyOnMission,0);
 assert.equal(actor.people[0].missionId,undefined);
 assert.equal(JSON.stringify(actor.people),before);
});
