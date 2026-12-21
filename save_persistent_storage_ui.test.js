const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');

const html=fs.readFileSync('index.html','utf8');
const sw=fs.readFileSync('sw.js','utf8');

test('player save button serializes the current state through the engine storage adapter',()=>{
  assert.match(html,/function save\(\)[\s\S]*?SmurfEngine\.writeSaveToStorage\(\(\)=>window\.localStorage,state\)/);
  assert.match(html,/Sauvegarde impossible/);
  assert.match(html,/Ta partie en cours reste ouverte/);
});

test('load button restores the game state through the matching engine adapter',()=>{
  assert.match(html,/readSaveFromStorage\(\(\)=>window\.localStorage\)/);
  assert.match(html,/state=parsedSave\.state/);
});

test('the published PWA has a versioned cache containing the game entry points',()=>{
  assert.match(sw,/const CACHE='foret-schtroumpfante-v\d+'/);
  assert.match(sw,/\['\.\/','\.\/index\.html','\.\/engine\.js','\.\/manifest\.webmanifest','\.\/icon\.svg'\]/);
});
