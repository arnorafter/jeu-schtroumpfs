const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const start = html.indexOf('function speakCurrentNarrator(trigger){');
const end = html.indexOf('function stopCharacterVoice()', start + 1);
assert.ok(start >= 0 && end > start, 'speakCurrentNarrator can be isolated');
const source = html.slice(start, end);

class FakeUtterance {
  constructor(message) { this.text = message; }
}

function runNarration(trigger, withStatus = true) {
  const status = withStatus ? { textContent: '' } : null;
  let spoken = null;
  let documentQueries = 0;
  const document = {
    querySelector(selector) {
      documentQueries++;
      assert.match(selector, /comic-voice-status/);
      return status;
    }
  };
  const button = { textContent: '🔊 Écouter le personnage' };
  const synthesis = {
    getVoices: () => [{ lang: 'fr-FR' }],
    cancel() {},
    resume() {},
    speak(utterance) { spoken = utterance; }
  };
  const window = {
    currentNarrator: { message: 'Bienvenue dans la forêt.', speaker: 'Grand Schtroumpf' },
    speechSynthesis: synthesis
  };
  const speak = new Function(
    'window', 'document', 'SpeechSynthesisUtterance', 'popup',
    source + '; return speakCurrentNarrator;'
  )(window, document, FakeUtterance, () => {});
  speak(trigger);
  return { status, button, spoken, documentQueries };
}

test('narration falls back to document when closest() finds no panel', () => {
  const button = { textContent: 'Écouter', closest: () => null };
  const result = runNarration(button);
  assert.equal(result.documentQueries, 1);
  assert.equal(result.spoken.text, 'Bienvenue dans la forêt.');
  assert.equal(result.status.textContent, 'Démarrage de la voix…');
  assert.equal(button.textContent, 'Écouter');
  result.spoken.onstart();
  assert.equal(result.status.textContent, 'Lecture en cours…');
  assert.equal(button.textContent, '🔊 Lecture en cours…');
  result.spoken.onend();
  assert.equal(result.status.textContent, 'Lecture terminée.');
  assert.equal(button.textContent, 'Écouter');
});

test('narration falls back to document when trigger has no closest method', () => {
  const button = { textContent: 'Lire le dialogue' };
  const result = runNarration(button);
  assert.equal(result.documentQueries, 1);
  assert.equal(result.spoken.text, 'Bienvenue dans la forêt.');
  assert.equal(result.status.textContent, 'Démarrage de la voix…');
  assert.equal(button.textContent, 'Lire le dialogue');
});

test('narration remains playable when the document has no live status region', () => {
  const button = { textContent: 'Lire le dialogue' };
  const result = runNarration(button, false);
  assert.equal(result.spoken.text, 'Bienvenue dans la forêt.');
  assert.equal(result.documentQueries, 1);
  assert.equal(button.textContent, 'Lire le dialogue');
  result.spoken.onstart();
  assert.equal(button.textContent, '🔊 Lecture en cours…');
  result.spoken.onend();
  assert.equal(button.textContent, 'Lire le dialogue');
});
