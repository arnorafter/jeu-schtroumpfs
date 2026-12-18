const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

test('food reassignment advice labels unknown legacy assignments as effective rest without rewriting the save', () => {
  const resident = {id:'legacy',name:'Ancien poste',job:'woodcutter_old',fatigue:8,health:100,skill:3};
  const actor = {people:[resident]};
  const before = JSON.stringify(resident);
  const advice = E.suggestFoodReassignments(actor,3);
  assert.equal(JSON.stringify(resident),before,'advice must not mutate persisted assignment');
  assert.equal(resident.job,'woodcutter_old');
  assert.equal(advice.length,1);
  assert.equal(advice[0].currentJob,'rest','UI-facing current job must use the effective assignment');
  assert.ok(['gardener','gatherer'].includes(advice[0].suggestedJob));
});
