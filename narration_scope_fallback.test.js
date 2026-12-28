const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync(require.resolve('./index.html'), 'utf8');
const start = html.indexOf('function speakCurrentNarrator(trigger){');
const end = html.indexOf('function stopCharacterVoice()', start);
assert.ok(start >= 0 && end > start, 'narration function is present');
const source = html.slice(start, end);

test('narration falls back to the document when the trigger has no matching panel', () => {
  const status = { textContent: '' };
  const button = { textContent: 'Écouter le personnage' };
  const document = { querySelector(selector) {
    return selector === '.comic-voice-status, #narration-status' ? status : button;
  }};
  const utterances = [];
  const synthesis = {
    cancel(){}, resume(){}, getVoices(){ return []; },
    speak(utterance){ utterances.push(utterance); }
  };
  class Utterance { constructor(message) { this.message = message; } }
  const window = {
    currentNarrator: { speaker: 'Grand Schtroumpf', message: 'Bienvenue.' },
    speechSynthesis: synthesis
  };
  const speak = new Function('window','document','SpeechSynthesisUtterance','popup',
    source + '; return speakCurrentNarrator;')(
      window, document, Utterance, () => {}
    );

  assert.doesNotThrow(() => speak({ closest(){ return null; } }));
  assert.equal(utterances.length, 1);
  assert.equal(utterances[0].message, 'Bienvenue.');
  assert.equal(status.textContent, 'Démarrage de la voix…');
  utterances[0].onstart();
  assert.equal(status.textContent, 'Lecture en cours…');
  assert.equal(button.textContent, '🔊 Lecture en cours…');
  utterances[0].onend();
  assert.equal(status.textContent, 'Lecture terminée.');
  assert.equal(button.textContent, 'Écouter le personnage');
});

test('narration remains compatible with a trigger that has no closest method', () => {
  const status = { textContent: '' };
  const button = { textContent: 'Écouter' };
  const document = { querySelector(selector) {
    return selector === '.comic-voice-status, #narration-status' ? status : button;
  }};
  const synthesis = { cancel(){}, resume(){}, getVoices(){return [];}, speak(){} };
  class Utterance { constructor(message) { this.message = message; } }
  const window = { currentNarrator:{speaker:'Saule',message:'Bonjour.'}, speechSynthesis:synthesis };
  const speak = new Function('window','document','SpeechSynthesisUtterance','popup',
    source + '; return speakCurrentNarrator;')(window,document,Utterance,()=>{});
  assert.doesNotThrow(() => speak({}));
  assert.equal(status.textContent, 'Démarrage de la voix…');
});
