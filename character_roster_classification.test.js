const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('roster: chaque personnage est identifié comme canonique, à confirmer ou création du prototype', () => {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  const match = html.match(/const roster=\[([\s\S]*?)\]\.map\(p=>/);
  assert.ok(match, 'roster joueur introuvable');
  const entries = [...match[1].matchAll(/\{name:'([^']+)'(?:,origin:'([^']+)')?/g)]
    .map(([, name, origin]) => ({ name, origin }));
  assert.equal(entries.length, 15, 'le roster de départ doit contenir 15 personnages');
  assert.ok(entries.every(person => person.origin), 'chaque personnage doit avoir une origine explicite');
  assert.equal(entries.filter(p => p.origin === 'canonique_officiel').length, 7);
  assert.equal(entries.filter(p => p.origin === 'a_verifier_adaptation').length, 3);
  assert.equal(entries.filter(p => p.origin === 'creation_prototype').length, 5);
  for (const name of ['Grand Schtroumpf', 'Schtroumpf bricoleur', 'Schtroumpf paysan',
    'Schtroumpf costaud', 'Schtroumpf à lunettes', 'Schtroumpfette', 'Schtroumpf gourmand']) {
    assert.ok(entries.some(p => p.name === name && p.origin === 'canonique_officiel'),
      name + ' doit conserver son nom canonique');
  }
  for (const name of ['Curieux', 'Timide', 'Rêveur']) {
    assert.ok(entries.some(p => p.name === name && p.origin === 'a_verifier_adaptation'),
      name + ' doit rester identifié comme adaptation à confirmer');
  }
  for (const name of ['Joyeux', 'Malin', 'Sage', 'Pétillant', 'Agile']) {
    assert.ok(entries.some(p => p.name === name && p.origin === 'creation_prototype'),
      name + ' doit être distingué des personnages canoniques');
  }
});
