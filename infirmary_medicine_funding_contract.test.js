const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

function settlement(medicine) {
  return {
    faction: 'blue',
    pop: 2,
    houses: 1,
    food: 20,
    wood: 20,
    fibres: 10,
    med: medicine,
    tools: 0,
    health: 100,
    morale: 80,
    security: 80,
    buildings: { infirmary: 1 },
    people: [
      { id: 'healer', job: 'healer', role: 'ordinary', health: 100, fatigue: 0, skill: 2 },
      { id: 'patient', job: 'rest', role: 'ordinary', health: 70, fatigue: 0, skill: 2, illnessMonths: 4 }
    ],
    animals: [],
    missions: [],
    monthIndex: 1,
    year: 1
  };
}

test('insufficient medicine does not grant a full infirmary treatment or consume a partial dose', () => {
  const actor = settlement(0.044);
  const result = E.monthly(actor, 0, 'blue', {}, false);

  assert.equal(result.peopleTreated, 0);
  assert.equal(result.medUse, 0);
  assert.ok(actor.med > 0.044, 'the healer may still produce medicine after treatment is skipped');
  assert.equal(actor.people[1].illnessMonths, 3,
    'without a funded treatment, the illness should advance only by its natural monthly recovery');
});

test('a fully funded infirmary service keeps the existing treatment effect', () => {
  const actor = settlement(0.05);
  const result = E.monthly(actor, 0, 'blue', {}, false);

  assert.equal(result.peopleTreated, 1);
  assert.ok(Math.abs(result.medUse - 0.045) < 1e-9);
  assert.ok(actor.med > 0.05, 'newly produced medicine remains after the funded dose is consumed');
  assert.equal(actor.people[1].illnessMonths, 2);
});

test('funded treatment dose is independent of healer production skill', () => {
  const lowSkill = settlement(1);
  const highSkill = settlement(1);
  lowSkill.people[0].skill = 0;
  highSkill.people[0].skill = 10;

  const lowResult = E.monthly(lowSkill, 0, 'blue', {}, false);
  const highResult = E.monthly(highSkill, 0, 'blue', {}, false);

  assert.equal(lowResult.peopleTreated, 1);
  assert.equal(highResult.peopleTreated, 1);
  assert.equal(lowResult.medUse, 0.045);
  assert.equal(highResult.medUse, 0.045);
  assert.equal(lowSkill.people[1].illnessMonths, 2);
  assert.equal(highSkill.people[1].illnessMonths, 2);
});
