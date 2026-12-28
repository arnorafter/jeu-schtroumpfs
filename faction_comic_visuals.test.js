const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const readAsset = name => fs.readFileSync(path.join(root, 'assets', name), 'utf8');

test('new-game comic uses a real three-panel illustrated page', () => {
  const comic = readAsset('planche-trois-peuples.svg');
  assert.match(html, /\.\/assets\/planche-trois-peuples\.svg/);
  assert.match(html, /welcome-comic-illustration/);
  assert.match(comic, /Trois grandes cases illustrées|Planche de bande dessinée/i);
  assert.match(comic, /id="blackGuy"/);
  assert.match(comic, /id="amazon"/);
  assert.match(comic, /id="blueGuy"/);
});

test('black faction artwork uses charcoal skin, not the blue faction palette', () => {
  const blackAvatar = readAsset('avatar-noir.svg');
  const blueAvatar = readAsset('avatar-bleu.svg');
  assert.match(blackAvatar, /stop-color="#55575c"/);
  assert.match(blackAvatar, /stop-color="#17191e"/);
  assert.doesNotMatch(blackAvatar, /#168bd0/);
  assert.match(blueAvatar, /#168bd0/);
  assert.match(html, /data-faction="black"><img class="faction-avatar" src="\.\/assets\/avatar-noir\.svg"/);
});

test('selected faction portrait is used for residents and the village sidebar', () => {
  assert.match(html, /function factionAvatarUrl\(value\)/);
  assert.match(html, /f==='black'\?'\.\/assets\/avatar-noir\.svg'/);
  assert.match(html, /class="smurf-avatar" src="'\+factionAvatarUrl\(\)\+'/);
  assert.match(html, /class="avatar"><img src="\$\{factionAvatarUrl\(\)\}"/);
  assert.match(html, /Case 2 · Le clan noir/);
  assert.match(html, /Case 3 · Les Amazones/);
});
