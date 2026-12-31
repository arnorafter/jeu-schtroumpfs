const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function settlement(faction) {
  const people = Array.from({length:16}, (_, index) => {
    const job = index < 2 ? 'builder' : index < 5 ? 'gardener' : 'gatherer';
    return {
      id: `${faction}-resident-${index+1}`,
      name: `Habitant ${index+1}`,
      job, role: 'ordinary', health: 100, fatigue: 0, skill: 3, traits: [], skills: {}
    };
  });
  return {
    faction, name: faction, monthIndex: 0, year: 1, pop: 16, houses: 8, people,
    pendingPopulationArrival: false, food: 120, wood: 120, fibres: 70, stone: 50,
    tools: 20, med: 20, health: 100, morale: 75, security: 70, fatigue: 0,
    buildings: {garden:5,kitchen:1,warehouse:1,workshop:1,infirmary:1,watch:1},
    animals: [], missions: [], construction: null
  };
}

test('three factions expand housing in time to accommodate every periodic arrival over 600 months', () => {
  const factions = ['blue', 'black', 'girls'];
  const actors = factions.map(settlement);
  const metrics = {};
  for (let month = 1; month <= 600; month++) {
    for (const actor of actors) {
      actor.monthIndex = month;
      actor.year = Math.floor((month - 1) / 12) + 1;
      E.allocateAI(actor);
      const result = E.monthly(actor, (month - 1) % 12, actor.faction, {}, true);
      const builders = result.activeJobCounts.builder || 0;
      const construction = E.advanceAIConstruction(actor, builders);
      const arrival = E.processPopulationGrowth(actor, month, {name: `Arrivant ${month}`});
      if (construction.completed && construction.id === 'house') actor.housesBuilt = (actor.housesBuilt || 0) + 1;
      if (arrival.ok) actor.arrivalsCompleted = (actor.arrivalsCompleted || 0) + 1;
      if (arrival.pending) actor.pendingMonths = (actor.pendingMonths || 0) + 1;
      if (actor.pendingPopulationArrival && !actor.construction) {
        const started = E.startAIConstruction(actor);
        if (started.started) assert.ok(['garden', 'house'].includes(started.id), `${actor.faction} should only build a food reserve or the missing house`);
      }
      assert.ok(actor.people.length <= actor.houses * 2, `${actor.faction} housing capacity exceeded in month ${month}`);
      assert.equal(actor.pop, actor.people.length, `${actor.faction} population counter mismatch in month ${month}`);
      assert.ok(actor.food >= 0 && actor.wood >= 0 && actor.fibres >= 0, `${actor.faction} resource stock became negative in month ${month}`);
      assert.deepEqual(E.auditWorkforceIntegrity(actor).issues, [], `${actor.faction} workforce integrity in month ${month}`);
    }
  }
  for (const actor of actors) {
    metrics[actor.faction] = {population:actor.pop,housingCapacity:actor.houses*2,housesBuilt:actor.housesBuilt||0,arrivalsCompleted:actor.arrivalsCompleted||0,pendingMonths:actor.pendingMonths||0,pendingArrival:actor.pendingPopulationArrival};
    assert.equal(actor.pop, 25, `${actor.faction} should reach the population cap`);
    assert.ok(actor.housesBuilt >= 5, `${actor.faction} should build enough houses: ${JSON.stringify(metrics[actor.faction])}`);
    assert.equal(actor.pendingPopulationArrival, false, `${actor.faction} should not leave an arrival pending`);
    assert.ok(actor.people.length <= actor.houses * 2);
  }
  console.log('THREE-FACTION 600-MONTH HOUSING/GROWTH METRICS', JSON.stringify(metrics));
});
