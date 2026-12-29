const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function settlement(faction,pop,food,warehouse){
  return {
    faction,pop,food,health:100,morale:70,fatigue:0,
    wood:0,fibres:0,med:0,tools:0,
    houses:0,buildings:{garden:1,warehouse}
  };
}

test('twelve-month food ledger conserves production, consumption, overflow and shortage for all three factions',()=>{
  const factions=['blue','black','girls'];
  const warehouseLevels=[0,1,3];
  const scenarios=[
    {name:'stock and overflow',pop:10,food:88,jobs:{gardener:2,gatherer:2,steward:1}},
    {name:'low-stock shortage',pop:18,food:0,jobs:{gardener:1,gatherer:1,steward:1}}
  ];

  for(const faction of factions){
    for(const warehouse of warehouseLevels){
      for(const scenario of scenarios){
        const actor=settlement(faction,scenario.pop,scenario.food,warehouse);
        const openingFood=actor.food;
        let produced=0,consumed=0,overflow=0,shortage=0;

        for(let month=0;month<12;month++){
          // Isolate the validated monthly food ledger from accumulated worker fatigue.
          actor.fatigue=0;
          const previousFood=actor.food;
          const result=E.monthly(actor,month,faction,scenario.jobs,faction!=='blue');
          const rawBalance=previousFood+result.foodProd-result.foodConsumed;
          const expectedOverflow=Math.max(0,rawBalance-result.warehouseCap);
          const expectedShortage=Math.max(0,-rawBalance);
          const expectedStock=Math.min(result.warehouseCap,Math.max(0,rawBalance));
          const expectedWarehouseService=warehouse>0?Math.min(1,1/warehouse):0;
          const expectedCapacity=90+30*warehouse+15*expectedWarehouseService;

          assert.equal(result.foodConsumed,scenario.pop,scenario.name+' '+faction+' month '+month+' consumption');
          assert.ok(Math.abs(result.warehouseCap-expectedCapacity)<1e-10,
            scenario.name+' '+faction+' warehouse '+warehouse+' month '+month+' capacity');
          assert.ok(Math.abs(result.services.warehouse-expectedWarehouseService)<1e-10,
            scenario.name+' '+faction+' warehouse '+warehouse+' month '+month+' service');
          assert.ok(Math.abs(actor.food-expectedStock)<1e-10,
            scenario.name+' '+faction+' month '+month+' stored stock');
          assert.ok(actor.food>=0&&actor.food<=result.warehouseCap,
            scenario.name+' '+faction+' month '+month+' stock bounds');
          assert.equal(result.healthShortage,Math.min(scenario.pop,Math.ceil(expectedShortage)),
            scenario.name+' '+faction+' month '+month+' shortage');

          produced+=result.foodProd;
          consumed+=result.foodConsumed;
          overflow+=expectedOverflow;
          shortage+=expectedShortage;
        }

        // Annual conservation: opening stock + harvest - population use
        // equals closing stock + discarded overflow - unmet food demand.
        const annualBalance=openingFood+produced-consumed;
        assert.ok(Math.abs(annualBalance-(actor.food+overflow-shortage))<1e-8,
          scenario.name+' '+faction+' warehouse '+warehouse+' annual conservation');
        if(scenario.name==='stock and overflow'&&warehouse===0)
          assert.ok(overflow>0,faction+' should exercise the base storage ceiling');
        if(scenario.name==='low-stock shortage')
          assert.ok(shortage>0,faction+' should exercise food shortage accounting');
      }
    }
  }
});
