const assert = require('node:assert/strict');
const {readFileSync, existsSync} = require('node:fs');
const {resolve} = require('node:path');
const root = resolve(__dirname,'..');
const read = p => readFileSync(resolve(root,p),'utf8');
const home = read('index.html');
for (const name of ['index.html','legacy.html','works/ink.html','works/score.html','works/poem.html']) {
  const html = read(name);
  assert.match(html, /<title>[^<]+<\/title>/);
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length,1,name);
  assert.doesNotThrow(()=>new Function(scripts[0][1]),name);
}
for (const id of ['ink','score','poem']) {
  assert.match(home,new RegExp(id+':{rev:"[0-9a-f]{40}"'));
  assert.ok(existsSync(resolve(root,'works',id+'.html')));
}
assert.match(home,/sandbox="allow-scripts"/);
assert.doesNotMatch(home,/allow-same-origin/);
assert.match(home,/legacy\.html\?v=echo/);
assert.match(home,/navigator\.clipboard\.writeText/);
assert.match(home,/q\("#prompt"\)\.select/);
console.log('PASS: pages parse, pinned refs, scripts-only embed, archive, clipboard fallback');
