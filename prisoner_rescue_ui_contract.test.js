const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

test('diplomacy screen offers both rescue approaches for a resident held by a rival', () => {
  const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
    .map(match => match[1]).filter(source => source.trim());
  assert.ok(scripts.length > 0);
  scripts.forEach((source, index) => {
    assert.doesNotThrow(() => new vm.Script(source, { filename: 'index.html:inline-script-' + index }));
  });
  assert.match(html, /function renderPrisonerControls/);
  assert.ok(html.includes("launchRescue(${i},'${prisonerIdArg(prisonerId)}','cautious')"));
  assert.ok(html.includes("launchRescue(${i},'${prisonerIdArg(prisonerId)}','rapid')"));
  assert.ok(html.includes('function launchRescue(i,id,approach)'));
  assert.ok(html.includes('startRescueMission(state,holder,id,approach,mindex())'));
  assert.match(html, /Équipe arrivée · résolution du sauvetage à développer/);
  assert.ok(html.includes('Sauvetage vers ${esc(m.targetName)}'));
  assert.ok(html.includes('équipe arrivée, résolution en attente'));
});

test('rescue launch UI calls the engine and reports the confirmed duration and provisions', () => {
  const start = html.indexOf('function launchRescue(i,id,approach){');
  const end = html.indexOf('\nfunction proposeTrade', start);
  assert.ok(start >= 0 && end > start, 'launchRescue function can be isolated');
  const source = html.slice(start, end);
  const state = { ai: [{ name: 'Village noir' }], food: 12 };
  let call, shown = '';
  const window = { SmurfEngine: { startRescueMission: (...args) => {
    call = args;
    return { ok: true, team: [{ name: 'Éclaireur A' }, { name: 'Éclaireur B' }],
      mission: { prisonerId: 'captif-1', total: args[3] === 'cautious' ? 3 : 2 } };
  }}};
  const launch = new Function('state','window','mindex','addlog','render','popup',
    source + '; return launchRescue;')(state,window,()=>17,()=>{},()=>{},(title,message)=>{shown=message;});
  launch(0,'captif-1','rapid');
  assert.deepEqual(call.slice(1), [state.ai[0], 'captif-1', 'rapid', 17]);
  assert.match(shown,/2 mois/);
  assert.match(shown,/Trois rations/);
});

test('rescue missions progress monthly to arrival without being misread as ordinary resource expeditions', () => {
  const start = html.indexOf('function advanceMissions(){');
  const end = html.indexOf('\n\nfunction score()', start);
  assert.ok(start >= 0 && end > start, 'advanceMissions function can be isolated');
  const source = html.slice(start, end);
  const state = {
    pendingEvent: null,
    people: [{ id: 'scout-1', missionId: 'rescue-17-1', fatigue: 10 }],
    missions: [{ id: 'rescue-17-1', kind: 'prisoner_rescue', status: 'travelling',
      targetName: 'Village noir', prisonerId: 'captif-1', remaining: 2, total: 2, team: [0] }]
  };
  const entries = [];
  let month = 18;
  const advance = new Function('state','addlog','mindex','window',
    source + '; return advanceMissions;')(state,message=>entries.push(message),()=>month,{});
  advance();
  assert.equal(state.missions[0].remaining,1);
  assert.equal(state.missions[0].status,'travelling');
  month++;
  advance();
  assert.equal(state.missions[0].remaining,0);
  assert.equal(state.missions[0].status,'awaiting_resolution');
  assert.equal(state.missions[0].arrivedMonth,19);
  assert.ok(entries.some(x=>x.includes('arrive chez Village noir')));
  assert.equal(state.people[0].missionId,'rescue-17-1');
  advance();
  assert.equal(state.missions[0].status,'awaiting_resolution');
  assert.equal(state.missions[0].remaining,0);
});
