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
    '@keyframes resident-wander'
  ]) assert.ok(html.includes(token), 'missing narration or animation hook: '+token);
});


test('village inhabitants are rendered as named animated residents with their actual jobs', () => {
  const start = html.indexOf('function renderVillageResidents()');
  const end = html.indexOf('function renderVillageScene(', start + 1);
  assert.ok(start >= 0 && end > start, 'resident renderer can be isolated');
  const source = html.slice(start, end);
  const state = { people: [
    { name: 'Jardinier', emoji: '🌱', job: 'gardener' },
    { name: '<Farceur>', emoji: '🎭', job: 'gatherer', missionId: 'mission-1' }
  ] };
  const render = new Function('state', 'esc', 'effectiveJob', 'jobName',
    source + '; return renderVillageResidents;'
  )(state, value => String(value).replace(/[&<>"']/g, ch =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])),
    person => person.job, job => ({gardener:'Jardin',gatherer:'Cueillette'}[job] || job))();
  assert.match(render, /Jardinier/);
  assert.match(render, /Jardin/);
  assert.match(render, /&lt;Farceur&gt;/);
  assert.match(render, /En expédition/);
  assert.match(render, /aria-label=/);
  assert.ok(html.includes('function renderVillageResidents()'));
  assert.ok(html.includes("$('#smurfs').innerHTML=renderVillageResidents()"));
  assert.ok(html.includes('@keyframes resident-wander'));
  assert.ok(html.includes('@media(prefers-reduced-motion:reduce)'));
});

test('village resident renderer handles an empty population and large villages safely', () => {
  const start = html.indexOf('function renderVillageResidents()');
  const end = html.indexOf('function renderVillageScene(', start + 1);
  const source = html.slice(start, end);
  const render = new Function('state', 'esc', 'effectiveJob', 'jobName',
    source + '; return renderVillageResidents;'
  );
  const safe = value => String(value).replace(/[&<>"']/g, '');
  assert.match(render({people:[]}, safe, ()=>'rest', x=>x)(), /premiers habitants/);
  const people = Array.from({length:15}, (_,i)=>({name:'Habitant '+i,emoji:'🧑🏻‍🌾',job:'rest'}));
  const htmlResult = render({people}, safe, ()=>'rest', x=>x)();
  assert.equal((htmlResult.match(/class="smurf-person"/g)||[]).length, 12);
  assert.match(htmlResult, /\+3 autres habitants/);
});


test('welcome dialog tracks the actual iOS Safari visual viewport and keeps its actions visible', () => {
  assert.ok(html.includes('top:var(--welcome-vv-top,0px);height:var(--welcome-vv-height,100vh)'), 'overlay uses the visible viewport top and height');
  assert.ok(html.includes('height:calc(var(--welcome-vv-height,100vh) - 24px)'), 'dialog height follows the visible viewport');
  assert.ok(html.includes('function syncWelcomeViewport()'), 'visual viewport synchronizer exists');
  assert.ok(html.includes('window.visualViewport.addEventListener(\'resize\',syncWelcomeViewport)'), 'dialog updates when Safari chrome changes viewport size');
  assert.ok(html.includes('window.visualViewport.addEventListener(\'scroll\',syncWelcomeViewport)'), 'dialog follows visual viewport offset changes');
  assert.ok(html.includes('attachWelcomeViewport();'), 'viewport synchronization starts when welcome dialog opens');
  assert.ok(html.includes('detachWelcomeViewport();'), 'viewport listeners are removed when dialog closes');
  assert.ok(html.includes('.welcome-content{flex:1 1 auto;min-height:0;overflow-y:auto'), 'only the introduction area scrolls');
  assert.ok(html.includes('.welcome-actions{flex:0 0 auto;display:grid;grid-template-columns:1fr;gap:8px'), 'action footer does not scroll away');
  assert.ok(html.includes('.welcome-actions button{width:100%;min-height:44px'), 'mobile actions have a usable touch target');
  const start = html.indexOf("$('#modalroot').innerHTML='<div class=\"modalback welcome-backdrop\"><div class=\"modal welcome-bubble\">");
  const end = html.indexOf("function speakCurrentNarrator()", start);
  assert.ok(start >= 0 && end > start, 'welcome modal markup is present');
  const modal = html.slice(start, end);
  assert.ok(modal.indexOf('<div class="welcome-content">') < modal.indexOf('<div class="welcome-actions">'), 'the pinned action area follows the independently scrollable content');
  assert.match(modal, /Entrer dans le village/);
  assert.match(modal, /Être accompagné/);
});
