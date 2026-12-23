const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync(require.resolve('./index.html'), 'utf8');

test('research ledger is reachable from the game navigation', () => {
  assert.match(html, /data-tab="research">Recherche<\/button>/);
  assert.match(html, /if\(tab==='research'\)/);
});

test('new player and both AI factions start with independent empty research ledgers', () => {
  assert.match(html, /knowledge:0,research:\{projects:\[\],activeProjectId:null,unlocks:\[\]\},pop:15/);
  assert.equal((html.match(/knowledge:0,research:\{projects:\[\],activeProjectId:null,unlocks:\[\]\},relation:0,known:false/g) || []).length, 2);
});

test('research screen reads saved projects and unlocks without changing gameplay rules', () => {
  assert.match(html, /ledger\.projects/);
  assert.match(html, /ledger\.unlocks/);
  assert.match(html, /state\.research/);
  assert.match(html, /aucun coût, rythme de progression ou effet de recherche n’est activé/);
  assert.doesNotMatch(html, /function researchAdvance|function startResearch|researchCost/);
});
