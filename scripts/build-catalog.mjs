/**
 * Reproduce the public Eteru catalog/runtime assets from an existing, pinned
 * upstream checkout with its lockfile installed. No account, REST or VFX key.
 * Usage: node scripts/build-catalog.mjs /absolute/upstream /absolute/new-output
 */
import { readFile, writeFile, mkdir, readdir, stat } from 'node:fs/promises';
import { resolve, join, relative, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const PIN='6af30f2c5433464b511f92b1e987928dd4b7fa85';
const TAG='v2026.12.12';
const [upArg,outArg]=process.argv.slice(2);
if(!upArg||!outArg)throw Error('Usage: node scripts/build-catalog.mjs UPSTREAM NEW_OUTPUT');
const upstream=resolve(upArg), out=resolve(outArg);
const actual=execFileSync('git',['rev-parse','HEAD'],{cwd:upstream,encoding:'utf8'}).trim();
if(actual!==PIN)throw Error('Upstream commit must be '+PIN+'; got '+actual);
const pkg=JSON.parse(await readFile(join(upstream,'package.json'),'utf8'));
if(pkg.version!==TAG.slice(1)||pkg.dependencies.three!=='0.187.0')throw Error('Unexpected upstream package');
await mkdir(out,{recursive:false});
const imp=(p)=>import(pathToFileURL(join(upstream,p)).href);
const [{effects},{entryOf},api,{makeTemplate,distSources},{build,transform},{renderModule,placeholder}]=await Promise.all([
 imp('src/catalog/collection.js'),imp('src/api/catalog.js'),imp('src/api/index.js'),imp('scripts/assets.mjs'),
 imp('node_modules/esbuild/lib/main.js'),imp('src/export/module.js')
]);
const hash=x=>createHash('sha256').update(x).digest('hex');
const write=async(rel,data)=>{
 const p=join(out,rel);await mkdir(resolve(p,'..'),{recursive:true});
 const bytes=Buffer.from(data);await writeFile(p,bytes);
 return {path:rel,bytes:bytes.length,sha256:hash(bytes)};
};
const ids=effects.map(e=>e.id).sort((a,b)=>a-b);
if(ids.length!==4925||new Set(ids).size!==4925)throw Error('Unexpected published catalog size/identity');
const records=effects.map(e=>entryOf(e)).sort((a,b)=>a.id-b.id);
const fields=['id','name','description','kind','type','element','palette','seconds','role','playback','level','key','tags','collection','scale'];
const rows=records.map(e=>fields.map(k=>e[k]??null));
const shards=[];
for(let i=0;i<rows.length;i+=400){
 const part=rows.slice(i,i+400);
 shards.push({...await write('records-'+String(shards.length).padStart(2,'0')+'.json',JSON.stringify(part)),count:part.length,first:part[0][0],last:part.at(-1)[0]});
}
// Resolve and validate every published document, and export each native editor JSON;
// no WebGL renderer, device or fake frames in this check.
let validated=0,jsonExported=0,compositions=0;
const reps=new Map();
for(const e of records){
 const doc=await api.get(e.id),result=api.validate(doc);
 if(!result.ok)throw Error('Invalid upstream document #'+e.id+': '+JSON.stringify(result.errors?.slice(0,3)));
 validated++;if(doc.level==='composition')compositions++;
 const {files}=await api.exportDoc(doc,'json-project',{});
 const json=JSON.parse(files[0].data);
 if(json.settings?.id!==e.id&&json.id!==e.id)throw Error('JSON export id mismatch #'+e.id);
 jsonExported++;
 if(!reps.has(e.kind+':'+doc.level))reps.set(e.kind+':'+doc.level,e.id);
}
// Runtime delegates to upstream API. Splitting preserves on-demand renderer
// packs and shares one Three.js peer through the page's import map.
const banner='/*! Eteru-ThreeJS-VFX '+TAG+' by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from '+PIN+' | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */';
const output=await build({
 absWorkingDir:upstream,stdin:{contents:
   // esbuild shared-chunk ordering must not initialize the catalog before pack registration.
   "import './src/kinds.js';\nimport './src/loaders.js';\n"+
   "const api = await import('./src/api/index.js');\n"+
   "const {createFilm} = await import('./src/engine/film.js');\n"+
   "const {timeMarks} = await import('./src/catalog/collection.js');\n"+
   "export const {get,settings,instantiate,exportDoc,validate,load}=api;\nexport {createFilm,timeMarks};\n",
   resolveDir:upstream,sourcefile:'runtime.js'},
 outdir:join(out,'runtime'),entryNames:'runtime',chunkNames:'chunks/[name]-[hash]',
 format:'esm',bundle:true,splitting:true,external:['three'],target:'es2022',minify:true,
 charset:'utf8',write:false,legalComments:'inline',banner:{js:banner},plugins:[distSources()],metafile:true
});
const runtimeFiles=[];
for(const file of output.outputFiles){
 const rel=relative(out,file.path).split(sep).join('/');
 if(file.text.includes('__eteru_vfx/')||/\b(?:from|import)\s*["']https?:\/\//.test(file.text))throw Error('Unresolved/remote runtime import '+rel);
 runtimeFiles.push(await write(rel,file.contents));
}
const entry=runtimeFiles.find(f=>f.path==='runtime/runtime.js');
if(!entry)throw Error('Missing runtime entry');
// Full official export template, downloaded only on user click. Minifying the
// original template does not alter its single substitution token or author notices.
const templateOriginal=await makeTemplate();
const {code:template}=await transform(templateOriginal,{minify:true,format:'esm',target:'es2022',charset:'utf8',legalComments:'inline'});
const token=JSON.stringify(placeholder);
if(template.indexOf(token)<0||template.indexOf(token)!==template.lastIndexOf(token)||!template.includes('SPDX-License-Identifier: Apache-2.0'))throw Error('Invalid complete module template');
const parts=[];
for(let i=0;i<template.length;){
 let end=Math.min(template.length,i+260000);
 const ch=template.charCodeAt(end-1);
 if(ch>=0xD800&&ch<=0xDBFF&&end<template.length)end++;
 parts.push(await write('template-'+String(parts.length).padStart(2,'0')+'.txt',template.slice(i,end)));
 i=end;
}
let checkedModules=0;
for(const id of reps.values()){
 const result=await api.exportDoc(await api.get(id),'threejs-module',{template});
 const code=result.files[0].data;
 if(code.includes(placeholder)||!code.includes('createEffect')||!code.includes('Apache-2.0'))throw Error('Module export failure #'+id);
 checkedModules++;
}
// Check registry loader coverage for every exact preset kind using upstream load().
const loadedKinds=new Set();
for(const id of reps.values()){
 const loaded=await api.load(await api.get(id));loaded.kinds.forEach(k=>loadedKinds.add(k));
}
const manifest={
 schemaVersion:1,source:{repo:'https://github.com/SunneV/Eteru-ThreeJS-VFX',tag:TAG,commit:PIN,three:pkg.dependencies.three},
 count:records.length,idsSha256:hash(JSON.stringify(ids)),fields,shards,
 runtime:{entry:entry.path,files:runtimeFiles.sort((a,b)=>a.path.localeCompare(b.path))},
 template:{parts,sha256:hash(template),bytes:Buffer.byteLength(template),placeholder},
 checks:{validated,jsonExported,compositionCount:compositions,moduleRepresentativeCount:checkedModules,
  loadedKinds:[...loadedKinds].sort(),gpuRendered:0}
};
await write('manifest.json',JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({count:manifest.count,shards:shards.length,metadataBytes:shards.reduce((s,x)=>s+x.bytes,0),
 runtimeFiles:runtimeFiles.length,runtimeBytes:runtimeFiles.reduce((s,x)=>s+x.bytes,0),
 largestRuntime:runtimeFiles.reduce((a,b)=>a.bytes>b.bytes?a:b),templateParts:parts.length,templateBytes:manifest.template.bytes,checks:manifest.checks},null,2));
