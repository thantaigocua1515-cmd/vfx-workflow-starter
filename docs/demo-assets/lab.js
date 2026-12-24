import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';

const effects = {
  cleaver: { id:4721, title:'Firmament Cleaver', element:'ARCANE', desc:'Một nhát chém mở vết rạn giữa không gian, với lưỡi năng lượng và dư quang tím xanh.',
    import:()=>import('./effects/firmament-cleaver.mjs'), distance:12.8, center:2.6, camera:[1.3,4.7,12.8] },
  cinder: { id:4773, title:'Cinder Sphere', element:'FIRE', desc:'Lõi lửa bị bao bởi vỏ thủy tinh đen; tàn lửa và plasma chảy trên bề mặt.',
    import:()=>import('./effects/cinder-sphere.mjs'), distance:11.2, center:2.05, camera:[2.6,4.3,11.2] },
};
const tiers={
  low:{lod:2,dpr:.8,maxPixels:500000,film:false},
  medium:{lod:1,dpr:1.1,maxPixels:950000,film:true},
  high:{lod:0,dpr:1.5,maxPixels:1800000,film:true},
};
const $=id=>document.getElementById(id);
const canvas=$('canvas'), viewport=$('viewport'), status=$('stageStatus'), timeline=$('timeline');
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let renderer, scene, camera, controls, instance, film, moduleRef, preset;
let active='cleaver', quality='medium', seconds=0, duration=1, playing=false, dirty=true, loadId=0;
let last=0,lastSample=0,frameCount=0,pendingFrames=0,lastUpdated=-1,shownPhase=-1,phases=[];
let errorState=false, contextLost=false;

function setState(state,title,detail){
  viewport.dataset.state=state;
  status.textContent=state==='ready'?(playing?'ĐANG PHÁT':'TẠM DỪNG'):state==='error'?'LỖI RENDER':'ĐANG TẢI';
  if(title) $('feedbackTitle').textContent=title;
  if(detail) $('feedbackText').textContent=detail;
  const ready=state==='ready';
  for(const node of [timeline,$('playPause'),$('replay')])node.disabled=!ready;
  $('resetCamera').disabled=!ready;
  errorState=state==='error';
}
function fail(error){
  playing=false;
  setState('error','Không thể hiển thị WebGL 2',String(error?.message??error).slice(0,220));
  $('playPause').textContent='▶ Phát'; console.error(error);
}
function clearEffect(){
  if(instance){scene.remove(instance.group);instance.dispose();instance=null;}
  if(film){film.dispose();film=null;}
}
function cameraHome(){
  const item=effects[active];
  camera.position.fromArray(item.camera);
  controls.target.set(0,item.center,0);
  const aspect=viewport.clientWidth/Math.max(1,viewport.clientHeight);
  if(aspect<1.05){const s=1+Math.min(.5,(1.05-aspect)*.6);camera.position.sub(controls.target).multiplyScalar(s).add(controls.target);}
  camera.fov=41;camera.updateProjectionMatrix();controls.update();dirty=true;
}
function resize(){
  if(!renderer)return;
  const w=Math.max(1,Math.round(viewport.clientWidth)),h=Math.max(1,Math.round(viewport.clientHeight));
  const p=tiers[quality];
  const ratio=Math.min(window.devicePixelRatio||1,p.dpr,Math.sqrt(p.maxPixels/(w*h)));
  renderer.setPixelRatio(ratio);renderer.setSize(w,h,false);
  camera.aspect=w/h;camera.updateProjectionMatrix();dirty=true;
  const v=new THREE.Vector2();renderer.getDrawingBufferSize(v);
  $('pixels').textContent=v.x+'×'+v.y;
}
function buildScene(){
  renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
  renderer.setClearColor(0x08121e);renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.NoToneMapping;
  renderer.info.autoReset=false;renderer.debug.checkShaderErrors=true;
  scene=new THREE.Scene();scene.background=new THREE.Color(0x08121e);
  scene.fog=new THREE.FogExp2(0x08121e,.035);
  camera=new THREE.PerspectiveCamera(41,1,.05,80);
  controls=new OrbitControls(camera,canvas);controls.enableDamping=true;controls.dampingFactor=.075;
  controls.minDistance=4;controls.maxDistance=24;controls.maxPolarAngle=Math.PI*.49;
  controls.enablePan=false;controls.addEventListener('change',()=>{dirty=true;});
  scene.add(new THREE.HemisphereLight(0x9ecbf9,0x14151c,1.15));
  const light=new THREE.DirectionalLight(0x9cb4ff,1.7);light.position.set(5,10,6);scene.add(light);
  const ground=new THREE.Mesh(new THREE.CircleGeometry(12,96),new THREE.MeshStandardMaterial({color:0x0c1b2a,roughness:.84,metalness:.18}));
  ground.rotation.x=-Math.PI/2;ground.position.y=-.035;scene.add(ground);
  const grid=new THREE.GridHelper(20,40,0x2a5670,0x20364b);grid.position.y=-.02;
  const gridMat=grid.material;gridMat.transparent=true;gridMat.opacity=.32;scene.add(grid);
  for(const [r,opacity] of [[2.7,.48],[3.25,.32],[4.8,.17]]){
    const pts=Array.from({length:129},(_,i)=>new THREE.Vector3(Math.sin(i*Math.PI/64)*r,.006,Math.cos(i*Math.PI/64)*r));
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x4b8b9e,transparent:true,opacity})));
  }
  cameraHome();resize();new ResizeObserver(resize).observe(viewport);
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();contextLost=true;fail(Error('Ngữ cảnh GPU bị mất. Hãy tải lại trang.'));});
}
function phaseSetup(){
  phases=Array.isArray(preset.phases)&&preset.phases.length?preset.phases:[[0,'Effect']];
  const track=$('phaseTrack');track.replaceChildren();
  phases.forEach(([start,_name],i)=>{const mark=document.createElement('i');mark.style.flex=String(Math.max(.003,(phases[i+1]?.[0]??1)-start));track.append(mark);});
  shownPhase=-1;syncTimeline();
}
function syncTimeline(){
  const value=Math.round(seconds/Math.max(.001,duration)*1000);
  if(+timeline.value!==value)timeline.value=String(value);
  $('timeReadout').textContent=seconds.toFixed(2)+' / '+duration.toFixed(2)+' s';
  const fraction=seconds/Math.max(.001,duration);
  let phase=0;for(let i=1;i<phases.length;i++)if(fraction>=phases[i][0])phase=i;
  if(shownPhase!==phase){
    shownPhase=phase;$('cueLabel').textContent=phases[phase]?.[1]??'Effect';
    [...$('phaseTrack').children].forEach((el,i)=>el.classList.toggle('active',i===phase));
  }
}
function setPlaying(on){
  if(!instance||errorState||contextLost)return;
  if(on&&seconds>=duration-.002){seconds=0;dirty=true;lastUpdated=-1;}
  playing=on;
  $('playPause').textContent=on?'Ⅱ Tạm dừng':'▶ Phát';
  if(viewport.dataset.state==='ready')status.textContent=on?'ĐANG PHÁT':'TẠM DỪNG';
  frameCount=0;pendingFrames=0;lastSample=performance.now();
  if(!on)$('fps').textContent='—';
}
function applyQuality(tier){
  if(!tiers[tier])return;
  quality=tier;
  for(const b of document.querySelectorAll('[data-quality]')){
    const yes=b.dataset.quality===tier;b.classList.toggle('active',yes);b.setAttribute('aria-pressed',String(yes));
  }
  $('lodTag').textContent='LOD '+tiers[tier].lod;resize();
  if(instance&&!contextLost){
    try{
      instance.setLOD?.(tiers[tier].lod);
      if(!tiers[tier].film&&film){film.dispose();film=null;}
      if(tiers[tier].film&&!film&&moduleRef?.createFilm)film=moduleRef.createFilm(renderer);
      lastUpdated=-1;dirty=true;
    }catch(e){fail(e);}
  }
}
async function choose(key){
  if(!effects[key]||contextLost)return;
  if(key===active&&instance&&viewport.dataset.state==='ready')return;
  const token=++loadId;playing=false;active=key;lastUpdated=-1;seconds=0;
  for(const b of document.querySelectorAll('[data-effect]')){
    const yes=b.dataset.effect===key;b.classList.toggle('selected',yes);b.setAttribute('aria-pressed',String(yes));
  }
  const info=effects[key];
  $('effectName').textContent=info.title;$('effectDesc').textContent=info.desc;$('element').textContent=info.element;
  $('stageLabel').textContent='#'+info.id+' / '+info.element;
  $('presetLink').href='https://sunnev.github.io/Eteru-ThreeJS-VFX/?fx='+info.id;
  setState('loading','Đang tải '+info.title,'Tải module Eteru cục bộ và khởi tạo shader.');
  try{
    clearEffect();const loaded=await info.import();if(token!==loadId)return;moduleRef=loaded;
    preset=moduleRef.preset;
    if(!preset||preset.id!==info.id||typeof moduleRef.createEffect!=='function')throw Error('Không đúng preset export');
    instance=moduleRef.createEffect({lod:tiers[quality].lod});
    if(!instance?.group||!instance.update||!instance.dispose)throw Error('Module không đúng giao diện createEffect');
    scene.add(instance.group);duration=Number(instance.duration??preset.duration);
    if(!Number.isFinite(duration)||duration<=0)throw Error('Thời lượng preset không hợp lệ');
    const sw=$('swatches');sw.replaceChildren();for(const col of preset.colors??[]){if(/^#[0-9a-f]{6}$/i.test(col)){const s=document.createElement('i');s.style.backgroundColor=col;sw.append(s);}}
    if(tiers[quality].film&&moduleRef.createFilm)film=moduleRef.createFilm(renderer);
    phaseSetup();cameraHome();seconds=reduceMotion?duration*.48:0;instance.update(seconds);lastUpdated=seconds;
    setState('ready');setPlaying(!reduceMotion);syncTimeline();dirty=true;
  }catch(error){if(token===loadId){try{clearEffect();}catch{}fail(error);}}
}
function renderFrame(now){
  requestAnimationFrame(renderFrame);
  const dt=Math.max(0,Math.min(.1,(now-last)/1000||0));last=now;
  if(!renderer||document.hidden||contextLost||errorState||!instance)return;
  const moved=controls.update();
  if(playing){
    seconds+=dt;
    if(seconds>=duration){
      if($('loop').checked)seconds%=duration;else{seconds=duration;setPlaying(false);}
    }
    dirty=true;
  }
  if(!dirty&&!moved)return;
  dirty=false;
  try{
    if(seconds!==lastUpdated){instance.update(seconds);lastUpdated=seconds;}
    renderer.info.reset();
    if(film&&tiers[quality].film){
      film.draw(scene,camera,seconds,{...preset,quality:quality==='high'?'full':'eco',bloom:Math.min(.78,preset.bloom??.72),lensBlur:0,fringe:0,air:.14});
    }else renderer.render(scene,camera);
    syncTimeline();
    $('calls').textContent=String(renderer.info.render.calls);
    $('triangles').textContent=renderer.info.render.triangles.toLocaleString('en-US');
    pendingFrames++;frameCount++;
    if(playing&&now-lastSample>=700){
      $('fps').textContent=(pendingFrames*1000/(now-lastSample)).toFixed(0);
      pendingFrames=0;lastSample=now;
    }
    viewport.dataset.frames=String(frameCount);
    viewport.dataset.effect=active;
    viewport.dataset.quality=quality;
  }catch(error){fail(error);}
}
for(const b of document.querySelectorAll('[data-effect]'))b.addEventListener('click',()=>choose(b.dataset.effect));
for(const b of document.querySelectorAll('[data-quality]'))b.addEventListener('click',()=>applyQuality(b.dataset.quality));
$('playPause').addEventListener('click',()=>setPlaying(!playing));
$('replay').addEventListener('click',()=>{seconds=0;lastUpdated=-1;dirty=true;setPlaying(true);});
$('resetCamera').addEventListener('click',()=>{if(instance)cameraHome();});
timeline.addEventListener('input',()=>{if(!instance)return;setPlaying(false);seconds=Number(timeline.value)/1000*duration;lastUpdated=-1;dirty=true;syncTimeline();});
document.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&!['INPUT','BUTTON','TEXTAREA','SELECT','A'].includes(document.activeElement?.tagName)){e.preventDefault();setPlaying(!playing);}});
document.addEventListener('visibilitychange',()=>{last=performance.now();dirty=true;pendingFrames=0;lastSample=last;});
window.addEventListener('pagehide',e=>{if(!e.persisted)try{clearEffect();controls?.dispose();renderer?.dispose();}catch{}});
try{buildScene();applyQuality(window.matchMedia('(pointer: coarse)').matches?'low':'medium');choose(active);requestAnimationFrame(renderFrame);}
catch(error){fail(error);}
