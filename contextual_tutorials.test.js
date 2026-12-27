const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

test('first-time tutorial pauses the action, remembers it, then runs it exactly once', () => {
  const start = html.indexOf('function tutorialOnce(');
  const end = html.indexOf('function showGuide(', start + 1);
  assert.ok(start >= 0 && end > start, 'tutorial functions can be isolated');
  const source = html.slice(start, end);
  const modal = { innerHTML: '' };
  const state = { tutorialsSeen: {} };
  let actions = 0;
  const api = new Function('state', '$',
    'let pendingTutorialAction = null; ' + source +
    '; return { tutorialOnce, continueTutorial };'
  )(state, () => modal);

  api.tutorialOnce('build_workshop', 'Schtroumpf bricoleur', '🛠️',
    'Ouvrir un atelier', 'Les artisans y fabriquent des outils.', () => actions++);
  assert.equal(actions, 0, 'the action waits until the explanation is acknowledged');
  assert.equal(state.tutorialsSeen.build_workshop, true);
  assert.match(modal.innerHTML, /Ouvrir un atelier/);
  api.continueTutorial();
  assert.equal(actions, 1);
  assert.equal(modal.innerHTML, '');

  api.tutorialOnce('build_workshop', 'Schtroumpf bricoleur', '🛠️',
    'Ouvrir un atelier', 'Les artisans y fabriquent des outils.', () => actions++);
  assert.equal(actions, 2, 'a known mechanic does not show the tutorial again');
});

test('first-time explanations cover navigation and core actions', () => {
  for (const token of [
    "tutorialOnce('tab_'+t",
    "tutorialOnce('build_'+id",
    "tutorialOnce('assign_'+j",
    "tutorialOnce('expedition'",
    "tutorialOnce('research'",
    "tutorialOnce('month_advance'"
  ]) assert.ok(html.includes(token), 'missing first-time tutorial hook: ' + token);
  assert.match(html, /state\.tutorialsSeen=state\.tutorialsSeen&&typeof state\.tutorialsSeen==='object'\?state\.tutorialsSeen:\{\}/);
  assert.match(html, /tutorialsSeen:\{\}/);
});

test('new-game introduction explains the three peoples, threats and objective', () => {
  const start = html.indexOf('function showWelcome(');
  const end = html.indexOf('function closeWelcome(', start + 1);
  assert.ok(start >= 0 && end > start);
  const source = html.slice(start, end);
  for (const phrase of ['Schtroumpfs bleus', 'Schtroumpfs noirs',
    'Schtroumpfs Amazones', 'Gargamel', 'Azraël', 'Cracoucass',
    'Ton objectif', 'découvrir la forêt']) {
    assert.ok(source.includes(phrase), 'introduction is missing: ' + phrase);
  }
});


test('village scene displays eight interactive places and keeps their real state', () => {
  const start = html.indexOf('function renderVillageScene()');
  const end = html.indexOf('function openVillagePlace(', start + 1);
  assert.ok(start >= 0 && end > start, 'village renderer can be isolated');
  const source = html.slice(start, end);
  const render = new Function('state', source + '; return renderVillageScene;')({
    houses: 8,
    buildings: { kitchen: 1, garden: 2, warehouse: 1, workshop: 0 },
  })();
  for (const id of ['homes','kitchen','garden','warehouse','workshop','laboratory','infirmary','watch']) {
    assert.ok(render.includes('onclick="openVillagePlace(' + "'" + id + "'" + ')"'), 'missing interactive village place: '+id);
  }
  assert.match(render, /Cantine/);
  assert.match(render, /Laboratoire/);
  assert.match(render, /Terrain à bâtir/);
  assert.ok(html.includes('.houses{grid-template-columns:repeat(2,minmax(0,1fr))'),
    'the village scene must reflow to two columns on narrow screens');
});

test('each village place opens a first-visit explanation before its detail', () => {
  const start = html.indexOf('function openVillagePlace(');
  const end = html.indexOf('function closeVillagePlace(', start + 1);
  assert.ok(start >= 0 && end > start, 'building interaction can be isolated');
  const source = html.slice(start, end);
  assert.ok(source.includes("tutorialOnce('place_'+id"));
  for (const id of ['homes','kitchen','garden','warehouse','workshop','laboratory','infirmary','watch']) {
    assert.ok(source.includes(id+':'), 'missing building explanation: '+id);
  }
  assert.match(source, /switchTab/);
});


test('welcome and first-time tutorials can be spoken with French browser voices', () => {
  for (const token of [
    'function speakCurrentNarrator()',
    "utterance.lang='fr-FR'",
    'speechSynthesis.getVoices()',
    'window.currentNarrator={speaker:voice.speaker,message:voice.message}',
    'onclick="speakCurrentNarrator()">🔊 Écouter le personnage',
    'onclick="speakCurrentNarrator()">🔊 Écouter',
    '@keyframes smurf-bob'
  ]) assert.ok(html.includes(token), 'missing narration or animation hook: '+token);
});
