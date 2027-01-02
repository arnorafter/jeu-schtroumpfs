const test=require('node:test');
const assert=require('node:assert/strict');
const E=require('./engine.js');

function village(){
  return {people:[{id:'p1',name:'A',memories:[]},{id:'p2',name:'B',memories:[]},{id:'p3',name:'C',memories:[]}]};
}
function event(id,type,monthIndex){
  return {id,type,title:'Événement '+id,summary:'Événement réellement vécu '+id,monthIndex};
}

test('resident memories are stored only for named participants and influence dialogue',()=>{
  const actor=village();
  const result=E.recordResidentMemory(actor,['p1','p2'],event('rescue-1','rescue',12));
  assert.equal(result.ok,true);
  assert.equal(result.recordedFor,2);
  assert.equal(actor.people[0].memories.length,1);
  assert.equal(actor.people[1].memories.length,1);
  assert.equal(actor.people[2].memories.length,0);
  assert.match(E.residentMemoryDialogue(actor.people[0]),/sauvetage/);
});

test('each resident keeps no more than three memories, retaining the most important',()=>{
  const actor=village();
  E.recordResidentMemory(actor,'p1',event('festival-1','festival',1));
  E.recordResidentMemory(actor,'p1',event('discovery-1','discovery',2));
  E.recordResidentMemory(actor,'p1',event('expedition-1','expedition',3));
  E.recordResidentMemory(actor,'p1',event('rescue-1','rescue',4));
  assert.equal(actor.people[0].memories.length,3);
  assert.deepEqual(actor.people[0].memories.map(m=>m.id),['rescue-1','expedition-1','discovery-1']);
});

test('invalid, unknown or non-participant events cannot create memories',()=>{
  const actor=village();
  assert.equal(E.recordResidentMemory(actor,'p1',{...event('x','other',1)}).reason,'invalid_event_type');
  assert.equal(E.recordResidentMemory(actor,'missing',event('x','festival',1)).reason,'participant_not_found');
  assert.equal(E.recordResidentMemory(actor,'p1',{type:'festival',title:'Sans identifiant',summary:'x',monthIndex:1}).reason,'incomplete_event');
  assert.equal(E.recordResidentMemory(actor,'p1',event('bad-month','festival',0)).reason,'incomplete_event');
  assert.equal(E.recordResidentMemory(actor,'p1',event('bad-decimal','festival',1.5)).reason,'incomplete_event');
  assert.equal(E.recordResidentMemory(actor,'',event('empty-id','festival',1)).reason,'no_participants');
  assert.equal(actor.people[0].memories.length,0);
});

test('legacy saves receive an empty memory list and existing memories survive normalization',()=>{
  const state={faction:'blue',people:[{id:'legacy'},{id:'remembering',memories:[event('d1','discovery',3)]}]};
  E.normalizeSavedResidents(state);
  assert.deepEqual(state.people[0].memories,[]);
  assert.equal(state.people[1].memories[0].id,'d1');
  state.people[1].memories.push(event('f1','festival',4),event('r1','rescue',2),event('bad','unknown',8));
  E.normalizeSavedResidents(state);
  assert.deepEqual(state.people[1].memories.map(m=>m.id),['r1','d1','f1']);
  assert.deepEqual(state.people[1].memories.map(m=>m.importance),[5,3,2]);
});

test('memory dialogue falls back cleanly when no valid memory exists',()=>{
  assert.equal(E.residentMemoryDialogue({memories:[]}),null);
  assert.equal(E.residentMemoryDialogue({memories:[{type:'unknown'}]}),null);
});
