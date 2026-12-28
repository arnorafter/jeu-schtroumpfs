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
  let voiceStops = 0;
  const api = new Function(
    'state', '$', 'stopCharacterVoice',
    'let pendingTutorialAction = null; ' + source +
      '; return { tutorialOnce, continueTutorial };'
  )(state, () => modal, () => { voiceStops++; });
  api.tutorialOnce('build_workshop', 'Schtroumpf bricoleur', '🛠️',
    'Ouvrir un atelier', 'Les artisans y fabriquent des outils.', () => actions++);
  assert.equal(actions, 0, 'the action waits until the explanation is acknowledged');
  assert.equal(state.tutorialsSeen.build_workshop, true);
  assert.match(modal.innerHTML, /Ouvrir un atelier/);
  api.continueTutorial();
  assert.equal(voiceStops, 1, 'continuing the tutorial stops its active narration exactly once');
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
    'préserver l’avenir des trois peuples', 'découvre la forêt']) {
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
  assert.match(render, /class="village-place/);
  assert.match(render, /Un village à faire grandir/);
  assert.ok(html.includes('.village-place{'), 'village locations retain their responsive illustrated layout');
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
    'function speakCurrentNarrator(trigger){',
    "utterance.lang='fr-FR'",
    'synthesis.getVoices()',
    'window.currentNarrator={speaker:voice.speaker,message:voice.message}',
    'class="secondary narrator-play" onclick="speakCurrentNarrator()">🔊 Écouter le personnage',
    'class="secondary narrator-play" onclick="speakCurrentNarrator()">🔊 Écouter',
    'synthesis.resume()',
    'utterance.onstart=()=>setStatus(\'Lecture en cours…\')',
    'utterance.onerror=(event)=>',
    'aria-live="polite"',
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
  assert.ok(html.includes('window.visualViewport.addEventListener(\'resize\',sync)'), 'dialog updates when Safari chrome changes viewport size');
  assert.ok(html.includes('window.visualViewport.addEventListener(\'scroll\',sync)'), 'dialog follows visual viewport offset changes');
  assert.ok(html.includes('window.__welcomeViewportSync=sync'), 'viewport synchronization starts when welcome dialog opens');
  assert.ok(html.includes('delete window.__welcomeViewportSync'), 'viewport listeners are removed when dialog closes');
  assert.ok(html.includes('.welcome-content{flex:1 1 auto;min-height:0;overflow-y:auto'), 'only the introduction area scrolls');
  assert.ok(html.includes('.welcome-actions{flex:0 0 auto;display:grid;grid-template-columns:1fr;gap:8px'), 'action footer does not scroll away');
  assert.ok(html.includes('.welcome-actions button{width:100%;min-height:44px'), 'mobile actions have a usable touch target');
  const start = html.indexOf('<div class="modalback welcome-backdrop">');
  const end = html.indexOf('function selectCharacterNarrator(', start);
  assert.ok(start >= 0 && end > start, 'welcome modal markup is present');
  const modal = html.slice(start, end);
  assert.ok(modal.indexOf('<div class="welcome-content">') < modal.indexOf('<div class="welcome-actions">'), 'the pinned action area follows the independently scrollable content');
  assert.match(modal, /Entrer dans le village/);
  assert.match(modal, /Être accompagné/);
});


test('character narration starts on tap and reports start, completion and playback errors', () => {
  const start = html.indexOf('function speakCurrentNarrator(trigger){');
  const end = html.indexOf('function stopCharacterVoice()', start);
  assert.ok(start >= 0 && end > start, 'narration function can be isolated');
  const source = html.slice(start, end);
  const spoken = [];
  const status = { textContent: '' };
  const button = { textContent: '' };
  const synth = {
    cancelled: 0, resumed: 0,
    getVoices: () => [{lang:'fr-FR'}],
    cancel(){this.cancelled++}, resume(){this.resumed++},
    speak(utterance){spoken.push(utterance)}
  };
  class Utterance { constructor(message){this.message=message;} }
  const fakeWindow = {currentNarrator:{speaker:'Schtroumpfette',message:'Bienvenue au village !'},speechSynthesis:synth};
  const document = {querySelector(selector){return selector==='.comic-voice-status, #narration-status'?status:button;}};
  const popupMessages=[];
  const speak = new Function('window','SpeechSynthesisUtterance','document','popup',source+';return speakCurrentNarrator;')(fakeWindow,Utterance,document,(...args)=>popupMessages.push(args));
  speak();
  assert.equal(spoken.length,1);
  assert.equal(spoken[0].message,'Bienvenue au village !');
  assert.equal(spoken[0].lang,'fr-FR');
  assert.equal(synth.cancelled,1);
  assert.equal(synth.resumed,1);
  assert.equal(status.textContent,'Démarrage de la voix…');
  spoken[0].onstart();
  assert.equal(status.textContent,'Lecture en cours…');
  spoken[0].onend();
  assert.equal(status.textContent,'Lecture terminée.');
  spoken[0].onerror({error:'not-allowed'});
  assert.match(status.textContent,/réessayer/);
  assert.equal(popupMessages.length,1);
});

test('new-game welcome is a four-case comic with the three named guides and a clear objective', () => {
  const start = html.indexOf('function showWelcome(');
  const end = html.indexOf('function closeWelcome(', start + 1);
  assert.ok(start >= 0 && end > start);
  const source = html.slice(start, end);
  for (const token of ['welcome-comic', 'PLANCHE 1', 'Case 1 · Grand Schtroumpf',
    'Case 2 · Schtroumpfette', 'Case 3 · Schtroumpf à lunettes',
    'Case 4 · À toi de jouer', 'welcome-panel-goal']) {
    assert.ok(source.includes(token), 'missing comic introduction element: ' + token);
  }
  assert.equal((source.match(/<article class="welcome-panel/g) || []).length, 4,
    'the introduction contains exactly four illustrated cases');
  assert.ok(html.includes('.welcome-comic{display:grid'), 'comic panels have a responsive layout');
});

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
    'préserver l’avenir des trois peuples', 'découvre la forêt']) {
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
  assert.match(render, /class="village-place/);
  assert.match(render, /Un village à faire grandir/);
  assert.ok(html.includes('.village-place{'), 'village locations retain their responsive illustrated layout');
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
    'function speakCurrentNarrator(trigger){',
    "utterance.lang='fr-FR'",
    'synthesis.getVoices()',
    'window.currentNarrator={speaker:voice.speaker,message:voice.message}',
    'class="secondary narrator-play" onclick="speakCurrentNarrator()">🔊 Écouter le personnage',
    'class="secondary narrator-play" onclick="speakCurrentNarrator()">🔊 Écouter',
    'synthesis.resume()',
    'utterance.onstart=()=>setStatus(\'Lecture en cours…\')',
    'utterance.onerror=(event)=>',
    'aria-live="polite"',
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
  assert.ok(html.includes('window.visualViewport.addEventListener(\'resize\',sync)'), 'dialog updates when Safari chrome changes viewport size');
  assert.ok(html.includes('window.visualViewport.addEventListener(\'scroll\',sync)'), 'dialog follows visual viewport offset changes');
  assert.ok(html.includes('window.__welcomeViewportSync=sync'), 'viewport synchronization starts when welcome dialog opens');
  assert.ok(html.includes('delete window.__welcomeViewportSync'), 'viewport listeners are removed when dialog closes');
  assert.ok(html.includes('.welcome-content{flex:1 1 auto;min-height:0;overflow-y:auto'), 'only the introduction area scrolls');
  assert.ok(html.includes('.welcome-actions{flex:0 0 auto;display:grid;grid-template-columns:1fr;gap:8px'), 'action footer does not scroll away');
  assert.ok(html.includes('.welcome-actions button{width:100%;min-height:44px'), 'mobile actions have a usable touch target');
  const start = html.indexOf('<div class="modalback welcome-backdrop">');
  const end = html.indexOf('function selectCharacterNarrator(', start);
  assert.ok(start >= 0 && end > start, 'welcome modal markup is present');
  const modal = html.slice(start, end);
  assert.ok(modal.indexOf('<div class="welcome-content">') < modal.indexOf('<div class="welcome-actions">'), 'the pinned action area follows the independently scrollable content');
  assert.match(modal, /Entrer dans le village/);
  assert.match(modal, /Être accompagné/);
});


test('character narration starts on tap and reports start, completion and playback errors', () => {
  const start = html.indexOf('function speakCurrentNarrator(trigger){');
  const end = html.indexOf('function stopCharacterVoice()', start);
  assert.ok(start >= 0 && end > start, 'narration function can be isolated');
  const source = html.slice(start, end);
  const spoken = [];
  const status = { textContent: '' };
  const button = { textContent: '' };
  const synth = {
    cancelled: 0, resumed: 0,
    getVoices: () => [{lang:'fr-FR'}],
    cancel(){this.cancelled++}, resume(){this.resumed++},
    speak(utterance){spoken.push(utterance)}
  };
  class Utterance { constructor(message){this.message=message;} }
  const fakeWindow = {currentNarrator:{speaker:'Schtroumpfette',message:'Bienvenue au village !'},speechSynthesis:synth};
  const document = {querySelector(selector){return selector==='.comic-voice-status, #narration-status'?status:button;}};
  const popupMessages=[];
  const speak = new Function('window','SpeechSynthesisUtterance','document','popup',source+';return speakCurrentNarrator;')(fakeWindow,Utterance,document,(...args)=>popupMessages.push(args));
  speak();
  assert.equal(spoken.length,1);
  assert.equal(spoken[0].message,'Bienvenue au village !');
  assert.equal(spoken[0].lang,'fr-FR');
  assert.equal(synth.cancelled,1);
  assert.equal(synth.resumed,1);
  assert.equal(status.textContent,'Démarrage de la voix…');
  spoken[0].onstart();
  assert.equal(status.textContent,'Lecture en cours…');
  spoken[0].onend();
  assert.equal(status.textContent,'Lecture terminée.');
  spoken[0].onerror({error:'not-allowed'});
  assert.match(status.textContent,/réessayer/);
  assert.equal(popupMessages.length,1);
});

test('new-game welcome is a four-case comic with the three named guides and a clear objective', () => {
  const start = html.indexOf('function showWelcome(');
  const end = html.indexOf('function closeWelcome(', start + 1);
  assert.ok(start >= 0 && end > start);
  const source = html.slice(start, end);
  for (const token of ['welcome-comic', 'PLANCHE 1', 'Case 1 · Grand Schtroumpf',
    'Case 2 · Schtroumpfette', 'Case 3 · Schtroumpf à lunettes',
    'Case 4 · À toi de jouer', 'welcome-panel-goal']) {
    assert.ok(source.includes(token), 'missing comic introduction element: ' + token);
  }
  assert.equal((source.match(/<article class="welcome-panel/g) || []).length, 4,
    'the introduction contains exactly four illustrated cases');
  assert.ok(html.includes('.welcome-comic{display:grid'), 'comic panels have a responsive layout');
});
, 'stopCharacterVoice',
    'let pendingTutorialAction = null; ' + source +
      '; return { tutorialOnce, continueTutorial };'
  )(state, () => modal, () => {});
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
    'préserver l’avenir des trois peuples', 'découvre la forêt']) {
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
  assert.match(render, /class="village-place/);
  assert.match(render, /Un village à faire grandir/);
  assert.ok(html.includes('.village-place{'), 'village locations retain their responsive illustrated layout');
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
    'function speakCurrentNarrator(trigger){',
    "utterance.lang='fr-FR'",
    'synthesis.getVoices()',
    'window.currentNarrator={speaker:voice.speaker,message:voice.message}',
    'class="secondary narrator-play" onclick="speakCurrentNarrator()">🔊 Écouter le personnage',
    'class="secondary narrator-play" onclick="speakCurrentNarrator()">🔊 Écouter',
    'synthesis.resume()',
    'utterance.onstart=()=>setStatus(\'Lecture en cours…\')',
    'utterance.onerror=(event)=>',
    'aria-live="polite"',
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
  assert.ok(html.includes('window.visualViewport.addEventListener(\'resize\',sync)'), 'dialog updates when Safari chrome changes viewport size');
  assert.ok(html.includes('window.visualViewport.addEventListener(\'scroll\',sync)'), 'dialog follows visual viewport offset changes');
  assert.ok(html.includes('window.__welcomeViewportSync=sync'), 'viewport synchronization starts when welcome dialog opens');
  assert.ok(html.includes('delete window.__welcomeViewportSync'), 'viewport listeners are removed when dialog closes');
  assert.ok(html.includes('.welcome-content{flex:1 1 auto;min-height:0;overflow-y:auto'), 'only the introduction area scrolls');
  assert.ok(html.includes('.welcome-actions{flex:0 0 auto;display:grid;grid-template-columns:1fr;gap:8px'), 'action footer does not scroll away');
  assert.ok(html.includes('.welcome-actions button{width:100%;min-height:44px'), 'mobile actions have a usable touch target');
  const start = html.indexOf('<div class="modalback welcome-backdrop">');
  const end = html.indexOf('function selectCharacterNarrator(', start);
  assert.ok(start >= 0 && end > start, 'welcome modal markup is present');
  const modal = html.slice(start, end);
  assert.ok(modal.indexOf('<div class="welcome-content">') < modal.indexOf('<div class="welcome-actions">'), 'the pinned action area follows the independently scrollable content');
  assert.match(modal, /Entrer dans le village/);
  assert.match(modal, /Être accompagné/);
});


test('character narration starts on tap and reports start, completion and playback errors', () => {
  const start = html.indexOf('function speakCurrentNarrator(trigger){');
  const end = html.indexOf('function stopCharacterVoice()', start);
  assert.ok(start >= 0 && end > start, 'narration function can be isolated');
  const source = html.slice(start, end);
  const spoken = [];
  const status = { textContent: '' };
  const button = { textContent: '' };
  const synth = {
    cancelled: 0, resumed: 0,
    getVoices: () => [{lang:'fr-FR'}],
    cancel(){this.cancelled++}, resume(){this.resumed++},
    speak(utterance){spoken.push(utterance)}
  };
  class Utterance { constructor(message){this.message=message;} }
  const fakeWindow = {currentNarrator:{speaker:'Schtroumpfette',message:'Bienvenue au village !'},speechSynthesis:synth};
  const document = {querySelector(selector){return selector==='.comic-voice-status, #narration-status'?status:button;}};
  const popupMessages=[];
  const speak = new Function('window','SpeechSynthesisUtterance','document','popup',source+';return speakCurrentNarrator;')(fakeWindow,Utterance,document,(...args)=>popupMessages.push(args));
  speak();
  assert.equal(spoken.length,1);
  assert.equal(spoken[0].message,'Bienvenue au village !');
  assert.equal(spoken[0].lang,'fr-FR');
  assert.equal(synth.cancelled,1);
  assert.equal(synth.resumed,1);
  assert.equal(status.textContent,'Démarrage de la voix…');
  spoken[0].onstart();
  assert.equal(status.textContent,'Lecture en cours…');
  spoken[0].onend();
  assert.equal(status.textContent,'Lecture terminée.');
  spoken[0].onerror({error:'not-allowed'});
  assert.match(status.textContent,/réessayer/);
  assert.equal(popupMessages.length,1);
});

test('new-game welcome is a four-case comic with the three named guides and a clear objective', () => {
  const start = html.indexOf('function showWelcome(');
  const end = html.indexOf('function closeWelcome(', start + 1);
  assert.ok(start >= 0 && end > start);
  const source = html.slice(start, end);
  for (const token of ['welcome-comic', 'PLANCHE 1', 'Case 1 · Grand Schtroumpf',
    'Case 2 · Schtroumpfette', 'Case 3 · Schtroumpf à lunettes',
    'Case 4 · À toi de jouer', 'welcome-panel-goal']) {
    assert.ok(source.includes(token), 'missing comic introduction element: ' + token);
  }
  assert.equal((source.match(/<article class="welcome-panel/g) || []).length, 4,
    'the introduction contains exactly four illustrated cases');
  assert.ok(html.includes('.welcome-comic{display:grid'), 'comic panels have a responsive layout');
});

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
    'préserver l’avenir des trois peuples', 'découvre la forêt']) {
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
  assert.match(render, /class="village-place/);
  assert.match(render, /Un village à faire grandir/);
  assert.ok(html.includes('.village-place{'), 'village locations retain their responsive illustrated layout');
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
    'function speakCurrentNarrator(trigger){',
    "utterance.lang='fr-FR'",
    'synthesis.getVoices()',
    'window.currentNarrator={speaker:voice.speaker,message:voice.message}',
    'class="secondary narrator-play" onclick="speakCurrentNarrator()">🔊 Écouter le personnage',
    'class="secondary narrator-play" onclick="speakCurrentNarrator()">🔊 Écouter',
    'synthesis.resume()',
    'utterance.onstart=()=>setStatus(\'Lecture en cours…\')',
    'utterance.onerror=(event)=>',
    'aria-live="polite"',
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
  assert.ok(html.includes('window.visualViewport.addEventListener(\'resize\',sync)'), 'dialog updates when Safari chrome changes viewport size');
  assert.ok(html.includes('window.visualViewport.addEventListener(\'scroll\',sync)'), 'dialog follows visual viewport offset changes');
  assert.ok(html.includes('window.__welcomeViewportSync=sync'), 'viewport synchronization starts when welcome dialog opens');
  assert.ok(html.includes('delete window.__welcomeViewportSync'), 'viewport listeners are removed when dialog closes');
  assert.ok(html.includes('.welcome-content{flex:1 1 auto;min-height:0;overflow-y:auto'), 'only the introduction area scrolls');
  assert.ok(html.includes('.welcome-actions{flex:0 0 auto;display:grid;grid-template-columns:1fr;gap:8px'), 'action footer does not scroll away');
  assert.ok(html.includes('.welcome-actions button{width:100%;min-height:44px'), 'mobile actions have a usable touch target');
  const start = html.indexOf('<div class="modalback welcome-backdrop">');
  const end = html.indexOf('function selectCharacterNarrator(', start);
  assert.ok(start >= 0 && end > start, 'welcome modal markup is present');
  const modal = html.slice(start, end);
  assert.ok(modal.indexOf('<div class="welcome-content">') < modal.indexOf('<div class="welcome-actions">'), 'the pinned action area follows the independently scrollable content');
  assert.match(modal, /Entrer dans le village/);
  assert.match(modal, /Être accompagné/);
});


test('character narration starts on tap and reports start, completion and playback errors', () => {
  const start = html.indexOf('function speakCurrentNarrator(trigger){');
  const end = html.indexOf('function stopCharacterVoice()', start);
  assert.ok(start >= 0 && end > start, 'narration function can be isolated');
  const source = html.slice(start, end);
  const spoken = [];
  const status = { textContent: '' };
  const button = { textContent: '' };
  const synth = {
    cancelled: 0, resumed: 0,
    getVoices: () => [{lang:'fr-FR'}],
    cancel(){this.cancelled++}, resume(){this.resumed++},
    speak(utterance){spoken.push(utterance)}
  };
  class Utterance { constructor(message){this.message=message;} }
  const fakeWindow = {currentNarrator:{speaker:'Schtroumpfette',message:'Bienvenue au village !'},speechSynthesis:synth};
  const document = {querySelector(selector){return selector==='.comic-voice-status, #narration-status'?status:button;}};
  const popupMessages=[];
  const speak = new Function('window','SpeechSynthesisUtterance','document','popup',source+';return speakCurrentNarrator;')(fakeWindow,Utterance,document,(...args)=>popupMessages.push(args));
  speak();
  assert.equal(spoken.length,1);
  assert.equal(spoken[0].message,'Bienvenue au village !');
  assert.equal(spoken[0].lang,'fr-FR');
  assert.equal(synth.cancelled,1);
  assert.equal(synth.resumed,1);
  assert.equal(status.textContent,'Démarrage de la voix…');
  spoken[0].onstart();
  assert.equal(status.textContent,'Lecture en cours…');
  spoken[0].onend();
  assert.equal(status.textContent,'Lecture terminée.');
  spoken[0].onerror({error:'not-allowed'});
  assert.match(status.textContent,/réessayer/);
  assert.equal(popupMessages.length,1);
});

test('new-game welcome is a four-case comic with the three named guides and a clear objective', () => {
  const start = html.indexOf('function showWelcome(');
  const end = html.indexOf('function closeWelcome(', start + 1);
  assert.ok(start >= 0 && end > start);
  const source = html.slice(start, end);
  for (const token of ['welcome-comic', 'PLANCHE 1', 'Case 1 · Grand Schtroumpf',
    'Case 2 · Schtroumpfette', 'Case 3 · Schtroumpf à lunettes',
    'Case 4 · À toi de jouer', 'welcome-panel-goal']) {
    assert.ok(source.includes(token), 'missing comic introduction element: ' + token);
  }
  assert.equal((source.match(/<article class="welcome-panel/g) || []).length, 4,
    'the introduction contains exactly four illustrated cases');
  assert.ok(html.includes('.welcome-comic{display:grid'), 'comic panels have a responsive layout');
});
