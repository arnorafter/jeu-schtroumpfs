const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

test('new residents inherit the visual identity and game-origin label of their faction', () => {
  const cases = [
    { faction: 'blue', emoji: '🧢' },
    { faction: 'black', emoji: '🌑' },
    { faction: 'girls', emoji: '🌸' }
  ];

  for (const { faction, emoji } of cases) {
    const actor = {
      faction,
      pop: 1,
      houses: 2,
      monthIndex: 7,
      people: [{ id: faction + '-existing', name: 'Habitant existant' }]
    };

    const result = E.addResident(actor, {
      id: faction + '-arrival',
      name: 'Nouvel arrivant'
    });

    assert.equal(result.ok, true, faction);
    assert.equal(result.person.id, faction + '-arrival');
    assert.equal(result.person.emoji, emoji, faction + ' must not receive another faction emoji');
    assert.equal(result.person.origin, 'adaptation_univers_jeu');
    assert.equal(result.person.role, 'newcomer');
    assert.equal(result.person.job, 'rest');
    assert.equal(result.person.arrivalMonth, 7);
    assert.equal(actor.pop, 2);
  }
});

test('explicit resident identity fields remain authoritative when supplied', () => {
  const actor = { faction: 'black', pop: 0, houses: 1, monthIndex: 2, people: [] };
  const result = E.addResident(actor, {
    id: 'special-black-arrival',
    name: 'Personnage nommé',
    emoji: '🦉',
    origin: 'creation_prototype',
    role: 'scout',
    skill: 4
  });

  assert.equal(result.ok, true);
  assert.equal(result.person.emoji, '🦉');
  assert.equal(result.person.origin, 'creation_prototype');
  assert.equal(result.person.role, 'scout');
  assert.equal(result.person.skill, 4);
});

test('new arrival identity keeps collision-safe ids and respects housing capacity', () => {
  const actor = {
    faction: 'girls',
    pop: 1,
    houses: 2,
    monthIndex: 3,
    people: [{ id: 'girls-arrival', name: 'Première' }]
  };
  const result = E.addResident(actor, { id: 'girls-arrival', name: 'Seconde' });
  assert.equal(result.ok, true);
  assert.equal(result.person.id, 'girls-arrival-2');
  assert.equal(actor.people.length, 2);

  const third = E.addResident(actor, { id: 'girls-third', name: 'Troisième' });
  assert.equal(third.ok, true);
  assert.equal(actor.people.length, 3);

  const fourth = E.addResident(actor, { id: 'girls-fourth', name: 'Quatrième' });
  assert.equal(fourth.ok, true);
  assert.equal(actor.people.length, 4);

  const full = E.addResident(actor, { id: 'girls-fifth', name: 'Cinquième' });
  assert.equal(full.ok, false);
  assert.equal(full.reason, 'housing_full');
  assert.equal(actor.people.length, 4);
});
