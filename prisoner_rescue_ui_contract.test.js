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
  assert.ok(html.includes('Patrouille rencontrée · décision nécessaire'));
  assert.ok(html.includes('chooseRescuePatrol(${i},\'${prisonerIdArg(prisonerId)}\',\'hide\')'));
  assert.ok(html.includes('chooseRescuePatrol(${i},\'${prisonerIdArg(prisonerId)}\',\'opening\')'));
  assert.ok(html.includes('chooseRescuePatrol(${i},\'${prisonerIdArg(prisonerId)}\',\'retreat\')'));
  assert.ok(html.includes('chooseRescuePatrolTactic(mission,choice,mindex())'));
  assert.ok(html.includes('Sauvetage vers ${esc(m.targetName)}'));
  assert.ok(html.includes('patrouille rencontrée · décision requise'));
  assert.ok(html.includes('retour au village dans ${m.remaining} mois'));
  assert.ok(html.includes('choix « ${esc(m.rescueTacticLabel||\'enregistré\')} » · résolution prête'));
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
  assert.equal(state.missions[0].status,'awaiting_patrol_decision');
  assert.equal(state.missions[0].arrivedMonth,19);
  assert.ok(entries.some(x=>x.includes('repère une patrouille')));
  assert.equal(state.people[0].missionId,'rescue-17-1');
  advance();
  assert.equal(state.missions[0].status,'awaiting_patrol_decision');
  assert.equal(state.missions[0].remaining,0);
});


test('a rescue patrol arrival offers three non-violent tactical decisions', () => {
  for (const choice of ['hide','opening','retreat']) {
    assert.ok(html.includes(`'${choice}'`));
  }
  assert.ok(html.includes('Se cacher'));
  assert.ok(html.includes('Profiter d’une ouverture'));
  assert.ok(html.includes('Battre en retraite'));
  assert.ok(html.includes('function chooseRescuePatrol(i,id,choice)'));
});

test('a retreat returns the rescue team next month and frees every reserved scout', () => {
  const start = html.indexOf('function advanceMissions(){');
  const end = html.indexOf('\n\nfunction score()', start);
  const source = html.slice(start, end);
  const state = {
    pendingEvent: null,
    people: [{id:'s1',missionId:'rescue-1-1'},{id:'s2',missionId:'rescue-1-1'}],
    missions: [{id:'rescue-1-1',kind:'prisoner_rescue',status:'retreating',
      remaining:1,team:[0,1],prisonerId:'captive-1'}]
  };
  const log=[];
  const advance = new Function('state','addlog','mindex','window',
    source+'; return advanceMissions;')(state,x=>log.push(x),()=>3,{SmurfEngine:{releaseMissionAnimal:()=>null}});
  advance();
  assert.equal(state.missions.length,0);
  assert.equal(state.people[0].missionId,undefined);
  assert.equal(state.people[1].missionId,undefined);
  assert.ok(log.some(x=>x.includes('rentre au village sans libérer')));
});

test('rescue resolution button and handler call the shared engine resolver',()=>{
  assert.ok(html.includes('Résoudre le sauvetage'));
  const start=html.indexOf('function resolveRescue(i,id){');
  const end=html.indexOf('\nfunction chooseRescuePatrol',start);
  assert.ok(start>=0&&end>start);
  const source=html.slice(start,end);
  assert.ok(source.includes('resolveRescueMission(state,holder,mission,mindex(),rand())'));
  assert.ok(source.includes('completeRescueReturn(state,holder,mission,mindex())'));
  assert.ok(source.includes('partial_success'));
  assert.ok(source.includes('Sauvetage échoué'));
});

test('a resolved rescue keeps the team reserved until the return is complete',()=>{
  const start=html.indexOf('function advanceMissions(){');
  const end=html.indexOf('\n\nfunction score()',start);
  const source=html.slice(start,end);
  const state={pendingEvent:null,people:[{id:'s1',missionId:'r1'},{id:'s2',missionId:'r1'}],ai:[],missions:[{id:'r1',kind:'prisoner_rescue',status:'returning',outcome:'success',remaining:1,team:[0,1]}]};
  const logs=[];
  const window={SmurfEngine:{completeRescueReturn:(owner,holder,mission)=>{mission.status='completed';return {ok:true,outcome:'success',resident:{name:'Schtroumpf libéré'}};},releaseMissionAnimal:()=>null,recordResidentMemory:()=>({ok:true})}};
  const advance=new Function('state','addlog','mindex','window',source+';return advanceMissions;')(state,x=>logs.push(x),()=>12,window);
  advance();assert.equal(state.missions.length,0);assert.equal(state.people[0].missionId,undefined);assert.equal(state.people[1].missionId,undefined);
  assert.ok(logs.some(x=>x.includes('Schtroumpf libéré')));
});
