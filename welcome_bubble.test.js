const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const E = require('./engine.js');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

function extractFunction(name, nextName) {
  const start = html.indexOf('function ' + name + '(');
  const end = html.indexOf('function ' + nextName + '(', start + 1);
  assert.ok(start >= 0 && end > start, 'function ' + name + ' can be isolated');
  return html.slice(start, end).trim();
}

test('welcome bubble uses the right character and voice for all three civilizations', () => {
  const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
    .map(match => match[1]).filter(source => source.trim());
  scripts.forEach((source, index) => {
    assert.doesNotThrow(() => new vm.Script(source, { filename: 'index.html:inline-script-' + index }));
  });
  assert.ok(html.includes('.welcome-bubble{'));
  const source = extractFunction('showWelcome', 'closeWelcome');
  for (const [faction, speaker] of [['blue','Schtroumpfette'],['black','Chef noir'],['girls','Saule']]) {
    const modal = { innerHTML: '' };
    const show = new Function('window','state','loadedFromSave','welcomeAfterEvents','setTimeout','
      source + '; return showWelcome;')(
      {},
      { faction, pendingEvent: null, eventQueue: [], unreadNews: [] },
      false, false, () => {}, selector => modal, value => String(value), () => {}
    );
    show();
    assert.ok(modal.innerHTML.includes(speaker), faction + ' has its own welcome speaker');
    assert.ok(modal.innerHTML.includes('Bienvenue dans la forêt'));
  }
  const resumed = { innerHTML: '' };
  const showResume = new Function('state','loadedFromSave','welcomeAfterEvents','setTimeout','$','esc',
    source + '; return showWelcome;')(
    {},
    { faction:'blue', pendingEvent:null, eventQueue:[], unreadNews:[] },
    true, false, () => {}, () => resumed, value => String(value), () => {}
  );
  showResume();
  assert.ok(resumed.innerHTML.includes('Grand Schtroumpf'));
  assert.ok(resumed.innerHTML.includes('Bon retour au village'));
});

test('welcome bubble displays no more than four actually recorded unread news', () => {
  const source = extractFunction('showWelcome', 'closeWelcome');
  const modal = { innerHTML: '' };
  const unreadNews = Array.from({length:7},(_,i)=>({id:'n'+i,text:'Événement réel '+i}));
  const show = new Function('state','loadedFromSave','welcomeAfterEvents','setTimeout','$','esc',
    source + '; return showWelcome;')(
    {},
    { faction:'girls', pendingEvent:null, eventQueue:[], unreadNews },
    true, false, () => {}, () => modal, value => String(value), () => {}
  );
  show();
  assert.equal((modal.innerHTML.match(/class="logrow"/g)||[]).length,4);
  assert.ok(modal.innerHTML.includes('Événement réel 0'));
  assert.ok(modal.innerHTML.includes('Événement réel 3'));
  assert.ok(!modal.innerHTML.includes('Événement réel 4'));
});

test('closing a resumed welcome marks news read and updates the existing save', () => {
  const source = extractFunction('closeWelcome', 'popup');
  const state = { unreadNews:[{id:'n1',text:'Un événement'}], year:3, month:5 };
  let saved = null, modal = { innerHTML:'welcome' };
  const window = { SmurfEngine: { writeSaveToStorage: (storage, snapshot) => {
    saved = snapshot;
    return {ok:true};
  }}};
  const close = new Function('state','loadedFromSave','welcomeAfterEvents','$','window','popup','stopCharacterVoice',
    source + '; return closeWelcome;')(state,true,false,()=>modal,window,()=>{},()=>{});
  close();
  assert.deepEqual(state.unreadNews,[]);
  assert.deepEqual(state.lastWelcomeRead,{year:3,month:5});
  assert.equal(modal.innerHTML,'');
  assert.equal(saved,state);

  let writes = 0;
  const newGame = { unreadNews:[{id:'n2',text:'Nouvelle partie'}], year:1, month:0 };
  const noAutoSave = { SmurfEngine:{writeSaveToStorage:()=>{writes++;return {ok:true};}}};
  const closeNew = new Function('state','loadedFromSave','welcomeAfterEvents','$','window','popup','stopCharacterVoice',
    source + '; return closeWelcome;')(newGame,false,false,()=>({innerHTML:'welcome'}),noAutoSave,()=>{},()=>{});
  closeNew();
  assert.equal(writes,0);
  assert.deepEqual(newGame.unreadNews,[]);
});

test('game log records unread news and autonomous AI diplomacy actions', () => {
  const source = extractFunction('addlog', 'seasonIndex');
  const state = {log:[],unreadNews:[],newsSequence:0,year:2,month:4};
  const addlog = new Function('state','months',source+'; return addlog;')(state,
    ['Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre','Janvier','Février']);
  addlog('Un troc autonome est conclu.');
  assert.match(state.log[0],/Juillet A2/);
  assert.equal(state.unreadNews[0].text,'Un troc autonome est conclu.');
  assert.equal(state.newsSequence,1);
  for(let i=0;i<34;i++)addlog('Événement '+i);
  assert.equal(state.unreadNews.length,30);
  assert.equal(state.newsSequence,35);
  assert.match(html,/addlog\(\x60\$\{names\[x\.giveFaction\]\}/);
  assert.match(html,/addlog\(\x60\$\{names\[x\.donor\]\}/);
  assert.ok(html.includes('state.unreadNews=(state.log||[]).slice(0,4)'));
  assert.ok(html.includes('setTimeout(showWelcome,0)'));
});


test('unread welcome news survive the game save and reload cycle', () => {
  const snapshot = {
    faction:'blue',year:2,month:7,people:[],missions:[],ai:[],
    log:['Août A2 — Une délégation est revenue.'],
    unreadNews:[{id:'news-2-7-4',text:'Une délégation est revenue.',year:2,month:7}],
    newsSequence:4
  };
  const saved = E.serializeSaveState(snapshot);
  assert.equal(saved.ok,true,JSON.stringify(saved));
  const loaded = E.parseSaveState(saved.serialized);
  assert.equal(loaded.ok,true,JSON.stringify(loaded));
  assert.deepEqual(loaded.state.unreadNews,snapshot.unreadNews);
  assert.equal(loaded.state.newsSequence,4);
});

test('comic dialogue controls receive live narration feedback independently of tutorial controls', () => {
  const start = html.indexOf('function speakCurrentNarrator(trigger){');
  const end = html.indexOf('function stopCharacterVoice()', start + 1);
  assert.ok(start >= 0 && end > start, 'narration function can be isolated');
  const source = html.slice(start, end);
  assert.ok(source.includes('function speakCurrentNarrator(trigger)'), 'narration accepts the exact activated control');
  assert.ok(source.includes('const button=trigger||scope.querySelector(\'.narrator-play\')'), 'feedback stays on the control that started playback');
  assert.ok(source.includes("scope.querySelector('.comic-voice-status, #narration-status')"), 'each comic panel has its own live status region');
  assert.ok(html.includes('.comic-voice-status{display:block;min-height:1.3em'), 'comic narration feedback remains visible below its own button');
  assert.ok(html.includes('selectCharacterNarrator(&quot;Grand Schtroumpf&quot;') && html.includes('décision peut changer notre avenir.&quot;,this)'), 'comic character control passes its own button');
  assert.ok(source.includes("setStatus('Démarrage de la voix…')"), 'narration announces startup');
  assert.ok(source.includes("utterance.onstart=()=>setStatus('Lecture en cours…')"), 'narration reports playback start');
  assert.ok(source.includes("utterance.onend=()=>setStatus('Lecture terminée.')"), 'narration reports playback completion');
});

test('each of the three comic characters has an independent playable dialogue', () => {
  const start = html.indexOf('function showWelcome(');
  const end = html.indexOf('function closeWelcome(', start + 1);
  const source = html.slice(start, end);
  for (const [speaker, label] of [
    ['Grand Schtroumpf', 'Écouter Grand Schtroumpf'],
    ['Schtroumpfette', 'Écouter la Schtroumpfette'],
    ['Schtroumpf à lunettes', 'Écouter le Schtroumpf à lunettes']
  ]) {
    assert.ok(source.includes(speaker), 'comic panel contains ' + speaker);
    assert.ok(source.includes(label), 'comic panel exposes its own audio control: ' + speaker);
  }
  assert.ok(html.includes('function selectCharacterNarrator(speaker,message,trigger){stopCharacterVoice();window.currentNarrator={speaker:String(speaker),message:String(message)};speakCurrentNarrator(trigger);}'), 'switching characters uses the shared voice cleanup routine');
});

test('comic voice feedback stays with the character button that was tapped', () => {
  const start = html.indexOf('function speakCurrentNarrator(trigger){');
  const end = html.indexOf('function stopCharacterVoice()', start + 1);
  assert.ok(start >= 0 && end > start);
  const source = html.slice(start, end);
  const status = { textContent: '' };
  const scope = {
    querySelector(selector) {
      assert.equal(selector, '.comic-voice-status, #narration-status');
      return status;
    }
  };
  const button = {
    textContent: '🔊 Écouter la Schtroumpfette',
    closest(selector) { assert.match(selector, /welcome-panel-copy/); return scope; }
  };
  const spoken = [];
  const synthesis = {
    getVoices: () => [{lang:'fr-FR'}],
    cancel(){}, resume(){}, speak(utterance){spoken.push(utterance);}
  };
  class Utterance { constructor(message){this.message=message;} }
  const fakeWindow = {
    currentNarrator: {speaker:'Schtroumpfette',message:'Trois peuples vivent ici.'},
    speechSynthesis: synthesis
  };
  const speak = new Function('window','SpeechSynthesisUtterance','document','popup',
    source + ';return speakCurrentNarrator;')(
      fakeWindow, Utterance, {querySelector(){return null;}}, () => {}
    );
  speak(button);
  assert.equal(spoken.length,1);
  assert.equal(status.textContent,'Démarrage de la voix…');
  assert.equal(button.textContent,'🔊 Écouter la Schtroumpfette');
  spoken[0].onstart();
  assert.equal(status.textContent,'Lecture en cours…');
  assert.equal(button.textContent,'🔊 Lecture en cours…');
  spoken[0].onend();
  assert.equal(status.textContent,'Lecture terminée.');
  assert.equal(button.textContent,'🔊 Écouter la Schtroumpfette');
});


test('closing the welcome comic stops any active character narration', () => {
  const source = extractFunction('closeWelcome', 'popup');
  let stopped = 0;
  const state = { unreadNews: [], year: 1, month: 0 };
  const modal = { innerHTML: 'welcome' };
  const fakeWindow = { currentNarrator: { speaker: 'Schtroumpfette', message: 'Bonjour.' } };
  const close = new Function(
    'state', 'loadedFromSave', 'welcomeAfterEvents', '$', 'window', 'popup',
    'stopCharacterVoice', source + '; return closeWelcome;'
  )(
    state, false, false, () => modal, fakeWindow, () => {}, () => { stopped++; fakeWindow.currentNarrator = null; }
  );
  close();
  assert.equal(stopped, 1, 'closing the introduction cancels browser speech');
  assert.equal(fakeWindow.currentNarrator, null, 'the closed comic does not leave a stale narrator');
  assert.equal(modal.innerHTML, '');
});


test('stopping character voice cancels speech and clears the narrator context', () => {
  const source = extractFunction('stopCharacterVoice', 'tutorialOnce');
  let cancelled = 0;
  const status = { textContent:'Lecture en cours…' };
  const button = { textContent:'🔊 Lecture en cours…' };
  const window = {
    currentNarrator: { speaker: 'Grand Schtroumpf', message: 'Bienvenue.' },
    __activeNarrationControls: { status, button, defaultButtonLabel:'🔊 Écouter' },
    speechSynthesis: { cancel() { cancelled++; } }
  };
  const stop = new Function('window', source + '; return stopCharacterVoice;')(window);
  stop();
  assert.equal(cancelled, 1, 'browser speech is cancelled');
  assert.equal(window.currentNarrator, null, 'the previous dialogue cannot be replayed accidentally');
  assert.equal(window.__activeNarrationControls, null, 'active control references are cleared');
  assert.equal(status.textContent, '', 'the old live status is cleared');
  assert.equal(button.textContent, '🔊 Écouter', 'the original button label is restored');
});


test('choosing another comic character cancels the previous voice before speaking the new dialogue', () => {
  const start = html.indexOf('function selectCharacterNarrator(');
  const end = html.indexOf('function speakCurrentNarrator(', start + 1);
  assert.ok(start >= 0 && end > start, 'character narrator selector can be isolated');
  const source = html.slice(start, end);
  const events = [];
  const window = {
    currentNarrator: { speaker: 'Grand Schtroumpf', message: 'Ancien dialogue.' },
    speechSynthesis: { cancel() { events.push('cancel'); } }
  };
  let spokenWith = null;
  const select = new Function('window', 'speakCurrentNarrator', 'stopCharacterVoice', source + '; return selectCharacterNarrator;')(
    window,
    trigger => { events.push('speak'); spokenWith = { narrator: window.currentNarrator, trigger }; },
    () => { events.push('cancel'); window.currentNarrator = null; }
  );
  const button = { id: 'saule-button' };
  select('Saule', 'La forêt nous protège.', button);
  assert.deepEqual(events, ['cancel', 'speak'], 'old synthesis is cancelled before the new line starts');
  assert.deepEqual(window.currentNarrator, { speaker: 'Saule', message: 'La forêt nous protège.' });
  assert.equal(spokenWith.trigger, button, 'the newly selected character keeps its own control');
  assert.equal(spokenWith.narrator.speaker, 'Saule');
});

test('character selection remains safe when browser speech synthesis is unavailable', () => {
  const start = html.indexOf('function selectCharacterNarrator(');
  const end = html.indexOf('function speakCurrentNarrator(', start + 1);
  const source = html.slice(start, end);
  const window = { currentNarrator: null };
  let called = 0;
  const select = new Function('window', 'speakCurrentNarrator', 'stopCharacterVoice', source + '; return selectCharacterNarrator;')(
    window, () => { called++; }, () => { window.currentNarrator = null; }
  );
  select('Chef noir', 'Bienvenue.', null);
  assert.equal(called, 1);
  assert.deepEqual(window.currentNarrator, { speaker: 'Chef noir', message: 'Bienvenue.' });
});


test('continuing a contextual tutorial stops its voice before closing and running the next action', () => {
  const start = html.indexOf('function continueTutorial(){');
  const end = html.indexOf('function showGuide(', start + 1);
  assert.ok(start >= 0 && end > start, 'continueTutorial can be isolated');
  const source = html.slice(start, end);
  const events = [];
  const modal = { innerHTML: 'tutorial' };
  const action = () => events.push('next-action');
  const run = new Function(
    'pendingTutorialAction', '$', 'stopCharacterVoice',
    source + '; return continueTutorial;'
  )(action, () => modal, () => events.push('stop-voice'));
  run();
  assert.deepEqual(events, ['stop-voice', 'next-action']);
  assert.equal(modal.innerHTML, '');
});



test('switching narrator resets the previous panel and ignores its late completion', () => {
  const start = html.indexOf('function speakCurrentNarrator(trigger){');
  const end = html.indexOf('function stopCharacterVoice()', start);
  const source = html.slice(start, end);
  const spoken = [];
  let popupCount = 0;
  const synth = {
    getVoices: () => [{lang:'fr-FR'}],
    cancel(){}, resume(){}, speak(utterance){spoken.push(utterance);}
  };
  class Utterance { constructor(message){this.message=message;} }
  const window = { currentNarrator:{speaker:'Saule',message:'Ancienne réplique.'}, speechSynthesis:synth };
  const makePanel = status => ({ querySelector: () => status });
  const oldStatus = { textContent:'' }, newStatus = { textContent:'' };
  const oldButton = { textContent:'Écouter Saule', closest:() => makePanel(oldStatus) };
  const newButton = { textContent:'Écouter Tempête', closest:() => makePanel(newStatus) };
  const speak = new Function('window','SpeechSynthesisUtterance','document','popup',source+'; return speakCurrentNarrator;')(
    window, Utterance, {}, () => { popupCount++; }
  );
  speak(oldButton);
  spoken[0].onstart();
  assert.equal(oldButton.textContent,'🔊 Lecture en cours…');
  window.currentNarrator={speaker:'Tempête',message:'Nouvelle réplique.'};
  speak(newButton);
  assert.equal(oldStatus.textContent,'', 'the previous panel status is cleared');
  assert.equal(oldButton.textContent,'Écouter Saule', 'the previous button label is restored');
  spoken[0].onend();
  spoken[0].onerror({error:'canceled'});
  assert.equal(oldStatus.textContent,'', 'late completion from the old voice is ignored');
  assert.equal(popupCount,0, 'cancellation of the previous voice does not show a stale error popup');
  assert.equal(newStatus.textContent,'Démarrage de la voix…');
  spoken[1].onstart();
  assert.equal(newButton.textContent,'🔊 Lecture en cours…');
});
,'esc','stopCharacterVoice',
      source + '; return showWelcome;')(
      { faction, pendingEvent: null, eventQueue: [], unreadNews: [] },
      false, false, () => {}, selector => modal, value => String(value)
    );
    show();
    assert.ok(modal.innerHTML.includes(speaker), faction + ' has its own welcome speaker');
    assert.ok(modal.innerHTML.includes('Bienvenue dans la forêt'));
  }
  const resumed = { innerHTML: '' };
  const showResume = new Function('window','state','loadedFromSave','welcomeAfterEvents','setTimeout','
    source + '; return showWelcome;')(
    { faction:'blue', pendingEvent:null, eventQueue:[], unreadNews:[] },
    true, false, () => {}, () => resumed, value => String(value)
  );
  showResume();
  assert.ok(resumed.innerHTML.includes('Grand Schtroumpf'));
  assert.ok(resumed.innerHTML.includes('Bon retour au village'));
});

test('welcome bubble displays no more than four actually recorded unread news', () => {
  const source = extractFunction('showWelcome', 'closeWelcome');
  const modal = { innerHTML: '' };
  const unreadNews = Array.from({length:7},(_,i)=>({id:'n'+i,text:'Événement réel '+i}));
  const show = new Function('state','loadedFromSave','welcomeAfterEvents','setTimeout','$','esc',
    source + '; return showWelcome;')(
    { faction:'girls', pendingEvent:null, eventQueue:[], unreadNews },
    true, false, () => {}, () => modal, value => String(value)
  );
  show();
  assert.equal((modal.innerHTML.match(/class="logrow"/g)||[]).length,4);
  assert.ok(modal.innerHTML.includes('Événement réel 0'));
  assert.ok(modal.innerHTML.includes('Événement réel 3'));
  assert.ok(!modal.innerHTML.includes('Événement réel 4'));
});

test('closing a resumed welcome marks news read and updates the existing save', () => {
  const source = extractFunction('closeWelcome', 'popup');
  const state = { unreadNews:[{id:'n1',text:'Un événement'}], year:3, month:5 };
  let saved = null, modal = { innerHTML:'welcome' };
  const window = { SmurfEngine: { writeSaveToStorage: (storage, snapshot) => {
    saved = snapshot;
    return {ok:true};
  }}};
  const close = new Function('state','loadedFromSave','welcomeAfterEvents','$','window','popup','stopCharacterVoice',
    source + '; return closeWelcome;')(state,true,false,()=>modal,window,()=>{},()=>{});
  close();
  assert.deepEqual(state.unreadNews,[]);
  assert.deepEqual(state.lastWelcomeRead,{year:3,month:5});
  assert.equal(modal.innerHTML,'');
  assert.equal(saved,state);

  let writes = 0;
  const newGame = { unreadNews:[{id:'n2',text:'Nouvelle partie'}], year:1, month:0 };
  const noAutoSave = { SmurfEngine:{writeSaveToStorage:()=>{writes++;return {ok:true};}}};
  const closeNew = new Function('state','loadedFromSave','welcomeAfterEvents','$','window','popup','stopCharacterVoice',
    source + '; return closeWelcome;')(newGame,false,false,()=>({innerHTML:'welcome'}),noAutoSave,()=>{},()=>{});
  closeNew();
  assert.equal(writes,0);
  assert.deepEqual(newGame.unreadNews,[]);
});

test('game log records unread news and autonomous AI diplomacy actions', () => {
  const source = extractFunction('addlog', 'seasonIndex');
  const state = {log:[],unreadNews:[],newsSequence:0,year:2,month:4};
  const addlog = new Function('state','months',source+'; return addlog;')(state,
    ['Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre','Janvier','Février']);
  addlog('Un troc autonome est conclu.');
  assert.match(state.log[0],/Juillet A2/);
  assert.equal(state.unreadNews[0].text,'Un troc autonome est conclu.');
  assert.equal(state.newsSequence,1);
  for(let i=0;i<34;i++)addlog('Événement '+i);
  assert.equal(state.unreadNews.length,30);
  assert.equal(state.newsSequence,35);
  assert.match(html,/addlog\(\x60\$\{names\[x\.giveFaction\]\}/);
  assert.match(html,/addlog\(\x60\$\{names\[x\.donor\]\}/);
  assert.ok(html.includes('state.unreadNews=(state.log||[]).slice(0,4)'));
  assert.ok(html.includes('setTimeout(showWelcome,0)'));
});


test('unread welcome news survive the game save and reload cycle', () => {
  const snapshot = {
    faction:'blue',year:2,month:7,people:[],missions:[],ai:[],
    log:['Août A2 — Une délégation est revenue.'],
    unreadNews:[{id:'news-2-7-4',text:'Une délégation est revenue.',year:2,month:7}],
    newsSequence:4
  };
  const saved = E.serializeSaveState(snapshot);
  assert.equal(saved.ok,true,JSON.stringify(saved));
  const loaded = E.parseSaveState(saved.serialized);
  assert.equal(loaded.ok,true,JSON.stringify(loaded));
  assert.deepEqual(loaded.state.unreadNews,snapshot.unreadNews);
  assert.equal(loaded.state.newsSequence,4);
});

test('comic dialogue controls receive live narration feedback independently of tutorial controls', () => {
  const start = html.indexOf('function speakCurrentNarrator(trigger){');
  const end = html.indexOf('function stopCharacterVoice()', start + 1);
  assert.ok(start >= 0 && end > start, 'narration function can be isolated');
  const source = html.slice(start, end);
  assert.ok(source.includes('function speakCurrentNarrator(trigger)'), 'narration accepts the exact activated control');
  assert.ok(source.includes('const button=trigger||scope.querySelector(\'.narrator-play\')'), 'feedback stays on the control that started playback');
  assert.ok(source.includes("scope.querySelector('.comic-voice-status, #narration-status')"), 'each comic panel has its own live status region');
  assert.ok(html.includes('.comic-voice-status{display:block;min-height:1.3em'), 'comic narration feedback remains visible below its own button');
  assert.ok(html.includes('selectCharacterNarrator(&quot;Grand Schtroumpf&quot;') && html.includes('décision peut changer notre avenir.&quot;,this)'), 'comic character control passes its own button');
  assert.ok(source.includes("setStatus('Démarrage de la voix…')"), 'narration announces startup');
  assert.ok(source.includes("utterance.onstart=()=>setStatus('Lecture en cours…')"), 'narration reports playback start');
  assert.ok(source.includes("utterance.onend=()=>setStatus('Lecture terminée.')"), 'narration reports playback completion');
});

test('each of the three comic characters has an independent playable dialogue', () => {
  const start = html.indexOf('function showWelcome(');
  const end = html.indexOf('function closeWelcome(', start + 1);
  const source = html.slice(start, end);
  for (const [speaker, label] of [
    ['Grand Schtroumpf', 'Écouter Grand Schtroumpf'],
    ['Schtroumpfette', 'Écouter la Schtroumpfette'],
    ['Schtroumpf à lunettes', 'Écouter le Schtroumpf à lunettes']
  ]) {
    assert.ok(source.includes(speaker), 'comic panel contains ' + speaker);
    assert.ok(source.includes(label), 'comic panel exposes its own audio control: ' + speaker);
  }
  assert.ok(html.includes('function selectCharacterNarrator(speaker,message,trigger){stopCharacterVoice();window.currentNarrator={speaker:String(speaker),message:String(message)};speakCurrentNarrator(trigger);}'), 'switching characters uses the shared voice cleanup routine');
});

test('comic voice feedback stays with the character button that was tapped', () => {
  const start = html.indexOf('function speakCurrentNarrator(trigger){');
  const end = html.indexOf('function stopCharacterVoice()', start + 1);
  assert.ok(start >= 0 && end > start);
  const source = html.slice(start, end);
  const status = { textContent: '' };
  const scope = {
    querySelector(selector) {
      assert.equal(selector, '.comic-voice-status, #narration-status');
      return status;
    }
  };
  const button = {
    textContent: '🔊 Écouter la Schtroumpfette',
    closest(selector) { assert.match(selector, /welcome-panel-copy/); return scope; }
  };
  const spoken = [];
  const synthesis = {
    getVoices: () => [{lang:'fr-FR'}],
    cancel(){}, resume(){}, speak(utterance){spoken.push(utterance);}
  };
  class Utterance { constructor(message){this.message=message;} }
  const fakeWindow = {
    currentNarrator: {speaker:'Schtroumpfette',message:'Trois peuples vivent ici.'},
    speechSynthesis: synthesis
  };
  const speak = new Function('window','SpeechSynthesisUtterance','document','popup',
    source + ';return speakCurrentNarrator;')(
      fakeWindow, Utterance, {querySelector(){return null;}}, () => {}
    );
  speak(button);
  assert.equal(spoken.length,1);
  assert.equal(status.textContent,'Démarrage de la voix…');
  assert.equal(button.textContent,'🔊 Écouter la Schtroumpfette');
  spoken[0].onstart();
  assert.equal(status.textContent,'Lecture en cours…');
  assert.equal(button.textContent,'🔊 Lecture en cours…');
  spoken[0].onend();
  assert.equal(status.textContent,'Lecture terminée.');
  assert.equal(button.textContent,'🔊 Écouter la Schtroumpfette');
});


test('closing the welcome comic stops any active character narration', () => {
  const source = extractFunction('closeWelcome', 'popup');
  let stopped = 0;
  const state = { unreadNews: [], year: 1, month: 0 };
  const modal = { innerHTML: 'welcome' };
  const fakeWindow = { currentNarrator: { speaker: 'Schtroumpfette', message: 'Bonjour.' } };
  const close = new Function(
    'state', 'loadedFromSave', 'welcomeAfterEvents', '$', 'window', 'popup',
    'stopCharacterVoice', source + '; return closeWelcome;'
  )(
    state, false, false, () => modal, fakeWindow, () => {}, () => { stopped++; fakeWindow.currentNarrator = null; }
  );
  close();
  assert.equal(stopped, 1, 'closing the introduction cancels browser speech');
  assert.equal(fakeWindow.currentNarrator, null, 'the closed comic does not leave a stale narrator');
  assert.equal(modal.innerHTML, '');
});


test('stopping character voice cancels speech and clears the narrator context', () => {
  const source = extractFunction('stopCharacterVoice', 'tutorialOnce');
  let cancelled = 0;
  const status = { textContent:'Lecture en cours…' };
  const button = { textContent:'🔊 Lecture en cours…' };
  const window = {
    currentNarrator: { speaker: 'Grand Schtroumpf', message: 'Bienvenue.' },
    __activeNarrationControls: { status, button, defaultButtonLabel:'🔊 Écouter' },
    speechSynthesis: { cancel() { cancelled++; } }
  };
  const stop = new Function('window', source + '; return stopCharacterVoice;')(window);
  stop();
  assert.equal(cancelled, 1, 'browser speech is cancelled');
  assert.equal(window.currentNarrator, null, 'the previous dialogue cannot be replayed accidentally');
  assert.equal(window.__activeNarrationControls, null, 'active control references are cleared');
  assert.equal(status.textContent, '', 'the old live status is cleared');
  assert.equal(button.textContent, '🔊 Écouter', 'the original button label is restored');
});


test('choosing another comic character cancels the previous voice before speaking the new dialogue', () => {
  const start = html.indexOf('function selectCharacterNarrator(');
  const end = html.indexOf('function speakCurrentNarrator(', start + 1);
  assert.ok(start >= 0 && end > start, 'character narrator selector can be isolated');
  const source = html.slice(start, end);
  const events = [];
  const window = {
    currentNarrator: { speaker: 'Grand Schtroumpf', message: 'Ancien dialogue.' },
    speechSynthesis: { cancel() { events.push('cancel'); } }
  };
  let spokenWith = null;
  const select = new Function('window', 'speakCurrentNarrator', 'stopCharacterVoice', source + '; return selectCharacterNarrator;')(
    window,
    trigger => { events.push('speak'); spokenWith = { narrator: window.currentNarrator, trigger }; },
    () => { events.push('cancel'); window.currentNarrator = null; }
  );
  const button = { id: 'saule-button' };
  select('Saule', 'La forêt nous protège.', button);
  assert.deepEqual(events, ['cancel', 'speak'], 'old synthesis is cancelled before the new line starts');
  assert.deepEqual(window.currentNarrator, { speaker: 'Saule', message: 'La forêt nous protège.' });
  assert.equal(spokenWith.trigger, button, 'the newly selected character keeps its own control');
  assert.equal(spokenWith.narrator.speaker, 'Saule');
});

test('character selection remains safe when browser speech synthesis is unavailable', () => {
  const start = html.indexOf('function selectCharacterNarrator(');
  const end = html.indexOf('function speakCurrentNarrator(', start + 1);
  const source = html.slice(start, end);
  const window = { currentNarrator: null };
  let called = 0;
  const select = new Function('window', 'speakCurrentNarrator', 'stopCharacterVoice', source + '; return selectCharacterNarrator;')(
    window, () => { called++; }, () => { window.currentNarrator = null; }
  );
  select('Chef noir', 'Bienvenue.', null);
  assert.equal(called, 1);
  assert.deepEqual(window.currentNarrator, { speaker: 'Chef noir', message: 'Bienvenue.' });
});


test('continuing a contextual tutorial stops its voice before closing and running the next action', () => {
  const start = html.indexOf('function continueTutorial(){');
  const end = html.indexOf('function showGuide(', start + 1);
  assert.ok(start >= 0 && end > start, 'continueTutorial can be isolated');
  const source = html.slice(start, end);
  const events = [];
  const modal = { innerHTML: 'tutorial' };
  const action = () => events.push('next-action');
  const run = new Function(
    'pendingTutorialAction', '$', 'stopCharacterVoice',
    source + '; return continueTutorial;'
  )(action, () => modal, () => events.push('stop-voice'));
  run();
  assert.deepEqual(events, ['stop-voice', 'next-action']);
  assert.equal(modal.innerHTML, '');
});



test('switching narrator resets the previous panel and ignores its late completion', () => {
  const start = html.indexOf('function speakCurrentNarrator(trigger){');
  const end = html.indexOf('function stopCharacterVoice()', start);
  const source = html.slice(start, end);
  const spoken = [];
  let popupCount = 0;
  const synth = {
    getVoices: () => [{lang:'fr-FR'}],
    cancel(){}, resume(){}, speak(utterance){spoken.push(utterance);}
  };
  class Utterance { constructor(message){this.message=message;} }
  const window = { currentNarrator:{speaker:'Saule',message:'Ancienne réplique.'}, speechSynthesis:synth };
  const makePanel = status => ({ querySelector: () => status });
  const oldStatus = { textContent:'' }, newStatus = { textContent:'' };
  const oldButton = { textContent:'Écouter Saule', closest:() => makePanel(oldStatus) };
  const newButton = { textContent:'Écouter Tempête', closest:() => makePanel(newStatus) };
  const speak = new Function('window','SpeechSynthesisUtterance','document','popup',source+'; return speakCurrentNarrator;')(
    window, Utterance, {}, () => { popupCount++; }
  );
  speak(oldButton);
  spoken[0].onstart();
  assert.equal(oldButton.textContent,'🔊 Lecture en cours…');
  window.currentNarrator={speaker:'Tempête',message:'Nouvelle réplique.'};
  speak(newButton);
  assert.equal(oldStatus.textContent,'', 'the previous panel status is cleared');
  assert.equal(oldButton.textContent,'Écouter Saule', 'the previous button label is restored');
  spoken[0].onend();
  spoken[0].onerror({error:'canceled'});
  assert.equal(oldStatus.textContent,'', 'late completion from the old voice is ignored');
  assert.equal(popupCount,0, 'cancellation of the previous voice does not show a stale error popup');
  assert.equal(newStatus.textContent,'Démarrage de la voix…');
  spoken[1].onstart();
  assert.equal(newButton.textContent,'🔊 Lecture en cours…');
});
,'esc','stopCharacterVoice',
    source + '; return showWelcome;')(
    { faction:'blue', pendingEvent:null, eventQueue:[], unreadNews:[] },
    true, false, () => {}, () => resumed, value => String(value)
  );
  showResume();
  assert.ok(resumed.innerHTML.includes('Grand Schtroumpf'));
  assert.ok(resumed.innerHTML.includes('Bon retour au village'));
});

test('welcome bubble displays no more than four actually recorded unread news', () => {
  const source = extractFunction('showWelcome', 'closeWelcome');
  const modal = { innerHTML: '' };
  const unreadNews = Array.from({length:7},(_,i)=>({id:'n'+i,text:'Événement réel '+i}));
  const show = new Function('window','state','loadedFromSave','welcomeAfterEvents','setTimeout','
    source + '; return showWelcome;')(
    { faction:'girls', pendingEvent:null, eventQueue:[], unreadNews },
    true, false, () => {}, () => modal, value => String(value)
  );
  show();
  assert.equal((modal.innerHTML.match(/class="logrow"/g)||[]).length,4);
  assert.ok(modal.innerHTML.includes('Événement réel 0'));
  assert.ok(modal.innerHTML.includes('Événement réel 3'));
  assert.ok(!modal.innerHTML.includes('Événement réel 4'));
});

test('closing a resumed welcome marks news read and updates the existing save', () => {
  const source = extractFunction('closeWelcome', 'popup');
  const state = { unreadNews:[{id:'n1',text:'Un événement'}], year:3, month:5 };
  let saved = null, modal = { innerHTML:'welcome' };
  const window = { SmurfEngine: { writeSaveToStorage: (storage, snapshot) => {
    saved = snapshot;
    return {ok:true};
  }}};
  const close = new Function('state','loadedFromSave','welcomeAfterEvents','$','window','popup','stopCharacterVoice',
    source + '; return closeWelcome;')(state,true,false,()=>modal,window,()=>{},()=>{});
  close();
  assert.deepEqual(state.unreadNews,[]);
  assert.deepEqual(state.lastWelcomeRead,{year:3,month:5});
  assert.equal(modal.innerHTML,'');
  assert.equal(saved,state);

  let writes = 0;
  const newGame = { unreadNews:[{id:'n2',text:'Nouvelle partie'}], year:1, month:0 };
  const noAutoSave = { SmurfEngine:{writeSaveToStorage:()=>{writes++;return {ok:true};}}};
  const closeNew = new Function('state','loadedFromSave','welcomeAfterEvents','$','window','popup','stopCharacterVoice',
    source + '; return closeWelcome;')(newGame,false,false,()=>({innerHTML:'welcome'}),noAutoSave,()=>{},()=>{});
  closeNew();
  assert.equal(writes,0);
  assert.deepEqual(newGame.unreadNews,[]);
});

test('game log records unread news and autonomous AI diplomacy actions', () => {
  const source = extractFunction('addlog', 'seasonIndex');
  const state = {log:[],unreadNews:[],newsSequence:0,year:2,month:4};
  const addlog = new Function('state','months',source+'; return addlog;')(state,
    ['Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre','Janvier','Février']);
  addlog('Un troc autonome est conclu.');
  assert.match(state.log[0],/Juillet A2/);
  assert.equal(state.unreadNews[0].text,'Un troc autonome est conclu.');
  assert.equal(state.newsSequence,1);
  for(let i=0;i<34;i++)addlog('Événement '+i);
  assert.equal(state.unreadNews.length,30);
  assert.equal(state.newsSequence,35);
  assert.match(html,/addlog\(\x60\$\{names\[x\.giveFaction\]\}/);
  assert.match(html,/addlog\(\x60\$\{names\[x\.donor\]\}/);
  assert.ok(html.includes('state.unreadNews=(state.log||[]).slice(0,4)'));
  assert.ok(html.includes('setTimeout(showWelcome,0)'));
});


test('unread welcome news survive the game save and reload cycle', () => {
  const snapshot = {
    faction:'blue',year:2,month:7,people:[],missions:[],ai:[],
    log:['Août A2 — Une délégation est revenue.'],
    unreadNews:[{id:'news-2-7-4',text:'Une délégation est revenue.',year:2,month:7}],
    newsSequence:4
  };
  const saved = E.serializeSaveState(snapshot);
  assert.equal(saved.ok,true,JSON.stringify(saved));
  const loaded = E.parseSaveState(saved.serialized);
  assert.equal(loaded.ok,true,JSON.stringify(loaded));
  assert.deepEqual(loaded.state.unreadNews,snapshot.unreadNews);
  assert.equal(loaded.state.newsSequence,4);
});

test('comic dialogue controls receive live narration feedback independently of tutorial controls', () => {
  const start = html.indexOf('function speakCurrentNarrator(trigger){');
  const end = html.indexOf('function stopCharacterVoice()', start + 1);
  assert.ok(start >= 0 && end > start, 'narration function can be isolated');
  const source = html.slice(start, end);
  assert.ok(source.includes('function speakCurrentNarrator(trigger)'), 'narration accepts the exact activated control');
  assert.ok(source.includes('const button=trigger||scope.querySelector(\'.narrator-play\')'), 'feedback stays on the control that started playback');
  assert.ok(source.includes("scope.querySelector('.comic-voice-status, #narration-status')"), 'each comic panel has its own live status region');
  assert.ok(html.includes('.comic-voice-status{display:block;min-height:1.3em'), 'comic narration feedback remains visible below its own button');
  assert.ok(html.includes('selectCharacterNarrator(&quot;Grand Schtroumpf&quot;') && html.includes('décision peut changer notre avenir.&quot;,this)'), 'comic character control passes its own button');
  assert.ok(source.includes("setStatus('Démarrage de la voix…')"), 'narration announces startup');
  assert.ok(source.includes("utterance.onstart=()=>setStatus('Lecture en cours…')"), 'narration reports playback start');
  assert.ok(source.includes("utterance.onend=()=>setStatus('Lecture terminée.')"), 'narration reports playback completion');
});

test('each of the three comic characters has an independent playable dialogue', () => {
  const start = html.indexOf('function showWelcome(');
  const end = html.indexOf('function closeWelcome(', start + 1);
  const source = html.slice(start, end);
  for (const [speaker, label] of [
    ['Grand Schtroumpf', 'Écouter Grand Schtroumpf'],
    ['Schtroumpfette', 'Écouter la Schtroumpfette'],
    ['Schtroumpf à lunettes', 'Écouter le Schtroumpf à lunettes']
  ]) {
    assert.ok(source.includes(speaker), 'comic panel contains ' + speaker);
    assert.ok(source.includes(label), 'comic panel exposes its own audio control: ' + speaker);
  }
  assert.ok(html.includes('function selectCharacterNarrator(speaker,message,trigger){stopCharacterVoice();window.currentNarrator={speaker:String(speaker),message:String(message)};speakCurrentNarrator(trigger);}'), 'switching characters uses the shared voice cleanup routine');
});

test('comic voice feedback stays with the character button that was tapped', () => {
  const start = html.indexOf('function speakCurrentNarrator(trigger){');
  const end = html.indexOf('function stopCharacterVoice()', start + 1);
  assert.ok(start >= 0 && end > start);
  const source = html.slice(start, end);
  const status = { textContent: '' };
  const scope = {
    querySelector(selector) {
      assert.equal(selector, '.comic-voice-status, #narration-status');
      return status;
    }
  };
  const button = {
    textContent: '🔊 Écouter la Schtroumpfette',
    closest(selector) { assert.match(selector, /welcome-panel-copy/); return scope; }
  };
  const spoken = [];
  const synthesis = {
    getVoices: () => [{lang:'fr-FR'}],
    cancel(){}, resume(){}, speak(utterance){spoken.push(utterance);}
  };
  class Utterance { constructor(message){this.message=message;} }
  const fakeWindow = {
    currentNarrator: {speaker:'Schtroumpfette',message:'Trois peuples vivent ici.'},
    speechSynthesis: synthesis
  };
  const speak = new Function('window','SpeechSynthesisUtterance','document','popup',
    source + ';return speakCurrentNarrator;')(
      fakeWindow, Utterance, {querySelector(){return null;}}, () => {}
    );
  speak(button);
  assert.equal(spoken.length,1);
  assert.equal(status.textContent,'Démarrage de la voix…');
  assert.equal(button.textContent,'🔊 Écouter la Schtroumpfette');
  spoken[0].onstart();
  assert.equal(status.textContent,'Lecture en cours…');
  assert.equal(button.textContent,'🔊 Lecture en cours…');
  spoken[0].onend();
  assert.equal(status.textContent,'Lecture terminée.');
  assert.equal(button.textContent,'🔊 Écouter la Schtroumpfette');
});


test('closing the welcome comic stops any active character narration', () => {
  const source = extractFunction('closeWelcome', 'popup');
  let stopped = 0;
  const state = { unreadNews: [], year: 1, month: 0 };
  const modal = { innerHTML: 'welcome' };
  const fakeWindow = { currentNarrator: { speaker: 'Schtroumpfette', message: 'Bonjour.' } };
  const close = new Function(
    'state', 'loadedFromSave', 'welcomeAfterEvents', '$', 'window', 'popup',
    'stopCharacterVoice', source + '; return closeWelcome;'
  )(
    state, false, false, () => modal, fakeWindow, () => {}, () => { stopped++; fakeWindow.currentNarrator = null; }
  );
  close();
  assert.equal(stopped, 1, 'closing the introduction cancels browser speech');
  assert.equal(fakeWindow.currentNarrator, null, 'the closed comic does not leave a stale narrator');
  assert.equal(modal.innerHTML, '');
});


test('stopping character voice cancels speech and clears the narrator context', () => {
  const source = extractFunction('stopCharacterVoice', 'tutorialOnce');
  let cancelled = 0;
  const status = { textContent:'Lecture en cours…' };
  const button = { textContent:'🔊 Lecture en cours…' };
  const window = {
    currentNarrator: { speaker: 'Grand Schtroumpf', message: 'Bienvenue.' },
    __activeNarrationControls: { status, button, defaultButtonLabel:'🔊 Écouter' },
    speechSynthesis: { cancel() { cancelled++; } }
  };
  const stop = new Function('window', source + '; return stopCharacterVoice;')(window);
  stop();
  assert.equal(cancelled, 1, 'browser speech is cancelled');
  assert.equal(window.currentNarrator, null, 'the previous dialogue cannot be replayed accidentally');
  assert.equal(window.__activeNarrationControls, null, 'active control references are cleared');
  assert.equal(status.textContent, '', 'the old live status is cleared');
  assert.equal(button.textContent, '🔊 Écouter', 'the original button label is restored');
});


test('choosing another comic character cancels the previous voice before speaking the new dialogue', () => {
  const start = html.indexOf('function selectCharacterNarrator(');
  const end = html.indexOf('function speakCurrentNarrator(', start + 1);
  assert.ok(start >= 0 && end > start, 'character narrator selector can be isolated');
  const source = html.slice(start, end);
  const events = [];
  const window = {
    currentNarrator: { speaker: 'Grand Schtroumpf', message: 'Ancien dialogue.' },
    speechSynthesis: { cancel() { events.push('cancel'); } }
  };
  let spokenWith = null;
  const select = new Function('window', 'speakCurrentNarrator', 'stopCharacterVoice', source + '; return selectCharacterNarrator;')(
    window,
    trigger => { events.push('speak'); spokenWith = { narrator: window.currentNarrator, trigger }; },
    () => { events.push('cancel'); window.currentNarrator = null; }
  );
  const button = { id: 'saule-button' };
  select('Saule', 'La forêt nous protège.', button);
  assert.deepEqual(events, ['cancel', 'speak'], 'old synthesis is cancelled before the new line starts');
  assert.deepEqual(window.currentNarrator, { speaker: 'Saule', message: 'La forêt nous protège.' });
  assert.equal(spokenWith.trigger, button, 'the newly selected character keeps its own control');
  assert.equal(spokenWith.narrator.speaker, 'Saule');
});

test('character selection remains safe when browser speech synthesis is unavailable', () => {
  const start = html.indexOf('function selectCharacterNarrator(');
  const end = html.indexOf('function speakCurrentNarrator(', start + 1);
  const source = html.slice(start, end);
  const window = { currentNarrator: null };
  let called = 0;
  const select = new Function('window', 'speakCurrentNarrator', 'stopCharacterVoice', source + '; return selectCharacterNarrator;')(
    window, () => { called++; }, () => { window.currentNarrator = null; }
  );
  select('Chef noir', 'Bienvenue.', null);
  assert.equal(called, 1);
  assert.deepEqual(window.currentNarrator, { speaker: 'Chef noir', message: 'Bienvenue.' });
});


test('continuing a contextual tutorial stops its voice before closing and running the next action', () => {
  const start = html.indexOf('function continueTutorial(){');
  const end = html.indexOf('function showGuide(', start + 1);
  assert.ok(start >= 0 && end > start, 'continueTutorial can be isolated');
  const source = html.slice(start, end);
  const events = [];
  const modal = { innerHTML: 'tutorial' };
  const action = () => events.push('next-action');
  const run = new Function(
    'pendingTutorialAction', '$', 'stopCharacterVoice',
    source + '; return continueTutorial;'
  )(action, () => modal, () => events.push('stop-voice'));
  run();
  assert.deepEqual(events, ['stop-voice', 'next-action']);
  assert.equal(modal.innerHTML, '');
});



test('switching narrator resets the previous panel and ignores its late completion', () => {
  const start = html.indexOf('function speakCurrentNarrator(trigger){');
  const end = html.indexOf('function stopCharacterVoice()', start);
  const source = html.slice(start, end);
  const spoken = [];
  let popupCount = 0;
  const synth = {
    getVoices: () => [{lang:'fr-FR'}],
    cancel(){}, resume(){}, speak(utterance){spoken.push(utterance);}
  };
  class Utterance { constructor(message){this.message=message;} }
  const window = { currentNarrator:{speaker:'Saule',message:'Ancienne réplique.'}, speechSynthesis:synth };
  const makePanel = status => ({ querySelector: () => status });
  const oldStatus = { textContent:'' }, newStatus = { textContent:'' };
  const oldButton = { textContent:'Écouter Saule', closest:() => makePanel(oldStatus) };
  const newButton = { textContent:'Écouter Tempête', closest:() => makePanel(newStatus) };
  const speak = new Function('window','SpeechSynthesisUtterance','document','popup',source+'; return speakCurrentNarrator;')(
    window, Utterance, {}, () => { popupCount++; }
  );
  speak(oldButton);
  spoken[0].onstart();
  assert.equal(oldButton.textContent,'🔊 Lecture en cours…');
  window.currentNarrator={speaker:'Tempête',message:'Nouvelle réplique.'};
  speak(newButton);
  assert.equal(oldStatus.textContent,'', 'the previous panel status is cleared');
  assert.equal(oldButton.textContent,'Écouter Saule', 'the previous button label is restored');
  spoken[0].onend();
  spoken[0].onerror({error:'canceled'});
  assert.equal(oldStatus.textContent,'', 'late completion from the old voice is ignored');
  assert.equal(popupCount,0, 'cancellation of the previous voice does not show a stale error popup');
  assert.equal(newStatus.textContent,'Démarrage de la voix…');
  spoken[1].onstart();
  assert.equal(newButton.textContent,'🔊 Lecture en cours…');
});
,'esc','stopCharacterVoice',
    source + '; return showWelcome;')(
    { faction:'girls', pendingEvent:null, eventQueue:[], unreadNews },
    true, false, () => {}, () => modal, value => String(value)
  );
  show();
  assert.equal((modal.innerHTML.match(/class="logrow"/g)||[]).length,4);
  assert.ok(modal.innerHTML.includes('Événement réel 0'));
  assert.ok(modal.innerHTML.includes('Événement réel 3'));
  assert.ok(!modal.innerHTML.includes('Événement réel 4'));
});

test('closing a resumed welcome marks news read and updates the existing save', () => {
  const source = extractFunction('closeWelcome', 'popup');
  const state = { unreadNews:[{id:'n1',text:'Un événement'}], year:3, month:5 };
  let saved = null, modal = { innerHTML:'welcome' };
  const window = { SmurfEngine: { writeSaveToStorage: (storage, snapshot) => {
    saved = snapshot;
    return {ok:true};
  }}};
  const close = new Function('state','loadedFromSave','welcomeAfterEvents','$','window','popup','stopCharacterVoice',
    source + '; return closeWelcome;')(state,true,false,()=>modal,window,()=>{},()=>{});
  close();
  assert.deepEqual(state.unreadNews,[]);
  assert.deepEqual(state.lastWelcomeRead,{year:3,month:5});
  assert.equal(modal.innerHTML,'');
  assert.equal(saved,state);

  let writes = 0;
  const newGame = { unreadNews:[{id:'n2',text:'Nouvelle partie'}], year:1, month:0 };
  const noAutoSave = { SmurfEngine:{writeSaveToStorage:()=>{writes++;return {ok:true};}}};
  const closeNew = new Function('state','loadedFromSave','welcomeAfterEvents','$','window','popup','stopCharacterVoice',
    source + '; return closeWelcome;')(newGame,false,false,()=>({innerHTML:'welcome'}),noAutoSave,()=>{},()=>{});
  closeNew();
  assert.equal(writes,0);
  assert.deepEqual(newGame.unreadNews,[]);
});

test('game log records unread news and autonomous AI diplomacy actions', () => {
  const source = extractFunction('addlog', 'seasonIndex');
  const state = {log:[],unreadNews:[],newsSequence:0,year:2,month:4};
  const addlog = new Function('state','months',source+'; return addlog;')(state,
    ['Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre','Janvier','Février']);
  addlog('Un troc autonome est conclu.');
  assert.match(state.log[0],/Juillet A2/);
  assert.equal(state.unreadNews[0].text,'Un troc autonome est conclu.');
  assert.equal(state.newsSequence,1);
  for(let i=0;i<34;i++)addlog('Événement '+i);
  assert.equal(state.unreadNews.length,30);
  assert.equal(state.newsSequence,35);
  assert.match(html,/addlog\(\x60\$\{names\[x\.giveFaction\]\}/);
  assert.match(html,/addlog\(\x60\$\{names\[x\.donor\]\}/);
  assert.ok(html.includes('state.unreadNews=(state.log||[]).slice(0,4)'));
  assert.ok(html.includes('setTimeout(showWelcome,0)'));
});


test('unread welcome news survive the game save and reload cycle', () => {
  const snapshot = {
    faction:'blue',year:2,month:7,people:[],missions:[],ai:[],
    log:['Août A2 — Une délégation est revenue.'],
    unreadNews:[{id:'news-2-7-4',text:'Une délégation est revenue.',year:2,month:7}],
    newsSequence:4
  };
  const saved = E.serializeSaveState(snapshot);
  assert.equal(saved.ok,true,JSON.stringify(saved));
  const loaded = E.parseSaveState(saved.serialized);
  assert.equal(loaded.ok,true,JSON.stringify(loaded));
  assert.deepEqual(loaded.state.unreadNews,snapshot.unreadNews);
  assert.equal(loaded.state.newsSequence,4);
});

test('comic dialogue controls receive live narration feedback independently of tutorial controls', () => {
  const start = html.indexOf('function speakCurrentNarrator(trigger){');
  const end = html.indexOf('function stopCharacterVoice()', start + 1);
  assert.ok(start >= 0 && end > start, 'narration function can be isolated');
  const source = html.slice(start, end);
  assert.ok(source.includes('function speakCurrentNarrator(trigger)'), 'narration accepts the exact activated control');
  assert.ok(source.includes('const button=trigger||scope.querySelector(\'.narrator-play\')'), 'feedback stays on the control that started playback');
  assert.ok(source.includes("scope.querySelector('.comic-voice-status, #narration-status')"), 'each comic panel has its own live status region');
  assert.ok(html.includes('.comic-voice-status{display:block;min-height:1.3em'), 'comic narration feedback remains visible below its own button');
  assert.ok(html.includes('selectCharacterNarrator(&quot;Grand Schtroumpf&quot;') && html.includes('décision peut changer notre avenir.&quot;,this)'), 'comic character control passes its own button');
  assert.ok(source.includes("setStatus('Démarrage de la voix…')"), 'narration announces startup');
  assert.ok(source.includes("utterance.onstart=()=>setStatus('Lecture en cours…')"), 'narration reports playback start');
  assert.ok(source.includes("utterance.onend=()=>setStatus('Lecture terminée.')"), 'narration reports playback completion');
});

test('each of the three comic characters has an independent playable dialogue', () => {
  const start = html.indexOf('function showWelcome(');
  const end = html.indexOf('function closeWelcome(', start + 1);
  const source = html.slice(start, end);
  for (const [speaker, label] of [
    ['Grand Schtroumpf', 'Écouter Grand Schtroumpf'],
    ['Schtroumpfette', 'Écouter la Schtroumpfette'],
    ['Schtroumpf à lunettes', 'Écouter le Schtroumpf à lunettes']
  ]) {
    assert.ok(source.includes(speaker), 'comic panel contains ' + speaker);
    assert.ok(source.includes(label), 'comic panel exposes its own audio control: ' + speaker);
  }
  assert.ok(html.includes('function selectCharacterNarrator(speaker,message,trigger){stopCharacterVoice();window.currentNarrator={speaker:String(speaker),message:String(message)};speakCurrentNarrator(trigger);}'), 'switching characters uses the shared voice cleanup routine');
});

test('comic voice feedback stays with the character button that was tapped', () => {
  const start = html.indexOf('function speakCurrentNarrator(trigger){');
  const end = html.indexOf('function stopCharacterVoice()', start + 1);
  assert.ok(start >= 0 && end > start);
  const source = html.slice(start, end);
  const status = { textContent: '' };
  const scope = {
    querySelector(selector) {
      assert.equal(selector, '.comic-voice-status, #narration-status');
      return status;
    }
  };
  const button = {
    textContent: '🔊 Écouter la Schtroumpfette',
    closest(selector) { assert.match(selector, /welcome-panel-copy/); return scope; }
  };
  const spoken = [];
  const synthesis = {
    getVoices: () => [{lang:'fr-FR'}],
    cancel(){}, resume(){}, speak(utterance){spoken.push(utterance);}
  };
  class Utterance { constructor(message){this.message=message;} }
  const fakeWindow = {
    currentNarrator: {speaker:'Schtroumpfette',message:'Trois peuples vivent ici.'},
    speechSynthesis: synthesis
  };
  const speak = new Function('window','SpeechSynthesisUtterance','document','popup',
    source + ';return speakCurrentNarrator;')(
      fakeWindow, Utterance, {querySelector(){return null;}}, () => {}
    );
  speak(button);
  assert.equal(spoken.length,1);
  assert.equal(status.textContent,'Démarrage de la voix…');
  assert.equal(button.textContent,'🔊 Écouter la Schtroumpfette');
  spoken[0].onstart();
  assert.equal(status.textContent,'Lecture en cours…');
  assert.equal(button.textContent,'🔊 Lecture en cours…');
  spoken[0].onend();
  assert.equal(status.textContent,'Lecture terminée.');
  assert.equal(button.textContent,'🔊 Écouter la Schtroumpfette');
});


test('closing the welcome comic stops any active character narration', () => {
  const source = extractFunction('closeWelcome', 'popup');
  let stopped = 0;
  const state = { unreadNews: [], year: 1, month: 0 };
  const modal = { innerHTML: 'welcome' };
  const fakeWindow = { currentNarrator: { speaker: 'Schtroumpfette', message: 'Bonjour.' } };
  const close = new Function(
    'state', 'loadedFromSave', 'welcomeAfterEvents', '$', 'window', 'popup',
    'stopCharacterVoice', source + '; return closeWelcome;'
  )(
    state, false, false, () => modal, fakeWindow, () => {}, () => { stopped++; fakeWindow.currentNarrator = null; }
  );
  close();
  assert.equal(stopped, 1, 'closing the introduction cancels browser speech');
  assert.equal(fakeWindow.currentNarrator, null, 'the closed comic does not leave a stale narrator');
  assert.equal(modal.innerHTML, '');
});


test('stopping character voice cancels speech and clears the narrator context', () => {
  const source = extractFunction('stopCharacterVoice', 'tutorialOnce');
  let cancelled = 0;
  const status = { textContent:'Lecture en cours…' };
  const button = { textContent:'🔊 Lecture en cours…' };
  const window = {
    currentNarrator: { speaker: 'Grand Schtroumpf', message: 'Bienvenue.' },
    __activeNarrationControls: { status, button, defaultButtonLabel:'🔊 Écouter' },
    speechSynthesis: { cancel() { cancelled++; } }
  };
  const stop = new Function('window', source + '; return stopCharacterVoice;')(window);
  stop();
  assert.equal(cancelled, 1, 'browser speech is cancelled');
  assert.equal(window.currentNarrator, null, 'the previous dialogue cannot be replayed accidentally');
  assert.equal(window.__activeNarrationControls, null, 'active control references are cleared');
  assert.equal(status.textContent, '', 'the old live status is cleared');
  assert.equal(button.textContent, '🔊 Écouter', 'the original button label is restored');
});


test('choosing another comic character cancels the previous voice before speaking the new dialogue', () => {
  const start = html.indexOf('function selectCharacterNarrator(');
  const end = html.indexOf('function speakCurrentNarrator(', start + 1);
  assert.ok(start >= 0 && end > start, 'character narrator selector can be isolated');
  const source = html.slice(start, end);
  const events = [];
  const window = {
    currentNarrator: { speaker: 'Grand Schtroumpf', message: 'Ancien dialogue.' },
    speechSynthesis: { cancel() { events.push('cancel'); } }
  };
  let spokenWith = null;
  const select = new Function('window', 'speakCurrentNarrator', 'stopCharacterVoice', source + '; return selectCharacterNarrator;')(
    window,
    trigger => { events.push('speak'); spokenWith = { narrator: window.currentNarrator, trigger }; },
    () => { events.push('cancel'); window.currentNarrator = null; }
  );
  const button = { id: 'saule-button' };
  select('Saule', 'La forêt nous protège.', button);
  assert.deepEqual(events, ['cancel', 'speak'], 'old synthesis is cancelled before the new line starts');
  assert.deepEqual(window.currentNarrator, { speaker: 'Saule', message: 'La forêt nous protège.' });
  assert.equal(spokenWith.trigger, button, 'the newly selected character keeps its own control');
  assert.equal(spokenWith.narrator.speaker, 'Saule');
});

test('character selection remains safe when browser speech synthesis is unavailable', () => {
  const start = html.indexOf('function selectCharacterNarrator(');
  const end = html.indexOf('function speakCurrentNarrator(', start + 1);
  const source = html.slice(start, end);
  const window = { currentNarrator: null };
  let called = 0;
  const select = new Function('window', 'speakCurrentNarrator', 'stopCharacterVoice', source + '; return selectCharacterNarrator;')(
    window, () => { called++; }, () => { window.currentNarrator = null; }
  );
  select('Chef noir', 'Bienvenue.', null);
  assert.equal(called, 1);
  assert.deepEqual(window.currentNarrator, { speaker: 'Chef noir', message: 'Bienvenue.' });
});


test('continuing a contextual tutorial stops its voice before closing and running the next action', () => {
  const start = html.indexOf('function continueTutorial(){');
  const end = html.indexOf('function showGuide(', start + 1);
  assert.ok(start >= 0 && end > start, 'continueTutorial can be isolated');
  const source = html.slice(start, end);
  const events = [];
  const modal = { innerHTML: 'tutorial' };
  const action = () => events.push('next-action');
  const run = new Function(
    'pendingTutorialAction', '$', 'stopCharacterVoice',
    source + '; return continueTutorial;'
  )(action, () => modal, () => events.push('stop-voice'));
  run();
  assert.deepEqual(events, ['stop-voice', 'next-action']);
  assert.equal(modal.innerHTML, '');
});



test('switching narrator resets the previous panel and ignores its late completion', () => {
  const start = html.indexOf('function speakCurrentNarrator(trigger){');
  const end = html.indexOf('function stopCharacterVoice()', start);
  const source = html.slice(start, end);
  const spoken = [];
  let popupCount = 0;
  const synth = {
    getVoices: () => [{lang:'fr-FR'}],
    cancel(){}, resume(){}, speak(utterance){spoken.push(utterance);}
  };
  class Utterance { constructor(message){this.message=message;} }
  const window = { currentNarrator:{speaker:'Saule',message:'Ancienne réplique.'}, speechSynthesis:synth };
  const makePanel = status => ({ querySelector: () => status });
  const oldStatus = { textContent:'' }, newStatus = { textContent:'' };
  const oldButton = { textContent:'Écouter Saule', closest:() => makePanel(oldStatus) };
  const newButton = { textContent:'Écouter Tempête', closest:() => makePanel(newStatus) };
  const speak = new Function('window','SpeechSynthesisUtterance','document','popup',source+'; return speakCurrentNarrator;')(
    window, Utterance, {}, () => { popupCount++; }
  );
  speak(oldButton);
  spoken[0].onstart();
  assert.equal(oldButton.textContent,'🔊 Lecture en cours…');
  window.currentNarrator={speaker:'Tempête',message:'Nouvelle réplique.'};
  speak(newButton);
  assert.equal(oldStatus.textContent,'', 'the previous panel status is cleared');
  assert.equal(oldButton.textContent,'Écouter Saule', 'the previous button label is restored');
  spoken[0].onend();
  spoken[0].onerror({error:'canceled'});
  assert.equal(oldStatus.textContent,'', 'late completion from the old voice is ignored');
  assert.equal(popupCount,0, 'cancellation of the previous voice does not show a stale error popup');
  assert.equal(newStatus.textContent,'Démarrage de la voix…');
  spoken[1].onstart();
  assert.equal(newButton.textContent,'🔊 Lecture en cours…');
});


test('opening the welcome screen stops any narration left by the previous screen', () => {
  const source = extractFunction('showWelcome', 'closeWelcome');
  const events = [];
  const modal = { innerHTML: '' };
  const fakeWindow = { currentNarrator: { speaker:'Saule', message:'Ancienne réplique.' } };
  const show = new Function('window','state','loadedFromSave','welcomeAfterEvents','setTimeout','$','esc','stopCharacterVoice',
    source + '; return showWelcome;')(
      fakeWindow,
      { faction:'blue', pendingEvent:null, eventQueue:[], unreadNews:[] },
      false, false, () => {}, () => modal, String,
      () => { events.push('stop'); fakeWindow.currentNarrator = null; }
    );
  show();
  assert.deepEqual(events, ['stop']);
  assert.equal(fakeWindow.currentNarrator.speaker, 'Schtroumpfette');
  assert.match(modal.innerHTML, /Bienvenue au village/);
});


test('the three real comic controls can speak and closing the introduction cancels playback cleanly', () => {
  const welcome = extractFunction('showWelcome', 'closeWelcome');
  const selectSource = extractFunction('selectCharacterNarrator', 'speakCurrentNarrator');
  const speakSource = extractFunction('speakCurrentNarrator', 'stopCharacterVoice');
  const stopSource = extractFunction('stopCharacterVoice', 'tutorialOnce');
  const closeSource = extractFunction('closeWelcome', 'popup');
  assert.equal((welcome.match(/onclick="selectCharacterNarrator\(/g) || []).length, 3,
    'each of the three comic panels exposes its own real audio control');
  assert.equal((welcome.match(/class="comic-voice-status"/g) || []).length, 3,
    'each audio control has its own live status region');

  for (const [speaker, label] of [
    ['Grand Schtroumpf', '🔊 Écouter Grand Schtroumpf'],
    ['Schtroumpfette', '🔊 Écouter la Schtroumpfette'],
    ['Schtroumpf à lunettes', '🔊 Écouter le Schtroumpf à lunettes']
  ]) {
    assert.ok(welcome.includes('selectCharacterNarrator(&quot;' + speaker + '&quot;'),
      'the rendered comic wires the ' + speaker + ' button to its own dialogue');
    const spoken = [];
    let cancelled = 0;
    const synthesis = {
      getVoices: () => [{lang:'fr-FR'}],
      cancel() { cancelled++; },
      resume() {},
      speak(utterance) { spoken.push(utterance); }
    };
    class Utterance { constructor(message) { this.message = message; } }
    const status = { textContent: '' };
    const panel = { querySelector: () => status };
    const button = {
      textContent: label,
      closest(selector) {
        assert.match(selector, /welcome-panel-copy/);
        return panel;
      }
    };
    const fakeWindow = {
      currentNarrator: {speaker:'Ancien personnage',message:'Ancienne réplique.'},
      speechSynthesis: synthesis
    };
    const modal = { innerHTML: 'welcome' };
    const state = { unreadNews: [], year: 1, month: 0 };
    const program = [selectSource, speakSource, stopSource, closeSource].join('\n');
    const api = new Function(
      'window','SpeechSynthesisUtterance','document','$','state',
      'loadedFromSave','welcomeAfterEvents','popup',
      program + '; return {selectCharacterNarrator,closeWelcome};'
    )(
      fakeWindow, Utterance, { querySelector: () => null }, () => modal,
      state, false, false, () => {}
    );

    api.selectCharacterNarrator(speaker, 'Dialogue de ' + speaker + '.', button);
    assert.equal(spoken.length, 1, speaker + ' starts exactly one utterance');
    assert.equal(spoken[0].message, 'Dialogue de ' + speaker + '.');
    assert.equal(status.textContent, 'Démarrage de la voix…');
    spoken[0].onstart();
    assert.equal(status.textContent, 'Lecture en cours…');
    assert.equal(button.textContent, '🔊 Lecture en cours…');

    api.closeWelcome();
    assert.equal(cancelled, 3, 'previous voice, new utterance queue and closing screen are cancelled');
    assert.equal(fakeWindow.currentNarrator, null, 'closing clears the active character');
    assert.equal(fakeWindow.__activeNarrationControls, null, 'closing releases the active UI controls');
    assert.equal(status.textContent, '', 'closing clears the panel live region');
    assert.equal(button.textContent, label, 'closing restores the exact character button label');
    assert.equal(modal.innerHTML, '', 'the introduction is removed');
    assert.deepEqual(state.unreadNews, []);
    spoken[0].onend();
    assert.equal(status.textContent, '', 'late browser completion cannot update a closed panel');
    assert.equal(button.textContent, label, 'late completion cannot resurrect a closed control');
  }
});
