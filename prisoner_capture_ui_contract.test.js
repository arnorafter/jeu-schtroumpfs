const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

test('diplomacy UI exposes capture and both prisoner return directions with valid script syntax', () => {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  const scripts = [...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)]
    .map(match => match[1])
    .filter(source => source.trim());

  assert.ok(scripts.length > 0, 'index.html contains an inline game script');
  scripts.forEach((source, index) => {
    assert.doesNotThrow(() => new vm.Script(source, { filename: 'index.html:inline-script-' + index }));
  });
  assert.match(html, /function renderPrisonerControls/);
  assert.match(html, /onclick="captureRival\\(\\$\\{i\\}\\)"/);
  assert.match(html, /function releasePrisoner/);
  assert.match(html, /function releaseCapturedResident/);
  assert.match(html, /resolvePrisonerRelease/);
});
