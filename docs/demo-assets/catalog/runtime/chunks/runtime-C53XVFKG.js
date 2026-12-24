/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as Q}from"./chunk-VQMTIHEC.js";import{a as $,b as J}from"./chunk-ZBQNLAUZ.js";import"./chunk-2YMK3GJC.js";import"./chunk-EBVVJZJG.js";import{n as K}from"./chunk-WCF6RCN4.js";import{g as U,h as W}from"./chunk-K76UQU77.js";import"./chunk-RRLCB7T7.js";import*as z from"three";function X(T,A){let Y=A.lod??0,w=Y<2&&A.quality!=="eco",{sin:E,cos:Z,PI:q,max:S,min:tt,hypot:H}=Math,j=q*2,_=[],R=[],V=[],D=[],C=(f,o,v,g,h,r,e,n)=>{for(let s of[f,o,v])_.push(...s),D.push(...g),V.push(h,r,e,n);R.push(1,0,0,0,1,0,0,0,1)},m=(f,o,v=1)=>[f[0]+o[0]*v,f[1]+o[1]*v,f[2]+o[2]*v],I=(f,o)=>[f[1]*o[2]-f[2]*o[1],f[2]*o[0]-f[0]*o[2],f[0]*o[1]-f[1]*o[0]],L=f=>f.map(o=>o/S(1e-6,H(...f))),B=(f,o)=>{let v=L(m(o,f,-1)),g=L(I(v,Math.abs(v[2])<.9?[0,0,1]:[0,1,0]));return[g,I(g,v)]};function k(f,o,v,g,h,r=0){let e=m(v,o,-1),[n,s]=B(o,v),t=(i,p,u)=>m(m(m(o,e,i),n,p*g),s,u*g),c=t(.017,0,.33),a=t(.39,0,.97),l=t(1.11,0,0);for(let i of[-1,1]){let p=t(.072,.72*i,.43),u=t(.21,1.19*i,.21),y=t(.73,.58*i,.18),d=t(.48,.22*i,.91),x=(it,st,rt,at)=>C(it,st,rt,o,f,h,r,at);if(x(c,p,a,i>0?.16:.37),x(p,u,a,i>0?.61:.24),x(u,a,d,.22),x(u,d,y,i>0?.43:.87),x(d,y,l,i>0?.77:.32),x(a,d,l,.91),!w)continue;let P=t(.42,1.08*i,.01),F=t(.84,.72*i,.11);x(P,F,t(.59,.78*i,.35),i>0?.78:.49),x(u,P,t(.23,1.48*i,-.32),.39),x(P,t(.23,1.48*i,-.32),F,.17);let M=t(.36,0,-.96);x(p,M,u,.32),x(u,M,y,.51),x(y,M,l,.66)}}function b(f,o,v,g=23){let h=w?8:6,r=(e,n,s)=>m(o,[Z(e*j/h)*n,E(e*j/h)*n,s],v);for(let e=0;e<h;e++){let n=(a,l,i,p)=>C(a,l,i,o,f,g,1,p),s=r(e,.76,.07),t=r(e+1,.76,.07),c=r(e+.5,1.1,.23);if(n(s,t,c,e%2?.28:.66),n(r(e,.61,.27),r(e+1,.61,.27),r(0,0,.83),e%2?.87:.42),n(s,t,r(0,0,-.76),e%2?.27:.62),w){let a=r(e+.5,e%2?1.31:1.55,-.16);n(s,c,a,.17),n(t,c,a,.72)}}}function ot(f,o,v,g=.12,h=13){let r=m(v,o,-1),e=H(...r);if(e<.65)return;let[n,s]=B(o,v),t=tt(.46,S(.16,g*1.67)),c=S(1,Math.floor(e/(w?.63:1.23))),a=(l,i,p)=>m(m(m(o,r,l),n,i*t),s,p*t);for(let l=0;l<c;l++){let i=(l+.45)/c,p=a(i,0,0),u=l%2?1:-1,y=f+h*i;for(let d of[-1,1]){let x=a(i-.27/c,.84*d,-.21),P=a(i+.35/c,.77*d,.03),F=a(i-.04/c,1.43*d,.46*u),M=a(i-.27/c,1.47*d,.06);C(x,P,F,p,y,23,2,u*d>0?.31:.78),C(x,M,F,p,y,23,2,.19),w&&C(M,F,a(i+.27/c,1.49*d,.13),p,y,23,2,.57)}}}let et=T.children.length,N=Q(T,A,(f,o)=>{let v=A.script||J()[f].script,g={...o},h=(r,e)=>{g[r]=(...n)=>(e(...n),o[r](...n))};if(h("rock",(r,e,n,s=.43,t=49)=>k(r,e,m(e,n),s,t)),h("line",(r,e,n,s=.12,t=13)=>{ot(r,e,n,s,t),t<=8&&b(r+t,n,Math.min(.46,.19+s),20)}),h("zap",(r,e,n,s=1)=>{let[t,c]=B(e,n),a=m(n,e,-1),l=w?7:4;for(let i=0;i<l;i++){let p=i/l,u=i%2?1:-1,y=m(e,a,p),d=m(e,a,p+.94/l);k(r+10*p,m(y,t,.21*u*s),m(m(d,t,-.21*u*s),c,.3*s),.104*s,21,2)}b(r+10,n,.31*s)}),h("path",(r,e,n,s)=>{let t=w?10:5;for(let c=0;c<t;c++){let a=c/t,l=s(a),i=s(a+.85/t);k(r+e*a,l,i,n*.69,21,2)}}),h("hit",(r,e=o.G,n=1)=>{let s=w?9:5;for(let t=0;t<s;t++){let c=t*j/s,a=o.face(e,c,.29*n,.04),l=o.face(e,c+.18,(t%2?1.06:1.44)*n,.59*E(c*3));k(r,a,l,.122*n,19,3)}}),h("spiral",(r,e,n,s,t,c=1.7,a=30,l=.11,i=0,p=0)=>{let u=w?18:8,y=d=>o.ring(o.mix(e,n,d),p+j*c*d,s+(t-s)*d);for(let d=0;d<u;d+=2)k(r+d/u*a,y(d/u),y((d+1)/u),l*.93,24,2)}),h("wall",(r,e,n,s,t)=>{for(let c=0;c<s;c++)b(r+c,o.face(e,j*c/s+t,n,-.21),.34)}),f===24){let r=[-2.86,4.35,-.3],e=[2.86,4.35,-.3],n=[o.A,o.H,o.B,o.L,e];for(let t=0;t<4;t++){let c=n[t],a=n[t+1],[l,i]=B(c,a),p=o.mix(c,a,.32),u=o.mix(c,a,.68);k(11+t*6,m(c,i,.24),m(p,l,.43),.23,26),k(13+t*6,m(p,l,.43),m(u,l,-.34),.16,26),k(15+t*6,m(u,l,-.34),m(a,i,.24),.21,26)}b(31,r,.51,25),b(36,e,.51,25),b(42,o.C,.62,21);let s=[o.G,[-.98,.61,.59],[.83,1.08,.32],[-.65,1.58,.44],o.C];for(let t=0;t<4;t++){let c=s[t],a=s[t+1];k(42+2.25*t,c,a,.23,26,2),b(42+2.25*t,c,.18,21)}for(let t=-2;t<=2;t++){let c=o.plus(o.H,1.42*t,0);k(51,o.C,c,.18,24,2),b(63,c,.25,17)}}$(v,g)},{prism:!0});if(!_.length)return N;let O=new z.BufferGeometry;for(let[f,o,v]of[["position",_,3],["bary",R,3],["pivot",D,3],["clockFace",V,4]])O.setAttribute(f,new z.Float32BufferAttribute(o,v));let ct=T.children[et].material.uniforms,nt=K({uniforms:ct,side:z.DoubleSide,transparent:!0,depthWrite:!0,forceSinglePass:!0,vertex:`
      attribute vec3 pivot,bary;
      attribute vec4 clockFace;
      uniform float phase,time;
      uniform vec2 gust;
      varying vec3 uvw,local;
      varying vec4 info;
      void main(){
        float f=clamp((phase-clockFace.x)/clockFace.y,0.,1.);
        float role=clockFace.z;
        float start=role<.5?.29:role>2.5?.24:.13;
        float reveal=smoothstep(0.,start,f)*(1.-smoothstep(.71,1.,f));
        vec3 p=pivot+(position-pivot)*reveal;
        if(role>2.5){
          p+=normalize(position-pivot+vec3(.001))*f*f*.85;
          p.xz+=gust*.021*f*f;
        }
        uvw=bary;local=p;
        info=vec4(clockFace.w,role,f,reveal);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        if(reveal<.001)gl_Position=vec4(3.,3.,1.,1.);
      }
    `,fragment:`
      uniform vec3 dusk,accent,tip;
      uniform float time,phase,mode;
      varying vec3 uvw,local;
      varying vec4 info;
      void main(){
        vec3 d=uvw/max(fwidth(uvw),vec3(.00001));
        float distanceEdge=min(d.x,min(d.y,d.z));
        float edge=1.-smoothstep(.14,1.03,distanceEdge);
        vec3 normal=normalize(cross(dFdx(local),dFdy(local))+vec3(1e-7));
        float light=dot(normal,normalize(vec3(-.32,.68,.69)))*.5+.5;
        float tone=.69*info.x+.31*light;
        float cell=floor(tone*5.)*.25;
        vec3 enamel=mix(dusk,accent,.086+.76*cell);
        vec3 facets=mix(enamel,tip,.84*smoothstep(.57,.85,tone));
        float lead=pow(max(0.,1.-info.z),3.);
        float flash=exp(-abs(uvw.z+.37*uvw.x+info.z*2.-1.03)*27.);
        float stripe=step(.51,info.x)*smoothstep(.53,.87,uvw.z);
        vec3 col=facets*(.63+.51*cell)+tip*(.58*flash+.43*stripe+.36*lead);
        vec3 rim=mix(dusk*.57,tip*1.32,smoothstep(.47,.67,info.x));
        col=mix(col,rim,edge*.84);
        ${w?`
        float notch=abs(uvw.z+.25*uvw.y-.58);
        float foil=1.-smoothstep(.004,.023+fwidth(notch),notch);
        col+=tip*foil*.32*step(.49,info.x);
        `:""}
        if(mode==0.)col=mix(col,vec3(dot(col,vec3(.27,.62,.11))),.21)*.79;
        if(mode==3.)col=mix(floor(col*4.+.39)*.25,dusk*.21,step(.66,edge));
        float fade=smoothstep(.0,.16,info.w)*(1.-smoothstep(86.,100.,phase));
        if(fade<.005)discard;
        gl_FragColor=vec4(col,fade*(info.y>1.5?.85:.96));
      }
    `}),G=new z.Mesh(O,nt);return G.frustumCulled=!1,G.renderOrder=4,G.name="Prism · folded optics",T.add(G),N}var ht=W({key:"prism",kinds:[U({kind:"prism",render:X,camera:{rig:"crystal"}})]});export{ht as default};
