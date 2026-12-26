const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const html = fs.readFileSync(require.resolve('./index.html'), 'utf8');
function functionSource(signature, nextSignature) {
  const start = html.indexOf(signature);
  assert.ok(start >= 0, `production function found: ${signature}`);
  const end = html.indexOf(nextSignature.replace(/^\\n/, ''), start + signature.length);
  assert.ok(end > start, `production function boundary found after ${signature}`);
  return html.slice(start, end);
}
test('production build handler rejects a second chantier and checks all materials before debiting', () => {
  const fn = functionSource('function build(id){', '\\nfunction advanceConstruction');
  const occupied = fn.indexOf('if(state.construction)');
  const costCheck = fn.indexOf("Object.keys(costs).some(k=>state[k]<costs[k])");
  const debit = fn.indexOf('Object.entries(costs).forEach');
  const create = fn.indexOf('state.construction={id,name:names[id]');
  assert.ok(occupied >= 0 && costCheck > occupied && debit > costCheck && create > debit);
  assert.ok(fn.includes("if(id!=='house'&&id!=='garden'&&state.buildings[id])"));
  assert.ok(html.includes("id==='garden'&&state.buildings.garden?'Améliorer':'Lancer'"));
});
test('production house chantier uses the engine two-active-builders rule', () => {
  const fn = functionSource('function advanceConstruction(monthResult){', '\\nfunction expedition');
  assert.ok(fn.includes("if(c.id==='house')"));
  assert.ok(fn.includes('SmurfEngine.advanceHouseConstruction(state,builders)'));
  assert.ok(fn.includes('deux bâtisseurs actifs sont nécessaires'));
  assert.ok(fn.indexOf('if(!result.advanced)') < fn.indexOf('if(result.completed)'));
});
test('production specialized chantier pauses without an active builder and never advances on the pause', () => {
  const fn = functionSource('function advanceConstruction(monthResult){', '\\nfunction expedition');
  const pause = fn.indexOf('if(builders<1)');
  const decrement = fn.indexOf('c.remaining=Math.max(0,c.remaining-1)');
  assert.ok(pause >= 0 && decrement > pause);
  assert.ok(fn.slice(pause, decrement).includes('return;'));
});
test('production save loader preserves the remaining chantier progress rather than resetting it', () => {
  const start = html.indexOf("$('#loadgame').onclick=()=>{");
  const end = html.indexOf(";$('#save').onclick=save", start);
  assert.ok(start >= 0 && end > start);
  const loader = html.slice(start, end);
  assert.ok(loader.includes('state.construction=state.construction||null'));
  assert.ok(!loader.includes('state.construction.remaining='));
  assert.ok(!loader.includes('state.construction.total='));
});


test('production garden construction can upgrade an existing potager and increments its level on completion', () => {
  const buildFn = functionSource('function build(id){', '\\nfunction advanceConstruction');
  const advanceFn = functionSource('function advanceConstruction(monthResult){', '\\nfunction expedition');
  assert.ok(buildFn.includes("id!=='house'&&id!=='garden'&&state.buildings[id]"));
  assert.ok(advanceFn.includes('state.buildings[c.id]=(Number(state.buildings[c.id])||0)+1'));
  assert.ok(advanceFn.includes("c.id==='garden'?` Niveau ${state.buildings[c.id]}.`:''"));
});
