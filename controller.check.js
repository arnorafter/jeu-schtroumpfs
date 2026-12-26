// Contract fixture for the legacy job adapter shared with the production UI.
function effectiveJob(p){return window.SmurfEngine?.effectiveJob(p)??'rest'}
function workPotential(p){const job=effectiveJob(p);return job==='rest'?0:window.SmurfEngine?.personWorkFactor(p,job)??0}
function countJobs(people){const out={gardener:0,gatherer:0,builder:0,healer:0,scout:0,rest:0};(people||[]).forEach(p=>{const job=effectiveJob(p);if(p&&!p.missionId)out[job]=(out[job]||0)+1;});return out}
