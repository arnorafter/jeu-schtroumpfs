const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

function loadOriginLabel() {
  const start = html.indexOf('function residentOriginLabel(origin){');
  const end = html.indexOf('\\nfunction renderVillageResidents()', start);
  assert.ok(start >= 0 && end > start, 'libellé d’origine des habitants introuvable');
  return vm.runInNewContext('(' + html.slice(start, end).trim() + ')');
}

test('les origines des personnages sont affichées avec des libellés distincts et prudents', () => {
  const label = loadOriginLabel();
  assert.equal(label('canonique_officiel'), 'Personnage officiel');
  assert.equal(label('creation_prototype'), 'Création du prototype');
  assert.equal(label('a_verifier_adaptation'), 'Adaptation à confirmer');
  assert.equal(label('adaptation_univers_jeu'), 'Personnage propre au jeu');
  assert.equal(label('npc_prototype'), 'Personnage du prototype IA');
  assert.equal(label('unknown-origin'), 'Origine à documenter');
});

test('la promenade du village et la liste de gestion utilisent le même libellé d’origine', () => {
  const rendererStart = html.indexOf('function renderVillageResidents(){');
  const rendererEnd = html.indexOf('function renderVillageScene(){', rendererStart);
  assert.ok(rendererStart >= 0 && rendererEnd > rendererStart);
  const renderer = html.slice(rendererStart, rendererEnd);
  assert.match(renderer, /residentOriginLabel\\(p\\.origin\\)/);
  assert.match(renderer, /aria-label=.*residentOriginLabel|const origin=residentOriginLabel/);
  const peopleStart = html.indexOf("if(tab==='people'){");
  const peopleEnd = html.indexOf("if(tab==='relations'){", peopleStart);
  assert.ok(peopleStart >= 0 && peopleEnd > peopleStart);
  assert.match(html.slice(peopleStart, peopleEnd), /residentOriginLabel\\(x\\.origin\\)/);
});
