import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';

const FEATURED={
  4721:{id:4721,name:'Firmament Cleaver',element:'Arcane',description:'A dimensional fracture opens across the sky.',kind:'fracture',type:'slash',palette:['#301769','#8f4aff','#8cfff9'],standalone:'./effects/firmament-cleaver.mjs'},
  4773:{id:4773,name:'Cinder Sphere',element:'Fire',description:'A molten sphere within a black glass shell.',kind:'kiln',type:'fire',palette:['#ba0509','#ff390c','#ffc474'],standalone:'./effects/cinder-sphere.mjs'}
};
const tiers={
  low:{lod:2,dpr:.9,maxPixels:650000,film:false},
  medium:{lod:1,dpr:1.1,maxPixels:1250000,film:true},
  high:{lod:0,dpr:1.5,maxPixels:2200000,film:true},
};
const $=id=>document.getElementById(id), viewport=$('viewport'), canvas=$('canvas'), status=$('stageStatus'),timeline=$('timeline');
const catalogBase=new URL('./catalog/',import.meta.url);
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
let renderer,scene,camera,controls,instance,film,preset,currentDoc,runtime,manifest;
let runtimePromise,manifestPromise,templatePromise,active=4721,quality='medium',seconds=0,duration=1,playing=false,dirty=true,loadId=0;
let last=0,lastSample=0,frameCount=0,pendingFrames=0,lastUpdated=-1,shownPhase=-1,phases=[];
let errorState=false,contextLost=false,fitBounds=null,fitAspect=0;
let rows=[],byId=new Map(),filtered=[],page=0,searchTimer=0,readyCatalog=false;
const PAGE=12;
const normalize=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();

function localUrl(path){
  if(typeof path!=='string'||path.includes('\\')||path.startsWith('/')||path.split('/').some(x=>!x||x==='..'||x==='.'))throw Error('Invalid local asset path');
  const u=new URL(path,catalogBase);
  if(u.origin!==catalogBase.origin||!u.pathname.startsWith(catalogBase.pathname))throw Error('Catalog asset must be local');
  return u;
}
async function loadAsset(path,type='json'){
  const res=await fetch(localUrl(path));
  if(!res.ok)throw Error('Không tải được '+path+' ('+res.status+')');
  return type==='text'?res.text():res.json();
}
function loadManifest(){
  return manifestPromise??=(async()=>{
    const m=await loadAsset('manifest.json');
    if(m.count!==4925||m.source?.tag!=='v2026.12.12'||m.source?.commit!=='6af30f2c5433464b511f92b1e987928dd4b7fa85'||m.source.three!=='0.187.0')throw Error('Unexpected catalog provenance');
    manifest=m;return m;
  })();
}
function loadRuntime(){
  return runtimePromise??=import('./catalog/runtime/runtime.js').then(m=>{runtime=m;return m;});
}
function colorFamily(hex){
  if(!/^#[\da-f]{6}$/i.test(hex))return 'neutral';
  const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255),max=Math.max(...rgb),min=Math.min(...rgb),d=max-min;
  if(max<.13||d<.13||d/max<.2)return 'neutral';
  let h=max===rgb[0]?60*((rgb[1]-rgb[2])/d%6):max===rgb[1]?60*((rgb[2]-rgb[0])/d+2):60*((rgb[0]-rgb[1])/d+4);
  h=(h+360)%360;
  return h<15||h>=350?'red':h<45?'orange':h<70?'yellow':h<165?'green':h<200?'cyan':h<255?'blue':h<295?'purple':'pink';
}
function addOptions(select,values){
  for(const value of [...values].filter(Boolean).sort((a,b)=>a.localeCompare(b))){const opt=document.createElement('option');opt.value=value;opt.textContent=value;select.append(opt);}
}
function runSearch(){
  if(!readyCatalog)return;
  const q=normalize($('catalogQuery').value.trim()),exact=/^#?\d+$/.test(q)?Number(q.replace('#','')):null;
  const type=$('filterType').value,element=$('filterElement').value,palette=$('filterPalette').value;
  filtered=rows.filter(r=>(exact!==null?r.id===exact:!q||q.split(/\s+/).every(x=>r.search.includes(x)))&&
    (!type||r.type===type)&&(!element||r.element===element)&&(!palette||r.families.includes(palette)));
  page=0;renderCatalog();
}
function renderCatalog(){
  const wrap=$('catalogResults');wrap.replaceChildren();
  const total=filtered.length,pages=Math.max(1,Math.ceil(total/PAGE));page=Math.max(0,Math.min(page,pages-1));
  const start=page*PAGE,part=filtered.slice(start,start+PAGE);
  $('catalogResultCount').textContent=total?((start+1).toLocaleString('vi-VN')+'–'+(start+part.length).toLocaleString('vi-VN')+' / '+total.toLocaleString('vi-VN')+' preset'):'Không tìm thấy preset';
  $('catalogPage').textContent=(page+1)+' / '+pages;
  $('catalogPrev').disabled=!total||page===0;$('catalogNext').disabled=!total||page>=pages-1;
  if(!part.length){const msg=document.createElement('p');msg.className='catalog-placeholder';msg.textContent='Đổi từ khóa hoặc bỏ bộ lọc để xem toàn bộ preset.';wrap.append(msg);}
  for(const r of part){
    const b=document.createElement('button');b.type='button';b.className='catalog-row';b.dataset.presetId=String(r.id);
    b.setAttribute('aria-pressed',String(r.id===active));b.classList.toggle('selected',r.id===active);
    b.title=r.description||r.name;
    const palette=document.createElement('span');palette.className='catalog-palette';
    for(const col of r.palette??[]){if(/^#[\da-f]{6}$/i.test(col)){const sw=document.createElement('i');sw.style.backgroundColor=col;palette.append(sw);}}
    const copy=document.createElement('span');copy.className='catalog-row-copy';
    const name=document.createElement('strong');name.textContent=r.name;
    const meta=document.createElement('small');meta.textContent='#'+r.id+' · '+r.type+' · '+r.element;
    copy.append(name,meta);
    const dur=document.createElement('span');dur.textContent=Number.isFinite(r.seconds)?r.seconds.toFixed(1)+'s':'';
    b.append(palette,copy,dur);b.addEventListener('click',()=>choose(r.id,true));wrap.append(b);
  }
  wrap.scrollTop=0;
}
async function loadCatalog(){
  try{
    const m=await loadManifest(),all=await Promise.all(m.shards.map(s=>loadAsset(s.path)));
    const unique=new Set();
    const next=[];
    for(let k=0;k<all.length;k++){
      if(!Array.isArray(all[k])||all[k].length!==m.shards[k].count)throw Error('Catalog shard count mismatch');
      for(const row of all[k]){
        const r=Object.fromEntries(m.fields.map((field,i)=>[field,row[i]]));
        if(!Number.isSafeInteger(r.id)||unique.has(r.id)||!r.name||!Array.isArray(r.palette))throw Error('Catalog identity mismatch');
        unique.add(r.id);r.families=[...new Set(r.palette.map(colorFamily))];
        r.search=normalize([r.id,'#'+r.id,r.name,r.description,r.kind,r.type,r.element,r.role,r.key,r.collection,...r.palette,...(r.tags??[])].join(' '));
        next.push(r);
      }
    }
    if(next.length!==m.count||unique.size!==m.count)throw Error('Catalog coverage mismatch');
    rows=next;byId=new Map(rows.map(r=>[r.id,r]));readyCatalog=true;
    addOptions($('filterType'),new Set(rows.map(r=>r.type)));addOptions($('filterElement'),new Set(rows.map(r=>r.element)));
    $('catTotal').textContent=rows.length.toLocaleString('vi-VN');runSearch();
    viewport.dataset.catalogCount=String(rows.length);
    if(instance&&byId.has(active))updateHeader(byId.get(active));
  }catch(error){
    $('catalogResultCount').textContent='Lỗi tải danh mục: '+String(error.message).slice(0,120);
    const msg=document.createElement('p');msg.className='catalog-placeholder';msg.textContent='Có thể tải lại trang để thử lại. Không hiển thị dữ liệu mẫu giả.';$('catalogResults').replaceChildren(msg);
    console.error(error);
  }
}
function updateHeader(r){
  if(!r)return;
  $('effectName').textContent=r.name;$('effectDesc').textContent=r.description||r.name;$('element').textContent=String(r.element).toUpperCase()+' · '+String(r.type).toUpperCase();
  $('stageLabel').textContent='#'+r.id+' / '+String(r.element).toUpperCase();
  $('exportId').textContent='#'+r.id;$('presetLink').href='https://sunnev.github.io/Eteru-ThreeJS-VFX/?fx='+r.id;
  const sw=$('swatches');sw.replaceChildren();
  for(const col of r.palette??[]){if(/^#[\da-f]{6}$/i.test(col)){const s=document.createElement('i');s.style.backgroundColor=col;sw.append(s);}}
  const link=$('standaloneLink'),featured=FEATURED[r.id];
  link.hidden=!featured;if(featured)link.href=new URL(featured.standalone,import.meta.url).href;
}
function selectedButtons(){
  for(const b of document.querySelectorAll('[data-feature-id],[data-preset-id]')){
    const yes=Number(b.dataset.featureId??b.dataset.presetId)===active;
    b.classList.toggle('selected',yes);b.setAttribute('aria-pressed',String(yes));
  }
}
function setState(state,title,detail){
  viewport.dataset.state=state;status.textContent=state==='ready'?(playing?'ĐANG PHÁT':'TẠM DỪNG'):state==='error'?'LỖI RENDER':'ĐANG TẢI';
  if(title)$('feedbackTitle').textContent=title;if(detail)$('feedbackText').textContent=detail;
  const ready=state==='ready';for(const node of [timeline,$('playPause'),$('replay'),$('resetCamera'),$('exportMjs'),$('exportJson')])node.disabled=!ready;
  errorState=state==='error';
}
function fail(error){
  playing=false;setState('error','Không thể hiển thị preset',String(error?.message??error).slice(0,220));$('playPause').textContent='▶ Phát';console.error(error);
}
function releaseEffect(){
  if(instance){try{scene.remove(instance.group);instance.dispose();}finally{instance=null;}}
  if(film){try{film.dispose();}finally{film=null;}}
  fitBounds=null;currentDoc=null;
}
function measureBounds(){
  const fallbackCenter=new THREE.Vector3(0,2.1,0),focus=preset?.cine?.focus;
  if(Array.isArray(focus)&&focus.length===3&&focus.every(Number.isFinite))fallbackCenter.fromArray(focus);
  const fallbackRadius=preset?.scaleTag==='epic'?4.8:3;
  try{
    instance.group.updateMatrixWorld(true);
    const box=new THREE.Box3().setFromObject(instance.group);
    if(!box.isEmpty()){
      const sphere=box.getBoundingSphere(new THREE.Sphere());
      if(Number.isFinite(sphere.radius)&&sphere.radius>.04&&sphere.radius<32&&[sphere.center.x,sphere.center.y,sphere.center.z].every(Number.isFinite)&&sphere.center.length()<35){
        return {center:sphere.center.clone(),radius:Math.max(1.25,sphere.radius*1.12)};
      }
    }
  }catch{/* Displaced shader geometry may have no usable CPU bounds; authored focus is fallback. */}
  return {center:fallbackCenter,radius:fallbackRadius};
}
function cameraHome(preserve=false){
  if(!camera||!controls)return;
  const bound=fitBounds??{center:new THREE.Vector3(0,2.2,0),radius:3.6};
  const dir=preserve?camera.position.clone().sub(controls.target).normalize():new THREE.Vector3(.15,.22,1).normalize();
  if(dir.lengthSq()<.1)dir.set(.15,.22,1).normalize();
  const aspect=Math.max(.25,viewport.clientWidth/Math.max(1,viewport.clientHeight));
  camera.fov=43;
  const halfV=THREE.MathUtils.degToRad(camera.fov/2),halfH=Math.atan(Math.tan(halfV)*aspect);
  const dist=THREE.MathUtils.clamp(bound.radius/Math.sin(Math.min(halfV,halfH))*1.13,4,110);
  controls.target.copy(bound.center);camera.position.copy(bound.center).addScaledVector(dir,dist);
  camera.near=Math.max(.04,dist/1500);camera.far=Math.max(160,dist+bound.radius*5);
  controls.minDistance=Math.max(.9,bound.radius*.45);controls.maxDistance=Math.max(32,dist*2.8);
  camera.updateProjectionMatrix();controls.update();fitAspect=aspect;dirty=true;
}
function resize(){
  if(!renderer)return;
  const w=Math.max(1,Math.round(viewport.clientWidth)),h=Math.max(1,Math.round(viewport.clientHeight)),p=tiers[quality];
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,p.dpr,Math.sqrt(p.maxPixels/(w*h))));renderer.setSize(w,h,false);
  const aspect=w/h;camera.aspect=aspect;camera.updateProjectionMatrix();
  if(instance&&fitBounds&&Math.abs(aspect-fitAspect)>.10)cameraHome(true);
  dirty=true;const buffer=new THREE.Vector2();renderer.getDrawingBufferSize(buffer);$('pixels').textContent=buffer.x+'×'+buffer.y;
}
function buildScene(){
  renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
  renderer.setClearColor(0x08121e);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.NoToneMapping;
  renderer.info.autoReset=false;renderer.debug.checkShaderErrors=true;
  scene=new THREE.Scene();scene.background=new THREE.Color(0x08121e);
  scene.fog=new THREE.FogExp2(0x08121e,.025);camera=new THREE.PerspectiveCamera(43,1,.05,160);
  controls=new OrbitControls(camera,canvas);controls.enableDamping=true;controls.dampingFactor=.075;controls.maxPolarAngle=Math.PI*.49;controls.enablePan=false;
  controls.addEventListener('change',()=>{dirty=true;});
  scene.add(new THREE.HemisphereLight(0x9ecbf9,0x14151c,1.15));
  const light=new THREE.DirectionalLight(0x9cb4ff,1.7);light.position.set(5,10,6);scene.add(light);
  const ground=new THREE.Mesh(new THREE.CircleGeometry(21,96),new THREE.MeshStandardMaterial({color:0x0c1b2a,roughness:.84,metalness:.18}));
  ground.rotation.x=-Math.PI/2;ground.position.y=-.035;scene.add(ground);
  const grid=new THREE.GridHelper(40,80,0x2a5670,0x20364b);grid.position.y=-.02;grid.material.transparent=true;grid.material.opacity=.27;scene.add(grid);
  for(const [r,opacity] of [[2.7,.48],[3.25,.32],[4.8,.17]]){
    const pts=Array.from({length:129},(_,i)=>new THREE.Vector3(Math.sin(i*Math.PI/64)*r,.006,Math.cos(i*Math.PI/64)*r));
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x4b8b9e,transparent:true,opacity})));
  }
  cameraHome();resize();new ResizeObserver(resize).observe(viewport);
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();contextLost=true;fail(Error('Ngữ cảnh GPU bị mất. Hãy tải lại trang.'));});
}
function phaseSetup(){
  try{phases=runtime.timeMarks(preset);}
  catch{phases=preset?.phases;}
  if(!Array.isArray(phases)||!phases.length||!Array.isArray(phases[0]))phases=[[0,'Effect']];
  const track=$('phaseTrack');track.replaceChildren();
  phases.forEach(([start],i)=>{const mark=document.createElement('i');mark.style.flex=String(Math.max(.003,(phases[i+1]?.[0]??1)-start));track.append(mark);});
  shownPhase=-1;syncTimeline();
}
function syncTimeline(){
  const value=Math.round(seconds/Math.max(.001,duration)*1000);if(+timeline.value!==value)timeline.value=String(value);
  $('timeReadout').textContent=seconds.toFixed(2)+' / '+duration.toFixed(2)+' s';
  const fraction=seconds/Math.max(.001,duration);let phase=0;for(let i=1;i<phases.length;i++)if(fraction>=phases[i][0])phase=i;
  if(shownPhase!==phase){shownPhase=phase;$('cueLabel').textContent=phases[phase]?.[1]??'Effect';[...$('phaseTrack').children].forEach((el,i)=>el.classList.toggle('active',i===phase));}
}
function setPlaying(on){
  if(!instance||errorState||contextLost)return;
  if(on&&seconds>=duration-.002){seconds=0;dirty=true;lastUpdated=-1;}
  playing=on;$('playPause').textContent=on?'Ⅱ Tạm dừng':'▶ Phát';if(viewport.dataset.state==='ready')status.textContent=on?'ĐANG PHÁT':'TẠM DỪNG';
  frameCount=0;pendingFrames=0;lastSample=performance.now();if(!on)$('fps').textContent='—';
}
function applyQuality(tier){
  if(!tiers[tier])return;
  quality=tier;for(const b of document.querySelectorAll('[data-quality]')){const yes=b.dataset.quality===tier;b.classList.toggle('active',yes);b.setAttribute('aria-pressed',String(yes));}
  $('lodTag').textContent='LOD '+tiers[tier].lod;resize();
  if(instance&&!contextLost){
    try{
      if(instance.setLOD)instance.setLOD(tiers[tier].lod);else $('lodTag').textContent='DPR only';
      if(!tiers[tier].film&&film){film.dispose();film=null;}
      if(tiers[tier].film&&!film&&runtime?.createFilm)film=runtime.createFilm(renderer);
      lastUpdated=-1;dirty=true;
    }catch(e){fail(e);}
  }
}
async function choose(raw,fromUser=false){
  const id=Number(raw);if(!Number.isSafeInteger(id)||id<1||contextLost)return;
  if(id===active&&instance&&viewport.dataset.state==='ready')return;
  const token=++loadId;playing=false;active=id;lastUpdated=-1;seconds=0;selectedButtons();
  const record=byId.get(id)??FEATURED[id]??{id,name:'Preset #'+id,description:'Đang tải dữ liệu Eteru...',element:'VFX',type:'effect',palette:[]};
  updateHeader(record);$('exportStatus').textContent='';
  setState('loading','Đang tải '+record.name,'Tải renderer family cần thiết từ runtime dùng chung.');
  if(fromUser&&matchMedia('(max-width: 800px)').matches){$('catalogDrawer').open=false;$('stagePanel').scrollIntoView({block:'start',behavior:reduceMotion?'auto':'smooth'});}
  let created;
  try{
    releaseEffect();const mod=await loadRuntime();if(token!==loadId)return;
    const doc=await mod.get(id);
    if(token!==loadId)return;
    const conf={lod:String(tiers[quality].lod)};
    const state=(await mod.settings(doc,conf)).state;
    created=await mod.instantiate(doc,{settings:conf,lod:tiers[quality].lod});
    if(token!==loadId){created?.dispose?.();return;}
    if(!created?.group||!created.update||!created.dispose)throw Error('Unexpected renderer interface');
    instance=created;created=null;currentDoc=doc;preset=state;scene.add(instance.group);
    if(instance.setLOD)instance.setLOD(tiers[quality].lod);
    duration=Number(instance.duration??(preset.duration/((preset.energy||1)*(preset.rate||1))));
    if(!Number.isFinite(duration)||duration<=0)throw Error('Invalid effect duration');
    const peak=Number(preset.cine?.hit);
    const sample=duration*(Number.isFinite(peak)?Math.max(.12,Math.min(.8,peak)):.46);
    instance.update(sample);fitBounds=measureBounds();cameraHome();
    if(tiers[quality].film&&runtime.createFilm)film=runtime.createFilm(renderer);
    seconds=reduceMotion?sample:0;instance.update(seconds);lastUpdated=seconds;
    phaseSetup();setState('ready');setPlaying(!reduceMotion);syncTimeline();dirty=true;
    const full=byId.get(id);if(full)updateHeader(full);else updateHeader({...record,name:preset.short||record.name,description:preset.name||record.description,element:preset.element||record.element,palette:preset.colors||record.palette});
    const url=new URL(location.href);url.searchParams.set('fx',String(id));history.replaceState({},'',url);
    viewport.dataset.effect=String(id);viewport.dataset.quality=quality;
  }catch(error){
    if(created)try{created.dispose?.();}catch{}
    if(token===loadId){try{releaseEffect();}catch{}fail(error);}
  }
}
function renderFrame(now){
  requestAnimationFrame(renderFrame);
  const dt=Math.max(0,Math.min(.1,(now-last)/1000||0));last=now;
  if(!renderer||document.hidden||contextLost||errorState||!instance)return;
  const moved=controls.update();
  if(playing){seconds+=dt;if(seconds>=duration){if($('loop').checked)seconds%=duration;else{seconds=duration;setPlaying(false);}}dirty=true;}
  if(!dirty&&!moved)return;dirty=false;
  try{
    if(seconds!==lastUpdated){instance.update(seconds);lastUpdated=seconds;}
    renderer.info.reset();
    if(film&&tiers[quality].film)film.draw(scene,camera,seconds,{...preset,quality:quality==='high'?'ultra':'eco',bloom:Math.min(.78,preset.bloom??.72),lensBlur:0,fringe:0,air:.14});
    else renderer.render(scene,camera);
    syncTimeline();$('calls').textContent=String(renderer.info.render.calls);$('triangles').textContent=renderer.info.render.triangles.toLocaleString('en-US');
    pendingFrames++;frameCount++;if(playing&&now-lastSample>=700){$('fps').textContent=(pendingFrames*1000/(now-lastSample)).toFixed(0);pendingFrames=0;lastSample=now;}
    viewport.dataset.frames=String(frameCount);viewport.dataset.effect=String(active);viewport.dataset.quality=quality;
  }catch(error){fail(error);}
}
async function loadTemplate(){
  return templatePromise??=(async()=>{
    const m=await loadManifest(),parts=await Promise.all(m.template.parts.map(p=>loadAsset(p.path,'text'))),source=parts.join('');
    const token=JSON.stringify(m.template.placeholder);
    if(source.indexOf(token)<0||source.indexOf(token)!==source.lastIndexOf(token))throw Error('Invalid module template');
    const bytes=new TextEncoder().encode(source);if(bytes.length!==m.template.bytes)throw Error('Template size mismatch');
    if(globalThis.crypto?.subtle){
      const sha=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).map(x=>x.toString(16).padStart(2,'0')).join('');
      if(sha!==m.template.sha256)throw Error('Template checksum mismatch');
    }
    return source;
  })().catch(error=>{templatePromise=null;throw error;});
}
function downloadFile(file){
  const blob=new Blob([file.data],{type:file.name.endsWith('.json')?'application/json':'text/javascript'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=file.name;
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),45000);
}
async function exportPreset(target){
  if(!currentDoc||!runtime)return;
  const doc=currentDoc,id=active,mjs=target==='threejs-module',button=mjs?$('exportMjs'):$('exportJson');
  button.disabled=true;$('exportStatus').textContent=mjs?'Đang chuẩn bị template Eteru chính thức…':'Đang tạo JSON gốc…';
  try{
    const result=await runtime.exportDoc(doc,target,mjs?{loadTemplate}:{});
    for(const file of result.files){if(typeof file.data!=='string'||!file.data.length)throw Error('Export returned empty file');downloadFile(file);}
    $('exportStatus').textContent='Đã chuẩn bị xuất preset #'+id+' ('+result.files[0].name+').';
  }catch(e){$('exportStatus').textContent='Xuất thất bại: '+String(e.message).slice(0,140);}
  finally{button.disabled=viewport.dataset.state!=='ready';}
}
function expandViewport(){
  const panel=$('stagePanel'),button=$('expandViewport');
  if(document.fullscreenElement===panel){document.exitFullscreen?.();return;}
  if(panel.classList.contains('expanded')){panel.classList.remove('expanded');document.body.classList.remove('viewport-expanded');button.setAttribute('aria-pressed','false');button.innerHTML='⛶ <span>Toàn màn hình</span>';resize();return;}
  const fallback=()=>{panel.classList.add('expanded');document.body.classList.add('viewport-expanded');button.setAttribute('aria-pressed','true');button.innerHTML='↙ <span>Thu nhỏ</span>';resize();};
  if(panel.requestFullscreen)panel.requestFullscreen().catch(fallback);else fallback();
}
document.addEventListener('fullscreenchange',()=>{$('expandViewport').setAttribute('aria-pressed',String(!!document.fullscreenElement));$('expandViewport').innerHTML=document.fullscreenElement?'↙ <span>Thu nhỏ</span>':'⛶ <span>Toàn màn hình</span>';resize();});
$('expandViewport').addEventListener('click',expandViewport);
for(const b of document.querySelectorAll('[data-feature-id]'))b.addEventListener('click',()=>choose(Number(b.dataset.featureId),true));
for(const b of document.querySelectorAll('[data-quality]'))b.addEventListener('click',()=>applyQuality(b.dataset.quality));
$('catalogQuery').addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(runSearch,120);});
$('clearCatalogSearch').addEventListener('click',()=>{$('catalogQuery').value='';runSearch();$('catalogQuery').focus();});
for(const id of ['filterType','filterElement','filterPalette'])$(id).addEventListener('change',runSearch);
$('catalogPrev').addEventListener('click',()=>{page--;renderCatalog();});$('catalogNext').addEventListener('click',()=>{page++;renderCatalog();});
$('playPause').addEventListener('click',()=>setPlaying(!playing));
$('replay').addEventListener('click',()=>{seconds=0;lastUpdated=-1;dirty=true;setPlaying(true);});
$('resetCamera').addEventListener('click',()=>{if(instance)cameraHome();});
$('exportMjs').addEventListener('click',()=>exportPreset('threejs-module'));$('exportJson').addEventListener('click',()=>exportPreset('json-project'));
timeline.addEventListener('input',()=>{if(!instance)return;setPlaying(false);seconds=Number(timeline.value)/1000*duration;lastUpdated=-1;dirty=true;syncTimeline();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('stagePanel').classList.contains('expanded'))expandViewport();if(e.code==='Space'&&!e.repeat&&!['INPUT','BUTTON','TEXTAREA','SELECT','A','SUMMARY'].includes(document.activeElement?.tagName)){e.preventDefault();setPlaying(!playing);}});
document.addEventListener('visibilitychange',()=>{last=performance.now();dirty=true;pendingFrames=0;lastSample=last;});
window.addEventListener('pagehide',e=>{if(!e.persisted)try{releaseEffect();controls?.dispose();renderer?.dispose();}catch{}});
const requested=Number(new URL(location.href).searchParams.get('fx'));
const first=Number.isSafeInteger(requested)&&requested>=1&&requested<=4925?requested:4721;
if(matchMedia('(max-width: 800px)').matches)$('catalogDrawer').open=false;
loadCatalog();
try{buildScene();applyQuality(matchMedia('(pointer: coarse)').matches?'low':'medium');choose(first);requestAnimationFrame(renderFrame);}
catch(error){fail(error);}
