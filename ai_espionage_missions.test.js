const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');
function village(faction){
  return {faction,pop:10,food:40,wood:40,security:55,people:Array.from({length:6},(_,i)=>({id:faction+'-'+i,name:'Habitant '+i,job:i<3?'scout':'gatherer',skill:3,fatigue:0,health:100}))};
}
test('espionage requires a known target and reserves a real two-scout team',()=>{
  const a=village('blue'),b=village('black');
  assert.equal(E.startAIEspionageMission(a,b,'stocks','observation',4).reason,'target_not_known');
  a.diplomaticContacts=['black'];
  const started=E.startAIEspionageMission(a,b,'stocks','observation',4);
  assert.equal(started.ok,true);
  assert.equal(started.mission.team.length,2);
  assert.equal(a.people.filter(p=>p.missionId===started.mission.id).length,2);
  assert.equal(E.startAIEspionageMission(a,b,'stocks','observation',4).reason,'busy_or_cooldown');
});
test('successful espionage returns approximate stock bands, never exact rival stocks',()=>{
  const a=village('blue'),b=village('black');a.diplomaticContacts=['black'];
  const started=E.startAIEspionageMission(a,b,'stocks','observation',4);
  const result=E.resolveAIEspionageMission(a,b,started.mission,'success',5);
  assert.equal(result.ok,true);
  assert.equal(result.report.confidence,'approximate');
  assert.deepEqual(result.report.stocks,{food:'adequate',wood:'adequate',fibres:'low',stone:'low',med:'low'});
  assert.equal(Object.values(result.report.stocks).some(v=>typeof v==='number'),false);
  assert.equal(a.missions.length,0);
  assert.equal(a.people.some(p=>p.missionId),false);
});
test('failed espionage raises target suspicion and records a diplomatic incident',()=>{
  const a=village('blue'),b=village('black');a.diplomaticContacts=['black'];
  const started=E.startAIEspionageMission(a,b,'defenses','infiltration',8);
  const result=E.resolveAIEspionageMission(a,b,started.mission,'failure',9);
  assert.equal(result.outcome,'failure');
  assert.equal(b.suspicionByFaction.blue,1);
  assert.equal(b.diplomacyHistory[0].type,'espionage_suspected');
  assert.equal(a.missions.length,0);
});
test('espionage rejects malformed teams and unsupported objectives',()=>{
  const a=village('blue'),b=village('black');a.diplomaticContacts=['black'];
  assert.equal(E.startAIEspionageMission(a,b,'everything','observation').reason,'invalid_objective');
  const started=E.startAIEspionageMission(a,b,'expeditions','observation');
  a.people[started.mission.team[0]].missionId='corrupted';
  assert.equal(E.resolveAIEspionageMission(a,b,started.mission,'success').reason,'invalid_mission_team');
});

test('monthly mission tick keeps espionage pending and never treats it as an expedition',()=>{
  const a=village('blue'),b=village('black');a.diplomaticContacts=['black'];
  const started=E.startAIEspionageMission(a,b,'stocks','observation',4);
  const before=a.people.map(p=>p.fatigue);
  const tick=E.advanceAIMissions(a,{monthIndex:5,factions:[a,b],seed:7},()=>0.99);
  assert.equal(tick.active,1);
  assert.equal(a.missions[0].kind,'espionage');
  assert.equal(a.missions[0].status,'awaiting_resolution');
  assert.equal(a.people.filter(p=>p.missionId===started.mission.id).length,2);
  assert.deepEqual(a.people.map(p=>p.fatigue),before);
  assert.equal(a.expeditionsReturned||0,0);
});

test('monthly tick cancels a corrupted espionage team without expedition rewards',()=>{
  const a=village('blue'),b=village('black');a.diplomaticContacts=['black'];
  const started=E.startAIEspionageMission(a,b,'stocks','observation',4);
  a.people[started.mission.team[0]].missionId='other-mission';
  const tick=E.advanceAIMissions(a,{monthIndex:5,factions:[a,b],seed:7},()=>0.99);
  assert.equal(tick.active,0);
  assert.equal(a.missions.length,0);
  assert.equal(a.expeditionsReturned||0,0);
  assert.equal(a.people.some(p=>p.missionId===started.mission.id),false);
  assert.equal(tick.launched,false);
});

test('monthly tick resolves espionage only when an explicit outcome is supplied',()=>{
  const a=village('blue'),b=village('black');a.diplomaticContacts=['black'];
  const started=E.startAIEspionageMission(a,b,'stocks','observation',4);
  const tick=E.advanceAIMissions(a,{monthIndex:5,factions:[a,b],espionageOutcomes:{[started.mission.id]:'success'},seed:7},()=>0.99);
  assert.equal(tick.completed.some(x=>x.mission===started.mission&&x.espionage?.outcome==='success'),true);
  assert.equal(a.espionageReports.length,1);
  assert.equal(a.espionageReports[0].confidence,'approximate');
  assert.equal(a.people.some(p=>p.missionId===started.mission.id),false);
  assert.equal(a.missions.some(m=>m.id===started.mission.id),false);
});

test('monthly tick applies an explicit espionage failure and records suspicion',()=>{
  const a=village('blue'),b=village('black');a.diplomaticContacts=['black'];
  const started=E.startAIEspionageMission(a,b,'defenses','infiltration',6);
  const tick=E.advanceAIMissions(a,{monthIndex:7,factions:[a,b],espionageOutcomes:{[started.mission.id]:'failure'},seed:7},()=>0.99);
  assert.equal(tick.completed.some(x=>x.espionage?.outcome==='failure'),true);
  assert.equal(b.suspicionByFaction.blue,1);
  assert.equal(b.diplomacyHistory[0].type,'espionage_suspected');
  assert.equal(a.missions.length,0);
  assert.equal(a.people.some(p=>p.missionId===started.mission.id),false);
});

test('monthly tick keeps espionage pending when an explicit outcome is unsupported',()=>{
  const a=village('blue'),b=village('black');a.diplomaticContacts=['black'];
  const started=E.startAIEspionageMission(a,b,'stocks','observation',4);
  const team=started.mission.team.slice();
  const tick=E.advanceAIMissions(a,{monthIndex:5,factions:[a,b],espionageOutcomes:{[started.mission.id]:'maybe'},seed:7},()=>0.99);
  assert.equal(tick.completed.some(x=>x.mission===started.mission&&x.pending===true&&x.reason==='invalid_outcome'),true);
  assert.equal(a.missions.some(m=>m.id===started.mission.id),true);
  assert.deepEqual(started.mission.team,team);
  assert.equal(a.people.filter(p=>p.missionId===started.mission.id).length,2);
  assert.equal(b.suspicionByFaction?.blue||0,0);
  assert.equal(a.espionageReports?.length||0,0);
});

test('espionage cannot resolve a detached mission that is not active in the actor mission list',()=>{
  const a=village('blue'),b=village('black');a.diplomaticContacts=['black'];
  const started=E.startAIEspionageMission(a,b,'stocks','observation',4);
  const detached={...started.mission};
  const result=E.resolveAIEspionageMission(a,b,detached,'success',5);
  assert.equal(result.ok,false);
  assert.equal(result.reason,'mission_not_active');
  assert.equal(a.missions.includes(started.mission),true);
  assert.equal(a.people.filter(p=>p.missionId===started.mission.id).length,2);
  assert.equal(a.espionageReports?.length||0,0);
});

test('all non-stock espionage objectives expose only broad information',()=>{
  const target=village('black');
  target.security=55;
  target.lastAIAction='Construction secrète de la grande tour';
  target.missions=[{id:'private-id',kind:'exploration',status:'travelling',team:[1,2],remaining:4}];
  const intentions=E.buildAIEspionageReport(target,'intentions',12);
  const defenses=E.buildAIEspionageReport(target,'defenses',12);
  const expeditions=E.buildAIEspionageReport(target,'expeditions',12);
  assert.equal(intentions.report.intentions,'activity_observed');
  assert.equal(JSON.stringify(intentions).includes('Construction secrète'),false);
  assert.equal(defenses.report.defenses,'moderate');
  assert.deepEqual(expeditions.report.expeditions,[{kind:'exploration',status:'travelling'}]);
  assert.equal(JSON.stringify(expeditions).includes('private-id'),false);
  assert.equal(JSON.stringify(expeditions).includes('team'),false);
  for(const result of [intentions,defenses,expeditions])assert.equal(result.report.confidence,'approximate');
});
