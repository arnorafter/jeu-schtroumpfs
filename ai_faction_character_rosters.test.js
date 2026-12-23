const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadFactory() {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  const start = html.indexOf('function makeAIResidents(faction)');
  const end = html.indexOf('function fresh(f)', start);
  assert.ok(start >= 0 && end > start, 'factory de résidents IA introuvable');
  const source = html.slice(start, end);
  return vm.runInNewContext(source + '\nmakeAIResidents', { Array, String });
}

test('chaque faction IA reçoit 15 personnages distincts et une identité cohérente', () => {
  const makeAIResidents = loadFactory();
  for (const faction of ['blue', 'black', 'girls']) {
    const people = makeAIResidents(faction);
    assert.equal(people.length, 15, faction + ' doit avoir 15 habitants');
    assert.equal(new Set(people.map(p => p.id)).size, 15, 'identifiants uniques');
    assert.equal(new Set(people.map(p => p.name)).size, 15, 'noms uniques');
    assert.ok(people.every(p => p.job === 'rest' && p.health === 100 && p.fatigue === 0));
    assert.ok(people.every(p => p.origin && Array.isArray(p.traits) && p.skills));
  }
  const blue = makeAIResidents('blue');
  for (const name of ['Grand Schtroumpf','Schtroumpfette','Schtroumpf à lunettes',
    'Schtroumpf costaud','Schtroumpf farceur','Schtroumpf bricoleur',
    'Schtroumpf grognon','Schtroumpf paysan','Schtroumpf gourmand']) {
    assert.ok(blue.some(p => p.name === name && p.origin === 'canonique_officiel'), name);
  }
  const girls = makeAIResidents('girls');
  for (const name of ['Saule','Tempête',"Bouton d'Or",'Lily','Menthe']) {
    assert.ok(girls.some(p => p.name === name && p.origin === 'canonique_officiel'), name);
  }
  assert.equal(girls.filter(p => p.origin === 'canonique_officiel').length, 5);
  assert.equal(girls.filter(p => p.origin === 'npc_prototype').length, 10);
  const black = makeAIResidents('black');
  assert.equal(black.filter(p => p.origin === 'adaptation_univers_jeu').length, 15);
  assert.ok(black.every(p => /^Schtroumpf noir \d{2}$/.test(p.name)));
  assert.ok(!black.some(p => p.origin === 'canonique_officiel'),
    'ne pas inventer de personnages noirs canoniques non documentés');
  assert.notDeepEqual(blue.map(p => p.name), girls.map(p => p.name));
  assert.notDeepEqual(girls.map(p => p.name), black.map(p => p.name));
});
