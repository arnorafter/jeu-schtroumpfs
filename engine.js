/* La Forêt Schtroumpfante — moteur commun joueur/IA v3.1
   Règles partagées joueur/IA. Les valeurs sont des paramètres de prototype. */
(function(root){
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
  // Building inventories are discrete. Share one sanitizer across upkeep, monthly effects and condition initialization.
  const buildingCount=value=>{if(typeof value!=='number'&&typeof value!=='string')return 0;const n=Number(value);return Number.isFinite(n)?Math.max(0,Math.floor(n)):0;};
  function fatigueFactor(f){return f<=25?1:f<=50?.95:f<=70?.85:f<=88?.65:.4;}
  function skillFactor(s){return .8+clamp(Number(s)||1,1,5)*.05;}
  // Character profile: explicit domain skills override the legacy general skill. Trait effects are provisional balancing values.
  const JOB_SKILL={gardener:'agriculture',gatherer:'observation',builder:'construction',healer:'soin',scout:'exploration',cook:'cuisine',artisan:'artisanat',steward:'organization',guard:'protection',research:'research'};
  const TRAIT_EFFECTS={
    worker:{all:.03}, diligent:{all:.03}, organized:{steward:.03}, patient:{healer:.02,gardener:.02}, thoughtful:{steward:.03,research:.03},
    curious:{scout:.03,gatherer:.02,research:.02}, cautious:{scout:.02,guard:.02},
    brave:{scout:.02,guard:.03}, creative:{artisan:.03,builder:.02},
    clumsy:{builder:-.03,artisan:-.03}, generous:{healer:.03,steward:.02},
    sociable:{healer:.02,cook:.02,steward:.03}, grumpy:{cook:-.03,healer:-.02},
    gourmand:{cook:.03,gardener:-.01}, impatient:{builder:-.02,healer:-.02},
    solitary:{steward:-.02,healer:-.01}, joker:{gatherer:.02,guard:-.01}
  };
  const TRAIT_ALIASES={travailleur:'diligent',curieux:'curious',prudent:'cautious',courageux:'brave',creatif:'creative',maladroit:'clumsy',genereux:'generous',grognon:'grumpy',farceur:'joker',organise:'organized',reflechi:'thoughtful',audacieux:'brave',courageuse:'brave',curieuse:'curious',travailleuse:'diligent',genereuse:'generous',organisee:'organized',prudente:'cautious'};
  function personWorkFactor(person,job){
    const domain=JOB_SKILL[job];
    const hasDomainSkill=!!(domain&&person?.skills&&person.skills[domain]!=null);
    const domainSkill=hasDomainSkill?person.skills[domain]:null;
    let factor=hasDomainSkill?(0.95+(clamp(Number(domainSkill)||1,1,5)-1)*0.025):skillFactor(person?.skill);
    const traits=Array.isArray(person?.traits)?person.traits:[person?.traits].filter(Boolean);
    const appliedTraits=new Set();
    for(const raw of traits){const key=String(raw).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]/g,'');const canonical=TRAIT_ALIASES[key]||key;if(appliedTraits.has(canonical))continue;appliedTraits.add(canonical);const effect=TRAIT_EFFECTS[canonical];if(effect)factor+=effect[job]??effect.all??0;}
    return clamp(factor,.8,1.2);
  }
  function healthFactor(h){h=clamp(Number(h??100),0,100);return h>=75?1:h>=50?.9:h>=25?.7:0;}
  // Provisional illness penalty: temporary sickness lowers output without changing validated fitness thresholds.
  function illnessWorkFactor(person){const months=Math.max(0,Number(person?.illnessMonths)||0);return months>=4?.7:months>0?.85:1;}
  const PHYSICAL_JOBS=new Set(['gardener','gatherer','builder','scout','artisan','guard']);
  const VALID_JOBS=new Set(['gardener','gatherer','builder','healer','scout','rest','cook','artisan','steward','guard','research']);
  // Legacy/unknown saved job labels are interpreted as rest without rewriting the saved value.
  function effectiveJob(personOrJob){const raw=typeof personOrJob==='string'?personOrJob:personOrJob?.job;return VALID_JOBS.has(raw)?raw:'rest';}
  function canWork(person,job=person?.job||'rest'){if(person?.identityConflict)return false;job=effectiveJob(job);const health=clamp(Number(person?.health??100),0,100);const fatigue=clamp(Number(person?.fatigue)||0,0,100);if(person?.missionId||job==='rest')return !person?.missionId;if(health<25||fatigue>=89)return false;if(PHYSICAL_JOBS.has(job)&&health<50)return false;if(PHYSICAL_JOBS.has(job)&&(Number(person?.injuryMonths)||0)>0)return false;return true;}
  function workforceLimit(population,fallbackCount=0){const raw=population??fallbackCount;const value=Number(raw);return Number.isFinite(value)?Math.max(0,Math.floor(value*.6)):0;}
  function assignPerson(actor,personRef,job){const matches=typeof personRef==='number'?(actor.people?.[personRef]?[actor.people[personRef]]:[]):(actor.people||[]).filter(x=>[x?.id,x?.personId].some(id=>id!=null&&String(id)===String(personRef)));if(matches.length>1)return {ok:false,reason:'duplicate_identity'};const p=matches[0];if(!p)return {ok:false,reason:'person_not_found'};if(Array.isArray(actor.people))normalizePersonIdentityConflicts(actor,'manual');if(p.identityConflict)return {ok:false,reason:'duplicate_identity'};if(p.missionId)return {ok:false,reason:'on_mission'};if(!['gardener','gatherer','builder','healer','scout','rest','cook','artisan','steward','guard','research'].includes(job))return {ok:false,reason:'invalid_job'};if(job==='research'){const ledger=actor.research;const active=ledger&&Array.isArray(ledger.projects)&&ledger.projects.some(project=>project&&project.id===ledger.activeProjectId);if(!active)return {ok:false,reason:'no_active_research'};}if(job!=='rest'&&!canWork(p,job))return {ok:false,reason:'unfit'};if(job!=='rest'){const people=Array.isArray(actor.people)?actor.people:[];const totalWorkCap=workforceLimit(actor.pop,people.length);const missionWorkers=people.filter(person=>!!person.missionId&&!person.identityConflict).length;const workCap=Math.max(0,totalWorkCap-missionWorkers);const hasActiveResearch=!!(actor.research&&Array.isArray(actor.research.projects)&&actor.research.projects.some(project=>project&&project.id===actor.research.activeProjectId));const targetCandidate={...p,job};const candidates=people.map(person=>person===p?targetCandidate:person).filter(person=>!person.missionId&&!person.identityConflict&&effectiveJob(person)!=='rest'&&(effectiveJob(person)!=='research'||hasActiveResearch)&&canWork(person,effectiveJob(person))).sort((a,b)=>(Number(a.fatigue)||0)-(Number(b.fatigue)||0)||personWorkFactor(b,b.job)-personWorkFactor(a,a.job)||(Number(b.skill)||1)-(Number(a.skill)||1));if(!candidates.slice(0,workCap).includes(targetCandidate))return {ok:false,reason:'workforce_capacity'};}p.job=job;p.assignmentMonth=actor.monthIndex??null;return {ok:true,person:p,job};}
  function maintenance(actor){
    const b=actor.buildings||{};
    // Invalid, negative and fractional save values use the same whole-building rule as monthly effects.
    const houses=buildingCount(actor.houses);
    const garden=buildingCount(b.garden),kitchen=buildingCount(b.kitchen),warehouse=buildingCount(b.warehouse);
    const workshop=buildingCount(b.workshop),infirmary=buildingCount(b.infirmary),watch=buildingCount(b.watch);
    return {
      wood:houses*.12+garden*.08+kitchen*.08+warehouse*.08+workshop*.12+infirmary*.08+watch*.12,
      fibres:houses*.02+workshop*.02+infirmary*.01
    };
  }
  function normalizePersonIdentityConflicts(actor,mode='monthly'){
    const people=Array.isArray(actor?.people)?actor.people:[];
    const identityGroups=new Map();
    people.forEach((p,i)=>{
      if(p.id==null)p.id=p.personId??((actor.faction||'village')+'-'+(i+1));
      p.identityConflict=false;
      const aliases=[...new Set([p.id,p.personId].filter(id=>id!=null&&String(id).trim()!=='').map(String))];
      aliases.forEach(id=>{
        if(!identityGroups.has(id))identityGroups.set(id,[]);
        identityGroups.get(id).push(p);
      });
    });
    // Manual selection may keep the first exact duplicate as canonical when no
    // mission is involved. Monthly and AI allocation use strict quarantine.
    // A collision across canonical/legacy aliases is always ambiguous: quarantine
    // every affected resident instead of allowing array order to select a winner.
    identityGroups.forEach(group=>{
      const uniqueGroup=[...new Set(group)];
      if(uniqueGroup.length<2)return;
      const crossAliasCollision=uniqueGroup.some(p=>p.id!=null&&p.personId!=null&&String(p.id)!==String(p.personId));
      if(crossAliasCollision){uniqueGroup.forEach(p=>{p.identityConflict=true;});return;}
      const rawAliases=new Set(uniqueGroup.map(p=>typeof p.id+':'+String(p.id)));
      const conflictFields=['name','job','role','missionId','health','fatigue','skill','illnessMonths','injuryMonths'];
      const signatures=new Set(uniqueGroup.map(p=>JSON.stringify(conflictFields.map(key=>p[key]??null))));
      const ambiguous=uniqueGroup.some(p=>!!p.missionId)||(mode==='monthly'&&signatures.size>1)||(mode==='manual'&&rawAliases.size>1);
      uniqueGroup.forEach((p,index)=>{if(ambiguous||index>0)p.identityConflict=true;});
    });
  }
  const BIOME_STOCK_RULES={
    meadow:{resource:'fibres',max:24,regen:2},
    deep:{resource:'wood',max:32,regen:1},
    marsh:{resource:'med',max:16,regen:.5},
    rock:{resource:'stone',max:22,regen:.5},
    cave:{resource:'rare',max:8,regen:.1},
    clearing:{resource:'fibres',max:18,regen:1.5}
  };
  function regenerateBiomeStocks(actor){
    const collections=[];
    if(Array.isArray(actor?.map))collections.push(actor.map);
    if(actor?.localNodes&&typeof actor.localNodes==='object'&&!Array.isArray(actor.localNodes))collections.push(Object.values(actor.localNodes));
    let regenerated=0;
    collections.forEach(nodes=>nodes.forEach(node=>{
      const rule=BIOME_STOCK_RULES[node?.id];
      if(!rule)return;
      const stock=Number(node.stock);
      if(!Number.isFinite(stock))return;
      const cap=Number.isFinite(Number(node.maxStock))?Math.max(0,Number(node.maxStock)):rule.max;
      const before=clamp(stock,0,cap);
      node.maxStock=cap;
      node.stock=Number(Math.min(cap,before+rule.regen).toFixed(2));
      if(node.stock>before)regenerated++;
    }));
    return regenerated;
  }
  function repairBuilding(actor,id){
    if(!actor||!BUILDING_RECIPES[id])return {ok:false,reason:'invalid_building'};
    const count=id==='house'?buildingCount(actor.houses):buildingCount(actor.buildings?.[id]);
    if(count<=0)return {ok:false,reason:'building_not_found'};
    const condition=actor.buildingCondition&&typeof actor.buildingCondition==='object'&&!Array.isArray(actor.buildingCondition)?actor.buildingCondition:{};
    const current=clamp(Number(condition[id]??100),0,100);
    const missing=100-current;
    if(missing<=0)return {ok:false,reason:'already_repaired'};
    const recipe=BUILDING_RECIPES[id];
    const cost={wood:Math.ceil(recipe.wood*missing/100),stone:Math.ceil(recipe.stone*missing/100),fibres:Math.ceil(recipe.fibres*missing/100)};
    if((Number(actor.wood)||0)<cost.wood||(Number(actor.stone)||0)<cost.stone||(Number(actor.fibres)||0)<cost.fibres)
      return {ok:false,reason:'insufficient_materials',cost};
    actor.wood=Number((Number(actor.wood||0)-cost.wood).toFixed(2));
    actor.stone=Number((Number(actor.stone||0)-cost.stone).toFixed(2));
    actor.fibres=Number((Number(actor.fibres||0)-cost.fibres).toFixed(2));
    condition[id]=100;actor.buildingCondition=condition;
    return {ok:true,id,cost,restored:missing};
  }

  function monthly(actor, month, faction, jobs, isAI=false){
    // Natural biome stocks recover once per simulated month, up to their original capacity.
    const regeneratedBiomeNodes=regenerateBiomeStocks(actor);
    // New settlements and legacy in-memory actors use the same safe initial
    // condition as V16 save migration: every constructed building starts at 100.
    // Preserve existing condition records; this is initialization, not wear.
    const condition=actor.buildingCondition&&typeof actor.buildingCondition==='object'&&!Array.isArray(actor.buildingCondition)?actor.buildingCondition:{};
    const previouslyTracked=new Set(Object.keys(condition));
    Object.keys(actor.buildings||{}).forEach(id=>{
      if(buildingCount(actor.buildings[id])>0&&!Object.prototype.hasOwnProperty.call(condition,id))condition[id]=100;
    });
    if(buildingCount(actor.houses)>0&&!Object.prototype.hasOwnProperty.call(condition,'house'))condition.house=100;
    actor.buildingCondition=condition;
    // Existing tracked buildings wear by one point per month; newly migrated records start at 100.
    const maintainedIds=[...Object.keys(actor.buildings||{}),...(buildingCount(actor.houses)>0?['house']:[])];
    [...new Set(maintainedIds)].forEach(id=>{const count=id==='house'?buildingCount(actor.houses):buildingCount(actor.buildings?.[id]);if(count>0&&previouslyTracked.has(id))condition[id]=Math.max(0,Number(condition[id]??100)-1);});
    const normalizedMonth=((Math.floor(Number(month)||0)%12)+12)%12;
    const season=Math.floor(normalizedMonth/3), foodYield=[5,6,3,1][season];
    const keys=['gardener','gatherer','builder','healer','scout','rest','cook','artisan','steward','guard','research'];
    let eff=Object.fromEntries(keys.map(k=>[k,0]));
    let activePeople=new Set();
    const activeJobCounts=Object.fromEntries(keys.map(k=>[k,0]));
    let healthShortage=0;
    if(Array.isArray(actor.people)){
      normalizePersonIdentityConflicts(actor);
      actor.people.forEach(p=>{
        if(p.identityConflict)return;
        p.health=clamp(Number(p.health??actor.health??100),0,100);
        p.fatigue=clamp(Number(p.fatigue)||0,0,100);
      });
      const available=actor.people.filter(p=>!p.missionId&&!p.identityConflict);
      const researchLedgerForWork=actor.research&&typeof actor.research==='object'?actor.research:null;
      const hasActiveResearchForWork=!!(researchLedgerForWork&&Array.isArray(researchLedgerForWork.projects)&&researchLedgerForWork.projects.some(project=>project&&project.id===researchLedgerForWork.activeProjectId));
      // Do not reserve a workforce slot or add fatigue for research when no real project is selected.
      const candidates=available.filter(p=>effectiveJob(p)!=='rest'&&(effectiveJob(p)!=='research'||hasActiveResearchForWork)&&canWork(p,effectiveJob(p))).sort((a,b)=>(Number(a.fatigue)||0)-(Number(b.fatigue)||0)||personWorkFactor(b,b.job)-personWorkFactor(a,a.job)||(Number(b.skill)||1)-(Number(a.skill)||1));
      // A village can sustain active work for at most 60% of its residents in one month.
      const totalWorkCap=workforceLimit(actor.pop,actor.people.length);
      const missionWorkers=actor.people.filter(p=>!!p.missionId&&!p.identityConflict).length;
      // Expedition members are already active workers. Count them against the same
      // 60% ceiling so the village does not silently overwork everyone left behind.
      const workCap=Math.max(0,totalWorkCap-missionWorkers);
      activePeople=new Set(candidates.slice(0,workCap));
      activePeople.forEach(p=>{const job=effectiveJob(p);activeJobCounts[job]=(activeJobCounts[job]||0)+1;});
      actor.people.forEach(p=>{
        if(p.identityConflict)return;
        p.fatigue=clamp(Number(p.fatigue)||0,0,100);
        if(p.missionId||!activePeople.has(p))return;
        const j=effectiveJob(p);
        eff[j]=(eff[j]||0)+personWorkFactor(p,j)*fatigueFactor(p.fatigue)*healthFactor(p.health)*illnessWorkFactor(p);
      });
    } else {
      const f=fatigueFactor(actor.fatigue||0);
      Object.keys(jobs||{}).forEach(k=>{eff[k]=(jobs[k]||0)*f;});
    }
    const b=actor.buildings||{};
    // Treat malformed building counts as absent consistently across upkeep,
    // service coverage, production bonuses and storage capacities.
    const coverage=(job,building)=>buildingCount(b[building])>0?clamp((eff[job]||0)/Math.max(1,buildingCount(b[building])),0,1):0;
    const services={
      kitchen:coverage('cook','kitchen'),
      warehouse:coverage('steward','warehouse'),
      workshop:coverage('artisan','workshop'),
      infirmary:coverage('healer','infirmary'),
      watch:coverage('guard','watch')
    };
    // Persist the actual service coverage for downstream monthly systems
    // (notably village threats). Previously threat resolution read serviceLast,
    // but the monthly loop never refreshed it, so guards had no effect.
    actor.serviceLast={...services};
    // Every garden level improves the settlement's food yield by 10%.
    // Keep the faction's existing seasonal specialty inside the same multiplier.
    const gardenBonus=1+buildingCount(b.garden)*.10;
    // The potager improves cultivated harvest only; wild gathering is unaffected.
    let gardenFoodProd=eff.gardener*foodYield;
    if(faction==='girls' && season===0) gardenFoodProd+=eff.gardener*.33;
    gardenFoodProd*=gardenBonus;
    const gatheredFoodProd=eff.gatherer*(season===3?2:1);
    const foodProd=gardenFoodProd+gatheredFoodProd;
    let woodProd=eff.builder*.4+eff.gatherer*.45;
    if(faction==='black') woodProd+=eff.gatherer*.4;
    let fibreProd=eff.gatherer*.25;
    let medProd=eff.healer*.2;
    const upkeep=maintenance(actor);
    const warehouseCount=buildingCount(b.warehouse);
    const warehouseCap=90+30*warehouseCount+15*services.warehouse;
    const woodCap=120+20*warehouseCount;
    const fibreCap=120+20*warehouseCount;
    const toolProd=services.workshop*.25;
    const infirmaryMedicineDemand=Number((.05*services.infirmary).toFixed(3));
    // Never consume a partial dose while granting the full monthly treatment effect.
    const medUse=infirmaryMedicineDemand>0&&(Number(actor.med)||0)>=infirmaryMedicineDemand?infirmaryMedicineDemand:0;
    const foodBalance=(actor.food||0)+foodProd-(actor.pop||0);
    healthShortage=foodBalance<0?Math.min(actor.pop||0,Math.ceil(-foodBalance)):0;
    actor.food=clamp(foodBalance,0,warehouseCap);
    // Keep gross production, upkeep and net resource movements explicit so the
    // monthly ledger can be audited without recomputing or charging upkeep twice.
    const woodNet=woodProd-upkeep.wood;
    const fibreNet=fibreProd-upkeep.fibres;
    actor.wood=clamp((actor.wood||0)+woodNet,0,woodCap);
    actor.fibres=clamp((actor.fibres||0)+fibreNet,0,fibreCap);
    actor.med=clamp((actor.med||0)+medProd-medUse,0,60+20*warehouseCount);
    actor.tools=clamp((actor.tools||0)+toolProd,0,40);
    // Practical knowledge is gained through construction in every settlement;
    // faction differences remain in their existing specialties, not access to learning.
    actor.knowledge=(Number(actor.knowledge)||0)+eff.builder*.25;
    const researchLedger=actor.research&&typeof actor.research==='object'?actor.research:null;
    const activeResearch=researchLedger&&Array.isArray(researchLedger.projects)?researchLedger.projects.find(project=>project&&project.id===researchLedger.activeProjectId):null;
    const researchProgress=activeResearch?(Number(eff.research)||0):0;
    let completedResearchProjectId=null;
    if(activeResearch&&researchProgress>0){
      // Research progress is a bounded percentage. Completing a project is a
      // durable ledger event; it must not keep accumulating past 100% or
      // remain selected as an active workforce sink in later months.
      activeResearch.progress=clamp(Math.max(0,Number(activeResearch.progress)||0)+researchProgress,0,100);
      if(activeResearch.progress>=100){
        activeResearch.progress=100;
        activeResearch.completed=true;
        completedResearchProjectId=activeResearch.id;
        researchLedger.unlocks=Array.isArray(researchLedger.unlocks)?researchLedger.unlocks:[];
        if(!researchLedger.unlocks.some(unlock=>(typeof unlock==='string'?unlock:unlock?.id)===activeResearch.id)){
          researchLedger.unlocks.push({id:activeResearch.id,name:activeResearch.name||activeResearch.title||activeResearch.id});
        }
        researchLedger.activeProjectId=null;
      }
    }
    // Services give modest, visible benefits only when a resident is actually assigned.
    const moraleGain=services.kitchen*.7;
    actor.morale=clamp((actor.morale??70)+moraleGain,0,100);
    const infirmaryHeal=services.infirmary>0&&medUse>0?1.5*services.infirmary:0;
    const naturalHeal=(actor.food||0)>0?.5:0;
    if((actor.food||0)<=0){actor.health=clamp((actor.health??100)-5,0,100);actor.morale=clamp((actor.morale??70)-8,0,100);}
    else {actor.health=clamp((actor.health??100)+naturalHeal+infirmaryHeal,0,100);actor.morale=clamp((actor.morale??70)+((actor.food||0)>10?1:-1),0,100);}
    let peopleTreated=0, treatedPersonId=null, illnessCasesTreated=0, injuriesTreated=0, treatedPatient=null;
    if(Array.isArray(actor.people)){
      // Treatment is allocated to the most urgent eligible resident, prioritizing an active illness or injury.
      // A treated condition advances by two months (one natural month plus one additional
      // month of recovery), while untreated conditions advance by one month below.
      const sorted=actor.people.filter(p=>!p.missionId&&!p.identityConflict&&(Number(p.illnessMonths)>0||Number(p.injuryMonths)>0||Number(p.health??100)<90))
        .sort((a,b)=>((Number(b.illnessMonths)>0||Number(b.injuryMonths)>0)?1:0)-((Number(a.illnessMonths)>0||Number(a.injuryMonths)>0)?1:0)||(a.health??100)-(b.health??100));
      if(infirmaryHeal>0&&sorted.length){
        const patient=sorted[0];treatedPatient=patient;
        patient.health=clamp((patient.health??100)+infirmaryHeal,0,100);
        if(Number(patient.illnessMonths)>0){patient.illnessMonths=Math.max(0,Number(patient.illnessMonths)-2);illnessCasesTreated=1;}
        else if(Number(patient.injuryMonths)>0){patient.injuryMonths=Math.max(0,Number(patient.injuryMonths)-2);injuriesTreated=1;}
        patient.lastTreatmentMonth=actor.monthIndex??null;
        if(patient.illnessMonths===0&&patient.injuryMonths===0&&patient.healthStatus!=='food_stress')patient.healthStatus='recovering';
        treatedPersonId=patient.id??patient.personId??null;peopleTreated=1;
      }
      actor.people.forEach(p=>{
        if(p.identityConflict)return;
        if(healthShortage>0){p.health=clamp((p.health??100)-3,0,100);p.healthStatus='food_stress';}
        else if((actor.food||0)>0&&effectiveJob(p)==='rest'&&!p.missionId){p.health=clamp((p.health??100)+.5,0,100);if(p.healthStatus==='food_stress')p.healthStatus='stable';}
        if(p.injuryMonths>0&&p!==treatedPatient){p.injuryMonths=Math.max(0,p.injuryMonths-1);if(p.injuryMonths>0&&p.healthStatus!=='food_stress')p.healthStatus='injured';else if(p.healthStatus==='injured')p.healthStatus='recovering';}
        if(p.illnessMonths>0&&p!==treatedPatient){p.illnessMonths=Math.max(0,p.illnessMonths-1);if(p.illnessMonths>0){p.health=clamp(p.health-1,0,100);if(p.healthStatus!=='food_stress')p.healthStatus='ill';}else if(p.healthStatus==='ill')p.healthStatus='recovering';}
      });
    }
    actor.security=clamp((actor.security??50)+services.watch*2-.5,0,100);
    if(Array.isArray(actor.people)){
      actor.people.forEach(p=>{
        if(p.identityConflict)return;
        if(p.missionId){p.fatigue=clamp((p.fatigue||0)+4,0,100);return;}
        const active=activePeople.has(p);
        const job=effectiveJob(p);
        const load={gardener:5,gatherer:5,builder:6,healer:3,scout:6,rest:0,cook:3,artisan:5,steward:2,guard:4,research:3}[job]??3;
        // Skilled and job-compatible residents complete the same workload with less fatigue.
        // Normalize against the level-1 baseline so existing baseline fatigue remains unchanged.
        const baselineWorkFactor=JOB_SKILL[job]&&p.skills&&p.skills[JOB_SKILL[job]]!=null?0.95:skillFactor(1);
        const fatigueEfficiency=clamp(personWorkFactor(p,job)/baselineWorkFactor,0.8,1.2);
        const adjustedLoad=load/fatigueEfficiency;
        p.fatigue=clamp((p.fatigue||0)+(active?adjustedLoad:((Number(p.injuryMonths)||0)>0?-4:-7.8)),0,100);
        if(active) p.skill=clamp((p.skill||1)+.01,1,5);
        p.forcedRest=!active&&effectiveJob(p)!=='rest';
      });
      const validFatigueRecords=actor.people.filter(p=>!p.identityConflict);
      actor.fatigue=validFatigueRecords.reduce((s,p)=>s+(p.fatigue||0),0)/Math.max(1,validFatigueRecords.length);
    } else {
      const load=(jobs.gardener||0)*1.5+(jobs.gatherer||0)*1.5+(jobs.builder||0)*2+(jobs.healer||0)+(jobs.scout||0)*2+(jobs.cook||0)+(jobs.artisan||0)*1.5+(jobs.steward||0)*.5+(jobs.guard||0);
      actor.fatigue=clamp((actor.fatigue||0)+load-(jobs.rest||0)*4,0,100);
    }
    if(!Array.isArray(actor.people))Object.keys(jobs||{}).forEach(k=>{activeJobCounts[k]=Math.max(0,Number(jobs[k])||0);});
    return {jobs,effectiveJobs:eff,activeJobCounts,regeneratedBiomeNodes,researchProgress,activeResearchProjectId:activeResearch?.id||null,completedResearchProjectId,foodProd,gardenFoodProd,gardenBonus,foodConsumed:actor.pop||0,woodProd,fibreProd,woodNet,fibreNet,toolProd,upkeep,services,medUse,peopleTreated,treatedPersonId,illnessCasesTreated,injuriesTreated,healthShortage,warehouseCap,woodCap,fibreCap,netFood:foodProd-(actor.pop||0)};
  }
  // Shared housing progress rule: a home needs two actually active builders for each of its two work months.
  // Keep simultaneous narrative events instead of silently discarding every event
  // generated while another decision is awaiting the player's response.
  // Save snapshots are JSON-only by design: no live references, functions or cycles
  // can leak into localStorage. Parsing is guarded so a damaged browser save never
  // crashes the whole game screen. Older saves (without eventQueue) remain valid.
  // Validate persisted workforce reservations before a save is loaded or replaced.
  // Mission team entries are resident indexes, matching the engine's reservation model.
  function auditWorkforceIntegrity(state){
    const issues=[];
    const people=Array.isArray(state?.people)?state.people:[];
    const missions=Array.isArray(state?.missions)?state.missions:[];
    const ids=new Map();
    people.forEach((person,index)=>{
      const identities=[...new Set([person?.id,person?.personId].filter(id=>id!=null&&String(id).trim()!=='').map(String))];
      identities.forEach(identity=>{
        if(ids.has(identity)&&ids.get(identity)!==index){
          issues.push({code:'duplicate_person_identity',personId:identity,index,firstIndex:ids.get(identity)});
        }else if(!ids.has(identity))ids.set(identity,index);
      });
    });
    const missionById=new Map();
    missions.forEach((mission,index)=>{
      if(!mission||mission.id==null)return;
      const id=String(mission.id);
      if(missionById.has(id))issues.push({code:'duplicate_mission_identity',missionId:id,index,firstIndex:missionById.get(id).__index});
      else missionById.set(id,{...mission,__index:index});
    });
    const reservedByPerson=new Map();
    const reservedAnimals=new Map();
    const animals=Array.isArray(state?.animals)?state.animals:[];
    const animalIds=new Map();
    animals.forEach((animal,index)=>{
      const identities=[...new Set([animal?.id,animal?.animalId].filter(value=>value!=null&&String(value).trim()!=='').map(String))];
      const conflicts=new Map();
      identities.forEach(identity=>{
        if(animalIds.has(identity))conflicts.set(identity,animalIds.get(identity));
      });
      if(conflicts.size){
        conflicts.forEach((firstIndex,identity)=>issues.push({code:'duplicate_animal_identity',animalId:identity,index,firstIndex}));
      }
      identities.forEach(identity=>{if(!animalIds.has(identity))animalIds.set(identity,index);});
    });
    missions.forEach(mission=>{
      if(!mission||mission.id==null)return;
      const missionId=String(mission.id);
      (Array.isArray(mission.team)?mission.team:[]).forEach(memberIndex=>{
        if(!Number.isInteger(memberIndex)||memberIndex<0||memberIndex>=people.length){
          issues.push({code:'invalid_mission_member',missionId,memberIndex});return;
        }
        if(reservedByPerson.has(memberIndex)){
          issues.push({code:'double_mission_assignment',personIndex:memberIndex,missions:[reservedByPerson.get(memberIndex),missionId],duplicateWithinMission:reservedByPerson.get(memberIndex)===missionId});
        }else reservedByPerson.set(memberIndex,missionId);
        const personMission=people[memberIndex]?.missionId;
        if(personMission==null)issues.push({code:'missing_person_reservation_link',personIndex:memberIndex,missionId});
        else if(String(personMission)!==missionId)issues.push({code:'mission_id_mismatch',personIndex:memberIndex,personMissionId:String(personMission),missionId});
      });
      if(mission.animalId!=null){
        const animalId=String(mission.animalId);
        if(reservedAnimals.has(animalId)&&reservedAnimals.get(animalId)!==missionId){
          issues.push({code:'double_animal_assignment',animalId,missions:[reservedAnimals.get(animalId),missionId]});
        }else reservedAnimals.set(animalId,missionId);
        if(!animalIds.has(animalId))issues.push({code:'orphan_animal_reservation',animalId,missionId});
        const animalIndex=animalIds.get(animalId);
        const animal=animalIndex===undefined?null:animals[animalIndex];
        if(animal&&animal.missionId==null)issues.push({code:'missing_animal_reservation_link',animalId,missionId});
        else if(animal?.missionId!=null&&String(animal.missionId)!==missionId)issues.push({code:'animal_mission_id_mismatch',animalId,animalMissionId:String(animal.missionId),missionId});
        if(animal?.available===true)issues.push({code:'reserved_animal_available',animalId,missionId});
      }
    });
    animals.forEach((animal,index)=>{
      if(animal?.missionId==null)return;
      const missionId=String(animal.missionId);
      if(!missionById.has(missionId))issues.push({code:'orphan_animal_reservation',animalIndex:index,animalId:animal.id??animal.animalId??null,missionId});
      else if(animal.id!=null||animal.animalId!=null){
        const animalIdentity=animal.id??animal.animalId;
        const matchingMission=missions.find(m=>m&&String(m.id)===missionId);
        if(String(matchingMission?.animalId)!==String(animalIdentity))issues.push({code:'animal_mission_id_mismatch',animalIndex:index,animalId:String(animalIdentity),animalMissionId:missionId,missionAnimalId:matchingMission?.animalId==null?null:String(matchingMission.animalId)});
      }
    });
    people.forEach((person,index)=>{
      if(person?.missionId==null)return;
      const missionId=String(person.missionId);
      if(!missionById.has(missionId))issues.push({code:'orphan_mission_reservation',personIndex:index,missionId});
      else if(!reservedByPerson.has(index))issues.push({code:'orphan_mission_reservation',personIndex:index,missionId});
      else if(reservedByPerson.get(index)!==missionId)issues.push({code:'mission_id_mismatch',personIndex:index,personMissionId:missionId,missionId:reservedByPerson.get(index)});
    });
    return {issues};
  }
  function hasInvalidMissionRecords(state){
    return Array.isArray(state?.missions)&&state.missions.some(mission=>!mission||typeof mission!=='object'||Array.isArray(mission)||mission.id==null||String(mission.id).trim()==='');
  }
  // Repair only unambiguous one-sided reservation links from older save formats.
  // Conflicting links are deliberately left untouched so the integrity audit rejects them.
  function migrateLegacyMissionReservations(state){
    const people=Array.isArray(state?.people)?state.people:[];
    const animals=Array.isArray(state?.animals)?state.animals:[];
    const missions=Array.isArray(state?.missions)?state.missions:[];
    const counts=new Map();
    missions.forEach(m=>{if(m?.id!=null){const id=String(m.id);counts.set(id,(counts.get(id)||0)+1);}});
    const byId=new Map();
    missions.forEach(m=>{if(m?.id!=null&&counts.get(String(m.id))===1)byId.set(String(m.id),m);});
    missions.forEach(m=>{
      if(!m||m.id==null||byId.get(String(m.id))!==m)return;
      if(!Array.isArray(m.team))m.team=[];
      m.team.forEach(index=>{
        if(!Number.isInteger(index)||index<0||index>=people.length)return;
        const person=people[index];
        if(person&&person.missionId==null)person.missionId=String(m.id);
      });
    });
    people.forEach((person,index)=>{
      if(person?.missionId==null)return;
      const mission=byId.get(String(person.missionId));
      if(!mission)return;
      if(!Array.isArray(mission.team))mission.team=[];
      if(!mission.team.includes(index))mission.team.push(index);
    });
    const animalIdentityKeys=animal=>[animal?.id,animal?.animalId].filter(value=>value!=null&&String(value).trim()!=='').map(String);
    missions.forEach(m=>{
      if(!m||m.id==null||m.animalId==null||byId.get(String(m.id))!==m)return;
      const legacyIdentity=String(m.animalId);
      const matches=animals.filter(a=>a&&animalIdentityKeys(a).includes(legacyIdentity));
      if(matches.length!==1)return;
      const animal=matches[0];
      if(animal.missionId==null)animal.missionId=String(m.id);
      if(String(animal.missionId)===String(m.id)){
        const canonicalIdentity=animal.id??animal.animalId;
        if(canonicalIdentity!=null)m.animalId=canonicalIdentity;
        animal.available=false;
      }
    });
    animals.forEach(animal=>{
      if(animal?.missionId==null)return;
      const mission=byId.get(String(animal.missionId));
      const identityKeys=animalIdentityKeys(animal);
      const canonicalIdentity=animal.id??animal.animalId;
      if(!mission||canonicalIdentity==null)return;
      // Never let iteration order choose a winner when a legacy alias belongs
      // to more than one animal record. Ambiguous saves remain invalid for the
      // integrity audit instead of silently moving a reservation.
      const aliasesAreUnique=identityKeys.every(key=>animals.filter(candidate=>candidate&&animalIdentityKeys(candidate).includes(key)).length===1);
      if(!aliasesAreUnique)return;
      if(mission.animalId==null&&!missions.some(other=>other&&other!==mission&&other.animalId!=null&&identityKeys.includes(String(other.animalId))))mission.animalId=canonicalIdentity;
      if(identityKeys.includes(String(mission.animalId))) {
        const matchingAnimals=animals.filter(candidate=>candidate&&animalIdentityKeys(candidate).includes(String(mission.animalId)));
        if(matchingAnimals.length!==1||matchingAnimals[0]!==animal)return;
        mission.animalId=canonicalIdentity;
        animal.available=false;
      }
    });
  }
  // Validate shared projects and their infrastructure before accepting a persisted world.
  function auditSharedProjectIntegrity(state){
    const issues=[];
    const world=state?.sharedWorld;
    if(world==null)return {issues};
    if(typeof world!=='object'||Array.isArray(world))return {issues:[{code:'invalid_shared_world'}]};
    const projects=world.sharedProjects===undefined?[]:world.sharedProjects;
    const infrastructure=world.infrastructure===undefined?[]:world.infrastructure;
    if(!Array.isArray(projects))issues.push({code:'invalid_shared_projects'});
    if(!Array.isArray(infrastructure))issues.push({code:'invalid_shared_infrastructure'});
    if(!Array.isArray(projects)||!Array.isArray(infrastructure))return {issues};
    const projectIds=new Map();
    projects.forEach((project,index)=>{
      if(!project||typeof project!=='object'||Array.isArray(project)){issues.push({code:'invalid_shared_project',index});return;}
      if(project.id==null||String(project.id).trim()===''){issues.push({code:'missing_shared_project_identity',index});return;}
      const id=String(project.id);
      if(projectIds.has(id))issues.push({code:'duplicate_shared_project_identity',projectId:id,index,firstIndex:projectIds.get(id)});
      else projectIds.set(id,index);
      if(!Object.prototype.hasOwnProperty.call(SHARED_PROJECT_TYPES,project.type))issues.push({code:'invalid_shared_project_type',projectId:id,type:project.type});
      if(!FACTIONS.includes(project.playerFaction)||!FACTIONS.includes(project.partnerFaction)||project.playerFaction===project.partnerFaction)issues.push({code:'invalid_shared_project_participants',projectId:id,playerFaction:project.playerFaction,partnerFaction:project.partnerFaction});
      const required=Number(project.required),progress=Number(project.progress);
      if(!Number.isInteger(required)||required<1||!Number.isInteger(progress)||progress<0||progress>required)issues.push({code:'invalid_shared_project_progress',projectId:id,progress:project.progress,required:project.required});
      if(!['active','paused','completed'].includes(project.status))issues.push({code:'invalid_shared_project_status',projectId:id,status:project.status});
      if(project.status==='completed'&&Number.isInteger(required)&&Number.isInteger(progress)&&progress<required)issues.push({code:'completed_shared_project_incomplete',projectId:id,progress,required});
      if(project.status!=='completed'&&Number.isInteger(required)&&Number.isInteger(progress)&&progress>=required)issues.push({code:'uncompleted_shared_project_at_limit',projectId:id,progress,required});
    });
    const infrastructureIds=new Map(), logicalInfrastructure=new Map();
    infrastructure.forEach((item,index)=>{
      if(!item||typeof item!=='object'||Array.isArray(item)){issues.push({code:'invalid_shared_infrastructure_item',index});return;}
      if(item.id!=null){
        const id=String(item.id);
        if(infrastructureIds.has(id))issues.push({code:'duplicate_shared_infrastructure_identity',infrastructureId:id,index,firstIndex:infrastructureIds.get(id)});
        else infrastructureIds.set(id,index);
      }
      const partners=Array.isArray(item.partners)?item.partners.map(String).sort():[];
      if(item.type&&partners.length>=2){
        const key=String(item.type)+'|'+partners.join('|');
        if(logicalInfrastructure.has(key))issues.push({code:'duplicate_shared_infrastructure',type:item.type,partners,index,firstIndex:logicalInfrastructure.get(key)});
        else logicalInfrastructure.set(key,index);
      }
    });
    projects.forEach(project=>{
      if(!project||project.status!=='completed'||!project.type||!project.playerFaction||!project.partnerFaction)return;
      const matches=infrastructure.some(item=>item&&item.type===project.type&&Array.isArray(item.partners)&&item.partners.includes(project.playerFaction)&&item.partners.includes(project.partnerFaction));
      if(!matches)issues.push({code:'completed_shared_project_missing_infrastructure',projectId:String(project.id),type:project.type,partners:[project.playerFaction,project.partnerFaction]});
    });
    return {issues};
  }
  function serializeSaveState(state){
    if(!state||typeof state!=='object'||Array.isArray(state))return {ok:false,reason:'invalid_state'};
    try{
      const serialized=JSON.stringify(state);
      if(typeof serialized!=='string')return {ok:false,reason:'not_serializable'};
      const snapshot=JSON.parse(serialized);
      if(!snapshot||typeof snapshot!=='object'||Array.isArray(snapshot))return {ok:false,reason:'invalid_snapshot'};
      if(snapshot.people!==undefined&&!Array.isArray(snapshot.people))return {ok:false,reason:'invalid_people'};
      if(snapshot.missions!==undefined&&!Array.isArray(snapshot.missions))return {ok:false,reason:'invalid_missions'};
      const hasInvalidMissionTeam=container=>Array.isArray(container?.missions)&&container.missions.some(mission=>mission&&mission.team!==undefined&&!Array.isArray(mission.team));
      if(hasInvalidMissionRecords(snapshot))return {ok:false,reason:'invalid_mission_record'};
      if((snapshot.ai||[]).some(hasInvalidMissionRecords))return {ok:false,reason:'invalid_ai_mission_record'};
      if(hasInvalidMissionTeam(snapshot))return {ok:false,reason:'invalid_mission_team'};
      if((snapshot.ai||[]).some(hasInvalidMissionTeam))return {ok:false,reason:'invalid_ai_mission_team'};
      if(snapshot.ai!==undefined&&!Array.isArray(snapshot.ai))return {ok:false,reason:'invalid_ai'};
      if(snapshot.buildingCondition!==undefined&&(!snapshot.buildingCondition||typeof snapshot.buildingCondition!=='object'||Array.isArray(snapshot.buildingCondition)||Object.values(snapshot.buildingCondition).some(value=>typeof value!=='number'||!Number.isFinite(value)||value<0||value>100)))return {ok:false,reason:'invalid_building_condition'};
      if((snapshot.ai||[]).some(faction=>faction&&faction.buildingCondition!==undefined&&(!faction.buildingCondition||typeof faction.buildingCondition!=='object'||Array.isArray(faction.buildingCondition)||Object.values(faction.buildingCondition).some(value=>typeof value!=='number'||!Number.isFinite(value)||value<0||value>100))))return {ok:false,reason:'invalid_ai_building_condition'};
      const invalidSavedResearch=ledger=>{if(ledger===undefined)return false;if(!ledger||typeof ledger!=='object'||Array.isArray(ledger)||!Array.isArray(ledger.projects)||(ledger.unlocks!==undefined&&!Array.isArray(ledger.unlocks))||(ledger.activeProjectId!==undefined&&ledger.activeProjectId!==null&&typeof ledger.activeProjectId!=='string'))return true;const ids=new Set();const invalidEntry=ledger.projects.some(project=>{if(!project||typeof project!=='object'||Array.isArray(project)||typeof project.id!=='string'||!project.id.trim()||ids.has(project.id)||(project.progress!==undefined&&(typeof project.progress!=='number'||!Number.isFinite(project.progress)||project.progress<0)))return true;ids.add(project.id);return false;});return invalidEntry||(ledger.activeProjectId!=null&&!ids.has(ledger.activeProjectId));};
      if(invalidSavedResearch(snapshot.research))return {ok:false,reason:'invalid_research'};
      if((snapshot.ai||[]).some(faction=>faction&&invalidSavedResearch(faction.research)))return {ok:false,reason:'invalid_ai_research'};
      const workforce=auditWorkforceIntegrity(snapshot);
      if(workforce.issues.length)return {ok:false,reason:'invalid_workforce_reservations',issues:workforce.issues};
      const shared=auditSharedProjectIntegrity(snapshot);
      if(shared.issues.length)return {ok:false,reason:'invalid_shared_project_integrity',issues:shared.issues};
      for(let i=0;i<(snapshot.ai||[]).length;i++){
        const aiWorkforce=auditWorkforceIntegrity(snapshot.ai[i]||{});
        if(aiWorkforce.issues.length)return {ok:false,reason:'invalid_ai_workforce_reservations',factionIndex:i,issues:aiWorkforce.issues};
      }
      return {ok:true,serialized,bytes:typeof Blob!=='undefined'?new Blob([serialized]).size:serialized.length};
    }catch(error){return {ok:false,reason:error?.name==='TypeError'?'not_serializable':'serialization_failed',message:String(error?.message||error)};}
  }
  // Additive V16 save migration: existing buildings start in sound condition.
  // Preserve every explicit condition value; this only fills missing entries.
  function migrateBuildingCondition(state){
    if(!state||typeof state!=='object'||Array.isArray(state))return;
    const buildings=state.buildings&&typeof state.buildings==='object'&&!Array.isArray(state.buildings)?state.buildings:{};
    const condition=state.buildingCondition&&typeof state.buildingCondition==='object'&&!Array.isArray(state.buildingCondition)?state.buildingCondition:{};
    Object.keys(buildings).forEach(id=>{
      // Building levels at 0 mean the structure does not exist yet.
      // Preserve explicit condition records, but initialize only constructed buildings.
      if(Number(buildings[id])>0&&!Object.prototype.hasOwnProperty.call(condition,id))condition[id]=100;
    });
    state.buildingCondition=condition;
  }
  // Additive research ledger scaffold. It is intentionally inert: no costs,
  // durations, progress rates, unlock effects or gameplay bonuses are defined here.
  function migrateResearchState(state){
    if(!state||typeof state!=='object'||Array.isArray(state))return;
    if(state.research===undefined){
      state.research={projects:[],activeProjectId:null,unlocks:[]};
      return;
    }
    const research=state.research;
    if(!research||typeof research!=='object'||Array.isArray(research))return;
    if(!Array.isArray(research.projects))research.projects=[];
    if(research.activeProjectId===undefined)research.activeProjectId=null;
    if(!Array.isArray(research.unlocks))research.unlocks=[];
  }
  function parseSaveState(raw){
    if(typeof raw!=='string'||!raw.trim())return {ok:false,reason:'empty_save'};
    try{
      const state=JSON.parse(raw);
      if(!state||typeof state!=='object'||Array.isArray(state))return {ok:false,reason:'invalid_root'};
      if(state.people!==undefined&&!Array.isArray(state.people))return {ok:false,reason:'invalid_people'};
      if(state.missions!==undefined&&!Array.isArray(state.missions))return {ok:false,reason:'invalid_missions'};
      if(state.ai!==undefined&&!Array.isArray(state.ai))return {ok:false,reason:'invalid_ai'};
      if(state.research!==undefined&&(!state.research||typeof state.research!=='object'||Array.isArray(state.research)|| (state.research.projects!==undefined&&!Array.isArray(state.research.projects)) || (state.research.unlocks!==undefined&&!Array.isArray(state.research.unlocks)) || (state.research.activeProjectId!==undefined&&state.research.activeProjectId!==null&&typeof state.research.activeProjectId!=='string')))return {ok:false,reason:'invalid_research'};
      const invalidResearchProjects=ledger=>{if(!ledger||typeof ledger!=='object')return false;if(!Array.isArray(ledger.projects))return ledger.activeProjectId!=null;const ids=new Set();const invalidEntry=ledger.projects.some(project=>{if(!project||typeof project!=='object'||Array.isArray(project)||typeof project.id!=='string'||!project.id.trim()||ids.has(project.id)||(project.progress!==undefined&&(typeof project.progress!=='number'||!Number.isFinite(project.progress)||project.progress<0)))return true;ids.add(project.id);return false;});return invalidEntry||(ledger.activeProjectId!=null&&!ids.has(ledger.activeProjectId));};
      if(state.research!==undefined&&invalidResearchProjects(state.research))return {ok:false,reason:'invalid_research'};
      if((state.ai||[]).some(faction=>faction&&faction.research!==undefined&&(!faction.research||typeof faction.research!=='object'||Array.isArray(faction.research)||(faction.research.projects!==undefined&&!Array.isArray(faction.research.projects))||(faction.research.unlocks!==undefined&&!Array.isArray(faction.research.unlocks))||(faction.research.activeProjectId!==undefined&&faction.research.activeProjectId!==null&&typeof faction.research.activeProjectId!=='string'))))return {ok:false,reason:'invalid_ai_research'};
      if((state.ai||[]).some(faction=>faction&&faction.research!==undefined&&invalidResearchProjects(faction.research)))return {ok:false,reason:'invalid_ai_research'};

      if(hasInvalidMissionRecords(state))return {ok:false,reason:'invalid_mission_record'};
      if((state.ai||[]).some(hasInvalidMissionRecords))return {ok:false,reason:'invalid_ai_mission_record'};
      const hasInvalidMissionTeam=container=>Array.isArray(container?.missions)&&container.missions.some(mission=>mission&&mission.team!==undefined&&!Array.isArray(mission.team));
      if(hasInvalidMissionTeam(state))return {ok:false,reason:'invalid_mission_team'};
      if((state.ai||[]).some(hasInvalidMissionTeam))return {ok:false,reason:'invalid_ai_mission_team'};
      if(state.buildingCondition!==undefined&&(!state.buildingCondition||typeof state.buildingCondition!=='object'||Array.isArray(state.buildingCondition)||Object.values(state.buildingCondition).some(value=>typeof value!=='number'||!Number.isFinite(value)||value<0||value>100)))return {ok:false,reason:'invalid_building_condition'};
      if((state.ai||[]).some(faction=>faction&&faction.buildingCondition!==undefined&&(!faction.buildingCondition||typeof faction.buildingCondition!=='object'||Array.isArray(faction.buildingCondition)||Object.values(faction.buildingCondition).some(value=>typeof value!=='number'||!Number.isFinite(value)||value<0||value>100))))return {ok:false,reason:'invalid_ai_building_condition'};
      migrateResearchState(state);
      (state.ai||[]).forEach(migrateResearchState);
      migrateBuildingCondition(state);
      (state.ai||[]).forEach(migrateBuildingCondition);
      // Additive migration defaults. The UI loader still performs its existing
      // detailed normalization of residents, factions, routes and shared-world data.
      if(!Array.isArray(state.eventQueue))state.eventQueue=[];
      if(!state.pendingEvent&&state.eventQueue.length)state.pendingEvent=state.eventQueue.shift();
      if(!Array.isArray(state.missions))state.missions=[];
      migrateLegacyMissionReservations(state);
      (state.ai||[]).forEach(faction=>migrateLegacyMissionReservations(faction||{}));
      const workforce=auditWorkforceIntegrity(state);
      if(workforce.issues.length)return {ok:false,reason:'invalid_workforce_reservations',issues:workforce.issues};
      const shared=auditSharedProjectIntegrity(state);
      if(shared.issues.length)return {ok:false,reason:'invalid_shared_project_integrity',issues:shared.issues};
      for(let i=0;i<(state.ai||[]).length;i++){
        const aiWorkforce=auditWorkforceIntegrity(state.ai[i]||{});
        if(aiWorkforce.issues.length)return {ok:false,reason:'invalid_ai_workforce_reservations',factionIndex:i,issues:aiWorkforce.issues};
      }
      return {ok:true,state};
    }catch(error){return {ok:false,reason:'invalid_json',message:String(error?.message||error)};}
  }
  // Storage access is isolated from gameplay so privacy settings, quota limits or
  // browser security policies produce a recoverable result instead of an uncaught UI error.
  function readSaveFromStorage(storageSource,key='smurfPrototypeSave'){
    try{
      const storage=typeof storageSource==='function'?storageSource():storageSource;
      if(!storage||typeof storage.getItem!=='function')return {ok:false,reason:'storage_unavailable'};
      const raw=storage.getItem(key);
      if(raw===null)return {ok:false,reason:'no_save'};
      return parseSaveState(raw);
    }catch(error){
      return {ok:false,reason:error?.name==='SecurityError'?'storage_denied':'storage_read_failed',message:String(error?.message||error)};
    }
  }
  function writeSaveToStorage(storageSource,state,key='smurfPrototypeSave'){
    const snapshot=serializeSaveState(state);
    if(!snapshot.ok)return snapshot;
    try{
      const storage=typeof storageSource==='function'?storageSource():storageSource;
      if(!storage||typeof storage.setItem!=='function')return {ok:false,reason:'storage_unavailable'};
      storage.setItem(key,snapshot.serialized);
      return {ok:true,bytes:snapshot.bytes};
    }catch(error){
      const quota=error?.name==='QuotaExceededError'||error?.name==='NS_ERROR_DOM_QUOTA_REACHED';
      const denied=error?.name==='SecurityError';
      return {ok:false,reason:quota?'storage_quota':denied?'storage_denied':'storage_write_failed',message:String(error?.message||error)};
    }
  }
  function queuePendingEvent(state,event){
    if(!state||!event)return {queued:false,reason:'invalid_event'};
    state.eventQueue=Array.isArray(state.eventQueue)?state.eventQueue:[];
    if(!state.pendingEvent){state.pendingEvent=event;return {queued:true,active:true,queuedCount:state.eventQueue.length};}
    state.eventQueue.push(event);
    return {queued:true,active:false,queuedCount:state.eventQueue.length};
  }
  function completePendingEvent(state){
    if(!state)return null;
    state.eventQueue=Array.isArray(state.eventQueue)?state.eventQueue:[];
    state.pendingEvent=state.eventQueue.shift()||null;
    return state.pendingEvent;
  }
  function addResident(actor,resident={}){
    if(!actor||typeof actor!=='object')return {ok:false,reason:'invalid_village'};
    actor.people=Array.isArray(actor.people)?actor.people:[];
    const capacity=Math.max(0,Number(actor.houses||0)*2);
    const population=Math.max(Number(actor.pop)||0,actor.people.length);
    if(population>=capacity)return {ok:false,reason:'housing_full',capacity,population};
    const base=String(resident.id??`${actor.faction||'village'}-new-${Number(actor.monthIndex)||0}`);
    let id=base, suffix=2;
    const ids=new Set(actor.people.map(p=>p.id??p.personId).filter(id=>id!=null&&id!=='').map(String));
    while(ids.has(id))id=`${base}-${suffix++}`;
    const faction=actor.faction||'blue';
    const factionEmoji={blue:'🧢',black:'🌑',girls:'🌸'}[faction]||'🧢';
    const person={
      id,name:resident.name||`Nouvel habitant ${actor.people.length+1}`,
      role:resident.role||'newcomer',job:'rest',emoji:resident.emoji||factionEmoji,
      origin:resident.origin||'adaptation_univers_jeu',
      skill:Math.max(1,Math.min(5,Number(resident.skill)||1)),fatigue:0,
      health:100,healthStatus:'stable',traits:[],skills:{},
      arrivalMonth:Number(resident.arrivalMonth??actor.monthIndex)||0
    };
    actor.people.push(person);
    actor.pop=population+1;
    return {ok:true,person,population:actor.pop,capacity};
  }
  function populationFoodSafetyThreshold(actor,population){
    const animals=Array.isArray(actor?.animals)?actor.animals:[];
    const identityCounts=new Map();
    const identityKeys=animal=>[...new Set([animal?.id,animal?.animalId].filter(id=>id!=null&&String(id).trim()!=='').map(String))];
    animals.forEach(animal=>identityKeys(animal).forEach(id=>identityCounts.set(id,(identityCounts.get(id)||0)+1)));
    const animalDemand=animals.filter(animal=>
      animal&&!animal.missionId&&!animal.identityConflict&&!identityKeys(animal).some(id=>identityCounts.get(id)>1)
    ).reduce((sum,animal)=>sum+(ANIMAL_SPECIES[animal.species||animal.type]?.food??.5),0);
    return population*1.5+animalDemand*6;
  }
  function processPopulationGrowth(actor,monthNumber,resident={},options={}){
    if(!actor||typeof actor!=='object')return {ok:false,reason:'invalid_village'};
    const month=typeof monthNumber==='number'?monthNumber:
      (typeof monthNumber==='string'&&/^\d+$/.test(monthNumber.trim())?Number(monthNumber.trim()):NaN);
    if(!Number.isSafeInteger(month)||month<1)return {ok:false,reason:'invalid_month'};
    const population=Math.max(Number(actor.pop)||0,Array.isArray(actor.people)?actor.people.length:0);
    if(population>=25){actor.pendingPopulationArrival=false;return {ok:false,reason:'population_limit',population,limit:25};}
    const due=month%24===0;
    if(!due&&!actor.pendingPopulationArrival)return {ok:false,reason:'not_due',population};
    actor.pendingPopulationArrival=true;
    const capacity=Math.max(0,Number(actor.houses||0)*2);
    if(population>=capacity)return {ok:false,reason:'housing_full',pending:true,population,capacity};
    if(options.requireFoodReserve===true){
      const required=populationFoodSafetyThreshold(actor,population);
      const available=Number(actor.food)||0;
      if(!Number.isFinite(available)||available<required)
        return {ok:false,reason:'food_reserve',pending:true,population,required,available};
    }
    const arrival=addResident(actor,{...resident,arrivalMonth:month,id:resident.id??`${actor.faction||'village'}-arrival-${month}`});
    if(!arrival.ok)return {...arrival,pending:true};
    actor.pendingPopulationArrival=false;
    return {...arrival,month,pending:false};
  }
    // Each resident keeps at most three memories of events they actually participated in.
  const RESIDENT_MEMORY_LIMIT=3;
  const RESIDENT_MEMORY_TYPES=new Set(['rescue','expedition','festival','discovery','help_received','promise_kept','conflict_resolved']);
  const RESIDENT_MEMORY_IMPORTANCE={rescue:5,help_received:4,promise_kept:4,conflict_resolved:4,discovery:3,expedition:3,festival:2};
  function recordResidentMemory(actor,residentIds,event){
    if(!actor||!Array.isArray(actor.people))return {ok:false,reason:'invalid_village'};
    if(!event||typeof event!=='object'||!RESIDENT_MEMORY_TYPES.has(event.type))return {ok:false,reason:'invalid_event_type'};
    const eventId=String(event.id??'').trim(),title=String(event.title??'').trim(),summary=String(event.summary??'').trim();
    const monthIndex=Number(event.monthIndex);
    if(!eventId||!title||!summary||!Number.isInteger(monthIndex)||monthIndex<1)return {ok:false,reason:'incomplete_event'};
    const ids=[...new Set((Array.isArray(residentIds)?residentIds:[residentIds]).filter(id=>id!=null&&String(id).trim()!=='').map(id=>String(id).trim()))];
    if(!ids.length)return {ok:false,reason:'no_participants'};
    const participants=actor.people.filter(p=>p&&!p.identityConflict&&ids.includes(String(p.id??p.personId)));
    if(participants.length!==ids.length)return {ok:false,reason:'participant_not_found'};
    const memory={id:eventId,type:event.type,title,summary,monthIndex,importance:RESIDENT_MEMORY_IMPORTANCE[event.type]};
    participants.forEach(person=>{
      const memories=Array.isArray(person.memories)?person.memories.filter(m=>m&&m.id!==eventId):[];
      memories.push(memory);
      memories.sort((a,b)=>(Number(b.importance)||0)-(Number(a.importance)||0)||(Number(b.monthIndex)||0)-(Number(a.monthIndex)||0));
      person.memories=memories.slice(0,RESIDENT_MEMORY_LIMIT);
    });
    return {ok:true,recordedFor:participants.length,memory,limit:RESIDENT_MEMORY_LIMIT};
  }
  function residentMemoryDialogue(person){
    const memories=Array.isArray(person?.memories)?person.memories:[];
    const memory=memories.filter(m=>m&&RESIDENT_MEMORY_TYPES.has(m.type)).sort((a,b)=>(Number(b.importance)||0)-(Number(a.importance)||0)||(Number(b.monthIndex)||0)-(Number(a.monthIndex)||0))[0];
    if(!memory)return null;
    const lines={rescue:'Je me souviens de ce sauvetage : je n’oublierai pas ceux qui m’ont aidé.',expedition:'Cette expédition m’a appris à rester attentif dans la forêt.',festival:'Je repense avec joie à cette fête du village.',discovery:'Cette découverte m’a vraiment marqué.',help_received:'Je n’ai pas oublié l’aide que j’ai reçue.',promise_kept:'Une promesse tenue, ça compte énormément pour moi.',conflict_resolved:'Je suis heureux que nous ayons réussi à régler ce conflit.'};
    return lines[memory.type]||null;
  }
  function normalizeSavedResidents(state){
    if(!state||typeof state!=='object'||Array.isArray(state))return [];
    const faction=['blue','black','girls'].includes(state.faction)?state.faction:'blue';
    state.people=(Array.isArray(state.people)?state.people:[]).map((person,index)=>({
      ...person,
      id:person.id||person.personId||`${faction}-${index+1}`,
      health:Number(person.health??100),
      fatigue:Number(person.fatigue)||0,
      healthStatus:person.healthStatus||'stable',
      traits:Array.isArray(person.traits)?person.traits:[],
      memories:(Array.isArray(person.memories)?person.memories.filter(m=>m&&typeof m==='object'&&RESIDENT_MEMORY_TYPES.has(m.type)&&String(m.id??'').trim()&&String(m.title??'').trim()&&String(m.summary??'').trim()&&Number.isInteger(Number(m.monthIndex))&&Number(m.monthIndex)>=1).map(m=>({...m,monthIndex:Number(m.monthIndex),importance:RESIDENT_MEMORY_IMPORTANCE[m.type]})):[]).sort((a,b)=>b.importance-a.importance||b.monthIndex-a.monthIndex).slice(0,RESIDENT_MEMORY_LIMIT)
    }));
    return state.people;
  }
  function applyWeatherImpact(actor,weather='calm',random=Math.random){
    if(!actor||!['calm','rain','storm','snow'].includes(weather))return {applied:false,reason:'invalid_weather'};
    if(weather!=='storm')return {applied:true,weather,stockLoss:{wood:0,fibres:0},fatigueAdded:0,moraleLoss:0,guarded:false};
    const rnd=typeof random==='function'?random:()=>0.5;
    const guardCoverage=clamp(Number(actor.serviceLast?.watch)||0,0,1);
    const guarded=guardCoverage>=0.5;
    const woodBase=1+Math.floor(clamp(rnd(),0,0.999999)*3);
    const fibreBase=Math.floor(clamp(rnd(),0,0.999999)*3);
    const woodLoss=Math.max(0,woodBase-(guarded?1:0));
    const fibreLoss=Math.max(0,fibreBase-(guarded?1:0));
    actor.wood=Math.max(0,(Number(actor.wood)||0)-woodLoss);
    actor.fibres=Math.max(0,(Number(actor.fibres)||0)-fibreLoss);
    let fatigueAdded=0;
    if(Array.isArray(actor.people)){
      actor.people.forEach(person=>{
        if(person.missionId||person.forcedRest||effectiveJob(person)==='rest')return;
        const addition=guarded?1:2;
        person.fatigue=clamp((Number(person.fatigue)||0)+addition,0,100);
        fatigueAdded+=addition;
      });
    }else{
      actor.fatigue=clamp((Number(actor.fatigue)||0)+(guarded?1:2),0,100);
      fatigueAdded=guarded?1:2;
    }
    const moraleLoss=guarded?1:2;
    actor.morale=clamp((Number(actor.morale??70)||0)-moraleLoss,0,100);
    actor.lastWeatherImpact={weather,woodLoss,fibreLoss,fatigueAdded,moraleLoss,guarded};
    return {applied:true,weather,stockLoss:{wood:woodLoss,fibres:fibreLoss},fatigueAdded,moraleLoss,guarded};
  }
  function advanceHouseConstruction(actor,activeBuilders=0){
    if(!actor?.construction)return {advanced:false,completed:false,reason:'no_construction'};
    if((Number(activeBuilders)||0)<2)return {advanced:false,completed:false,reason:'builders_required',activeBuilders:Number(activeBuilders)||0,remaining:actor.construction.remaining};
    actor.construction.remaining=Math.max(0,(Number(actor.construction.remaining)||0)-1);
    if(actor.construction.remaining===0){actor.houses=(Number(actor.houses)||0)+1;actor.construction=null;return {advanced:true,completed:true,houses:actor.houses,capacity:actor.houses*2};}
    return {advanced:true,completed:false,remaining:actor.construction.remaining};
  }

  // Single source of truth for player and AI building recipes and construction time.
  const AI_BUILDING_PLANS={
    house:{name:'Maison champignon',wood:8,stone:0,fibres:4,duration:2,builders:2},
    garden:{name:'Potager',wood:5,stone:0,fibres:2,duration:2,builders:1},
    workshop:{name:'Atelier',wood:8,stone:4,fibres:0,duration:3,builders:1},
    infirmary:{name:'Infirmerie',wood:7,stone:0,fibres:3,duration:3,builders:1},
    watch:{name:'Tour de guet',wood:6,stone:5,fibres:0,duration:2,builders:1}
  };
  const BUILDING_RECIPES=AI_BUILDING_PLANS;
  function quarantineUnknownAIConstruction(actor){
    const construction=actor?.construction;
    if(!construction||AI_BUILDING_PLANS[construction.id])return false;
    actor.constructionIssues=Array.isArray(actor.constructionIssues)?actor.constructionIssues:[];
    actor.constructionIssues.push({...construction,reason:'invalid_building'});
    actor.construction=null;
    return true;
  }
  function startAIConstruction(actor){
    if(!actor||typeof actor!=='object')return {started:false,reason:'invalid_actor'};
    if(actor.construction)return {started:false,reason:'construction_active'};
    const pop=Math.max(0,Number(actor.pop)||0), houses=Math.max(0,Number(actor.houses)||0);
    const people=Array.isArray(actor.people)?actor.people:[];
    normalizePersonIdentityConflicts(actor);
    // Only residents currently present can benefit from a village infirmary.
    // Mission members and quarantined duplicate identities must not trigger construction.
    const medicalNeed=(Number(actor.health??100)<85)||people.some(p=>
      !p.missionId&&!p.identityConflict&&
      (Number(p.health??100)<75||Number(p.illnessMonths)>0||Number(p.injuryMonths)>0));
    const candidates=[];
    if(!(actor.buildings?.infirmary>0)&&medicalNeed)candidates.push('infirmary');
    if(!(actor.buildings?.workshop>0)&&(Number(actor.tools)||0)<8)candidates.push('workshop');
    if(!(actor.buildings?.watch>0)&&(Number(actor.security??50)<40))candidates.push('watch');
    // Match the existing workforce food reserve: invest in a garden when recurring food demand is not covered.
    const animals=Array.isArray(actor.animals)?actor.animals:[];
    const animalIdentityCounts=new Map();
    const animalIdentityKeys=animal=>[...new Set([animal?.id,animal?.animalId].filter(id=>id!=null&&String(id).trim()!=='').map(String))];
    animals.forEach(animal=>animalIdentityKeys(animal).forEach(id=>animalIdentityCounts.set(id,(animalIdentityCounts.get(id)||0)+1)));
    const animalFoodDemand=animals.filter(animal=>
      animal&&!animal.missionId&&!animal.identityConflict&&!animalIdentityKeys(animal).some(id=>animalIdentityCounts.get(id)>1)
    ).reduce((sum,animal)=>sum+(ANIMAL_SPECIES[animal.species||animal.type]?.food??.5),0);
    const foodSafetyThreshold=pop*1.5+animalFoodDemand*6;
    const foodShortage=(Number(actor.food)||0)<foodSafetyThreshold;
    if(foodShortage)candidates.push('garden');
    if(pop>=houses*2&&Number(actor.food||0)>30)candidates.push('house');
    for(const id of candidates){
      const plan=AI_BUILDING_PLANS[id];
      if(!plan||Object.entries({wood:plan.wood,stone:plan.stone,fibres:plan.fibres})
        .some(([key,cost])=>(Number(actor[key])||0)<cost))continue;
      actor.wood=Math.max(0,(Number(actor.wood)||0)-plan.wood);
      actor.stone=Math.max(0,(Number(actor.stone)||0)-plan.stone);
      actor.fibres=Math.max(0,(Number(actor.fibres)||0)-plan.fibres);
      actor.construction={id,name:plan.name,remaining:plan.duration,total:plan.duration};
      return {started:true,id,name:plan.name,cost:{wood:plan.wood,stone:plan.stone,fibres:plan.fibres},duration:plan.duration,builders:plan.builders};
    }
    return {started:false,reason:candidates.length?'resources':'no_need'};
  }
  function advanceAIConstruction(actor,activeBuilders=0){
    const c=actor?.construction;
    if(!c)return {advanced:false,completed:false,reason:'no_construction'};
    const plan=AI_BUILDING_PLANS[c.id];
    if(!plan){
      const quarantined=quarantineUnknownAIConstruction(actor);
      return {advanced:false,completed:false,reason:'unknown_building',...(quarantined?{quarantined:true}:{})};
    }
    const builders=Math.max(0,Number(activeBuilders)||0);
    if(builders<plan.builders)return {advanced:false,completed:false,reason:'builders_required',required:plan.builders,activeBuilders:builders,remaining:c.remaining};
    c.remaining=Math.max(0,(Number(c.remaining)||0)-1);
    if(c.remaining>0)return {advanced:true,completed:false,remaining:c.remaining,id:c.id};
    if(c.id==='house')actor.houses=(Number(actor.houses)||0)+1;
    else {
      actor.buildings=actor.buildings||{};
      actor.buildings[c.id]=c.id==='garden'?(Number(actor.buildings[c.id])||0)+1:1;
      // A completed structure enters play in sound condition immediately,
      // matching save migration and monthly initialization without overwriting
      // an explicit condition record already present in legacy state.
      const condition=actor.buildingCondition&&typeof actor.buildingCondition==='object'&&!Array.isArray(actor.buildingCondition)?actor.buildingCondition:{};
      if(!Object.prototype.hasOwnProperty.call(condition,c.id))condition[c.id]=100;
      actor.buildingCondition=condition;
    }
    actor.construction=null;
    return {advanced:true,completed:true,id:c.id,name:plan.name};
  }
  function availableExpeditionScouts(actor){
    const people=Array.isArray(actor?.people)?actor.people:[];
    normalizePersonIdentityConflicts(actor);
    return people.map((p,index)=>({...p,index}))
      .filter(p=>!p.missionId&&!p.identityConflict&&p.job==='scout'&&canWork(p,'scout'));
  }
  function suggestFoodReassignments(actor,month=0){
    const people=Array.isArray(actor?.people)?actor.people:[];
    const season=((Number(month)||0)%12+12)%12;
    const preferred=season>=3&&season<9?'gardener':'gatherer';
    return people.filter(p=>p&&!p.missionId&&!p.identityConflict&&effectiveJob(p)==='rest'&&canWork(p,preferred))
      .map(p=>({personId:p.id??p.personId??null,name:p.name||'Habitant',currentJob:'rest',suggestedJob:preferred,reason:'food_shortage'}));
  }
  function reserveMissionTeam(actor,mission){
    if(!actor||!Array.isArray(actor.people)||!mission||mission.id==null||!Array.isArray(mission.team)||mission.team.length===0)return {ok:false,reason:'invalid_mission'};
    const indexes=mission.team.map(Number);
    if(indexes.some((n,i)=>!Number.isInteger(n)||n<0||n>=actor.people.length||indexes.indexOf(n)!==i))return {ok:false,reason:'invalid_team'};
    const alreadyOnMission=actor.people.filter(p=>!!p.missionId&&!p.identityConflict).length;
    const workCap=Math.max(0,workforceLimit(actor.pop,actor.people.length));
    if(alreadyOnMission+indexes.length>workCap)return {ok:false,reason:'mission_work_cap',workCap,alreadyOnMission};
    const selected=indexes.map(i=>actor.people[i]);
    const identityCounts=new Map();actor.people.forEach(p=>{const id=p?.id??p?.personId;if(id!=null&&String(id).trim()!=='')identityCounts.set(String(id),(identityCounts.get(String(id))||0)+1);});
    if(selected.some(p=>{const id=p?.id??p?.personId;return !p||p.identityConflict||p.missionId||effectiveJob(p)!=='scout'||!canWork(p,'scout')||(id!=null&&(identityCounts.get(String(id))||0)>1);}))return {ok:false,reason:'unavailable_team_member',workCap,alreadyOnMission};
    if((actor.missions||[]).some(m=>m&&String(m.id)===String(mission.id)))return {ok:false,reason:'duplicate_mission'};
    selected.forEach(p=>{p.missionId=String(mission.id);});
    mission.team=indexes;
    return {ok:true,mission,team:selected,workCap,alreadyOnMission};
  }
  function allocateAI(actor){
    const people=actor.people||(actor.people=[]);
    normalizePersonIdentityConflicts(actor);
    const pool=people.filter(p=>!p.missionId&&!p.identityConflict);
    // Quarantined duplicate identities must not retain stale jobs or appear in AI job totals.
    people.filter(p=>p.identityConflict).forEach(p=>p.job='rest');
    pool.forEach(p=>p.job='rest');
    const totalWorkCap=workforceLimit(actor.pop,people.length);
    const missionWorkers=people.filter(p=>!!p.missionId&&!p.identityConflict).length;
    const maxWork=Math.max(0,totalWorkCap-missionWorkers);
    let used=0;
    const take=(count,job)=>{
      const n=Math.max(0,Math.min(count,maxWork-used,pool.length));
      pool.sort((a,b)=>(Number(a.fatigue)||0)-(Number(b.fatigue)||0)||((b.role===job?1:0)-(a.role===job?1:0))||personWorkFactor(b,job)-personWorkFactor(a,job)||(Number(b.skill)||1)-(Number(a.skill)||1)||(reserveHealer?0:(Number(b.health??100)-Number(a.health??100))));
      const eligible=pool.filter(p=>canWork(p,job));
      const chosen=eligible.slice(0,n);
      chosen.forEach(p=>{p.job=job;pool.splice(pool.indexOf(p),1);});used+=chosen.length;
    };
    const medicalNeed=(actor.health??100)<85||people.some(p=>!p.missionId&&!p.identityConflict&&((Number(p.health??100)<90)||(Number(p.illnessMonths)||0)>0||(Number(p.injuryMonths)||0)>0));
    const hasInfirmary=(actor.buildings?.infirmary||0)>0;
    // Reserve one workforce slot only when a resident currently in the village can receive monthly care.
    // Residents away on missions are excluded by the treatment phase and must not consume this slot.
    // During active medical recovery, preserve the established allocation order; health must not reshuffle scarce healer/food roles.
    const reserveHealer=medicalNeed&&hasInfirmary;
    const population=actor.pop||people.length;
    let gardenerTarget=Math.ceil(population*.25);
    let gathererTarget=Math.ceil(population*.20);
    // During house construction, reserve two active builder places within the shared 60% cap.
    if(actor.construction)gathererTarget=Math.max(1,gathererTarget-1);
    const woodStock=Number(actor.wood)||0;
    // Resource-aware maintenance: blue/girls villages need two builders when
    // timber falls below a safe reserve; black gatherers already collect extra wood.
    // A low food reserve temporarily takes precedence over the second builder.
    let builderTarget=0;
    if(actor.construction)builderTarget=2;
    else if(actor.faction==='black'&&woodStock<Math.max(18,population*1.2))builderTarget=1;
    else if(actor.faction!=='black'&&woodStock<Math.max(30,population*2.5))builderTarget=2;
    const animalRecords=Array.isArray(actor.animals)?actor.animals:[];
    const animalIdentityCounts=new Map();
    const animalIdentityKeys=animal=>[...new Set([animal?.id,animal?.animalId].filter(id=>id!=null&&String(id).trim()!=='').map(String))];
    animalRecords.forEach(animal=>animalIdentityKeys(animal).forEach(id=>animalIdentityCounts.set(id,(animalIdentityCounts.get(id)||0)+1)));
    const animalFoodDemand=animalRecords.filter(animal=>
      !animal?.missionId&&!animal?.identityConflict&&!animalIdentityKeys(animal).some(id=>animalIdentityCounts.get(id)>1)
    ).reduce((sum,animal)=>sum+(ANIMAL_SPECIES[animal?.species||animal?.type]?.food??.5),0);
    // Companions are a real recurring food obligation. Trigger food protection early
    // enough to build a reserve before winter instead of waiting for a shortage.
    const foodSafetyThreshold=population*1.5+animalFoodDemand*6;
    const researchReady=!!(actor.research?.activeProjectId&&Array.isArray(actor.research.projects)&&actor.research.projects.some(project=>project&&project.id===actor.research.activeProjectId)&&Number(actor.food||0)>=foodSafetyThreshold&&woodStock>=Math.max(12,population*.8));
    // Research uses a real workforce slot; when reserves are safe, trade one gatherer slot for it.
    if(researchReady)gathererTarget=Math.max(1,gathererTarget-1);
    if((Number(actor.food)||0)<foodSafetyThreshold){gardenerTarget+=1;builderTarget=Math.min(builderTarget,1);}
    // Care has strict priority, including settlements whose 60% cap is a single slot.
    if(reserveHealer)take(1,'healer');
    // Do not steal a food-production slot to staff the healer: the 60% cap
    // will naturally drop the lowest-priority secondary job instead.
    take(gardenerTarget,'gardener');
    take(gathererTarget,'gatherer');
    if(builderTarget)take(builderTarget,'builder');
    // Once food and timber reserves are safe, protect the selected research slot
    // before optional security/workshop/kitchen staffing can consume the cap.
    if(researchReady)take(1,'research');
    if((actor.security??50)<75)take(1,'guard');
    else if((actor.buildings?.warehouse||0)>0)take(1,'steward');
    // Keep established guard priority; then staff a built workshop when the tools ledger exists and needs replenishment.
    if(Object.prototype.hasOwnProperty.call(actor,'tools')&&(actor.buildings?.workshop||0)>0&&(Number(actor.tools)||0)<40)take(1,'artisan');
    // Autumn is known before AI workforce allocation. When blue/girls timber
    // is below its existing safety threshold and food is secure, move one
    // gatherer to guard so the coming seasonal storms are less damaging.
    const monthOfYear=((Math.max(1,Math.floor(Number(actor.monthIndex)||1))-1)%12);
    const autumnMonth=monthOfYear>=6&&monthOfYear<9;
    if(actor.faction!=='black'&&autumnMonth&&woodStock<Math.max(30,population*2.5)&&
      (actor.security??50)<75&&(Number(actor.food)||0)>=foodSafetyThreshold&&
      !people.some(p=>!p.missionId&&!p.identityConflict&&p.job==='guard')){
      const guardCandidate=people.filter(p=>!p.missionId&&!p.identityConflict&&p.job==='gatherer')
        .sort((a,b)=>(Number(b.fatigue)||0)-(Number(a.fatigue)||0))[0];
      if(guardCandidate)guardCandidate.job='guard';
    }
    if((actor.buildings?.kitchen||0)>0)take(1,'cook');
    // In calm months, healer staffing still responds to aggregate health as before.
    if(!reserveHealer&&(actor.health??100)<85)take(1,'healer');
    const jobs={};people.filter(p=>!p.missionId&&!p.identityConflict).forEach(p=>jobs[p.job]=(jobs[p.job]||0)+1);
    return jobs;
  }
  function travelRisk(mission, context={}){
    const terrain={meadow:.045,forest:.075,deep:.12,marsh:.16,cave:.18,river:.11}[mission.terrain||mission.nodeId]??.09;
    const weather={calm:0,rain:.035,storm:.10,snow:.075}[context.weather||'calm']??0;
    const skill=clamp(Number(context.scoutSkill)||1,1,5);
    const fatigue=clamp(Number(context.teamFatigue)||0,0,100);
    return clamp(terrain+weather-(skill-1)*.012+fatigue*.0007,.02,.38);
  }
  function resolveTravelMonth(mission, context={}, random=Math.random){
    const risk=travelRisk(mission,context);
    const roll=random();
    if(roll>=risk)return {risk,incident:null,delay:0,fatigue:0,injury:0};
    const kind=random();
    if(kind<.45)return {risk,incident:'detour',delay:1,fatigue:5,injury:0};
    if(kind<.82)return {risk,incident:'fatigue',delay:0,fatigue:9,injury:0};
    return {risk,incident:'minor_injury',delay:0,fatigue:4,injury:8};
  }
  function threatChance(security){return clamp(.13-clamp(Number(security)||0,0,100)*.001,.025,.13);}
  function resolveVillageThreat(actor, random=Math.random){
    const chance=threatChance(actor.security);
    if(random()>=chance)return {threat:false,chance,loss:null};
    const guardCoverage=clamp(Number(actor.serviceLast?.watch)||0,0,1);
    const severity=random();
    if(severity<.45){
      const loss=guardCoverage>.5?1:3;
      actor.food=Math.max(0,(actor.food||0)-loss);
      actor.morale=clamp((actor.morale??70)-(guardCoverage>.5?1:4),0,100);
      return {threat:true,chance,loss:'food',amount:loss,guarded:guardCoverage>.5};
    }
    if(severity<.8){
      const loss=guardCoverage>.5?1:2;
      actor.wood=Math.max(0,(actor.wood||0)-loss);
      return {threat:true,chance,loss:'wood',amount:loss,guarded:guardCoverage>.5};
    }
    const damage=guardCoverage>.5?2:6;
    actor.health=clamp((actor.health??100)-damage,0,100);
    actor.morale=clamp((actor.morale??70)-2,0,100);
    return {threat:true,chance,loss:'health',amount:damage,guarded:guardCoverage>.5};
  }
  function expeditionDecisionOptions(mission, actor){
    const type=mission.pendingDecision?.incident;
    if(type==='detour') return [
      {id:'safe_detour',label:'Prendre le détour sûr',description:'+1 mois, +2 fatigue par éclaireur. Aucun dégât supplémentaire.',delay:1,fatigue:2},
      {id:'press_on',label:'Continuer tout droit',description:'Pas de retard, mais +7 fatigue par éclaireur.',delay:0,fatigue:7},
      {id:'retreat',label:'Revenir au village',description:'+1 mois de retour. La mission ne rapportera pas de ressources.',delay:1,fatigue:1,retreat:true}
    ];
    if(type==='fatigue') return [
      {id:'rest',label:'Faire une pause',description:'+1 mois, −5 fatigue par éclaireur.',delay:1,fatigue:-5},
      {id:'press_on',label:'Poursuivre la mission',description: 'Pas de retard, +9 fatigue par éclaireur.',delay:0,fatigue:9},
      {id:'retreat',label:'Rentrer immédiatement',description:'+1 mois de retour, sans récolte.',delay:1,fatigue:0,retreat:true}
    ];
    if(type==='minor_injury'){
      const opts=[];
      if((actor.med||0)>=1) opts.push({id:'treat',label:'Utiliser une plante médicinale',description:'−1 plante médicinale ; blessure limitée à −2 santé.',delay:0,health:2,med:1});
      opts.push({id:'first_aid',label:'Faire les premiers soins',description:'Pas de ressource consommée ; −5 santé.',delay:0,health:5});
      opts.push({id:'retreat',label:'Rentrer au village',description:'+1 mois de retour ; −2 santé et aucune récolte.',delay:1,health:2,retreat:true});
      opts.push({id:'press_on',label:'Continuer malgré la blessure',description:'Pas de retard ; −8 santé et +4 fatigue.',delay:0,health:8,fatigue:4});
      return opts;
    }
    return [];
  }
  // Runtime defense: malformed legacy mission teams must not apply effects twice.
  // Persisted duplicates are rejected by auditWorkforceIntegrity; this helper keeps
  // already-loaded runtime state idempotent while retaining valid resident indexes.
  function missionTeamIndexes(mission,actor){
    const people=Array.isArray(actor?.people)?actor.people:[];
    if(mission?.id==null)return [];
    const missionId=String(mission.id);
    const seen=new Set();
    return (Array.isArray(mission?.team)?mission.team:[]).filter(index=>{
      if(!Number.isInteger(index)||index<0||index>=people.length||seen.has(index))return false;
      const person=people[index];
      if(!person||String(person.missionId??'')!==missionId)return false;
      seen.add(index);return true;
    });
  }
  function resolveExpeditionDecision(mission, actor, choiceId){
    const option=expeditionDecisionOptions(mission,actor).find(x=>x.id===choiceId);
    if(!option) return {ok:false,reason:'choice_unavailable'};
    if(option.med && (actor.med||0)<option.med) return {ok:false,reason:'insufficient_medicine'};
    const animalRation=option.delay>0?chargeExpeditionAnimalExtension(actor,mission,option.delay):{ok:true,cost:0};
    if(!animalRation.ok)return animalRation;
    if(option.med) actor.med=Math.max(0,(actor.med||0)-option.med);
    const members=missionTeamIndexes(mission,actor).map(i=>actor.people[i]);
    members.forEach(p=>{
      p.fatigue=clamp((p.fatigue||0)+(option.fatigue||0),0,100);
      if(option.health){p.health=clamp((p.health??100)-option.health,0,100);p.injuryMonths=Math.max(p.injuryMonths||0,2);p.healthStatus='injured';}
    });
    mission.remaining=Math.max(0,(mission.remaining||0)-1+(option.delay||0));
    if(option.retreat){mission.retreating=true;mission.rewardMultiplier=0;mission.remaining=Math.max(1,mission.remaining);}
    mission.pendingDecision=null;
    mission.lastDecision=choiceId;
    return {ok:true,option,teamSize:members.length,remaining:mission.remaining,retreating:!!option.retreat};
  }

  function expeditionExtractionYield(explorationSkill){
    const skill=Number(explorationSkill);
    const normalized=Number.isFinite(skill)?clamp(skill,1,5):1;
    return Number((5+(normalized-1)*.25).toFixed(2));
  }
  function resolveExpeditionReturn(mission,node){
    if(!node||mission.retreating)return {gain:0,resource:mission.resource||null,discovered:!!node?.discovered};
    const savedStock=Number(node.stock);
    const availableStock=Number.isFinite(savedStock)?Math.max(0,savedStock):0;
    const gain=Math.min(expeditionExtractionYield(mission.extractionSkill),availableStock);
    node.stock=Number((availableStock-gain).toFixed(2));
    node.discovered=true;
    return {gain,resource:mission.resource||node.res||null,discovered:true};
  }

  function chooseAIExpeditionDecision(mission, actor){
    const options=expeditionDecisionOptions(mission,actor);
    if(!options.length) return null;
    const type=mission.pendingDecision?.incident;
    if(type==='minor_injury') return options.find(x=>x.id==='treat')?.id || options.find(x=>x.id==='first_aid')?.id || 'retreat';
    if(type==='fatigue') return options.find(x=>x.id==='rest')?.id || 'retreat';
    return options.find(x=>x.id==='safe_detour')?.id || 'retreat';
  }


  // Réseau de chemins commun à toutes les factions. Les distances sont des unités de terrain.
  const ROUTE_GRAPH={
    village:[{to:'clearing',distance:2,terrain:'forest',quality:1.12},{to:'meadow',distance:3,terrain:'meadow',quality:1.05},{to:'rock',distance:4,terrain:'river',quality:.92}],
    clearing:[{to:'village',distance:2,terrain:'forest',quality:1.12},{to:'meadow',distance:2.5,terrain:'meadow',quality:1.05},{to:'deep',distance:3.5,terrain:'deep',quality:.94},{to:'marsh',distance:4,terrain:'marsh',quality:.82},{to:'rock',distance:2.5,terrain:'river',quality:.92},{to:'cave',distance:4,terrain:'cave',quality:.78}],
    meadow:[{to:'village',distance:3,terrain:'meadow',quality:1.05},{to:'clearing',distance:2.5,terrain:'meadow',quality:1.05},{to:'deep',distance:4,terrain:'forest',quality:1.0}],
    deep:[{to:'clearing',distance:3.5,terrain:'deep',quality:.94},{to:'meadow',distance:4,terrain:'forest',quality:1.0},{to:'cave',distance:3,terrain:'cave',quality:.78},{to:'marsh',distance:4.5,terrain:'marsh',quality:.82}],
    marsh:[{to:'clearing',distance:4,terrain:'marsh',quality:.82},{to:'deep',distance:4.5,terrain:'marsh',quality:.82}],
    rock:[{to:'village',distance:4,terrain:'river',quality:.92},{to:'clearing',distance:2.5,terrain:'river',quality:.92},{to:'cave',distance:5,terrain:'cave',quality:.78}],
    cave:[{to:'clearing',distance:4,terrain:'cave',quality:.78},{to:'deep',distance:3,terrain:'cave',quality:.78},{to:'rock',distance:5,terrain:'cave',quality:.78}]
  };
  function generateRouteGraph(seed=1){
    let x=(Number(seed)||1)>>>0; const rnd=()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296;};
    const graph={};
    Object.entries(ROUTE_GRAPH).forEach(([from,edges])=>{graph[from]=edges.map(e=>({...e,distance:Number((e.distance*(.9+rnd()*.2)).toFixed(2)),quality:Number((e.quality*(.96+rnd()*.08)).toFixed(3))}));});
    return graph;
  }
  const SEASON_SPEED={spring:1,summer:1,autumn:.9,winter:.65};
  const WEATHER_SPEED={calm:1,rain:.82,storm:.58,snow:.62};
  const TERRAIN_RISK={meadow:.045,forest:.075,deep:.12,marsh:.16,cave:.18,river:.11};
  const EDGE_HAZARDS=['mud','fallen_tree','flood','ice'];
  const HAZARD_DATA={mud:{days:1.18,risk:.025,label:'Boue épaisse'},fallen_tree:{days:1.22,risk:.03,label:'Arbre tombé'},flood:{days:1.35,risk:.055,label:'Crue'},ice:{days:1.28,risk:.045,label:'Verre de glace'}};
  const edgeKey=(a,b)=>[a,b].sort().join('|');
  function generateRoadConditions(seed=1,season='spring',weather='calm'){
    let x=(Number(seed)||1)>>>0; const rnd=()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296;};
    const out={}; const seen=new Set();
    Object.entries(ROUTE_GRAPH).forEach(([from,edges])=>edges.forEach(e=>{
      const key=edgeKey(from,e.to); if(seen.has(key))return; seen.add(key);
      let chance=season==='winter'?.24:season==='autumn'?.20:season==='spring'?.16:.11;
      if(weather==='storm'||weather==='snow')chance+=.18; else if(weather==='rain')chance+=.10;
      if(rnd()<chance){
        let pool=season==='winter'?['ice','fallen_tree','mud']:season==='autumn'?['fallen_tree','mud','flood']:['mud','fallen_tree','flood'];
        let hazard=pool[Math.floor(rnd()*pool.length)];
        if(weather==='storm'&&rnd()<.45)hazard='fallen_tree';
        if(weather==='rain'&&rnd()<.55)hazard='flood';
        out[key]={hazard,severity:Number((.35+rnd()*.65).toFixed(2)),createdSeason:season,createdWeather:weather};
      }
    }));
    return out;
  }

  // Compagnons animaux : quatre espèces maximum, un compagnon de chaque espèce.
  const ANIMAL_SPECIES={
    squirrel:{name:'Écureuil',emoji:'🐿️',food:.5,role:'Repère les passages et révèle certains dangers.'},
    stork:{name:'Cigogne',emoji:'🪽',food:.8,role:'Accélère les trajets par météo favorable et aide aux traversées.'},
    owl:{name:'Chouette',emoji:'🦉',food:.5,role:'Observe les alentours et réduit les risques.'},
    rabbit:{name:'Lapin',emoji:'🐇',food:.4,role:'Trouve des passages discrets et contourne certains obstacles.'}
  };
  function animalEncounter(actor,nodeId,random=Math.random){
    const roster=actor.animals||(actor.animals=[]);
    const present=new Set(roster.map(a=>a.species));
    const choices=Object.keys(ANIMAL_SPECIES).filter(k=>!present.has(k));
    if(!choices.length||roster.length>=4||Number(actor.food||0)<2)return null;
    if(random()>=.38)return null;
    const preferred={meadow:'rabbit',deep:'squirrel',marsh:'owl',rock:'stork',cave:'owl',clearing:'squirrel'}[nodeId];
    const species=choices.includes(preferred)?preferred:choices[Math.floor(random()*choices.length)];
    return {species,...ANIMAL_SPECIES[species],nodeId,costFood:2};
  }
  function adoptAnimal(actor,offer,name){
    if(!offer||!ANIMAL_SPECIES[offer.species])return {ok:false,reason:'invalid_offer'};
    const savedFood=Number(actor.food??0);
    if(!Number.isFinite(savedFood)||savedFood<0)return {ok:false,reason:'invalid_food_balance'};
    const animals=actor.animals||(actor.animals=[]);
    if(animals.length>=4||animals.some(a=>a.species===offer.species))return {ok:false,reason:'species_limit'};
    if((actor.food||0)<2)return {ok:false,reason:'insufficient_food'};
    actor.food-=2;
    const animal={id:`${offer.species}-${animals.length+1}`,species:offer.species,name:name||ANIMAL_SPECIES[offer.species].name,health:100,trust:55,fatigue:0,available:true,missionId:null};
    animals.push(animal);
    return {ok:true,animal,costFood:2};
  }
  function animalMissionProvisionCost(animal,months){
    const species=animal?.species||animal?.type;
    const monthlyFood=ANIMAL_SPECIES[species]?.food??.5;
    const rawDuration=typeof months==='number'?months:
      (typeof months==='string'&&/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(months.trim())?Number(months.trim()):NaN);
    if(!Number.isFinite(rawDuration))return 0;
    const duration=Math.max(0,Math.ceil(rawDuration));
    return Number((monthlyFood*duration).toFixed(2));
  }
  function chargeExpeditionAnimalExtension(actor,mission,months=1){
    const rawDuration=typeof months==='number'?months:
      (typeof months==='string'&&/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(months.trim())?Number(months.trim()):NaN);
    if(!Number.isFinite(rawDuration)||rawDuration<0)return {ok:false,reason:'invalid_duration'};
    const duration=Math.ceil(rawDuration);
    if(!duration||mission?.animalId==null)return {ok:true,cost:0};
    const companions=(Array.isArray(actor.animals)?actor.animals:[]).filter(animal=>
      animal&&[animal.id,animal.animalId].some(id=>id!=null&&String(id).trim()!==''&&String(id)===String(mission.animalId)));
    // A persisted canonical/legacy alias can collide with another record.
    // Never charge an arbitrary companion based on array order.
    if(companions.length>1||companions.some(animal=>animal.identityConflict))
      return {ok:false,reason:'duplicate_identity'};
    const companion=companions[0];
    if(!companion)return {ok:false,reason:'companion_missing'};
    // Provisions belong to the mission that currently owns the companion reservation.
    // A stale mission-side animalId must never debit food from an unreserved or reassigned animal.
    if(mission.id==null||String(mission.id).trim()===''||String(companion.missionId)!==String(mission.id))
      return {ok:false,reason:'invalid_reservation'};
    const cost=animalMissionProvisionCost(companion,duration);
    // A finite but astronomically large duration can still overflow when converted
    // into a food cost. Reject it as malformed before touching any persisted ledger.
    if(!Number.isFinite(cost)||cost<0)return {ok:false,reason:'invalid_duration'};
    const savedFood=Number(actor.food??0);
    if(!Number.isFinite(savedFood)||savedFood<0)return {ok:false,reason:'invalid_food_balance'};
    // Existing mission ledgers are persisted data: reject corrupt balances before
    // debiting the village or allowing NaN/Infinity to spread through the totals.
    const animalLedger=mission.animalProvisions==null?0:Number(mission.animalProvisions);
    const teamLedger=mission.provisions==null?0:Number(mission.provisions);
    // Older saves may not persist totalProvisions. Rebuild that aggregate from
    // its components, but never accept an explicit aggregate that contradicts them.
    const totalLedger=mission.totalProvisions==null
      ?Number((teamLedger+animalLedger).toFixed(2))
      :Number(mission.totalProvisions);
    if(!Number.isFinite(animalLedger)||animalLedger<0||!Number.isFinite(teamLedger)||teamLedger<0||
       !Number.isFinite(totalLedger)||totalLedger<animalLedger||
       totalLedger+0.01<teamLedger+animalLedger||
       (mission.totalProvisions!=null&&mission.provisions!=null&&mission.animalProvisions!=null&&Math.abs(totalLedger-(teamLedger+animalLedger))>0.01))
      return {ok:false,reason:'invalid_provision_ledger'};
    const available=savedFood;
    if(available<cost)return {ok:false,reason:'insufficient_provisions',cost,available};
    actor.food=Number((available-cost).toFixed(2));
    mission.animalProvisions=Number((animalLedger+cost).toFixed(2));
    mission.totalProvisions=Number((totalLedger+cost).toFixed(2));
    return {ok:true,cost,foodRemaining:actor.food};
  }
  function careAnimals(actor){
    // Corrupt saved food values must not create free animal care or poison the resource ledger.
    const savedFood=Number(actor.food);
    actor.food=Number.isFinite(savedFood)?Math.max(0,savedFood):0;
    // A malformed legacy animal registry must not crash the monthly care pass or debit food.
    const animals=Array.isArray(actor.animals)?actor.animals:[]; let fed=0,shortage=0,cost=0;
    const identityCounts=new Map();
    const identityKeys=animal=>[...new Set([animal?.id,animal?.animalId].filter(id=>id!=null&&String(id).trim()!=='').map(String))];
    animals.forEach(animal=>{
      if(!animal||typeof animal!=='object')return;
      identityKeys(animal).forEach(id=>identityCounts.set(id,(identityCounts.get(id)||0)+1));
    });
    animals.forEach(a=>{
      // Ignore malformed legacy slots without preventing care for valid companions.
      if(!a||typeof a!=='object')return;
      const keys=identityKeys(a);
      if(keys.some(id=>identityCounts.get(id)>1)){a.identityConflict=true;a.available=false;return;}
      if(a.identityConflict===true)a.identityConflict=false;
      if(a.missionId)return;
      // Repair invalid persisted animal condition values before care arithmetic.
      // NaN/Infinity otherwise survive clamp() and can permanently poison availability.
      const finiteStat=(value,fallback)=>{const n=Number(value);return Number.isFinite(n)?n:fallback;};
      a.health=clamp(finiteStat(a.health,100),0,100);
      a.trust=clamp(finiteStat(a.trust,50),0,100);
      a.fatigue=clamp(finiteStat(a.fatigue,0),0,100);
      const need=ANIMAL_SPECIES[a.species||a.type]?.food??.5;
      if((actor.food||0)>=need){actor.food-=need;cost+=need;fed++;a.trust=clamp((a.trust??50)+2,0,100);a.health=clamp((a.health??100)+1,0,100);a.fatigue=clamp((a.fatigue||0)-10,0,100);}
      else {shortage++;a.trust=clamp((a.trust??50)-6,0,100);a.health=clamp((a.health??100)-3,0,100);a.fatigue=clamp((a.fatigue||0)+5,0,100);}
      a.available=a.health>=35&&a.trust>=25&&a.fatigue<85;
    });
    return {fed,shortage,cost:Number(cost.toFixed(2)),available:animals.filter(a=>a&&typeof a==='object'&&a.available&&!a.missionId).length};
  }
  function assignAnimalToMission(actor,animalId,missionId){
    if(animalId==null||String(animalId).trim()==='')return {ok:false,reason:'invalid_identity'};
    const animals=Array.isArray(actor.animals)?actor.animals:[];
    const matches=animals.filter(a=>a&&[a.id,a.animalId].some(id=>id!=null&&String(id).trim()!==''&&String(id)===String(animalId)));
    if(matches.length>1)return {ok:false,reason:'duplicate_identity'};
    const animal=matches[0];
    if(animal?.identityConflict)return {ok:false,reason:'duplicate_identity'};
    if(!animal||!animal.available||animal.missionId)return {ok:false,reason:'unavailable'};
    if(missionId==null||String(missionId).trim()==='')return {ok:false,reason:'invalid_mission'};
    const animalIdentity=animal.id??animal.animalId;
    const missions=Array.isArray(actor.missions)?actor.missions:[];
    const mission=missions.find(m=>m&&String(m.id)===String(missionId));
    if(Array.isArray(actor.missions)&&!mission)return {ok:false,reason:'mission_not_found'};
    const identityKeys=[animal.id,animal.animalId].filter(id=>id!=null&&String(id).trim()!=='').map(String);
    if(missions.some(m=>m&&String(m.id)!==String(missionId)&&m.animalId!=null&&identityKeys.includes(String(m.animalId))))return {ok:false,reason:'animal_already_reserved'};
    if(mission?.animalId!=null&&!identityKeys.includes(String(mission.animalId)))return {ok:false,reason:'mission_has_animal'};
    animal.missionId=String(missionId);animal.available=false;
    if(mission)mission.animalId=animalIdentity;
    return {ok:true,animal,mission:mission||null};
  }
  function releaseAnimalFromMission(actor,animalId,expectedMissionId=null){
    if(animalId==null||String(animalId).trim()==='')return null;
    const matches=(Array.isArray(actor.animals)?actor.animals:[]).filter(a=>a&&[a.id,a.animalId].some(id=>id!=null&&String(id).trim()!==''&&String(id)===String(animalId)));
    // Never release an arbitrary record when a persisted identity is ambiguous.
    if(matches.length!==1||matches[0].identityConflict)return null;
    const animal=matches[0];
    const animalIdentity=animal.id??animal.animalId;
    const missionId=animal.missionId==null?null:String(animal.missionId);
    // A stale mission record must never release a companion reserved by another expedition.
    if(expectedMissionId!=null&&missionId!==String(expectedMissionId))return null;
    const identityKeys=[animal.id,animal.animalId].filter(id=>id!=null&&String(id).trim()!=='').map(String);
    // A matching animal reservation alone is insufficient: the active mission must still own this identity.
    if(expectedMissionId!=null&&!((actor.missions||[]).some(m=>m&&String(m.id)===String(expectedMissionId)&&m.animalId!=null&&identityKeys.includes(String(m.animalId)))))return null;
    if(missionId!==null)(actor.missions||[]).forEach(m=>{if(m&&String(m.id)===missionId&&m.animalId!=null&&identityKeys.includes(String(m.animalId)))m.animalId=null;});
    animal.missionId=null;const savedFatigue=Number(animal.fatigue);animal.fatigue=clamp((Number.isFinite(savedFatigue)?savedFatigue:0)+12,0,100);animal.available=animal.health>=35&&animal.trust>=25&&animal.fatigue<85;return animal;
  }
  // Recover a single companion reservation when a legacy mission lost its animalId pointer.
  // Never guess when the mission or companion identity is ambiguous.
  function releaseMissionAnimal(actor,missionId,animalId=null){
    if(missionId==null||String(missionId).trim()==='')return null;
    if(animalId!=null)return releaseAnimalFromMission(actor,animalId,missionId);
    const missions=Array.isArray(actor?.missions)?actor.missions:[];
    const missionMatches=missions.filter(m=>m&&String(m.id)===String(missionId));
    if(Array.isArray(actor?.missions)&&missionMatches.length!==1)return null;
    const mission=missionMatches[0]||null;
    if(mission?.animalId!=null)return null;
    const animals=Array.isArray(actor?.animals)?actor.animals:[];
    const matches=animals.filter(a=>a&&a.missionId!=null&&String(a.missionId)===String(missionId));
    if(matches.length!==1||matches[0].identityConflict)return null;
    const animal=matches[0];
    const identityKeys=[animal.id,animal.animalId].filter(id=>id!=null&&String(id).trim()!=='').map(String);
    if(missions.some(m=>m&&String(m.id)!==String(missionId)&&m.animalId!=null&&identityKeys.includes(String(m.animalId))))return null;
    animal.missionId=null;
    const savedFatigue=Number(animal.fatigue);animal.fatigue=clamp((Number.isFinite(savedFatigue)?savedFatigue:0)+12,0,100);
    animal.available=animal.health>=35&&animal.trust>=25&&animal.fatigue<85;
    return animal;
  }
  function chooseAIAnimal(actor){
    const animals=(Array.isArray(actor.animals)?actor.animals:[]).filter(a=>a.available&&!a.identityConflict&&!a.missionId&&a.health>=50&&a.trust>=40&&a.fatigue<65);
    return animals.sort((a,b)=>((b.trust||0)+(b.health||0)-(b.fatigue||0))-((a.trust||0)+(a.health||0)-(a.fatigue||0)))[0]||null;
  }

  function animalRouteEffect(animal,weather='calm'){
    if(!animal||animal.available===false)return {days:1,risk:0,hazard:1,reveals:false,label:null};
    const species=animal.species||animal.type;
    if(species==='squirrel')return {days:1,risk:-.018,hazard:.8,reveals:true,label:'Écureuil éclaireur'};
    if(species==='stork')return {days:(weather==='storm'||weather==='snow')?1:.88,risk:(weather==='storm'||weather==='snow')?.025:0,hazard:1,reveals:false,label:'Cigogne messagère'};
    if(species==='owl')return {days:1,risk:-.025,hazard:.9,reveals:true,label:'Chouette veilleuse'};
    if(species==='rabbit')return {days:1,risk:-.01,hazard:.55,reveals:true,label:'Lapin des sentiers'};
    return {days:1,risk:0,hazard:1,reveals:false,label:null};
  }
  function chooseAIRoute(from,to,context={}){
    const routes=enumerateRoutes(from,to,context); if(!routes.length)return null;
    // Same visible information and route costs as the player; AI prefers a balanced risk/time score.
    return routes.slice().sort((a,b)=>(a.roundTripDays+a.risk*100)-(b.roundTripDays+b.risk*100))[0];
  }
  function enumerateRoutes(from,to,context={}){
    const season=SEASON_SPEED[context.season||'spring']??1;
    const weather=WEATHER_SPEED[context.weather||'calm']??1;
    const weatherRisk={calm:0,rain:.035,storm:.10,snow:.075}[context.weather||'calm']??0;
    const routes=[]; const graph=context.graph||ROUTE_GRAPH; const blocked=new Set((context.blockedEdges||[]).map(e=>Array.isArray(e)?e.slice().sort().join('|'):String(e)));
    const conditions=context.roadConditions||{}; const animal=animalRouteEffect(context.animal,context.weather||'calm');
    function walk(node,path,edges,distance){
      if(node===to){
        const keys=edges.map((e,i)=>edgeKey(path[i],path[i+1]));
        const hazards=keys.map(k=>({key:k,...(conditions[k]||{})})).filter(h=>h.hazard);
        const hazardDays=hazards.reduce((v,h)=>v*Math.pow(HAZARD_DATA[h.hazard]?.days||1,animal.hazard),1);
        const hazardRisk=hazards.reduce((v,h)=>v+(HAZARD_DATA[h.hazard]?.risk||0)*(h.severity||.5)*animal.hazard,0);
        const weighted=edges.reduce((sum,e)=>sum+e.distance/e.quality,0);
        const terrainRisk=edges.length?edges.reduce((sum,e)=>sum+(TERRAIN_RISK[e.terrain]||.09),0)/edges.length:.09;
        const baseDays=Math.max(1,Math.ceil((distance*40/3)/(season*weather)));
        const roundTripDays=Math.max(1,Math.ceil(baseDays*hazardDays*animal.days));
        const risk=Math.max(.02,Math.min(.38,terrainRisk+weatherRisk+hazardRisk+animal.risk));
        routes.push({from,to,nodes:path.slice(),distance:Number(distance.toFixed(1)),weightedDistance:Number(weighted.toFixed(1)),roundTripDays,months:Math.max(1,Math.ceil(roundTripDays/30)),risk:Number(risk.toFixed(3)),terrain:edges.length?edges.slice().sort((a,b)=>(TERRAIN_RISK[b.terrain]||0)-(TERRAIN_RISK[a.terrain]||0))[0].terrain:'forest',weather:context.weather||'calm',season:context.season||'spring',hazards:hazards.map(h=>({key:h.key,hazard:h.hazard,severity:h.severity,label:HAZARD_DATA[h.hazard]?.label||h.hazard})),animalSupport:animal.label,animalRevealsHazards:animal.reveals});
        return;
      }
      if(path.length>7)return;
      for(const edge of (graph[node]||[])){
        const key=edgeKey(node,edge.to), condition=conditions[key], species=context.animal?.species||context.animal?.type;
        const severeFlood=condition?.hazard==='flood'&&(condition.severity||0)>=.86;
        const severeTree=condition?.hazard==='fallen_tree'&&(condition.severity||0)>=.92;
        const blockedByHazard=(severeFlood&&!(species==='stork'&&(condition.severity||0)<.96))||(severeTree&&species!=='rabbit');
        if(!path.includes(edge.to)&&!blocked.has(key)&&!blockedByHazard) walk(edge.to,[...path,edge.to],[...edges,edge],distance+edge.distance);
      }
    }
    walk(from,[from],[],0);
    const unique=[...new Map(routes.map(r=>[r.nodes.join('>'),r])).values()];
    unique.sort((a,b)=>a.roundTripDays-b.roundTripDays||a.risk-b.risk||a.distance-b.distance);
    const shortest=unique[0];
    const safest=unique.slice().sort((a,b)=>a.risk-b.risk||a.roundTripDays-b.roundTripDays)[0];
    const balanced=unique.slice().sort((a,b)=>(a.roundTripDays+a.risk*90)-(b.roundTripDays+b.risk*90))[0];
    const candidates=[{route:shortest,id:'quick',label:'Le plus rapide'},{route:safest,id:'safe',label:'Le plus prudent'},{route:balanced,id:'balanced',label:'Équilibré'}].filter(x=>x.route);
    const uniqueChoices=new Map(); candidates.forEach(x=>{const key=x.route.nodes.join('>');if(!uniqueChoices.has(key))uniqueChoices.set(key,{...x.route,id:x.id,label:x.label});});
    return [...uniqueChoices.values()];
  }
  // Expedition tool wear is prepaid once for the full round trip: one tool per 10 distance units, rounded up, minimum one.
  function expeditionToolCost(distance){
    const raw=typeof distance==='number'?distance:
      (typeof distance==='string'&&distance.trim()!==''?Number(distance):NaN);
    if(!Number.isFinite(raw)||raw<=0)return 0;
    return Math.max(1,Math.ceil((raw*2)/10));
  }
  function routeEstimate(route,weather){
    const w=WEATHER_SPEED[weather||route.weather||'calm']??1;
    const riskAdd=({calm:0,rain:.035,storm:.10,snow:.075}[weather||route.weather||'calm']??0)-({calm:0,rain:.035,storm:.10,snow:.075}[route.weather]??0);
    const days=Math.max(1,Math.ceil(route.roundTripDays*(WEATHER_SPEED[route.weather]||1)/w));
    return {...route,roundTripDays:days,months:Math.max(1,Math.ceil(days/30)),risk:Number(Math.max(.02,Math.min(.38,route.risk+riskAdd)).toFixed(3)),weather:weather||route.weather};
  }


  // Civilisations IA autonomes : chaque peuple possède sa carte connue, ses stocks locaux,
  // ses habitants et ses animaux. Les dangers inconnus ne sont jamais utilisés pour choisir une route.
  const AI_NODE_SEEDS={meadow:{res:'fibres',stock:24},deep:{res:'wood',stock:32},marsh:{res:'med',stock:16},rock:{res:'stone',stock:22},cave:{res:'rare',stock:8},clearing:{res:'fibres',stock:18}};
  // Distinct resident archetypes give each AI faction a real workforce identity.
  // Profiles are seeded once and never overwrite an existing custom/save profile.
  const AI_RESIDENT_PROFILES={
    blue:[
      ['Bricoleur du village','builder','creative',{construction:5,artisanat:5,organization:3}],['Inventeur','artisan','curious',{artisanat:5,research:5,construction:3}],['Jardinier','gardener','diligent',{agriculture:5,observation:3}],['Cueilleur','gatherer','curious',{observation:4,agriculture:3}],['Soigneur','healer','patient',{soin:5,observation:4}],['Éclaireur','scout','cautious',{exploration:5,observation:4}],['Cuisinier','cook','gourmand',{cuisine:5,agriculture:3}],['Gardien','guard','brave',{protection:4,exploration:3}],['Intendant','steward','organized',{organization:5,research:3}],['Artisan','artisan','creative',{artisanat:4,construction:4}],['Botaniste','gardener','thoughtful',{agriculture:4,soin:3}],['Messager','scout','sociable',{exploration:4,diplomacy:3}],['Réparateur','builder','diligent',{construction:4,organization:3}],['Observateur','gatherer','curious',{observation:5,research:3}],['Aide-cuisinier','cook','patient',{cuisine:4,soin:2}]
    ],
    black:[
      ['Récupérateur','gatherer','diligent',{observation:5,protection:3}],['Pisteur','scout','cautious',{exploration:5,observation:4}],['Protecteur','guard','brave',{protection:5,exploration:3}],['Cueilleur des bois','gatherer','curious',{observation:4,agriculture:2}],['Soigneur des marais','healer','patient',{soin:4,observation:4}],['Bûcheron','builder','worker',{construction:4,protection:3}],['Jardinier rustique','gardener','diligent',{agriculture:4,observation:3}],['Cuisinier','cook','gourmand',{cuisine:4,agriculture:3}],['Guetteur','guard','cautious',{protection:4,exploration:4}],['Intendant','steward','organized',{organization:4,observation:3}],['Chasseur de fibres','gatherer','brave',{observation:5,exploration:3}],['Artisan','artisan','creative',{artisanat:4,construction:3}],['Éclaireur nocturne','scout','brave',{exploration:5,protection:3}],['Cultivateur','gardener','patient',{agriculture:4,soin:2}],['Aide-soigneur','healer','generous',{soin:4,organization:2}]
    ],
    girls:[
      ['Botaniste','gardener','thoughtful',{agriculture:5,soin:4}],['Herboriste','healer','patient',{soin:5,observation:4}],['Observatrice','scout','curious',{observation:5,exploration:4}],['Cueilleuse','gatherer','diligent',{observation:4,agriculture:4}],['Gardienne','guard','brave',{protection:4,exploration:3}],['Cuisinière','cook','gourmand',{cuisine:5,agriculture:3}],['Artisane','artisan','creative',{artisanat:5,construction:3}],['Organisatrice','steward','organized',{organization:5,diplomacy:4}],['Jardinière','gardener','patient',{agriculture:5,observation:3}],['Éclaireuse','scout','cautious',{exploration:4,observation:5}],['Soigneuse','healer','generous',{soin:5,diplomacy:3}],['Cueilleuse de fleurs','gatherer','sociable',{observation:4,diplomacy:3}],['Bâtisseuse','builder','diligent',{construction:4,artisanat:4}],['Médiatrice','steward','sociable',{diplomacy:5,organization:4}],['Protectrice','guard','brave',{protection:4,soin:2}]
    ]
  };
  function seedAIResidentProfiles(actor){
    if(!Array.isArray(actor.people))return;
    const profiles=AI_RESIDENT_PROFILES[actor.faction]||AI_RESIDENT_PROFILES.blue;
    actor.people.forEach((person,i)=>{
      const profile=profiles[i%profiles.length];
      const isPlaceholder=!person.name||/^Habitant \d+$/i.test(person.name);
      if(isPlaceholder)person.name=profile[0];
      if(!person.role||person.role==='ordinary')person.role=profile[1];
      if(!person.emoji)person.emoji=actor.faction==='girls'?'🌸':actor.faction==='black'?'🌑':'🧢';
      person.skills=person.skills&&typeof person.skills==='object'&&!Array.isArray(person.skills)?{...person.skills}:{};
      Object.entries(profile[3]||{}).forEach(([skill,value])=>{if(person.skills[skill]==null)person.skills[skill]=value;});
      if(!Array.isArray(person.traits)||!person.traits.length)person.traits=[profile[2]];
      if(isPlaceholder&&(!person.job||person.job==='rest'))person.job=profile[1];
      person.profileVersion=Math.max(Number(person.profileVersion)||0,1);
    });
  }
  // Strategic identity follows the approved faction design; it never grants hidden information or economic bonuses.
  const AI_STRATEGIC_PROFILES=Object.freeze({
    blue:Object.freeze({id:'cooperation_invention',priorities:Object.freeze(['cooperation','invention'])}),
    black:Object.freeze({id:'recovery_opportunism',priorities:Object.freeze(['recovery','opportunism'])}),
    girls:Object.freeze({id:'nature_exploration',priorities:Object.freeze(['nature','exploration'])})
  });
  function aiStrategicProfile(faction){
    const profile=AI_STRATEGIC_PROFILES[faction];
    return profile?{id:profile.id,priorities:[...profile.priorities]}:null;
  }
  const AI_STRATEGIC_PERSONALITIES=Object.freeze(['cautious','exploratory','commercial','independent','ambitious']);
  function aiStrategicPersonality(seed=1,index=0,faction='blue'){
    const source=String(seed)+'|'+String(index)+'|'+String(faction);
    let hash=2166136261;
    for(let i=0;i<source.length;i++){hash^=source.charCodeAt(i);hash=Math.imul(hash,16777619);}
    return AI_STRATEGIC_PERSONALITIES[(hash>>>0)%AI_STRATEGIC_PERSONALITIES.length];
  }
  function initializeAIFaction(actor,seed=1,index=0){
    actor.aiIndex=index;
    actor.strategicProfile=aiStrategicProfile(actor.faction);
    if(!AI_STRATEGIC_PERSONALITIES.includes(actor.strategicPersonality))
      actor.strategicPersonality=aiStrategicPersonality(seed,index,actor.faction);
    seedAIResidentProfiles(actor);
    actor.routeGraph=actor.routeGraph||generateRouteGraph((Number(seed)||1)+7919*(index+1));
    actor.knownNodes=Array.isArray(actor.knownNodes)?actor.knownNodes:['village','clearing'];
    actor.knownRoadConditions=actor.knownRoadConditions||{};
    actor.localNodes=actor.localNodes||Object.fromEntries(Object.entries(AI_NODE_SEEDS).map(([id,n])=>[id,{id,res:n.res,stock:n.stock,discovered:false}]));
    actor.animals=actor.animals||[];
    actor.prisoners=actor.prisoners||[];
    actor.diplomacyHistory=actor.diplomacyHistory||[];
    actor.missions=actor.missions||[];
    actor.missionCooldown=actor.missionCooldown||0;
    actor.expeditionsLaunched=actor.expeditionsLaunched||0;
    actor.expeditionsReturned=actor.expeditionsReturned||0;
    actor.lastAIAction=actor.lastAIAction||'Le village organise ses habitants.';
    return actor;
  }
  function aiVisibleGraph(actor,target,baseGraph=null){
    const known=new Set(actor.knownNodes||['village','clearing']);
    const graph=baseGraph||actor.routeGraph||ROUTE_GRAPH;
    const visible={};
    Object.entries(graph).forEach(([from,edges])=>{
      if(!known.has(from))return;
      visible[from]=edges.filter(e=>known.has(e.to)||e.to===target).map(e=>({...e}));
    });
    return visible;
  }
  function aiFrontier(actor){
    const known=new Set(actor.knownNodes||['village','clearing']);
    const graph=actor.routeGraph||ROUTE_GRAPH;
    const out=new Set();
    known.forEach(node=>(graph[node]||[]).forEach(e=>{if(!known.has(e.to)&&actor.localNodes?.[e.to])out.add(e.to);}));
    return [...out];
  }
  function planAIMission(actor,context={},random=Math.random){
    // Reject corrupt persisted food balances before any AI planning mutation or debit.
    if(actor?.food!=null&&(!Number.isFinite(Number(actor.food))||Number(actor.food)<0))
      return {launched:false,reason:'invalid_food_balance'};
    normalizePersonIdentityConflicts(actor);
    initializeAIFaction(actor,context.seed||1,actor.aiIndex||0);
    if((actor.missions||[]).length||actor.missionCooldown>0)return {launched:false,reason:'busy_or_cooldown'};
    if((actor.pop||0)<8||(actor.food||0)<24||(actor.health??100)<45)return {launched:false,reason:'village_needs'};
    // An expedition must not strip the village of its essential production and care roles.
    // Prefer scouts and resting residents; gardeners, gatherers, builders and healers remain
    // in the settlement so that food, maintenance and medical services survive the absence.
    const essentialJobs=new Set(['gardener','gatherer','builder','healer']);
    const available=(actor.people||[]).map((p,i)=>({...p,index:i}))
      .filter(p=>!p.missionId&&!p.identityConflict&&p.fatigue<78&&canWork(p,'scout')&&!essentialJobs.has(p.job||'rest'))
      .sort((a,b)=>((b.job==='scout'?1:0)-(a.job==='scout'?1:0))||((a.job==='rest'?0:1)-(b.job==='rest'?0:1))||(a.fatigue||0)-(b.fatigue||0)||(b.skill||1)-(a.skill||1));
    if(available.length<2)return {launched:false,reason:'no_safe_team'};
    const team=available.slice(0,2).map(p=>p.index), provisions=team.length*2;
    const companion=chooseAIAnimal(actor);
    // The selected companion is autonomous for the mission: do not reserve six months
    // of recurring village care for it. Its one-off mission provisions are added below.
    const animalReserve=(Array.isArray(actor.animals)?actor.animals:[]).filter(a=>!a.missionId&&a!==companion).reduce((sum,a)=>sum+(ANIMAL_SPECIES[a.species||a.type]?.food??.5),0);
    // Expeditions cannot be used to solve an immediate structural stockout if
    // their absence would further weaken local maintenance production.
    // Defer new expeditions until the settlement is above its existing timber safety reserve.
    // These are the same faction-specific thresholds already used by allocateAI for local workforce planning.
    const woodReserve=actor.faction==='black'?Math.max(18,(actor.pop||0)*1.2):Math.max(30,(actor.pop||0)*2.5);
    const fibreReserve=Math.max(4,(actor.pop||0)*.3);
    if((actor.wood||0)<woodReserve||(actor.fibres||0)<fibreReserve)
      return {launched:false,reason:'reserve_materials'};
    const season=context.season||'spring',weather=context.weather||'calm';
    const candidates=[];
    const frontier=aiFrontier(actor);
    const availableFrontier=frontier.filter(n=>(Number(actor.localNodes?.[n]?.stock)||0)>0);
    const knownHarvestable=(actor.knownNodes||[]).filter(n=>n!=='village'&&(Number(actor.localNodes?.[n]?.stock)||0)>0);
    // Exhausted frontier nodes must not block expeditions to resources already discovered.
    // Prefer unexplored territory whenever at least one frontier node still has stock.
    const targetPool=availableFrontier.length?availableFrontier:knownHarvestable;
    [...new Set(targetPool)].forEach(target=>{
      const sharedGraph=applySharedInfrastructure(actor.routeGraph,context.sharedWorld?.infrastructure||[],actor.faction);
      const graph=aiVisibleGraph(actor,target,sharedGraph);
      const routes=enumerateRoutes('village',target,{season,weather,animal:companion,graph,roadConditions:actor.knownRoadConditions||{}});
      routes.forEach(route=>candidates.push({target,route,node:actor.localNodes[target]}));
    });
    const viable=candidates.filter(x=>x.node&&x.node.stock>0);
    if(!viable.length)return {launched:false,reason:'frontier_exhausted'};
    // Priorité aux ressources rares pour le village, mais aucun accès aux stocks du joueur.
    const weights={food:0,wood:(actor.wood||0)<16?3:1,fibres:(actor.fibres||0)<8?3:1,stone:(actor.stone||0)<8?2:1,med:(actor.med||0)<2?2:1,rare:actor.strategicPersonality==='ambitious'?1.25:actor.strategicPersonality==='commercial'?1.1:1};
    const missionScore=entry=>{
      const base=(weights[entry.node.res]||1)/(entry.route.roundTripDays*(1+entry.route.risk*2));
      if(actor.strategicPersonality==='cautious')return base/(1+entry.route.risk*2);
      if(actor.strategicPersonality==='exploratory')return base*(1+entry.route.risk*.35);
      return base;
    };
    viable.sort((a,b)=>missionScore(b)-missionScore(a));
    const pick=viable[Math.min(viable.length-1,Math.floor(random()*Math.min(2,viable.length)))];
    const routeDuration=pick.route?.months;
    // The cost helper preserves its legacy zero fallback; the AI launch must validate
    // the route duration itself so malformed routes cannot receive a free companion ration.
    if(companion&&(!Number.isFinite(routeDuration)||routeDuration<0))
      return {launched:false,reason:'invalid_animal_provisions'};
    const animalProvisions=companion?animalMissionProvisionCost(companion,routeDuration):0;
    if(!Number.isFinite(animalProvisions)||animalProvisions<0)
      return {launched:false,reason:'invalid_animal_provisions'};
    const totalProvisions=provisions+animalProvisions;
    const toolCost=expeditionToolCost(pick.route.distance);
    const savedTools=Number(actor.tools??0);
    if(!Number.isFinite(savedTools)||savedTools<toolCost)return {launched:false,reason:'insufficient_tools',toolCost,availableTools:Number.isFinite(savedTools)?savedTools:0};

    // Keep the six-month food safety reserve only for animals staying in the village;
    // the expedition companion is covered by its prepaid mission ration instead.
    const foodReserve=Math.max(24,(actor.pop||0)*2+provisions+animalReserve*6+animalProvisions);
    if((actor.food||0)<foodReserve)return {launched:false,reason:'reserve_food'};
    actor.food=Math.max(0,(actor.food||0)-totalProvisions);
    actor.tools=Number((savedTools-toolCost).toFixed(2));
    const id=`AI${actor.aiIndex||0}-${(actor.expeditionsLaunched||0)+1}`;
    const extractionSkill=team.reduce((sum,index)=>sum+Number(actor.people[index]?.skills?.exploration??actor.people[index]?.skill??1),0)/Math.max(1,team.length);
    const mission={id,nodeId:pick.target,resource:pick.node.res,team,extractionSkill,remaining:pick.route.months,total:pick.route.months,route:pick.route,terrain:pick.route.terrain,risk:pick.route.risk,animalId:companion?.id??companion?.animalId??null,incidents:[],provisions,animalProvisions,totalProvisions,toolCost,launchedAt:context.monthIndex||0};
    team.forEach(i=>{actor.people[i].missionId=id;});
    actor.missions.push(mission);
    if(companion){
      const assigned=assignAnimalToMission(actor,companion.id??companion.animalId,id);
      if(!assigned.ok){actor.missions=actor.missions.filter(m=>m.id!==id);team.forEach(i=>{delete actor.people[i].missionId;});actor.food+=totalProvisions;actor.tools+=toolCost;return {launched:false,reason:'animal_reservation_failed'};}
    }
    actor.expeditionsLaunched++;
    actor.lastAIAction=`Expédition envoyée vers ${pick.target} (${pick.node.res}), ${pick.route.roundTripDays} jours estimés. Provisions : ${totalProvisions} (${provisions} équipe + ${animalProvisions} animal), usure : ${toolCost} outil(s).`;
    return {launched:true,mission,target:pick.target,teamSize:team.length,provisions,animalProvisions,totalProvisions,toolCost,animal:companion?.species||null};
  }
  function planAIRescueMission(actor,context={},random=Math.random){
    if(!actor||!Array.isArray(actor.people)||(actor.missions||[]).length||actor.missionCooldown>0)return {launched:false,reason:'busy_or_cooldown'};
    const holders=(context.factions||[]).filter(v=>v&&v!==actor&&Array.isArray(v.prisoners));
    const candidates=holders.flatMap(holder=>(holder.prisoners||[]).filter(p=>p&&p.ownerFaction===actor.faction).map(prisoner=>({holder,prisoner})));
    if(!candidates.length)return {launched:false,reason:'no_captive_to_rescue'};
    candidates.sort((a,b)=>(Number(a.prisoner.capturedMonth)||0)-(Number(b.prisoner.capturedMonth)||0));
    const {holder,prisoner}=candidates[0];
    const approach=typeof random==='function'&&random()<.2?'rapid':'cautious';
    const result=startRescueMission(actor,holder,prisoner.id??prisoner.personId,approach,context.monthIndex||0);
    if(!result.ok)return {launched:false,reason:result.reason};
    actor.lastAIAction=`Sauvetage organisé chez ${holder.name||holder.faction} : ${prisoner.name||'un habitant'} doit être ramené au village.`;
    return {launched:true,mission:result.mission,target:holder.faction,teamSize:result.team.length,provisions:result.cost.food};
  }
  const AI_SABOTAGE_OPERATIONS=['delay_production','disrupt_construction','divert_expedition'];
  function startAISabotageMission(actor,target,operation,monthIndex=0){
    if(!actor||!target||actor===target)return {ok:false,reason:'invalid_participants'};
    if(!AI_SABOTAGE_OPERATIONS.includes(operation))return {ok:false,reason:'invalid_operation'};
    if(!Array.isArray(actor.diplomaticContacts)||!actor.diplomaticContacts.includes(target.faction))return {ok:false,reason:'target_not_known'};
    if((actor.missions||[]).length||actor.missionCooldown>0)return {ok:false,reason:'busy_or_cooldown'};
    actor.missions=Array.isArray(actor.missions)?actor.missions:[];
    const mission={id:'sabotage-'+(Number(monthIndex)||0)+'-'+(actor.missions.length+1),kind:'sabotage',type:'sabotage',status:'awaiting_resolution',targetFaction:target.faction,operation,startedMonth:Number(monthIndex)||0};
    actor.missions.push(mission);
    actor.lastAIAction='Une opération de sabotage est préparée ; sa résolution attend des règles validées.';
    return {ok:true,mission};
  }
  function resolveAISabotageMission(actor,target,mission,outcome='success',monthIndex=0){
    if(!actor||!target||!mission||mission.kind!=='sabotage'||mission.status!=='awaiting_resolution')return {ok:false,reason:'invalid_mission'};
    if(!Array.isArray(actor.missions)||!actor.missions.includes(mission))return {ok:false,reason:'mission_not_active'};
    if(mission.targetFaction!==target.faction)return {ok:false,reason:'wrong_target'};
    if(!AI_SABOTAGE_OPERATIONS.includes(mission.operation))return {ok:false,reason:'invalid_operation'};
    if(!['success','failure'].includes(outcome))return {ok:false,reason:'invalid_outcome'};
    target.sabotageHistory=Array.isArray(target.sabotageHistory)?target.sabotageHistory:[];
    const event={type:'sabotage',sourceFaction:actor.faction,operation:mission.operation,outcome,monthIndex:Number(monthIndex)||0,missionId:mission.id};
    target.sabotageHistory.unshift(event);
    target.sabotageHistory=target.sabotageHistory.slice(0,30);
    if(outcome==='failure'){
      target.suspicionByFaction=target.suspicionByFaction||{};
      target.suspicionByFaction[actor.faction]=(Number(target.suspicionByFaction[actor.faction])||0)+1;
      target.diplomacyHistory=Array.isArray(target.diplomacyHistory)?target.diplomacyHistory:[];
      target.diplomacyHistory.unshift({type:'sabotage_suspected',sourceFaction:actor.faction,operation:mission.operation,monthIndex:Number(monthIndex)||0});
      target.diplomacyHistory=target.diplomacyHistory.slice(0,30);
      actor.lastAIAction='Opération de sabotage échouée : la faction ciblée devient méfiante.';
    }else actor.lastAIAction='Opération de sabotage exécutée : action enregistrée chez la faction ciblée.';
    mission.status='completed';mission.outcome=outcome;mission.resolutionMonth=Number(monthIndex)||0;
    actor.missions=actor.missions.filter(m=>m!==mission);
    actor.missionCooldown=1;
    return {ok:true,outcome,targetFaction:target.faction,operation:mission.operation,event};
  }
  const AI_ESPIONAGE_OBJECTIVES=['stocks','intentions','defenses','expeditions'];
  const AI_ESPIONAGE_METHODS=['observation','infiltration'];
  function espionageStockBand(value,population){
    const stock=Math.max(0,Number(value)||0),need=Math.max(1,Number(population)||15);
    if(stock<need)return 'low';
    if(stock<need*2)return 'limited';
    return 'adequate';
  }
  function buildAIEspionageReport(target,objective,monthIndex=0){
    if(!target||!AI_ESPIONAGE_OBJECTIVES.includes(objective))return {ok:false,reason:'invalid_objective'};
    const report={objective,observedMonth:Number(monthIndex)||0,confidence:'approximate'};
    if(objective==='stocks')report.stocks=Object.fromEntries(['food','wood','fibres','stone','med'].map(k=>[k,espionageStockBand(target[k],target.pop)]));
    if(objective==='intentions')report.intentions=target.lastAIAction?'activity_observed':'no_clear_activity';
    if(objective==='defenses')report.defenses=(Number(target.security)||0)<35?'weak':(Number(target.security)||0)<70?'moderate':'strong';
    if(objective==='expeditions')report.expeditions=(target.missions||[]).filter(m=>m&&m.status!=='completed').map(m=>({kind:m.kind||m.type||'mission',status:m.status||'active'}));
    return {ok:true,report};
  }
  function startAIEspionageMission(actor,target,objective='stocks',method='observation',monthIndex=0){
    if(!actor||!target||actor===target||!Array.isArray(actor.people))return {ok:false,reason:'invalid_participants'};
    if(!AI_ESPIONAGE_OBJECTIVES.includes(objective))return {ok:false,reason:'invalid_objective'};
    if(!AI_ESPIONAGE_METHODS.includes(method))return {ok:false,reason:'invalid_method'};
    if(!Array.isArray(actor.diplomaticContacts)||!actor.diplomaticContacts.includes(target.faction))return {ok:false,reason:'target_not_known'};
    if((actor.missions||[]).length||actor.missionCooldown>0)return {ok:false,reason:'busy_or_cooldown'};
    const scouts=availableExpeditionScouts(actor);
    if(scouts.length<2)return {ok:false,reason:'no_safe_team'};
    actor.missions=Array.isArray(actor.missions)?actor.missions:[];
    let sequence=actor.missions.length+1,id='espionage-'+(Number(monthIndex)||0)+'-'+sequence;
    while(actor.missions.some(m=>m&&String(m.id)===id)){sequence++;id='espionage-'+(Number(monthIndex)||0)+'-'+sequence;}
    const mission={id,kind:'espionage',type:'espionage',status:'awaiting_resolution',targetFaction:target.faction,objective,method,team:scouts.slice(0,2).map(p=>p.index),startedMonth:Number(monthIndex)||0};
    const reserved=reserveMissionTeam(actor,mission);
    if(!reserved.ok)return reserved;
    actor.missions.push(mission);
    actor.lastAIAction='Une équipe mène une mission discrète de renseignement.';
    return {ok:true,mission,team:reserved.team};
  }
  function resolveAIEspionageMission(actor,target,mission,outcome='success',monthIndex=0){
    if(!actor||!target||!mission||mission.kind!=='espionage'||mission.status!=='awaiting_resolution')return {ok:false,reason:'invalid_mission'};
    if(!Array.isArray(actor.missions)||!actor.missions.includes(mission))return {ok:false,reason:'mission_not_active'};
    if(mission.targetFaction!==target.faction)return {ok:false,reason:'wrong_target'};
    if(!['success','failure'].includes(outcome))return {ok:false,reason:'invalid_outcome'};
    const indexes=Array.isArray(mission.team)?mission.team:[];
    if(indexes.length!==2||indexes.some((i,n)=>!Number.isInteger(i)||i<0||i>=actor.people.length||indexes.indexOf(i)!==n||String(actor.people[i]?.missionId)!==String(mission.id))){
      return {ok:false,reason:'invalid_mission_team'};
    }
    const result={ok:true,outcome,targetFaction:target.faction,objective:mission.objective};
    if(outcome==='success'){
      const built=buildAIEspionageReport(target,mission.objective,monthIndex);
      if(!built.ok)return built;
      actor.espionageReports=Array.isArray(actor.espionageReports)?actor.espionageReports:[];
      actor.espionageReports.unshift({...built.report,targetFaction:target.faction,missionId:mission.id});
      actor.espionageReports=actor.espionageReports.slice(0,10);
      result.report=built.report;
      actor.lastAIAction='Mission de renseignement réussie : informations partielles rapportées.';
    }else{
      target.suspicionByFaction=target.suspicionByFaction||{};
      target.suspicionByFaction[actor.faction]=(Number(target.suspicionByFaction[actor.faction])||0)+1;
      target.diplomacyHistory=Array.isArray(target.diplomacyHistory)?target.diplomacyHistory:[];
      target.diplomacyHistory.unshift({type:'espionage_suspected',sourceFaction:actor.faction,monthIndex:Number(monthIndex)||0});
      target.diplomacyHistory=target.diplomacyHistory.slice(0,30);
      actor.lastAIAction='Mission de renseignement échouée : la faction ciblée devient méfiante.';
      result.suspicion=target.suspicionByFaction[actor.faction];
    }
    indexes.forEach(i=>{const p=actor.people[i];delete p.missionId;p.fatigue=clamp((Number(p.fatigue)||0)+(outcome==='success'?5:10),0,100);});
    mission.status='completed';mission.outcome=outcome;mission.resolutionMonth=Number(monthIndex)||0;
    actor.missions=actor.missions.filter(m=>m!==mission);
    actor.missionCooldown=1;
    return result;
  }

  function advanceAIRescueMission(actor,mission,context={},random=Math.random){
    const monthIndex=Number(context.monthIndex)||0;
    const freeTeam=()=>{if(mission.id==null)return;(Array.isArray(actor.people)?actor.people:[]).forEach(p=>{if(p&&String(p.missionId??'')===String(mission.id))delete p.missionId;});};
    // A rescue with an explicit team must retain every unique member reservation.
    // Cancel it before any travel, tactic, resolution or return effect if ownership drifted.
    if(Array.isArray(mission.team)&&mission.team.length>0){
      const indexes=mission.team;
      const valid=indexes.every((i,n)=>Number.isInteger(i)&&i>=0&&i<actor.people.length&&indexes.indexOf(i)===n&&
        actor.people[i]&&String(actor.people[i].missionId)===String(mission.id));
      if(!valid){
        freeTeam();
        if(mission.animalId!=null)releaseAnimalFromMission(actor,mission.animalId,mission.id);
        mission.status='completed';mission.outcome='cancelled';mission.cancelReason='invalid_rescue_team';
        mission.team=[];
        actor.missionCooldown=1;
        actor.lastAIAction='Sauvetage annulé : équipe incomplète ou réservation incohérente. Aucun prisonnier ni récompense transféré.';
        return {ok:true,status:'completed',cancelled:true,reason:'invalid_rescue_team'};
      }
    }
    const holder=(context.factions||[]).find(v=>v&&v!==actor&&v.faction===mission.targetFaction&&Array.isArray(v.prisoners));
    if(!holder)return {ok:false,reason:'rescue_target_unavailable',pending:true};
    if(mission.status==='travelling'){
      mission.remaining=Math.max(0,(Number(mission.remaining)||0)-1);
      if(mission.remaining===0){mission.status='awaiting_patrol_decision';mission.arrivedMonth=monthIndex;}
      return {ok:true,status:mission.status,remaining:mission.remaining};
    }
    if(mission.status==='awaiting_patrol_decision'){
      const assessment=buildRescueAssessment(actor,holder,{...mission,status:'awaiting_resolution',rescueTactic:'hide'},mission.preparation||{});
      const security=Number(holder.security??50);
      const choice=assessment.ok&&security<45?'opening':'hide';
      const selected=chooseRescuePatrolTactic(mission,choice,monthIndex);
      if(!selected.ok)return selected;
      if(mission.status==='retreating')return {ok:true,status:mission.status,remaining:mission.remaining};
    }
    if(mission.status==='awaiting_resolution'){
      const resolved=resolveRescueMission(actor,holder,mission,monthIndex,random());
      if(!resolved.ok)return resolved;
      actor.lastAIAction=`Sauvetage ${resolved.outcome==='success'?'réussi':resolved.outcome==='partial_success'?'partiel':'échoué'} chez ${holder.name||holder.faction}.`;
      return {ok:true,status:mission.status,outcome:resolved.outcome,remaining:mission.remaining};
    }
    if(mission.status==='returning'){
      mission.remaining=Math.max(0,(Number(mission.remaining)||0)-1);
      if(mission.remaining>0)return {ok:true,status:mission.status,remaining:mission.remaining};
      freeTeam();
      const returned=completeRescueReturn(actor,holder,mission,monthIndex);
      if(!returned.ok&&returned.reason==='housing'){mission.status='awaiting_housing';mission.team=[];return returned;}
      if(!returned.ok)return returned;
      mission.status='completed';
      actor.missionCooldown=1;
      actor.lastAIAction=returned.resident?`${returned.resident.name||'Un habitant'} est rentré au village après un sauvetage.`:'Une équipe est rentrée sans libérer le prisonnier.';
      return {ok:true,status:'completed',outcome:returned.outcome,resident:returned.resident||null};
    }
    if(mission.status==='awaiting_housing'){
      // The team has already returned before housing is checked. Older saves may
      // still contain its reservation; release only links still owned by this mission.
      freeTeam();
      mission.team=[];
      const returned=completeRescueReturn(actor,holder,mission,monthIndex);
      if(!returned.ok)return returned;
      freeTeam();mission.status='completed';actor.missionCooldown=1;
      actor.lastAIAction=`${returned.resident?.name||'Un habitant'} a retrouvé son village après rétablissement du logement.`;
      return {ok:true,status:'completed',outcome:returned.outcome,resident:returned.resident||null};
    }
    if(mission.status==='retreating'){
      mission.remaining=Math.max(0,(Number(mission.remaining)||0)-1);
      if(mission.remaining===0){freeTeam();mission.status='completed';actor.missionCooldown=1;actor.lastAIAction='L’équipe IA a renoncé au sauvetage et est rentrée au village.';}
      return {ok:true,status:mission.status,remaining:mission.remaining};
    }
    return {ok:false,reason:'unknown_rescue_status'};
  }

  function advanceAIMissions(actor,context={},random=Math.random){
    initializeAIFaction(actor,context.seed||1,actor.aiIndex||0);
    if(actor.missionCooldown>0)actor.missionCooldown--;
    let completed=[];
    (actor.missions||[]).slice().forEach(m=>{
      // Espionage is resolved only by an explicit outcome; never process it as an expedition.
      if(m.kind==='sabotage'){
        // Do not let corrupted sabotage orders enter expedition resolution.
        if(!AI_SABOTAGE_OPERATIONS.includes(m.operation)||m.status!=='awaiting_resolution'){
          actor.missions=actor.missions.filter(x=>x!==m);
          actor.missionCooldown=1;
          actor.lastAIAction='Opération de sabotage annulée : ordre invalide.';
          completed.push({mission:m,cancelled:true,reason:'invalid_sabotage_order'});
        }else{
          const explicitOutcome=context.sabotageOutcomes?.[m.id];
          const target=(context.factions||[]).find(f=>f&&f!==actor&&f.faction===m.targetFaction);
          if(explicitOutcome&&target){
            const resolved=resolveAISabotageMission(actor,target,m,explicitOutcome,context.monthIndex||0);
            if(resolved.ok)completed.push({mission:m,sabotage:resolved});
            else completed.push({mission:m,pending:true,status:m.status,reason:resolved.reason});
          }else completed.push({mission:m,pending:true,status:m.status});
        }
        return;
      }
      if(m.kind==='espionage'){
        const valid=Array.isArray(m.team)&&m.team.length===2&&m.team.every((i,n)=>Number.isInteger(i)&&i>=0&&i<actor.people.length&&m.team.indexOf(i)===n&&String(actor.people[i]?.missionId)===String(m.id));
        if(!valid){
          (actor.people||[]).forEach(p=>{if(p&&String(p.missionId)===String(m.id))delete p.missionId;});
          actor.missions=actor.missions.filter(x=>x!==m);
          actor.missionCooldown=1;
          actor.lastAIAction='Mission de renseignement annulée : équipe incohérente.';
          completed.push({mission:m,cancelled:true,reason:'invalid_mission_team'});
        }else{
          const explicitOutcome=context.espionageOutcomes?.[m.id];
          const target=(context.factions||[]).find(f=>f&&f!==actor&&f.faction===m.targetFaction);
          if(explicitOutcome&&target){
            const resolved=resolveAIEspionageMission(actor,target,m,explicitOutcome,context.monthIndex||0);
            if(resolved.ok)completed.push({mission:m,espionage:resolved});
            else completed.push({mission:m,pending:true,status:m.status,reason:resolved.reason});
          }else completed.push({mission:m,pending:true,status:m.status});
        }
        return;
      }
      if(m.kind==='prisoner_rescue'){
        const rescue=advanceAIRescueMission(actor,m,context,random);
        if(rescue.status==='completed')actor.missions=actor.missions.filter(x=>x.id!==m.id);
        if(rescue.pending)actor.lastAIAction='Le sauvetage attend que la faction détentrice soit de nouveau disponible.';
        if(rescue.status==='completed')completed.push({mission:m,rescue});
        return;
      }
      const teamIndexes=missionTeamIndexes(m,actor);
      // AI expeditions always launch with two residents. If a save/runtime mutation
      // breaks either reservation, cancel safely instead of returning with a partial
      // or nonexistent team and granting resources to the settlement.
      const expectedTeamIndexes=Array.isArray(m.team)?[...new Set(m.team)]:[];
      const hasMalformedTeam=m.team!=null&&!Array.isArray(m.team);
      const hasInvalidTeamIndex=Array.isArray(m.team)&&m.team.some(index=>!Number.isInteger(index)||index<0||index>=actor.people.length);
      // Older saves can contain team-less expeditions; keep those migratable.
      // A non-empty team, however, must retain every unique resident reservation.
      if(hasMalformedTeam||(Array.isArray(m.team)&&m.team.length>0&&(hasInvalidTeamIndex||teamIndexes.length!==expectedTeamIndexes.length))){
        (actor.people||[]).forEach(person=>{if(person&&String(person.missionId)===String(m.id))delete person.missionId;});
        releaseMissionAnimal(actor,m.id,m.animalId??null);
        actor.missions=actor.missions.filter(x=>x!==m);
        actor.missionCooldown=1;
        actor.lastAIAction='Expédition annulée : équipe incomplète ou réservation incohérente. Aucune ressource rapportée.';
        completed.push({mission:m,cancelled:true,reason:'invalid_mission_team'});
        return;
      }
      // A companion explicitly assigned to an expedition must keep its unique identity
      // and reservation for the whole mission. Never return rewards with a missing,
      // ambiguous, available, or differently-owned companion.
      if(m.animalId!=null){
        const animalMatches=(Array.isArray(actor.animals)?actor.animals:[]).filter(animal=>animal&&
          [animal.id,animal.animalId].some(identity=>identity!=null&&String(identity).trim()!==''&&String(identity)===String(m.animalId)));
        const assignedAnimal=animalMatches.length===1?animalMatches[0]:null;
        const validAnimal=!!assignedAnimal&&!assignedAnimal.identityConflict&&
          String(assignedAnimal.missionId)===String(m.id)&&assignedAnimal.available!==true;
        if(!validAnimal){
          (actor.people||[]).forEach(person=>{if(person&&String(person.missionId)===String(m.id))delete person.missionId;});
          releaseAnimalFromMission(actor,m.animalId,m.id);
          actor.missions=actor.missions.filter(x=>x!==m);
          actor.missionCooldown=1;
          actor.lastAIAction='Expédition annulée : compagnon absent ou réservation incohérente. Aucune ressource rapportée.';
          completed.push({mission:m,cancelled:true,reason:'invalid_mission_animal'});
          return;
        }
      }
      if(m.pendingDecision){
        const choice=chooseAIExpeditionDecision(m,actor);
        if(choice){
          const decision=resolveExpeditionDecision(m,actor,choice);
          if(!decision.ok&&decision.reason==='insufficient_provisions'){
            const fallback=expeditionDecisionOptions(m,actor).find(option=>option.id==='press_on');
            if(fallback)resolveExpeditionDecision(m,actor,fallback.id);
          }
        }
      } else {
        const members=teamIndexes.map(i=>actor.people[i]);
        const skill=members.length?members.reduce((n,p)=>n+(p.skill||1),0)/members.length:1;
        const fatigue=members.length?members.reduce((n,p)=>n+(p.fatigue||0),0)/members.length:0;
        const weather=context.weather||'calm';
        if(m.route&&!m.weatherDelayApplied&&weather!=='calm'){
          const slowed=routeEstimate(m.route,weather);
          if(slowed.roundTripDays-(m.travelDays||m.route.roundTripDays)>=15){
            const ration=chargeExpeditionAnimalExtension(actor,m,1);
            m.weatherDelayApplied=true;
            if(ration.ok)m.remaining=Math.max(0,(Number(m.remaining)||0))+1;
          }
        }
        const outcome=resolveTravelMonth(m,{scoutSkill:skill,teamFatigue:fatigue,weather},random);
        m.risk=outcome.risk;
        if(outcome.incident){m.pendingDecision={incident:outcome.incident,weather};const choice=chooseAIExpeditionDecision(m,actor);if(choice)resolveExpeditionDecision(m,actor,choice);}
        else m.remaining=Math.max(0,(m.remaining||0)-1);
      }
      if((m.remaining||0)<=0){
        const node=actor.localNodes?.[m.nodeId];
        const result=resolveExpeditionReturn(m,node);
        if(result.gain>0&&result.resource)actor[result.resource]=(actor[result.resource]||0)+result.gain;
        actor.knownNodes=[...new Set([...(actor.knownNodes||[]),...(m.route?.nodes||[]),m.nodeId])];
        if(context.sharedWorld){const worldResult=updateSharedWorldDiscovery(context.sharedWorld,actor.faction,m.route?.nodes||[m.nodeId],context.year||1,context.monthIndex||0);actor.lastWorldDiscoveries=worldResult;actor.knownRivals=[...(context.sharedWorld.sightingsBy?.[actor.faction]||[])];actor.contactedRivals=[...(context.sharedWorld.contactsBy?.[actor.faction]||[])];}
        // Le compagnon et les éclaireurs rentrent; leur fatigue est individuelle.
        // Apply return bonuses only to declared expedition members, but clear any
        // stale reservation still owned by this mission (for example after a save migration).
        teamIndexes.forEach(i=>{const p=actor.people?.[i];if(p){delete p.missionId;p.fatigue=clamp((p.fatigue||0)-3,0,100);p.skill=clamp((p.skill||1)+.05,1,5);}});
        (actor.people||[]).forEach(person=>{if(person&&String(person.missionId)===String(m.id))delete person.missionId;});
        releaseMissionAnimal(actor,m.id,m.animalId??null);
        const offer=animalEncounter(actor,m.nodeId,random);
        if(offer&&(actor.food||0)>=(actor.pop||0)*1.2+2){const adopted=adoptAnimal(actor,offer);if(adopted.ok)actor.lastAIAction=`Expédition revenue : ${result.gain} ${result.resource||'ressources'} et rencontre avec un ${offer.name.toLowerCase()} accueilli.`;else actor.lastAIAction=`Expédition revenue : ${result.gain} ${result.resource||'ressources'}.`;}
        else actor.lastAIAction=`Expédition revenue de ${m.nodeId} : ${result.gain} ${result.resource||'ressources'} rapportées.`;
        actor.expeditionsReturned=(actor.expeditionsReturned||0)+1;actor.missionCooldown=1;completed.push({mission:m,result});
        actor.missions=actor.missions.filter(x=>x.id!==m.id);
      }
    });
    const cancelledMissionThisTick=completed.some(item=>item&&(item.cancelled===true||item.rescue?.cancelled===true));
    if(!actor.missions.length&&!cancelledMissionThisTick){
      const rescue=planAIRescueMission(actor,context,random);
      if(rescue.launched)completed.push({launched:rescue.mission});
      else {const launched=planAIMission(actor,context,random);if(launched.launched)completed.push({launched:launched.mission});}
    }
    return {completed,active:(actor.missions||[]).length,knownNodes:(actor.knownNodes||[]).length,launched:completed.some(x=>x.launched)};
  }


  // Monde partagé : implantations distinctes, découverte asymétrique et premiers contacts.
  const FACTIONS=['blue','black','girls'];
  const WORLD_ANCHORS=[{x:12,y:22},{x:84,y:18},{x:86,y:83},{x:15,y:85},{x:52,y:4},{x:51,y:65}];
  const WORLD_REGION_COORDS={meadow:{x:20,y:28},deep:{x:76,y:24},marsh:{x:80,y:75},rock:{x:23,y:78},cave:{x:52,y:10},clearing:{x:51,y:55}};
  function worldRng(seed){let x=(Number(seed)||1)>>>0;return ()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296;};}
  function createSharedWorld(seed=1,playerFaction='blue'){
    const rnd=worldRng(seed^0x5f3759df), anchors=WORLD_ANCHORS.map(x=>({...x}));
    for(let i=anchors.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[anchors[i],anchors[j]]=[anchors[j],anchors[i]];}
    const order=[playerFaction,...FACTIONS.filter(f=>f!==playerFaction)];
    const settlements={}; order.forEach((f,i)=>{const a=anchors[i],x=a.x+Math.round((rnd()-.5)*5),y=a.y+Math.round((rnd()-.5)*5);const region=Object.entries(WORLD_REGION_COORDS).sort((u,v)=>Math.hypot(u[1].x-x,u[1].y-y)-Math.hypot(v[1].x-x,v[1].y-y))[0][0];settlements[f]={faction:f,x,y,region};});
    return {version:1,seed:Number(seed)||1,settlements,discoveredBy:Object.fromEntries(FACTIONS.map(f=>[f,['clearing']])),sightingsBy:Object.fromEntries(FACTIONS.map(f=>[f,[]])),contactsBy:Object.fromEntries(FACTIONS.map(f=>[f,[]])),lastUpdate:0};
  }
  function updateSharedWorldDiscovery(world,faction,nodes=[],year=1,monthIndex=0){
    if(!world||!FACTIONS.includes(faction))return {newSightings:[],newContacts:[],explored:[]};
    world.discoveredBy=world.discoveredBy||Object.fromEntries(FACTIONS.map(f=>[f,['clearing']]));
    world.sightingsBy=world.sightingsBy||Object.fromEntries(FACTIONS.map(f=>[f,[]]));
    world.contactsBy=world.contactsBy||Object.fromEntries(FACTIONS.map(f=>[f,[]]));
    const known=new Set(world.discoveredBy[faction]||['clearing']);
    const explored=[]; (nodes||[]).forEach(n=>{if(WORLD_REGION_COORDS[n]&&!known.has(n)){known.add(n);explored.push(n);}});
    world.discoveredBy[faction]=[...known];
    const own=world.settlements[faction], newSightings=[],newContacts=[];
    for(const rival of FACTIONS.filter(f=>f!==faction)){
      const settlement=world.settlements[rival];
      const nearest=[...known].map(n=>WORLD_REGION_COORDS[n]).filter(Boolean).reduce((m,c)=>Math.min(m,Math.hypot(c.x-settlement.x,c.y-settlement.y)),Infinity);
      const seen=(world.sightingsBy[faction]||[]).includes(rival);
      if(nearest<=31&&!seen){world.sightingsBy[faction].push(rival);newSightings.push({faction:rival,distance:Number(nearest.toFixed(1)),x:settlement.x,y:settlement.y,year,monthIndex});}
      const contacted=(world.contactsBy[faction]||[]).includes(rival);
      if(nearest<=15&&!contacted){world.contactsBy[faction].push(rival);newContacts.push({faction:rival,distance:Number(nearest.toFixed(1)),year,monthIndex});}
    }
    world.lastUpdate=monthIndex;
    return {newSightings,newContacts,explored,knownNodes:[...known]};
  }
  // Diplomatie autonome entre civilisations IA : seuls les contacts réciproques autorisent les échanges.
  function ensureAIRelation(world,a,b){
    world.aiRelations=world.aiRelations||[];
    let r=world.aiRelations.find(x=>(x.a===a&&x.b===b)||(x.a===b&&x.b===a));
    if(!r){r={a,b,score:0,history:[],treaties:[],lastActionMonth:-1};world.aiRelations.push(r);}
    r.history=r.history||[];r.treaties=r.treaties||[];return r;
  }
  function recordAIRelation(r,entry){r.history.unshift({...entry});r.history=r.history.slice(0,30);}
  function aiTradeBetween(a,b,relation,monthIndex){
    const candidates=[
      {give:'wood',receive:'fibres',giveAmount:4,receiveAmount:4},
      {give:'fibres',receive:'wood',giveAmount:4,receiveAmount:4},
      {give:'food',receive:'med',giveAmount:6,receiveAmount:2},
      {give:'med',receive:'food',giveAmount:2,receiveAmount:6},
      {give:'stone',receive:'wood',giveAmount:3,receiveAmount:4}
    ];
    const reserve={food:(a.pop||15)*1.25,wood:12,fibres:8,stone:5,med:2};
    const reserveFor=(village,resource)=>resource==='wood'
      ?Math.max(reserve.wood,village.faction==='black'?Math.max(18,(village.pop||15)*1.2):Math.max(30,(village.pop||15)*2.5))
      :(reserve[resource]||0);
    const viable=candidates.filter(o=>(a[o.give]||0)>=o.giveAmount&&(b[o.receive]||0)>=o.receiveAmount&&((a[o.give]||0)-o.giveAmount)>=reserveFor(a,o.give)&&((b[o.receive]||0)-o.receiveAmount)>=reserveFor(b,o.receive));
    if(!viable.length)return null;
    const shortage={food:(b.pop||15)*1.5,wood:20,fibres:15,stone:10,med:5};
    viable.sort((x,y)=>((b[x.receive]||0)/Math.max(1,shortage[x.receive]||1))-((b[y.receive]||0)/Math.max(1,shortage[y.receive]||1)));
    const o=viable[0];a[o.give]-=o.giveAmount;b[o.give]=(b[o.give]||0)+o.giveAmount;b[o.receive]-=o.receiveAmount;a[o.receive]=(a[o.receive]||0)+o.receiveAmount;
    relation.score=clamp(relation.score+3,-100,100);
    const entry={type:'trade',monthIndex,giveFaction:a.faction,receiveFaction:b.faction,...o};recordAIRelation(relation,entry);
    recordRelation(a,{type:'ai_trade',partner:b.faction,monthIndex,...o});recordRelation(b,{type:'ai_trade',partner:a.faction,monthIndex,...o});return entry;
  }
  function resolveDiplomaticVisit(visitor,host,monthIndex=0){
    if(!visitor||!host||visitor===host)return {ok:false,reason:'invalid'};
    if((visitor.food||0)<2)return {ok:false,reason:'visitor_food'};
    visitor.food-=2;
    visitor.relation=clamp((visitor.relation||0)+4,-100,100);
    host.relation=clamp((host.relation||0)+2,-100,100);
    recordRelation(visitor,{type:'visit_sent',partner:host.faction||null,monthIndex,cost:2});
    recordRelation(host,{type:'visit_received',partner:visitor.faction||null,monthIndex});
    return {ok:true,visitor:visitor.faction||null,host:host.faction||null,visitorRelation:visitor.relation,hostRelation:host.relation};
  }
  function resolveMutualAid(donor,recipient,resource='food',amount=3,monthIndex=0){
    if(!donor||!recipient||donor===recipient||!['food','wood','fibres','stone','med'].includes(resource))return {ok:false,reason:'invalid'};
    amount=Math.max(1,Math.floor(Number(amount)||0));
    const reserve=resource==='food'?(donor.pop||15)*1.5+2:resource==='wood'?14:resource==='fibres'?8:resource==='stone'?5:2;
    if((donor[resource]||0)-amount<reserve)return {ok:false,reason:'reserve'};
    donor[resource]-=amount;recipient[resource]=(recipient[resource]||0)+amount;
    donor.relation=clamp((donor.relation||0)+3,-100,100);recipient.relation=clamp((recipient.relation||0)+5,-100,100);
    recordRelation(donor,{type:'aid_sent',partner:recipient.faction||null,resource,amount,monthIndex});
    recordRelation(recipient,{type:'aid_received',partner:donor.faction||null,resource,amount,monthIndex});
    return {ok:true,resource,amount,donor:donor.faction||null,recipient:recipient.faction||null};
  }
  const SHARED_PROJECT_RESERVE={wood:12,fibres:8};
  function preservesSharedProjectReserve(actor,woodCost,fibreCost){
    return (Number(actor?.wood)||0)-woodCost>=SHARED_PROJECT_RESERVE.wood&&
      (Number(actor?.fibres)||0)-fibreCost>=SHARED_PROJECT_RESERVE.fibres;
  }
  function resolveJointProject(a,b,relation,monthIndex=0,world=null){
    if(!a||!b||!relation)return {ok:false,reason:'invalid'};
    const treaty=(relation.treaties||[]).find(t=>t.type==='cooperation'&&t.status==='active'&&monthIndex<=t.endMonth);
    if(!treaty)return {ok:false,reason:'no_cooperation'};
    relation.project=relation.project||{type:'shared_clearing',progress:0,required:3,completed:0};
    if(relation.project.completed)return {ok:false,reason:'already_completed'};
    if((a.wood||0)<2||(b.wood||0)<2||(a.fibres||0)<1||(b.fibres||0)<1)return {ok:false,reason:'resources'};
    // Shared-project contributions must preserve the same protected timber/fibre reserves as autonomous trade.
    if(!preservesSharedProjectReserve(a,2,1)||!preservesSharedProjectReserve(b,2,1))return {ok:false,reason:'reserve'};
    a.wood-=2;b.wood-=2;a.fibres-=1;b.fibres-=1;
    relation.project.progress++;
    recordRelation(a,{type:'joint_project_contribution',partner:b.faction||null,monthIndex,progress:relation.project.progress});
    recordRelation(b,{type:'joint_project_contribution',partner:a.faction||null,monthIndex,progress:relation.project.progress});
    if(relation.project.progress>=relation.project.required){
      relation.project.completed=1;relation.score=clamp((relation.score||0)+5,-100,100);
      a.morale=clamp((a.morale||50)+3,0,100);b.morale=clamp((b.morale||50)+3,0,100);
      if(world){world.infrastructure=world.infrastructure||[];const def=SHARED_PROJECT_TYPES.bridge;if(!world.infrastructure.some(x=>x.type==='bridge'&&(x.partners||[]).includes(a.faction)&&(x.partners||[]).includes(b.faction)))world.infrastructure.push({id:`INF-AI-${a.faction}-${b.faction}-${monthIndex}`,type:'bridge',label:def.label,emoji:def.emoji,edge:[...def.edge],factor:def.factor,partners:[a.faction,b.faction],completedMonth:monthIndex});}
      relation.project.completedMonth=monthIndex;
      recordAIRelation(relation,{type:'joint_project_completed',monthIndex,project:relation.project.type});
      return {ok:true,completed:true,progress:relation.project.progress,project:relation.project.type};
    }
    recordAIRelation(relation,{type:'joint_project_progress',monthIndex,progress:relation.project.progress});
    return {ok:true,completed:false,progress:relation.project.progress,project:relation.project.type};
  }


  // Infrastructures partagées : les projets achevés modifient réellement les trajets.
  const SHARED_PROJECT_TYPES={
    bridge:{label:'Pont de la clairière',emoji:'🌉',edge:['clearing','rock'],factor:.78,description:'Raccourcit le passage entre la clairière et les berges rocheuses.'},
    boardwalk:{label:'Passerelle des marais',emoji:'🪵',edge:['clearing','marsh'],factor:.82,description:'Facilite la traversée entre la clairière et les marais.'},
    trail:{label:'Sentier balisé',emoji:'🪧',edge:['meadow','deep'],factor:.88,description:'Rend le chemin entre la prairie et la forêt profonde plus direct.'}
  };
  function startSharedProject(player,partner,world,type,monthIndex=0){
    if(!player||!partner||!world||!SHARED_PROJECT_TYPES[type])return {ok:false,reason:'invalid'};
    if(!partner.known)return {ok:false,reason:'not_met'};
    if((partner.relation||0)<20)return {ok:false,reason:'trust'};
    world.sharedProjects=world.sharedProjects||[];
    const existing=world.sharedProjects.find(x=>x.status==='active'&&[x.playerFaction,x.partnerFaction].includes(player.faction)&&[x.playerFaction,x.partnerFaction].includes(partner.faction));
    if(existing)return {ok:false,reason:'project_active',project:existing};
    if((player.wood||0)<1||(player.fibres||0)<1)return {ok:false,reason:'player_resources'};
    if((partner.wood||0)<1||(partner.fibres||0)<1)return {ok:false,reason:'partner_resources'};
    const project={id:`SP-${player.faction}-${partner.faction}-${monthIndex}-${world.sharedProjects.length+1}`,type,playerFaction:player.faction,partnerFaction:partner.faction,progress:0,required:3,status:'active',createdMonth:monthIndex,lastProgressMonth:null};
    world.sharedProjects.push(project);
    recordRelation(player,{type:'shared_project_proposed',partner:partner.faction,project:type,monthIndex});
    recordRelation(partner,{type:'shared_project_accepted',partner:player.faction,project:type,monthIndex});
    return {ok:true,project:{...project},costPerStage:{wood:1,fibres:1},totalStages:3};
  }
  function advanceSharedProjects(world,actors,monthIndex=0){
    if(!world||!Array.isArray(actors))return {advanced:[],completed:[],paused:[]};
    world.sharedProjects=world.sharedProjects||[];world.infrastructure=world.infrastructure||[];
    const factionCounts=new Map();
    actors.filter(Boolean).forEach(actor=>factionCounts.set(actor.faction,(factionCounts.get(actor.faction)||0)+1));
    const byFaction=new Map(actors.filter(Boolean).filter(a=>factionCounts.get(a.faction)===1).map(a=>[a.faction,a]));
    const advanced=[],completed=[],paused=[];
    for(const project of world.sharedProjects){
      // Ignore malformed ledger slots without blocking the remaining valid projects.
      if(!project||typeof project!=='object')continue;
      // A completed project is terminal: it must never consume another monthly contribution or duplicate its infrastructure.
      if(project.status==='completed')continue;
      if(monthIndex<=project.createdMonth||project.lastProgressMonth===monthIndex)continue;
      const a=byFaction.get(project.playerFaction),b=byFaction.get(project.partnerFaction);
      const ambiguous=(factionCounts.get(project.playerFaction)||0)>1||(factionCounts.get(project.partnerFaction)||0)>1;
      // Resume only when both participants are uniquely represented; never pick an arbitrary duplicate village.
      if(project.status==='paused'&&['participant_missing','participant_ambiguous'].includes(project.pauseReason)&&a&&b&&!ambiguous){
        project.status='active';
        delete project.pauseReason;
      }
      if(project.status!=='active')continue;
      // A damaged or legacy save may contain an unknown project type. Quarantine it before
      // touching either village's resources; never let a missing definition crash the month.
      if(!SHARED_PROJECT_TYPES[project.type]){project.status='paused';project.pauseReason='invalid_project_type';paused.push(project.id);continue;}
      if(ambiguous){project.status='paused';project.pauseReason='participant_ambiguous';paused.push(project.id);continue;}
      if(!a||!b){project.status='paused';project.pauseReason='participant_missing';paused.push(project.id);continue;}
      if((a.wood||0)<1||(a.fibres||0)<1||(b.wood||0)<1||(b.fibres||0)<1){project.pauseReason='resources';paused.push(project.id);continue;}
      // Ongoing player/partner projects must preserve the same 12-wood / 8-fibre hard reserves as their initial contribution.
      if(!preservesSharedProjectReserve(a,1,1)||!preservesSharedProjectReserve(b,1,1)){project.pauseReason='reserve';paused.push(project.id);continue;}
      a.wood-=1;a.fibres-=1;b.wood-=1;b.fibres-=1;
      project.progress++;project.lastProgressMonth=monthIndex;delete project.pauseReason;
      recordRelation(a,{type:'shared_project_stage',partner:b.faction,project:project.type,progress:project.progress,monthIndex});
      recordRelation(b,{type:'shared_project_stage',partner:a.faction,project:project.type,progress:project.progress,monthIndex});
      advanced.push({id:project.id,progress:project.progress,type:project.type});
      if(project.progress>=project.required){
        project.status='completed';project.completedMonth=monthIndex;
        const def=SHARED_PROJECT_TYPES[project.type];
        world.infrastructure.push({id:`INF-${project.id}`,type:project.type,label:def.label,emoji:def.emoji,edge:[...def.edge],factor:def.factor,partners:[project.playerFaction,project.partnerFaction],completedMonth:monthIndex});
        a.relation=clamp((a.relation||0)+5,-100,100);b.relation=clamp((b.relation||0)+5,-100,100);
        a.morale=clamp((a.morale??70)+2,0,100);b.morale=clamp((b.morale??70)+2,0,100);
        recordRelation(a,{type:'shared_project_completed',partner:b.faction,project:project.type,monthIndex});
        recordRelation(b,{type:'shared_project_completed',partner:a.faction,project:project.type,monthIndex});
        completed.push({id:project.id,type:project.type,label:def.label,partners:[a.faction,b.faction]});
      }
    }
    return {advanced,completed,paused};
  }
  function applySharedInfrastructure(graph,infrastructure=[],faction=null){
    const out={};Object.entries(graph||ROUTE_GRAPH).forEach(([from,edges])=>{out[from]=edges.map(e=>({...e}));});
    (infrastructure||[]).filter(x=>x&&x.factor>0&&(!faction||(x.partners||[]).includes(faction))).forEach(item=>{
      const [a,b]=item.edge||[];if(!a||!b)return;
      for(const [from,to] of [[a,b],[b,a]]){const edge=(out[from]||[]).find(e=>e.to===to);if(edge)edge.distance=Number((edge.distance*item.factor).toFixed(2));}
    });
    return out;
  }

  // Strategic orientation changes the order of diplomatic choices, never their costs or outcomes.
  function aiStrategicDiplomacyPreference(a,b){
    const personalities=[a?.strategicPersonality,b?.strategicPersonality];
    if(personalities.includes('independent'))return 'independent';
    if(personalities.includes('commercial'))return 'trade';
    if(personalities.includes('cautious')||personalities.includes('ambitious'))return 'cooperation';
    const factions=[a?.faction,b?.faction];
    if(factions.includes('black'))return 'trade';
    if(factions.includes('blue'))return 'cooperation';
    return 'balanced';
  }
  function advanceAIDiplomacy(actors,world,monthIndex=0,random=Math.random){
    if(!world||!Array.isArray(actors))return {contacts:0,actions:[],treaties:[]};
    world.contactsBy=world.contactsBy||{};const actions=[],newTreaties=[];let contacts=0;
    for(let i=0;i<actors.length;i++)for(let j=i+1;j<actors.length;j++){
      const a=actors[i],b=actors[j];if(!a||!b||!FACTIONS.includes(a.faction)||!FACTIONS.includes(b.faction))continue;
      if(!(world.contactsBy[a.faction]||[]).includes(b.faction)||!(world.contactsBy[b.faction]||[]).includes(a.faction))continue;
      contacts++;const rel=ensureAIRelation(world,a.faction,b.faction);
      if(rel.firstContactMonth===undefined){rel.firstContactMonth=monthIndex;recordAIRelation(rel,{type:'first_contact',monthIndex});}
      a.diplomaticContacts=a.diplomaticContacts||[];b.diplomaticContacts=b.diplomaticContacts||[];
      if(!a.diplomaticContacts.includes(b.faction))a.diplomaticContacts.push(b.faction);
      if(!b.diplomaticContacts.includes(a.faction))b.diplomaticContacts.push(a.faction);
      rel.treaties.forEach(t=>{if(t.status==='active'&&monthIndex>t.endMonth){t.status='expired';recordAIRelation(rel,{type:'treaty_expired',treaty:t.type,monthIndex});}});
      if(monthIndex%3!==0||rel.lastActionMonth===monthIndex)continue;rel.lastActionMonth=monthIndex;
      const active=rel.treaties.some(t=>t.status==='active'&&monthIndex<=t.endMonth);
      const cooperationActive=rel.treaties.some(t=>t.type==='cooperation'&&t.status==='active'&&monthIndex<=t.endMonth);
      if(monthIndex%3===0&&cooperationActive&&rel.project?.completed!==1&&random()<.55){const project=resolveJointProject(a,b,rel,monthIndex,world);if(project.ok){actions.push({type:'joint_project',a:a.faction,b:b.faction,...project});continue;}}
      if(monthIndex%3===0&&random()<.20){const aNeed=(a.pop||15)*1.15,bNeed=(b.pop||15)*1.15;let aid=null;if((a.food||0)<aNeed&&(b.food||0)>=(b.pop||15)*1.8)aid=resolveMutualAid(b,a,'food',3,monthIndex);else if((b.food||0)<bNeed&&(a.food||0)>=(a.pop||15)*1.8)aid=resolveMutualAid(a,b,'food',3,monthIndex);if(aid?.ok){actions.push({type:'aid',...aid});continue;}}
      const strategicPreference=a.strategicProfile&&b.strategicProfile?aiStrategicDiplomacyPreference(a,b):'balanced';
      const canCooperate=!active&&rel.score>=35&&a.food>=(a.pop||15)*1.5&&b.food>=(b.pop||15)*1.5;
      const tryCooperation=()=>{if(!canCooperate||random()>=.16)return false;const t={type:'cooperation',status:'active',startMonth:monthIndex,endMonth:monthIndex+11};rel.treaties.push(t);newTreaties.push({...t,a:a.faction,b:b.faction});rel.score=clamp(rel.score+3,-100,100);recordAIRelation(rel,{type:'treaty_signed',treaty:t.type,monthIndex});actions.push({type:'treaty',a:a.faction,b:b.faction,treaty:t.type});return true;};
      const tryTrade=()=>{if(rel.score< -10||random()>=.42)return false;const trade=aiTradeBetween(a,b,rel,monthIndex);if(trade){actions.push(trade);return true;}return false;};
      if(strategicPreference==='cooperation'&&tryCooperation())continue;
      if(strategicPreference==='trade'&&tryTrade())continue;
      if(!active&&rel.score>=15&&random()<.22){const t={type:'non_aggression',status:'active',startMonth:monthIndex,endMonth:monthIndex+11};rel.treaties.push(t);newTreaties.push({...t,a:a.faction,b:b.faction});rel.score=clamp(rel.score+2,-100,100);recordAIRelation(rel,{type:'treaty_signed',treaty:t.type,monthIndex});actions.push({type:'treaty',a:a.faction,b:b.faction,treaty:t.type});continue;}
      if(strategicPreference!=='cooperation'&&strategicPreference!=='independent'&&tryCooperation())continue;
      if(!active&&rel.score>=0&&random()<.18){const visit=resolveDiplomaticVisit(a,b,monthIndex);if(visit.ok){actions.push({type:'visit',a:a.faction,b:b.faction,...visit});continue;}}
      if(strategicPreference!=='trade'&&strategicPreference!=='independent'&&tryTrade())continue;
      if(rel.score>0&&random()<.08){rel.score=clamp(rel.score-1,-100,100);recordAIRelation(rel,{type:'cooling',monthIndex});}
    }
    return {contacts,actions,treaties:newTreaties,relations:world.aiRelations||[]};
  }
  function sharedWorldStatus(world,faction){
    if(!world)return {settlement:null,sightings:[],contacts:[]};
    return {settlement:world.settlements?.[faction]||null,sightings:[...(world.sightingsBy?.[faction]||[])],contacts:[...(world.contactsBy?.[faction]||[])]};
  }

  // Diplomatie : cadeaux et troc utilisent les stocks réels, sans révéler les réserves du rival.
  const TRADE_VALUES={food:.7,wood:1,fibres:1,stone:1.2,med:1.8,tools:2.4};
  function recordRelation(actor,entry){
    actor.diplomacyHistory=actor.diplomacyHistory||[];
    actor.diplomacyHistory.unshift({...entry});
    actor.diplomacyHistory=actor.diplomacyHistory.slice(0,20);
  }
  function sendDiplomaticGift(sender,rival,resource='food',amount=3){
    amount=Math.max(1,Math.floor(Number(amount)||0));
    if(!sender||!rival||!['food','wood','fibres','stone','med'].includes(resource))return {ok:false,reason:'invalid'};
    if((sender[resource]||0)<amount)return {ok:false,reason:'stock'};
    sender[resource]-=amount;
    rival[resource]=(rival[resource]||0)+amount;
    rival.relation=clamp((rival.relation||0)+Math.min(14,4+amount*1.5),-100,100);
    recordRelation(rival,{type:'gift_received',resource,amount,delta:Math.min(14,4+amount*1.5)});
    recordRelation(sender,{type:'gift_sent',resource,amount,rival:rival.faction||null});
    return {ok:true,resource,amount,relation:rival.relation};
  }
  function resolveTradeOffer(sender,rival,offer){
    const give=offer?.give,receive=offer?.receive;
    const giveAmount=Math.max(1,Math.floor(Number(offer?.giveAmount)||0));
    const receiveAmount=Math.max(1,Math.floor(Number(offer?.receiveAmount)||0));
    if(!sender||!rival||!TRADE_VALUES[give]||!TRADE_VALUES[receive]||give===receive)return {ok:false,accepted:false,reason:'invalid'};
    if((sender[give]||0)<giveAmount)return {ok:false,accepted:false,reason:'sender_stock'};
    const ratio=(giveAmount*TRADE_VALUES[give])/(receiveAmount*TRADE_VALUES[receive]);
    const relation=clamp(Number(rival.relation)||0,-100,100);
    const threshold=.78-relation*.0015;
    if((rival[receive]||0)<receiveAmount){
      rival.relation=clamp(relation-1,-100,100);
      recordRelation(rival,{type:'trade_declined',reason:'unavailable',give,receive});
      recordRelation(sender,{type:'trade_refused',reason:'unavailable',give,receive});
      return {ok:true,accepted:false,reason:'unavailable',relation:rival.relation};
    }
    if(ratio<threshold){
      rival.relation=clamp(relation-2,-100,100);
      recordRelation(rival,{type:'trade_declined',reason:'unbalanced',give,receive});
      recordRelation(sender,{type:'trade_refused',reason:'unbalanced',give,receive});
      return {ok:true,accepted:false,reason:'unbalanced',relation:rival.relation,ratio};
    }
    sender[give]-=giveAmount; rival[give]=(rival[give]||0)+giveAmount;
    rival[receive]-=receiveAmount; sender[receive]=(sender[receive]||0)+receiveAmount;
    rival.relation=clamp(relation+3,-100,100);
    recordRelation(rival,{type:'trade_completed',give, giveAmount,receive,receiveAmount,delta:3});
    recordRelation(sender,{type:'trade_completed',rival:rival.faction||null,give,giveAmount,receive,receiveAmount});
    return {ok:true,accepted:true,give,giveAmount,receive,receiveAmount,relation:rival.relation,ratio};
  }


  const PRISONER_RANSOM_RESOURCES=new Set(['food','wood','fibres','stone','med','tools']);
  function hasActiveNonAggression(relation,monthIndex=0){
    const treaties=Array.isArray(relation?.treaties)?relation.treaties:[];
    return treaties.some(t=>t&&t.type==='non_aggression'&&(t.status===undefined||t.status==='active')&&
      (t.endMonth===undefined||Number(monthIndex)<=Number(t.endMonth)));
  }
  function isUniqueResident(person){
    return person?.unique===true||person?.isUnique===true||person?.isSpecial===true||
      person?.special===true||person?.characterType==='unique'||person?.role==='unique'||person?.role==='special';
  }
  function prisonerResidentSnapshot(prisoner){
    if(prisoner?.resident&&typeof prisoner.resident==='object'&&!Array.isArray(prisoner.resident))
      return JSON.parse(JSON.stringify(prisoner.resident));
    const {ownerFaction,captorFaction,capturedMonth,resident,...person}=prisoner||{};
    return JSON.parse(JSON.stringify(person));
  }
  function canReceivePrisoner(owner,prisoner){
    const capacity=Math.max(0,(Number(owner?.houses)||0)*2);
    if((Number(owner?.pop)||0)>=capacity)return {ok:false,reason:'housing'};
    const id=prisoner?.id??prisoner?.personId;
    if(id!=null&&(owner.people||[]).some(p=>String(p?.id??p?.personId)===String(id)))
      return {ok:false,reason:'duplicate_resident'};
    return {ok:true};
  }
  function restorePrisonerToOwner(owner,prisoner){
    const resident=prisonerResidentSnapshot(prisoner);
    if(resident.id==null&&prisoner?.id!=null)resident.id=prisoner.id;
    if(resident.personId==null&&resident.id==null&&prisoner?.personId!=null)resident.personId=prisoner.personId;
    delete resident.missionId;
    owner.people=Array.isArray(owner.people)?owner.people:[];
    owner.people.push(resident);
    owner.pop=(Number(owner.pop)||0)+1;
    return resident;
  }
  function resolveCapture(captor,target,relation,monthIndex=0){
    if(!captor||!target||captor===target||!Array.isArray(target.people))
      return {ok:false,reason:'invalid_participants'};
    const relationScore=typeof relation==='number'?relation:Number(relation?.score??relation?.relation??target.relation??0);
    if(!Number.isFinite(relationScore)||relationScore>-20)return {ok:false,reason:'relation'};
    if(hasActiveNonAggression(relation,monthIndex)||hasActiveNonAggression(captor,monthIndex)||hasActiveNonAggression(target,monthIndex))
      return {ok:false,reason:'non_aggression_pact'};
    const prisoners=Array.isArray(captor.prisoners)?captor.prisoners:(captor.prisoners=[]);
    if(prisoners.length>=3)return {ok:false,reason:'capacity'};
    if((Number(captor.food)||0)<2)return {ok:false,reason:'provisions'};
    const identityCounts=new Map();
    target.people.forEach(p=>{const id=p?.id??p?.personId;if(id!=null&&String(id).trim()!=='')identityCounts.set(String(id),(identityCounts.get(String(id))||0)+1);});
    const eligible=target.people.filter(p=>{
      const id=p?.id??p?.personId;
      return p&&!p.missionId&&!p.identityConflict&&!isUniqueResident(p)&&
        (id==null||String(id).trim()===''||(identityCounts.get(String(id))||0)===1);
    });
    if(!eligible.length)return {ok:false,reason:'no_eligible_resident'};
    // Check both participating factions before spending provisions or moving the resident.
    const hasIdentity=(records,id,except=null)=>Array.isArray(records)&&records.some(p=>
      p&&p!==except&&String(p.id??p.personId??'')===id);
    let captive=null,index=-1,id=null;
    for(const candidate of eligible){
      const candidateIndex=target.people.indexOf(candidate);
      const candidateId=candidate.id??candidate.personId??(String(target.faction||'people')+'-captured-'+(Number(monthIndex)||0)+'-'+(candidateIndex+1));
      const normalizedId=String(candidateId);
      const collision=hasIdentity(captor.people,normalizedId)||
        hasIdentity(captor.prisoners,normalizedId)||
        hasIdentity(target.prisoners,normalizedId)||
        hasIdentity(target.people,normalizedId,candidate);
      if(!collision){captive=candidate;index=candidateIndex;id=candidateId;break;}
    }
    if(!captive)return {ok:false,reason:'identity_conflict'};
    const resident=JSON.parse(JSON.stringify({...captive,id}));
    const prisoner={id,name:resident.name||'Habitant',ownerFaction:target.faction||null,
      captorFaction:captor.faction||null,capturedMonth:Number(monthIndex)||0,resident};
    target.people.splice(index,1);
    target.pop=Math.max(0,(Number(target.pop)||0)-1);
    captor.food=(Number(captor.food)||0)-2;
    prisoners.push(prisoner);
    recordRelation(captor,{type:'prisoner_captured',prisonerId:id,ownerFaction:target.faction||null,monthIndex:Number(monthIndex)||0});
    recordRelation(target,{type:'resident_captured',prisonerId:id,captorFaction:captor.faction||null,monthIndex:Number(monthIndex)||0});
    return {ok:true,captive:prisoner,prisonerId:id,cost:{food:2},remainingPrisonerCapacity:3-prisoners.length};
  }
  function resolvePrisonerRelease(owner,holder,prisonerId,offer={},monthIndex=0){
    if(!owner||!holder||owner===holder||!Array.isArray(holder.prisoners))return {ok:false,reason:'invalid_participants'};
    const matches=holder.prisoners.map((p,index)=>({p,index})).filter(({p})=>p&&String(p.id??p.personId)===String(prisonerId)&&p.ownerFaction===owner.faction);
    if(matches.length>1)return {ok:false,reason:'duplicate_prisoner_records'};
    if(matches.length===0)return {ok:false,reason:'not_found'};
    const index=matches[0].index;
    const prisoner=matches[0].p;
    const room=canReceivePrisoner(owner,prisoner);
    if(!room.ok)return room;
    const resource=offer?.resource??null;
    const amount=Number(offer?.amount)||0;
    if(resource===null&&amount!==0)return {ok:false,reason:'invalid_ransom'};
    if(resource!==null){
      if(!PRISONER_RANSOM_RESOURCES.has(resource)||!Number.isInteger(amount)||amount<=0)
        return {ok:false,reason:'invalid_ransom'};
      if((Number(owner[resource])||0)<amount)return {ok:false,reason:'ransom_unavailable'};
    }
    if(resource!==null){
      owner[resource]=(Number(owner[resource])||0)-amount;
      holder[resource]=(Number(holder[resource])||0)+amount;
    }
    holder.prisoners.splice(index,1);
    const resident=restorePrisonerToOwner(owner,prisoner);
    recordRelation(owner,{type:'prisoner_released',prisonerId:prisoner.id,captorFaction:holder.faction||null,monthIndex:Number(monthIndex)||0});
    recordRelation(holder,{type:'prisoner_released',prisonerId:prisoner.id,ownerFaction:owner.faction||null,resource,amount,monthIndex:Number(monthIndex)||0});
    return {ok:true,prisonerId:prisoner.id,resident,resource,amount};
  }
  function resolvePrisonerExchange(a,b,prisonerAId,prisonerBId,monthIndex=0){
    if(!a||!b||a===b||!Array.isArray(a.prisoners)||!Array.isArray(b.prisoners))
      return {ok:false,reason:'invalid_participants'};
    const matchesA=a.prisoners.map((p,index)=>({p,index})).filter(({p})=>p&&String(p.id??p.personId)===String(prisonerAId)&&p.ownerFaction===b.faction);
    const matchesB=b.prisoners.map((p,index)=>({p,index})).filter(({p})=>p&&String(p.id??p.personId)===String(prisonerBId)&&p.ownerFaction===a.faction);
    if(matchesA.length>1||matchesB.length>1)return {ok:false,reason:'duplicate_prisoner_records'};
    if(matchesA.length===0||matchesB.length===0)return {ok:false,reason:'not_mutual'};
    const indexA=matchesA[0].index,indexB=matchesB[0].index;
    const captiveA=matchesA[0].p,captiveB=matchesB[0].p;
    const roomA=canReceivePrisoner(a,captiveB);if(!roomA.ok)return roomA;
    const roomB=canReceivePrisoner(b,captiveA);if(!roomB.ok)return roomB;
    a.prisoners.splice(indexA,1);b.prisoners.splice(indexB,1);
    const returnedToA=restorePrisonerToOwner(a,captiveB);
    const returnedToB=restorePrisonerToOwner(b,captiveA);
    recordRelation(a,{type:'prisoner_exchange',returned:captiveB.id,partner:b.faction||null,monthIndex:Number(monthIndex)||0});
    recordRelation(b,{type:'prisoner_exchange',returned:captiveA.id,partner:a.faction||null,monthIndex:Number(monthIndex)||0});
    return {ok:true,returnedToA,returnedToB,prisonerAId:captiveA.id,prisonerBId:captiveB.id};
  }

  function startRescueMission(owner,holder,prisonerId,approach='cautious',monthIndex=0){
    if(!owner||!holder||owner===holder||!Array.isArray(owner.people)||!Array.isArray(holder.prisoners))
      return {ok:false,reason:'invalid_participants'};
    if(approach!=='cautious'&&approach!=='rapid')return {ok:false,reason:'invalid_approach'};
    const prisonerMatches=holder.prisoners.filter(p=>p&&String(p.id??p.personId)===String(prisonerId)&&p.ownerFaction===owner.faction);
    if(prisonerMatches.length>1)return {ok:false,reason:'duplicate_prisoner_records'};
    const prisoner=prisonerMatches[0]||null;
    if(!prisoner)return {ok:false,reason:'prisoner_not_found'};
    const housing=Math.max(0,(Number(owner.houses)||0)*2);
    if((Number(owner.pop)||0)>=housing)return {ok:false,reason:'housing'};
    if((Number(owner.food)||0)<3)return {ok:false,reason:'provisions'};
    const people=owner.people;
    const scouts=availableExpeditionScouts(owner);
    const alreadyOnMission=people.filter(p=>!!p.missionId&&!p.identityConflict).length;
    const workCap=Math.max(1,Math.floor((Number(owner.pop)||people.length)*.6));
    const slots=Math.max(0,workCap-alreadyOnMission);
    if(!slots)return {ok:false,reason:'mission_work_cap',workCap,alreadyOnMission};
    const team=scouts.slice(0,Math.min(2,slots));
    if(!team.length)return {ok:false,reason:'no_scouts'};
    owner.missions=Array.isArray(owner.missions)?owner.missions:[];
    let sequence=owner.missions.length+1;
    let id=`rescue-${Number(monthIndex)||0}-${sequence}`;
    while(owner.missions.some(m=>m&&String(m.id)===id)){sequence++;id=`rescue-${Number(monthIndex)||0}-${sequence}`;}
    const duration=approach==='cautious'?3:2;
    const mission={
      id,kind:'prisoner_rescue',type:'rescue',status:'travelling',
      targetFaction:holder.faction||null,targetName:holder.name||holder.faction||'Peuple adverse',
      prisonerId:String(prisoner.id??prisoner.personId),approach,
      remaining:duration,total:duration,team:team.map(p=>p.index),
      provisions:3,startedMonth:Number(monthIndex)||0
    };
    const reservation=reserveMissionTeam(owner,mission);
    if(!reservation.ok)return reservation;
    owner.food=(Number(owner.food)||0)-3;
    owner.missions.push(mission);
    return {ok:true,mission,team:reservation.team,cost:{food:3},housingRemaining:housing-(Number(owner.pop)||0)};
  }

  // Snapshot auditable des facteurs d'un sauvetage. Ne calcule aucune probabilité :
  // les coefficients de résolution restent à valider dans le référentiel de conception.
  function buildRescueAssessment(owner,holder,mission,preparation={}){
    if(!owner||!holder||owner===holder||!mission||mission.kind!=='prisoner_rescue'||
      mission.status!=='awaiting_resolution'||!['hide','opening'].includes(mission.rescueTactic))
      return {ok:false,reason:'rescue_not_ready'};
    if(!Array.isArray(owner.people)||!Array.isArray(holder.prisoners))
      return {ok:false,reason:'invalid_participants'};
    if(mission.targetFaction!=null&&String(mission.targetFaction)!==String(holder.faction??''))
      return {ok:false,reason:'wrong_target_faction'};
    const prisonerMatches=holder.prisoners.filter(p=>p&&String(p.id??p.personId)===String(mission.prisonerId)&&p.ownerFaction===owner.faction);
    if(prisonerMatches.length>1)return {ok:false,reason:'duplicate_prisoner_records'};
    const prisoner=prisonerMatches[0]||null;
    if(!prisoner)return {ok:false,reason:'prisoner_not_found'};
    const expectedHolder=mission.targetFaction??prisoner.captorFaction;
    if(expectedHolder!=null&&String(expectedHolder)!==String(holder.faction))
      return {ok:false,reason:'wrong_target_faction'};
    const indexes=Array.isArray(mission.team)?mission.team.map(Number):[];
    if(!indexes.length||indexes.some((i,n)=>!Number.isInteger(i)||i<0||i>=owner.people.length||indexes.indexOf(i)!==n))
      return {ok:false,reason:'invalid_team'};
    const team=indexes.map(i=>owner.people[i]);
    if(team.some(p=>!p||String(p.missionId)!==String(mission.id)||p.identityConflict))
      return {ok:false,reason:'team_reservation_invalid'};
    const average=(values)=>values.length?values.reduce((sum,value)=>sum+value,0)/values.length:null;
    const memberData=team.map(p=>({
      id:p.id??p.personId??null,
      name:p.name||'Éclaireur',
      skill:clamp(Number(p.skill)||1,1,5),
      explorationSkill:p.skills?.exploration==null?null:clamp(Number(p.skills.exploration)||1,1,5),
      observationSkill:p.skills?.observation==null?null:clamp(Number(p.skills.observation)||1,1,5),
      protectionSkill:p.skills?.protection==null?null:clamp(Number(p.skills.protection)||1,1,5),
      fatigue:clamp(Number(p.fatigue)||0,0,100),
      health:clamp(Number(p.health??100),0,100),
      traits:Array.isArray(p.traits)?p.traits.slice():[]
    }));
    const preparationData=preparation&&typeof preparation==='object'&&!Array.isArray(preparation)?preparation:{};
    const animal=mission.animalId==null?null:(Array.isArray(owner.animals)?owner.animals.find(a=>String(a.id??a.animalId)===String(mission.animalId)):null);
    const animalReservationValid=!!(animal&&String(animal.missionId)===String(mission.id));
    const security=holder.security==null?null:clamp(Number(holder.security)||0,0,100);
    return {ok:true,assessment:{
      missionId:mission.id,prisonerId:String(mission.prisonerId),
      targetFaction:holder.faction||mission.targetFaction||null,
      approach:mission.approach||null,tactic:mission.rescueTactic,
      team:memberData,teamSize:memberData.length,
      averageSkill:average(memberData.map(p=>p.skill)),
      averageExplorationSkill:average(memberData.map(p=>p.explorationSkill??p.skill)),
      averageObservationSkill:average(memberData.map(p=>p.observationSkill??p.skill)),
      averageProtectionSkill:average(memberData.map(p=>p.protectionSkill??p.skill)),
      averageFatigue:average(memberData.map(p=>p.fatigue)),
      averageHealth:average(memberData.map(p=>p.health)),
      targetSecurity:security,
      animal:animalReservationValid?{id:animal.id??animal.animalId??null,species:animal.species||animal.type||null}:null,
      preparation:{
        equipment:preparationData.equipment??null,
        routePrepared:preparationData.routePrepared===true,
        diversionPrepared:preparationData.diversionPrepared===true,
        hideoutPrepared:preparationData.hideoutPrepared===true
      },
      missingFactors:[...(security===null?['target_security']:[]),...(mission.animalId!=null&&!animalReservationValid?['assigned_animal']:[])]
    }};
  }

  // Calibration de prototype, explicitement non validée : les résultats sont déterministes
  // pour un tirage fourni et partagés par le joueur et les civilisations IA.
  const RESCUE_CALIBRATION={base:.50,cautious:.08,rapid:-.08,hide:.07,opening:.02,
    explorationPerPoint:.035,observationPerPoint:.025,fatiguePerPoint:-.0012,
    healthPerPoint:.001,securityPerPoint:-.003,animalBonus:.05,
    minimum:.15,maximum:.85,partialBand:.15};
  function rescueSuccessChance(a){
    a=a||{};let chance=RESCUE_CALIBRATION.base;
    chance+=a.approach==='cautious'?RESCUE_CALIBRATION.cautious:RESCUE_CALIBRATION.rapid;
    chance+=a.tactic==='hide'?RESCUE_CALIBRATION.hide:RESCUE_CALIBRATION.opening;
    chance+=(Number(a.averageExplorationSkill??a.averageSkill??3)-3)*RESCUE_CALIBRATION.explorationPerPoint;
    chance+=(Number(a.averageObservationSkill??a.averageSkill??3)-3)*RESCUE_CALIBRATION.observationPerPoint;
    chance+=Number(a.averageFatigue??0)*RESCUE_CALIBRATION.fatiguePerPoint;
    chance+=(Number(a.averageHealth??75)-75)*RESCUE_CALIBRATION.healthPerPoint;
    chance+=(Number(a.targetSecurity??50)-50)*RESCUE_CALIBRATION.securityPerPoint;
    if(a.animal)chance+=RESCUE_CALIBRATION.animalBonus;
    return clamp(chance,RESCUE_CALIBRATION.minimum,RESCUE_CALIBRATION.maximum);
  }
  function resolveRescueMission(owner,holder,mission,monthIndex=0,roll=Math.random()){
    const checked=buildRescueAssessment(owner,holder,mission,mission?.preparation||{});
    if(!checked.ok)return checked;
    if(!Number.isFinite(Number(roll)))return {ok:false,reason:'invalid_roll'};
    const chance=rescueSuccessChance(checked.assessment);
    const draw=clamp(Number(roll),0,0.999999999);
    const outcome=draw<chance?'success':draw<Math.min(.99,chance+RESCUE_CALIBRATION.partialBand)?'partial_success':'failure';
    if(outcome!=='failure'){
      const prisoner=holder.prisoners.find(p=>p&&String(p.id??p.personId)===String(mission.prisonerId)&&p.ownerFaction===owner.faction);
      if(!prisoner)return {ok:false,reason:'prisoner_not_found'};
      const room=canReceivePrisoner(owner,prisoner);if(!room.ok)return room;
      mission.rescuedResidentName=prisoner.resident?.name||prisoner.name||'Habitant';
    }
    const team=(mission.team||[]).map(i=>owner.people[i]).filter(Boolean);
    const fatigue=outcome==='success'?5:outcome==='partial_success'?12:18;
    team.forEach(p=>{p.fatigue=clamp((Number(p.fatigue)||0)+fatigue,0,100);});
    mission.status='returning';mission.outcome=outcome;mission.resolutionMonth=Number(monthIndex)||0;
    mission.successChance=Number(chance.toFixed(3));mission.resolutionRoll=Number(draw.toFixed(6));
    mission.remaining=outcome==='success'?1:2;mission.totalReturn=mission.remaining;
    const event={type:'rescue_resolved',outcome,prisonerId:String(mission.prisonerId),
      targetFaction:holder.faction||null,monthIndex:Number(monthIndex)||0,
      successChance:mission.successChance,teamSize:team.length};
    recordRelation(owner,event);recordRelation(holder,{...event,ownerFaction:owner.faction||null});
    return {ok:true,outcome,successChance:mission.successChance,roll:mission.resolutionRoll,
      remaining:mission.remaining,residentName:mission.rescuedResidentName||null,
      fatigueApplied:fatigue,teamSize:team.length,assessment:checked.assessment};
  }
  function completeRescueReturn(owner,holder,mission,monthIndex=0){
    if(!owner||!holder||owner===holder||!mission||mission.kind!=='prisoner_rescue'||
      !['returning','awaiting_housing'].includes(mission.status))return {ok:false,reason:'rescue_not_returning'};
    if(mission.targetFaction!=null&&String(mission.targetFaction)!==String(holder.faction??''))
      return {ok:false,reason:'wrong_target_faction'};
    if(mission.outcome==='failure'){mission.status='completed';return {ok:true,outcome:'failure',resident:null};}
    if(mission.prisonerId==null||String(mission.prisonerId).trim()==='')return {ok:false,reason:'invalid_prisoner_identity'};
    const prisonerId=String(mission.prisonerId);
    const homeMatches=(owner.people||[]).filter(p=>p&&String(p.id??p.personId)===prisonerId);
    if(homeMatches.length>1)return {ok:false,reason:'duplicate_resident_records'};
    const alreadyHome=homeMatches[0]||null;
    if(alreadyHome){
      const matching=Array.isArray(holder.prisoners)
        ?holder.prisoners.map((p,index)=>({p,index})).filter(({p})=>p&&String(p.id??p.personId)===prisonerId&&p.ownerFaction===owner.faction)
        :[];
      if(matching.length>1)return {ok:false,reason:'duplicate_prisoner_records'};
      if(matching.length===1){
        holder.prisoners.splice(matching[0].index,1);
        recordRelation(owner,{type:'prisoner_reconciled',prisonerId,captorFaction:holder.faction||null,monthIndex:Number(monthIndex)||0});
        recordRelation(holder,{type:'prisoner_reconciled',prisonerId,ownerFaction:owner.faction||null,monthIndex:Number(monthIndex)||0});
      }
      mission.rescuedResidentId=String(alreadyHome.id??alreadyHome.personId);
      mission.rescuedResidentName=alreadyHome.name||mission.rescuedResidentName||'Habitant';
      mission.status='completed';
      return {ok:true,outcome:'already_returned',resident:alreadyHome};
    }
    const released=resolvePrisonerRelease(owner,holder,prisonerId,{},monthIndex);
    if(!released.ok){if(released.reason==='housing')mission.status='awaiting_housing';return released;}
    mission.rescuedResidentId=String(released.prisonerId);mission.rescuedResidentName=released.resident?.name||mission.rescuedResidentName||'Habitant';
    mission.status='completed';
    return {ok:true,outcome:mission.outcome,resident:released.resident,prisonerId:released.prisonerId};
  }
  function chooseRescuePatrolTactic(mission,choiceId,monthIndex=0){
    if(!mission||mission.kind!=='prisoner_rescue'||mission.status!=='awaiting_patrol_decision')
      return {ok:false,reason:'no_patrol_decision'};
    const tactics={
      hide:{label:'Se cacher',description:'L’équipe privilégie le camouflage et évite la patrouille.'},
      opening:{label:'Profiter d’une ouverture',description:'L’équipe profite d’un passage momentanément moins surveillé.'},
      retreat:{label:'Battre en retraite',description:'L’équipe renonce à l’approche et rentre au village sans tenter la libération.'}
    };
    const tactic=tactics[choiceId];
    if(!tactic)return {ok:false,reason:'invalid_choice'};
    mission.rescueTactic=choiceId;
    mission.rescueTacticLabel=tactic.label;
    mission.tacticChosenMonth=Number(monthIndex)||0;
    if(choiceId==='retreat'){
      mission.status='retreating';
      mission.remaining=Math.max(1,Math.floor(Number(mission.total)||Number(mission.remaining)||1));
      mission.retreating=true;
    }else{
      mission.status='awaiting_resolution';
      mission.retreating=false;
    }
    return {ok:true,choiceId,label:tactic.label,status:mission.status,remaining:mission.remaining};
  }

  const api={RESIDENT_MEMORY_LIMIT,recordResidentMemory,residentMemoryDialogue,AI_SABOTAGE_OPERATIONS,startAISabotageMission,resolveAISabotageMission,AI_ESPIONAGE_OBJECTIVES,AI_ESPIONAGE_METHODS,espionageStockBand,buildAIEspionageReport,startAIEspionageMission,resolveAIEspionageMission,resolveCapture,resolvePrisonerRelease,resolvePrisonerExchange,startRescueMission,buildRescueAssessment,rescueSuccessChance,resolveRescueMission,completeRescueReturn,chooseRescuePatrolTactic,animalMissionProvisionCost,chargeExpeditionAnimalExtension,availableExpeditionScouts,suggestFoodReassignments,reserveMissionTeam,startAIConstruction,advanceAIConstruction,AI_BUILDING_PLANS,BUILDING_RECIPES,auditWorkforceIntegrity,auditSharedProjectIntegrity,effectiveJob,enumerateRoutes,routeEstimate,generateRouteGraph,generateRoadConditions,animalRouteEffect,chooseAIRoute,ROUTE_GRAPH,monthly,addResident,processPopulationGrowth,populationFoodSafetyThreshold,normalizeSavedResidents,applyWeatherImpact,serializeSaveState,parseSaveState,readSaveFromStorage,writeSaveToStorage,queuePendingEvent,completePendingEvent,advanceHouseConstruction,maintenance,repairBuilding,fatigueFactor,skillFactor,personWorkFactor,illnessWorkFactor,JOB_SKILL,TRAIT_EFFECTS,TRAIT_ALIASES,healthFactor,canWork,assignPerson,allocateAI,travelRisk,resolveTravelMonth,threatChance,resolveVillageThreat,expeditionDecisionOptions,resolveExpeditionDecision,resolveExpeditionReturn,expeditionExtractionYield,regenerateBiomeStocks,BIOME_STOCK_RULES,expeditionToolCost,chooseAIExpeditionDecision,planAIRescueMission,advanceAIRescueMission,ANIMAL_SPECIES,animalEncounter,adoptAnimal,careAnimals,assignAnimalToMission,releaseAnimalFromMission,releaseMissionAnimal,chooseAIAnimal,initializeAIFaction,aiFrontier,planAIMission,advanceAIMissions,createSharedWorld,updateSharedWorldDiscovery,sharedWorldStatus,advanceAIDiplomacy,aiStrategicDiplomacyPreference,AI_STRATEGIC_PERSONALITIES,aiStrategicPersonality,resolveDiplomaticVisit,resolveMutualAid,resolveJointProject,startSharedProject,advanceSharedProjects,applySharedInfrastructure,SHARED_PROJECT_TYPES,sendDiplomaticGift,resolveTradeOffer,TRADE_VALUES,seedAIResidentProfiles,AI_RESIDENT_PROFILES,aiStrategicProfile,AI_STRATEGIC_PROFILES};
  if(typeof module!=='undefined'&&module.exports) module.exports=api;
  root.SmurfEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this);
