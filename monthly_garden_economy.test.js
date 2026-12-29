const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

test('monthly garden harvest follows the four validated seasonal yields for every faction',()=>{
  const seasonalYield=[5,6,3,1];
  for(const faction of ['blue','black','girls']){
    for(let season=0;season<4;season++){
      const actor={
        faction,pop:0,food:0,health:100,morale:70,fatigue:0,
        buildings:{garden:2},people:[],
        wood:0,fibres:0,med:0,tools:0
      };
      const result=E.monthly(actor,season*3,faction,{gardener:2,gatherer:1},faction!=='blue');
      const expectedGarden=2*seasonalYield[season]*(1+2*.10)
        +(faction==='girls'&&season===0?2*.33*(1+2*.10):0);
      assert.equal(result.gardenBonus,1.2, faction+' season '+season);
      assert.ok(Math.abs(result.gardenFoodProd-expectedGarden)<1e-10,
        faction+' season '+season+' cultivated harvest');
      assert.equal(result.foodProd,expectedGarden+(season===3?2:1),
        faction+' season '+season+' total food');
      assert.equal(result.gatheredFoodProd,undefined,
        'gathered production is intentionally not exposed as a separate public result');
    }
  }
});

test('garden levels boost cultivated harvest but never multiply wild gathering',()=>{
  for(const gardens of [0,1,2,4]){
    const actor={faction:'black',pop:0,food:0,health:100,fatigue:0,buildings:{garden:gardens},people:[]};
    const result=E.monthly(actor,0,'black',{gardener:1,gatherer:3});
    const expectedCultivated=5*(1+gardens*.10);
    assert.ok(Math.abs(result.gardenFoodProd-expectedCultivated)<1e-10);
    assert.ok(Math.abs(result.foodProd-(expectedCultivated+3))<1e-10);
  }
});
