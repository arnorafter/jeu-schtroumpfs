const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadFreshFactory() {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  const start = html.indexOf('function makeAIResidents(faction)');
  const end = html.indexOf('function rand()', start);
  assert.ok(start >= 0 && end > start, 'factories de population introuvables');

  const context = {
    biome: [
      { id: 'meadow', discovered: false, stock: 24 },
      { id: 'clearing', discovered: true, stock: 18 }
    ],
    window: {
      SmurfEngine: {
        generateRouteGraph: () => ({ village: [] }),
        createSharedWorld: (_seed, faction) => ({ playerFaction: faction }),
        generateRoadConditions: () => ({})
      }
    }
  };
  return vm.runInNewContext(html.slice(start, end) + '\\nfresh', context);
}

test('une nouvelle partie donne au joueur les 15 habitants de la faction choisie', () => {
  const fresh = loadFreshFactory();
  const expectedCanonical = {
    blue: ['Grand Schtroumpf', 'Schtroumpf bricoleur', 'Schtroumpf paysan'],
    black: ['Schtroumpf noir 01', 'Schtroumpf noir 02', 'Schtroumpf noir 03'],
    girls: ['Saule', 'Tempête', "Bouton d'Or"]
  };

  for (const faction of ['blue', 'black', 'girls']) {
    const village = fresh(faction);
    assert.equal(village.faction, faction);
    assert.equal(village.people.length, 15, faction + ' doit commencer avec 15 habitants');
    assert.ok(village.people.every((person, index) => person.id === faction + '-' + (index + 1)),
      faction + ' doit conserver des identifiants joueur uniques et prévisibles');
    assert.ok(village.people.every(person => person.health === 100 && person.healthStatus === 'stable'));
    for (const name of expectedCanonical[faction]) {
      assert.ok(village.people.some(person => person.name === name), faction + ' doit inclure ' + name);
    }
  }

  const blue = fresh('blue');
  assert.ok(blue.people.every(person => person.origin === 'canonique_officiel' ||
    person.origin === 'creation_prototype' || person.origin === 'a_verifier_adaptation'));

  const black = fresh('black');
  assert.ok(black.people.every(person => person.origin === 'adaptation_univers_jeu'));
  assert.ok(black.people.every(person => /^Schtroumpf noir \\d{2}$/.test(person.name)));
  assert.ok(black.people.every(person => person.emoji === '🌑'));

  const girls = fresh('girls');
  assert.equal(girls.people.filter(person => person.origin === 'canonique_officiel').length, 5);
  assert.ok(girls.people.every(person => person.emoji !== '🧢'));
  assert.ok(!girls.people.some(person => person.name.startsWith('Schtroumpf du village')));

  for (const village of [blue, black, girls]) {
    assert.equal(village.ai.length, 2, 'deux factions IA doivent accompagner le joueur');
    assert.equal(new Set([village.faction, ...village.ai.map(rival => rival.faction)]).size, 3,
      'les trois peuples doivent être représentés exactement une fois');
    for (const rival of village.ai) {
      assert.equal(rival.people.length, 15);
      assert.ok(rival.people.every(person => person.id.startsWith('ai-' + rival.faction + '-')));
    }
  }
});
