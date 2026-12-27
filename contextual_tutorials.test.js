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
