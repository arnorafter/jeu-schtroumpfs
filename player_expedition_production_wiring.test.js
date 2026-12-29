const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');

const html=fs.readFileSync('index.html','utf8');
const sw=fs.readFileSync('sw.js','utf8');

function sliceFunction(source,startMarker,endMarker,label){
  const start=source.indexOf(startMarker);
  const end=source.indexOf(endMarker,start+startMarker.length);
  assert.ok(start>=0&&end>start,label+' must exist and have a bounded body');
  return source.slice(start,end);
}

test('player expedition validates route and unique scout pool before charging provisions',()=>{
  const fn=sliceFunction(html,'function expedition(){','function registerPlayerWorldDiscovery','player expedition handler');
  const route=fn.indexOf("if(!route)return popup('Chemin indisponible'");
  const crew=fn.indexOf('window.SmurfEngine.availableExpeditionScouts(state)');
  const debit=fn.indexOf('state.food-=provisions');
  assert.ok(crew>=0,'crew must come from the engine identity-checked pool');
  assert.ok(route>=0&&debit>route,'provisions are charged only after a route is found');
});

test('player expedition rolls back mission, crew and provisions if animal reservation fails',()=>{
  const fn=sliceFunction(html,'function expedition(){','function registerPlayerWorldDiscovery','player expedition handler');
  const assign=fn.indexOf('const animalAssignment=window.SmurfEngine.assignAnimalToMission');
  const failure=fn.indexOf('if(!animalAssignment.ok)',assign);
  assert.ok(assign>=0&&failure>assign,'animal reservation result must be checked');
  assert.ok(fn.indexOf('state.missions=state.missions.filter',failure)>failure,'failed mission must be removed');
  assert.ok(fn.indexOf('delete state.people[x.index].missionId',failure)>failure,'crew reservations must be cleared');
  assert.ok(fn.indexOf('state.food+=provisions',failure)>failure,'provisions must be refunded');
});

test('player mission return releases every crew reservation and numeric-zero animal identity',()=>{
  const fn=sliceFunction(html,'function finishMission(m){','function advanceMissions()','player mission return handler');
  assert.match(fn,/Array\.isArray\(m\.team\)\?\[\.\.\.new Set\(m\.team\)\]:\[\]\)\.forEach/);
  assert.match(fn,/String\(state\.people\[i\]\.missionId\)===String\(m\.id\)/);
  assert.match(fn,/if\(m\.animalId!=null\)\{const companion=window\.SmurfEngine\.releaseAnimalFromMission\(state,m\.animalId,m\.id\)/);
  assert.match(fn,/state\.missions=\(state\.missions\|\|\[\]\)\.filter\(x=>x\.id!==m\.id\)/);
});

test('published service worker cache is versioned and includes the expedition entry points',()=>{
  assert.match(sw,/const CACHE='foret-schtroumpfante-v64'/);
  assert.match(sw,/\['\.\/','\.\/index\.html','\.\/engine\.js','\.\/manifest\.webmanifest','\.\/icon\.svg'\]/);
});


test('player expedition cancels before progress or reward when companion reservation is lost',()=>{
 const start=html.indexOf('function advanceMissions(){');
 const end=html.indexOf('\nfunction score()',start);
 assert.ok(start>=0&&end>start,'player mission advancement function must exist');
 const advance=html.slice(start,end);
 const guard=advance.indexOf('if(m.animalId!=null)');
 const invalid=advance.indexOf('if(!valid)',guard);
 const retreat=advance.indexOf('if(m.retreating)',invalid);
 const weather=advance.indexOf('const weatherRoll=rand()',invalid);
 assert.ok(guard>=0&&invalid>guard,'companion reservation must be checked');
 assert.ok(retreat>invalid&&weather>invalid,'reservation validation must precede retreat and weather progression');
 assert.ok(advance.includes("String(state.people[index]?.missionId??'')!==String(m.id)"),'a missing or foreign resident reservation must be detected');
 assert.match(advance,/companion\.available!==true/);
 assert.match(advance,/window\.SmurfEngine\.releaseAnimalFromMission\(state,m\.animalId,m\.id\)/);
 assert.match(advance,/state\.missions=state\.missions\.filter\(x=>x!==m\)/);
 assert.match(advance,/Aucune ressource rapportée/);
});

test('player expedition preserves a companion reserved by another mission on cancellation',()=>{
 const start=html.indexOf('function advanceMissions(){');
 const end=html.indexOf('\nfunction score()',start);
 const advance=html.slice(start,end);
 const guard=advance.indexOf('if(m.animalId!=null)');
 const cancel=advance.slice(guard,advance.indexOf('if(m.retreating)',guard));
 assert.match(cancel,/releaseAnimalFromMission\(state,m\.animalId,m\.id\)/,'release must be scoped to the cancelled mission id');
 assert.match(cancel,/String\(person\.missionId\)===String\(m\.id\)/,'only this mission may release its scouts');
});


test('player expedition validates every resident reservation before companion, weather, retreat or progress',()=>{
 const start=html.indexOf('function advanceMissions(){');
 const end=html.indexOf('\nfunction score()',start);
 assert.ok(start>=0&&end>start,'player mission advancement function must exist');
 const advance=html.slice(start,end);
 const teamGuard=advance.indexOf('const hasLostTeamReservation=');
 const teamCancel=advance.indexOf('if(hasMalformedTeam||',teamGuard);
 const companionGuard=advance.indexOf('if(m.animalId!=null)',teamCancel);
 const retreat=advance.indexOf('if(m.retreating)',companionGuard);
 const weather=advance.indexOf('const weatherRoll=rand()',companionGuard);
 assert.ok(teamGuard>=0&&teamCancel>teamGuard,'resident reservation integrity guard must exist');
 assert.ok(companionGuard>teamCancel&&retreat>teamCancel&&weather>teamCancel,'team validation must precede all mission progression');
 assert.ok(advance.includes("String(state.people[index]?.missionId??'')!==String(m.id)"),'a missing or foreign resident reservation must be detected');
 assert.match(advance,/hasDuplicateTeamIndex/);
 assert.match(advance,/Aucune ressource rapportée/);
});

test('player expedition cancellation releases only residents still reserved by that mission',()=>{
 const start=html.indexOf('function advanceMissions(){');
 const end=html.indexOf('\nfunction score()',start);
 const advance=html.slice(start,end);
 const teamCancel=advance.indexOf('if(hasMalformedTeam||');
 const companionGuard=advance.indexOf('if(m.animalId!=null)',teamCancel);
 const cancel=advance.slice(teamCancel,companionGuard);
 assert.match(cancel,/String\(person\.missionId\)===String\(m\.id\)/);
 assert.match(cancel,/state\.missions=state\.missions\.filter\(x=>x!==m\)/);
 assert.doesNotMatch(cancel,/state\.food\s*\+=/,'provisions are not refunded after an expedition has departed');
});

test('player mission return tolerates legacy missing teams and releases only unique owned members',()=>{
 const start=html.indexOf('function finishMission(m){');
 const end=html.indexOf('function advanceMissions()',start);
 const finish=html.slice(start,end);
 assert.match(finish,/Array\.isArray\(m\.team\)\?\[\.\.\.new Set\(m\.team\)\]:\[\]/);
 assert.match(finish,/String\(state\.people\[i\]\.missionId\)===String\(m\.id\)/);
});


test('legacy player expedition without a team array remains safe during progress',()=>{
 const start=html.indexOf('function advanceMissions(){');
 const end=html.indexOf('\nfunction score()',start);
 const advance=html.slice(start,end);
 assert.ok(advance.includes('const members=(Array.isArray(m.team)?m.team:[]).map(i=>state.people[i]).filter(Boolean);'),
  'legacy team-less saves must not crash when calculating expedition skill and fatigue');
});


test('player rescue validates unique resident reservations before travel, patrol or prisoner resolution',()=>{
 const start=html.indexOf('function advanceMissions(){');
 const rescueStart=html.indexOf("if(m.kind==='prisoner_rescue'){",start);
 const rescueEnd=html.indexOf('   // A player expedition must retain every resident reservation',rescueStart);
 assert.ok(start>=0&&rescueStart>start&&rescueEnd>rescueStart,'player rescue handler must exist');
 const rescue=html.slice(rescueStart,rescueEnd);
 const guard=rescue.indexOf("if(m.status!=='awaiting_housing'&&m.team!=null)");
 const malformed=rescue.indexOf('const malformedRescueTeam=',guard);
 const invalid=rescue.indexOf('const invalidRescueTeamIndex=',guard);
 const duplicate=rescue.indexOf('const duplicateRescueTeamIndex=',guard);
 const lost=rescue.indexOf('const lostRescueTeamReservation=',guard);
 const cancel=rescue.indexOf('if(malformedRescueTeam||',guard);
 const travelling=rescue.indexOf("if(m.status==='returning')",cancel);
 assert.ok(guard>=0&&malformed>guard&&invalid>malformed&&duplicate>invalid&&lost>duplicate&&cancel>lost,'crew integrity must be checked before rescue status progression');
 assert.ok(travelling>cancel,'invalid crews must be cancelled before return handling');
 assert.match(rescue,/String\(person\.missionId\)===String\(m\.id\)/,'only residents still reserved by this rescue may be released');
 assert.match(rescue,/releaseAnimalFromMission\(state,m\.animalId,m\.id\)/,'a rescue companion must be released only through its mission-scoped helper');
 assert.match(rescue,/Aucun prisonnier ni récompense transféré/);
});

test('player rescue preserves legacy team-less saves and housing-wait retries',()=>{
 const start=html.indexOf('function advanceMissions(){');
 const rescueStart=html.indexOf("if(m.kind==='prisoner_rescue'){",start);
 const rescueEnd=html.indexOf('   // A player expedition must retain every resident reservation',rescueStart);
 const rescue=html.slice(rescueStart,rescueEnd);
 assert.match(rescue,/m\.status!=='awaiting_housing'&&m\.team!=null/,'housing retry must not be mistaken for a lost reservation');
 assert.match(rescue,/Array\.isArray\(m\.team\)\?\[\.\.\.new Set\(m\.team\)\]:\[\]/,'legacy missing team data must remain tolerated');
});
