const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const html = fs.readFileSync(require.resolve('./index.html'), 'utf8');

function sourceOf(name, nextName) {
  const start = html.indexOf('function ' + name + '(');
  const end = html.indexOf('function ' + nextName + '(', start + 1);
  assert.ok(start >= 0 && end > start, name + ' is present and bounded');
  return html.slice(start, end);
}

test('player month cycle resolves production before construction and advances only after village work', () => {
  const source = sourceOf('nextMonth', 'showEvent');
  const production = source.indexOf('monthlyEconomy(state,state.faction,currentMonth,false)');
  const construction = source.indexOf('advanceConstruction(result)');
  const missions = source.indexOf('advanceMissions()');
  const calendar = source.indexOf('state.month++');
  const render = source.lastIndexOf('render()');
  assert.ok(production >= 0, 'player monthly production is resolved');
  assert.ok(construction > production, 'construction uses the same month production result');
  assert.ok(missions > construction, 'missions advance after the player construction step');
  assert.ok(calendar > missions, 'calendar does not advance before monthly work');
  assert.ok(render > calendar, 'the updated month is rendered after resolution');
});

test('player month cycle blocks duplicate resolution while an event decision is pending', () => {
  const source = sourceOf('nextMonth', 'showEvent');
  const pendingGuard = source.indexOf("if(state.pendingEvent||(state.eventQueue||[]).length)");
  const production = source.indexOf('monthlyEconomy(state,state.faction,currentMonth,false)');
  assert.ok(pendingGuard >= 0 && pendingGuard < production,
    'pending decisions stop the month before resources or construction can be resolved');
  assert.ok(source.includes("return popup('Décision en attente'"),
    'the player receives an explanation instead of silently losing a month');
});

test('player month cycle rolls over all twelve months and stops at the 50-year limit', () => {
  const source = sourceOf('nextMonth', 'showEvent');
  const rollover = source.indexOf('if(state.month>=12)');
  const yearIncrement = source.indexOf('state.year++', rollover);
  const gameOver = source.indexOf('if(state.year>50)');
  assert.ok(rollover >= 0 && yearIncrement > rollover,
    'February-to-March rollover increments the year after month 12');
  assert.ok(gameOver > yearIncrement, 'the 50-year limit is checked after rollover');
  assert.ok(source.includes('state.year=50;state.month=11'),
    'the final state is normalized to the last month of year 50');
});
