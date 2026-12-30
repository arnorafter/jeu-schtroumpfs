const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');
function makeFaction(faction,overrides={}){
 const people=Array.from({length:10},(_,i)=>({id:faction+'-scout-'+i,name:'Éclaireur '+i,job:'scout',role:'ordinary',skill:3,health:100,fatigue:5,skills:{exploration:3,observation:3},traits:[]}));
 return {faction,name:faction,pop:10,houses:6,food:40,wood:40,fibres:20,stone:15,med:5,people,prisoners:[],missions:[],animals:[],diplomacyHistory:[],...overrides};
}
function pair(){
 const owner=makeFaction('blue');
 const holder=makeFaction('black',{prisoners:[{id:'blue-captive',name:'Schtroumpf capturé',ownerFaction:'blue',captorFaction:'black',capturedMonth:2,resident:{id:'blue-captive',name:'Schtroumpf capturé',health:83,fatigue:27,skill:4,job:'gatherer'}}]});
 return {owner,holder,context:{factions:[owner,holder],monthIndex:3,seed:12}};
}
test('AI plans a rescue for its own captive using the shared player launch rules',()=>{
 const {owner,holder,context}=pair();const result=E.planAIRescueMission(owner,context,()=>0);
 assert.equal(result.launched,true);assert.equal(result.mission.kind,'prisoner_rescue');assert.equal(result.mission.targetFaction,'black');
 assert.equal(result.mission.approach,'rapid');assert.equal(owner.food,37);assert.equal(owner.people.filter(p=>p.missionId===result.mission.id).length,2);
 assert.equal(holder.prisoners.length,1);assert.equal(owner.people.some(p=>p.id==='blue-captive'),false);
});
test('AI rescue lifecycle resolves the same mission and restores the captive after the return',()=>{
 const {owner,holder,context}=pair();const launched=E.planAIRescueMission(owner,context,()=>1);assert.equal(launched.launched,true);
 const mission=launched.mission;const random=()=>0;
 for(let month=4;month<=6;month++){context.monthIndex=month;E.advanceAIRescueMission(owner,mission,context,random);}
 assert.equal(mission.status,'awaiting_patrol_decision');
 context.monthIndex=7;E.advanceAIRescueMission(owner,mission,context,random);
 assert.equal(mission.status,'returning');assert.equal(mission.outcome,'success');assert.equal(holder.prisoners.length,1);
 context.monthIndex=8;const returned=E.advanceAIRescueMission(owner,mission,context,random);
 assert.equal(returned.status,'completed');assert.equal(owner.people.filter(p=>p.id==='blue-captive').length,1);
 assert.equal(holder.prisoners.length,0);assert.equal(owner.pop,11);assert.ok(owner.people.every(p=>!p.missionId));
});
test('AI rescue waits safely for housing and retries without duplicating a resident',()=>{
 const {owner,holder,context}=pair();const launched=E.planAIRescueMission(owner,context,()=>1);const mission=launched.mission;const random=()=>0;
 for(let month=4;month<=7;month++){context.monthIndex=month;E.advanceAIRescueMission(owner,mission,context,random);}
 owner.pop=owner.houses*2;context.monthIndex=8;const blocked=E.advanceAIRescueMission(owner,mission,context,random);
 assert.equal(blocked.reason,'housing');assert.equal(mission.status,'awaiting_housing');assert.equal(holder.prisoners.length,1);
 owner.pop--;context.monthIndex=9;const returned=E.advanceAIRescueMission(owner,mission,context,random);
 assert.equal(returned.status,'completed');assert.equal(owner.people.filter(p=>p.id==='blue-captive').length,1);assert.equal(holder.prisoners.length,0);
});
test('AI does not invent a rescue when no faction holds one of its residents',()=>{
 const owner=makeFaction('blue');const holder=makeFaction('black');
 assert.deepEqual(E.planAIRescueMission(owner,{factions:[owner,holder],monthIndex:4},()=>0),{launched:false,reason:'no_captive_to_rescue'});
});
test('AI rescue mission pauses without mutating state if the detaining faction is unavailable',()=>{
 const {owner,holder,context}=pair();const launched=E.planAIRescueMission(owner,context,()=>1);const mission=launched.mission;
 const before=JSON.stringify({owner,mission});const result=E.advanceAIRescueMission(owner,mission,{...context,factions:[owner]},()=>0);
 assert.equal(result.pending,true);assert.equal(JSON.stringify({owner,mission}),before);
});
test('advanceAIMissions dispatches autonomous rescue missions through arrival, resolution and return',()=>{
 const {owner,holder,context}=pair();const launched=E.planAIRescueMission(owner,context,()=>1);assert.equal(launched.launched,true);
 owner.wood=0;owner.fibres=0;
 const random=()=>0;
 for(let month=4;month<=8;month++){context.monthIndex=month;E.advanceAIMissions(owner,context,random);}
 assert.equal(owner.missions.length,0);assert.equal(holder.prisoners.length,0);
 assert.equal(owner.people.filter(p=>p.id==='blue-captive').length,1);
 assert.ok(owner.lastAIAction.includes('rentré')||owner.lastAIAction.includes('rentrée'));
});

test('AI rescue with a lost team reservation is cancelled without releasing a prisoner or foreign reservation',()=>{
 const {owner,holder,context}=pair();
 const launched=E.planAIRescueMission(owner,context,()=>1);assert.equal(launched.launched,true);
 const mission=launched.mission;const [first,second]=mission.team;
 owner.people[first].missionId='another-mission';
 const foodBefore=owner.food;const prisonerBefore=holder.prisoners.length;
 E.advanceAIMissions(owner,context,()=>0);
 assert.equal(owner.missions.includes(mission),false);
 assert.equal(mission.status,'completed');assert.equal(mission.cancelReason,'invalid_rescue_team');
 assert.equal(owner.people[first].missionId,'another-mission');
 assert.equal(owner.people[second].missionId,undefined);
 assert.equal(holder.prisoners.length,prisonerBefore);
 assert.equal(owner.food,foodBefore);
 assert.equal(owner.lastAIAction.includes('annulé'),true);
});
test('AI rescue cancels a lost team reservation even while its detaining faction is unavailable',()=>{
 const {owner,context}=pair();
 const launched=E.planAIRescueMission(owner,context,()=>1);assert.equal(launched.launched,true);
 const mission=launched.mission;const [first,second]=mission.team;
 owner.people[first].missionId='another-mission';
 const result=E.advanceAIRescueMission(owner,mission,{...context,factions:[owner]},()=>0);
 assert.equal(result.cancelled,true);assert.equal(result.reason,'invalid_rescue_team');
 assert.equal(mission.status,'completed');assert.equal(mission.cancelReason,'invalid_rescue_team');
 assert.equal(owner.people[first].missionId,'another-mission');
 assert.equal(owner.people[second].missionId,undefined);
 assert.equal(owner.prisoners.length,0);
});


test('AI rescue cancellation also releases orphan reservations outside its declared team',()=>{
 const {owner,context}=pair();
 const launched=E.planAIRescueMission(owner,context,()=>1);assert.equal(launched.launched,true);
 const mission=launched.mission;const [first,second]=mission.team;
 owner.people[first].missionId='another-mission';
 owner.people[2].missionId=mission.id;
 const result=E.advanceAIMissions(owner,context,()=>0);
 assert.equal(result.completed[0].rescue.reason,'invalid_rescue_team');
 assert.equal(owner.people[first].missionId,'another-mission');
 assert.equal(owner.people[second].missionId,undefined);
 assert.equal(owner.people[2].missionId,undefined);
 assert.equal(owner.missions.includes(mission),false);
 assert.equal(context.factions[1].prisoners.length,1);
});


test('AI rescue cancellation after save/load clears only its own orphan reservations',()=>{
 const {owner,holder,context}=pair();
 const launched=E.planAIRescueMission(owner,context,()=>1);assert.equal(launched.launched,true);
 const missionId=launched.mission.id;
 const saved=E.serializeSaveState({...owner,ai:[holder]});assert.equal(saved.ok,true);
 const loaded=E.parseSaveState(saved.serialized);assert.equal(loaded.ok,true);
 const restored=loaded.state;
 const restoredHolder=restored.ai.find(faction=>faction.faction==='black');assert.ok(restoredHolder);
 const mission=restored.missions.find(item=>item.id===missionId);assert.ok(mission);
 const [first,second]=mission.team;
 restored.people[first].missionId='foreign-mission';
 restored.people[2].missionId=missionId;
 const foodBefore=restored.food;
 const result=E.advanceAIMissions(restored,{...context,factions:[restored,...restored.ai]},()=>0);
 assert.equal(result.completed[0].rescue.reason,'invalid_rescue_team');
 assert.equal(restored.people[first].missionId,'foreign-mission');
 assert.equal(restored.people[second].missionId,undefined);
 assert.equal(restored.people[2].missionId,undefined);
 assert.equal(restored.missions.some(item=>item.id===missionId),false);
 assert.equal(restoredHolder.prisoners.length,1);
 assert.equal(restored.food,foodBefore);
 assert.equal(result.completed.some(item=>item.launched),false);
});


test('AI rescue preserves awaiting-housing state across save/load and retries exactly once',()=>{
 const {owner,holder,context}=pair();
 const launched=E.planAIRescueMission(owner,context,()=>1);assert.equal(launched.launched,true);
 const missionId=launched.mission.id;const random=()=>0;
 for(let month=4;month<=7;month++){context.monthIndex=month;E.advanceAIRescueMission(owner,launched.mission,context,random);}
 owner.pop=owner.houses*2;context.monthIndex=8;
 const blocked=E.advanceAIRescueMission(owner,launched.mission,context,random);
 assert.equal(blocked.reason,'housing');
 assert.equal(launched.mission.status,'awaiting_housing');
 assert.deepEqual(launched.mission.team,[]);
 assert.equal(holder.prisoners.length,1);
 assert.equal(owner.people.filter(p=>p.id==='blue-captive').length,0);
 assert.ok(owner.people.every(p=>!p.missionId));

 const saved=E.serializeSaveState({...owner,ai:[holder]});assert.equal(saved.ok,true);
 const loaded=E.parseSaveState(saved.serialized);assert.equal(loaded.ok,true);
 const restored=loaded.state;
 const restoredHolder=restored.ai.find(faction=>faction.faction==='black');
 assert.ok(restoredHolder);
 const restoredMission=restored.missions.find(m=>m.id===missionId);
 assert.ok(restoredMission);
 assert.equal(restoredMission.status,'awaiting_housing');
 assert.deepEqual(restoredMission.team,[]);
 assert.equal(restoredHolder.prisoners.length,1);

 restored.pop--;
 context.monthIndex=9;
 const returned=E.advanceAIMissions(restored,{...context,factions:[restored,...restored.ai]},random);
 assert.equal(returned.completed.length,1);
 assert.equal(returned.completed[0].rescue.outcome,'success');
 assert.equal(restored.missions.some(m=>m.id===missionId),false);
 assert.equal(restored.people.filter(p=>p.id==='blue-captive').length,1);
 assert.equal(restoredHolder.prisoners.length,0);
 assert.ok(restored.people.every(p=>!p.missionId));
});
