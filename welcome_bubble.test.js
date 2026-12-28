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
    const show = new Function('state','loadedFromSave','welcomeAfterEvents','setTimeout','$','esc',
      source + '; return showWelcome;')(
      { faction, pendingEvent: null, eventQueue: [], unreadNews: [] },
      false, false, () => {}, selector => modal, value => String(value)
    );
    show();
    assert.ok(modal.innerHTML.includes(speaker), faction + ' has its own welcome speaker');
    assert.ok(modal.innerHTML.includes('Bienvenue dans la forêt'));
  }
  const resumed = { innerHTML: '' };
  const showResume = new Function('state','loadedFromSave','welcomeAfterEvents','setTimeout','$','esc',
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
  assert.match(html, /function selectCharacterNarrator\(speaker,message,trigger\)\{window\.currentNarrator=\{speaker:String\(speaker\),message:String\(message\)\};speakCurrentNarrator\(trigger\);\}/);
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
  const window = {
    currentNarrator: { speaker: 'Grand Schtroumpf', message: 'Bienvenue.' },
    speechSynthesis: { cancel() { cancelled++; } }
  };
  const stop = new Function('window', source + '; return stopCharacterVoice;')(window);
  stop();
  assert.equal(cancelled, 1, 'browser speech is cancelled');
  assert.equal(window.currentNarrator, null, 'the previous dialogue cannot be replayed accidentally');
});
,'window','popup','stopCharacterVoice',
    source + '; return closeWelcome;')(state,true,false,()=>modal,window,()=>{},()=>{});
  close();
  assert.deepEqual(state.unreadNews,[]);
  assert.deepEqual(state.lastWelcomeRead,{year:3,month:5});
  assert.equal(modal.innerHTML,'');
  assert.equal(saved,state);

  let writes = 0;
  const newGame = { unreadNews:[{id:'n2',text:'Nouvelle partie'}], year:1, month:0 };
  const noAutoSave = { SmurfEngine:{writeSaveToStorage:()=>{writes++;return {ok:true};}}};
  const closeNew = new Function('state','loadedFromSave','welcomeAfterEvents','$','window','popup',
    source + '; return closeWelcome;')(newGame,false,false,()=>({innerHTML:'welcome'}),noAutoSave,()=>{});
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
  assert.match(html, /function selectCharacterNarrator\(speaker,message,trigger\)\{window\.currentNarrator=\{speaker:String\(speaker\),message:String\(message\)\};speakCurrentNarrator\(trigger\);\}/);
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
  const window = {
    currentNarrator: { speaker: 'Grand Schtroumpf', message: 'Bienvenue.' },
    speechSynthesis: { cancel() { cancelled++; } }
  };
  const stop = new Function('window', source + '; return stopCharacterVoice;')(window);
  stop();
  assert.equal(cancelled, 1, 'browser speech is cancelled');
  assert.equal(window.currentNarrator, null, 'the previous dialogue cannot be replayed accidentally');
});
,'window','popup','stopCharacterVoice',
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
  assert.match(html, /function selectCharacterNarrator\(speaker,message,trigger\)\{window\.currentNarrator=\{speaker:String\(speaker\),message:String\(message\)\};speakCurrentNarrator\(trigger\);\}/);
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
  const window = {
    currentNarrator: { speaker: 'Grand Schtroumpf', message: 'Bienvenue.' },
    speechSynthesis: { cancel() { cancelled++; } }
  };
  const stop = new Function('window', source + '; return stopCharacterVoice;')(window);
  stop();
  assert.equal(cancelled, 1, 'browser speech is cancelled');
  assert.equal(window.currentNarrator, null, 'the previous dialogue cannot be replayed accidentally');
});
,'window','popup','stopCharacterVoice',
    source + '; return closeWelcome;')(state,true,false,()=>modal,window,()=>{},()=>{});
  close();
  assert.deepEqual(state.unreadNews,[]);
  assert.deepEqual(state.lastWelcomeRead,{year:3,month:5});
  assert.equal(modal.innerHTML,'');
  assert.equal(saved,state);

  let writes = 0;
  const newGame = { unreadNews:[{id:'n2',text:'Nouvelle partie'}], year:1, month:0 };
  const noAutoSave = { SmurfEngine:{writeSaveToStorage:()=>{writes++;return {ok:true};}}};
  const closeNew = new Function('state','loadedFromSave','welcomeAfterEvents','$','window','popup',
    source + '; return closeWelcome;')(newGame,false,false,()=>({innerHTML:'welcome'}),noAutoSave,()=>{});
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
  assert.match(html, /function selectCharacterNarrator\(speaker,message,trigger\)\{window\.currentNarrator=\{speaker:String\(speaker\),message:String\(message\)\};speakCurrentNarrator\(trigger\);\}/);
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
  const window = {
    currentNarrator: { speaker: 'Grand Schtroumpf', message: 'Bienvenue.' },
    speechSynthesis: { cancel() { cancelled++; } }
  };
  const stop = new Function('window', source + '; return stopCharacterVoice;')(window);
  stop();
  assert.equal(cancelled, 1, 'browser speech is cancelled');
  assert.equal(window.currentNarrator, null, 'the previous dialogue cannot be replayed accidentally');
});
