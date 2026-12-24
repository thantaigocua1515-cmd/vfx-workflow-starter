import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=new URL('../docs/',import.meta.url), assets=new URL('demo-assets/',root);
test('Pages entry contains only local runtime asset links',()=>{
 const html=readFileSync(new URL('index.html',root),'utf8');
 assert(html.includes('./demo-assets/lab.js'));assert(html.includes('./demo-assets/vendor/three.module.min.js'));
 for(const match of html.matchAll(/<(?:script|link)\b[^>]*\b(?:src|href)="([^"]+)"/g)){
   assert(match[1].startsWith('./'));assert(existsSync(new URL(match[1],root)));
 }
 assert(existsSync(new URL('.nojekyll',root)));
 const js=readFileSync(new URL('lab.js',assets),'utf8');
 assert(!/\b(?:XMLHttpRequest|WebSocket)\s*\(/.test(js));
 assert(js.includes('fetch(localUrl(path))')&&js.includes('catalogBase.origin'));
 assert(js.includes('OrbitControls')&&js.includes('instantiate(')&&js.includes('setLOD')&&js.includes('dispose'));
});
test('Pinned public export and vendor file SHA256 match provenance',()=>{
 const m=JSON.parse(readFileSync(new URL('manifest.json',assets),'utf8'));
 assert.equal(m.tag,'v2026.12.12');assert.equal(m.threeVersion,'0.187.0');assert.equal(m.files.length,5);
 for(const f of m.files){
   const url=new URL(f.path,assets),b=readFileSync(url);
   assert.equal(createHash('sha256').update(b).digest('hex'),f.sha256,f.path);
   if(f.id){assert(b.toString('utf8').includes('SPDX-License-Identifier: Apache-2.0'));assert(b.toString('utf8').includes('createEffect'));}
 }
 for(const f of ['eteru-LICENSE.txt','NOTICE.txt','THIRD_PARTY.md','three-LICENSE.txt','nixie-fx-LICENSE.txt']){
   assert(readFileSync(new URL('licenses/'+f,assets),'utf8').length>50);
 }
});
test('Demo JavaScript and original exported modules pass syntax check (not GPU test)',()=>{
 for(const f of ['lab.js','effects/firmament-cleaver.mjs','effects/cinder-sphere.mjs']){
   const check=spawnSync(process.execPath,['--check',fileURLToPath(new URL(f,assets))],{encoding:'utf8',timeout:10000});
   assert.equal(check.status,0,check.stderr);
 }
});

test('Featured standalone downloads resolve against the JS module under the Pages subpath',()=>{
 const js=readFileSync(new URL('lab.js',assets),'utf8');
 assert.match(js,/link\.href\s*=\s*new URL\(featured\.standalone,\s*import\.meta\.url\)\.href/);
 const links=[...js.matchAll(/standalone:'(\.\/effects\/[^']+\.mjs)'/g)].map(m=>m[1]);
 assert.deepEqual(links,['./effects/firmament-cleaver.mjs','./effects/cinder-sphere.mjs']);
 const moduleUrl='https://example.invalid/vfx-workflow-starter/demo-assets/lab.js';
 for(const path of links){
   const resolved=new URL(path,moduleUrl);
   assert.equal(resolved.pathname,'/vfx-workflow-starter/demo-assets/'+path.slice(2));
   assert(existsSync(new URL(path,new URL('lab.js',assets))),path);
 }
});
