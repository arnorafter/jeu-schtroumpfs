const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');

test('resident trait editor supports multiple independent personality traits',()=>{
  assert.match(html,/class="trait-editor"/);
  assert.match(html,/type="checkbox"/);
  assert.match(html,/assignTrait\(\$\{i\},'\$\{t\}',this\.checked\)/);
});

test('changing one personality trait preserves all other selected traits',()=>{
  const start=html.indexOf('function assignTrait(i,trait,checked)');
  assert.notEqual(start,-1,'multi-trait update function exists');
  const end=html.indexOf('\n',start);
  const fn=html.slice(start,end);
  assert.match(fn,/const traits=Array\.isArray\(p\.traits\)/);
  assert.match(fn,/if\(checked&&!exists\)traits\.push\(trait\)/);
  assert.match(fn,/if\(!checked&&exists\)traits\.splice\(traits\.indexOf\(trait\),1\)/);
  assert.doesNotMatch(fn,/p\.traits=trait\?\[trait\]:\[\]/);
});

test('resident cards explain the existing prototype work affinities of selected traits',()=>{
  assert.match(html,/function traitEffectSummary\(traits\)/);
  assert.match(html,/engine\?\.TRAIT_EFFECTS/);
  assert.match(html,/engine\?\.TRAIT_ALIASES/);
  assert.match(html,/Influences métiers \(prototype\)/);
  assert.match(html,/traitEffectSummary\(x\.traits\)/);
  assert.match(html,/gardener:'Jardin'.*research:'Recherche'/s);
});
