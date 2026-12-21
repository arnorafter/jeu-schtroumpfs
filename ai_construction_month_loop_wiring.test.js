const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

test('AI monthly economy is wired to specialized construction in the playable month loop', () => {
  const helperStart = html.indexOf('function advanceAIConstruction(actor,monthResult){');
  const helperEnd = html.indexOf('\nfunction nextMonth(){', helperStart);
  assert.ok(helperStart >= 0 && helperEnd > helperStart, 'AI construction helper must exist before nextMonth');
  const helper = html.slice(helperStart, helperEnd);

  assert.match(helper, /window\.SmurfEngine\.startAIConstruction\(actor\)/,
    'an idle AI village must be able to start a building');
  assert.match(helper, /window\.SmurfEngine\.advanceAIConstruction\(actor,builders\)/,
    'an active AI construction must advance through the engine');
  assert.match(helper, /monthResult\?\.activeJobCounts\?\.builder/,
    'construction must use the actual active builder count from monthly economy');

  const loopStart = html.indexOf('state.ai.forEach(a=>{const aiMonthResult=monthlyEconomy(a,a.faction,currentMonth,true);');
  assert.ok(loopStart >= 0, 'AI month loop must calculate the faction monthly economy');
  const loopEnd = html.indexOf('});const aiDiplomacy=', loopStart);
  assert.ok(loopEnd > loopStart, 'AI month loop boundary must be identifiable');
  const loop = html.slice(loopStart, loopEnd);

  const economyAt = loop.indexOf('monthlyEconomy(a,a.faction,currentMonth,true)');
  const constructionAt = loop.indexOf('advanceAIConstruction(a,aiMonthResult)');
  const missionsAt = loop.indexOf('window.SmurfEngine.advanceAIMissions');
  assert.ok(economyAt >= 0 && constructionAt > economyAt,
    'AI construction must run after monthly allocation and production');
  assert.ok(missionsAt > constructionAt,
    'construction must be advanced before expedition processing in the same AI month');
});

test('AI construction helper preserves the one-month result and logs pause/completion states', () => {
  const start = html.indexOf('function advanceAIConstruction(actor,monthResult){');
  const end = html.indexOf('\nfunction nextMonth(){', start);
  const helper = html.slice(start, end);
  assert.match(helper, /builders_required/,
    'the interface must report a construction paused for insufficient builders');
  assert.match(helper, /result\.completed/,
    'the interface must report completed AI buildings');
});
