const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const production = fs.readFileSync(require.resolve('./index.html'), 'utf8');

function expeditionHandler() {
  const start = production.indexOf('function expedition(){');
  assert.ok(start >= 0, 'production expedition handler exists');
  const end = production.indexOf('\\nfunction ', start + 10);
  assert.ok(end > start, 'production expedition handler has a bounded function body');
  return production.slice(start, end);
}

test('production expedition validates route before atomic reservation and charges provisions only after success', () => {
  const fn = expeditionHandler();
  const routeCheck = fn.indexOf('if(!route)');
  const reserve = fn.indexOf('reserveMissionTeam(state,mission)');
  const charge = fn.indexOf('state.food-=provisions');
  assert.ok(routeCheck >= 0 && reserve > routeCheck && charge > reserve);
  assert.ok(fn.indexOf('if(!reservation.ok)') > reserve && fn.indexOf('if(!reservation.ok)') < charge);
  assert.ok(!fn.includes('state.missions.push(mission)'));
  assert.ok(!fn.includes('team.forEach(x=>state.people[x.index].missionId=mission.id)'));
});

test('production expedition reserves optional animal in the same atomic operation', () => {
  const fn = expeditionHandler();
  assert.ok(fn.includes('animalId:companion?.id||null'));
  assert.ok(fn.includes('reserveMissionTeam(state,mission)'));
  assert.ok(fn.indexOf('reserveMissionTeam(state,mission)') < fn.indexOf('state.food-=provisions'));
});

test('production expedition rejects stale crew or companion reservation without charging food', () => {
  const fn = expeditionHandler();
  const fail = fn.indexOf('if(!reservation.ok)');
  const charge = fn.indexOf('state.food-=provisions');
  assert.ok(fail >= 0 && charge > fail);
  assert.ok(fn.slice(fail, charge).includes("return popup('Équipe indisponible'"));
});

test('production service worker cache is versioned for the expedition wiring correction', () => {
  const sw = fs.readFileSync(require.resolve('./sw.js'), 'utf8');
  assert.ok(sw.includes('foret-schtroumpfante-v63'));
});
