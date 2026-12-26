const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function rng(seed){let state=seed>>>0;return ()=>{state=(state*1664525+1013904223)>>>0;return state/4294967296;};}
function faction(faction,seed){
 const people=Array.from({length:9},(_,i)=>({
  id:`${faction}-resident-${i+1}`,name:`${faction} habitant ${i+1}`,
  job:i<7?'scout':i===7?'gardener':'gatherer',role:'ordinary',
  health:100,fatigue:5+(i%3)*3,skill:3+(i%2),
  skills:{exploration:3+(i%2),observation:3,protection:2},traits:['prudent']
 }));
 return {faction,name:`Village ${faction}`,pop:9,houses:6,food:55,wood:0,fibres:0,stone:15,med:5,
  people,prisoners:[],missions:[],animals:[],diplomacyHistory:[],seed};
}

test('three AI factions autonomously recover their own captives across twelve deterministic campaign seeds',()=>{
 for(let seed=1;seed<=12;seed++){
  const factions=['blue','black','girls'].map(f=>faction(f,seed));
  const [blue,black,girls]=factions;
  const blueResident=blue.people.pop(),blackResident=black.people.pop(),girlsResident=girls.people.pop();
  blue.pop--;black.pop--;girls.pop--;
  const captives=[
   {...blueResident,ownerFaction:'blue',captorFaction:'black',resident:{...blueResident,health:81,fatigue:29}},
   {...blackResident,ownerFaction:'black',captorFaction:'girls',resident:{...blackResident,health:76,fatigue:34}},
   {...girlsResident,ownerFaction:'girls',captorFaction:'blue',resident:{...girlsResident,health:88,fatigue:22}}
  ];
  black.prisoners.push(captives[0]);girls.prisoners.push(captives[1]);blue.prisoners.push(captives[2]);
  const randoms=new Map(factions.map((f,i)=>[f.faction,rng(seed*101+i+1)]));
  for(let month=0;month<60;month++){
   factions.forEach(actor=>E.advanceAIMissions(actor,{seed,monthIndex:month,factions},randoms.get(actor.faction)));
   if(factions.every(actor=>actor.people.some(p=>p.id===captives.find(c=>c.ownerFaction===actor.faction).id)))break;
  }
  for(const actor of factions){
   const captive=captives.find(p=>p.ownerFaction===actor.faction);
   assert.equal(actor.people.filter(p=>p.id===captive.id).length,1,`seed ${seed}: ${actor.faction} doit retrouver exactement son captif`);
   assert.equal(factions.find(holder=>holder.faction===captive.captorFaction).prisoners.some(p=>p.id===captive.id),false,`seed ${seed}: captif encore détenu`);
   assert.ok(actor.people.every(p=>!p.missionId||!String(p.missionId).startsWith('rescue-')),`seed ${seed}: éclaireur bloqué`);
  }
  assert.equal(new Set(factions.flatMap(f=>f.people.map(p=>p.id))).size,27,`seed ${seed}: identité dupliquée`);
 }
});
