const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const start = html.indexOf('function renderVillagePlaceComic(id){');
const end = html.indexOf('\nfunction openVillagePlace(id){', start);
assert.ok(start >= 0 && end > start, 'renderer BD des lieux introuvable');
const source = html.slice(start, end);

function makeRenderer(overrides = {}) {
  const state = {
    faction: 'blue', pop: 15, houses: 8, food: 12, wood: 8, fibres: 4, stone: 3,
    tools: 1, med: 2, health: 68, security: 30, month: 0,
    buildings: { garden: 1, kitchen: 1, warehouse: 1, workshop: 1, infirmary: 1, watch: 1 },
    serviceLast: { kitchen: 0.5, watch: 0.2 },
    research: { projects: [{ id: 'forest_study', name: 'Étude de la forêt', progress: 42 }], activeProjectId: 'forest_study' },
    people: [{ name: 'Paysan', job: 'gardener', health: 68, fatigue: 22 }]
  };
  Object.assign(state, overrides);
  const context = {
    state, cap: () => state.houses * 2,
    esc: value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
    factionAvatarUrl: () => './assets/avatar-bleu.svg',
    jobName: value => value,
    residentDialogue: person => person.missionId ? 'Je pars en expédition ! Je garderai les yeux grands ouverts.' : 'Je veille sur mon travail.',
    window: { SmurfEngine: { effectiveJob: person => person.job } }
  };
  vm.runInNewContext(source, context);
  return id => vm.runInNewContext('renderVillagePlaceComic('+JSON.stringify(id)+')', context);
}

const places = ['homes','kitchen','garden','warehouse','workshop','laboratory','infirmary','watch'];

test('les huit lieux ouvrent une planche BD à trois cases', () => {
  const render = makeRenderer();
  for (const id of places) {
    const markup = render(id);
    assert.match(markup, /place-comic-board/);
    assert.equal((markup.match(/class="place-comic-panel /g) || []).length, 3, id + ' doit afficher trois cases');
    assert.match(markup, /CASE 1 · UN HABITANT/);
    assert.match(markup, /CASE 2 · LA SITUATION/);
    assert.match(markup, /CASE 3 · LA CONSÉQUENCE/);
  }
});

test('la narration utilise les états réels du lieu et du village', () => {
  const render = makeRenderer();
  assert.match(render('kitchen'), /12 rations/);
  assert.match(render('laboratory'), /Étude de la forêt · 42 %/);
  assert.match(render('infirmary'), /santé moyenne 68 %/);
  assert.match(render('watch'), /Sécurité 30\/100/);
  assert.match(render('homes'), /15 habitants · 16 places/);
});

test('les dialogues et noms des habitants sont échappés avant insertion HTML', () => {
  const render = makeRenderer({ people: [{ name: '<script>alert(1)</script>', job: 'gardener' }] });
  const markup = render('garden');
  assert.doesNotMatch(markup, /<script>/);
  assert.match(markup, /&lt;script&gt;/);
});

test('un identifiant de lieu inconnu ne produit aucune fausse page', () => {
  assert.equal(makeRenderer()('unknown'), '');
});
test('un habitant en mission reste identifiable dans la case sans être présenté comme disponible', () => {
  const render = makeRenderer({
    people: [{ name: 'Éclaireur', job: 'scout', missionId: 'mission-7', fatigue: 40 }]
  });
  const markup = render('garden');
  assert.match(markup, /Éclaireur/);
  assert.match(markup, /Je pars en expédition/);
  assert.match(markup, /CASE 1 · UN HABITANT/);
});

test('les habitants en conflit d’identité sont exclus de la narration', () => {
  const render = makeRenderer({
    people: [{ name: 'Doublon', job: 'gardener', identityConflict: true }]
  });
  const markup = render('garden');
  assert.match(markup, /Le village/);
  assert.match(markup, /Les habitants attendent de nouvelles consignes/);
  assert.doesNotMatch(markup, /Doublon/);
});
