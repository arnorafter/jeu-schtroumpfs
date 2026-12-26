const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function settlement(person){
 return {
  faction:'blue',pop:2,houses:0,food:100,wood:20,fibres:20,med:0,tools:0,
  health:100,morale:70,security:50,fatigue:0,buildings:{warehouse:1},people:[person]
 };
}

test('agriculture skill changes the real monthly food stock production',()=>{
 const actor=settlement({id:'G1',job:'gardener',health:100,fatigue:0,skill:1,skills:{agriculture:5}});
 const result=E.monthly(actor,0,'blue',{});
 assert.equal(result.effectiveJobs.gardener,1.05);
 assert.equal(result.gardenFoodProd,5.25);
 assert.equal(actor.food,100-2+5.25);
});

test('observation skill changes real food, wood and fibre gathering',()=>{
 const actor=settlement({id:'C1',job:'gatherer',health:100,fatigue:0,skill:1,skills:{observation:5}});
 const result=E.monthly(actor,0,'blue',{});
 assert.equal(result.effectiveJobs.gatherer,1.05);
 assert.equal(result.foodProd,1.05);
 assert.ok(Math.abs(actor.wood-(20+0.45*1.05-0.08))<1e-9);
 assert.ok(Math.abs(actor.fibres-(20+0.25*1.05))<1e-9);
});

test('construction skill changes real timber production and practical knowledge',()=>{
 const actor=settlement({id:'B1',job:'builder',health:100,fatigue:0,skill:1,skills:{construction:5}});
 const result=E.monthly(actor,0,'blue',{});
 assert.equal(result.effectiveJobs.builder,1.05);
 assert.ok(Math.abs(actor.wood-(20+0.4*1.05-0.08))<1e-9);
 assert.ok(Math.abs(actor.knowledge-0.25*1.05)<1e-9);
});

test('care skill changes real monthly medicine production',()=>{
 const actor=settlement({id:'H1',job:'healer',health:100,fatigue:0,skill:1,skills:{soin:5}});
 const result=E.monthly(actor,0,'blue',{});
 assert.equal(result.effectiveJobs.healer,1.05);
 assert.ok(Math.abs(actor.med-0.2*1.05)<1e-9);
});
