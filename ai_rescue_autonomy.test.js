const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function villages(){
  const owner={faction:'blue',name:'Village bleu',pop:4,houses:3,food:12,wood:20,fibres:12,stone:12,med:3,
    people:[
      {id:'blue-scout-1',name:'Éclaireur bleu 1',job:'scout',role:'ordinary',health:100,fatigue:10,skill:4},
      {id:'blue-scout-2',name:'Éclaireur bleu 2',job:'scout',role:'ordinary',health:100,fatigue:15,skill:4},
      {id:'blue-resident-3',name:'Habitant bleu 3',job:'gardener',role:'ordinary',health:100,fatigue:0,skill:2},
      {id:'blue-resident-4',name:'Habitant bleu 4',job:'gatherer',role:'ordinary',health:100,fatigue:0,skill:2}
    ],animals:[],missions:[],prisoners:[],knownNodes:['village','clearing']};
  const holder={faction:'black',name:'Village noir',pop:4,houses:3,food:12,people:[],missions:[],prisoners:[
    {id:'blue-captive-1',name:'Habitant bleu capturé',ownerFaction:'blue',captorFaction:'black',
      resident:{id:'blue-captive-1',name:'Habitant bleu capturé',role:'ordinary',health:77,fatigue:31,skill:4}}
  ]};
  return {owner,holder};
}

test('an AI village launches a rescue for one of its residents held by another faction',()=>{
  const {owner,holder}=villages();
  const result=E.advanceAIMissions(owner,{seed:7,monthIndex:0,factions:[owner,holder]},()=>.9);
  assert.equal(result.launched,true);
  const mission=owner.missions.find(m=>m.kind==='prisoner_rescue');
  assert.ok(mission);
  assert.equal(mission.prisonerId,'blue-captive-1');
  assert.equal(mission.targetFaction,'black');
  assert.equal(mission.approach,'cautious');
  assert.equal(owner.food,9);
  assert.equal(holder.prisoners.length,1);
  assert.ok(mission.team.every(i=>owner.people[i].missionId===mission.id));
});

test('an AI rescue uses the shared resolver and brings the captive home',()=>{
  const {owner,holder}=villages();
  let first=true;
  const random=()=>{if(first){first=false;return .9;}return 0;};
  E.advanceAIMissions(owner,{seed:7,monthIndex:0,factions:[owner,holder]},random);
  const mission=owner.missions.find(m=>m.kind==='prisoner_rescue');
  assert.ok(mission);
  for(let month=1;month<=4;month++){
    E.advanceAIMissions(owner,{seed:7,monthIndex:month,factions:[owner,holder]},random);
  }
  assert.equal(mission.status,'returning');
  assert.equal(mission.outcome,'success');
  assert.equal(holder.prisoners.length,1);
  E.advanceAIMissions(owner,{seed:7,monthIndex:5,factions:[owner,holder]},random);
  assert.equal(holder.prisoners.length,0);
  assert.equal(owner.people.filter(p=>p.id==='blue-captive-1').length,1);
  assert.equal(owner.people.find(p=>p.id==='blue-captive-1').health,77);
  assert.equal(owner.people.find(p=>p.id==='blue-captive-1').fatigue,31);
  assert.equal(owner.missions.some(m=>m.id===mission.id),false);
  assert.ok(owner.people.every(p=>!p.missionId||p.missionId!==mission.id));
});

test('AI scouts are released when the rescue team returns but housing is temporarily full',()=>{
  const {owner,holder}=villages();
  let first=true;
  const random=()=>{if(first){first=false;return .9;}return 0;};
  E.advanceAIMissions(owner,{seed:7,monthIndex:0,factions:[owner,holder]},random);
  const mission=owner.missions.find(m=>m.kind==='prisoner_rescue');
  assert.ok(mission);
  for(let month=1;month<=4;month++){
    E.advanceAIMissions(owner,{seed:7,monthIndex:month,factions:[owner,holder]},random);
  }
  owner.pop=owner.houses*2;
  E.advanceAIMissions(owner,{seed:7,monthIndex:5,factions:[owner,holder]},random);
  assert.equal(mission.status,'awaiting_housing');
  assert.ok(mission.team.every(i=>!owner.people[i].missionId));
  assert.equal(holder.prisoners.length,1);
  owner.pop--;
  E.advanceAIMissions(owner,{seed:7,monthIndex:6,factions:[owner,holder]},random);
  assert.equal(holder.prisoners.length,0);
  assert.equal(owner.people.filter(p=>p.id==='blue-captive-1').length,1);
  assert.equal(owner.missions.some(m=>m.id===mission.id),false);
});
