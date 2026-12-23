const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

test('AI resident initialization merges faction skill profiles without erasing existing skills', () => {
  for (const faction of ['blue', 'black', 'girls']) {
    const people = Array.from({length:15}, (_, i) => ({
      id:`${faction}-${i+1}`,
      name:`Habitant ${i+1}`,
      role:'ordinary',
      job:'rest',
      skill:2,
      skills:{exploration:2, protection:2, artisanat:2}
    }));
    const actor = {faction, people};
    E.initializeAIFaction(actor, 12345, 0);
    const profiles = E.AI_RESIDENT_PROFILES[faction];
    assert.equal(actor.people.length, profiles.length, `${faction}: roster size`);
    profiles.forEach((profile, i) => {
      const person = actor.people[i];
      for (const [skill, value] of Object.entries(profile[3])) {
        if (['exploration','protection','artisanat'].includes(skill)) {
          assert.equal(person.skills[skill], 2, `${faction}/${person.name}: preserve explicit ${skill}`);
        } else {
          assert.equal(person.skills[skill], value, `${faction}/${person.name}: fill missing ${skill}`);
        }
      }
    });
  }
});

test('merged specialist skill changes the real monthly work factor', () => {
  const person = {
    id:'black-1', name:'Récupérateur', role:'gatherer', job:'rest', skill:2,
    skills:{exploration:2, protection:2, artisanat:2}
  };
  const actor = {faction:'black', people:[person]};
  E.initializeAIFaction(actor, 12345, 0);
  assert.equal(person.skills.observation, 5);
  assert.ok(E.personWorkFactor(person, 'gatherer') > E.personWorkFactor({skill:2}, 'gatherer'));
});
