/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{b as po}from"./chunk-CFP5CYJC.js";import{a as vo}from"./chunk-EBVVJZJG.js";import{n as yo}from"./chunk-WCF6RCN4.js";import*as h from"three";function Fo(oo,v,eo,{windows:wo,motif:to,domain:$=!1,water:io=!1,main:R=!1}={}){let{sin:n,cos:a,PI:g,abs:D,pow:ko,min:lo,max:N,floor:ro,hypot:zo}=Math,b=2*g,ho=v.style==="cinematic",Mo=v.style==="natural",no=v.style==="toon",qo=$?1:io?2:0,H=v.colors.map(e=>new h.Color(e)),j=e=>({value:e}),To=no?3:ho?0:Mo?1:2,I={lo:j(H[0]),mid:j(H[1]),hi:j(H[2]),age:j(0),time:j(0),wind:j(new h.Vector2),power:j(v.turbulence??1),mode:j(To),theme:j(qo)},c=vo(v.seed??v.id),f=()=>c()*2-1,Vo=c()*b,E=v.scaleTag==="small"?.81:v.scaleTag==="medium"?.924:1,so=[1,.82,.59,.39][v.lod]??1,No=N(.34,so*(no?.91:1)*(v.quality==="ultra"?1.12:1)),G=(v.density??1)*(v.quality==="eco"?.65:1),A={position:[],pathN:[],record:[],tint:[]},co=[],F={position:[],flight:[],trail:[],parcel:[]},ao=[],P=0,p=1,U=1,X=0,W=([e,o,t=0])=>[(e*U-o*X)*E,N(.04,2.46+(e*X+o*U)*E),t*E];function V(e,o,t,i,l,r,s=1){let x=F.position.length/3,u=c();for(let y=0;y<4;y++)F.position.push(...e),F.flight.push(...o,t),F.trail.push(y%2*2-1,y>1?1:-1,i,l),F.parcel.push(u,r,s);ao.push(x,x+1,x+2,x+2,x+1,x+3)}function T(e,o=1,t=.36,i=1){let l=W(e),r=P+t*p;V(l,[0,0,0],r-.055*p,.55*p,o,i),i===1&&V(l,[0,0,0],r-.055*p,.38*p,o*1.76,6)}function _(e,o=58,t=0,i=.33,l=1.6){let r=W(e),s=P+i*p,x=N(3,ro(o*G));for(let u=0;u<x;u++){let y=c()*b,M=(.27+.94*c())*l,C=[M*a(y),M*n(y)*(t===2?.52:1)+(t===2?1.26:0),M*f()];V(r,C,s+p*c()*.19,p*(.38+.53*c()),t===3?.17+c()*.34:t===2?.035+.071*c():.008+.017*c(),t,c())}}function d(e,o=.2,t=0,i=0,l=46,r=0,s=1){let x=o>.195&&l>=22&&!$?1.31:1,u=N(l>=36?16:3,Math.ceil(No*l*x)),y=A.position.length/3,M=Array.from({length:u+1},(q,O)=>W(e(O/u))),C=c(),uo=P+i*p,J=N(.08,p*(1-i*.55)),_o=G*.008/x*(.56+lo(2,o*7)),K=c();for(let q=0;q<=u;q++){let O=M[N(0,q-1)],xo=M[q],L=M[lo(u,q+1)],go=q/u,Q=L[0]-O[0],Y=L[1]-O[1],Z=L[2]-O[2],S=1/N(1e-4,zo(Q,Y,Z));for(let z of[-1,1])A.position.push(...xo),A.pathN.push(Q*S,Y*S,Z*S,o*z*E),A.record.push(go,uo,J,C),A.tint.push(t,r,s*(v.glintScale??1));if(q<u){let z=y+q*2;co.push(z,z+1,z+2,z+2,z+1,z+3)}if(K+=_o*(.67+1/S*12)*18,K>=1){K-=1;let z=c()*.75+.18,Po=[S*Q*z+f()*.44,S*Y*z+f()*.46+.17,S*Z*z+f()*.51],bo=io&&v.element==="Water"&&q%2===0?4:$&&q%5===0?2:0;V(xo,Po,uo+J*(.04+go*.42),J*(.26+c()*.43),(.008+.019*c())*(bo===2?2.45:1),bo,c())}}}let m=(e,o,t=.09,i=1,l=0,r=0)=>d(s=>[e[0]+(o[0]-e[0])*s,e[1]+(o[1]-e[1])*s+r*n(s*g),e[2]+(o[2]-e[2])*s],t,i,l,12),w=(e,o,t,i=.088,l=1,r=0,s=0,x=0,u=0,y=0)=>d(M=>{let C=y+M*b;return[s+e*a(C),x+o*n(C),t+u*n(C)]},i,l,r,66,.08),k=(e,o)=>{for(let t=0;t<e;t++)o(b*t/e,t)},B=(e,o,t,i=.08,l=1)=>k(e,(r,s)=>{let x=u=>[o*n(u),o*a(u),.32*n(2*u)];m(x(r),x(r+b/e),i,l,t+s*.13/e)});function jo(e){switch(e){case"arc":case"scoop":case"hook":case"bell":{let o=e==="scoop"?-1:1,t=e==="arc"?-.42:e==="bell"?.43:e==="hook"?2.17:1.04,i=e==="arc"?3.76:e==="hook"?5.15:e==="bell"?2.5:3.37,l=(r,s)=>{let x=t+i*r,u=(e==="hook"?3-1.9*r:3.14)+s*.16;return[o*u*a(x),o*(1.85+s*.18)*n(x)-.36*o,-1.13+2.55*r+.27*s]};d(r=>l(r,0),e==="hook"?.43:.62,0,0,73,-.28);for(let r of[1,-1,2])d(s=>l(s,r),r===1?.061:.028,1,.05*D(r),62);if(T(l(.68,0),.81,.36),R)for(let r=0;r<4;r++)d(s=>{let[x,u,y]=l(s,-1.7-r*.59);return[x+.18*n(12*s+r),u+.24*a(7*s+r),y-.48]},.051,r%2,.11+r*.05,53,-.29,.57);break}case"line":case"slice":case"dart":case"fall":case"reed":{let o=e==="fall"||e==="reed",t=e==="fall"?-1:1,i=o?[.35,-t*2.39,-1.14]:[-3.73,-.25,-.68],l=o?[-.15,t*2.75,.95]:[3.63,.37,.52];m(i,l,e==="line"?.058:e==="dart"?.18:e==="slice"?.34:.27,0,0,o?0:-.16);for(let s=0;s<4;s++)m([i[0]+f()*.3,i[1]+f()*.47,i[2]+f()*.68],l,.025,1,.05*s,f()*.28);e==="dart"&&_([1.98,.25,.3],63,0,.4),e==="fall"&&_(l,72,2,.48);break}case"twin":case"cross":case"fork":{for(let o of[-1,1]){let t=e==="fork"?[0,0,0]:[o*2.89,e==="cross"?2.2:-1.6,-1],i=[(e==="cross"?-1:1)*o*2.6,e==="cross"?-2.17:1.91,.7];d(l=>[t[0]+(i[0]-t[0])*l-o*n(g*l)*(e==="twin"?2.27:.66),t[1]+(i[1]-t[1])*l,2*l-.86],.31,0,o===1?.19:0)}T([0,.05,.31],1.7);break}case"tri":case"polygon":case"square":case"seal":{let o=e==="tri"?3:e==="square"?4:e==="polygon"?7:6;B(o,2.27,0,.12),B(o,2.01,.07,.042),e==="seal"&&(w(1.7,1.7,0,.061),B(3,1.35,.17,.13,0),k(28,t=>m([1.84*a(t),1.84*n(t),0],[2.12*a(t),2.12*n(t),0],.024,1,.25)));break}case"shoal":for(let o=0;o<6;o++)d(t=>[3.51*t-1.76,.45*n(t*6+o*.36)-1.04+o*.28,.84+.16*n(g*t)],.092,o%2,.019*o,51,.068,.59);break;case"box":{for(let o of[-1.23,1.23])k(4,(t,i)=>{let l=r=>[2.26*a(r+.785),2.26*n(r+.785),o];if(m(l(t),l(t+g/2),.086,1,.05*i),o<0){let r=l(t);m(r,[r[0],r[1],-o],.126,0,.19)}});break}case"floor":case"pool":case"waves":case"press":case"lift":case"roar":case"invert":{let o=e==="floor"?2:e==="pool"?6:e==="roar"?4:5;for(let t=0;t<o;t++){let i=t/o,l=e==="invert"?2.76-i*2.43:e==="pool"?1.36+i*1.05:e==="floor"?2.9-i*.88:1+2.39*i;if(e==="invert"||e==="waves")w(l,l*.75,0,.112-i*.08,1,.36*i,0,0,.93,t);else{let r=e==="press"?2.36-i*5.2:e==="lift"?i*5.6-2.22:e==="roar"?-.52-.6*i:-2.34+.1*i;w(l,.073+i*.13,0,.082+i*.13,e==="pool"?2:t%2,.36*i,0,r,l*.84,t)}}e==="roar"&&_([0,-.64,0],120,0,.28,3.8);break}case"arcane":case"dome":case"ribs":case"gate":case"bars":case"veil":{if(e==="dome")k(12,(o,t)=>d(i=>[2.43*a(o)*n(i*g/2),2.1*a(i*g/2)*2-2.26,2.43*n(o)*n(i*g/2)],.077,t%2,t*.012));else if(e==="gate"){for(let o of[-1,1])m([o*2,-2.36,0],[o*2,2.3,-.48],.36,0),m([o*1.74,-2.36,.1],[o*1.74,2.26,-.33],.069,1,.09);m([-2.83,2.06,0],[2.83,2.06,0],.21,0,.27,-.29),m([2.6,1.42,0],[-2.6,1.42,0],.095,1,.31)}else if(e==="ribs")for(let o=0;o<5;o++)for(let t of[-1,1])d(i=>[t*(.14+(2.5-.19*o)*n(i*g*.93)),o*.61-1.42-.86*i,-1.2+2.4*i],.178,0,.048*o);else{let o=e==="bars"?8:18;for(let t=0;t<o;t++){let i=5*(t/(o-1)-.5);e==="bars"?m([i,-2.24,0],[i,2.14,-.38],.115,1,t*.027):d(l=>[i+.34*n(l*7+t*.31),2.37-l*4.68,.78*n(i*1.8+l*4)],.18,2,.23*c())}}break}case"clock":case"halo":case"eye":case"mirror":case"orb":case"hole":case"palm":{if(e==="mirror")for(let o of[-1,1])w(1.33,1.57,.14,.155,0,o>0?.12:0,1.51*o,.13*o,o*.72),w(1.44,1.76,.04,.039,1,.06,1.51*o,.13*o,o*.72);else if(e==="eye"){for(let o of[-1,1])d(t=>[6*t-3,o*1.41*n(t*g),.45*a(g*t)],.19,0);w(.91,.91,0,.13,1,.08),w(.28,.65,.15,.25,2,.16)}else if(e==="orb"||e==="hole"){let o=e==="hole";for(let t=0;t<8;t++){let i=t/8*g;d(l=>[n(l*b)*a(i)*1.44,a(l*b)*1.46,n(i)*n(l*b)*1.44],o?.47:.087,o?2:1,t*.023,60)}w(1.66,1.66,.35,.089,1,.13),T([0,0,0],2.42,.27,o?5:1)}else{let o=e==="palm"?1.12:2.06;w(o,o,0,.178,0),w(o+.24,o+.24,.03,.046,1,.1),e==="clock"&&(k(12,t=>m([1.68*a(t),1.68*n(t),.2],[1.97*a(t),1.97*n(t),.2],.067,1,.16)),m([0,0,0],[.96,1.42,0],.143,1,.14),m([0,0,0],[-1.24,.23,0],.11,1,.26)),e==="palm"&&(T([0,0,.32],2.01),_([0,0,0],88,0,.36,2.31))}break}case"hour":case"helix":case"knot":case"lasso":case"drain":case"spiral":case"braid":{k(e==="drain"?9:e==="lasso"?1:e==="spiral"?2:3,(t,i)=>d(l=>{let r=e==="hour"?D(2*l-1)*1.68+.17:e==="drain"?3.4*(1-l):e==="lasso"?2.6-2.37*l:e==="spiral"?.06+2.35*l:e==="helix"?.92+l*1.29:.61,s=l*b*(e==="drain"?.65:e==="lasso"?2.41:1.63)+t;return e==="braid"?[6.9*l-3.45,r*a(s),r*n(s)]:e==="knot"?[2.4*n(l*b),1.34*n(l*2*b+t*.28),1.24*a(l*3*b+t)]:e==="spiral"||e==="drain"||e==="lasso"?[r*a(s),.81*r*n(s),l*1.57-.56]:[r*a(s),l*4.77-2.28,r*n(s)]},e==="drain"?.095:.199,i%2,.04*i,87));break}case"chain":case"lock":case"script":case"pages":case"quill":case"brush":{if(e==="chain")for(let o=0;o<14;o++)w(.335,.152,.43*a(o*.32),.059,o%2,o*.023,(o-6.5)*.49,.65*n(o*.43),o%2?.28:.006);else if(e==="lock")B(4,1.44,0,.29,0),w(.86,.86,-.12,.15,1,.13,0,.76),m([0,.3,.11],[0,-.52,.11],.16,2,.37);else if(e==="pages")for(let o=0;o<7;o++)d(t=>[(o-3)*.74+.63*n(t*4),4.06*t-1.99,a(t*4+o*1.48)*.87],.41,2,o*.034);else if(e==="script")for(let o=0;o<11;o++){let t=b*c(),i=1.83*f(),l=1.57*f();m([i,l,0],[i+a(t),l+n(t),.16],.127,0,.024*o,.19*n(t))}else if(e==="quill"){m([-1.53,-2,0],[1.53,2,0],.073,1);for(let o=0;o<13;o++)for(let t of[-1,1]){let i=-1.24+.19*o,l=i*1.3;m([i,l,0],[i+.34+.54*t,l+.43-.39*t,.21],.081,0,.03*o,-.13*t)}}else for(let o=0;o<8;o++)d(t=>[t*6.37-3.2,1.05*n(t*7.61-.75)+o*.09-.32,.45*n(t*10+o*.31)],o===0?.37:.062,2,.017*o);break}case"lotus":case"flake":case"wreath":case"wings":case"thorn":case"crown":case"spires":{if(e==="lotus"||e==="wreath"){let o=e==="lotus"?8:15;k(o,(t,i)=>d(l=>{let r=(e==="lotus"?2.17:.66)*n(g*l)+(e==="lotus"?0:1.55),s=(e==="lotus"?.44:.25)*n(l*b);return[r*a(t)-s*n(t),r*n(t)+s*a(t),n(l*g)*.57+.32*a(t*3)]},e==="lotus"?.145:.084,i%2,i*.22/o,28)),T([0,0,.47],1.61,.42),R&&e==="lotus"&&k(8,(t,i)=>d(l=>{let r=1.36*n(g*l),s=t+.28+.68*n(b*l);return[r*a(s),r*n(s),.69+.51*n(g*l)]},.083,i%2,.11+i*.029,41,.23,.69))}else if(e==="flake")k(6,o=>{let t=(i,l=0)=>[i*a(o)-l*n(o),i*n(o)+l*a(o),.22*n(o)];m(t(0),t(2.27),.091,1);for(let i of[1,1.61])for(let l of[-1,1])m(t(i),t(i+.31,.35*l),.052,1,i*.13)});else if(e==="wings")for(let o=0;o<12;o++)for(let t of[-1,1]){let i=o/11;d(l=>[t*l*(3.52-1.6*i),-.52+n(l*g)*(.94-.45*i)+l*(2.92-3.68*i),l*1.17-.81*i],.187,o%3===0?1:0,o*.016,28)}else if(e==="crown")d(o=>[n(o*b)*2,.46+ko(D(n(o*g*9)),.72)*1.44,a(o*b)*1.54],.153,0,0,91),w(2.01,.1,0,.095,1,.04,0,.36,1.54);else for(let o=0;o<14;o++){let t=f()*2.75,i=.83+c()*3.92,l=1.38*f();d(r=>[t+r*t*.24+n(7*r+o)*(e==="thorn"?.41:.035),-2.37+i*r,l+.27*r],e==="thorn"?.094:.226,o%2,o*.016,22)}break}case"fan":case"needles":case"sun":case"flare":case"glint":case"spray":case"shards":case"swarm":case"sky":{if((e==="sun"||e==="fan"||e==="needles")&&k(20,(o,t)=>{let i=e==="fan"?o*.36+.45:o,l=2.1+1.36*c();m([a(i)*.38,n(i)*.38-.36,0],[a(i)*l,n(i)*l*.77-.36,f()*1.34],e==="needles"?.039:.094,t%2,t*.009,e==="fan"?.42:0)}),e==="swarm"||e==="sky"){for(let o=0;o<N(21,G*168);o++){let t=c()*b,i=.46+c()*2.04;V(W([i*a(t),i*n(t)*.96,1.45*f()]),[n(t),-.21+.42*f(),a(t)],P+p*.23*c(),p*(.58+.39*c()),.024+.06*c(),e==="sky"?1:4,c())}if(e==="sky")for(let o=0;o<7;o++)m([a(o*2.7)*2.1,n(o*2.7)*1.78,0],[a((o+1)*2.7)*2.1,n((o+1)*2.7)*1.78,0],.024,1,o*.036)}else T([0,0,.11],e==="glint"?.91:1.79,.16),_([0,0,.12],e==="glint"?17:e==="spray"?172:89,e==="shards"?2:0,.14,e==="glint"?.68:2.86);break}case"web":case"bolt":case"quake":case"scar":case"zig":{if(k(e==="web"?9:e==="quake"?11:e==="bolt"?4:1,(t,i)=>{let l=e==="zig"?5:39,r=0;d(s=>(r=r*.51+f()*(e==="bolt"?.24:.12),e==="zig"?[s*6.4-3.2,(ro(s*5+.05)%2?1:-1)*1.27,r]:e==="scar"?[r+.41*n(7*s),4.97*s-2.37,.35*s]:e==="bolt"?[r+s*.35*f()+(i===0?0:a(t)*1.27),2.95-5.26*s,n(t)*1.08*s]:[a(t)*s*2.95+r,e==="web"?n(t)*s*2.29+r:-2.39+D(r*.28),e==="quake"?s*n(t)*2.9+r:.5*n(5*s)]),(i===0?.139:.055)*(e==="web"?.55:1),i%2,.16*c(),l,0,1.35)}),e==="web")for(let t=1;t<=3;t++)B(9,t*.68,.1*t,.022);(e==="bolt"||e==="quake")&&T([0,-2.14,0],2.08,.41);break}case"mist":case"plume":case"flame":case"jet":case"foam":case"rain":case"wisp":case"wave":case"gust":{if(e==="mist"||e==="plume"||e==="foam"){let o=e==="mist";for(let t=0;t<N(4,G*26);t++){let i=f()*(o?2.54:1),l=f()*.98;V(W([i,-1.96+c()*(o?2.94:.23),l]),[f()*.63,.58+c()*(o?.7:2.59),f()*.94],P+p*.19*c(),p*(.63+.32*c()),o?.73:.58,3,c())}_([0,-1.69,0],e==="foam"?155:80,e==="foam"?4:0,.13,2.4)}else if(e==="rain")for(let o=0;o<34;o++){let t=f()*3.44,i=f()*1.86;m([t,2.86,i],[t+.57,-2.35,i+.48],.025+c()*.048,1,.29*c())}else if(e==="jet"||e==="flame")for(let o=0;o<11;o++){let t=1.84+2.92*c(),i=.8*f(),l=f(),r=c()*b;d(s=>[i+n(s*7+r)*(e==="flame"?.49:.12),-2.33+t*s,l+a(s*5+r)*.47],.09+.18*c(),o%2,c()*.23,31,.4)}else{let o=e==="wave"?9:5;for(let t=0;t<o;t++)d(i=>[i*7.52-3.76,n(i*6+t*.22)*.69-.39+t*.18+(e==="wave"?.67*n(i*4):0),t*.27-.93+.84*n(i*7+t*.31)],e==="wisp"?.054:e==="wave"?.21:.103,t%2,.027*t,37,.23)}break}case"comet":case"droplet":case"arrow":{if(e==="arrow"){d(o=>[1.13*n(o*g)-1.82,4.27*o-2.15,0],.114,0);for(let o of[-1,1])m([-1.82,o*2.15,0],[-2.47,0,0],.041,1);if(m([-2.47,0,0],[3.6,.2,.6],.182,1,.25),R){for(let o of[-1,1])d(t=>[-1.88+1.23*n(g*t),4.97*t-2.49,.18*o+.33*n(b*t)],.075,0,.043,50),d(t=>[2.62+.97*t,.2+o*.55*(1-t),.56],.16,0,.42,24),d(t=>[-2.2+5.33*t,.19*t+o*.37*n(g*t)*n(11*t),.41*a(11*t)],.062,1,.27,48);_([3.44,.2,.62],64,0,.68,1.14)}}else{let o=e==="comet"?-2.8:.23;for(let t=0;t<6;t++)m([o+.29*f(),2.73,f()],[0,-2.34,0],t===0?.42:.049,t%2,t*.014,o*.19);T([0,-2.26,0],1.92,.47)}break}default:if(eo&&eo(e,{stroke:d,line:m,ellipse:w,radial:k,polygon:B,burst:_,flash:T,random:c,jitter:f}))break;throw new Error("Unknown spirit gesture "+e)}}for(let e of wo||po(v)){P=e.start,p=e.span;let o=e.rotation*g/180;U=a(o),X=n(o),jo(e.shape)}R&&to&&(U=1,X=0,to(oo,v,I,{stroke:d,ellipse:w,radial:k,burst:_,flash:T,particle:V,spin:W,random:c,jitter:f,window:(e,o)=>{P=e,p=o}}));let fo=`
    uniform vec3 lo,mid,hi;
    uniform vec2 wind;
    uniform float age,time,mode,theme,power;
    varying vec4 px,ink;
    const float tau=6.28318530718;
    float gate(){return smoothstep(.0,.021,age)*(1.-smoothstep(.88,1.,age));}
  `;function mo(e,o,t,i,l,r){if(!o.length)return;let s=new h.BufferGeometry;for(let[y,M]of Object.entries(e))s.setAttribute(y,new h.Float32BufferAttribute(M,t[y]||3));s.setIndex(o);let x=yo({uniforms:I,side:h.DoubleSide,transparent:!0,depthWrite:!1,forceSinglePass:!0,chunks:["sat","hash21_c","fog","rot"],vertex:fo+i,fragment:fo+l+`
}`}),u=new h.Mesh(s,x);u.name="Spirit · "+r,u.frustumCulled=!1,u.renderOrder=r,oo.add(u)}return mo(A,co,{pathN:4,record:4},`
    attribute vec4 pathN,record;
    attribute vec3 tint;
    void main(){
      float f=record.x,z=(age-record.y)/record.z;
      float delay=f*.425;
      float p=z-delay;
      float begin=smoothstep(.0,.099,p);
      float end=1.-smoothstep(.26,.65,p);
      float alpha=begin*end*gate();
      if(z<0.||z>1.1){gl_Position=vec4(2.,2.,2.,1.);px=ink=vec4(0.);return;}
      vec3 at=position;
      float n=record.w;
      vec3 tangent=pathN.xyz;
      float progress=sat(z);
      float fade=pow(sat(4.*f*(1.-f)),tint.x<.5?.71:.21);
      float off=.023*sin(f*16.+n*48.-time*4.)+.009*cos(f*35.-time*7.5);
      at.xz+=(progress*progress*.065)*wind;
      at+=vec3(off,off*.52,off*1.4)*power*(mode==3.?.17:1.);
      at.y+=tint.y*progress;
      if(theme==1.)at.xz*=1.+.094*sin(z*5.+f*4.)*alpha;
      if(theme==2.)at.y+=.17*sin(f*8.+time*3.1)*progress;
      vec4 mv=modelViewMatrix*vec4(at,1.);
      vec2 dir=normalize((modelViewMatrix*vec4(tangent,0.)).xy+vec2(.0001));
      float side=pathN.w*fade*(.65+.55*begin)*(.55+.45*end);
      side*=mode==3.?1.34:mode==1.?.83:1.;
      mv.xy+=vec2(-dir.y,dir.x)*side*1.28*length(modelViewMatrix[0].xyz);
      px=vec4(f,sign(pathN.w)*1.28,sat(p),alpha);
      ink=vec4(tint.x,n,tint.z,abs(pathN.w));
      gl_Position=projectionMatrix*mv;
    }`,`
    void main(){
      if(px.w<.004)discard;
      float x=px.x,y=px.y,p=px.z;
      vec2 coord=vec2(5.4*x-time*1.71+ink.y*56.,y*4.3);
      float n=.59*fog(coord)+.28*fog(coord*2.72-p*3.12);
      ${so>.6?"n+=.13*fog(coord*6.35);":"n+=.065;"}
      float tip=1.-smoothstep(.01,.21,p);
      float footprint=clamp(fwidth(y),.006,.6);
      float fine=sin(y*61.+3.7*n-8.*x)*(1.-smoothstep(.03,.24,footprint));
      float turn=theme==2.?.18*sin(x*17.+p*11.):0.;
      float bound=y+turn+.37*(n-.5)*power;
      float rim=abs(bound);
      float cut=smoothstep(.38,.67,p);
      float coverage=1.-smoothstep(.77,1.24,rim+cut*.71);
      float blade=1.-smoothstep(.0,.21,abs(bound-.57));
      float strand=exp(-19.*abs(bound-.37+.09*fine));
      float life=clamp(1.47-.95*rim+.53*(n-.5),0.,1.);
      float intensity=.77+.39*n+.34*tip;
      vec3 color;
      if(ink.x<.5){
        float band=smoothstep(.08,.72,bound+.21*(n-.5));
        color=lo*(.12+1.62*band)+mid*(.072+.96*band+strand)*intensity;
        color+=hi*blade*blade*(1.15+1.75*tip)+mid*.12*max(0.,fine);
        coverage*=.88+.12*n;
      }else if(ink.x<1.5){
        color=mix(mid,hi,pow(life,4.)*.83)*(.68+2.12*life+tip);
        coverage*=life;
      }else{
        color=mix(lo*.17,mid*.46,smoothstep(.42,.93,n+bound*.25));
        color+=hi*.64*strand;
        coverage*=.88;
      }
      float flow=x*11.-time*2.65+ink.y*24.;
      float wake=bound+.167*sin(flow*.52)+.08*(n-.5);
      float fiber=.5+.5*cos(wake*22.+2.8*n+flow*.71);
      float thin=.065/(.065+footprint);
      float threads=smoothstep(.66,.93,fiber)*smoothstep(.16,.71,n)*thin;
      if(ink.w>.12&&mode!=3.){
        float line=abs(wake+.47-.06*fine);
        float etch=(1.-smoothstep(.014,.043+footprint,line))*thin;
        float erode=smoothstep(.36,.88,cut+.42*(1.-n)+.13*fiber);
        color+=mid*.44*threads+hi*etch*(.32+.67*tip);
        color*=.81+.28*n+.11*threads;
        coverage*=1.-.72*erode;
      }
      if(theme==1.){
        float field=bound+.52+.21*sin(x*49.+n*7.);
        float lightning=(1.-smoothstep(.0,.035+footprint,abs(field)))*thin;
        color=mix(lo*.15,color,smoothstep(-.83,.41,bound))+hi*lightning*2.25;
        color+=mid*(exp(-6.*abs(field))*.56+threads*.33);
      }
      if(theme==2.){
        float foam=smoothstep(.48,.74,n)*smoothstep(.11,.8,bound);
        float film=abs(wake-.39+.075*sin(flow*1.9));
        float glint=(1.-smoothstep(.01,.06+footprint,film))*thin;
        color+=hi*(foam*1.28+glint*1.52)+mid*(.28*threads+.24*pow(.5+.5*fine,4.));
      }
      if(mode==3.){coverage=step(.24,coverage);color=ink.x<.5?(bound<.06?lo:(bound>.51?hi:mid)):(life<.51?lo:(life<.87?mid:hi));}
      if(mode==2.)color=mix(color,floor(color*5.)*.2,.78)+mid*.14;
      if(mode==1.){coverage*=.72+.35*n;color=mix(color,mid,.28)*.68;}
      gl_FragColor=vec4(color*ink.z,sat(coverage*px.w));
  `,7),mo(F,ao,{flight:4,trail:4},`
    attribute vec4 flight,trail;attribute vec3 parcel;
    void main(){
      float p=(age-flight.w)/trail.z;
      if(p<0.||p>1.){gl_Position=vec4(2.,2.,2.,1.);px=ink=vec4(0.);return;}
      float s=parcel.x,type=parcel.y;
      float loft=type==2.?2.47:type==4.?1.12:type==3.?-.51:.49;
      if(type==1.||type==5.||type==6.)loft=0.;
      vec3 at=position+flight.xyz*(1.-pow(1.-p,1.69));
      at.y-=loft*p*p;
      if(at.y<.03)at.y=.03+abs(at.y)*.14;
      at.xz+=wind*(type==3.?.41:.096)*p*p;
      vec4 mv=modelViewMatrix*vec4(at,1.);
      float size=trail.w*length(modelViewMatrix[0].xyz)*(type==3.?.51+.93*p:1.-.57*p);
      vec2 uv=trail.xy;
      if(type==0.){
        vec2 dir=normalize((modelViewMatrix*vec4(flight.xyz-vec3(0.,loft*p,0.),0.)).xy+vec2(.0001));
        uv=dir*uv.x*(1.46+s*3.8)+vec2(-dir.y,dir.x)*uv.y;
      }
      if(type==2.||type==4.)uv=rot(tau*(p*1.3+s))*vec2(uv.x*1.6,uv.y*.76);
      if(type==6.)uv.y*=.083;
      mv.xy+=size*uv;
      px=vec4(trail.xy,p,gate()*smoothstep(.0,.093,p)*(1.-smoothstep(.31,1.,p)));
      ink=vec4(type,s,parcel.z,0.);
      gl_Position=projectionMatrix*mv;
    }`,`
    void main(){
      if(px.w<.004)discard;
      float d=length(px.xy);
      if(d>1.03)discard;
      float n=ink.y,kind=ink.x;
      float lum=max(0.,1.-d);
      vec3 color=mix(mid,hi,ink.z*.7)*2.1;
      float a=lum*lum;
      if(kind<.5){
        float streak=length(vec2(px.x-clamp(px.x,-.41,.4),px.y*.96))-.27;
        float core=1.-smoothstep(.0,.18+fwidth(streak),streak);
        a=sat(.71*lum*lum+.84*core);
        color=mix(color,hi*2.8,.72*core);
      }
      else if(kind<1.5){color=mix(mid,hi,smoothstep(.59,.91,lum))*3.;a=pow(lum,3.2);}
      else if(kind<2.5){float triangle=abs(px.y)+px.x*.34; a=step(triangle,.36);color=mix(lo*.36,mid,smoothstep(.16,.71,triangle+.4*n));}
      else if(kind<3.5){float grain=fog(px.xy*3.1+n*20.+time*.56);a*=.54+.35*grain;color=mix(lo*.51,mid*.54,grain);}
      else if(kind<4.5){
        float tear=length(px.xy-vec2(clamp(px.x,-.46,.21),.0))-.51-.23*px.x;
        a=1.-smoothstep(.0,.11+fwidth(tear),tear);
        color=mix(mid,hi,.54+.31*px.y)+hi*.69*exp(-7.*abs(tear+.13));
      }
      else if(kind<5.5){color=lo*.028;a=1.-smoothstep(.61,.99,d);}
      else{a*=pow(lum,1.3);color=hi*3.;}
      if(mode==3.)a=step(.28,a);
      if(mode==1.)color*=.71;
      gl_FragColor=vec4(color,sat(a*px.w));
  `,9),(e,o,t)=>{I.time.value=e,I.age.value=e/v.duration,I.wind.value.set(o,t)}}export{Fo as a};
