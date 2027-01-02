const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function explorationVillage(){
 const people=Array.from({length:15},(_,i)=>({
  id:'explorer-'+i,name:'Explorateur '+i,job:'rest',role:'ordinary',
  health:100,fatigue:0,skill:3,skills:{exploration:4},traits:[]
 }));
 return {
  faction:'blue',aiIndex:0,pop:15,houses:8,food:145,wood:50,fibres:35,
  stone:28,med:24,tools:20,health:100,morale:80,security:70,
  people,animals:[],missions:[],missionCooldown:0,expeditionsLaunched:0,
  expeditionsReturned:0,knownNodes:['village','clearing','meadow'],
  routeGraph:E.generateRouteGraph(88001),
  localNodes:{
   clearing:{id:'clearing',res:'fibres',stock:0,discovered:true},
   meadow:{id:'meadow',res:'fibres',stock:24,discovered:true},
   deep:{id:'deep',res:'wood',stock:0,discovered:false},
   marsh:{id:'marsh',res:'med',stock:0,discovered:false},
   rock:{id:'rock',res:'stone',stock:0,discovered:false},
   cave:{id:'cave',res:'rare',stock:0,discovered:false}
  }
 };
}

test('AI exploration falls back to known harvestable nodes when every frontier node is depleted',()=>{
 const actor=explorationVillage();
 const result=E.planAIMission(actor,{seed:88001,monthIndex:1,season:'spring',weather:'calm'},()=>0);
 assert.equal(result.launched,true);
 assert.equal(result.target,'meadow');
 assert.equal(actor.missions.length,1);
 assert.equal(actor.missions[0].nodeId,'meadow');
 assert.ok(actor.food<145);
 assert.ok(actor.tools<20);
});

test('AI exploration still prefers a stocked frontier over already-known harvestable nodes',()=>{
 const actor=explorationVillage();
 actor.localNodes.deep.stock=32;
 const result=E.planAIMission(actor,{seed:88001,monthIndex:1,season:'spring',weather:'calm'},()=>0);
 assert.equal(result.launched,true);
 assert.equal(result.target,'deep');
 assert.equal(actor.missions[0].nodeId,'deep');
});
