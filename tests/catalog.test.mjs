import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {registerHooks} from 'node:module';
const root=new URL('../docs/demo-assets/catalog/',import.meta.url);
const manifest=JSON.parse(readFileSync(new URL('manifest.json',root),'utf8'));
const sha=b=>createHash('sha256').update(b).digest('hex');
function bytes(file){
 const url=new URL(file.path,root);
 assert(url.href.startsWith(root.href));assert(existsSync(url),file.path);
 const data=readFileSync(url);assert.equal(data.length,file.bytes,file.path);assert.equal(sha(data),file.sha256,file.path);return data;
}
test('All 4,925 exact upstream preset identities and metadata are present',()=>{
 assert.equal(manifest.count,4925);assert.equal(manifest.source.tag,'v2026.12.12');
 assert.equal(manifest.source.commit,'6af30f2c5433464b511f92b1e987928dd4b7fa85');
 const rows=manifest.shards.flatMap(s=>{const data=JSON.parse(bytes(s));assert.equal(data.length,s.count);assert.equal(data[0][0],s.first);assert.equal(data.at(-1)[0],s.last);return data;});
 assert.equal(rows.length,4925);
 const objects=rows.map(row=>Object.fromEntries(manifest.fields.map((f,i)=>[f,row[i]])));
 const ids=objects.map(x=>x.id);
 assert.equal(new Set(ids).size,4925);assert.deepEqual(ids,Array.from({length:4925},(_,i)=>i+1));
 assert.equal(sha(JSON.stringify(ids)),manifest.idsSha256);
 assert.equal(manifest.idsSha256,'0e5473466eadb74a64356477c71fff4ae5d036dd1a17343edc75b5318972b70c');
 assert.equal(new Set(objects.map(x=>x.key)).size,4925);
 assert.equal(objects.filter(x=>x.level==='composition').length,867);
 for(const x of objects){assert(x.name&&x.kind&&x.type&&x.element&&x.key);assert(Array.isArray(x.palette)&&x.palette.length>=1);assert(Number.isFinite(x.seconds));}
 assert.equal(objects.find(x=>x.id===4721).name.toLowerCase(),'firmament cleaver');
 assert.equal(objects.find(x=>x.id===4773).name.toLowerCase(),'cinder sphere');
 assert.equal(objects.find(x=>x.id===4925).name,'Cloudbreaker');
});
test('Shared runtime chunks have exact bytes; browser entry imports local packs and Three peer',()=>{
 assert(manifest.runtime.files.length>20);assert(manifest.runtime.files.length<500);
 const entry=manifest.runtime.files.find(x=>x.path===manifest.runtime.entry);assert(entry);
 for(const f of manifest.runtime.files){
   const code=bytes(f).toString('utf8');
   assert(code.includes('SPDX-License-Identifier: Apache-2.0'),f.path);
   assert(!code.includes('__eteru_vfx/'),f.path);
   assert(!/\b(?:from|import)\s*["']https?:\/\//.test(code),f.path);
 }
 const check=spawnSync(process.execPath,['--check',fileURLToPath(new URL(manifest.runtime.entry,root))],{encoding:'utf8',timeout:10000});
 assert.equal(check.status,0,check.stderr);
});
test('One official full export template, lazy parts exact; upstream build coverage recorded honestly',()=>{
 const template=manifest.template.parts.map(p=>bytes(p).toString('utf8')).join('');
 assert.equal(Buffer.byteLength(template),manifest.template.bytes);assert.equal(sha(template),manifest.template.sha256);
 assert(template.includes('SPDX-License-Identifier: Apache-2.0'));
 const token=JSON.stringify(manifest.template.placeholder);assert(template.indexOf(token)>=0);assert.equal(template.indexOf(token),template.lastIndexOf(token));
 const rendered=template.replace(token,JSON.stringify(JSON.stringify({id:4721})));
 const check=spawnSync(process.execPath,['--check','--input-type=module'],{input:rendered,encoding:'utf8',timeout:15000});
 assert.equal(check.status,0,check.stderr);
 assert.equal(manifest.checks.validated,4925);assert.equal(manifest.checks.jsonExported,4925);assert.equal(manifest.checks.compositionCount,867);
 assert(manifest.checks.moduleRepresentativeCount>=87);assert.equal(manifest.checks.gpuRendered,0);
});

test('Emitted shared browser API bootstraps pack registration, resolves all docs and lazy families',async()=>{
  // Node executes the actual browser module graph with the same local Three.js
  // peer; catches split-chunk bootstrap errors, not a WebGL benchmark.
  const peer=new URL('../vendor/three.module.min.js',root).href;
  const hook=registerHooks({resolve(specifier,context,nextResolve){return specifier==='three'?{url:peer,shortCircuit:true}:nextResolve(specifier,context);}});
  try{
    const api=await import(new URL(manifest.runtime.entry,root).href);
    const representatives=new Map();
    let valid=0,jsonOk=0;
    for(const shard of manifest.shards){
      for(const row of JSON.parse(bytes(shard))){
        const r=Object.fromEntries(manifest.fields.map((f,i)=>[f,row[i]]));
        const doc=await api.get(r.id);
        assert(api.validate(doc).ok,'compiled doc '+r.id);
        valid++;
        const result=await api.exportDoc(doc,'json-project',{});
        const project=JSON.parse(result.files[0].data);
        assert.equal(project.settings?.id??project.id,r.id);
        jsonOk++;
        if(!representatives.has(r.kind+':'+r.level))representatives.set(r.kind+':'+r.level,r.id);
      }
    }
    assert.equal(valid,4925);assert.equal(jsonOk,4925);
    for(const id of representatives.values())assert((await api.load(await api.get(id))).kinds.length>0,'compiled renderer family '+id);
    const template=manifest.template.parts.map(p=>bytes(p).toString('utf8')).join('');
    for(const id of [1,4721,4773,4925]){
      const result=await api.exportDoc(await api.get(id),'threejs-module',{loadTemplate:async()=>template});
      assert(result.files[0].name.endsWith('.mjs'));
      assert(result.files[0].data.includes('createEffect'));
      assert(!result.files[0].data.includes(manifest.template.placeholder));
      assert(result.files[0].data.includes('Apache-2.0'));
    }
  }finally{hook.deregister();}
});
