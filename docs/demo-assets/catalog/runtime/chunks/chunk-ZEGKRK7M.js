/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as $e}from"./chunk-VVG4VRWQ.js";import{b as Ye,c as Qe}from"./chunk-NLYQLGHP.js";import{a as sa}from"./chunk-YVU2IX5J.js";import{a as la,b as ca}from"./chunk-ZBQNLAUZ.js";import{a as fa,b as da}from"./chunk-BEZRHZ2I.js";import{a as na}from"./chunk-F7GTHP3D.js";import{a as pa}from"./chunk-2GDVODZW.js";import{c as ba}from"./chunk-FBKD4EDO.js";import{a as aa,b as ra}from"./chunk-2YMK3GJC.js";import{a as oa,b as ia}from"./chunk-CKBNM3XB.js";import{a as E,b as z,c as O,d as Fe,e as Re,f as Z,g as fe,n as wa}from"./chunk-DZSJHDOV.js";import{d as ma}from"./chunk-FVI5VHSV.js";import{a as ha}from"./chunk-T43EHL4N.js";import{a as Me,b as Le,c as Be,d as be}from"./chunk-MX7VL4MH.js";import{a as ea}from"./chunk-J43MLQ6V.js";import{c as ua}from"./chunk-XWNEEBJH.js";import{a as pe,b as Xe}from"./chunk-CFP5CYJC.js";import{a as ta}from"./chunk-WH566JCZ.js";import{a as Ie,b as ze,d as He,e as Oe,f as Ve,g as Ne,h as Ke,i as _e,j as Ue,k as Je}from"./chunk-ATRET4PC.js";import{R as ya,b as ka}from"./chunk-GFIE3HWI.js";import{a as ga}from"./chunk-UFSLZ3BX.js";import{c as Q,d as X}from"./chunk-OY7DGLOJ.js";import{a as Pe,b as we,c as je,d as De,e as We,g as qe,h as Ge,i as Ee}from"./chunk-ZRFPKG5E.js";import{e as k,f as b,i as Te}from"./chunk-K76UQU77.js";import{f as Y,g as de,h as Ze}from"./chunk-Q5ZUWJQK.js";ka(ya);function va(e,a){let{id:r,kind:s,seed:o=r}=e,t=u=>{let g=Math.sin(68.138*u+o*.671)*31337.375;return g-Math.floor(g)},i=e.style==="stylized"||e.style==="toon"||e.style==="cartoon";return s==="slash"||e.slashTrail?e.slowSlash?1.74:1.28+t(22)*.39:s==="projectile"||e.projectileTrail?2.32+t(47)*.44:s==="meteor"?1.39+t(23):s==="nova"||s==="implosion"?e.longNova?3.1:2.13:s==="quake"||s==="crack"?3.66:s==="shield"?1/.41:s==="crystals"||s==="vines"||s==="wall"?1/.18:s==="steps"?1/.36:s==="shards"?e.shardDrift?1/.19:1/.64:s==="splash"?i?1/.79:1/(e.highSplash?.56:.71):s==="ripple"?1/.61:s==="wave"?i?1/.47:2*Math.PI/1.74:s==="burst"?i?1/.67:e.gunshotBurst?1.7:e.chainBurst?1.48:2.86:s==="dust"?e.sandstorm?1/.224:i?1/.75:1/.57:s==="sparks"&&e.strikeSparks?1/1.29:s==="bolt"?i?6/7:(e.boltCycles??(a?8:4))/3.85:s==="portal"?i?3.8:1/.284:s==="orb"?e.fastOrb?1/.43:1/.41:s==="beam"&&e.pulsingBeam?2*Math.PI/3.1:e.runeGrow?3.7:s==="smoke"?1/.224:s==="wind"||s==="leaves"?a?5:e.gustSnap?.84:2:s==="trail"?a?4:e.dashTrail?.72:2*Math.PI/3:s==="stars"||s==="sparks"?a?4:.92:s==="heal"?2.3:s==="vortex"?a?6:3.6:e.epicPeriod?4.5:a?5:2.4}var Ca={cut:.16,impact:.22,blast:.36,wave:.34,quake:.4,splash:.25},M=(e,a,r,s,o=0,t=0)=>({at:e,type:a,power:r,span:s,x:o,y:t});function q(e,a,r,s=0,o=0){return{at:e,type:a,power:Math.min(1.5,r),span:Ca[a]*(.7+.3*r),x:s,y:o}}function N(e,a){let r=[];for(let s of a.sort((o,t)=>o.at-t.at)){let o=r.at(-1);o&&(s.at-o.at)*e.duration<.195?s.power>o.power&&(r[r.length-1]=s):r.push(s)}return r}function he(e,a,r=0){let s=[];for(let{start:o,span:t,shape:i,rotation:u=0}of e){let g=a[i];if(!g)continue;let[p,m,n,w=0,y=0]=g,d=u*Math.PI/180,L=o+t*p+r;s.push(q(L,m,n,w*Math.cos(d)-y*Math.sin(d),w*Math.sin(d)+y*Math.cos(d)))}return s}var Sa=e=>Math.min(1,Math.max(-1,e));function le(e){let a=[];return{add:(o,t,i,u=0,g=0)=>{if(!(o>0&&o<1)||i<.2)return;let p=Math.min(1.5,i);a.push({at:o,type:t,power:p,span:Ca[t]*(.7+.3*p),x:Sa(u),y:Sa(g)})},beats:o=>{let t=[];for(let i of a.sort((u,g)=>g.power-u.power)){let u=t.find(g=>Math.abs(g.at-i.at)*(e.duration||3)<o);u?Math.abs(u.at-i.at)<.004&&(u.x=(u.x+i.x)*.5,u.y=(u.y+i.y)*.5):t.push(i)}return t.sort((i,u)=>i.at-u.at)}}}var $=e=>e.style==="stylized"||e.style==="toon"||e.style==="cartoon";function rt(e){if(e.loop||e.quietBolt)return[];let{id:a,seed:r=a}=e,s=$(e),o=!!e.horizontalBolt,t=!!e.strongBolt,i=e.duration||1,u=s?7:3.85*(e.style==="natural"?.81:1),g=s?0:r*.013,p=[];for(let n=Math.ceil(g);n<g+i*u;n++){let w=(n-g)/(i*u);if(w<.038||w>.85)continue;let y=Math.sin(68.138*(n+8)+r*.671)*31337.375,d=s?.61+.39*(y-Math.floor(y)):.82+.18*Math.cos(5.7*w*i*(e.style==="natural"?.81:1));p.push(M(w,"impact",d*(t?.96:o?.43:.69),t?.31:.21,o?1:.05,o?.04:-1))}let m=[];for(let n of p.sort((w,y)=>y.power-w.power))if(m.every(w=>Math.abs(w.at-n.at)*i>.4)&&m.push(n),m.length===(e.boltContacts??(i>1?2:1)))break;return m.sort((n,w)=>n.at-w.at)}var tt=e=>!e.loop&&e.strikeAt!=null?[M(e.strikeAt,e.strikeType??"impact",.48,.26,.96,.16)]:[],st=e=>!e.loop&&e.strikeAt!=null?[M(e.strikeAt,"blast",.62,.31,.17,.89)]:[],ot=e=>!e.loop&&e.strikeAt!=null?[M(e.strikeAt,"cut",.43,.22,.41,.88)]:[],it=e=>!e.loop&&e.strikeAt!=null?[M(e.strikeAt,"blast",.64,.33,0,1)]:[];function nt(e){if(e.loop||e.quietSlash)return[];let a=!!e.heavySlash,r=M(.096,"cut",a?.66:.39,a?.24:.17,e.verticalSlash?0:.89,e.verticalSlash?-1:.43);return e.crossSlash?[r,M(.26,"cut",.43,.17,.82,-.56)]:e.flurrySlash?[r,M(.424,"cut",.48,.18,-.9,.26),M(.752,"cut",.59,.23,.62,-.69)]:[r]}function lt(e){return e.loop?[]:e.ringMeteor?[M(.326,"impact",.81,.38,.06,-1)]:e.tripleMeteor?[.174,.41,.792].map((a,r)=>M(a,"impact",e.heavyTripleMeteor?.63:.43,.24,[.32,0,-.32][r],-1)):[M(.41,"impact",e.heavyMeteor?1.09:.78,.41,.21,-.98)]}function ct(e){return e.loop?[]:e.reboundPath?[M(2/3-.47,"impact",.41,.2,.53,-.85),M(1+1/3-.47,"impact",.27,.15,-.38,-.88)]:e.earlyContact?[M(.42,e.contactType??"impact",e.heavyContact?.72:.46,.28,.92,-.39)]:[]}var ft=e=>!e.loop&&!e.quietNova?[M(.8,"blast",e.heavyNova?1.21:.63,.37,.11,.89)]:[],dt=e=>!e.loop&&e.implosionImpact?[M(.787,"impact",.75,.31,.03,-.83)]:[],pt=e=>e.loop?[]:[M(.803,"quake",e.heavyQuake?1.03:.78,.52,.09,-.98)],ht=e=>!e.loop&&!e.quietCrack?[M(.803,"quake",e.heavyCrack?.71:.38,.31,.38,-.72)]:[];function ut(e){let a=$(e);if(e.calmWave)return[];let r=!!e.epicWave,s=r?1.06:e.wavePower??.44;return a?[M(.44,"wave",s,.43,.98,.18)]:[M(.49,"wave",s*.68,.55,-.33,.75),M(.68,r?"impact":"splash",s,.49,.42,-.86)]}function mt(e){let a=$(e);if(e.slashSplash)return[M(.12,"cut",e.heavySlashSplash?.53:.3,.18,.93,.29)];if(!e.splashImpact)return[];let r=!!e.heavySplash,s=M(.09,e.blastSplash?"blast":"splash",r?.7:e.lightSplash?.2:.43,.32,.1,.96);return r?[s,M(a?.78:.836,"splash",.28,.19,.33,-.74)]:[s]}var gt=e=>e.rippleWave?[M(.085,"wave",e.heavyRipple?.57:.33,.31,.23,.68)]:[],bt=e=>!e.loop&&e.fountainBlast?[M(.057,"blast",e.heavyFountain?.84:.43,.36,.19,.87)]:[],wt=e=>e.waterfallSplash?[M(.058,"splash",.54,.44,.2,.9)]:[];function kt(e){if(e.loop||e.quietBurst)return[];let a=$(e),r=a?.082:.038;return e.chainBurst?[0,1,2].map(s=>M(r+s*(a?.15:Be),"blast",[.81,.94,1.08][s],.23,s-1,.61)):e.heavyBurst?[M(r,e.quakeBurst?"quake":"blast",e.megaBurst?1.31:1.04,.38,.16,.84)]:[M(r,"impact",.46,.17,.31,.52)]}var yt=e=>!e.loop&&e.steelSparks?[M($(e)?.05:.07,"impact",.24,.11,.73,.11)]:[],vt=e=>!e.loop&&e.landingDust?[M(.068,"impact",.19,.15,e.sideDust?.92:0,-.74)]:[],xa={bolt:rt,laser:tt,orb:st,portal:ot,beam:it,slash:nt,meteor:lt,projectile:ct,nova:ft,implosion:dt,quake:pt,crack:ht,wave:ut,splash:mt,ripple:gt,fountain:bt,waterfall:wt,burst:kt,sparks:yt,dust:vt};var St=`dust splash ripple steps shards leaves sparks motes quake trail wind wave waterfall mist burst rain snow
  smoke vortex bolt beam rainbow aurora meteor projectile eclipse stars crack fireflies web fountain flame flag
  crystals slash aura runes orb vines implosion nova shield laser wall heal portal`,Ma=[[St,{period:va}]],v=(e,a)=>Ma.push([e,a]);for(let[e,a]of Object.entries(xa))v(e,{contacts:a});v("portal",{controls:{title:"Portal",fields:fe}});v("portal",{search:{families:["gates"]}});v("shield",{search:{families:["bastion"]}});v("bolt",{search:{families:["electric"]}});v("flame",{search:{families:["fire"]}});v("meteor",{score:{marks:e=>e.loop?null:[[0],[.17],[.37],[.83]]}});v("nova",{score:{marks:()=>[[0],[.24],[.58],[.87]]}});v("quake",{score:{marks:()=>[[0],[.3],[.58],[.89]]}});v("steps",{score:{ending:"The remaining prints fade from the surface."}});v("projectile",{score:{ending:"The last trail thins and disappears."}});v("meteor burst slash nova quake",{score:{trim:!0}});v("burst",{score:{debris:!0}});v("burst",{phases:[[0,"Ignition"],[.09,"Explosion"],[.31,"Shards"],[.65,"Smoke"]]});v("projectile",{phases:[[0,"Start"],[.18,"Flight"],[.66,"Impact"],[.83,"Trail"]]});v("meteor",{phases:[[0,"Ignition"],[.17,"Descent"],[.61,"Impact"],[.86,"Echo"]]});v("dust smoke",{controls:{measure:"plume"}});v("splash ripple wave waterfall fountain",{controls:{measure:"water"}});v("steps meteor projectile portal",{controls:{rigid:!0}});v("leaves motes wind mist rain snow stars fireflies orb",{controls:{measure:"field"}});v("sparks burst flame",{controls:{measure:"fire"}});v("trail slash",{controls:{measure:"sweep"}});v("vortex",{controls:{measure:"vortex"}});v("bolt beam laser wall",{controls:{measure:"discharge"}});v("crystals aura runes vines heal",{controls:{measure:"aura"}});v("shield",{controls:{rigid:!0,steady:!0}});v("steps",{normalize:e=>{e.mods=[]}});v("flame",{normalize:e=>{e.keepMods||(e.mods=e.mods.filter(a=>a!=="smoke"&&a!=="sparks"))}});v("shield",{normalize:e=>{e.loop&&(e.shieldMode="still")}});v("portal",{defaults:{realm:2,depth:1,aperture:1}});v("dust shards",{search:{taxonomy:{type:"debris",role:"ambient",archetype:"debris-fracture"}}});v("splash ripple",{search:{taxonomy:{type:"splash",role:"feedback",archetype:"water-fluid"}}});v("steps",{search:{taxonomy:{type:"footstep",role:"movement",archetype:"aura-trail"}}});v("leaves rainbow aurora eclipse stars fireflies flag",{search:{taxonomy:{type:"environment",role:"environment",archetype:"weather-sky"}}});v("sparks flame",{search:{taxonomy:{type:"fire",role:"ambient",archetype:"fire-plume"}}});v("motes",{search:{taxonomy:{type:"aura",role:"ambient",archetype:"aura-trail"}}});v("quake",{search:{taxonomy:{type:"shockwave",role:"attack",archetype:"shockwave-ground"}}});v("trail",{search:{taxonomy:{type:"trail",role:"movement",archetype:"aura-trail"}}});v("wind",{search:{taxonomy:{type:"wind",role:"environment",archetype:"weather-sky"}}});v("wave waterfall fountain",{search:{taxonomy:{type:"water-flow",role:"environment",archetype:"water-fluid"}}});v("mist smoke",{search:{taxonomy:{type:"smoke",role:"ambient",archetype:"fire-plume"}}});v("burst implosion nova",{search:{taxonomy:{type:"explosion",role:"attack",archetype:"burst-explosion"}}});v("rain snow",{search:{taxonomy:{type:"weather",role:"environment",archetype:"weather-sky"}}});v("vortex",{search:{taxonomy:{type:"wind",role:"environment",archetype:"vortex-gravity"}}});v("bolt",{search:{taxonomy:{type:"lightning",role:"attack",archetype:"lightning-arc"}}});v("beam laser",{search:{taxonomy:{type:"beam",role:"attack",archetype:"beam-ray"}}});v("meteor projectile",{search:{taxonomy:{type:"projectile",role:"attack",archetype:"projectile-volley"}}});v("crack",{search:{taxonomy:{type:"ground-mark",role:"feedback",archetype:"shockwave-ground"}}});v("web runes",{search:{taxonomy:{type:"seal",role:"support",archetype:"rune-seal"}}});v("crystals",{search:{taxonomy:{type:"crystal",role:"environment",archetype:"debris-fracture"}}});v("slash",{search:{taxonomy:{type:"slash",role:"attack",archetype:"slash-blade"}}});v("aura",{search:{taxonomy:{type:"aura",role:"support",archetype:"aura-trail"}}});v("orb",{search:{taxonomy:{type:"aura",role:"support",archetype:"vortex-gravity"}}});v("vines",{search:{taxonomy:{type:"growth",role:"environment",archetype:"aura-trail"}}});v("shield wall",{search:{taxonomy:{type:"barrier",role:"defense",archetype:"shield-barrier"}}});v("heal",{search:{taxonomy:{type:"heal",role:"support",archetype:"aura-trail"}}});v("portal",{search:{taxonomy:{type:"portal",role:"movement",archetype:"vortex-gravity"}}});var K=(e,a=[],r=["start","stop","fade"])=>({interface:{inputs:{size:{type:"number",min:.4,max:2.4,default:1,bind:["render.params.size"]}},anchors:e,events:a,actions:r}});v("sparks smoke flame motes aura runes orb vines",K({origin:[0,0,0],ground:[0,0,0]}));v("burst implosion nova",K({origin:[0,1,0],impact:[0,.4,0],ground:[0,0,0]},["blast","impact"]));v("projectile",K({origin:[0,0,0],muzzle:[0,1.2,-2],target:[0,1.2,2],impact:[0,1.2,2]},["contact","impact"],["launch","start","stop"]));v("shield",K({origin:[0,0,0],impact:[0,1.5,0]},["contact","impact","break"],["impact","break","raise","still","powered"]));v("slash",K({origin:[0,1.2,0],impact:[0,1.2,1.5]},["cut","impact"]));v("beam bolt crack",K({origin:[0,0,0],muzzle:[0,1.5,0],target:[0,1.5,4],impact:[0,1.5,4]},["contact","impact"]));v("vortex portal",K({origin:[0,1.2,0],ground:[0,0,0]},["blast"]));var Aa=e=>e&&typeof e=="object"&&!Array.isArray(e)&&Object.getPrototypeOf(e)===Object.prototype;function Ct(e,a){let r={...e};for(let[s,o]of Object.entries(a))r[s]=Aa(o)&&Aa(e[s])?{...e[s],...o}:o;return r}var ke=new Map;for(let[e,a]of Ma)for(let r of e.trim().split(/\s+/))ke.set(r,Ct(ke.get(r)??{kind:r},a));function xt(e,{categoryKey:a,base:r}){return e.lootBeam?{type:"loot",role:"feedback",archetype:"beam-ray"}:e.blackHoleOrb?{type:"rift",role:"attack",archetype:"vortex-gravity"}:e.sandstorm?{type:"weather",role:"environment",archetype:"weather-sky"}:e.energyWall||e.aureoleWard||e.hexShield||e.domeShield?{type:"barrier",role:"defense",archetype:"shield-barrier"}:e.dashTrail?{type:"trail",role:"movement",archetype:"aura-trail"}:a==="barriers-shields"?{type:r.type==="aura"?"buff":"barrier",role:"defense",archetype:r.type==="aura"?"aura-trail":"shield-barrier"}:a==="teleportation"?{type:r.type==="portal"?"portal":"trail",role:"movement",archetype:r.type==="portal"?"vortex-gravity":"aura-trail"}:a==="status-effects-auras"?{type:r.type==="heal"?"heal":r.type==="barrier"?"barrier":"aura",role:"support",archetype:r.type==="barrier"?"shield-barrier":"aura-trail"}:a==="footsteps-movement"?{role:"movement"}:a==="hits-impacts"?{type:r.type==="barrier"?"barrier":"impact",role:r.type==="barrier"?"defense":"attack"}:a==="melee-combat"||a==="ranged-weapons"?{role:"attack"}:a==="wind-pollen"&&r.type==="aura"?{type:"environment",role:"environment",archetype:"weather-sky"}:(a==="wind-pollen"||a==="environment"||a==="water-fluids")&&r.type==="seal"?{type:"environment",role:"environment",archetype:"weather-sky"}:null}var Ta=e=>({action:e.arrowProjectile?"archery":"cast",delivery:"projectile",origin:[-3.46,e.reboundPath?.41:1.31,0]}),At={slash:e=>({action:"melee",clip:e.jabSlash?"sword_thrust":e.verticalSlash||e.heavySlash?"sword_overhead_cleave":void 0,weapon:e.clawSlash?"dagger":e.heavySlash?"greatsword":void 0}),projectile:Ta,trail:e=>e.projectileTrail?Ta(e):void 0,laser:{action:"cast",delivery:"beam",origin:[-2.9,1.7,0]}},Tt=[...ke.values()].map(e=>k({...e,preview:At[e.kind]})),La=b({key:"classic",label:"Classic",search:{classify:xt},kinds:Tt});var Ba=e=>e.loop?[]:N(e,ze(e).map(({at:a,power:r,ground:s,x:o,y:t})=>q(a,s?"quake":r>1.18?"blast":r<.81?"cut":"impact",r*.84,o,t)));function Mt(e){switch(Math.floor((e.variant??e.id-1741)/10)){case 1:return[q(.56,"splash",.42,1)];case 2:return[q(.44,"wave",.49),q(.815,"splash",1.12,0,-1)];case 4:return[q(.34,"impact",.59,0,1),q(.815,"impact",.55,0,-1)];case 6:return[q(.094,"quake",.81,-.77),q(.284,"quake",1.04),q(.442,"quake",.77,.77)];case 8:return[0,1,2,3].map(r=>q(.11+r*.34/3,"quake",.61+.13*r,0,1));case 11:return[q(.35,"cut",.46,.86,.27)];case 12:return[q(.29,"wave",.71)];case 16:return[q(.22,"impact",.61,0,1)];default:return[]}}var Fa=e=>e.loop?[]:N(e,Mt(e));function Ra(e){if(e.loop)return[];let{add:a,beats:r}=le(e),s=e.variant??e.id-1501,o=Math.floor(s/12),t=s%12===6,{peak:i,height:u,bend:g,shards:p}=Oe(e),m=d=>{let L=d;for(let F=0;F<4&&g;F++){let P=L*2*Math.PI;L-=(L+g*Math.sin(P)-d)/(1+g*2*Math.PI*Math.cos(P))}return L},n=(d,L,F=0)=>a(m(d),t?"splash":"impact",L,F,-.9),w=["blast","quake","quake","impact","blast","wave","quake","blast","quake","wave","quake","impact","blast","impact","wave","impact","blast","quake","blast","blast"][o],y=[1.29,1.08,1.49,1.18,1.33,.87,1.17,1.19,1.09,.93,1.17,1.12,1.1,1.11,1.12,1.27,1.14,1.43,1.5,1.47][o];if(a(m(i),t&&u<.5?"splash":w,y,o===12?.93:0,(u-2.1)*.52),o===2)for(let d=0;d<11;d++)n(.289+.39*p[d][0],.25+.24*p[d][3],2*p[d][1]-1);else if(o===3)for(let d of[0,6,12])n(.394+d*.014,.42,Math.cos(d*2*Math.PI/15));else if(o===8)for(let d=0;d<23;d+=3)n(.21*p[d][0],.31,Math.cos(d*2*Math.PI/23));else if(o===10)for(let d=0;d<9;d+=3)n(.199+d*.04,.44,(d-4)*.25);else if(o===12)for(let d of[.1666666667,.5,.8333333333])n(.74*(.5-Math.sin(Math.asin(1-2*d)/3)),.45,2*d-1);else if(o===14)for(let d=0;d<21;d+=4)n(.14*p[d][1],.32);else if(o===15)a(m(.71),"blast",1.33,0,.34);else if(o===17)for(let d of[2,5,8])a(m(.041*d),"quake",.46,0,.64);else if(o===19)for(let d of[0,4,8])n(.37+.028*d,.5,Math.cos(d*Math.PI/8));return r(.365)}function Pa(e){if(e.loop)return[];let{add:a,beats:r}=le(e),s=Math.floor((e.variant??e.id-2501)/10);if(s===1&&a(.255,"cut",.65,.74,.68),s===3)for(let o of[1,2])a(Math.PI*(.5+2*o)/27,"wave",o===1?.46:.39);return s===5&&a(.83,"wave",.52,-.41,-.32),s===7&&(a(.255,"wave",.66,.22,.61),a(.83,"wave",.37,-.21,-.43)),r(.185)}function ja(e){let a=[],r=Q(e),s=r.length,o=de(e),t=Y(e);for(let i of r){if(i.passes)continue;let u=t&&X(e,i.hit,...i.uv)<=0,g=u?"blast":e.element==="Woda"?"splash":e.element==="Ziemia"?"quake":"impact",p=i.end[0]-i.p2[0],m=i.end[1]-i.p2[1],n=Math.hypot(p,m)||1,w=(u?1.26:e.arrow==="bolt"||g==="quake"?.88:.59)/Math.sqrt(1+s*.18);a.push({at:i.hit/e.duration,type:g,power:w,span:u?.31:Math.min(.2,.099+1.1*(e.interval||0)),x:o?p/n:.75,y:o?m/n:e.pattern==="rain"?-.97:0,index:i.i,point:o?i.end:void 0,breach:u})}return a}var Da={fan:"Trails fan out from a common launch line.",line:"The flight follows a straight firing lane.",helix:"Glowing wakes coil around the flight axis.",rain:"The projectiles drop from high above the target.",swarm:"Trails curl inwards from the surrounding ring.",orbit:"The incoming paths twist out of the launch ring.",barrage:"The shots leave scattered firing positions.",pincer:"Opposing flanks release their shots.",cascade:"The barrage sweeps down from a high line.",serpent:"The flight bends from side to side.",bow:"The projectiles arc upwards before descending.",sweep:"Trails spread across the firing lane."},Lt={focus:"Every trajectory converges on one point.",cluster:"The shots converge on a small patch of the target.",scatter:"The shots spread out across the target.",cross:"The volley splits towards four separate sectors.",sweep:"The aim shifts along a diagonal.",whorl:"The impact points trace out a widening spiral."};function Wa(e,a){let r=Q(e),s=r[0],o=r.at(-1),t=e.duration,i=Y(e),u=Ze(e),g=r.length===1,p=g?"A single luminous wake traces the trajectory.":Da[e.pattern]||Da.line,m=[],n=(y,d,L)=>m.push([y/t,a(d),a(L)]);if(n(0,u?"Summon":"Charge",u?"Light gates take shape around the suspended blades.":i?"The shield lights up across from the charging shot.":"Light gathers at the launch point."),n(s.launch,g?"Launch":"Volley ×"+r.length+r.length,u?"The blades break free of their gates.":p),n((s.launch+s.hit)*.5,"Flight",!g&&Lt[e.aim]||(i?"The bright tip closes in on the shield.":"The trail stretches out behind the leading shot.")),n(s.hit,i?"Shield hit":"Impact",i?"A local flare spreads across the struck surface.":"A flash marks the end of the first trajectory."),i){let y=r.find(L=>!L.passes&&X(e,L.hit,...L.uv)<=0);y&&n(y.hit,"Breach","The shield loses its last local resistance at the impact point.");let d=r.find(L=>L.passes);d&&n(d.hit,"Pass-through","The next shot passes through a gap without recoil.")}let w=i&&e.healing>0;return n(o.hit+(t-o.hit)*.41,w?"Recovery":"Afterglow",w?"Local damage recedes as the field recovers.":"The last wakes and flashes fade."),m}var Bt={count:["Projectiles",1,24,1,""],interval:["Interval",0,.25,.005," s"],aimX:["Target X",-1.07,1.07,.01,"%"],aimY:["Target Y",-1.07,1.07,.01,"%"],lob:["Flight arc",0,1.42,.02,"%"],spread:["Spread",0,1,.01,"%"],damagePerHit:["Damage per hit",.05,1.25,.01,"%"],woundRadius:["Damage radius",.2,1.8,.01," m"],healing:["Recovery / s",0,1,.01,"%"],flightSpeed:["Projectile speed",.5,2.4,.05,"×"]},qa={arrow:De,payload:We,aim:qe,cadenceMode:Ge,target:je};function Ft(e,a){let r=Q(e),s=r[0],o=0,t=0;for(let i of r){if(a+1e-6<i.hit)break;s=i,i.passes?t++:o++}return{count:o,passed:t,health:Math.round(100*X(e,a+1e-6,...s.uv))}}function Rt(e,a){Object.hasOwn(we,a.pattern)&&(e.pattern=a.pattern),e.count=Math.round(e.count);for(let[r,s]of Object.entries(qa))s.includes(a[r])&&(e[r]=a[r])}var ye={panel:!0,rigid:!0,count:!0,keys:Object.keys(Pe),options:qa,ranges:Bt,patterns:we,active:Y,guided:de,status:Ft,parse:Rt};var h=(e,a,r)=>({type:e,role:a,archetype:r}),Pt=[h("smoke","ambient","fire-plume"),h("smoke","ambient","fire-plume"),h("smoke","ambient","fire-plume"),h("smoke","ambient","fire-plume"),h("smoke","ambient","fire-plume"),h("smoke","ambient","fire-plume"),h("smoke","ambient","fire-plume"),h("smoke","ambient","fire-plume"),h("fire","environment","fire-plume"),h("fire","environment","fire-plume"),h("weather","environment","weather-sky"),h("smoke","ambient","fire-plume"),h("weather","environment","weather-sky"),h("weather","environment","weather-sky"),h("weather","environment","weather-sky"),h("wind","environment","vortex-gravity"),h("weather","environment","weather-sky"),h("debris","environment","debris-fracture"),h("explosion","attack","burst-explosion"),h("debris","environment","debris-fracture"),h("debris","environment","debris-fracture"),h("explosion","attack","burst-explosion"),h("footstep","movement","aura-trail"),h("water-flow","environment","water-fluid"),h("debris","environment","debris-fracture")],jt=[h("impact","attack","shockwave-ground"),h("summon","support","aura-trail"),h("volley","attack","projectile-volley"),h("volley","attack","projectile-volley"),h("rift","attack","vortex-gravity"),h("environment","environment","weather-sky"),h("portal","movement","vortex-gravity"),h("wind","attack","vortex-gravity"),h("aura","support","aura-trail"),h("barrier","defense","shield-barrier"),h("water-flow","attack","water-fluid"),h("seal","support","rune-seal"),h("volley","attack","projectile-volley"),h("beam","attack","beam-ray"),h("explosion","attack","burst-explosion"),h("beam","attack","beam-ray"),h("seal","support","rune-seal"),h("explosion","attack","burst-explosion"),h("aura","support","vortex-gravity"),h("explosion","attack","burst-explosion")],Dt=[h("water-flow","environment","water-fluid"),h("water-flow","attack","water-fluid"),h("water-flow","defense","water-fluid"),h("water-flow","environment","water-fluid"),h("ice","attack","debris-fracture"),h("water-flow","environment","water-fluid"),h("ground-mark","attack","shockwave-ground"),h("debris","attack","vortex-gravity"),h("shockwave","attack","shockwave-ground"),h("slash","attack","vortex-gravity"),h("wind","defense","weather-sky"),h("slash","attack","slash-blade"),h("shockwave","attack","shockwave-ground"),h("fire","attack","fire-plume"),h("fire","attack","fire-plume"),h("fire","ambient","fire-plume"),h("lightning","attack","lightning-arc"),h("growth","environment","aura-trail"),h("growth","environment","aura-trail"),h("aura","support","aura-trail"),h("wind","attack","vortex-gravity"),h("aura","support","vortex-gravity"),h("seal","support","rune-seal"),h("ice","environment","vortex-gravity")],Wt={6:h("barrier","defense","shield-barrier"),14:h("volley","attack","projectile-volley"),19:h("volley","attack","projectile-volley"),24:h("projectile","attack","projectile-volley"),27:h("trail","movement","aura-trail"),31:h("explosion","attack","burst-explosion")},j=(e,a="sword_horizontal_slash")=>({action:"melee",weapon:e,clip:a}),qt={0:j("greatsword","sword_overhead_cleave"),1:j("axe"),2:j("sword","sword_rising_cut"),3:j("hammer","sword_overhead_cleave"),4:j("spear","sword_thrust"),5:j("sword"),6:{action:"guard"},7:j("scythe"),8:j("spear","sword_thrust"),9:j("dagger"),10:j("greatsword","sword_overhead_cleave"),11:j("spear"),12:{action:"movement"},13:j("greatsword","sword_rising_cut"),14:{action:"archery"},15:{action:"cast"},16:j("katana"),17:j("katana","sword_rising_cut"),18:j("katana"),19:{action:"summon"},20:j("sword","sword_rising_cut"),21:j("dagger"),22:j("katana"),23:j("sword","sword_thrust"),24:{action:"cast"},25:{action:"cast"},26:j("katana"),27:{action:"movement"},28:j("sword","sword_overhead_cleave"),29:j("scythe"),30:j("scythe"),31:j("greatsword","sword_overhead_cleave")},Gt=[h("buff","support","aura-trail"),h("buff","support","aura-trail"),h("buff","movement","aura-trail"),h("seal","support","rune-seal"),h("heal","support","aura-trail"),h("buff","support","slash-blade"),h("barrier","defense","shield-barrier"),h("aura","support","vortex-gravity"),h("buff","support","aura-trail"),h("buff","support","aura-trail"),h("barrier","defense","shield-barrier"),h("trail","movement","aura-trail"),h("buff","support","aura-trail"),h("seal","support","rune-seal"),h("heal","support","aura-trail")],Et=b({key:"volley",label:"Magic Volleys",search:{group:e=>Ga(e)?"arsenal":"v"+e.variant},catalog:Je,kinds:[k({kind:"volley",preview:e=>({action:e.arrow&&e.arrow!=="native"||e.variant===0||e.pattern==="bow"?"archery":"cast",delivery:"volley"}),controls:ye,marks:e=>{let a=1-(e.count-1)*e.interval/e.duration;return[[0,"Charge"],[a*.184,"Launch"],[a*.42,"Flight"],[a*.699,"Impact"]]},score:{author:Wa},search:{arsenal:Ga,taxonomy:h("volley","attack","projectile-volley")},contacts:ja,duration:(e,a)=>+((a.duration-(a.count-1)*a.interval)/(e.flightSpeed??1)+(e.count-1)*e.interval).toFixed(3),interface:{inputs:{count:{type:"integer",min:1,max:24,default:5,bind:["render.params.count"]},payload:{type:"enum",enum:ye.options.payload,label:"Projectile shape",bind:["render.params.payload"]},interval:{type:"number",min:0,max:.25,default:.085,bind:["render.params.interval"]},damagePerHit:{type:"number",min:.05,max:2,default:.39,bind:["render.params.damagePerHit"]}},anchors:{origin:[0,0,0],muzzle:[-3.4,2.1,1.1],target:[2.2,2.6,-.1],impact:[2.2,2.6,-.1]},events:["contact","impact"],actions:["launch","start","stop"]}})]}),It=b({key:"plumes",label:"Smoke & Eruptions",search:{group:_("plumes",8)},catalog:Ke,kinds:[k({kind:"plumes",controls:{measure:"plume"},phases:[[0,"Emission"],[.23,"Rise"],[.57,"Drift"],[.84,"Dispersion"]],search:{taxonomy:h("smoke","ambient","fire-plume"),classify:e=>Pt[Math.floor(e.variant/8)]},score:{ending:"The outer wisps disperse into the air."}})]}),zt=b({key:"cataclysm",label:"Cataclysms",search:{group:_("cataclysm",12)},catalog:He,kinds:[k({kind:"cataclysm",controls:{measure:"vortex"},phases:[[0,"Omen"],[.22,"Focus"],[.44,"Cataclysm"],[.76,"Echo"]],search:{taxonomy:h("explosion","attack","burst-explosion"),classify:e=>jt[Math.floor(e.variant/12)]},score:{trim:!0},contacts:Ra})]}),Ht=b({key:"elemental",label:"Elemental Control",search:{group:_("elemental",10)},catalog:Ve,kinds:[k({kind:"elemental",controls:{measure:"vortex"},phases:[[0,"Weave"],[.24,"Flow"],[.53,"Climax"],[.79,"Dispersion"]],search:{taxonomy:h("water-flow","environment","water-fluid"),classify:e=>Dt[Math.floor(e.variant/10)]},contacts:Fa})]}),Ot=b({key:"blade",label:"Heavy Clashes",search:{group:_("blade",10)},catalog:Ie,categories:[{key:"heavy-clashes",label:"Heavy Clashes"},{key:"sword-arts",label:"Sword Arts"}],kinds:[k({kind:"blade",preview:e=>qt[Math.floor(e.variant/10)],controls:{measure:"sweep"},phases:[[0,"Wind-up"],[.19,"Slash"],[.51,"Impact"],[.82,"Fade-out"]],search:{taxonomy:h("slash","attack","slash-blade"),classify:e=>Wt[Math.floor(e.variant/10)]},score:{trim:!0},contacts:Ba,interface:{anchors:{origin:[0,0,0],impact:[0,1.4,0]},events:["cut","impact"],actions:["start","stop"]}})]}),Vt=b({key:"tracks",label:"Footprints & Tracks",search:{group:_("tracks",10)},catalog:Ue,kinds:[k({kind:"tracks",controls:{rigid:!0},loopMarks:!1,phases:[[0,"First step"],[.21,"Tracks"],[.56,"Residue"],[.83,"Fade-out"]],search:{taxonomy:h("footstep","movement","aura-trail")},score:{ending:"The remaining prints fade from the surface."}})]}),Nt=b({key:"rift",label:"Spatial Rifts",search:{group:_("rift",10)},catalog:_e,kinds:[k({kind:"rift",controls:{rigid:!0,title:"Portal",fields:fe},phases:[[0,"Fracture"],[.16,"Tear"],[.31,"Opening"],[.75,"Closing"]],score:{ending:"The opening narrows until the edges meet."},search:{families:["gates"],taxonomy:h("rift","movement","vortex-gravity")},contacts:Pa,defaults:{realm:1,depth:1,aperture:1}})]}),Kt=b({key:"empower",label:"Buffs & Auras",search:{group:_("empower",8)},catalog:Ne,kinds:[k({kind:"empower",controls:{measure:"aura"},phases:[[0,"Pulse"],[.2,"Empower"],[.52,"Aura"],[.82,"Fade"]],search:{tags:"buff power up boost empower",taxonomy:h("buff","support","aura-trail"),classify:e=>Gt[Math.floor(e.variant/8)]}})]});function _(e,a){return r=>e+Math.floor(r.variant/a)}var _t=new Set([12,20,29]);function Ga(e){return _t.has(e.variant)}var Ea=[Et,It,zt,Ht,Ot,Vt,Nt,Kt];var Ia=[La,...Ea];var Ut={impact:[1,.245],cut:[.49,.18],wave:[.44,.59],quake:[1.03,.53],blast:[1.12,.39],splash:[.58,.33]};function za(e){if(e.loop)return[];if(Array.isArray(e.contacts))return e.contacts;let a=Ye[e.variant];if(!a)return[];let[r,s]=a,[o,t]=Ut[s];return[{at:r,type:s,power:o,span:t,x:s==="cut"?.86:0,y:s==="quake"?-1:.32}]}function Ha(){let e={au:"Light 673706 f0a339 fff6ca",dusk:"Shadow 140825 9e48dc f59fbb",sky:"Air 173a70 56cbf4 ffeece",ruby:"Blood 3b0413 d92448 ffc572",jade:"Nature 052e31 0ec8a7 d8fd93",rose:"Arcane 501048 f05092 fff7ad",ice:"Ice 10254b 60b5e7 effaff",iron:"Metal 1a2539 7d9bb5 ffe3a1",red:"Fire 500915 f95117 ffc354",sea:"Water 022954 07a2bd f7fdff",star:"Cosmos 1b0e45 6854ef 77fff8",sun:"Light 562617 ffbd56 fffbdf",sand:"Earth 32101a c17741 ffe6b3",spell:"Arcane 291464 a478ff ffb78d",storm:"Lightning 133771 49a8ff ecfff1",ash:"Shadow 110d23 605773 ccabc8",venom:"Poison 132e32 94c828 fcff99",umber:"Fire 361020 d94826 ffd199"},a=`au 4.7|Crown of the Oath|A crown rises from an unspooled chain and folds its points over a seal.
iron 3.9|Crossed Fetters|Fetters hook into opposite corners and pull a seal taut.
ruby 4.4|Truce Knot|A blood ribbon ties two reliquaries into a figure eight and snaps at its crossing.
storm 3.6|Lightning Catcher|A rising anchor draws a storm down its dangling chain.
dusk 5.3|Price of Freedom|Three suspended locks burst in sequence and release a captive shadow.
sea 4.6|Tide Hunter|A twin barb pierces the swell and tugs on its return line.
jade 5.4|Verdant Yoke|Ground shackles sprout leaves as a flower climbs out of their loop.
ash 6.2*|Exile Crossing|A spectral bridge carries a spark between two shifting pillars.
rose 4.9|Thread of Fate|A radiant needle stitches two strands and pulls out a knot.
venom 4.3|Venom Link|Venom races along a coiled chain and springs a poisoned trap.
sun 5.6|Dawn Chalice|A goblet catches drops of sunlight and overflows onto the ground.
star 5.9|Atlas of Night|An open book releases a rotating chart of the stars.
rose 5.1|Reliquary Heart|Armor plates open around a heart as it beats twice.
sky 5.8*|Wind Lantern|A swinging lantern sweeps the ground with a cone of light.
ice 4.8|Mirror of Silence|An inverted blade breaks through a mirror from within.
spell 6.1|Oracle Breath|A censer exhales smoke that gathers into a watchful eye.
red 3.7|Victor’s Torch|A tilted torch lights a ring of fire in one sweep.
iron 5.2|Bell of Reprisal|A clapper strikes a mechanical bell and sends cones of resonance outward.
ruby 4.3|Usurper’s Stamp|A heavy signet stamps a scarlet mark into an altar.
jade 5.7|Rebirth Seed|A branch splits a stone seed and lifts its two halves apart.
au 6.1*|Imperial Clock|Three hands advance while the clock’s outer mechanisms turn back time.
sand 5.4|Inverted Hourglass|An hourglass overturns and its sand starts to rise.
spell 4.2|Stolen Seconds|A clock hand pulls the numerals from its face and threads them into a spiral.
ice 5.2|Frozen Hour|An icy dial arrests falling fragments and releases them all at once.
star 6.6*|Fragile Equilibrium|Pendulums of unequal length weave overlapping temporal arcs.
dusk 4.1|Echo of a Cut|Delayed echoes retrace a cut back to the blade.
storm 3.5|Recoil Spark|A bolt joins two clocks as they exchange hands.
iron 5.9*|Eternal Ratchet|A latch knocks interlocking gears forward one tooth at a time.
rose 4.6|Memory Replay|A swinging loop sheds bright impressions of its past positions.
sky 4.8|Meridian|A ray scans a tilted sundial and locks onto its zenith.
au 5.6|Vault Lock|A giant key turns nested tumblers and unlocks a vault door.
sun 4.2|Tribute|Coins arc between two scales and tip the balance.
spell 5.2|King’s Prism|A prism splits one concentrated beam into a razor fan.
ruby 4.1|Treasure from Ash|A chest throws off its lid and launches a spinning ruby.
sea 6.8*|Pearl of the Deep|An open shell balances a pearl on a rising jet.
storm 3.7|Conductor’s Arch|Current skips between the ribs of an arch and strikes the ground.
ash 5.8|Stone Curtain|Stone slabs part to expose a beam from the abyss.
red 4.6|Mint Surge|Hot dies collide and press a spray of molten coins.
jade 4.9|Horn of Plenty|An ivy horn spills a spiraling stream of seeds and leaves.
ice 5.1|Frost Casket|Crystal walls unfold into a flight of ice stairs.
iron 3.5|Phantom Forge|A hammer tempers a blade that rises above the anvil.
red 3.1|Comet Edge|A spinning axe falls along a steep arc and unleashes a wave of heat.
sky 3.8|Bow of Seven Winds|A bent longbow releases an arrow wrapped in a slipstream.
ruby 3.4|Oath Lance|A scarlet lance pierces a ring of thorns and becomes trapped.
star 4.3|Eclipse Buckler|A shield turns aside a diagonal ray and scatters it into a crescent.
sun 4.6|Trial of Steel|A horizontal sword turns upright and cleaves a runic circle.
dusk 3.9|Scythe of Oblivion|A sickle of dark mist carves through billowing veils.
sea 4.1|Abyssal Trident|A trident surfaces and raises three wave crests.
storm 3.2|Gale Whip|A chain cracks like a whip and sheds lateral discharges.
rose 4.4|Parting Daggers|Twin daggers circle an arc and cross at the hilt.
sand 5.6|Bastion Maze|Sliding walls reveal a spiral path into a fortress.
spell 4.9|Triangular Snare|Three corners draw a snare tight around a floating crystal.
sea 5.3|Gate Beneath the Wave|Twin waves rise as pillars and meet above a passage.
ice 5.2|Gallery of Mirrors|Rotating mirrors pass a single bright reflection between them.
storm 4.7|Induction Cage|Moving bars capture and compress an arc of electricity.
jade 6.2*|Temple Roots|Roots entwine hollow pillars and lift a hanging vault.
ash 5.2|Shadow Causeway|Bridge slabs assemble in the footsteps of a wandering light.
red 4.7|Iron Portcullis|A grille of incandescent bars drops and scatters embers along its base.
sky 5.8|Stairway of Wind|Translucent steps lift apart and unwind into a vortex.
star 6.1*|Tower of Spheres|Bands of orbs travel along a rising ribbon around a tower.
au 5.7|Scales of Judgment|Scales weigh a dark stone against a flame of light.
ruby 3.8|Mark of Rebellion|A crimson stroke cancels a seal and tears its sectors apart.
sky 4.3|Quill of Truth|A quill leaves a luminous signature on an unfolding scroll.
jade 5.4|Warden’s Laurel|Two branches weave a leafy wreath around a pulsing star.
iron 4.5|Seven Seals|Discs slide one at a time into sockets along a massive rim.
dusk 4.4|Broken Covenant|A tablet splits in two and sheds its words in sparks.
sun 5.1|Ray of Mercy|Fans of light converge into a single vertical ray.
spell 5.6|Runic Accord|Glyphs flow from twin orbits into one closed seal.
rose 5.7*|Crystal Arbiter|A moving pupil peers through the facets of a suspended diamond.
sand 4.2|Law of Weight|Suspended stones fall in sequence and lever a shield out of the ground.
star 6.5*|Armillary Sphere|Inclined orbits intersect around a star with a shifting pole.
sun 5.6|Rising Sun|A half-disc rises over the horizon and unfolds a fan of long rays.
ruby 5.3|Moon of Dusk|A dark orb passes over a disc and leaves a narrow crimson crescent.
storm 4.1|Starfall Thunder|Stars trace an arrowhead and release a bolt straight down.
ice 4.8|Cold Conjunction|Two chunks of ice converge on opposite orbits and split open.
sea 6.4*|Tidal Dance|A moon orbits an anchor and draws a wake of waves.
sky 5.2|Sky Sail|Starlight threads billow like a sail in a gust.
rose 4.5|Chalice Star|Light fills a cup and unfolds into a five-pointed star.
red 4.3|Meteor Heart|A falling fireball sheds its shell and slams its hot core into the ground.
au 6.2|Heaven’s Rim|A zodiac disc slides down a tilted axis of light.
venom 4.5|Earthen Fangs|Spikes erupt from the ground and bite down on a poisoned gem.
ice 4.3|Northern Rampart|Ice crystals rise in sequence and knit their points into a wall.
ruby 4.2|Scarlet Web|A mesh catches a falling drop and sags toward its center.
iron 3.6|Smith’s Clamp|Toothed jaws snap shut over a steel plate.
spell 5.6|Lens Trap|Rotating lenses focus their beams on a moving point.
red 4.1|Ember Fault|A fault races across the ground, venting fire along its path.
jade 4.8|Thorn Buds|Sharp buds close around an axis and bloom in layers.
ash 5.1|Prison Shadow|A collapsing cube of dark edges seals off its core.
sky 5.7|Gust Rings|Hidden vents redirect lateral pressure waves upward.
sea 5.4|Abyssal Sink|An anchor drops through concentric levels of spinning water.
sun 6.9|Throne of Radiance|Pillars and rays assemble a throne beneath a rising crown.
storm 5.8|Storm Muster|Storm banners snap taut and call down cascading lightning.
star 6.8|Nebular Edge|Galactic arms turn around a sword and collapse into the blade.
dusk 5.7|Night Diadem|A closed eye opens under a ring of inverted crystals.
rose 6.2|Contract Rose|A vortex of petals opens a rose around a burning rune.
sand 6.8|Pillar of Ages|Broken tiers of a stone monument rise and rotate independently.
sky 5.3|Wings of Return|Rings split open into wings of metallic feathers.
red 5.6|Eternal Crucible|Giant hammers forge a glowing core and throw up a crown of fire.
spell 6.4|Cathedral of Light|Vault ribs meet high above an opening passage.
au 7.2|Final Investiture|A crown, a blade and flying banners converge in a pillar of light.`,r={10:"cup",31:"tribute",60:"scales",77:"cup-star"};return a.trim().split(`
`).map((s,o)=>{let[t,i,u]=s.split("|"),[g,p]=t.split(" "),[m,...n]=e[g].split(" "),w=parseFloat(p),y=p.endsWith("*"),d={id:2701+o,cat:"relic-vault",kind:"vault",short:i,name:u,colors:n.map(L=>"#"+L),phases:Qe(o,y),mods:[],size:1,energy:1,duration:w,loop:y,variant:o,element:m,scaleTag:w>5.35?"epic":w<3.6?"small":"medium",inspiration:"Relic Vault",influence:o<50?"Relics & Seals":"Blade Arsenal"};return r[o]&&(d.reliquaryMode=r[o]),o===32&&(d.markStyle="vault-prism",d.contacts=[{at:1.26/5.2,type:"impact",power:.39,span:.171,x:0,y:.87},{at:3.9/5.2,type:"blast",power:.98,span:.36,x:.05,y:-.54}],d.note={Condensation:"Light condenses into a narrow beam.",Contact:"The beam hits the centre of the prism.",Crown:"A luminous crown forms around the impact.",Splitting:"Six spectral blades fan out from the prism.",Volley:"The blades accelerate away from the crown.",Blast:"A blast disperses the remaining energy."}),d})}var Jt=[[0,"Condensation"],[1.26/5.2,"Impact"],[1.72/5.2,"Crown"],[1.9/5.2,"Dispersion"],[3.26/5.2,"Volley"],[.75,"Burst"]],Zt=[[0,"Condensation"],[1.26/5.2,"Contact"],[1.72/5.2,"Crown"],[1.9/5.2,"Splitting"],[3.26/5.2,"Volley"],[.75,"Blast"]],Oa=b({key:"vault",label:"Relic Vault",search:{collection:!0,reference:["Relic Vault","Relics · Seals & Blades","vault seal blade"],theme:["sieges",0]},catalog:Ha,kinds:[k({kind:"vault",marks:e=>e.markStyle==="vault-prism"?Jt:null,score:{layered:!0,marks:e=>e.markStyle==="vault-prism"?Zt:null,direct:(e,a,r)=>e.note?.[r]},search:{taxonomy:{type:"seal",role:"support",archetype:"rune-seal"},classify:e=>e.influence==="Blade Arsenal"?{type:"slash",role:"attack",archetype:"slash-blade"}:null},contacts:za})]});var Yt={arc:[.36,"cut",.34,-1],hook:[.36,"cut",.38,1],scoop:[.36,"cut",.36,0,1],slice:[.26,"cut",.53,1],cross:[.36,"cut",.67,-.5,-.5],twin:[.36,"cut",.56],dart:[.4,"impact",.42,1],fall:[.48,"quake",.83,0,-1],palm:[.36,"impact",.78],roar:[.28,"wave",.77],bolt:[.41,"impact",.91,0,-1],quake:[.41,"quake",1.14,0,-1],comet:[.47,"blast",1.15,.42,-.8],repel:[.1,"wave",.98],punch:[.38,"impact",1.16,1],nail:[.44,"quake",.96,0,-1],sting:[.47,"impact",.52,1],fault:[.25,"quake",.61],tooth:[.4,"impact",.59,0,-1],divide:[.22,"blast",.58],split:[.55,"impact",.51],strike:[.46,"blast",1.15,0,-1],sparkline:[.24,"cut",.47,1],talon:[.49,"cut",.65,.71,-.7],scorch:[.26,"cut",.53,1],rail:[.27,"cut",.4,1],oar:[.29,"splash",.44,.35,-.65],crest:[.38,"splash",.6,.6,-.4],cascade:[.53,"splash",.55,0,-1],furrow:[.34,"quake",.54]},ee=e=>e.loop?[]:N(e,he(Xe(e),Yt));var Va=b({key:"spirit",label:"Spirit Arts",search:{collection:!0,reference:["Spirit Blades","Calligraphy · Swordplay","spirit blade calligraphy"],theme:["blades",0]},catalog:$e,kinds:[k({kind:"spirit",controls:{measure:"sweep"},search:{taxonomy:{type:"slash",role:"attack",archetype:"slash-blade"}},contacts:ee})]});var ve={crash:[.698,"impact",.74,.34,-90],comet:[.698,"impact",.83,.41,-56],crush:[.21,"quake",.66,.39,-87],fissure:[.315,"quake",.44,.36,9],tremor:[.315,"quake",.34,.3,-9],jaws:[.587,"impact",.39,.18,-90],burst:[.229,"blast",.77,.35,89],flare:[.223,"blast",.5,.28,66],bolt:[.296,"impact",.46,.21,90],cross:[.31,"cut",.49,.18,29],cut:[.31,"cut",.49,.21,31],sabre:[.309,"cut",.38,.19,11],claw:[.31,"cut",.32,.2,-151],axe:[.312,"cut",.54,.23,-65],parry:[.31,"impact",.39,.15,-52],counter:[.31,"cut",.38,.2,16],lance:[.315,"cut",.34,.16,0],auger:[.323,"impact",.38,.22,0],pressure:[.398,"wave",.44,.38,16],slug:[.403,"impact",.36,.2,0]};function ae({quiet:e=[],lead:a}={}){let r=new Set(e);return s=>{if(s.loop||!s.cues||r.has(s.id))return[];let o=s.cues.split(" ").map(p=>p.split(":")),t=[],i=(p,m,n,w,y)=>{let d=y*Math.PI/180;t.push(M(p,m,n,w,Math.cos(d),Math.sin(d)))},u=s.scaleTag==="epic"?1.13:s.scaleTag==="small"?.76:.94;a?.(s,o,i,u);for(let[p,m,n,,w]of o){if(!ve[p])continue;let[y,d,L,F,P]=ve[p],T=(+m+(n-m)*y)*.01;i(T,d,u*L,F,P+(+w||0))}let g=[];for(let p of t.sort((m,n)=>n.power-m.power))if(g.every(m=>Math.abs(m.at-p.at)*s.duration>.29)&&g.push(p),g.length===3)break;return g.sort((p,m)=>p.at-m.at)}}var Na=e=>!!ve[e];var Qt=ae({quiet:[2901,2904,2907,2908,2910,2920,2921,2923,2927,2929,2940,2954,2970,2974,2975,2976,2977,2979,2981,2987,2993,2996,3e3]}),Ka=b({key:"biome",label:"Living Biomes",search:{collection:!0,reference:["Living Biomes","Elements · Bioluminescence","elements bioluminescence"],theme:["elements",0]},catalog:ea,kinds:[k({kind:"biome",search:{taxonomy:{type:"growth",role:"environment",archetype:"aura-trail"}},contacts:Qt})]});var W=()=>{};function re(e){return a=>{if(a.loop)return[];let{add:r,beats:s}=le(a),o=aa(),t=a.element==="Woda",i=(g,p=o.G,m=1,n=[0,0],w)=>{let y=p[1]<.3,d=t&&y?"splash":w||(m>1.3?"blast":y&&m>1.08?"quake":"impact");r(g/100,d,m*(y?.79:.69),n[0]*.28+p[0]*.27,y?-.93:n[1]*.26+(p[1]-2.12)*.41)},u={...o,hit:i,random:()=>.5,path:W,arc:W,line:W,circle:W,spiral:W,zap:W,puff:W,solid:W,rock:W,dust:W,fissure:W,wall:W,lasso:W,eddy:W,slide:W,panel:W,burst:(g,p,m=1)=>i(g,p,m*1.14,void 0,"quake"),roar:(g,p,m,n=1)=>i(g+15,m,n,[m[0]-p[0],m[1]-p[1]],m[1]<.3?"impact":"wave")};return e(a,u),s(.185)}}function _a(){let e={s:["Metal","141c29 f29346 fff3c4"],p:["Metal","1b2b35 96c6d6 ffeaa5"],c:["Earth","351e1c cb8550 ffe6b5"],d:["Earth","4c2b21 e7bb6b fff8d8"],f:["Fire","420e0d f5490d ffd364"],a:["Fire","370f2b fa7424 fff3ba"],w:["Air","1e273c 9dc5c8 fff8d5"],t:["Lightning","29173c 7988f6 cafaff"],i:["Ice","0e233e 51bad2 e0ffff"],o:["Water","0b2937 17a6ad a5f8ee"],m:["Nature","222517 7fa450 fde690"],v:["Poison","202139 7bb832 f0fc87"],n:["Shadow","110e24 8b4974 f7986d"],g:["Light","5d291c f9ac40 fff5ce"],b:["Blood","370c1c d33331 f1b98a"],k:["Arcane","181935 5d7cb9 ffc478"]};return`S28|Groaning Gate|Iron jaws close on a shield wedge. Recoil pries up the cobbles.
p20|Bolt Deflection|A bolt skips off a fan of plates and dives into sand.
c25|Skipping Slab|A stone slab skips off the ground and sweeps under the guard.
P27|Veteran’s Shell|Rows of bucklers encircle the impact and repel incoming fire.
s23|Watch Hooks|Paired hooks stretch a steel curtain and tear it sideways.
G28|Bull Front|Two horns knock a strike upward. A headbutt lifts the ground.
c21|Shield Heel|A buried shield rim catapults stones above the guard.
s22|Offered Steel|An open guard catches a spearhead and spins it back at its source.
W29|Drawing Bastion|Air collapses behind a wall of shields and jets through its center.
S31|Breach the Stockade|A wedge forces through two lines of stakes and clears a corridor.
s21|Hip Throw|A low grip swings high and ends in a sideways slam.
B24|Uphill Suplex|A skid sweeps the legs. A backward arch drives a crater into stone.
p24|Elbow Lock|An interlocking grip snaps in a short shoulder twist.
C27|Grapple Mill|A sweeping ground spin turns into an overhead toss and heavy fall.
b19|Tendon Sweep|A low hook buckles the knee and a second blow drives it down.
p23|Bridge Pincers|Twin clamps catch a target before a ripping lift scatters filings.
S28|Saddle Drag|A taut line drags a captive along stone and abruptly lets go.
c24|Lever Roll|A roll shifts weight to the far end of a lever and splits the ground.
n22|Blind Angle|A grip vanishes just before contact. The throw returns from behind.
G32|Double Hoist|Two overhead throws cross and collide in midair.
w17|Falcon Vault|A toe launch leads to a diagonal vault and descending heel.
p19|Breath of the Fist|A squeeze of air shoots through a guard and bursts behind it.
b22|Rib Triangle|Knee, elbow and palm close a triangular trail.
W27|Heel Windmill|Kicks rotate around two rising axes with a fan of dust.
S21|Muffled Clinch|A clinch hides the flash. A delayed wave drives the block away.
c22|Knuckle Press|A fist rakes the paving and lifts a diagonal seam of rubble.
p19|Switch Guard|A hand trail stops at a crossing where a fast hook picks it up.
W24|Inverted Compass|A hand plant anchors two overhead kick arcs of different radii.
b21|Ram Shoulders|A forward burst shoves the guard aside and a spin blocks escape.
C30|Quarry Fist|A palm lifts a pillar, breaks the crown and scatters its core.
s24|Warden’s Pendulum|A chain weight swings twice and grazes the paving in a spray of sparks.
P29|Windlass|Three coils reel in an anchor and cast it backward.
c25|Sand Anchor|A buried hook tears out a block of sandstone and hauls it back.
s26|Parted Chain|A taut chain breaks at the middle. Both loose ends lash the ground.
N28|Hunter’s Noose|A ground snare snaps upward and frays into dark strands.
s23|Cliff Rebound|A weight rebounds off a pillar, winds around another and hits stone.
B29|Two Sharp Ends|Chains fly apart, swing around and cross low.
p21|Hanging Hook|A high hook drives a swinging vault into a long slide.
S31|Chain Cage|Four anchors tighten a cage. One corner releases and pivots the rest.
T30|Conduit Links|Current runs between anchors, blows out the links and calls a sky strike.
D32|Dune Gallop|Hoofbeats converge on a dune crest. The final stride kicks up sand.
S27|Crossfield Lance|A lance skims the dust, snaps and splits into two points.
C30|Axle Bounce|Parallel ruts vanish at a ledge and resume with a heavy landing.
A32|Incendiary Canister|A lobbed shell breaks open and scatters burning fragments.
S30|Ballista Tension|Ballista arms snap forward. A heavy bolt pierces two standing slabs.
D29|Trampled Bank|A rear charge crushes a ridge outward from the middle.
C34|Counterweight Sling|A short swing hurls a boulder above a wall. Debris ricochets back.
F35|Pitch Cask|A rolling cask spills twin trails that ignite from their tips.
S32|Scythed Wheels|Twin rims slice stone, break free and collide on a turn.
G37|The Last Gate|Three ram blows buckle iron doors and shear their hinges.
D31|Mantle of Sand|A gust pulls a sandy curtain upward and opens a narrow passage.
d25|Dune Runner|A serpentine furrow cuts the slope and burrows under the surface.
C34|Sandstone Bridge|Stone teeth form an arch that breaks from its keystone.
d24|Dune Edge|Wind strips the topsoil and exposes a razor ridge.
D31|Caravan Sinkhole|The ground sinks in a spiral. Gravel pours over its broken rim.
D30|Walking Columns|Wandering sand columns meet and braid around a shared axis.
C28|Fault Step|Fault plates slip in opposite directions and eject rubble.
d23|Dry Rain|A gust lifts gravel high. It rains down in a wave from the left.
D32|Buried Edges|A drifting bank exposes a fan of stone blades folding inward.
C36|Canyon Ribs|A crack races down a valley, heaving up curved ribs of stone.
F28|Heart of the Forge|Bellows stir the coals. An angled strike squeezes out a fan of metal.
a25|Split Crucible|Two streams of molten metal escape onto cold stone.
F31|Firebrand Horseshoe|Fire races along a horseshoe and shoots from its open ends.
a25|Quench|A glowing blade dips through the surface and hides in hissing steam.
F33|Burnt Span|A suspended span of flame snaps and falls onto its supports.
f23|Ember Vent|A vent releases a hot jet sheared by a crosswind.
A29|Rolling Mill|Two fiery rollers pinch a strip of hot metal and launch it sideways.
F30|Underground Fuse|Sparks sink underground and light a staircase of burning flues.
a27|Field Furnace|Four tongues of heat draw in air and merge into a plume of sparks.
F35|Flaming Crown|Raised brands lean together and the burning tip bursts outward.
I31|Icefall Break|A split runs through an ice shelf and breaks out its center.
t23|Wet Armor Arc|A flash skates across a curved guard and arcs behind it.
O29|Tidal Flail|A jet rises into a loop and splits into spray at two heights.
I27|Rime on the String|A freezing bowstring snaps and releases diverging ice needles.
T34|Walking Thunder|A discharge skips between iron stakes and grounds at either end.
i24|Icicle Shear|A descending icicle shatters in midair under a side blow.
W30|Mountain Pass Gust|Opposing winds funnel a broad front into a narrow jet.
O32|Dam Break|A wave strikes a rock wedge and curls around both flanks.
T28|Forked Charge|A descending flash splits into low forking streams.
I36|Ridge Prison|A cold wave raises slanted pillars. An inner impact breaks their tips.
m25|Thorn Barb|A rising barb drags tangled roots up from the soil.
V31|Venom Blister|A vapor blister swells in a shallow bowl and pops under a downward jab.
m24|Harpoon Retrieval|A harpoon catches the rim. Its vibrating line pries the point loose.
N28|Ash Walker|Each footprint sinks into dark dust. A silent knife springs from the last.
v23|Toxic Spatter|A thrown vial shatters against stone and covers it with settling mist.
M32|Root Nest|Crawling tendrils weave over loose wood and pin it down.
n26|Shadow Stepover|Rushing tracks cross. Their impacts register a moment later.
V29|Censer Swarm|Smoke spirals upward and releases a swarm of spinning venom needles.
m26|Bent Bough|A loaded branch springs free and sends splinters uphill.
N31|Rook Wings|Two dark veils rise from the battlefield and dive on a shared mark.
G35|Dawn Standard|A standard springs from the soil and unfurls three bands of light.
K34|Astrolabe Turn|Inclined orbits intersect and mark a vertical strike.
S29|Riven Mail|A mesh of metal links pulls apart and opens a central hole.
K32|The Absorber|Incoming projectiles freeze on a thin wall. It returns their energy in one blow.
B30|Crimson Trail|Three stacked trails merge at the base and split a stone slab.
W33|Inverted Hurricane|A broad funnel narrows above and drops in two opposing spirals.
G34|Solar Bracer|A moving lens gathers light into a wedge and burns a fissure into earth.
T33|Lightning Rod|A metal spike rises at the center to intercept lateral discharges.
K36|The Broken Hourglass|Two cones meet in midair. A diagonal slash releases their core.
A39|Siege End|Pillars buckle under fire. A final blast lifts a burning gate off its hinges.`.split(`
`).map((r,s)=>{let[o,t,i]=r.split("|"),[u,g]=e[o[0].toLowerCase()];return{id:3001+s,cat:"vanguard-combat",kind:"frontier",short:t,name:i,variant:s,duration:Number(o.slice(1))*.1,loop:!1,size:1,energy:1,mods:[],element:u,inspiration:"Vanguard Combat",scaleTag:o[0]===o[0].toUpperCase()?"epic":Number(o.slice(1))<22?"small":"medium",colors:g.split(" ").map(p=>"#"+p)}})}var Xt=re((e,a)=>ra(e.variant??e.id-3001,a)),Ua=b({key:"frontier",label:"Vanguard Combat",search:{collection:!0,reference:["Vanguard Combat","Momentum · Heavy Strikes","impact momentum"],theme:["sieges",2]},catalog:_a,kinds:[k({kind:"frontier",score:{layered:!0},search:{taxonomy:{type:"impact",role:"attack",archetype:"shockwave-ground"}},contacts:Xt})]});var $t=new Set([3103,3105,3142,3147,3164,3166,3168,3169,3200,3403,3404,3408,3411,3414,3418,3419,3420,3421,3425,3427,3429,3430,3432,3433,3440,3444,3448,3449,3450,3454,3459,3466,3474,3475,3477,3480,3483,3486,3490,4104,4107,4110,4119,4120,4122,4127,4158,4159,4161,4168,4176,4178,4186,4190]),es=[0,.088,.29,.505],as=[.61,.74,.62,.495],Ja={comet:[.47,"impact",.89,.36,.48,-.88],smite:[.485,"impact",.86,.34,0,-1],storm:[.47,"impact",.65,.26,.04,-1],fault:[.24,"quake",.53,.39,.2,-.91],cross:[.155,"cut",.4,.16,.78,.62],duel:[.17,"cut",.46,.17,-.76,.62],claw:[.17,"cut",.47,.19,.81,-.55],bite:[.485,"impact",.58,.22,0,-1],weight:[.49,"quake",.74,.35,0,-1],fissure:[.225,"quake",.57,.31,.2,-.89],spark:[.23,"blast",.4,.2,.11,.73],dart:[.32,"impact",.32,.16,.71,-.43],ray:[.24,"blast",.48,.21,.97,-.24],sickle:[.22,"cut",.35,.17,-.87,.42],rip:[.225,"cut",.36,.18,.26,.96],arrow:[.48,"impact",.32,.22,.35,-.84]};function te(e){if(e.loop||!Array.isArray(e.score)||$t.has(e.id))return[];let a=e.scaleTag==="wielki"?1.16:.91,r=[];e.score.forEach((o,t)=>{if(!Ja[o]||t>=4)return;let[i,u,g,p,m,n]=Ja[o];r.push(M(es[t]+as[t]*i,u,a*g,p,m,n))});let s=[];for(let o of r.sort((t,i)=>i.power-t.power))if(s.every(t=>Math.abs(t.at-o.at)*(e.duration||3)>.32)&&s.push(o),s.length===3)break;return s.sort((o,t)=>o.at-t.at)}var Za=b({key:"celestia",label:"Celestial Wings",search:{collection:!0,reference:["Celestial Wings","Wings · Radiant Light","wings light"],theme:["heroes",1]},catalog:ta,kinds:[k({kind:"celestia",cueStarts:()=>[0,.088,.29,.505],search:{taxonomy:{type:"summon",role:"support",archetype:"aura-trail"}},contacts:te})]});var Ya={meteor:[.39,"impact",1.04,.34,-.68,-.89],bolt:[.39,"impact",.58,.2,0,-1],jet:[.39,"impact",.39,.18,0,-1],cannon:[.39,"blast",.96,.29,.12,-.45],bladeRain:[.5,"impact",.67,.26,.12,-.91],detonate:[.13,"blast",1.29,.48,.12,.48],burst:[.16,"blast",.72,.29,0,.7],blast:[.19,"blast",.68,.22,.21,.63],rupture:[.14,"impact",.53,.22,.36,.24],shock:[.19,"wave",.52,.32,0,-.7],wavefront:[.32,"wave",.48,.29,0,.48],teeth:[.13,"quake",.42,.34,0,.86],prongs:[.31,"cut",.56,.16,.29,-.88],scythe:[.3,"cut",.42,.14,-.96,-.24],sweep:[.24,"cut",.51,.17,1,.08]};function se({hold:e=!1}={}){return a=>{if(a.loop||typeof a.score!="string")return[];if(a.quietContacts||a.score.includes("heal")&&!a.score.includes("detonate")&&a.quietContacts!==!1)return[];let r=e&&Le(a.variant),s=Me(a.kind),o=[];for(let[t,i]of a.score.split(" ").entries()){let[u,g]=s[t],p;for(let n of i.split("+")){if(!Object.hasOwn(Ya,n)||t===0&&!["meteor","detonate","sweep","prongs"].includes(n)||n==="jet"&&!a.score.includes("blast")&&!a.score.includes("burst"))continue;let[w,y,d,L,F,P]=Ya[n],T=u+g*w;if(r&&T>r[0]){let[C,x]=r;T=C+x+(T-C)*(1-C-x)/(1-C)}(!p||d>p.power)&&(p=M(T,y,d,L,F,P))}if(!p)continue;let m=o.at(-1);m&&(p.at-m.at)*a.duration<.29?m.power<p.power&&(o[o.length-1]=p):o.push(p)}return o}}var Qa=b({key:"mythos",label:"Arcane Summons",search:{collection:!0,reference:["Arcane Summons","Summons · High Magic","summons magic"],theme:["heroes",2]},catalog:sa,kinds:[k({kind:"mythos",cueStarts:()=>[0,.155,.338,.579],search:{taxonomy:{type:"summon",role:"support",archetype:"vortex-gravity"}},contacts:se()})]});var rs={fist:[.6,"impact",1.01],slash:[.341,"cut",.58,.82,.57],claws:[.341,"cut",.63,.88,-.47],sword:[.341,"cut",.62,.82,.57],crossing:[.341,"cut",.72],crash:[.15,"quake",1.09,0,-1],cracks:[.16,"quake",.75,0,-1],blast:[.13,"blast",1.24],reverberate:[.16,"wave",.67],stalagmites:[.19,"quake",.6,0,1],lance:[.49,"impact",.58,1],wave:[.36,"wave",.43,.68],storm:[.19,"impact",.59,0,-1]},Xa=e=>e.loop?[]:N(e,he(ia(e),rs,.022));var $a=b({key:"gesture",label:"Kinetic Gestures",search:{collection:!0,reference:["Kinetic Gestures","Motion · Counters","motion counter"],theme:["heroes",0]},catalog:oa,kinds:[k({kind:"gesture",controls:{measure:"sweep"},cueStarts:()=>[0,.14,.31,.57],search:{taxonomy:{type:"slash",role:"attack",archetype:"slash-blade"}},contacts:Xa})]});function er(){let e={gold:["Light","82371c ffab35 fff8be"],mint:["Arcane","163663 47efd2 fff8c0"],frost:["Ice","293381 51caff e5fffc"],fire:["Fire","921635 ff622c fff388"],leaf:["Nature","104839 74de66 fff1a6"],void:["Shadow","120a31 7449db ffad73"],wave:["Water","121954 1faec4 adffe7"],rose:["Arcane","701649 ff6996 ffeba1"],star:["Cosmos","231356 705eff 9efff8"],ore:["Earth","62232c cc793c ffe58f"],storm:["Lightning","260961 6968fd fff2b0"],wind:["Air","2a5777 70d6b7 f3fff7"]},a=["Amber Bastion|gold 5.3 wand hive lens gild","Shelter in the Snow|frost 6.4+ basin crystal hive veil","Closing the Rift|mint 3.8 rip quilt hive knot","Scribe’s Nullification|void 4.7 books hive erode well","Beam Refraction|star 3.6 ray hive mirror dart","Lantern Spire|wave 5.8+ tower lens hive sun","Pollen Ward|leaf 6.1+ tree hive blossom moths","Gateless Keep|ore 5.7 fault blocks hive nest","A Thousand Splinters|storm 4.1 hive storm cross crystal","Cushioned Blow|wind 3.5 comet tide hive feathers","Silver Comma|mint 2.8 wand dart moon flareline","Record of the Blaze|fire 3.7 books ray dart embers","Sky Stitch|frost 4.4 quilt steps dart arrow","Sunlit Dispatch|gold 3.4 sun lens ray gild","Reversed Flight|star 3.9 arrow mirror dart sphere","Piercing the Plate|ore 3.5 blocks ray fault erode","Course Correction|storm 3.3 wand lens dart storm","Upstream Thread|wave 3.7 veil dart tide knot","Shadow Inquiry|void 3.9 moon ray well rip","Wind from the South|wind 4.6 flock flareline dart spiral","Alchemy of Ruins|gold 5.1 blocks erode gild sun","Summer Effigy|gold 5.7 tower tree gild moths","Coin of Fate|gold 4.4 lens altar mirror gild","Golden Shroud|gold 6.1+ veil quilt gild embers","Copper Root|ore 4.2 wand fault tree gild","Feast of Sparks|fire 3.5 crown gild moths comet","Light Beneath the Crust|gold 4.8 sphere crystal erode gild","Noon Shard|gold 3.1 gild dart cross flareline","Thawing Memory|frost 4.6 books crystal gild tide","Brass Stair|gold 5.3 steps chimes gild blades","Bottomless Well|void 6.8+ knot well sphere flareline","Missing Chapter|star 5.3 books tower well erode","Silence After the Storm|storm 4.9 storm well knot basin","Stone Heavier Than Night|ore 4.3 fault blocks well comet","Division of Space|void 4.9 mirror rip well cross","Equinox|star 6.5+ sun mirror moon well","Calling the Void|void 5.7 wand knot well hands","Sourceless Falls|wave 6.1+ well veil chimes basin","Chimney Wind|wind 4.4 tower well spiral feathers","Last Ink|void 4.7 quilt well ray erode","Spring in Midwinter|leaf 5.6 crystal blossom tree moths","Lights on the Path|mint 6.4+ steps moths chimes flareline","Whisper in Leaves|leaf 6.8+ tree knot moths flock","Fabric of Rain|wave 5.1 chimes quilt veil tide","Compass Rose|rose 5.9+ wand blossom star spiral","Twilight Glade|star 7.4+ moon tree chimes moths","House of Mist|wind 5.9 arch quilt tower veil","Garden on the Cliff|leaf 5.3 blocks fault blossom lilies","Unravelling Thorns|rose 4.6 knot rose erode moths","Meadow Breeze|wind 4.1 blossom tide flock flareline","Palace of the North|frost 6.3+ basin tower crystal crown","Splitting the Geode|ore 4.6 sphere fault crystal dart","Cloud Anvil|storm 4.4 storm blocks smite flareline","Glass Thaw|wave 5.2 mirror crystal erode basin","Obsidian Arch|void 4.9 arch crystal bow arrow","Continental Shift|ore 5.7 fault steps blocks tide","Ice Lute|frost 5.6+ harp chimes crystal star","Inverted Mountain|ore 5.1 tower blocks hour comet","Firing Clay|fire 4.8 blocks smite erode embers","Glacier Wreath|frost 5.3 lilies knot crystal moon","Mirror Gallery|mint 6.8+ arch mirror lens steps","Storm Lens|storm 4.8 sphere lens storm smite","Beyond the Water Wall|wave 5.7+ veil mirror basin moths","Crooked Looking Glass|void 4.4 mirror knot rip sickle","Light Interception|gold 4.1 dart lens chains star","Bending the Horizon|star 5.2 tide lens mirror sphere","Last Ray of Winter|frost 4.3 crystal lens ray moon","Reflected Bloom|rose 6.7+ basin blossom mirror rose","Spark Magnification|fire 3.8 embers lens sun comet","Line of Sight|wind 3.9 wand mirror bow flareline","Windborne Library|wind 6.9+ books tower flock quilt","Sealing Wax|rose 4.4 wand quilt altar gild","Endless Page|star 7.2+ books knot hour spiral","Spell Written in Rain|wave 4.9 veil books wand ray","Burnt Parchment|fire 4.1 books quilt erode embers","Stellar Manuscript|star 6.1 wand books lens star","Ice Lace|frost 5.1 knot quilt crystal cross","Forest Tale|leaf 5.8 books tree blossom chimes","Black Margin|void 4.6 books mirror erode rip","Ciphered Map|mint 4.8 quilt sphere steps dart","Midday Bell|gold 5.5 hour chimes sun flareline","A Minute to Dawn|rose 6.4+ moon hour lens blossom","Last Drop Echo|wave 5.3 basin chimes sphere tide","Loop of Seasons|mint 7.8+ hour tree crystal blossom","Night Clock|star 7.6+ sphere hour knot chimes","Sand of Memories|ore 4.6 hour erode steps gild","Storm Between Pages|storm 4.5 books chimes storm dart","Enchanted Monsoon|wave 5.8 knot spiral veil ray","Solstice Fire|fire 5.6 star tower sun embers","Orchard Reborn|leaf 6.5 erode tree moths blossom","Citadel of a Thousand Mirrors|mint 6.8 tower mirror hive ray","Death of a Constellation|void 6.4 star well erode gild","Porcelain Sky|frost 6.5 quilt arch crystal fault","Grand Revision|star 7.1 books knot lens flareline","March of Giants|ore 5.8 steps blocks tower storm","Timeless Garden|leaf 8.2+ hour blossom tree quilt","Final Bulwark|storm 6.3 chains hive storm erode","Solar Library|gold 7.3 books sun tower gild","Falling Ocean|wave 6.7 well sphere veil crystal","Dawn After a Thousand Winters|rose 7.8 crystal chimes blossom sun"],r={wand:"Wand",hive:"Hex ward",lens:"Lens",gild:"Gold dust",crystal:"Crystals",quilt:"Woven runes",knot:"Knot",erode:"Disintegration",well:"Well",ray:"Beam",mirror:"Mirrors",dart:"Volley",tower:"Tower",blossom:"Bloom",moths:"Moths",blocks:"Blocks",flareline:"Flash",chimes:"Chimes",basin:"Vortex",veil:"Curtain",rip:"Rift",books:"Books",sun:"Sun",tree:"Tree",fault:"Cracks",nest:"Cage",storm:"Storm",cross:"Slash",comet:"Comet",tide:"Wave",feathers:"Feathers",moon:"Moon",embers:"Embers",steps:"Stairs",arrow:"Arrows",sphere:"Orbit",flock:"Flight",spiral:"Spiral",altar:"Seal",crown:"Crown",blades:"Blades",hands:"Hands",star:"Star",arch:"Gate",lilies:"Lilies",rose:"Rose",smite:"Smite",bow:"Bow",harp:"Harp",hour:"Hourglass",sickle:"Sickle",chains:"Chains"};return a.map((s,o)=>{let[t,i]=s.split("|"),[u,g,...p]=i.split(" "),[m,n]=e[u],w=parseFloat(g),y=p.map(d=>r[d]).join(" → ");return{id:3401+o,cat:"ancient-grimoire",kind:"grimoire",short:t,name:y,colors:n.split(" ").map(d=>"#"+d),mods:[],size:1,energy:1,duration:w,loop:g.endsWith("+"),variant:o,element:m,scaleTag:o>=90||w>=5.2?"epic":"medium",inspiration:"Ancient Grimoire",score:p}})}var ar=b({key:"grimoire",label:"Ancient Grimoire",search:{collection:!0,reference:["Ancient Grimoire","Circles · Beam Arrays","grimoire beams magic"],theme:["arcane",0]},catalog:er,kinds:[k({kind:"grimoire",cueStarts:()=>[0,.088,.29,.505],search:{taxonomy:{type:"seal",role:"support",archetype:"rune-seal"}},contacts:te})]});function rr(){return pe(`Weight of Absence|force 3.8 L 00glint 10sink 23lens 32null 48spark 59repel 69shards
Broken Poles|flux 3.25 L 00split 17cuff 28spark 37drain 49punch 61divide
Floating Cobblestones|amber 3.71 M 00quake 09lift 22shards 33sink 45press 56fault 65plume
Pressure Fold|jade 2.8 M 00wave 14lens-22 26rift 38line 52repel 68gust
Anchor of Matter|noir 3.84 L 00orb 13nail 29cuff 41chain 50sink 64scar
Endless Exhale|ion 4.7 L 00spiral 13lens 26dome 37null 50helix 60repel 71mist
Pulse in a Vacuum|red 3.49 M 00floor 15punch 26eclipse 39sink 49roar 61spark
Reversed Plumb|force 4.01 L 00spine 11press 24invert 32lift 46split+90 56repel 71sky
Scale of Shadows|scar 3.41 M 00mirror 12cuff 22hour 32ink 48sink 64veil
Bent Horizon|flux 4.5 L 00line 14fault 21lens 37null 49rift 61divide 69flare
Storm Knuckles|ion 2.43 M 00spark 15palm 25punch 44bolt 54spray 65roar
Buried Fist|amber 2.94 L 00pool 09fault 19spires 35punch+55 46lift 61quake
Serpentine Reprisal|acid 3.18 M 00wisp 12spine 25hook 36sting 50tooth 68mist
Collision of Scars|red 3.36 L 00scar 15split 23punch-35 33punch+35 43cross 53ink 67repel
Second of Silence|noir 2.86 M 00clock 12null 26hour 39nail-49 57punch 67glint
Palm Ignition|ember 2.75 M 00boil 21palm 34spark 47punch 54flame 70plume
Strike from the Mirror|jade 3.08 M 00square 13mirror 23rift 34punch+20 51fork 61shards
Ram Elbow|edge 2.55 M 00bars 16cuff 30hook-28 41punch+12 53fault 69spray
Midnight Kick|flux 2.67 M 00mist 13scoop 25arc+29 34spark 47repel 62ribs
Fifth Bone|scar 3.41 L 00spine 16ribs 25tooth 41punch 50ink 60shards 73veil
Signed Sentence|scar 4.75 L 00pages 14quill 25ink 33script 48sigil 59nail 68lock
Black Tide|noir 4.02 L 00pool 12ink 23wave 34veilwall 47tooth 61spray
Spilled Testament|red 3.31 M 00seal 12fault 24drain 32ink 43pages 58divide 69mist
Drop on Glass|flux 3.72 M 00mirror 09droplet 22ink 32web 42lens 56scar 68shards
Lightning Graffiti|ion 3.98 L 00grid 13brush+19 21ink 37spark 49zig 59sigil 70bolt
Squid Eye|noir 4.24 L 00mist 10braid 23ink 35eye 46spine 55sting 69sink
Ink Lips|scar 3.65 M 00brush 13brush+180 26tooth 35ink 47roar 61needles
Blurred Map|jade 4.23 L 00pages 12grid 24pool 36ink 48rift 61gate 73invert
Night Blister|acid 3.44 M 00thorn 13boil 26ink 39orb 50divide 63swarm
Fire Calligraphy|ember 3.7 L 00glint 11script 25ink 38flame 46sigil 61sun 73spray
Oath of Six Walls|shrine 5.41 L 00polygon 11floor 20cage 33veilwall 45sigil 59lock 71halo
Doorless Cell|force 4.48 L 00grid 11bars 24box 32cuff 45null 54press 65divide
Courtyard of Whispers|scar 4.96 L 00mist 13gate 23veilwall 34wisp 45eye 57cage 67seal
Cornered Flame|ember 3.85 L 00flame 12ribs 22cage 35boil 48sun 58split 68plume
Great Clamp|edge 4.54 L 00chain 12twin 24cuff 36tooth 47lock 57nail 68shards
Mirror Loop|jade 4.19 L 00mirror 11lasso 22rift 36cage 44lens 56invert 66sky
Buried Altar|amber 4.9 L 00spires 12gate 24sigil 37press 48fault 58quake 70mist
Double Partition|ion 4.02 L 00line 14grid 27split 39veilwall 50spark 63shards
Acid Chamber|acid 4.28 M 00pool 14boil 25bars 37dome 48tooth 59mist 71rain
Membrane Beyond|flux 4.87 L 00veil 12eclipse 23web 36lens 48sting 58rift 70waves
Venom Stitch|acid 2.91 M 00scar 16zig 24sting 34thorn 48boil 63spray
Raven Rib|noir 3.45 M 00quill 13spine 27ribs 40wings 54sink 68ink
Avalanche Teeth|edge 3.8 L 00rain 12spires 23tooth 34fall 47shards 58fault 70quake
Salamander Crest|ember 3.74 M 00comet 13boil 24spine 38flame 50crown 63fan
Beast Beneath|red 4.19 L 00orb 13ribs 21palm 37tooth 47ink 58spine 72roar
Copper Bird|amber 3.82 L 00quill 14wings 26lift 36spark 49sting-32 58fall 70plume
Tongue of Dusk|scar 3.11 M 00eye 14tooth 26braid 40sting+12 51hook 64ink
Mantis Armor|jade 3.69 M 00polygon 12cage 24fork 36hook-30 47sting 60split 74shards
Tempest Scales|ion 4.1 L 00spine 11spark 20ribs 36helix 44bolt 58divide 69mist
Gravity Maw|force 4.69 L 00lens 10orb 22sink 35tooth 47null 56drain 68eclipse
Zenith Nail|shrine 3.5 L 00sun 13nail 28seal 41bolt 53quake 66halo
Two-Sided Knife|edge 2.58 S 00line 15split 29dart 38cross 52spark 64scar
Wall Piercer|force 3.44 M 00veilwall 14arrow 23lens 37nail-90 49rift 64shards
Three Sentences|scar 3.34 L 00tri 13nail-29 20nail+29 27nail 39ink 52sigil 65press
Orbital Puncture|flux 3.97 L 00clock 12spiral 22lens 32sting+45 42eclipse 55comet 68divide
Long Reckoning|red 3.5 M 00chain 15nail-40 29cuff 42drain 55tooth 68spray
Shrapnel Threads|edge 3.75 M 00web 15needles 27spark 39split 53shards 61fan 72roar
Overload Blade|ion 3.02 M 00reed 13spark 25line+18 39fault 49bolt 64repel
Ember Harpoon|ember 3.22 M 00flame 13nail-70 25hook 38chain 51press 65boil
Dead Light Javelin|noir 3.48 L 00halo 12null 26dart 37sting-20 47scar 60ink 69sky
Vacuum Equation|force 5.2 L 00pages 11grid 23lens 32hour 45null 56sink 68divide
Division by Shadow|noir 4.51 L 00eclipse 12mirror 26split 39rift 50divide 64sky
Curve of Time|jade 4.42 M 00clock 13hour 27spine 37invert 47lens 58sigil 70glint
Fatal Chessboard|scar 4.7 L 00floor 12grid 24square 36nail 48ink 60cage 72press
Echo Cube|ion 4.08 L 00roar 12box 25spark 33grid 46repel 58dome 71waves
Axis Sever|edge 3.6 M 00grid 12line 25reed 35cross 47divide 56split 67shards
Clock of Captives|shrine 4.9 L 00halo 14cuff 22clock 34bars 43hour 56lock 69sigil
Between Points|flux 4.3 L 00twin 11spark 24knot 33lens 45rift 57punch 70spray
Broken Continuum|force 4.67 L 00gate 09rift 21line 34fault 46grid 59divide 71mist
Prayer of Numbers|jade 4.32 L 00script 11sigil 23polygon 36grid 47spiral 55lotus 68glint
Well Beneath the City|noir 4.85 L 00spires 12quake 25sink 36fault 46hole 57invert 69plume
Molten Fissure|ember 3.81 L 00scar 11fault 25boil 37jet 48flame 59divide 71spray
Thunder Wall|ion 4.12 L 00bolt 13spark 23veilwall 35press 47roar 60fault 69rain
Desert Tribunal|amber 4.52 L 00gust 14gate 25tooth 37sigil 47nail 58quake 68plume
Heart Pillar|red 3.52 M 00glint 11punch+90 24spine 34lift 48jet 56ink 70rain
Blight Bloom|acid 4.29 L 00floor 12boil 26lotus 38thorn 47sting 60swarm 70mist
Far Bank|jade 4.71 L 00pool 12rift 25mirror 38wave 48veilwall 59drain 72sky
Shard Underfoot|edge 2.85 S 00glint 14shards 28fault 40sting+90 56spray 69floor
Black Star Rising|flux 5.08 L 00floor 10lift 23null 35eclipse 47sun 58spark 70sky
Sacrificial Chasm|scar 4.8 L 00seal 14nail 26fault 35ink 46tooth 56hole 70mist
Betrothed to Shadow|scar 4.02 M 00wreath 13cuff 26mirror 38ink 49sigil 61lock
Torn Ribbon Curse|red 3.6 M 00braid 14knot 26split 39scar 49divide 63spray
Oath of Thorns|acid 3.98 M 00thorn 13cuff 25sting 36seal 48ink 58swarm 69veil
Ash Witness|amber 4.23 L 00plume 12eye 22spine 34sigil 45press 58divide 69gust
Untouchable Vault|shrine 4.62 L 00box 12chain 26lock 34cage 46repel 58sun 71seal
Fire Pact|ember 4.41 L 00palm 13sigil 25flame 37cuff 49spark 59crown 71plume
Witness of the Void|noir 3.98 M 00eye 10grid 22cuff 36null 50nail 60eclipse 73mist
Liar's Noose|jade 3.72 M 00script 12lasso 25cuff 37chain 48sink 61knot 69glint
Law of Lightning|ion 4.33 L 00pages 11sigil 24bolt 35spark 45polygon 55nail 70seal
No Return|force 4.78 L 00gate 11null 22veilwall 35cuff 48seal 60rift 71repel
Dimensionless Night|flux 5.97 L 00grid 09drain 18lens 28split 37null 47spark 57eclipse 66divide 74sky
Cathedral of Teeth|scar 5.63 L 00gate 10spires 19ribs 29tooth 40dome 53ink 62roar 72quake
Storm Devourer|ion 5.62 L 00rain 10bolt 19spark 28sink 38cage 49boil 58repel 69flare
Burnt Geometry|ember 5.85 L 00square 11grid 21box 28boil 38fault 47flame 57divide 70plume
Red Circle of Guilt|red 5.91 L 00floor 11sigil 20chain 31cuff 39punch 49ink 60eclipse 71rain
Heart of a Heavy Star|force 6.1 L 00sky 10orb 18sink 29lens 38null 49spine 59sun 69repel
Leaden Sanctuary|edge 5.64 L 00bars 10veilwall 22cage 31nail 40press 51shards 61fault 70quake
Garden of Final Sleep|jade 6.04 L 00mist 10pool 21lotus 31spine 41eye 51rift 61eclipse 70swarm
Womb of Shifting Earth|amber 5.55 L 00fault 11quake 22tooth 32boil 40lift 50spires 60divide 69plume
Beyond Zero|noir 6.45 L 00glint 08split 17rift 26hour 36sink 43null 52invert 61repel 70sky`,{flux:"Arcane 07011c a313ff 69fcff",red:"Blood 100110 f11838 ffad7c",force:"Cosmos 000419 3954fb 05ffef",ion:"Lightning 0e002c 744af8 f7fbff",noir:"Shadow 02031d 224a9b 8dfff1",acid:"Poison 091e26 72db26 c6ffb1",amber:"Earth 100920 d85910 ffc935",shrine:"Light 170108 d6a749 fff49e",ember:"Fire 160816 f13808 ffde76",scar:"Shadow 080014 8e1743 f481cd",jade:"Arcane 011a26 00b184 a7ffef",edge:"Metal 050925 83a5dd fbf9ec"},{sink:"gravity well",repel:"repulsion",lens:"lens",split:"fission",spark:"plasma arc",cage:"cage",boil:"boil",fault:"fault",null:"hollow core",tooth:"jaws",cuff:"manacles",grid:"grid",punch:"punch",nail:"nail",ink:"ink blot",sigil:"sigil",sting:"sting",rift:"displacement",eclipse:"eclipse",spine:"spine",veilwall:"wall",divide:"breakup"},"curse","cursed-seals",3501,"Cursed Seals")}var tr=b({key:"curse",label:"Cursed Seals",search:{collection:!0,reference:["Cursed Seals","Dark Sigils · Domains","cursed energy dark domain"],theme:["shadows",0]},catalog:rr,kinds:[k({kind:"curse",search:{taxonomy:{type:"seal",role:"support",archetype:"rune-seal"}},contacts:ee})]});var sr=b({key:"pyre",label:"Pyrokinesis",search:{collection:!0,reference:["Pyrokinesis","Flame · Ignition","pyrokinesis fire flame"],theme:["elements",1]},catalog:na,kinds:[k({kind:"pyre",controls:{measure:"fire"},cueStarts:e=>e.variant>=50&&e.variant<60?[0,.126,.29,.7]:[0,.126,.29,.531],search:{taxonomy:{type:"fire",role:"attack",archetype:"fire-plume"}},contacts:se({hold:!0})})]});var or=b({key:"prism",label:"Neon Geometry",search:{collection:!0,reference:["Neon Geometry","Prisms · Faceted Burst","neon geometry prism"],theme:["elements",2]},catalog:ca,kinds:[k({kind:"prism",search:{taxonomy:{type:"crystal",role:"attack",archetype:"debris-fracture"}},contacts:re((e,a)=>{e.script&&la(e.script,a)})})]});function ir(){return pe(`Rising Breaker|wave 3.65 L 00pool 09river 21crest 35foam 44arc+22 54fin 67spray
Current at My Back|spray 3.04 M 00wisp 14river-17 28rush 42scoop 55ripple 67mist
Waterfall Edge|wave 3.38 L 00rain 12cascade 27reed 38pool 49crest 62foam
Cup of the Spring|spray 3.96 M 00droplet 12ripple 25oar 36lotus 48jet 62mist
Coiled River|wave 3.6 M 00river 14coil 24drain 39hook 51foam 65spray
Azure Fin|ice 2.72 M 00pool 13fin 26line+12 39rush 49slice 66ripple
Steaming Cut|spray 3.02 M 00mist 15oar-23 27wave 37sparkline 48foam 64plume
Twin Harbors|wave 3.44 L 00twin 10oar 20oar+180 33crest 47cross 56ripple 69spray
Wheel of the Deep|wave 4.27 L 00drain 14coil 26halo 37fin 47arc-45 60cascade 71pool
Ocean Floor|spray 4.61 L 00mist 10river 21dome 31press 44quake 56jet 64crest 73foam
Campfire Claw|sun 2.72 M 00glint 15talon 26scorch-12 42cinder 56fan 69plume
Split Torch|sun 3.41 L 00flame 13fork 24mane 37twin 48scorch+25 60spray
Kindling Circle|dawn 3.28 M 00floor 14cinder 28blaze 40lift 50palm 66sun
Flame Gallop|sun 2.96 L 00rush 10mane 26hook 36scorch 52flare 65plume
Hearth Dance|sun 4.31 L 00pool 12flame 26scorch+36 36arc-32 44blaze 56cinder 68mist
Sun Leap|dawn 3.57 L 00scoop 10lift 23rush+32 38sun 51fall 61cinder 72quake
Glowing Trail|sun 3.02 M 00furrow 12rush 27scorch 38line 49flame 62gust
Forge Roar|dawn 3.81 M 00glint 12cinder 28roar 39mane 50fan 62blaze 72spray
Meteor Trace|sun 3.43 L 00sky 12comet 23scorch-43 36quake 48cinder 60spires 71plume
Scarlet Wildfire|ruby 4.57 L 00brush 11scorch 21cross 34blaze 43wings 54mane 65cinder 74mist
Raindrop Dash|volt 2.57 M 00rain 13rush 25sparkline 38dart 49strike 65spray
Cloud Edge|storm 3.62 L 00mist 12rail 24line 36sparkline+25 45fork 59bolt 71roar
Thunder Trident|volt 3.14 M 00tri 14rail 27fork 36strike 51needles 66quake
Lightning in the Sheath|volt 2.34 S 00glint 17line 29sparkline 43rush 59flare 69scar
Tempest Arch|storm 3.47 L 00bolt 13scoop 25sparkline-14 40dome 52rail 64rain
Grass Spark|volt 3.12 M 00fern 12glint 27rail 39furrow 54cinder 64gust
Divided Sky|storm 3.98 L 00sky 12scar 25strike 34cross 45sparkline 57shards 70mist
Return Current|storm 3.28 M 00river 11sparkline 25invert 34rail+180 49hook 62bolt
Silver Lightning Rod|ore 3.65 L 00reed 10lift 24strike 33helix 48bars 60sparkline 70spray
Chain of Sparks|volt 3.74 L 00glint 11rush-18 20rail+26 31zig 43rush+19 51sparkline 62strike 73roar
Moorland Streak|fog 3.19 M 00mist 11drift 26wisp 39silk 51line-15 66gust
Turning Fern|wind 3.61 M 00leaf 11fern 23spiral 33arc 47swarm 58drift 69mist
Wind Wedge|wind 2.74 M 00gust 14rush 24fork 37talon 51fan 65drift
Unseen Step|fog 3.76 M 00floor 10mist 24rush 34veil 44lunar 54wisp 67ripple
Migration Arc|wind 3.92 L 00quill 14swarm 25leaf 37wings 48scoop 61drift 71sky
Cloud Ribbon|fog 4.22 L 00mist 11silk 25braid 38drift 52helix 63dome 72rain
Quiet Circle|wind 4.11 M 00pool 14ripple 26wreath 39leaf 48lasso 60silk 72mist
Swallow Curtain|fog 3.23 M 00veil 14talon 27twin 42wings 51rush+25 67quill
Vertical Squall|wind 3.62 L 00furrow 11jet 21drift+60 36lift 49reed 62gust 72swarm
Silent Eye of the Gale|fog 4.65 L 00drift 12spiral 25eye 38hole 49silk 58invert 69roar
Petals After Rain|peach 3.83 M 00rain 11ripple 23leaf 34petal 49lotus 61gust 73swarm
Bud in a Closed Palm|peach 3.32 S 00palm 15knot 27lotus 37petal 52fan 67glint
Orchid Venom|rose 3.69 M 00thorn 13leaf 26needles 37dart 46petal 58spray 70mist
Fern on Stone|grove 3.85 L 00cliff 12scar 25fern 39lift 50leaf 63scoop 71swarm
Bough Turn|grove 3.14 M 00reed 14fork 23fern 38hook 51arc 65leaf
Late Summer Fragrance|peach 4.13 L 00wisp 13silk 26wreath 37petal 49drift 60sky 69mist
Twilight Sting|rose 2.78 M 00glint 11wings 25rush-29 34needles 44talon 56petal 68veil
Rose Maze|peach 4.4 L 00floor 12thorn 23fern 36spiral 49petal 57cross 70lotus
Green Rain|grove 3.86 M 00leaf 14swarm 25rain 38furrow 50fern 62wreath 73glint
Nectar Trap|rose 4.25 L 00droplet 12petal 24pool 37drain 47thorn 57ribs 69swarm
First Fault|sand 3.32 L 00quake 13furrow 28cliff 42palm 53shards 65plume
Iron Trail|ore 2.75 M 00chain 14rush 27furrow 38line 49sparkline 65scar
Avalanche Edge|ice 3.88 L 00cliff 14flake 27fall 38drift 48shards 59arc 71mist
Broken Looking Glass|ore 3.33 M 00mirror 13talon 29cross 39shards 53lunar 66spray
Dune Wall|sand 4.01 L 00gust 12drift 26cliff 40wave 54scoop 64plume 74mist
Steel Cable Knot|ore 3.67 M 00braid 15knot 24chain 37lasso 49rush 58sparkline 69lock
Precipice Edge|sand 3.47 L 00cliff 13line 24scar 39fall 47furrow 58quake 70shards
Wolf Teeth|ore 3.24 M 00roar 14talon+24 24fork 36hook 52twin 65spray
Snow Shelf|ice 3.63 L 00drift 11furrow 24cliff 34spires 48flake 58shards 68rain
Column of Dust|sand 4.17 L 00floor 12furrow 25plume 36helix 49lift 61drift 72sky
Crescent on Water|dusk 3.96 M 00pool 11lunar 23mirror 37oar 51ripple 62sky 71mist
Sickle Glint|ore 2.49 S 00glint 11hook 24lunar-36 37rush 50line 67spray
Silver Full Moon|ice 4.41 L 00sky 12lunar 24halo 36orb 50cascade 62flake 71mist
Comet Braid|dusk 4.25 L 00quill 12silk 22braid 35comet 48lunar 59shards 70sky
Shadow on the Summit|dusk 4.12 L 00cliff 13veil 25lunar 38fall 50talon 62plume 72mist
New Moon Mirror|dusk 3.59 M 00mirror 14hole 24lunar 39invert 52scar 68glint
Severed Constellation|storm 4.51 L 00sky 13lunar 26cross 37sparkline 49shards 58rail 70spray
Night Under Snow|ice 4.08 L 00mist 12drift 27lunar 41flake 54ripple 67pool
Clock of Clear Skies|dawn 4.56 L 00clock 12lunar 24hour 36silk 48sun 61lift 73sky
Crown Eclipse|dusk 4.9 L 00crown 10halo 25lunar 37veil 47hole 60talon 70roar
Acrobat's Ribbon|peach 3.25 M 00silk 16scoop 27invert 37rush-15 47lasso 63petal
Spinning Whip|ruby 3.47 M 00knot 11silk 24spiral 36hook 51scorch 65scar
Dancing Sleeves|peach 4.45 L 00twin 10silk 23mirror 34wings 45silk+180 58lotus 69petal
Vine Braid|grove 3.96 M 00fern 11braid 23silk 36knot 49leaf 60swarm 71gust
Stream Serpent|spray 3.83 L 00river 13silk 26coil 40dart 51fin 61crest 71foam
Thread of Fire|sun 3.29 M 00glint 13wisp 26silk 37scorch 52cinder 66mist
Wind Beneath the Cloak|wind 3.56 M 00veil 15gust 24silk 39lift 51rush 67drift
Scarlet Knot|ruby 3.84 M 00silk 12lasso 25knot 39palm 50cross 61petal 70spray
Nine Bends|rose 3.49 L 00zig 11silk 26thorn 36chain 48dart 58talon 70swarm
Scarf in a Blizzard|ice 4.38 L 00rain 12silk 26drift 37helix 49flake 62rush 71mist
Rainbow Over the Falls|spray 4.52 L 00cliff 11cascade 23foam 32halo 43lunar 52crest 67spray
Baptism by Lightning|storm 4.19 L 00pool 11ripple 22strike 34jet 47sparkline 57cascade 70mist
Magma River|sun 4.05 L 00furrow 13river 24flame 37crest 47scorch 60cinder 70plume
Water Lily|peach 4.43 L 00pool 10ripple 21leaf 34oar 45lotus 56foam 68petal
Sandstorm|sand 4.65 L 00gust 12furrow 22drift 34helix 46cliff 56talon 67plume
Sunlit Thunder|volt 4.24 L 00sun 12strike 22rail 36mane 48sparkline 59blaze 71roar
Bloom on Ice|ice 4.74 L 00flake 10cliff 23fern 35shards 47petal 57cascade 69mist
Flower in Moonshadow|dusk 4.96 L 00lunar 12veil 24leaf 37lotus 50talon 59petal 71sky
Northern Lights|wind 4.46 L 00sky 11silk 22drift 33wave 44sparkline 57wings 67mist
Forge Awakening|ore 4.51 L 00cliff 12reed 25cinder 37strike 49scorch 59chain 68shards
Great Ocean Arc|wave 5.79 L 00pool 09river 20crest 29coil 38fin 47arc+24 57cascade 68foam 74spray
Day of Burning Skies|sun 5.98 L 00sky 10sun 20mane 31rush 39scorch 49blaze 56wings 68cinder 74plume
Storm Hunter|volt 5.28 L 00rain 10rail 19rush 26strike 35talon 43sparkline 52zig 61bolt 71roar
Flowers on Four Winds|peach 5.72 L 00fern 10leaf 20gust 33silk 42petal 54wings 61drift 70lotus
Ridge of the Earth|sand 5.97 L 00furrow 10quake 21cliff 31spires 41rush 51cross 60shards 71plume
Moon Between Worlds|dusk 6.04 L 00sky 10mirror 19lunar 31drain 41veil 52arc-23 61lunar+170 70spray
White Gorge|ice 5.67 L 00cliff 10cascade 21drift 31flake 42talon 50fall 59shards 70mist
Torn Silk Sky|ruby 5.39 L 00wisp 11silk 20braid 30rush 37sparkline 47scorch 57scar 68petal
Forest Spirit Vortex|grove 5.95 L 00floor 10fern 21leaf 32swarm 41helix 50drift 61wreath 70sky
Breath of First Light|dawn 6.37 L 00glint 09lunar 18lift 28sun 38rush 46mane 56blaze 64sparkline 72wings`,{wave:"Water 02185a 008cd6 bbfff9",ice:"Ice 163a68 55dbfb f7ffff",spray:"Water 09113a 00bba4 cbfff6",fog:"Air 182552 8abee8 f1ffef",peach:"Nature 521049 f16081 ffe3bb",grove:"Nature 11211f 5ab14d ffef7c",sun:"Fire 4a071d ff3706 ffef5f",dawn:"Light 3a0d26 ff8a31 ffffbc",storm:"Lightning 2d1456 8659ff c6ffff",volt:"Lightning 45201c ffa721 fffff7",ore:"Metal 11223d aab9ce fff6dd",dusk:"Shadow 140934 7632b5 f5bbff",sand:"Earth 3d180c c9763a ffd48a",wind:"Air 073234 19d69b ebffcd",rose:"Poison 341441 ae49d9 ffbded",ruby:"Blood 4d0828 e31b38 ffc8ac"},{crest:"breaker",fin:"fin",river:"current",ripple:"ripple",cascade:"cascade",coil:"water coil",oar:"oar",talon:"talons",scorch:"scorch",cinder:"firebrands",blaze:"ring of fire",mane:"mane",rush:"dash",sparkline:"electric edge",strike:"lightning strike",rail:"lightning trail",fern:"fern",petal:"petals",leaf:"leaf",cliff:"cliff",silk:"silk",drift:"drift",lunar:"crescent",furrow:"furrow"},"breath","elemental-swordplay",3801,"Elemental Swordplay")}var nr=b({key:"breath",label:"Elemental Swordplay",search:{collection:!0,reference:["Elemental Swordplay","Fluid Cuts · Forms","swordplay forms water fire"],theme:["blades",1]},catalog:ir,kinds:[k({kind:"breath",controls:{measure:"sweep"},search:{taxonomy:{type:"slash",role:"attack",archetype:"slash-blade"}},contacts:ee})]});function ue(e,a,r,s,o,t){let u=Object.fromEntries(`creep ground veins
lotus energy bloom
stamen luminous filaments
swarm spark swarm
trunk twisted columns
arch ward arch
hanging hanging strands
fern feather fan
jaws snapping jaws
spit debris arc
fall falling seeds
grove rising spires
mushroom cloud bloom
web web
hood dome
lance straight thrust
spray spray
petals falling petals
braid double braid
tide surge
branch branching streams
lattice grid
tether coiled thread
cocoon cocoon
burst detonation
crown spiked crown
bow drawn bow
dart converging darts
shards shard volley
spine rising spikes
sickle crescent
twin twin slashes
coil coil
whip whip
snare closing snare
basket woven cage
inward compression
cut cleave
split rift
spiral spiral
needles needle volley
claw claw marks
crash vertical strike
fork fork
frond spreading fronds
surf breaking wave
wing wingspan
wakes ground wake
bell bell
trident trident
spring jet
shelf shelf
cataract waterfall
rib vault
helix double helix
veil veil
fountain fountain
fan fan
shoal shoal
pool pool
knot knot
auger auger
break breakup
rain rain
twister funnel
fissure fissure
geysers geysers
plates breach
islands levitation
field force field
crush recoil
glass hourglass
dunes dunes
tremor vibration
comet comet
stairs staggered ledges
leaves foliage
plume smoke column
bolt lightning
prism prism
dew dew condensation
funnel mist intake
cap storm front
hail hail
orbit satellite orbit
slug projectile strike
ash ash gust
pressure pressure wave
river river current
flare plasma flare
cross weapon clash
edge blade arc
ward spell shield
drill rush
parry parry
axe axe
wedge ice wedge
sabre running cut
counter riposte
steel steel storm`.split(`
`).map(p=>[p.slice(0,p.indexOf(" ")),p.slice(p.indexOf(" ")+1)])),g=new Set("spit lance dart burst spray shards cut twin sickle whip split needles claw crash wakes fan shoal auger break tremor comet bolt slug pressure flare cross edge drill parry axe sabre counter steel".split(" "));return t.trim().split(`
`).filter(Boolean).map((p,m)=>{let[n,w]=p.split("|"),[y,d,L,...F]=w.split(" "),[P,T]=o[y],C=F.map(G=>{let[,J,V,ne="0",c="1"]=G.match(/^([a-z]+)(\d+)(?:\/(-?\d+))?(?:\/([.\d]+))?$/);return{shape:J,start:+V,angle:ne,scale:c}}),x=C.map(G=>u[G.shape]).join(" → "),B=C.map(({shape:G,start:J,angle:V,scale:ne},c)=>{let f=C[c+1]?.start??100,l=Math.min(100,f+(g.has(G)?23:G==="dew"||G==="funnel"?32:43));return[G,J,l,ne,V].join(":")}).join(" "),H=Math.abs(d);return{id:e+m,cat:a,kind:r,short:n,name:n+" — "+x,colors:T.split(" ").map(G=>"#"+G),mods:[],size:1,energy:1,duration:H,loop:+d<0,variant:m,element:P,scaleTag:H>4.65?"epic":H<3.12?"small":"medium",inspiration:s,cues:B,tilt:+L}})}function lr(){return ue(3901,"high-sorcery","tempest","High Sorcery",{mist:["Water","0a1a39 42b2cf dcfefe"],deep:["Water","081744 3654d3 5be9fc"],jade:["Water","033a42 0da59a bfffde"],ice:["Ice","0e2454 5faaf9 ecffff"],rime:["Ice","261958 9e8eea d5ffff"],sand:["Earth","351620 c76b36 fff0a3"],clay:["Earth","22130e ac5738 ffba72"],ore:["Metal","141c2b 889ab8 ffd180"],ember:["Fire","511212 f65319 ffffac"],sun:["Fire","44121a f59123 fff3bb"],blue:["Fire","200c50 2577ff 9affeb"],ash:["Air","2a1c24 a07a77 ffddb0"],gale:["Air","112247 499cb4 b6ffee"],white:["Air","152d41 92b8cf ffffee"],bolt:["Lightning","160852 5236ec d7f1ff"],spark:["Lightning","422115 eeb844 fffbd4"],iris:["Arcane","210e52 bc4fe5 fff4ad"],leaf:["Nature","173123 51b977 d9ff9e"],dawn:["Light","633044 ff9456 fffbc2"],night:["Shadow","110e24 5746ab f490ce"],venom:["Poison","202712 99bc3c dbff93"],sky:["Cosmos","180c40 4f29c8 80fff7"]},`
Dewshot|mist 3.85 8 dew0 cocoon15/0/.6 slug38/8 spray58
Living Spring|jade -5.8 90 pool0 fountain16 river43
Aquifer Trail|deep 5.2 0 river0 fissure18 spring37 wakes61
Tidal Charge|deep 4.65 12 tide0 dew14 auger34/12 surf54
Captive Drop|mist 3.72 -90 tether0 dew17 snare29 crash49 pool66
Dam Breach|jade 5.5 -4 plates0 river14 tremor35 break51 cataract63
Twin Shore Vortex|deep 5.1 90 wakes0 funnel18 braid32 pressure53 shoal66
Reverse Falls|mist 4.68 90 cataract0 hood24 needles39 cap58
Foam Bloom|jade 4.3 66 pool0 dew19 lotus35 fan50 petals61
Deepwater Chime|deep 5.75 -90 bell0 hanging12 inward28 crash44 burst58 tide67
First Frost|ice 3.7 80 dew0 lattice22 wedge38 fall62
Crystal Denial|rime 4.2 -20 field0 dart17 prism29 split49 shards59
Hail Blades|ice 5.2 -86 cap0 dew12 hail35 steel51 fissure66
Glacier Upended|ice 5.33 97 river0 shelf19 plates38/180 break56 spring68
Frozen Mist Needle|rime 2.96 1 veil0 snare14 lance38 tremor51
Rime Trap|ice 4.15 90 pool0 creep13 jaws33 wedge44 crown60
Glass Thaw|mist 4.94 -90 prism0 glass22 split39 rain56 river65
Bay Freeze|ice 6.1 30 tide0 lattice16 shelf32 spine48 shards68
Icicle Roof|rime -6.75 -90 hood0 hanging19 hail47
Polar Roller|ice 4.91 -9 orbit0 coil14/90 auger39/-9 wedge54 break72
Fired Clay|clay 4.13 90 creep0 funnel15 plume35 plates49 burst67
Stone Round|sand 3.11 20 dunes0 inward12 slug36/20 crush61
Quicksand|sand -5.2 90 dunes0 funnel17 glass37/0/.71
Vein Mining|ore 4.78 60 fissure0 branch17 tremor32 split46 geysers60
Escarpment Shard|clay 4.8 -27 stairs0 islands19 comet39 wedge54 ash67
Stone Rib|sand 5.26 64 plates0 rib16 trident32 shards51 arch65
Mine Siege|ore 5.8 -90 arch0 steel16 drill37/180 crash50 pressure65
Silence Beneath Stone|clay 4.4 90 hood0 snare17 jaws35 fissure59
Golden Canyon Dust|sand -5.37 8 spine0 ash15 swarm35
Wandering Bluff|clay 6.25 90 plates0 islands13 lattice32 tremor46 crush58 dunes71
Ember Scratch|ember 2.95 26 inward0 cut25 flare40 ash56
White Heat Bolt|sun 4.27 0 funnel0 cocoon19 slug36 pressure55 flare66
Furnace Chimney|ember -5.9 90 creep0 plume17 ash45
Blue Fire Tongues|blue 4.02 78 dew0 trident26 whip41/75 flare62
Ignition Trail|sun 3.68 8 fissure0 ash14 lance35 geysers51
Searing Ribs|ember 5.3 90 rib0 inward17 glass32 crash49 crown61
Torch Wake|sun 3.43 33 tether0/125 cut31/2 wakes50 swarm60
Lava Glaze|ember 5.69 90 river0 plates19 tremor35 fissure53 fountain65
Ashland Verge|ash 4.84 -10 ash0 dunes14 fan34 counter47 shards63
Storm Furnace|blue 6.23 90 rain0 funnel18 coil31 bolt46 flare58 cap69
Pressure Tower|white 5.21 90 pool0 funnel13 helix34 cap52 pressure67
Feather Turn|gale 3.03 15 fern0 sickle23 wing43 leaves60
Silence Fracture|white 4.05 0 veil0 split21 inward34 lance52
Gust Trail|gale -4.7 18 ash0 shoal19 leaves38
Jet Deflection|white 3.8 52 river0 parry22 spring42/34 spray58
Air Cushion|gale 4.93 -90 fall0 field19 crash35 pressure50 plume63
Isthmus Wind|white 5.1 5 plates0 ash17 auger33 break55 wing65
Captive Gale|gale 5.17 90 twister0 basket17 snare35 knot49 burst65
Vertical Shear|white 3.82 90 helix0 twin22/90 sabre43/90 needles56
Supercell Rupture|gale 7.3 90 cap0 twister12 tether23 bolt41 split52 spray67 ash74
Dry Storm Roar|spark 5.8 -70 dunes0 ash13 cap29 bolt43/160 fissure58 flare69
Lightning Eye|bolt 4.41 90 orbit0 field15/0/.64 inward28 bolt44 burst56
Charge Network|bolt -5.31 14 branch0 web19 tremor37
Leaping Spark|spark 2.78 17 tremor0 whip24 fork41 swarm61
Parallel Thunder|bolt 5.54 -90 cap0 lattice24 bolt38/180 bolt51/165 pressure66
Water Conductor|bolt 4.76 90 river0 dew17 spring29 bolt43 branch57
Amber Flash|spark 4.64 0 prism0 inward26 lance42 split54 flare68
Faraday Cage|bolt 6.4 120 basket0 lattice16 bolt31/114 arch47 crown63
Arc Shock|spark 4.29 -8 fork0 twin17 tremor35 slug46/-8 spray61
Spire Attraction|bolt 5.36 90 spine0 snare18 steel34 geysers46 bolt61
Seed of Spring|leaf 4.84 90 dew0 fall16 creep28 lotus42 stamen61
Spore Harvest|leaf 5.7 -3 mushroom0 swarm21 inward39 ash58
Root Sap|leaf -6.1 90 river0 trunk14 branch36 hanging52
Venom Breath|venom 4.66 -14 hood0 spit22 tide40 plume59
Vine Weave|leaf 4.28 90 braid0 basket16 snare38 petals57
Bark Scar|leaf 4.46 35 trunk0 cut25 split41 swarm57
Fetid Marsh|venom -5.38 90 pool0 frond19 plume35/0/.64
Forest Grip|leaf 5.04 74 grove0 branch17 jaws35 tether48 spine60
Poison Barb|venom 3.12 5 fern0 dart21 lance38 spit56
Rain Rite|leaf 6.93 -90 dunes0 cap17 rain31 dew46 fountain54 lotus68
Prism Breaker|iris 4.84 15 orbit0 prism18 drill35/15 break51 burst65
Pocket Nebula|sky -6.2 90 orbit0 field17 swarm39 helix51/0/.6
Space Twist|iris 5.33 0 lattice0 knot19 snare36 auger47 split61
Curse Dispersal|dawn 5.17 90 cocoon0 ward19 wing39 pressure54 fall69
Night Hunger|night 4.79 -90 cap0 funnel22 jaws37 inward55
Edge of Radiance|dawn 3.56 30 sabre0 cut21 twin38 flare56
Invisible Seam|iris 4.75 80 web0 split21 braid39 lattice55
Falling Orbit|sky 6.4 -45 islands0 orbit18 comet39 crush56 swarm69
Dream Loop|night -5.42 45 knot0 hanging16 spiral33
Noon Fracture|dawn 5.44 90 glass0 tether21 split35 burst47 wing58 petals70
Underwater Blaze|blue 5.86 90 river0 funnel19 flare32 fountain46 cap59 rain70
Eclipse Fragments|night 5.77 90 field0 orbit12 sickle29 shards44 islands57
Sand Lightning|spark 4.61 85 ash0 twister16 bolt33 prism47 break63
Crystal River|rime 5.62 0 river0 wedge18 lattice31 shoal46 fall64
Vapor Spiral|mist -5.35 90 fountain0 dew14 twister33 plume51
Dome Eruption|sun 4.91 90 hood0 snare21 bolt37 flare51 shards65
Glass Storm|ore 5.78 0 dunes0 ash17 prism32 steel46 auger58
Snow Ash|rime 5.04 -87 plume0 cap19 hail37 ash52 pool68
Spark in the Fumes|venom 4.7 60 plume0 tether15 tremor34/60 burst47 pressure58
Lodestone|ore 5.36 90 islands0 snare16 field31 inward47 needles59
Seven Estuaries|deep 6.47 -90 cap0 cataract13 pool31 fork43 river53 shoal67
Cracking Sky|bolt 6.19 110 cap0 web14 prism27 lance41/110 split55 rain69
Ocean Crater|jade 6.67 -55 tide0 pool12 comet29 pressure46 spray58 funnel71
Red Drought|ember 5.94 90 pool0 dew18 ash33 fissure48 plume64
Gale Elevator|white 5.01 90 wakes0 funnel14 stairs29 islands46 leaves65
Dusk of the Elements|dawn 7.52 -90 grove0 petals13 field24 crash41 pressure52 frond65 swarm76
Glass Needle Valley|ice 6.5 90 cap0 rain16 glass29 wedge41 needles55 steel68
Prison of Time|sky 6.34 0 orbit0 lattice14 glass29 snare44 counter55 break68
Deep Mantle Pulse|clay 7.1 90 creep0 fissure17 tremor30 plates42 geysers55 crush68
Starbirth|sun 7.8 90 ash0 orbit11 inward24 cocoon36 flare48 pressure57 burst68 fall77`)}var ts=ae({quiet:[3902,3909,3911,3917,3929,3961,3962,3963,3965,3966,3970,3974,3977,3985,3996],lead:(e,a,r,s)=>{a.some(([o])=>Na(o))&&r(.43,"blast",s*.36,.21,e.tilt||0)}}),cr=b({key:"tempest",label:"High Sorcery",search:{collection:!0,reference:["High Sorcery","Storms · Elemental Craft","storms elemental magic"],theme:["arcane",2]},catalog:lr,kinds:[k({kind:"tempest",search:{taxonomy:{type:"wind",role:"attack",archetype:"weather-sky"}},contacts:ts})]});var fr=b({key:"psyche",label:"Psychic Force",search:{collection:!0,reference:["Psychic Force","Telekinesis · Pressure","telekinesis psychic force"],theme:["shadows",1]},catalog:da,kinds:[k({kind:"psyche",search:{taxonomy:{type:"shockwave",role:"attack",archetype:"vortex-gravity"}},contacts:re((e,a)=>{e.script&&fa(e.script,a)})})]});function dr(){let e={dusk:["Shadow","04061a 4147ce a8f9ff"],elder:["Shadow","100523 832ec4 b9caff"],deep:["Arcane","070927 155ec6 7efdee"],void:["Cosmos","09031c 4d33bd f2aeff"],fang:["Blood","28041f bc174a ffc088"],steel:["Metal","0f112c 6079ba c6fffb"],rot:["Poison","001725 06a783 d5ff75"],grave:["Earth","21102a a45143 ffcb75"],spark:["Lightning","0b052d 4b44ff 9afffd"],winter:["Ice","0b123a 1f81d5 e2fdff"],flame:["Fire","2d041c dc3346 ffd278"],rotor:["Air","121537 287f98 aeffe8"]},a=["Shadow’s First Breath|dusk 5.2 pitch wisp mask smoke","Crypt Whisper|elder 6.7+ grave smoke eyes rib","Smouldering Battlefield|flame 4.7 fault wisp march embers","Dusk Messenger|dusk 4.3 pitch mask wings comet","Wraith Core|deep 5.8+ smoke rib orb spark","Poisoned Seams|rot 4.9 fissure pitch hands smoke","Watch Awakens|steel 5.2 steps march mask blades","Grave Lights|deep 6.4+ grave lantern wisp flock","Sunless City|void 6.9+ eclipse spire grave smoke","Blood Trace|fang 4.1 claw pitch eyes wolf","Gaping Night|elder 4.7 eyes jaw smoke bite","Pack Call|dusk 5.1 moon eyes wolf march","Buried Hook|grave 3.9 fault claw sickle rib","Glacier Talon|winter 3.6 fissure claw cross arrow","Night Tracker|deep 5.7+ pitch eyes steps flock","Viper Nest|rot 5.6+ nest coils jaw smoke","Raptor Flight|rotor 3.7 void eyes comet claw","Twin Bite|fang 3.2 sickle jaw bite cross","Fangs Beneath the Ice|winter 4.4 basin rib wolf fissure","Deepwater Fiend|elder 5.5 tide coils eyes jaw","Bastion of Seals|deep 6.7+ altar ward mask crown","Thorn Cordon|rot 4.8 fault spire ward chains","Gate for a Night|dusk 6.2+ arch ward lantern rip","Broken Order|spark 4.5 march ward storm cross","Giant’s Cage|steel 5.7 shrine rib chains ward","Cursed Ring|void 5.6+ moon knot ward orb","Red Watch Sigil|fang 4.2 mask ward cross claw","Dawn Trap|grave 3.6 snare steps ward smite","Oathbreaker|elder 4.7 ward shield fissure smoke","Knight’s Trial|steel 5.3 shield duel mask blades","Weight of Heaven|void 5.9 sphere weight fissure pitch","Moon Collision|deep 4.8 moon orb weight spark","Whorl in the Armour|steel 4.2 mask coils weight blades","Gravity Pendulum|elder 6.4+ chains orb hour weight","Vacuum Leap|dusk 3.7 steps rip weight comet","Sealed Sky|spark 5.3 storm ward weight smite","Swallowed Spear|void 3.9 spear weight orb eclipse","Space Bend|void 6.7+ arch coils weight rip","Subterranean Star|grave 4.9 fissure weight star spire","Lunar Well|winter 6.5+ basin pitch orb moon","Crossed Daggers|steel 3.1 mask duel cross spark","Throat Mark|fang 2.9 eyes sickle duel bite","Upwind Cut|rotor 3.4 flock dart duel spiral","Blades Behind the Veil|dusk 3.8 veil smoke duel arrow","Black Knife Flight|elder 3.3 duel dart moon rip","Sickle Underfoot|rot 3.2 snare pitch sickle coils","Wing Piercer|steel 4.3 void dart spear feathers","Blade Wake|deep 3.5 dart fissure blades tide","Thunder Unstitched|spark 3.7 storm duel rip spark","Cut Through the Shroud|winter 3.3 smoke claw veil cross","Restless Mound|grave 6.2+ grave rib lantern hands","Wraith Harvest|elder 5.7 grave sickle march wisp","Bone Path|dusk 5.1 steps rib jaw pitch","Ossuary Gate|steel 6.6+ arch rib mask chains","Poison Bones|rot 4.7 grave coils rib bite","Soul in a Lantern|deep 6.3+ smoke lantern orb nest","Grave Watch|winter 5.8+ grave mask spear veil","Crypt Under Ice|winter 5.4 basin grave spire fissure","Funeral Flame|flame 5.1 grave wisp smite embers","Book of the Dead|elder 7.3+ books lantern ward march","Step Through the Crack|dusk 3.7 fissure steps rip duel","Fog Hunt|rotor 4.4 veil smoke eyes dart","Crystal Bait|winter 3.9 orb snare spire jaw","Bridge Ambush|steel 4.3 steps chains snare spear","Strangler’s Loop|rot 4.7 pitch snare coils hands","Under the Shield|deep 3.8 shield pitch dart claw","Hunter’s Brand|fang 3.5 eyes altar snare bite","Spark Vanish|spark 3.2 mask spark smoke rip","Lightning Net|spark 4.1 snare storm ward chains","Exitless Trap|void 5.3 arch snare weight eclipse","Faceless Parade|dusk 7.3+ pitch march ward smoke","Halberd Charge|steel 4.8 march spear dart spark","Crown of Spears|deep 6.7+ spire march spear crown","Watchtower Siege|grave 5.7 shrine march comet fissure","Rear Guard|winter 5.2 march shield ward arrow","Armoured Wings|steel 5.3 rib mask wings blades","Crypt Archers|elder 4.9 grave bow arrow wisp","Venom Spill|rot 5.5 march fissure pitch coils","Blade Avalanche|winter 4.8 spire blades arrow tide","Assault Throne|fang 5.8 march crown mask duel","Sea of Burning Shade|flame 6.1+ pitch wisp tide embers","Gale in the Abyss|rotor 5.8+ spiral coils smoke feathers","Permafrost|winter 6.5+ fault spire rib veil","Venom Breath|rot 4.9 jaw smoke dart tide","Dark Voltage|spark 4.2 pitch spark storm orb","Fire in the Seam|flame 4.6 fissure wisp rip sun","Stone Hunger|grave 4.9 fault jaw weight bite","Stellar Soot Rain|void 6.2+ sphere lantern smoke arrow","Shackled Thunder|spark 5.4 chains spark spire storm","Red Tides|fang 5.1 tide claw wisp moon","Eclipse Above the Crypt|void 7.2 grave eclipse jaw wisp","Hunger of the Black Crown|elder 6.6 crown mask weight pitch","Last Gate Breach|steel 6.3 arch march duel fissure","Eyes Over the Battlefield|dusk 8.3+ march eyes smoke moon","Giant from the Depths|grave 7.1 fissure hands rib mask","Storm’s Last Breath|spark 6.3 storm orb void spark","Underground Cataclysm|flame 6.5 weight comet spire wisp","Flight of the Dead|deep 7.5 grave lantern wings flock","Rite of Decay|rot 7.3+ altar rib coils eyes","Extinguishing the Firmament|void 8.4 star orb eclipse fissure"],r={pitch:"Ground shadow",wisp:"Ghost flame",mask:"Helmet",smoke:"Smoke",grave:"Gravestones",eyes:"Gaze",rib:"Ribs",march:"March",orb:"Singularity",spark:"Discharge",fissure:"Fissure",lantern:"Lanterns",spire:"Spires",claw:"Claws",jaw:"Jaws",bite:"Bite",coils:"Coils",ward:"Runes",snare:"Snare",duel:"Daggers",weight:"Compression",dart:"Throw",knot:"Knot",fault:"Cracks",embers:"Embers",wings:"Wings",comet:"Comet",hands:"Hands",steps:"Stairs",blades:"Blades",flock:"Flight",eclipse:"Eclipse",wolf:"Fangs",moon:"Moon",sickle:"Sickle",cross:"Slash",arrow:"Arrows",nest:"Cage",void:"Membranes",basin:"Vortex",tide:"Wave",altar:"Seal",crown:"Crown",chains:"Chains",arch:"Gate",rip:"Rift",storm:"Storm",shrine:"Pillars",smite:"Bolt",shield:"Shield",sphere:"Orbit",hour:"Hourglass",spear:"Spear",star:"Star",spiral:"Spiral",veil:"Curtain",feathers:"Feathers",books:"Books",bow:"Bow",sun:"Sun"};return a.map((s,o)=>{let[t,i]=s.split("|"),[u,g,...p]=i.split(" "),[m,n]=e[u],w=parseFloat(g),y=p.map(d=>r[d]).join(" → ");return{id:4101+o,cat:"shadow-monarch",kind:"umbra",short:t,name:y,colors:n.split(" ").map(d=>"#"+d),mods:[],size:1,energy:1,duration:w,loop:g.endsWith("+"),variant:o,element:m,scaleTag:o>=90||w>=5.2?"epic":"medium",inspiration:"Shadow Monarch",score:p}})}var pr=b({key:"umbra",label:"Shadow Monarch",search:{collection:!0,reference:["Shadow Monarch","Shadows · Risen Blades","shadow blades spectral"],theme:["shadows",2]},catalog:dr,kinds:[k({kind:"umbra",cueStarts:()=>[0,.088,.29,.505],search:{taxonomy:{type:"summon",role:"attack",archetype:"aura-trail"}},contacts:te})]});var hr=b({key:"ritual",label:"Grand Rituals",search:{collection:!0,reference:["Grand Rituals","Incantations · Runes","ritual runes incantation"],theme:["arcane",1]},catalog:pa,kinds:[k({kind:"ritual",cueStarts:()=>[0,.185,.387,.627],search:{taxonomy:{type:"seal",role:"support",archetype:"rune-seal"}},contacts:se()})]});function ur(){let e={forge:["Fire","328fe3 ff621c fff19b"],ice:["Ice","ee5528 24b8ed e7feff"],smoke:["Fire","3c7b9b e2361d ffc682"],lava:["Fire","7564f1 fc560e ffe87d"],pearl:["Ice","bf4f87 5ba1ed d3fffb"],winter:["Ice","ffc259 698dff e5fcff"],steel:["Metal","cf8435 7496b6 fffbdb"],silver:["Metal","9853ce 80c7d9 ffffff"],light:["Light","765de0 ffbd44 fff8c2"],sun:["Light","23789d ff8a42 fffeb6"],dusk:["Shadow","d58a48 7140cb f0b0ff"],ruin:["Shadow","ae366f 494bbd b8dfff"],flash:["Lightning","ffd05a 5165ff bbfaff"],arc:["Lightning","9b5bde 24dfd3 fffed3"],wind:["Air","d97755 7ebfc4 fff6d9"],earth:["Earth","61bad2 cc733d fff1ac"],sea:["Water","d5413e 168faf 9ffff2"],iris:["Arcane","f69341 985ce8 ffcaff"],ivy:["Nature","e55495 28b55e e9ffab"],blood:["Blood","83b4da d51c47 ffe49b"],void:["Cosmos","bd489f 6139ce 95fffa"]},a=`Tempering Trial|forge 4.12 27 ls edge0 wedge18 cross33 burst47 steel59
Under Ice|ice 3.79 -13 sr shelf0 sabre16 split34 flare47 hail61
Frost on the Guard|winter 3.42 65 ll dew0 ward17 parry36 shards51
Thermal Divide|forge 4.87 5 ap plume0 wedge14 tremor29 axe42 pressure54 spray64
Thaw Charge|ice 4.1 -22 pb spine0 drill18 flare33 break48 river60
Glacial Guillotine|ice 4.72 -74 ah arch0 hail12 crash29 axe40 fissure53 burst65
Blade Ignition|smoke 2.98 33 fl ash0 cut17 bolt35 flare50
Ice and Coal|forge 4.24 42 th hanging0 steel14 fan33 crush45 plume61
Forge Trap|lava 4.65 -35 ba jaws0 lattice16 parry28 pressure42 basket62
Solstice Collision|winter 5.86 9 lf orbit0 inward14 cross32 flare41 wedge52 rain67
Fencing Master’s Feint|steel 2.71 -9 rr bow0 lance14 parry29 counter43
Second Wrist|silver 2.93 37 dr dart0 twin15 sickle30 lance44/20
Blade from Behind|steel 3.55 160 ds coil0 claw17 sabre35/180 shards53
Fountain Lunge|steel 3.26 5 rp fountain0 drill19 split37 spray51
Overhead Feint|silver 3.93 48 sl edge0 sickle13 twin31/-45 counter47 burst61
Half Circle Step|wind 3.52 23 sr wakes0 sickle17 parry35 wing54
Retreating Slash|steel 3.07 159 sk cut0/145 counter19/180 wakes34 leaves54
Blind Fencing|silver 3.82 17 rf veil0 dart21 lance36 lattice51
Pommel Lock|steel 3.1 68 dd snare0 parry17 jaws34 shards54
Broken Line|steel 4.65 -16 lp stairs0 drill18 tremor31 counter42 break57 pressure69
Miner’s Roller|earth 4.73 55 hb dunes0 coil17/90 axe34 crush45 ash62
Armor Breach|steel 4.16 -33 bp plates0 drill16 split31 shards48 lance60
Weight of the Vault|earth 5.63 -80 ha rib0 tether13 crash31 fissure44 break55 plume69
Avalanche Axe|winter 5.36 -57 ab wedge0 shelf15 axe31 hail48 crush61
Rivet Burst|steel 3.81 10 hl basket0 tremor13 cross32 burst48 steel62
Stone Vise|earth 4.59 -17 bh plates0 snare19 jaws36 crash47 spine61
Foundry Bell|forge 5.12 66 hf bell0 bolt18 trident34 pressure48 flare61
Hammer Aflame|forge 4.54 -88 hh plume0 comet21 crush39 fissure52 geysers64
Split Anvil|lava 5.34 43 ah shelf0 split15 axe31 burst43 ash59
Marching Wall|earth 5.55 3 bp spine0 stairs13 drill28 plates43 pressure58 dunes71
Scorched Rune|iris 4.44 17 lf web0 knot14 cut29 flare42 ash58
School of Reflection|light 3.97 0 rr ward0 dart15 parry29 dart43/180 swarm59
Shield Ricochet|flash 3.55 29 rl field0 lance14 tremor27 bolt40/58 burst59
Radiant Guard|light -5.56 40 ll ward0 wing21 orbit39
Enchanter’s Blades|iris 5.14 -11 ft prism0 tether16 trident28 steel42 counter57 petals70
Edge Enchantment|iris -4.73 33 fk cocoon0 ward19 helix34/26
Open Grimoire|light 4.67 74 lp wing0 lattice17 bolt32 split47 spray62
Fractured Seal|ruin 4.32 12 br ward0 orbit12 claw28 split43 break59
Trial Without Magic|steel 3.9 -35 ld veil0 parry17 sabre32 cross46 crush60
Sword Against Storm|flash 6.43 70 lt cap0 rain13 bolt29/180 ward43 cross51 flare64 shards74
Tidecleaver|sea 4.86 17 st tide0 edge17 split33 wakes45 shoal59
Three Blades Bay|sea 4.92 45 ts pool0 trident16 claw33 spray49 fountain63
Captive Spear|ice 4.27 8 pk dew0 lance19 cocoon31 wedge44 break63
Tidewater Duel|wind 4.78 28 rs river0 frond14 cross31 surf46 leaves59
Storm Shaft|flash 4.11 66 pt twister0 lance18/66 bolt31 trident45 spray61
Abyssal Jab|sea 3.78 -57 pr snare0 lance18/-57 crash32 pressure44 burst58
Copper Beneath the Wave|sun 4.32 -25 tb surf0 hood15 drill31 geysers47 field60
Shattered Pier|sea 5.16 7 at stairs0 cataract13 axe33 split46 tide59
Squall on Steel|wind 4.75 -13 sk ash0 shoal19 sabre33 twin43 wing56
Reef Ring|sea -5.27 31 tt pool0 crown21 orbit39 shoal53
Dagger Under the Rib|blood 2.86 21 dr rib0 dart16 cut31 spit49
Price of Shadow|dusk 4.33 163 kd tether0 snare16 claw31 sickle47 swarm61
Twilight Scar|ruin 3.75 -16 dl veil0 sabre19/165 split35 ash54
Stolen Thrust|blood 3.44 4 dk lance0 snare13 parry26 counter44 pressure59
Crimson Wound|blood 4.29 38 sk cross0 split15 fork32 fountain46 fall63
Nocturnal Order|dusk 5.8 -70 fp arch0 hanging18 steel28 crash42 pressure53 hood66
Silent Executioner|ruin 4.33 -84 ak coil0 sickle16 axe35 crush46 shards59
Last Dodge|wind 2.93 13 ds drill0 edge16 wakes33 leaves48
Veil Ripper|dusk 4.91 -6 kk veil0 jaws17 twin29 split44 spiral59
Hunter’s Oath|blood -5.49 61 dd web0 claw18 field33 swarm55
Hilt Lightning|flash 3.81 6 rl tremor0 tether12 dart28 bolt39/93 parry57
Blade Tension|arc -4.6 37 rr orbit0 cross16 tremor33 bolt46
Conductive Pair|flash 4.63 32 ss braid0 fork16 twin31 bolt42 cross57
Divided Thunder|flash 4.81 -26 ft cap0 trident18 bolt30/180 split43 pressure57
Magnetic Retreat|arc 4.48 146 pb steel0 field19 inward36 drill49/180 fall62
First Thunder|flash 2.83 80 rh lance0/80 bolt17 flare33 pressure49
Spark in the Fissure|arc 4.9 73 hl fissure0 branch13 tremor26 cross37 bolt51 plume64
Double Short|flash 4.45 15 ds dart0 parry12 burst28 twin42 flare58
Arc Between Spears|arc 4.78 6 pp fork0 lance15 tremor29 whip42 spray61
Crown of Thunder|flash 5.94 78 th crown0 field14 orbit28 trident41 bolt54 shards69
Garden Verdict|ivy 4.63 12 kr creep0 frond17 sabre32 jaws47 petals61
Bramble and Silk|ivy 4.71 22 fr braid0 spine17 whip30 parry46 leaves61
Enchanted Leaf|ivy 3.6 -25 sd leaves0 edge17 dart35 swarm51
Petal Blade|pearl 4.54 -9 sf lotus0 petals14 inward26 sabre43 wing58
Living Blade|ivy -6.31 27 kl trunk0 branch16 fern34 swarm47
Freezing Roses|pearl 5.64 72 rp lotus0 dew16 prism31 needles44 hail59
Broken Dance|wind 4.11 38 sr helix0 twin14 parry31 counter45 petals63
Dagger Garden|ivy 5.14 -66 dd grove0 steel17 crown32 jaws45 spray61
Orchard Gale|wind 5.38 5 pa leaves0 twister14 lance34 axe45 crush61
Petals on Steel|pearl 4.13 161 ss petals0 sickle14/180 cross33 counter49/180 fall64
The Space Between|void 5.51 -21 kf knot0 split19 orbit31 sabre44 spiral62
Eclipse Duel|dusk 5.41 37 lb orbit0 field13 sickle29 cross44 flare58
Comet Fang|void 4.98 -44 kp cap0 comet23 claw36 crash48 steel63
Horizon Spear|sun 4.19 0 pr shelf0 dew14 drill33 pressure49 wing61
Against Gravity|void 5.66 88 hp islands0 inward17 axe31 needles44 stairs58 fall71
Star Seam|void 4.89 44 rf lattice0 twin17 knot33 bolt46 swarm64
Dawnbreak Strike|light 4.11 28 lf hood0 cut18 flare33 fan46 spray60
Double Moon|pearl -6.81 31 kk orbit0 sickle19 sickle38/180 dew56
Shattered Hourglass|void 5.8 33 hb glass0 tether13 cross31 split47 shards59 dunes72
Night Breaker|light 6.36 45 bl veil0 field15 axe27 flare41 wing55 pressure67
The Last Tower|steel 5.75 -67 bh stairs0 arch15 crash28 break41 cross53 ash67
Guardian Awakening|light 5.91 37 tt ward0 helix16 trident31 edge44 pressure55 leaves69
War of the Poles|winter 6.28 0 fa wedge0 plume14 lance29 axe41 flare53 hail68
Vanguard|steel 5.14 7 pl plates0 drill15 parry29 counter43 steel58
Storm Legacy|arc 6.44 70 sp rain0 bolt16 fork31 snare44 cut56 shards70
Ash Coronation|smoke 5.83 -51 ak ash0 inward15 axe29 plume43 crown56 swarm70
Timeless Cleave|iris 6.33 37 sr glass0 orbit14 sabre31 field47 split57 petals69
Trial of Three Blades|forge 5.97 14 tf trident0 twin16 ward29 parry43 flare55 pressure68
Winter’s Last Ray|ice 6.14 -37 rp hail0 wedge12 lance29 break41 spray56 wing70
Summit Finale|forge 7.12 25 lb stairs0 edge14 parry26 cross39 flare47 wing55 steel67 burst76`,r=[],s=a.replace(/ ([-\d]+) ([a-z]{2}) /g,(o,t,i)=>(r.push(i)," "+t+" "));return ue(4301,"spellblade-duels","duel","Spellblade Duels",e,s).map((o,t)=>({...o,arms:r[t]}))}var ss=ae({lead:(e,a,r,s)=>r(.444,"impact",s*(/[hab]/.test(e.arms)?.92:.63),.24,e.tilt||0)}),mr=b({key:"duel",label:"Spellblade Duels",search:{collection:!0,reference:["Spellblade Duels","Fencing · Elemental Clashes","fencing duel sword magic"],theme:["blades",2]},catalog:ur,kinds:[k({kind:"duel",search:{taxonomy:{type:"slash",role:"attack",archetype:"slash-blade"}},contacts:ss})]});var os=new Set(["lance","zig","bite","spear","drill","rake","cut","chain","refract"]),is={crater:["quake",1.02,.46],wall:["quake",.81,.36],lava:["blast",.97,.41],cuts:["cut",.67,.22],rift:["cut",.78,.31],cross:["impact",.65,.27],prison:["impact",.58,.25],fence:["impact",.51,.17],wave:["splash",.43,.31],shard:["impact",.44,.24],crown:["impact",.53,.21],net:["impact",.38,.18]};function gr(e){if(e.loop)return[];let a=is[e.impact];if(!a||!os.has(e.flight)&&!["crater","wall","lava","wave","cuts"].includes(e.impact))return[];let[r,s,o]=a,t=e.flight==="rake"?Math.sin(be*15):e.flight==="bite"?-.5:r==="cut"?.86:.08,i=[M(be,r,s,o,t,-.72)];return(e.impact==="wall"||e.impact==="crater")&&e.duration>=4.8&&i.push(M(.65,"wave",s*.41,.33,-t*.4,.66)),i}var ns={lance:{type:"beam",role:"attack",archetype:"beam-ray"},spear:{type:"beam",role:"attack",archetype:"beam-ray"},drill:{type:"beam",role:"attack",archetype:"beam-ray"},refract:{type:"beam",role:"attack",archetype:"beam-ray"},flute:{type:"beam",role:"attack",archetype:"beam-ray"},cut:{type:"slash",role:"attack",archetype:"slash-blade"},rake:{type:"slash",role:"attack",archetype:"slash-blade"},bite:{type:"slash",role:"attack",archetype:"slash-blade"},arc:{type:"slash",role:"attack",archetype:"slash-blade"},rain:{type:"volley",role:"attack",archetype:"projectile-volley"},zig:{type:"lightning",role:"attack",archetype:"lightning-arc"},chain:{type:"seal",role:"support",archetype:"rune-seal"},pendulum:{type:"seal",role:"support",archetype:"rune-seal"},spiral:{type:"aura",role:"support",archetype:"vortex-gravity"},orbit:{type:"aura",role:"support",archetype:"vortex-gravity"},braid:{type:"trail",role:"attack",archetype:"aura-trail"},ribbon:{type:"trail",role:"attack",archetype:"aura-trail"},vein:{type:"growth",role:"environment",archetype:"aura-trail"},arch:{type:"water-flow",role:"environment",archetype:"water-fluid"}};function ls(e){return e.impact==="rift"?{type:"rift",role:"attack",archetype:"vortex-gravity"}:e.impact==="fence"||e.impact==="wall"||e.impact==="prison"?{type:"barrier",role:"defense",archetype:"shield-barrier"}:e.impact==="well"&&e.source==="abyss"?{type:"rift",role:"attack",archetype:"vortex-gravity"}:e.impact==="tree"?{type:"growth",role:"environment",archetype:"aura-trail"}:e.impact==="wave"&&e.source==="tidal"?{type:"water-flow",role:"environment",archetype:"water-fluid"}:ns[e.flight]??{type:"beam",role:"attack",archetype:"beam-ray"}}var br=b({key:"babylon",label:"Astral Arsenal",search:{collection:!0,reference:["Astral Arsenal","Golden Gates · Blade Rain","golden arsenal portals blades"],theme:["sieges",1]},catalog:ha,kinds:[k({kind:"babylon",preview:{delivery:"world"},cueStarts:()=>[0,.18,.526,.8],search:{taxonomy:{type:"beam",role:"attack",archetype:"beam-ray"},classify:ls},contacts:gr,interface:{inputs:{size:{type:"number",min:.4,max:2.4,default:1,bind:["render.params.size"]}},anchors:{origin:[0,0,0],source:[0,2.5,-2],flight:[0,2,0],impact:[0,.4,3],muzzle:[0,2.5,-2],target:[0,.4,3]},events:["contact","impact","blast"],actions:["launch","start","stop"]}})]});var wr=e=>["break","impact"].includes(e.shieldMode)&&e.force>0?[{at:.36,type:"impact",power:.76*e.force,span:.27,x:e.impactX??0,y:e.impactY??0}]:[];var cs=`Sovereign mirror|0|1|0.08|Convex buckler with concentric gold filigree
Dawn crest|1|3|0.22|Crowned kite shield with a central ridge
Last watch|2|0|0.8|A glass wall splits along the impact front
Thousand scales|3|0|0.25|A hemisphere woven from cells of light
Magnetosphere|4|2|0.08|Curved magnetic lines enclose a sphere
Sealed well|5|1|0|Inlaid seals guard a cylindrical tower
Raven wings|6|5|0.22|Twin swept fans with serrated edges
Garden arch|7|4|0.15|A high arch contains an opalescent membrane
Glass phalanx|8|0|0.6|Five interlocked pavises
Glacier curtain|9|4|0.95|Fractured ice spires bear a crushing weight
Observer cage|10|3|0.05|Metallic ribs enclose a hollow core
Sixfold keep|11|0|0.35|Six moving walls protect a central point
Time vault|12|5|0.17|Prismatic edges split light across a cube
Hourglass|13|2|0|A pinched waist concentrates magnetic pulses
Vernal lotus|14|4|0.1|Eight closing petals fold over the sanctuary
Double helix|15|5|0|Two elastic ribbons protect a vertical axis
Atlantean ring|16|2|0|A levitating torus absorbs incoming waves
Three orbits|17|1|0.1|Intersecting hoops form a defensive gyroscope
Vanguard wedge|18|3|0.4|A pointed prow deflects strikes to the sides
Rose window|19|1|0.08|A twelve-lobed stained glass rosette
Breakwater|20|2|0.24|A concave tidal wall divides the surge
Dusk boundary|21|5|0.63|Two opposing crescent blades
Crown of thorns|22|3|0.1|Forward-facing spikes protect the perimeter
Sanctuary|23|1|0.24|Four gold faces meet at the summit of a pyramid
Void diamond|24|5|0.61|Eight crystal facets trap the charge
Storm pavilion|25|2|0.35|A wide canopy flares above a narrow stem
Carapace|26|0|0.15|Overlapping carapace segments unfold along an axis
Silk snare|27|1|1|Radial fractures cross an octagonal web
Light cathedral|28|4|0.18|A sanctuary of six lancet arches
Cyclone arc|29|5|0|A spinning rim crowns a flaring vortex
Titan ribs|30|3|0.59|Arcing ribs form a vaulted tunnel
Endless ribbon|31|4|0|A one-sided ribbon with a Möbius twist
Light shutter|32|3|0.15|Pivoting shutters intercept the wave
Mirror flower|33|5|0.2|Seven mirrors surround a convex central lens
Twin bastion|34|0|0.78|Two concentric domes receive a strike
Avalanche|35|4|0.95|Twelve slanting crystals form a bulwark
Sunshade|36|1|0|Scalloped parasol with a solar crown
Iris shutter|37|3|0.46|Eight shutter leaves surround a narrow aperture
Rolling wave|38|2|0.19|A crest of water curls above the protected zone
Broken sky|39|0|1|Individual shield fragments separate after a direct hit`.trim().split(`
`),fs=["1941b7 36caff d5fdff","923415 ffb434 fff3ca","074760 19d3a6 c5ffff","85151e f76739 fff3ba","2b3c96 87acff eeefff","3a1077 c150ff e2ffff"];function kr(){return cs.map((e,a)=>{let[r,s,o,t,i]=e.split("|"),u=+t<.34;return{id:4501+a,kind:"bastion",cat:"barriers",short:r,name:i,variant:+s,finish:+o,damage:+t,impactX:0,impactY:.04,force:1,colors:fs[o].split(" ").map(g=>"#"+g),shieldMode:"powered",loop:!0,duration:u?6:5.2,shockRadius:1,spall:1,energy:1,size:1,scaleTag:"epic",inspiration:"Barriers",element:["Arcane","Light","Water","Fire","Ice","Shadow"][o],mods:[]}})}var me={powered:"Energy flow",still:"Static",raise:"Build and dissolve",impact:"Hit and recover",break:"Hit and break"};function ds(e,a){Number.isFinite(a.impactZ)&&(e.impactZ=Math.min(12,Math.max(-12,a.impactZ))),e.shieldMode=Object.hasOwn(me,a.shieldMode)?a.shieldMode:"powered",e.loop=!["break","raise"].includes(e.shieldMode),e.shieldMode==="still"&&(e.repeat=!0)}var yr=b({key:"bastion",label:"Barriers",catalog:kr,kinds:[k({kind:"bastion",controls:{rigid:!0,steady:!0,shieldModes:Object.keys(me),title:"Barrier",extraKeys:["impactZ"],parse:ds,fields:[z("shieldMode","Behavior",me),O("Tap the surface to strike it. Drag to move the view."),z("finish","Material",["Hex cells","Seals","Magnetic","Metal","Ice","Prism"]),E("damage"),...Re(e=>["break","impact"].includes(e.shieldMode),E("force"),E("shockRadius"),E("spall"),Fe("impactX","impactY"))]},marks:e=>[[0,"Protective field"],[.36,"Impact"],[.52,"Response"],[.8,e.loop?"Recovery":"Fade-out"]],score:{barrier:!0},search:{families:["bastion"],taxonomy:{type:"barrier",role:"defense",archetype:"shield-barrier"}},contacts:wr,interface:{inputs:{shieldMode:{type:"enum",enum:Object.keys(me),default:"powered",bind:["render.params.shieldMode"]},finish:{type:"integer",min:0,max:5,default:0,bind:["render.params.finish"]},damage:{type:"number",min:0,max:2,default:.5,bind:["render.params.damage"]},strength:{type:"number",min:.1,max:10,default:1,bind:["render.params.strength"]},force:{type:"number",min:.1,max:3,default:1,bind:["render.params.force"]}},anchors:{origin:[0,0,0],impact:[0,1.5,0],ground:[0,0,0]},events:["contact","impact","break"],actions:["impact","break","raise","still","powered"]}})]});function vr(e){switch(e.variant){case 2:return[M(.16,"splash",.48,.37,0,.91)];case 3:return[M(.46,"impact",.61,.27,.39,-.54),M(.745,"quake",1.04,.46,-.15,-1)];case 4:return[M(.107,"splash",.65,.3,0,.93),M(.789,"splash",.32,.29,.12,-.7)];case 5:return[M(.49,"wave",.36,.63,.94,.18),M(.665,"splash",.52,.47,.69,-.74)];case 6:return[M(.48,"cut",.66,.25,.84,.48)];default:return[]}}function Sr(){return[["Throat of the Ocean","Breaking crests spiral down a deep funnel as spray rises from the foam.",8,!0,"03133b 0b9fd1 bffbff"],["Waterspout","A narrow vortex lifts rotating streams of mist from the sea.",6,!0,"041e38 168eae d2ffff"],["Hot Springs","A pressure wave fans a geyser into separate jets. Droplets fall back to the surface.",3.8,!1,"043455 13bad3 f5fbff"],["Glacial Calving","Ice columns rise out of water and split into a cloud of falling crystals.",5.2,!1,"101c4f 5298dd dcfbff"],["Splash Crown","An impact lifts a crown of water that breaks into droplets and concentric waves.",3.2,!1,"042456 148fc5 e7feff"],["Breaking Swell","A curling wave rolls into a hollow barrel. Foam runs down its sloping face.",7,!0,"001c35 03aaac dcfff1"],["Tidal Sabre","A crescent blade of water cuts the air and scatters into a rain of shards.",2.6,!1,"0a1956 258adc c5ffff"],["Cataract","Uneven streams spill over a ledge and fall into clouds of mist.",6,!0,"012b45 189cae f5ffff"]].map(([e,a,r,s,o],t)=>{let i={id:4541+t,cat:"ocean",kind:"tide",short:e,name:a,colors:o.split(" ").map(u=>"#"+u),mods:[],size:1,energy:1,duration:r,loop:s,variant:t,element:t===3?"Ice":"Water",scaleTag:"epic",inspiration:"Ocean"};return t===0&&(i.whirlpoolRig=!0),i})}var Cr=b({key:"tide",label:"Ocean",catalog:Sr,kinds:[k({kind:"tide",controls:{measure:"water"},search:{families:["fluids"],taxonomy:{type:"water-flow",role:"environment",archetype:"water-fluid"}},contacts:vr})]});var xr=b({key:"combinations",label:"Combinations",search:{combined:!0,words:"arrows projectile shield impact barrier"},catalog:Ee});var ps=[["Light","Gold rays carve a solar disc","dawn spreads along the ground",12,.45,.12,8],["Ice","Crystal needles weave a snowflake","ice splinters cut the air",6,.49,.115,8.4],["Lightning","Jagged runes conduct lightning","sparks race along the fault lines",9,.394,.096,6.8],["Shadow","Eclipse rings close around the core","a dark crater consumes the light",7,.466,.15,9.2],["Nature","Luminous petals unfold overhead","the earth scatters a cloud of seeds",8,.426,.16,8.7],["Light","Gothic arches focus the light","a corona rises from the ground",10,.515,.092,8.2],["Fire","Toothed rings heat to white","molten rock erupts from the crater",16,.423,.127,7.4],["Water","Swirling wave crests form a seal","a breaker dissolves into spray",5,.432,.141,7.95]],hs=["A lance pierces the earth","Two blades cross","The helical braid tightens","Pillars of light surround the target","A double strike ruptures the crust"],us=`Judgment from Heaven|1463eb f8a833 fff7ce
Twin solstice|db440e ffc251 c7f9ff
Helix at dawn|ae3242 ff9553 fffbc2
Meridian halo|192bb4 f5b137 fff4ca
Second sun|cf2212 ffb013 fffbd4
Rime column|1048ce 4ad8fb ffffff
Glacier shears|903cec 80e2ff faffff
Heart of permafrost|2546da 7ac3ff f2ffff
Aurora splinters|0679dc 5cf6cb ddffff
Splitting floes|4730c3 7f9dff fdfbff
Wrath of the clouds|6411f5 4cafff d0fcff
Polar short circuit|122bc2 488fff ffd7af
Storm coil|8633d5 9383ff fffad9
Thunder towers|157ea5 48fdfa fffbcc
Thunderclap echo|3447ff ffd257 fffde4
Black meridian|6c0aca ce50ee f9e0ff
Moonless nights|5c0ba3 fc416b ffb6e3
Oblivion spiral|3311a1 c35bff dde2ff
Twilight prison|5349f9 b867ff ece5ff
Hunger of the abyss|4d127e de3159 ffc3f9
Spring spindle|039861 88f254 f8ffd6
Forking roots|12986c d3ec52 fefff4
Star ivy|247ad6 27e5bf dfffea
Comet garden|168758 ffaf82 fff7d7
Two seasons|148d96 83fc80 fbffd1
The great nave|fb7820 f6de88 f5ffff
Stained-glass blades|3153cf ffa877 ffffff
Prayer of light|bc63f5 fba9d5 ffffc8
Heavenly cloisters|7654fc b0cfff fffcdf
Dawn bell|178ccb ffce41 ffefbe
Star forge hammer|b71705 ff701c fffdb3
Smith’s tongs|a2122a fb602e fff2ab
Caldera drill|ae2616 eb9d1c fff5a9
Magma pillars|cd1e04 fa814a fff29b
Heart of the furnace|ba2338 ff5432 ffd891
Skyfall cataract|183dbc 2fcfff ddffff
Colliding currents|1b7abe 6dffdb efffff
Gale vortices|093cd2 5bbdfd ffffff
Tidal cage|105ac9 51fdd1 f6ffff
Second breaker|3a4ab2 2fbded ccf6ff`.trim().split(`
`);function Ar(){return us.map((e,a)=>{let[r,s]=e.split("|"),o=Math.floor(a/5),t=a%5,[i,u,g,p,m,n,w]=ps[o],y=+(m+[0,.02,-.018,.025,-.03][t]).toFixed(3),d=+(y+n+[0,.012,.024,.01,.002][t]).toFixed(3),L=+(d+.07).toFixed(3),F=+(d+.092).toFixed(3),P=+(w+[0,.15,.45,.75,.22][t]).toFixed(2),T=[[0,"Incantation"],[.11,"Closing the seal"],[y*.56,"Convergence"],[y*.87,"Condensation"],[y,"Beam flight"],[d,"Impact"],[L,"Shock wave"],...t===4?[[F,"Second pulse"]]:[],[.82,"Aftermath"]],C=[{at:d,type:o===7?"splash":o===1?"quake":"blast",power:1.55,span:.38,x:0,y:-1},{at:L,type:"wave",power:1.02,span:.53,x:.4,y:.4}];t===4&&C.push({at:F,type:"blast",power:1.12,span:.31,x:.12,y:-1});let x={id:4561+a,kind:"judgment",variant:a,cat:"sky-judgments",short:r,element:i,inspiration:"Sky Judgments",name:u+". "+hs[t]+" and "+g+".",duration:P,loop:!1,size:1,energy:1,scaleTag:"epic",mods:[],colors:s.split(" ").map(B=>"#"+B),phases:T,contacts:C,cine:{rig:"judgment",height:14,launch:y,hit:d,wave:L,echo:F,school:o,form:t,order:p,turn:[0,.9,1.7,-1.36,-.57][t]*Math.PI,angle:a*2.39,lateral:[0,.46,.78,.28,.18][t]+[0,.25,.43,.27,.39,.18,.15,.37][o]}};return a===0&&(x.previewAt=1.18),x})}var Tr=b({key:"judgment",label:"Sky Judgments",search:{fresh:!0},catalog:Ar,kinds:[k({kind:"judgment",controls:{rigid:!0},score:{direct:(e,a,r,s)=>a===1?0:a===5&&s[1]?1:null},search:{tags:"sky judgment heavenly beam incantation spell circle ray charge",taxonomy:{type:"beam",role:"attack",archetype:"beam-ray"}},interface:{anchors:{origin:[0,0,0],muzzle:[0,6,0],impact:[0,0,0]},events:["contact","blast","impact"],actions:["launch","start","stop"]}})]});var ms=[["Heart of the asteroid","A glowing iron core tears through the atmosphere and excavates a crater.",-6,-1.7,0,1,0,0,.92],["Grazing strike","A glancing approach from the right sheds a second mass past the crater.",8,4,0,2,2.8,.03,.77],["Giant clinker","A massive monolith and two fragments hurtle in from the northwest.",-8,-4.1,0,3,2.2,.026,1.22],["Dead vertical","A nearly vertical free fall tears the air over one point.",0,.12,0,1,0,0,1.1],["Caravan of ash","Four falling fragments describe diverging arcs.",5,-5,0,4,3.8,.034,.68],["Comet tear","A frozen nucleus erupts in a ring of needles.",-3,-2.5,0,1,0,0,1],["Three polar nights","Three dry ice fragments detonate in sequence.",6,2,0,3,2.2,.053,.91],["Stratosphere crystal","A narrow spike follows a shell of ice.",.2,3.7,0,2,1.7,0,.76],["Boreal mantle","A green wake rises over five frozen craters.",-7,1.3,0,5,3.6,.02,.87],["White pulse","A near-vertical comet punches out a snow rosette.",.9,.05,0,1,0,0,1.15],["Double perigee","Two entangled orbits cross above the target.",-4,2,8,2,1.8,.045,.78],["Sirius braid","Three large cores pass on steep arcs.",3,-1,12,3,2.5,.034,.66],["Split heavens","Twin shots hit distant points simultaneously.",0,.3,5,2,3.3,0,.96],["Scarlet pursuit","The second meteor pursues the wake of the first.",8,1,14,2,.81,.099,.81],["Little chariot","Four arcing trajectories cut a crescent into the ground.",-5,-2,7,4,3.2,.036,.69],["Vacuum collapse","A dark lens pulls dust into the crater.",-1,0,11,1,0,0,1.12],["Twin singularities","Twin spinning shadows leave violet afterglows.",-6,1,7,2,2.4,.02,.84],["Light bending","A spiralling descent ends in a vortex of dust.",1,1,-17,1,0,0,.81],["Empty triangle","Three lenses compress matter into a narrow zone.",4,-2,13,3,1.7,.04,.74],["Dark cluster","Five spirals descend as a field folds inwards.",-.5,3,-7,5,3,.019,.68],["Shrapnel rain","The core ruptures in flight and peppers a ring with eight fragments.",-4,-2,5,9,3.1,.015,1],["Equatorial furrow","A line of craters cleaves the ground diagonally.",6,2,2,8,4.2,.02,.84],["Ember archipelago","Craters spiral outward from a central impact.",2,-3,9,9,4.5,.018,.96],["Zero hour","A primary strike followed by six simultaneous hits.",0,0,1,7,3,.013,1.22],["Orbital breach","A short sequence of four explosions follows a wide arc.",-8,-3.3,7,4,3.7,.047,.73],["Golden meridian","Twin satellites orbit a glowing boulder.",-4,1,6,3,2,.05,.97],["Heliocentrism","Six bodies enclose the core in a glowing swarm.",4,-2,10,7,3.3,.04,.82],["Copper nebula","Four dust streams braid a cloud of copper fire.",-2,-3,-9,5,2.7,.07,1.12],["Saturn ring","Eight circling satellites land around the central impact.",0,.25,3,9,3.6,.025,1.04],["Near moon","A single companion orbits a meteor on a steep descent.",6,1,-13,2,1.2,.1,.76],["Ion storm","Blue plasma bridges two searing cores.",-6,0,14,2,1.65,.03,.85],["Volta arc","Current leaps across three passing stones.",3,-2,8,3,2.7,.042,.82],["Ball lightning","One magnetic projectile in a corona of discharges.",0,.2,16,1,0,0,.97],["Field cascade","Six charges mark two opposing banks.",-4,-1,-11,6,3.3,.021,.63],["Blue barrage","Four sudden impacts with discharges linking the trails.",8,2,5,4,3.4,.046,.74],["Sun fang","A long point pierces the atmosphere and raises a column of flame.",-3,1,4,1,0,0,.86],["Coronal spears","Three spindles sweep the sky as a fan.",-1,0,7,3,3.8,.05,.75],["Crimson nail","A dense core with an incandescent axis nails the ground.",0,0,2,1,0,0,1.17],["Zenith scratch","Twin needles of flame land far apart in time.",5,2,-9,2,3,.139,.81],["Flare bouquet","Five solar spires trace a ring in the air.",-6,1,8,5,4,.034,.76]],gs=["de2608 ff8c28 fff1ac","0b46b3 52e3fe f5fdff","932128 ff6926 fff899","4e1fbc af5cff e8edff","bd3515 ffac42 fff7df","cc4c0c ffc553 fffccb","2542cb 2dbdff e5fffe","d51903 ff6725 fff5ae"],bs=["","e55523 ff9e44 fcf4ce","","","9b273a ff6540 fff6d9","","","","076575 49ffce ccffff","667bbc bcefff ffffff","","e23d0c ffab28 fff5d7","4952d0 9ef4ff fbf8ff","b5060c fa3d20 fff4c4","","","382b79 6666ea ffb6fc","","","08257a 566cfe 77dffc","","cc3d23 f29d19 ffc7ad","","581bcc f258af fff9ea","","","c35910 ffba21 fffadc","c34825 ec9264 fffad5","","754628 dca858 f9deca","","4660e8 91c6ff edfff9","5436c8 928cff fff7ff","","","","ff8711 fac528 fffff3","900c19 ff3022 ffd479","","ca1f36 fd8b42 fffffe"];function Mr(){return ms.map(([e,a,r,s,o,t,i,u,g],p)=>{let m=Math.floor(p/5),n=[8.6,8.2,9.3,8.7,8.4,9.1,7.8,8.5][m]+[0,.13,.45,-.16,.22][p%5],w=[.23,.212,.2,.26,.23,.22,.21,.24][m],y=[.63,.606,.591,.609,.584,.617,.587,.603][m],d=y+.07,L={rig:"bolide",height:28,launch:w,hit:y,wave:d,count:t,spread:i,pace:u,radius:g,drift:r,curve:s,spin:o},F=[0,w,w+.125,y,d,.84],P=["Orbit","Atmospheric entry",m===4?"Separation":"Ablation","Impact","Shock front","Ash and dust"],T={id:4601+p,kind:"bolide",cat:"meteors",variant:p,short:e,name:a,cine:L,duration:+n.toFixed(2),colors:(bs[p]||gs[m]).split(" ").map(C=>"#"+C),element:["Fire","Ice","Fire","Shadow","Earth","Light","Lightning","Fire"][m],loop:!1,mods:[],size:1,energy:1,inspiration:"Meteors",scaleTag:"epic",phases:F.map((C,x)=>[C,P[x]])};return T.contacts=ua(T).map((C,x)=>({at:C.hit,type:x?"impact":"blast",power:x?.54*C.radius:1.28+.18*g,span:x?.18:.38,x:x?C.sign*.4:-.052*r,y:-.88})),T.contacts.push({at:d,type:m===3?"wave":"quake",power:.58,span:.57,x:.1,y:-.9}),T})}var Lr=b({key:"bolide",label:"Meteors",search:{fresh:!0},catalog:Mr,kinds:[k({kind:"bolide",controls:{rigid:!0},score:{direct:(e,a,r)=>r==="Separation"?"The core breaks into fragments in mid-flight.":null},search:{tags:"meteor meteorite asteroid cosmic orbital descent space comet",taxonomy:{type:"projectile",role:"attack",archetype:"projectile-volley"}}})]});var{sin:U,cos:Rr,PI:Pr,max:ws,min:ks,hypot:Br}=Math,ge=Pr*2,ys=e=>ws(0,ks(1,e)),Qn=(e,a,r)=>{let s=ys((e-a)/(r-a));return s*s*(3-2*s)},S=(e,a,r=0)=>[e,a,r],D=(e=0,a=0)=>S(e,.14,a),Fr=(e,a,r,s=0)=>Array.from({length:e},(o,t)=>S(a*Rr(s+t*ge/e),r,a*U(s+t*ge/e))),ce=(e,a,r=2.86,s=Pr/2)=>Array.from({length:e},(o,t)=>S(a*Rr(s+t*ge/e),r+a*U(s+t*ge/e),.48*U(t*2))),oe=(e,a,r)=>Array.from({length:e},(s,o)=>S(a*(o/(e-1)-.5),r)),ie=[-1,1],Xn=["lance","beam","shell","bolt","hook","shard","arc","vortex"];function jr(e){let a=[],r=[],s=[],o=Math.floor(e/5),t=e%5,i=S(0,2.77),u=S(-4.15,2.31,.21),g=S(4.15,2.31,.21);function p(c,f,l=.75,A=0,R=0){return a.push({kind:c,o:f,r:l,tilt:A,mode:R}),f}function m(c,f,l=1,A="impact",R=[0,-1]){return s.push({at:c,o:f,power:l,type:A,dir:R}),f}function n(c,f,l,A,R="beam",I=0,$r=0,et=0,Se=.46,at=1){let Ce=f[0]-c[0],xe=f[1]-c[1],Ae=Br(Ce,xe)||1;r.push({a:c,b:f,from:l,to:A,kind:R,arc:I,bank:$r,curl:et,width:at}),Se&&m(A,f,Se,f[1]<.3?"quake":"impact",[Ce/Ae,xe/Ae])}let w=(c,f=0,l=.86)=>p("cannon",c,l,f),y=(c,f=0,l=.66)=>p("lens",c,l,f),d=(c,f=.7)=>p("well",c,f),L=(c,f,l=1.03)=>p("gate",c,l,f),F=c=>p("mine",c,.68),P=(c,f,l,A="beam")=>{c.forEach((R,I)=>{I&&n(c[I-1],R,f+(l-f)*(I-1)/(c.length-1),f+(l-f)*I/(c.length-1),A,0,0,0,.53)})},T=i,C=.654,x=.44,B=.225+.014*(e%4);if(o===0){let c=p("wall",S(2.31,2.7),2.26,-.77,t===3?1:0),f=t===2?[w(S(-3.85,4.52),-.33),w(S(-3.85,1.12),.33)]:[w(u,.08,1.14)];if(T=f[0],t===3){x=.39;for(let l=0;l<3;l++)n(u,c,B+.067*l,x+.067*l,"shell",.28+l*.2,(l-1)*.76,0,.54);T=F(D(4.16)),n(c,T,x+.134,C,"shell",.25,0,0,0,1.4)}else{f.forEach((A,R)=>n(A,c,B+R*.025,x,"lance",t===2?R?-.59:.64:.9,1.3,0,.9,1.5));let l=[1,3,1,1,7][t];for(let A=0;A<l;A++){let R=A-(l-1)*.5;t===2&&(T=D(-3.85));let I=t===4&&R!==0?S(-3.8,2.44+R*.68,.55):T;n(c,I,x+.022,C+Math.abs(R)*.016,t===4?"shard":t===1?"arc":"beam",t===1?R*2:t===2?.77:-.54,R*.81+.42,t===0?1:0,R?.28:0,l===1?2:1)}}}else if(o===1){let c=[[u,g],[u,g,S(0,5.46)],[u,g],[S(-3.9,1),S(3.9,4.8)],ce(5,2.54)][t],f=d(i,1);if(t===2){x=.515;for(let l=0;l<2;l++){let A=w([u,g][l]),R=w(S(-A[0]*.78,4.5),l?.5:-.5);n(A,R,B,.405,"beam",0,l?.7:-.7),n(R,f,.411,x,"beam",.28)}}else c.forEach((l,A)=>{w(l,Math.atan2(i[1]-l[1],-l[0]),t===4?.61:.89),n(l,f,B+A*.011,x,"beam",t===3?A?1:-1:0,0,t===4?.74:0,.42,1.25)});if(t===1)for(let l of ce(7,2.12))n(l,i,.47,C,"vortex",.38,1.18,1,0);else T=F(D(t===3?3.9:0)),n(f,T,.509,C,"beam",t===3?1.31:0,1.04,t===4?1.23:0,0,2.45)}else if(o===2)if(C=.705,t===0){let c=oe(5,5.4,.15).map(([f,l])=>F(S(f+1.29,l)));n(w(S(-4.61,.98),.97),c[0],B,x,"shell",3.76),P(c,x,C,"arc"),T=c[4]}else if(t===1||t===4){for(let c of ie){let f=w(S(c*4.44,.95),c>0?2.36:.73),l=F(D(c*(t===4?2.49:-1.98)));if(n(f,l,B,x,"shell",3.31,c*.65),t===1)n(l,D(),x,C,"arc",.73,0,.43);else for(let A=0;A<5;A++)n(l,D(),x+A*.013,C,"vortex",2.4+A*.48,A*.52-.98,0,0)}T=F(D())}else if(t===2){let c=S(0,5.4);n(w(u,1.1),c,B,x,"shell",.91),T=D(),Fr(10,3.55,.18,.27).forEach((f,l)=>n(c,F(f),x,C+(l-5)*.009,"shell",1,0,0,.36)),n(c,T,x+.08,C,"lance",0,0,0,0)}else{let c=w(S(-4.65,1.05),1.16);oe(5,5.6,.15).forEach(([f],l)=>{let A=d(S(f+1,.32+l*.96),.55);n(c,A,B+l*.052,x+(C-x)*l/4,"shell",3.2-.36*l,.1*l),T=A})}else if(o===3)if(C=.704,t===3){let c=y(S(0,5.23));T=F(D());for(let f of ie){let l=y(S(f*3.23,3.61),f*.62);n(c,l,B,x),n(l,T,x,C,"beam",0,0,.53)}}else{let c=ce(5,2.56),f=[[S(-4,1),S(-2.87,4.69),S(0,1.13),S(2.79,4.9),S(4,1.45)],[S(-3,1),S(0,5.18),S(3,1),S(-3,1),i],[...Array.from({length:6},(A,R)=>c[R*2%5]),i],[],[S(-4,1.6),S(-2.86,3.82),S(-.12,2.7),S(2.63,4.51),D(4.1)]][t],l=new Set;for(let A of f)l.has(A.join())||(l.add(A.join()),y(A,A[0]*.16,.65));T=f.at(-1),x=B+(C-B)/(f.length-1),P(f,B,C,"beam")}else if(o===4)if(t===0||t===1){let c=p("wall",S(1.37,2.71),2.29,-.71,1),f=t===0?3:5;for(let l=0;l<f;l++){let A=(l-(f-1)/2)*(t===0?1.46:.79),R=L(S(-3.93,2.71+A),.88,t===0?.81:.61);n(R,t===0?c:S(c[0],2.71+A,0),B+l*.026,x+l*.03,"lance",0,.66,0,.52,1.36)}T=t===0?F(D(4.39)):c,t===0?n(c,T,x+.066,C,"lance",.2,0,0,0,1.58):n(u,c,.487,C,"lance",0,0,0,0,2.65)}else if(t===3){let c=w(S(-4.2,3.32),.11,1.19),f=y(S(1.4,4),-.49,.87);n(c,f,B,x,"lance",.21,0,0,.98,2.46),oe(7,5.71,.19).forEach(([l,A],R)=>{let I=S(l+1.4,A);n(f,I,x+.028,C+.012*Math.abs(R-3),"shard",.64,0,0,.24)}),T=D(1.4)}else{T=t===2?D():S(0,5.1);for(let c of ie){let f=L(S(3.55*c,t===2?4.59:1.04),c*.52,1.22);for(let l=0;l<5;l++){let A=S(f[0]+c*(l-2)*.35,f[1]+(l-2)*.41,.63*U(l));n(A,T,B+l*.043,x+(C-x)*l/4,"lance",.27,c*.46,0,.27,1.21)}}}else if(o===5)if(C=.705,t===0||t===2){let c=oe(5,7.88,3.63).map(([f,l],A)=>d(S(f,l+(t===0?U(A*2.15)*1.4:0)),.54));x=B+.069,P(c,B,B+.276,"arc");for(let f=t===0?4:1;f<=4;f++){let l=F(D(c[f][0]));n(c[f],l,B+f*.069,C-(4-f)*.069,"arc",0,.53,0,.56,1.58),T=l}}else if(t===3){let c=d(i,.95);ce(5,2.41).forEach((f,l)=>{y(f,.42*U(l),.55),n(c,f,B,x,"arc",.31,0,0,.25),n(f,c,x,C,"arc",-.43,.72,1,0)})}else for(let c of ie){let f=[S(0,5.26),S(2.77*c,3.71),S(1.62*c,1.27),t===1?D():D(-c*4.13)];f.forEach((l,A)=>{(A||c<0)&&d(l,.52)}),P(f,B,C,"arc"),x=B+(C-B)/3,T=f.at(-1)}else if(o===6)if(t===0||t===2){let c=L(S(-1.28,1.88),-.71,1.17);n(w(S(-4.52,1.72),.08),c,B,x,"lance",.36),T=F(D(1.72));for(let f of t===0?[0]:[-1,0,1]){let l=L(S(1.62+f*2.47,5.12),f*.49,.99);n(l,T,x+.036,C,"lance",.18,f*.86,0,0,t===0?1.61:1)}}else if(t===3){let c=L(S(-3.35,3.84),.83,1.46),f=L(S(3.35,3.84),-.83,1.46);for(let l=0;l<2;l++)n(c,f,B+l*.151,B+.14+l*.151,"bolt",l?1:-1,1.49,0,.57);x=B+.14,T=F(D()),n(c,T,B+.3,C,"bolt",.35,.97,.56,0,1.83)}else{let c=L(S(0,5.1),0,1);for(let f of ie){let l=L(S(f*3.45,1.64),-f*.71,1.22);n(S(-f*1.41,.38),l,B,x,"bolt",1.64,f*.67),t===1&&(T=D(-f*4.33),n(l,T,x+.03,C,"bolt",1.35,-f*.7))}if(t===4){T=D();for(let[f,l]of oe(5,6.17,.23))n(c,S(f,l),x+.03,C,"lance",.96,0,0,.32,1.48)}else n(c,i,x+.035,C,"arc",0,.65,0,.42)}else{let c=d(i,1.33),f=[7,2,3,4,6][t];if(ce(f,2.46,2.95,t*.66).forEach((l,A)=>{t===4&&y(l,U(A)*.42),n(l,c,B+A*.017,x+.038*A/f,"vortex",.68,1.28,t===0?1.4:.94,.28,1.13)}),t===0&&(T=D(),n(c,T,.52,C,"beam",0,0,0,0,2.81)),t===1||t===2)for(let l of ie)T=S(4.38*l,2.64+(t===1?.3:2.31)*l),n(c,T,.51,C,t===1?"beam":"shard",.21,0,0,.69,2);if(t===3){T=D();for(let[l,A]of oe(9,8,.14))n(c,S(l,A),.52,C+.012*Math.abs(l),"shell",1.04,0,0,.27)}if(t===4){n(S(0,5.91,-.77),c,.499,C,"beam",0,0,.42,0,1.34);for(let l of Fr(10,4,.13))n(c,l,.49,C,"vortex",1.04,0,.5,.26)}}for(let c of s)c.at=Math.round(c.at*1e7)/1e7;let H=(c,f)=>Math.abs(c.at-f.at)<.001&&Br(...c.o.map((l,A)=>l-f.o[A]))<.13;m(C,T,1.42,"blast"),s.sort((c,f)=>c.at-f.at||f.power-c.power);let G=s.filter((c,f)=>!s.slice(0,f).some(l=>H(c,l))),J=C+.078,V=G.map(({at:c,o:f,power:l,type:A,dir:R})=>({at:c,point:f,power:l,type:A,x:R[0],y:R[1],span:l>1?.39:.18}));V.push({at:J,type:"wave",point:T,power:.39,x:0,y:-1,span:.38}),V.sort((c,f)=>c.at-f.at);let ne={rig:"siege",launch:B,hit:C,wave:J,origin:r[0].a,focus:T};return{nodes:a,paths:r,hits:G,contacts:V,cine:ne,hinge:x}}var vs={fire:"Fire 561416 ff5919 fff3a8",ice:"Ice 112c71 40c7ff e3fffe",sun:"Light 512009 ffb538 fff5cf",jade:"Nature 06383d 1be69f e7ffa5",void:"Cosmos 1f0854 885cff 8afffa",rose:"Arcane 581036 fd4683 fff5b4",wave:"Water 143076 119eeb 83fff0",iron:"Metal 213554 79aada ffebaf",ash:"Shadow 431655 b856eb ffc38d",plasma:"Lightning 2a1975 5286ff dbfcff"},Ss=[["Interception","Reflection"],["Convergence","Overload"],["Bombardment","Detonation"],["Bounces","Focus"],["Release","Penetration"],["Arc transfer","Discharge"],["Transit","Exit"],["Infall","Ejection"]],Cs=`sun 6.4|Aegis reversal|A convex aegis turns a lance back on its launcher.
plasma 5.9|Battery splitter|A single pulse rebounds in three arcs at the battery.
rose 6.1|Double guard|Twin volleys meet on the shield before a single counterstrike.
fire 5.7|Broken bulwark|Shots score the ward before a final shell breaks through to the ground.
ice 6.7|Ice fan|A wall freezes at the contact point, then fans out a volley of splinters.
plasma 6.2|Storm pincers|Opposing cannons trap a core and drive it straight down.
fire 5.8|Siege furnace|Three barrels compress a charge that bursts at gun height.
iron 6.6|Fortress scissors|Crossed trails connect lower and upper cannons. Shots return to the axis.
void 6.5|Escape the vise|Two guns trap a sphere before it deflects toward a flank.
jade 6.9|Artillery crown|Five suspended cannons feed a core. A secondary shot spirals down.
fire 6.6|Powder train|A mortar shell starts a five-mine chain reaction across the field.
rose 6.4|Crossfire at the keep|Two opposing barrages join in a central charge.
sun 6.8|Golden umbrella|A shell opens at its apex. Submunitions trace a ring on the ground.
ash 7.1|Rampart staircase|A barrage climbs the levels of a trap and blasts its crown.
wave 6.2|Harbor defense|Shells on both sides raise fountains that converge in the middle.
ice 6.9|Mirror zigzag|A ray skips between four mirrors and burns through the final lens.
sun 6.7|Solar triangle|A ray tours three lenses before bouncing into the triangle.
jade 6.3|Defensive rosette|Five star points route a beam to a central mirror.
rose 6.1|Broken axis|Twin lenses split the shot and cross their fire near the ground.
plasma 6.4|Moat crossing|Tilted gates carry the beam over a moat and direct it downward.
iron 6.5|Spirit stake|Three lances hit a single seal in turn. A breach exposes a second target.
sun 6.4|Pike wall|A vertical rank of spears cuts through a veil and strikes a shield.
ash 6.7|Castle fangs|Two wings of lances descend into one fissure.
ice 6.8|Ballista frost|A giant bolt lodges in a charm and releases smaller blades downward.
jade 6.3|Sylvan trap|Javelins spring from the ground and close above the target.
plasma 6.7|Five conductors|A discharge connects five relays in a wave. The last fires downward.
void 7.1|Tempest knot|Lightning branches down two arms and braids under the junction.
rose 6.2|Fractured crest|A suspended rail feeds four ground strikes.
fire 6.6|Ember cage|Five hooks collect current from the center, then squeeze it back into the core.
wave 6.7|Bay serpents|Twin currents skip between cradles and strike opposite ends.
void 6.4|The far gate|A bolt vanishes into a low gate and falls vertically from the vault.
sun 6.6|Flank exchange|Gates redirect shots toward the opposite flanks.
jade 7.2|Well of arrows|An inlet captures one bolt. Three exits fire a curved volley.
ash 6.9|False loop|A projectile slips through a rift twice. Its third flight ends in a strike.
ice 6.3|Frost spire|Twin low gates take a charge. An upper gate ejects ice lances.
void 7.2|Heart of collapse|Orbiting fragments fall into a dark core. Rebound strikes the ground.
rose 6.9|Rose pulsar|A double spiral feeds opposing jets.
ice 6.5|Shattered orbit|Frozen rings feed the oblique ejection of two ice cores.
fire 7.1|Coronal eruption|Four tongues of flame hit a sun that ejects a molten shower.
sun 7.6|Fall of the citadel|Six beacons collapse into the center. The final shock radiates outward.`.trim().split(`
`);function Dr(){return Cs.map((e,a)=>{let[r,s,o]=e.split("|"),[t,i]=r.split(" "),[u,...g]=vs[t].split(" "),{cine:p,contacts:m,hinge:n}=jr(a),[w,y]=Ss[Math.floor(a/5)],d=[[0,"Deployment"],[p.launch,w],[n,y],[p.hit,"Impact"],[p.wave,"Shock wave"],[.88,"Decay"]];return{id:4641+a,kind:"siege",cat:"sieges",variant:a,short:s,name:o,element:u,colors:g.map(L=>"#"+L),inspiration:"Sieges",scaleTag:"epic",loop:!1,mods:[],shockRadius:1,spall:1,size:1,energy:1,duration:+i,cine:p,contacts:m,phases:d}})}var Wr=b({key:"siege",label:"Sieges",search:{fresh:!0,combined:!0},catalog:Dr,kinds:[k({kind:"siege",controls:{rigid:!0,fields:[E("shockRadius"),E("spall")]},score:{direct:(e,a,r,s)=>a===2?s[1]?1:0:null},search:{tags:"siege defense defence attack barrage shield",taxonomy:{type:"volley",role:"attack",archetype:"projectile-volley"}}})]});var xs=[["Clash of Tides","Surf hits a fire jet, erupting into a fan of scalding steam.",0,2.1,6.4,23,52,61,"13bff5 ff4918 fffadb"],["Rime Channel","Converging currents heave up a comb of ice.",1,.9,5.5,19,46,57,"235dff 10d7a8 cfefff"],["Storm on the Levee","Two swells break into a branching electrical storm.",2,2.8,5.2,28,59,64,"0897ff 947dff f2ffff"],["Solstice Eye","Gold fire winds an oncoming current into a storm column.",3,1.4,6.8,26,48,57,"24d5c9 f7a027 fffaea"],["Crown of Geysers","Two hot springs unfurl a flower of foam.",5,2.45,5.8,21,54,64,"19bed4 fa617c ffe7be"],["Caldera Rupture","Glacial blades pierce a lava bed and erupt from the crater.",1,.48,5.7,23,47,55,"7feeff ff5112 fff9e7"],["Glacial Siphon","An under-ice tremor releases tall plumes of water.",0,.35,5.2,28,56,67,"317fce ff833b e4ffff"],["Aurora in Ash","Ice splinters discharge through hot volcanic dust.",2,1.2,6.1,32,51,59,"41c9ff e63f15 fdf9b4"],["Obsidian Sword","Fire and frost forge diagonal blades of obsidian.",4,1.25,4.7,24,46,58,"61adff cd3307 ffb754"],["Sun Crystal","A refracting crystal condenses inside ruptured magma.",6,.76,6.3,22,57,65,"96f9ff db4313 fff397"],["Giant’s Conductor","Lightning hits a basalt spire and forks through the cracks.",2,1.65,4.5,28,42,49,"6887ff eba862 fcf5ff"],["Peak Crusher","A discharge splits a rocky tooth into smaller columns.",1,2.65,5.7,31,53,62,"af85ff b17b67 fffadb"],["Cyclone Grit","A dust funnel lifts stones loosened by a strike.",3,1.1,5.1,21,44,55,"4acbe1 dc7642 fff7bb"],["Thunder Under the Skin","Crimson arcs scythe across the slope after a strike.",4,1.98,4.9,25,48,54,"f04d71 987a6b ffecb2"],["Mine Collapse","A lightning-struck pillar draws rubble into its collapsing core.",7,2.45,6.4,27,51,60,"4574ff a37e5e fbf6df"],["Fang of Winter","A frost cyclone drives a crown of icicles into the ground.",1,.63,6.6,18,55,66,"befdff 258add ebf3ff"],["Snow Flare","Arcs ignite where two spiralling winds intersect.",2,2.2,5.7,24,50,59,"21c7f5 4549ff efd7ff"],["Northern Needles","Pressurised frost unleashes a crosswind of cutting needles.",4,2.87,5.3,18,49,57,"c4f8ff 566bdb ffecff"],["Pole Star","Compressed snow blooms into six petals.",5,2.59,6.2,19,46,56,"50f3de 3263ee f4ffff"],["Blizzard Prism","Ray-splitting amber crystallises in a whirling blizzard.",6,2.42,6.8,23,53,60,"abe8ff 357ac3 ffca67"],["Monsoon Sickles","Opposing crescents release a plume of water.",0,1.5,4.8,20,45,54,"32d8be 2b84fe ffdf87"],["Split Sky","Crossing cuts tear open the sky with lightning.",2,2.55,4.5,18,46,55,"f24d98 a855fd fff3ff"],["Crimson Typhoon","Two curved blades pull up a vortex of fire.",3,1.1,5.4,25,44,54,"ff3214 f59517 fffcc5"],["Four Winds","Four cutting wakes rebound from a collision of blades.",4,2.4,4.6,17,40,47,"25cfff ff9675 fdf4da"],["Horizon Cut","Twin arcs fold into a dark core that bursts with light.",7,2.84,5.8,23,50,59,"c12488 4348e5 fde9ef"],["Mangrove Well","Interlacing roots draw an eruption of water from the soil.",0,1.46,6.9,22,56,67,"b7ea41 1b9f82 8feaff"],["Glass Thorn","Sap from rising shoots freezes into pointed crystals.",1,1.18,6.2,20,54,62,"40e295 dfed65 ddffff"],["Storm Veins","Vines gather charge and pass it through forked veins.",2,3.18,6.7,18,52,61,"5ec54c 12cdb2 fff774"],["Volcanic Bloom","Flaming shoots unfold a blossom of embers.",5,2.32,7.2,22,53,64,"fb460b eaa329 ffffc1"],["Forest Pearl","Vines cradle a dewdrop that splits light into rays.",6,2.78,6.6,25,55,63,"319849 70ec8a fdeb8e"],["Chalice of Light","Droplets meet at the focus of a lens and jet out in arcs.",0,2.42,6.3,24,51,61,"1ea2f7 f4b632 e3fcff"],["Amethyst Rift","Concentrated rays split a shell of amethyst.",1,1.71,5.7,26,52,59,"8b35e6 ff93b3 d0faff"],["Mirror Storm","Reflections set a column of storm clouds in motion.",3,1.98,6.4,26,55,65,"4e84f7 67fae9 ffdf97"],["Solstice Rosette","Intersecting sunbeams open a golden rosette.",5,2.37,5.8,27,54,64,"f99936 ff5d4e fff6b0"],["Spectral Split","Crystal faces deflect coloured beams outward.",6,2.92,5.4,24,48,55,"ed427b 4bbaf8 fff782"],["Black Spring","Streams tighten their orbit and erupt under pressure.",0,1.8,6.2,20,56,64,"3e27c9 33bec9 e8fcff"],["Star Entanglement","Clashing spirals cast lightning across the orbits.",2,2.82,5.9,22,51,58,"7433f3 ff339d cffeff"],["Pressure Chamber","Collapsing rings channel energy vertically upward.",3,1.9,6.7,25,55,66,"2952cf 23efc7 d8f5ff"],["Pericentre Tear","At its narrowest point the orbit breaks into diagonal cuts.",4,2.53,5.2,19,52,60,"8117df f74146 fffcb8"],["Well of Two Suns","Twin stellar coronas collapse into a singularity and flare again.",7,2.54,7.1,26,54,67,"fe6734 4583fe fff2b5"]],As=["Rising tide","Uplift","Ionisation","Gale","Wind-up","Sprouting","Refraction","Orbit"],Ts=["Fountain","Crystallisation","Discharge","Cyclone","Severance","Bloom","Spectrum","Collapse"];function qr(){return xs.map(([e,a,r,s,o,t,i,u,g],p)=>{let m=Math.floor(p/5),n=t/100,w=i/100,y=u/100,d=[0,s,0],L=[[-5.1,.42,.3],[0,5.76,.18],[.6,6.35,-.3],[-1.95,5.7,0],[-4.7,s,.25],[-1.8,.2,.4],[-4.5,5,.3],[-4.3,s,.4]][m],F=[{at:w,type:["blast","quake","impact","wave","cut","impact","blast","blast"][m],power:[1.07,1.16,.83,.88,.95,.6,.77,.94][m],span:.31,x:m===4?.93:.12,y:m===5?.73:-.86},{at:y,type:["splash","quake","impact","wave","cut","wave","blast","blast"][r],power:[.62,.76,.53,.6,.8,.39,.61,1.06][r],span:r===3?.46:.28,x:r===4?-.85:0,y:.84}];return{id:4681+p,kind:"conflux",cat:"elemental-clashes",short:e,name:a,variant:p,size:1,energy:1,duration:o,loop:!1,scaleTag:"epic",inspiration:"Elemental Clashes",mods:[],element:["Water","Ice","Lightning","Air","Fire","Nature","Light","Cosmos"][m],colors:g.split(" ").map(P=>"#"+P),cine:{rig:"conflux",launch:n,hit:w,wave:y,origin:L,focus:d},contacts:F,phases:[[0,As[m]],[n,"Approach"],[w,"Collision"],[y,Ts[r]],[.845,"Dissipation"]],sourceMotion:m,reaction:r}})}var Gr=b({key:"conflux",label:"Elemental Clashes",search:{fresh:!0,combined:!0},catalog:qr,kinds:[k({kind:"conflux",controls:{rigid:!0},search:{tags:"elemental clashes element clash collision reactions",taxonomy:{type:"explosion",role:"attack",archetype:"burst-explosion"}}})]});var Ms=`Firmament cleaver|An oblique cut splits the sky over a frozen moon.|301769 8f4aff 8cfff9|5.6 25 48 59
Orion's belt|Parallel tears send three cuts through one point.|081c61 008dff fff3ac|5.1 26 52 59
World crossing|Crossed tears open and eject a spark.|54062e ff285e ffeecd|4.7 24 43 53
Storm spectrum|Slender fissures revolve around a shared blade.|1b0c56 ad3eff ffacf1|6.2 32 54 68
Equatorial scar|A long horizontal fault disgorges a heat front.|5d1209 ff5914 fff6b0|4.9 21 41 52
Accretion crown|A plasma belt spirals beyond the event horizon.|4e1405 ff6806 fff4ad|7.5 31 56 70
Gravity tides|Twin shadows collide on decaying orbits.|091246 4a55ff d9f5ff|6.8 23 55 65
Last pulsar|Polar jets erupt from a dying star.|052c5e 09c5f3 ffe3d2|7.1 29 59 71
Orbit jump|Bright currents recoil as tilted disks collide.|510c3a f75791 96ffe4|5.5 28 51 64
Light limit|A falling cloud curls around a black disk.|172255 9a7cef ffd7a6|7.8 36 61 74
Thirteenth hour|The hands meet in a blast and its sparks freeze in place.|51300e f6a542 c3faff|7.4 28 46 72
Second minute|Offset clock faces suspend flying shards.|16375b 40bbf5 ffe3a0|6.5 22 48 66
Contact second|A pendulum cuts the dial just before time stops.|28214c eac1af d1fcff|6.9 27 44 68
Retrograde|Hands running backwards arrest a ring of sparks.|45062c e73957 ffc973|5.9 32 51 73
Eclipse of hours|Three spinning dials collide and freeze moving glass.|100e5a 9b67fa ffc380|8.1 33 53 76
Tunnel threads|Two gates braid threads of light into a knot.|102863 377eff f7a7ff|6.2 32 55 66
Gates of zenith|A vertical discharge connects opposing mouths of a tunnel.|143045 22e1d4 fffcbc|5.4 29 53 64
Twin arc|Pairs of charges race in arcs over an abyss.|672104 fa9f19 ffc7d6|5.9 24 50 62
Serpent route|A ring rises where two twisting paths meet.|092a1f 09de8a fdffb6|6.3 33 58 67
Bridge collapse|The tunnels drift apart after their currents collide.|341357 c534f3 79f9ff|6.6 27 52 64
Abyssal gaze|An eye opens in a star cloud. Its pupil contracts on impact.|591228 f52246 ffc571|6.7 31 57 67
Seer's dream|A golden gaze tilts under the pressure of spirals.|70270b f1a819 fff9d5|7.3 36 61 71
Meridian eye|A vertical cleft focuses rays from both sides.|140946 b03ef6 8dfbf2|5.5 22 45 58
Great watcher|Lesser pupils orbit a central eye.|092336 2ccda1 fbe68a|7.5 24 59 70
Medusa's gaze|Winding beams converge on an ice-blue iris.|102c66 278cff b9f6ff|5.3 34 52 61
Star battery|Three portals fire a salvo into the heart of the formation.|2d064f dc37ff ffe194|5.3 27 51 61
Cross of fire|Four portal cannons close a fiery pincer.|5e1913 fc670f fffdb3|5.6 29 49 58
Needle constellation|Five blue needles pour into a common well.|181556 116dff 98ffda|6.1 30 55 65
Six poles|Six eddies eject projectiles along bent paths.|3e0a37 e84583 b8fff6|6.7 32 57 69
Siege wreath|Seven foci merge inside a single ring.|4e2305 eaa21d fff1da|7.2 33 59 70
Shattered mirror|A monolith splits radially, revealing glints of distant galaxies.|082340 30d2ef ffc7ac|5.6 24 47 61
Midnight triangle|Three sharp edges cross the void and shatter its surface.|1a1954 755aef 7effef|6.8 34 58 69
Astral prison|A cage enclosing a luminous core breaks into glass scales.|0e3827 20d190 fff7b5|5.7 23 50 64
Crown fault|The spires of a crystalline crown turn inward one by one.|552505 f0a03e fff2bb|6.3 31 54 65
Glass rose|A layered mirror flexes and scatters sharp petals.|59082a ff3d6c fcbbff|6.5 27 51 63
Nebula blossom|Streams of light grow around a blossoming rift.|22104e 9948ff ffa070|7.3 35 58 68
Tidal lily|Cold petals curl into a narrow strait of blue light.|063665 00d5fc ffb5f5|6.9 30 56 69
Union of suns|Twin star rosettes fuse in a single flash.|742b0e f97417 fff38b|7.1 36 60 72
Void fern|Emerald shoots curl between collapsing petals.|0c3150 11da83 eeffb2|6.2 31 52 64
Falling star garden|Open blossoms cast streamers beyond the garden.|480652 ff49bc 99fcff|8 36 61 74`.trim().split(`
`),Ls=[["Incision","Blades","Cleave","Breach"],["Lensing","Accretion","Collapse","Jet"],["Dial","Countdown","Time stop","Release"],["Gates","Crossing","Collision","Separation"],["Eyelids","Gaze","Focus","Recoil"],["Portals","Volley","Collision","Wave"],["Mirror","Stress","Fracture","Splinters"],["Sprouting","Petals","Blossom","Dispersal"]];function Er(){return Ms.map((e,a)=>{let[r,s,o,t]=e.split("|"),[i,u,g,p]=t.split(" ").map(Number),m=u/100,n=g/100,w=p/100,y=Math.floor(a/5),d=a%5,L=[0,m,n,w,.866].map((B,H)=>[B,H<4?Ls[y][H]:"Afterglow"]),F=["cut","quake","impact","blast","impact","blast","cut","blast"][y],P=y===3?[0,1.57,.14,.46,-.32][d]:[.86,.48,-.72,1.25,0][d],T=[0,2.7,0],C=[-3.54*Math.cos(P),2.7-2.27*Math.sin(P),.47];if(y===3||y===5){let B=y===3?P+Math.PI:Math.PI*.5;C.splice(0,3,3.35*Math.cos(B),2.7+1.93*Math.sin(B),.4*Math.sin(B*2))}let x=[{at:n,type:F,power:[1.56,1.26,.91,1.17,.82,1.23,1.21,.93][y],span:y===2?.13:.31,x:Math.cos(P),y:Math.sin(P)},{at:w,type:y===2?"blast":"wave",power:y===2?1.14:.64,span:y===2?.33:.47,x:-Math.sin(P),y:.7}];return{id:4721+a,kind:"fracture",cat:"dimensional-fractures",short:r,name:s,variant:a,colors:o.split(" ").map(B=>"#"+B),mods:[],duration:i,loop:!1,size:1,energy:1,scaleTag:"epic",inspiration:"Dimensional Fractures",element:"Arcane",phases:L,contacts:x,cine:{rig:"fracture",launch:m,hit:n,wave:w,origin:C,focus:T}}})}var Ir=b({key:"fracture",label:"Dimensional Fractures",search:{fresh:!0},catalog:Er,kinds:[k({kind:"fracture",controls:{rigid:!0},search:{tags:"spacetime rift dimensional fractures time warp",taxonomy:{type:"rift",role:"attack",archetype:"debris-fracture"}},interface:{anchors:{origin:[0,1.5,0],impact:[0,.4,0]},events:["break","blast"],actions:["start","stop"]}})]});var zr=b({key:"aureole",label:"Light Vaults",search:{fresh:!0},catalog:ma,kinds:[k({kind:"aureole",controls:{rigid:!0,clip:Z(()=>4761)},search:{study:!0,families:["bastion"],tags:"golden dome barrier ward shield runes light sigils",taxonomy:{type:"barrier",role:"defense",archetype:"shield-barrier"}},interface:{anchors:{origin:[0,0,0],impact:[0,1.5,0]},events:["impact","break"],actions:["impact","break","raise","still","powered"]}})]});var Bs=[["Undertow Well","A hollow basin drains into a needle of water. The jet collapses into low radial ripples.","01182e 008ba5 d6ffff",5.8,.17,.48,.56,"Intake","Drawdown","Cavity","Rebound"],["Broadside","A breaking wall travels across the clearing. A hooked crest curls over the bank and throws a fan of spray.","061c3f 0776bc c4edff",4.6,.24,.63,.69,"Gather","Advance","Break","Backwash"],["Fault Spring","Three vents tear open along a buried fault. The floor erupts before the jets fold apart.","041941 3dd9d7 eeffff",4.1,.09,.26,.42,"Tremor","Seep","Rupture","Fountain"],["Tidal Scissors","Two scything currents cross at different heights. A blade of foam cuts down the seam.","071341 377bea dcfaff",5.2,.23,.54,.67,"Parting","Crosscut","Shear","Falls"],["Glass Nautilus","A rising spiral draws a shell in the air. Its spine unrolls and slams into the pool.","061b29 13a184 e3ffed",6.3,.28,.67,.73,"Coil","Unfurl","Shell break","Ripples"],["Rain Harp","A drifting curtain splits into falling cords. A pressure wave races beneath the drops.","181442 786aea e5ecff",5.5,.32,.52,.78,"Mist","Descent","Downpour","Resonance"],["Manta Current","Two translucent wings skim the surface. The tips fold inward and fling the wake backwards.","06253d 26c2de fff9cd",5.9,.16,.58,.64,"Breach","Glide","Dive","Wake"],["Riptide Relay","Three slanted crests rear up from separate pools. The last impact flings a spiral of spray overhead.","04132d 2375ae b3fff1",6.8,.13,.38,.72,"Flood","Race","First crest","Last crest"]];function Hr(){return Bs.map(([e,a,r,s,o,t,i,u,g,p,m],n)=>{let w=[{at:t,type:"splash",power:1.04,span:.38,y:-1},{at:i,type:"wave",power:n===2?1.32:.93,span:.42,y:1}];return n===7&&w.splice(1,0,{at:(t+i)*.5,type:"splash",power:.81,span:.26,y:-1}),{id:4805+n,cat:"water-impacts",kind:"breaker",variant:n+6,short:e,name:a,colors:r.split(" ").map(y=>"#"+y),mods:[],element:"Water",scaleTag:"epic",inspiration:"Water Impacts",loop:!1,duration:s,size:1,energy:1,phases:[[0,u],[o,g],[t,p],[i,m],[i+(1-i)*.61,"Settle"]],contacts:w,cine:{rig:"breaker",launch:o,hit:t,wave:i,origin:[n===1?-2:0,n===5?4.7:2.08,0],focus:[0,n===3?1.76:.86,0]}}})}var Or=Z(()=>4767,e=>e.kind==="current"||e.kind==="breaker"),Vr=b({key:"current",label:"Water Choreography",search:{fresh:!0},catalog:ga,kinds:[k({kind:"current",controls:{measure:"water",clip:Or},search:{study:!0,families:["fluids"],tags:"water ribbons drop whirlpool splash vortex",taxonomy:{type:"water-flow",role:"environment",archetype:"water-fluid"}},interface:{anchors:{origin:[0,0,0],impact:[0,.2,0]},events:["splash","wave"],actions:["start","stop"]}})]}),Nr=b({key:"breaker",label:"Water Impacts",search:{fresh:!0},catalog:Hr,kinds:[k({kind:"breaker",controls:{measure:"water",clip:Or},search:{families:["fluids"],taxonomy:{type:"water-flow",role:"attack",archetype:"water-fluid"}}})]});var Fs=[["Cinder sphere","A black glass shell traps fire while sparks fly from its molten rim.",12.28,"ba0509 ff390c ffc474",!1,[[0,"Ignition"],[.054,"Burst"],[.098,"Heat wave"],[.23,"Plasma flow"],[.88,"Glass erosion"]]],["Noon eclipse","A dark sphere hides a plasma cloud. Prominences rise beyond its edge.",9.2,"b31a05 ff8c1a fff9ba",!0,[[0,"Perigee"],[.25,"Ascent"],[.5,"Apogee"],[.75,"Descent"]]],["Twin white dwarfs","Two ice blue stars follow a tightening mutual orbit.",7.1,"163ec9 259ffe defcff",!1,[[0,"Birth"],[.16,"Binary orbit"],[.62,"Convergence"],[.86,"Burnout"]]],["Heart of collapse","A burning sphere falls, collapses and ejects a ring of embers.",6.4,"790753 ff2753 fff293",!1,[[0,"Expansion"],[.31,"Descent"],[.55,"Compression"],[.64,"Implosion"],[.681,"Recoil"],[.82,"Dust"]]],["Lantern procession","Three green flames lift off the ground in succession.",7.3,"015b68 0dffac f6ffb5",!1,[[0,"Left lantern"],[.14,"Centre"],[.28,"Right lantern"],[.52,"Levitation"],[.82,"Dispersal"]]],["Accretion disc","A flattened trail of incandescent dust wraps around an indigo core.",8.8,"3a17cf 7cb9ff fde0ff",!0,[[0,"Rotation"],[.25,"Bank"],[.5,"Transit"],[.75,"Return"]]],["Windblown flame","Wind bends a pale flame rising from a violet base and carries the curling smoke away.",8.6,"823cae ff8d38 fff0ae",!1,[[0,"Kindling"],[.09,"Flare"],[.27,"Convection"],[.76,"Dying flame"],[.94,"Smoke"]]],["Fire whirl","Twin braids of flame turn around a central axis.",6.4,"b51a0c ff6826 fff899",!0,[[0,"Turn"],[.25,"Twist"],[.5,"Exchange"],[.75,"Return"]]],["Curtain of fire","Flames erupt along a fissure and yield to gusts of wind.",7.7,"d32305 ff781e ffd586",!0,[[0,"Fissure"],[.3,"Flare-up"],[.71,"Flow"]]],["Wisp circle","A turquoise crown burns around a hollow centre.",8.2,"1a248c 13e7b6 c8fff2",!0,[[0,"Wreath"],[.25,"Curl"],[.5,"Pulse"],[.75,"Rotation"]]],["Converging jets","Two narrow jets converge into a white flame.",5.8,"290faf 4070ff f8fbff",!0,[[0,"Inflow"],[.3,"Compression"],[.66,"Pressure rise"]]],["Grassfire","A low front of red flame leaves a trail of charred ground.",5.4,"8b0f09 ff4815 ffd065",!1,[[0,"Spark"],[.09,"Flash"],[.15,"Wave"],[.46,"Spread"],[.78,"Ash"]]]],Rs=[1.93,2.9,2.58,2.42,2.37,2.74,2.46,2.72,2.52,1.43,2.44,2.28],Ps=new Set([2,4,8,11]),js=new Set([5,9]),Kr={0:{Ignition:"A molten rim spreads around the base of the sphere.",Burst:"The hot shell expands in a short burst.","Heat wave":"A wave of heat sweeps over the ground.","Plasma flow":"Plasma swirls beneath the dark glass surface.","Glass erosion":"The shell crumbles and the last embers fade."},6:{Kindling:"A low flame lights the fuel bed.",Flare:"The pale inner flame climbs above a violet base.",Convection:"The wind bends rising gas and carries sparks away.","Dying flame":"The flame shrinks towards the embers.",Smoke:"Thin smoke trails curl away from the last hot spot."},9:{Rotation:"The flames circle back to the starting point."},10:{Compression:"The two jet fronts meet and compress."}};function _r(){return Fs.map(([e,a,r,s,o,t],i)=>{let u=i<6,g=[0,3,11].includes(i),p=i===0?.025:i===11?.055:t[1][0],m=g?t[i===3?3:1][0]:t[2][0],n=g?t[i===3?4:2][0]:Math.min(.94,m+.17),w={rig:"kiln",launch:p,hit:m,wave:n,origin:[0,u?1.7:1.04,0],focus:[0,u?2.16:2.38,0]},y=g?[{at:m,type:"blast",power:i===3?1:i?.38:.62,span:.26,x:0,y:-.88},{at:n,type:"wave",power:i===3?.46:.23,span:.4,x:.14,y:-.78}]:[],d={fire:!u,centre:Rs[i],flat:js.has(i),wide:Ps.has(i),hit:i===3?.93:0,lightY:u?1.72:1.08,lightPower:u?25:16},L={id:4773+i,kind:"kiln",cat:"living-fire",variant:i,short:e,name:a,duration:r,loop:o,colors:s.split(" ").map(F=>"#"+F),element:"Fire",mods:[],size:1,energy:1,scaleTag:u||i===8||i===11?"epic":"medium",inspiration:"Fire & Plasma",keywords:u?"fireball sphere fire orb plasma sun flames ember glow":"fire embers wind smoke wildfire curl campfire hearth flame",phases:t,contacts:y,cine:w,shotProfile:d};return Kr[i]&&(L.note=Kr[i]),L})}var Ds=(e,a,r)=>e.note?.[r],Ur=b({key:"kiln",label:"Living Fire",search:{fresh:!0},catalog:_r,kinds:[k({kind:"kiln",controls:{measure:"fire",clip:Z(e=>e.variant<6?4773:4779)},score:{direct:Ds},search:{study:!0,families:["fire","elements"],tags:"fire smoke embers flame inferno",taxonomy:{type:"fire",role:"ambient",archetype:"fire-plume"},classify:e=>e.variant<6?{type:"aura",role:"ambient",archetype:"vortex-gravity"}:null,words:e=>e.variant<6?"orb sphere":"wind hearth",series:{plasma:e=>e.variant<6,hearth:e=>e.variant>=6}},interface:{anchors:{origin:[0,1.2,0],ground:[0,0,0]},events:["blast"],actions:["start","stop","fade"]}})]});var Ws=(e,a,r)=>e.note?.[r],Jr=b({key:"electric",label:"Electricity",search:{fresh:!0},catalog:ba,kinds:[k({kind:"electric",controls:{measure:"discharge",lead:[z("electricID","Discharge",(e,a)=>Object.fromEntries(a.records.filter(r=>r.kind==="electric").map(r=>[r.id,a.names(r)[0]])),e=>e.id),O((e,a)=>a.names(e)[1]),E("voltage"),E("width"),E("branches")]},score:{direct:Ws},search:{families:["electric"],tags:"electricity thunder lightning current arc bolt discharge",taxonomy:{type:"lightning",role:"attack",archetype:"lightning-arc"}},interface:{anchors:{origin:[0,0,0],target:[0,.4,3],impact:[0,.4,3]},events:["contact","impact"],actions:["start","stop"]}})]});function Zr(){return[{id:4813,cat:"atelier-arcana",kind:"atelier",variant:0,short:"Golden Loom",name:"Six needles stitch a taut corset of golden threads that vibrate in standing-wave harmonics before cinching shut.",inspiration:"Atelier Arcana",element:"Light",scaleTag:"epic",colors:["#2c1808","#e69c24","#fff7d6"],mods:[],size:1,energy:1,weaveSpan:1,harmonicDrive:1,duration:3.6,loop:!1,phases:[[0,"Needle Draw"],[.28,"Harmonic Tension"],[.74,"Seam Snap"],[.9,"Golden Dust"]],contacts:[{at:.32,type:"contact",power:.48,span:.24,x:0,y:1.25,point:[0,1.25,0]},{at:.74,type:"cut",power:.95,span:.22,x:0,y:1.3,point:[0,1.3,0]}],keywords:"loom needle thread stitch seam tailor corset harmonic string gold bind atelier"},{id:4814,cat:"atelier-arcana",kind:"atelier",variant:1,short:"Chronoshatter Astrolabe",name:"Tri-axial armillary rings erupt prismatic time-shards, freeze them motionless in mid-air stasis, and rewind them into the core.",inspiration:"Atelier Arcana",element:"Arcane",scaleTag:"epic",colors:["#0c1a3e","#3da9fc","#ffe7a3"],mods:[],size:1,energy:1,weaveSpan:1,harmonicDrive:1,duration:4.6,loop:!1,phases:[[0,"Clockwork Spin"],[.26,"Temporal Stasis"],[.7,"Reverse Rewind"],[.92,"Core Implosion"]],contacts:[{at:.26,type:"wave",power:.68,span:.36,x:0,y:1.42,point:[0,1.42,0]},{at:.92,type:"blast",power:.92,span:.18,x:0,y:1.42,point:[0,1.42,0]}],keywords:"time clock astrolabe armillary freeze stasis rewind prism glass shard chronos dilation"},{id:4815,cat:"atelier-arcana",kind:"atelier",variant:2,short:"Mycelial Nocturne Bloom",name:"Branching bioluminescent hyphae creep across the soil, sprouting translucent chalices that exhale drifting medusa spores.",inspiration:"Atelier Arcana",element:"Nature",scaleTag:"medium",colors:["#052226","#1be3b2","#ffe89c"],mods:[],size:1,energy:1,weaveSpan:1,harmonicDrive:1,duration:6.4,loop:!0,phases:[[0,"Hyphae Pulse"],[.25,"Chalice Breath"],[.5,"Spore Exhale"],[.75,"Canopy Drift"]],contacts:[],keywords:"mycelium mushroom spore bioluminescent root hyphae forest sanctuary heal jellyfish bloom"},{id:4816,cat:"atelier-arcana",kind:"atelier",variant:3,short:"Ferrofluid Crucible",name:"An obsidian liquid-metal sphere bristles with magnetic spikes over molten fissures before hurling slag and ricocheting forge sparks.",inspiration:"Atelier Arcana",element:"Fire",scaleTag:"epic",colors:["#16080a","#ff4719","#ffe89e"],mods:[],size:1,energy:1,weaveSpan:1,harmonicDrive:1,duration:3.8,loop:!1,phases:[[0,"Dipole Charge"],[.28,"Magnetic Spikes"],[.56,"Slag Eruption"],[.82,"Anvil Ricochet"]],contacts:[{at:.56,type:"blast",power:1,span:.3,x:0,y:.2,point:[0,.2,0]}],keywords:"ferrofluid liquid metal magnetic obsidian magma forge anvil slag ricochet iron crucible"}]}var Yr=b({key:"atelier",label:"Atelier Arcana",search:{fresh:!0},catalog:Zr,kinds:[k({kind:"atelier",params:{variant:{type:"integer",minimum:0,maximum:3,default:0,description:"Signature Arcana study variant."},weaveSpan:{type:"number",minimum:.4,maximum:2.2,default:1,description:"Spatial radius multiplier across rings, roots, or cage."},harmonicDrive:{type:"number",minimum:.3,maximum:2.5,default:1,description:"Harmonic oscillation, pulse rate, or magnetic spike gain."},contacts:{type:"array",description:"Authored physical contact cues."}},controls:{measure:"field",lead:[z("atelierID","Study",(e,a)=>Object.fromEntries(a.records.filter(r=>r.kind==="atelier").map(r=>[r.id,a.names(r)[0]])),e=>e.id),O((e,a)=>a.names(e)[1])]},loopMarks:!1,search:{families:["spells","elements"],tags:"atelier loom thread needle time astrolabe stasis mycelium spore bioluminescent ferrofluid magnetic forge",taxonomy:{type:"seal",role:"attack",archetype:"rune-seal"}},interface:{inputs:{weaveSpan:{type:"number",min:.4,max:2.2,default:1,bind:["render.params.weaveSpan"]},harmonicDrive:{type:"number",min:.3,max:2.5,default:1,bind:["render.params.harmonicDrive"]}},anchors:{origin:[0,0,0],core:[0,1.4,0],impact:[0,.1,0]},events:["contact","cut","wave","blast"],actions:["start","stop","fade"]}})]});var qs=[[4817,"Fire Sweep","Fire","8d1630 ff641d fff1a6","A curved sheet of flame sheds embers as it curls away from the ignition point.",[[0,"Ignition"],[.16,"Sweep"],[.49,"Breakaway"],[.74,"Cinders"]]],[4818,"Ice Ridge","Ice","145493 42cfff e4feff","A running fracture drives successive faceted spires up through the floor.",[[0,"Crack"],[.14,"Rise"],[.47,"Crest"],[.62,"Shatter"]],.14],[4819,"Kitsunebi","Arcane","38218e 18aeff b4fffa","Fox fire tails unfold in a fan before striking the same point.",[[0,"Kindle"],[.18,"Fan"],[.49,"Convergence"],[.68,"Sparks"]]],[4820,"Akai Ito","Arcane","550d38 f22a4d ffd2a8","Scarlet threads wrap a suspended core, tighten and spring apart.",[[0,"Thread"],[.22,"Weave"],[.47,"Tension"],[.64,"Release"]]],[4821,"Tsukuyomi","Arcane","322475 9692ff fff3d8","A slanting cut parts a textured moon and reveals its inner faces.",[[0,"Moonrise"],[.36,"Suspension"],[.56,"Cut"],[.68,"Separation"]]],[4822,"Ryūmon","Water","06444e 24c596 ffe391","A horned river dragon turns through a climbing spiral, its tail tracing the dive.",[[0,"Breach"],[.2,"Spiral"],[.48,"Turn"],[.69,"Dive"]]],[4823,"Kintsugi Quake","Earth","48292d ef8d20 fff393","Veins of gold split the ground and illuminate the broken edges of lifted slabs.",[[0,"Fracture"],[.18,"Uplift"],[.44,"Suspension"],[.63,"Fall"]],.18],[4824,"Hoshi Fall","Arcane","32195f a348ff fff0fe","A falling star strikes the ground, lifting a broken rim of stone around the crater.",[[0,"Approach"],[.26,"Contact"],[.28,"Aftershock"]],.26],[4825,"Koi Ascension","Water","006977 ff6548 fff4de","Two koi gather speed, leap in sequence and bank back into intersecting wakes.",[[0,"Ripples"],[.15,"Breach"],[.43,"Crest"],[.65,"Descent"]]]];function Gs(){return qs.map(([e,a,r,s,o,t,i],u)=>({id:e,kind:"legends",cat:"arcane-forms",short:a,name:o,duration:3,variant:u,loop:!1,colors:s.split(" ").map(g=>"#"+g),element:r,energy:1,size:1,scaleTag:"epic",inspiration:"Arcane Forms",mods:[],keywords:"arcane legends spell "+r,phases:t,contacts:i?[{at:i,type:"impact",point:[0,u===7?.07:0,0],x:0,y:-.9,power:u===7?1:.6,span:.24}]:[],...u===7?{impactBlur:1,holdMs:135}:{}}))}var Qr=b({key:"legends",label:"Arcane Forms",search:{fresh:!0},catalog:Gs,kinds:[k({kind:"legends",controls:{measure:"spell",clip:[z("studyClipID","Spell",(e,a)=>Object.fromEntries(a.records.filter(r=>r.kind===e.kind).map(r=>[r.id,r.short])),e=>e.id),O(e=>e.name)]},search:{families:["spells"],tags:"arcane legends magic cast",taxonomy:{role:"attack"}},interface:{anchors:{origin:[0,0,0],impact:[0,0,0]},events:["impact"],actions:["start","stop"]}})]});var Xr=[Oa,Va,Ka,Ua,Za,Qa,$a,ar,tr,sr,or,nr,cr,fr,pr,hr,mr,br,yr,Cr,xr,Tr,Lr,Wr,Gr,Ir,zr,Vr,Ur,Jr,Nr,Yr,Qr,wa];Te(...Ia,...Xr);export{ys as a,Qn as b,Xn as c,jr as d};
