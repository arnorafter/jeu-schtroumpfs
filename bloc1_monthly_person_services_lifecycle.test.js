const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const E = require('./engine.js');

function rotationVillage(faction) {
  return {
    faction,
    pop: 10,
    houses: 5,
    food: 70,
    wood: 20,
    fibres: 20,
    med: 1,
    tools: 0,
    health: 100,
    morale: 70,
    security: 50,
    fatigue: 0,
    buildings: { garden: 1, warehouse: 1 },
    people: Array.from({ length: 10 }, (_, index) => ({
      id: faction + '-rotation-' + (index + 1),
      job: 'gardener',
      role: 'ordinary',
      health: 100,
      fatigue: 0,
      skill: 2,
      skills: { agriculture: 3 },
      traits: []
    }))
  };
}

test('Bloc 1 — fatigue individuelle et rotation restent équilibrées sur 50 ans', () => {
  for (const faction of ['blue', 'black', 'girls']) {
    const actor = rotationVillage(faction);
    const activeMonths = Array(actor.people.length).fill(0);

    for (let monthIndex = 0; monthIndex < 600; monthIndex++) {
      actor.monthIndex = monthIndex + 1;
      const result = E.monthly(actor, monthIndex % 12, faction, {});
      const active = actor.people
        .map((person, index) => ({ person, index }))
        .filter(({ person }) => !person.forcedRest && !person.missionId);

      assert.equal(active.length, 6, faction + ' : plafond de 60 % au mois ' + (monthIndex + 1));
      active.forEach(({ index }) => { activeMonths[index]++; });
      assert.ok(actor.people.every(person =>
        Number.isFinite(person.fatigue) && person.fatigue >= 0 && person.fatigue <= 100
      ), faction + ' : fatigue individuelle bornée');
      assert.ok(Object.values(result.effectiveJobs).every(value =>
        Number.isFinite(value) && value >= 0
      ), faction + ' : rendement effectif fini et positif ou nul');
      assert.ok(actor.food >= 0, faction + ' : stock alimentaire non négatif');
    }

    assert.ok(activeMonths.every(count => count > 0),
      faction + ' : chaque habitant participe à la rotation');
    assert.ok(Math.max(...activeMonths) - Math.min(...activeMonths) <= 1,
      faction + ' : répartition équitable des 3 600 mois-personnes actifs, ' + activeMonths.join(','));
    assert.ok(actor.people.every(person => person.fatigue < 100),
      faction + ' : aucun habitant ne reste bloqué à l’épuisement');
  }
});

test('Bloc 1 — traits, santé, fatigue et blessure modifient réellement le travail individuel', () => {
  const base = rotationVillage('blue');
  const trait = rotationVillage('blue');
  const tired = rotationVillage('blue');
  const injured = rotationVillage('blue');

  base.people = [base.people[0]];
  trait.people = [{ ...trait.people[0], traits: ['patient'] }];
  tired.people = [{ ...tired.people[0], fatigue: 80, health: 80 }];
  injured.people = [{ ...injured.people[0], injuryMonths: 2, health: 70 }];

  const baseResult = E.monthly(base, 0, 'blue', {});
  const traitResult = E.monthly(trait, 0, 'blue', {});
  const tiredResult = E.monthly(tired, 0, 'blue', {});
  const injuredResult = E.monthly(injured, 0, 'blue', {});

  assert.ok(traitResult.effectiveJobs.gardener > baseResult.effectiveJobs.gardener,
    'trait de curiosité augmente le rendement concerné');
  assert.ok(tiredResult.effectiveJobs.gardener < baseResult.effectiveJobs.gardener,
    'fatigue et santé réduisent le rendement');
  assert.equal(injuredResult.activeJobCounts.gardener, 0,
    'une blessure active interdit le métier physique');
  assert.equal(injured.people[0].injuryMonths, 1,
    'la blessure suit son cycle naturel de récupération');
});

test('Bloc 1 — la boucle joueur/IA raccorde économie, services, soins, animaux, météo et événements', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  const start = html.indexOf('function nextMonth(){');
  const end = html.indexOf('function showEvent(){', start);
  assert.ok(start >= 0 && end > start, 'fonction nextMonth trouvée');
  const loop = html.slice(start, end);

  const ordered = (source, tokens, label) => {
    let previous = -1;
    for (const token of tokens) {
      const index = source.indexOf(token, previous + 1);
      assert.ok(index > previous, label + ' : étape absente ou dans le mauvais ordre (' + token + ')');
      previous = index;
    }
  };

  ordered(loop, [
    'const result=monthlyEconomy(state',
    'applyWeatherImpact(state',
    'careAnimals(state)',
    'advanceConstruction(result)',
    'advanceMissions()',
    'state.ai.forEach(a=>',
    'monthlyEconomy(a,a.faction',
    'careAnimals(a)',
    'applyWeatherImpact(a',
    'advanceAIMissions(a,',
    'queueEvent({',
    'state.month++'
  ], 'cycle mensuel joueur et IA');

  assert.match(html, /function queueEvent\(event\)\{return window\.SmurfEngine\.queuePendingEvent\(state,event\);\}/,
    'les événements simultanés passent par la file du moteur');
  assert.match(html, /function completeEvent\(\)\{window\.SmurfEngine\.completePendingEvent\(state\)/,
    'la résolution retire l’événement courant et active le suivant');
  assert.match(html, /actor\.serviceLast=result\.services/,
    'les couvertures réelles des services sont persistées pour les systèmes mensuels suivants');
});
