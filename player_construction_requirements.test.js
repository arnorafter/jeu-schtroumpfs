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
const source = sourceOf('advanceConstruction', 'expedition');

test('player house construction delegates its two-builder rule to the engine', () => {
  assert.match(source, /if\(c\.id==='house'\)/);
  assert.match(source, /advanceHouseConstruction\(state,builders\)/);
  assert.match(source, /two builders|deux bâtisseurs actifs sont nécessaires/i);
  assert.ok(source.indexOf("if(c.id==='house')") < source.indexOf("if(builders<1)"),
    'the special two-builder house rule is evaluated before the generic one-builder rule');
});

test('ordinary player construction pauses without an active builder', () => {
  const guard = source.indexOf('if(builders<1)return');
  const progress = source.indexOf('c.remaining=Math.max(0,c.remaining-1)');
  assert.ok(guard >= 0 && progress > guard,
    'construction progress cannot decrement before the builder requirement is met');
  assert.match(source, /un bâtisseur actif est nécessaire/);
});

test('ordinary player construction completes exactly once and clears its active project', () => {
  const completion = source.indexOf('if(c.remaining===0)');
  const increment = source.indexOf('(Number(state.buildings[c.id])||0)+1', completion);
  const clear = source.indexOf('state.construction=null', increment);
  assert.ok(completion >= 0 && increment > completion && clear > increment,
    'the building is registered before the active construction is cleared');
});
