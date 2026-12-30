const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');

const html=fs.readFileSync('index.html','utf8');
const start=html.indexOf('function expedition(){');
const end=html.indexOf('function registerPlayerWorldDiscovery',start);
assert.ok(start>=0&&end>start,'player expedition function must exist');
const expedition=html.slice(start,end);

test('player expedition validates route before consuming provisions',()=>{
 const routeGuard=expedition.indexOf("if(!route)return popup('Chemin indisponible'");
 const foodDebit=expedition.indexOf('state.food-=provisions');
 assert.ok(routeGuard>=0,'route availability guard must exist');
 assert.ok(foodDebit>routeGuard,'provisions must only be consumed after a route is found');
});

test('player expedition rolls back a failed animal reservation',()=>{
 const assign=expedition.indexOf('const animalAssignment=window.SmurfEngine.assignAnimalToMission');
 const failure=expedition.indexOf('if(!animalAssignment.ok)',assign);
 const missionRollback=expedition.indexOf('state.missions=state.missions.filter',failure);
 const teamRollback=expedition.indexOf('delete state.people[x.index].missionId',failure);
 const foodRefund=expedition.indexOf('state.food+=provisions',failure);
 assert.ok(assign>=0&&failure>assign,'animal reservation result must be checked');
 assert.ok(missionRollback>failure,'failed mission must be removed');
 assert.ok(teamRollback>failure,'failed team reservations must be cleared');
 assert.ok(foodRefund>failure,'provisions must be refunded');
});


test('player mission return releases numeric zero animal identity',()=>{
 const start=html.indexOf('function finishMission(m){');
 const end=html.indexOf('function advanceMissions()',start);
 assert.ok(start>=0&&end>start,'player mission return function must exist');
 const finish=html.slice(start,end);
 assert.match(finish,/if\(m\.animalId!=null\)\{const companion=window\.SmurfEngine\.releaseAnimalFromMission/);
 assert.doesNotMatch(finish,/if\(m\.animalId\)\{/);
});


test('player companion selector matches numeric animal identities from string UI values',()=>{
 const mapLine=html.split('\n').find(line=>line.includes("if(tab==='map')"));
 const expeditionLine=html.split('\n').find(line=>line.includes('function expedition(){'));
 assert.match(mapLine,/String\(a\.id\?\?a\.animalId\)===String\(selectedAnimalId\)/);
 assert.match(mapLine,/String\(selectedAnimalId\)===String\(a\.id\?\?a\.animalId\)/);
 assert.match(expeditionLine,/String\(a\.id\?\?a\.animalId\)===String\(selectedAnimalId\)/);
});


test('player expedition handler uses the engine-validated unique scout pool',()=>{
 const start=html.indexOf('function expedition(){');
 const end=html.indexOf('function registerPlayerWorldDiscovery',start);
 assert.ok(start>=0&&end>start);
 const handler=html.slice(start,end);
 assert.ok(handler.includes('window.SmurfEngine.availableExpeditionScouts(state)'));
 assert.ok(!handler.includes("state.people.map((p,i)=>({...p,index:i})).filter(p=>p.job==='scout'"));
});


test('player expedition prepays the companion food for the whole estimated duration',()=>{
 const routeIndex=expedition.indexOf("if(!route)return popup('Chemin indisponible'");
 const costIndex=expedition.indexOf('animalMissionProvisionCost(companion,duration)');
 const debitIndex=expedition.indexOf('state.food-=provisions');
 assert.ok(costIndex>routeIndex,'animal provisions must be calculated only after a valid route is selected');
 assert.ok(debitIndex>costIndex,'combined provisions must be charged at launch');
 assert.match(expedition,/animalProvisions,totalProvisions:provisions/);
 assert.match(expedition,/state\.food\+=provisions/,'failed animal reservation must refund the complete prepaid amount');
});


test('player expedition success message discloses the prepaid team and animal provisions',()=>{
 assert.match(expedition,/Provisions débitées : \$\{provisions\} au total/);
 assert.match(expedition,/animalProvisions\} pour \$\{companion\.name\}/);
});


test('weather extension tops up one month of animal provisions before extending a player mission',()=>{
 const start=html.indexOf('function advanceMissions(){');
 const end=html.indexOf('\n }',start);
 const advance=html.slice(start,end);
 const charge=advance.indexOf('chargeExpeditionAnimalExtension(state,m,1)');
 const extend=advance.indexOf('m.remaining+=1');
 assert.ok(charge>=0,'weather extension must call the engine provision top-up');
 assert.ok(extend>charge,'mission duration must only increase after the animal ration is secured');
 assert.match(advance,/if\(ration\.ok\)/);
});


test('all player mission completion and cancellation paths release companions by mission ownership',()=>{
 const finishStart=html.indexOf('function finishMission(m){');
 const finishEnd=html.indexOf('function advanceMissions()',finishStart);
 assert.ok(finishStart>=0&&finishEnd>finishStart);
 const finish=html.slice(finishStart,finishEnd);
 assert.match(finish,/releaseMissionAnimal\(state,m\.id,m\.animalId\)/);
 const advanceStart=html.indexOf('function advanceMissions(){');
 const advanceEnd=html.indexOf('\nfunction ',advanceStart+10);
 const advance=html.slice(advanceStart,advanceEnd>advanceStart?advanceEnd:undefined);
 assert.ok((advance.match(/releaseMissionAnimal\(state,m\.id,m\.animalId\)/g)||[]).length>=4,
   'rescue return, retreat and cancellation plus expedition cancellation must release the mission companion');
});
