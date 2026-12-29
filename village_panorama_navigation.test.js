const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const panorama = fs.readFileSync(path.join(root, 'assets', 'village-panorama.svg'), 'utf8');

const places = ['homes','kitchen','garden','warehouse','workshop','laboratory','infirmary','watch'];
const labels = ['MAISONS','CANTINE','POTAGERS','RÉSERVES','ATELIER','LABORATOIRE','INFIRMERIE','TOUR DE GUET'];

test('main game screen uses one wide illustrated mushroom-village panorama', () => {
  assert.match(html, /\.\/assets\/village-panorama\.svg/);
  assert.match(html, /class="village-panorama"/);
  assert.match(html, /class="village-panorama-scroll"/);
  assert.match(panorama, /viewBox="0 0 1500 850"/);
  for (const label of labels) assert.ok(panorama.includes(label), `missing painted mushroom label: ${label}`);
  assert.match(panorama, /Vue panoramique|grand village/i);
});

test('each mushroom hotspot opens its matching dedicated place page', () => {
  assert.match(html, /function renderVillageScene\(\)/);
  assert.match(html, /function openVillagePlace\(id\)/);
  assert.match(html, /class="village-place-page"/);
  assert.match(html, /Retour au village/);
  for (const id of places) {
    assert.ok(html.includes(`id:'${id}'`), `missing place data: ${id}`);
    assert.ok(html.includes(`openVillagePlace('\\''+${id}` ) || html.includes(`openVillagePlace(\\'${id}\\')`) || html.includes(`openVillagePlace(\\'${id}`), `missing navigation wiring: ${id}`);
  }
});

test('place pages expose current game state and route to existing action tabs', () => {
  assert.match(html, /aria-modal="true"/);
  assert.match(html, /state\.buildings/);
  assert.match(html, /state\.research/);
  assert.match(html, /switchTab\(/);
  assert.match(html, /Les actions proposées ci-dessous utilisent les habitants, les ressources et les règles réelles/);
});
