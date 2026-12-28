const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('./engine.js');

test('expedition return treats positive finite stock normally and caps a haul at five', () => {
  const node = { stock: 8, res: 'wood' };
  const result = E.resolveExpeditionReturn({ resource: 'wood' }, node);
  assert.deepEqual(result, { gain: 5, resource: 'wood', discovered: true });
  assert.equal(node.stock, 3);
});

test('expedition return preserves fractional finite stock', () => {
  const node = { stock: 2.5, res: 'wood' };
  const result = E.resolveExpeditionReturn({}, node);
  assert.equal(result.gain, 2.5);
  assert.equal(node.stock, 0);
});

test('expedition return normalizes positive infinity instead of minting resources', () => {
  const node = { stock: Infinity, res: 'wood' };
  const result = E.resolveExpeditionReturn({}, node);
  assert.equal(result.gain, 0);
  assert.equal(node.stock, 0);
  assert.equal(result.resource, 'wood');
});

test('expedition return normalizes negative, NaN and negative infinity stock to zero', () => {
  for (const stock of [-4, NaN, -Infinity]) {
    const node = { stock, res: 'stone' };
    const result = E.resolveExpeditionReturn({}, node);
    assert.equal(result.gain, 0);
    assert.equal(node.stock, 0);
    assert.equal(result.resource, 'stone');
  }
});

test('a retreat does not consume or normalize the remote stock', () => {
  const node = { stock: 7, res: 'wood', discovered: false };
  const result = E.resolveExpeditionReturn({ retreating: true }, node);
  assert.equal(result.gain, 0);
  assert.equal(node.stock, 7);
  assert.equal(node.discovered, false);
});
