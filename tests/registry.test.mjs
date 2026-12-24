import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdirSync, mkdtempSync, writeFileSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { validateRegistry } from '../scripts/validate-registry.mjs';
const sample=JSON.parse(readFileSync(new URL('../assets/registry.json',import.meta.url),'utf8'));
test('demo registry passes structural validation but fails release gate',()=>{
  assert.deepEqual(validateRegistry(sample),[]);
  assert(validateRegistry(sample,{release:true,id:sample.effects[0].id}).some(e=>e.includes('verified status')));
});
test('duplicate ID, invalid duration/cue, missing ID rejected',()=>{
  const doc=structuredClone(sample);doc.effects.push(structuredClone(doc.effects[0]));
  doc.effects[0].integration.durationSeconds=-1;doc.effects[1].integration.cues[0].atSeconds=999;
  const errors=validateRegistry(doc,{id:'not-found'});
  for(const key of ['duplicate ID','duration','cue','unknown effect ID']) assert(errors.some(e=>e.includes(key)),key);
});
test('synthetic files with hashes, checks, and path restrictions; no genuine export',()=>{
  const root=mkdtempSync(join(tmpdir(),'vfx-fixture-'));
  try {
    const doc=structuredClone(sample), entry=doc.effects[0];
    entry.status='verified'; entry.verification.hostThreeVersion='0.184.0';
    for(const k of Object.keys(entry.verification.checks)) entry.verification.checks[k]=true;
    // Intentionally synthetic: tests the validator only; not Eteru or QA results.
    for(const [kind,name,contents] of [
      ['project-json','project.json','{"fixture":true}'],
      ['module-mjs','effect.mjs',"export function createEffect(){throw Error('synthetic fixture');}"],
      ['license-notice','LICENSE-NOTICE.txt','synthetic fixture only'],
      ['qa-report','QA.md','test fixture only; no real QA'],
    ]){
      const path='assets/exports/'+entry.id+'/'+name, file=join(root,path);
      mkdirSync(dirname(file),{recursive:true});writeFileSync(file,contents);
      entry.artifacts.push({kind,path,sha256:createHash('sha256').update(contents).digest('hex')});
    }
    const options={root,release:true,id:entry.id};
    assert.deepEqual(validateRegistry(doc,options),[]);
    const modulePath=join(root,entry.artifacts[1].path);
    const original=readFileSync(modulePath);
    const remote="import 'https://example.invalid/module.mjs'; export function createEffect(){}";
    const badImport=structuredClone(doc);
    writeFileSync(modulePath,remote);
    badImport.effects[0].artifacts[1].sha256=createHash('sha256').update(remote).digest('hex');
    assert(validateRegistry(badImport,options).some(e=>e.includes('remote runtime import')));
    writeFileSync(modulePath,original);
    const tampered=join(root,entry.artifacts[0].path);
    writeFileSync(tampered,'altered');
    assert(validateRegistry(doc,options).some(e=>e.includes('SHA256 mismatch')));
    const bad=structuredClone(doc);bad.effects[0].artifacts[0].path='../../outside.json';
    assert(validateRegistry(bad,options).some(e=>e.includes('invalid or duplicate artifact')));
    const symlink=join(root,entry.artifacts[1].path);
    rmSync(symlink);symlinkSync(tampered,symlink);
    assert(validateRegistry(doc,options).some(e=>e.includes('symlink')));
  } finally { rmSync(root,{recursive:true,force:true}); }
});
test('demo cannot contain successful test claims',()=>{
  const doc=structuredClone(sample); doc.effects[0].verification.checks.mobileDevice=true;
  assert(validateRegistry(doc).some(e=>e.includes('demo may not')));
});
