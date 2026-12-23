const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync(require.resolve('./index.html'), 'utf8');

test('research ledger is reachable from the game navigation', () => {
  assert.match(html, /data-tab="research">Recherche<\/button>/);
  assert.match(html, /if\(tab==='research'\)/);
});

test('new player and both AI factions start with an active forest-study project', () => {
  assert.match(html, /knowledge:0,research:\\{projects:\\[\\{id:'forest_study',name:'Étude de la forêt',progress:0\\}\\],activeProjectId:'forest_study',unlocks:\\[\\]\\},pop:15/);
  assert.equal((html.match(/research:\\{projects:\\[\\{id:'forest_study',name:'Étude de la forêt',progress:0\\}\\],activeProjectId:'forest_study',unlocks:\\[\\]\\},relation:0,known:false/g) || []).length, 2);
});

test('research screen reads saved projects and unlocks without changing gameplay rules', () => {
  assert.match(html, /ledger\.projects/);
  assert.match(html, /ledger\.unlocks/);
  assert.match(html, /state\.research/);
  assert.match(html, /startResearch/);
  assert.match(html, /\['research','Recherche'\]/);
  assert.match(html, /aucun coût, rythme de progression ou effet de recherche n’est activé/);
});
