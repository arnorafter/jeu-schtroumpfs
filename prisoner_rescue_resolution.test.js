const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');
function fixture(){
 const mission={id:'rescue-1',kind:'prisoner_rescue',status:'awaiting_resolution',approach:'cautious',rescueTactic:'hide',prisonerId:'captif-1',team:[0,1]};
 const owner={faction:'blue',houses:3,pop:5,people:[
  {id:'s1',name:'Éclaireur 1',missionId:mission.id,skill:4,skills:{exploration:5,observation:4},fatigue:10,health:100},
  {id:'s2',name:'Éclaireur 2',missionId:mission.id,skill:4,skills:{exploration:5,observation:4},fatigue:10,health:100}
 ]};
 const holder={faction:'black',security:40,prisoners:[{id:'captif-1',ownerFaction:'blue',captorFaction:'black',resident:{id:'captif-1',name:'Schtroumpf capturé',skill:3,health:80,fatigue:25}}]};
 return {owner,holder,mission};
}
test('full rescue success keeps the captive with the team until the return is complete',()=>{
 const {owner,holder,mission}=fixture();const r=E.resolveRescueMission(owner,holder,mission,8,0);
 assert.equal(r.ok,true);assert.equal(r.outcome,'success');assert.equal(r.residentName,'Schtroumpf capturé');
 assert.equal(holder.prisoners.length,1);assert.equal(owner.people.some(p=>p.id==='captif-1'),false);
 assert.equal(mission.status,'returning');assert.equal(mission.remaining,1);assert.equal(owner.people[0].fatigue,15);
 const returned=E.completeRescueReturn(owner,holder,mission,9);
 assert.equal(returned.ok,true);assert.equal(returned.resident.name,'Schtroumpf capturé');
 assert.equal(holder.prisoners.length,0);assert.equal(owner.people.filter(p=>p.id==='captif-1').length,1);assert.equal(mission.status,'completed');
});
test('partial rescue releases the captive only after the longer return',()=>{
 const {owner,holder,mission}=fixture();const chance=E.rescueSuccessChance(E.buildRescueAssessment(owner,holder,mission).assessment);
 const r=E.resolveRescueMission(owner,holder,mission,8,Math.min(.98,chance+.05));
 assert.equal(r.ok,true);assert.equal(r.outcome,'partial_success');assert.equal(holder.prisoners.length,1);
 assert.equal(mission.remaining,2);assert.equal(owner.people[0].fatigue,22);
 const returned=E.completeRescueReturn(owner,holder,mission,10);assert.equal(returned.ok,true);assert.equal(holder.prisoners.length,0);
});
test('rescue failure keeps the captive detained and records the outcome',()=>{
 const {owner,holder,mission}=fixture();const r=E.resolveRescueMission(owner,holder,mission,8,.99);
 assert.equal(r.ok,true);assert.equal(r.outcome,'failure');assert.equal(holder.prisoners.length,1);
 assert.equal(owner.people.some(p=>p.id==='captif-1'),false);assert.equal(mission.status,'returning');
 assert.equal(owner.people[0].fatigue,28);assert.equal(owner.diplomacyHistory[0].type,'rescue_resolved');
 const returned=E.completeRescueReturn(owner,holder,mission,10);assert.equal(returned.ok,true);assert.equal(holder.prisoners.length,1);
});
test('rescue retries prisoner reception if housing becomes full during the return',()=>{
 const {owner,holder,mission}=fixture();E.resolveRescueMission(owner,holder,mission,8,0);owner.pop=owner.houses*2;
 const blocked=E.completeRescueReturn(owner,holder,mission,9);assert.deepEqual(blocked,{ok:false,reason:'housing'});
 assert.equal(mission.status,'awaiting_housing');assert.equal(holder.prisoners.length,1);
 owner.pop--;const completed=E.completeRescueReturn(owner,holder,mission,10);
 assert.equal(completed.ok,true);assert.equal(holder.prisoners.length,0);assert.equal(mission.status,'completed');
});
test('rescue cannot start resolution when there is no housing at the target decision point',()=>{
 const {owner,holder,mission}=fixture();owner.pop=owner.houses*2;const before=JSON.stringify({owner,holder,mission});
 const r=E.resolveRescueMission(owner,holder,mission,8,0);assert.deepEqual(r,{ok:false,reason:'housing'});
 assert.equal(JSON.stringify({owner,holder,mission}),before);
});
test('rescue rejects invalid random draws without changing the game',()=>{
 const {owner,holder,mission}=fixture();const before=JSON.stringify({owner,holder,mission});
 const r=E.resolveRescueMission(owner,holder,mission,8,NaN);assert.deepEqual(r,{ok:false,reason:'invalid_roll'});
 assert.equal(JSON.stringify({owner,holder,mission}),before);
});
test('rescue chance is bounded and repeatable for the same assessment',()=>{
 const {owner,holder,mission}=fixture();const a=E.buildRescueAssessment(owner,holder,mission).assessment;
 assert.equal(E.rescueSuccessChance(a),E.rescueSuccessChance(a));
 assert.ok(E.rescueSuccessChance(a)>=.15&&E.rescueSuccessChance(a)<=.85);
});

test('rescue cannot be resolved against a different faction holding a matching prisoner id',()=>{
 const {owner,holder,mission}=fixture();
 const wrongHolder={...holder,faction:'amazon',prisoners:holder.prisoners.map(p=>({...p}))};
 const before=JSON.stringify({owner,wrongHolder,mission});
 const result=E.resolveRescueMission(owner,wrongHolder,mission,9,0);
 assert.deepEqual(result,{ok:false,reason:'wrong_target_faction'});
 assert.equal(JSON.stringify({owner,wrongHolder,mission}),before);
});

test('already returned rescue resident reconciles one stale custody record without duplication',()=>{
 const {owner,holder,mission}=fixture();
 const resident={id:'captif-1',name:'Schtroumpf déjà rentré',health:80};
 owner.people.push(resident);
 mission.status='returning';mission.outcome='success';
 const result=E.completeRescueReturn(owner,holder,mission,11);
 assert.equal(result.ok,true);assert.equal(result.outcome,'already_returned');
 assert.equal(result.resident,resident);assert.equal(owner.people.filter(p=>p.id==='captif-1').length,1);
 assert.equal(holder.prisoners.length,0);assert.equal(mission.status,'completed');
 assert.equal(mission.rescuedResidentId,'captif-1');
 assert.equal(owner.diplomacyHistory[0].type,'prisoner_reconciled');
});
test('already returned rescue refuses ambiguous duplicate custody records without mutation',()=>{
 const {owner,holder,mission}=fixture();
 owner.people.push({id:'captif-1',name:'Schtroumpf déjà rentré'});
 holder.prisoners.push({...holder.prisoners[0]});
 mission.status='returning';mission.outcome='success';
 const before=JSON.stringify({owner,holder,mission});
 assert.deepEqual(E.completeRescueReturn(owner,holder,mission,11),{ok:false,reason:'duplicate_prisoner_records'});
 assert.equal(JSON.stringify({owner,holder,mission}),before);
});
test('rescue return refuses a different holder faction without mutating either side',()=>{
 const {owner,holder,mission}=fixture();
 mission.status='returning';mission.outcome='success';mission.targetFaction='black';
 const wrongHolder={...holder,faction:'amazon',prisoners:holder.prisoners.map(p=>({...p}))};
 const before=JSON.stringify({owner,wrongHolder,mission});
 assert.deepEqual(E.completeRescueReturn(owner,wrongHolder,mission,11),{ok:false,reason:'wrong_target_faction'});
 assert.equal(JSON.stringify({owner,wrongHolder,mission}),before);
});

test('already returned rescue refuses duplicate resident identities without removing custody or mutating state',()=>{
 const {owner,holder,mission}=fixture();
 owner.people.push({id:'captif-1',name:'Première fiche'} ,{id:'captif-1',name:'Seconde fiche'});
 mission.status='returning';mission.outcome='success';
 const before=JSON.stringify({owner,holder,mission});
 assert.deepEqual(E.completeRescueReturn(owner,holder,mission,12),{ok:false,reason:'duplicate_resident_records'});
 assert.equal(JSON.stringify({owner,holder,mission}),before);
});

test('rescue return rejects missing or blank prisoner identity without mutating state',()=>{
 for(const prisonerId of [undefined,null,'','   ']){
  const {owner,holder,mission}=fixture();
  mission.status='returning';mission.outcome='success';
  if(prisonerId===undefined)delete mission.prisonerId;else mission.prisonerId=prisonerId;
  const before=JSON.stringify({owner,holder,mission});
  assert.deepEqual(E.completeRescueReturn(owner,holder,mission,13),{ok:false,reason:'invalid_prisoner_identity'});
  assert.equal(JSON.stringify({owner,holder,mission}),before);
 }
});


test('starting a rescue refuses duplicate prisoner identities without charging food or reserving a team',()=>{
 const {owner,holder}=fixture();
 holder.prisoners.push({...holder.prisoners[0],resident:{...holder.prisoners[0].resident}});
 owner.food=12;
 const before=JSON.stringify({owner,holder});
 const result=E.startRescueMission(owner,holder,'captif-1','cautious',14);
 assert.deepEqual(result,{ok:false,reason:'duplicate_prisoner_records'});
 assert.equal(JSON.stringify({owner,holder}),before);
});

test('rescue assessment refuses duplicate prisoner identities before evaluating the team',()=>{
 const {owner,holder,mission}=fixture();
 mission.status='awaiting_resolution';mission.rescueTactic='hide';
 holder.prisoners.push({...holder.prisoners[0],resident:{...holder.prisoners[0].resident}});
 const before=JSON.stringify({owner,holder,mission});
 assert.deepEqual(E.buildRescueAssessment(owner,holder,mission),{ok:false,reason:'duplicate_prisoner_records'});
 assert.equal(JSON.stringify({owner,holder,mission}),before);
});

test('rescue resolution cannot proceed when the target holds duplicate prisoner identities',()=>{
 const {owner,holder,mission}=fixture();
 mission.status='awaiting_resolution';mission.rescueTactic='hide';
 holder.prisoners.push({...holder.prisoners[0],resident:{...holder.prisoners[0].resident}});
 const before=JSON.stringify({owner,holder,mission});
 assert.deepEqual(E.resolveRescueMission(owner,holder,mission,14,0),{ok:false,reason:'duplicate_prisoner_records'});
 assert.equal(JSON.stringify({owner,holder,mission}),before);
});
