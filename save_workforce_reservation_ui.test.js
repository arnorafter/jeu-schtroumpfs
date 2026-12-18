const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync(require.resolve('./index.html'),'utf8');
test('production save UI explains reservation integrity failure and confirms no old save replacement',()=>{const start=html.indexOf('function save(){');const end=html.indexOf("function start(f)",start);assert.ok(start>=0&&end>start);const fn=html.slice(start,end);assert.ok(fn.includes("result.reason==='invalid_workforce_reservations'||result.reason==='invalid_ai_workforce_reservations'"));assert.ok(fn.includes('Aucune sauvegarde n’a été remplacée'));});
test('production load UI distinguishes inconsistent mission reservations from unreadable saves',()=>{const start=html.indexOf("$('#loadgame').onclick=()=>{");const end=html.indexOf(";$('#save').onclick=save",start);assert.ok(start>=0&&end>start);const fn=html.slice(start,end);assert.ok(fn.includes("parsedSave.reason==='invalid_workforce_reservations'||parsedSave.reason==='invalid_ai_workforce_reservations'"));assert.ok(fn.includes("popup('Sauvegarde incohérente'"));assert.ok(fn.includes('La partie n’a pas été chargée'));});
test('service worker cache version advances for the save integrity fix',()=>{const sw=fs.readFileSync(require.resolve('./sw.js'),'utf8');assert.ok(sw.includes('foret-schtroumpfante-v64'));});
