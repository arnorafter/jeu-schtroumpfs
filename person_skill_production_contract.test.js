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


test('personality traits affect real monthly production, not only the profile score',()=>{
 const neutral=settlement({id:'N1',job:'gatherer',health:100,fatigue:0,skill:1});
 const curious=settlement({id:'C2',job:'gatherer',health:100,fatigue:0,skill:1,traits:['curieux']});
 const neutralResult=E.monthly(neutral,0,'blue',{});
 const curiousResult=E.monthly(curious,0,'blue',{});
 assert.ok(curiousResult.effectiveJobs.gatherer>neutralResult.effectiveJobs.gatherer);
 assert.ok(curiousResult.foodProd>neutralResult.foodProd);
 assert.ok(curious.food>neutral.food);
});

test('duplicate French and canonical personality labels do not inflate monthly production',()=>{
 const single=settlement({id:'C3',job:'gatherer',health:100,fatigue:0,skill:1,traits:['curieux']});
 const duplicate=settlement({id:'C4',job:'gatherer',health:100,fatigue:0,skill:1,traits:['curieux','curious','curieux']});
 const singleResult=E.monthly(single,0,'blue',{});
 const duplicateResult=E.monthly(duplicate,0,'blue',{});
 assert.equal(duplicateResult.effectiveJobs.gatherer,singleResult.effectiveJobs.gatherer);
 assert.equal(duplicateResult.foodProd,singleResult.foodProd);
 assert.equal(duplicate.food,single.food);
});

test('resident fatigue and health still reduce production after personality bonuses',()=>{
 const rested=settlement({id:'R1',job:'gatherer',health:100,fatigue:0,skill:1,traits:['curieux']});
 const tired=settlement({id:'T1',job:'gatherer',health:80,fatigue:80,skill:1,traits:['curieux']});
 const restedResult=E.monthly(rested,0,'blue',{});
 const tiredResult=E.monthly(tired,0,'blue',{});
 assert.ok(tiredResult.effectiveJobs.gatherer<restedResult.effectiveJobs.gatherer);
 assert.ok(tiredResult.foodProd<restedResult.foodProd);
});
