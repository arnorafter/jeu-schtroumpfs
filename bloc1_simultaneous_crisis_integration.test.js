const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

test('Bloc 1 — tempête, blessure, arrivée et mission coexistent sans double affectation', () => {
  const people = Array.from({ length: 8 }, (_, index) => ({
    id: 'crisis-' + (index + 1),
    name: 'Habitant ' + (index + 1),
    job: index < 6 ? 'gardener' : 'rest',
    role: 'ordinary',
    health: 100,
    fatigue: 10,
    skill: 2,
    skills: { agriculture: 3 },
    traits: []
  }));
  people[0].missionId = 'mission-crisis';
  people[1].job = 'builder';
  people[1].injuryMonths = 2;
  people[1].health = 70;

  const actor = {
    faction: 'blue',
    pop: 8,
    houses: 5,
    food: 80,
    wood: 30,
    fibres: 20,
    stone: 10,
    med: 5,
    tools: 2,
    health: 100,
    morale: 70,
    security: 50,
    buildings: { garden: 1, infirmary: 1, watch: 1 },
    people,
    missions: [{ id: 'mission-crisis', team: [0] }],
    animals: [],
    monthIndex: 24,
    serviceLast: { watch: 0 }
  };

  const monthly = E.monthly(actor, 11, 'blue', {}, false);
  assert.equal(monthly.activeJobCounts.gardener + monthly.activeJobCounts.builder, 3,
    'les personnes en mission ou indisponibles ne dépassent pas le plafond de travail');
  assert.equal(actor.people[1].injuryMonths, 1,
    'la blessure suit son cycle pendant le mois de crise');

  const missionFatigue = actor.people[0].fatigue;
  const storm = E.applyWeatherImpact(actor, 'storm', () => 0.99);
  assert.equal(storm.applied, true);
  assert.ok(storm.stockLoss.wood > 0, 'la tempête affecte les stocks de bois');
  assert.equal(actor.people[0].fatigue, missionFatigue,
    'le membre absent en mission ne reçoit pas la fatigue de tempête');
  assert.ok(actor.people.every(person => person.fatigue >= 0 && person.fatigue <= 100));

  const arrival = E.processPopulationGrowth(actor, 24, { id: 'crisis-arrival' });
  assert.equal(arrival.ok, true, 'l’arrivée est traitée si le logement est disponible');
  assert.equal(actor.pop, 9);
  assert.ok(actor.people.some(person => person.id === 'crisis-arrival'));

  const events = [
    { type: 'storm', id: 'storm-24' },
    { type: 'injury', id: 'injury-24' },
    { type: 'arrival', id: 'arrival-24' },
    { type: 'mission', id: 'mission-24' }
  ];
  events.forEach(event => assert.equal(E.queuePendingEvent(actor, event).queued, true));
  assert.equal(actor.pendingEvent.id, 'storm-24');
  assert.deepEqual(actor.eventQueue.map(event => event.id),
    ['injury-24', 'arrival-24', 'mission-24']);
  assert.equal(E.completePendingEvent(actor).id, 'injury-24');
  assert.equal(E.completePendingEvent(actor).id, 'arrival-24');
  assert.equal(E.completePendingEvent(actor).id, 'mission-24');
  assert.equal(E.completePendingEvent(actor), null);

  assert.deepEqual(E.auditWorkforceIntegrity(actor).issues, []);
});
