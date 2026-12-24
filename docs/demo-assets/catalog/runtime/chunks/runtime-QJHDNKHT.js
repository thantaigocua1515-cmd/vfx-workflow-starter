/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as _}from"./chunk-PFAXJUPB.js";import{b as C}from"./chunk-VVG4VRWQ.js";import"./chunk-CFP5CYJC.js";import"./chunk-EBVVJZJG.js";import{n as I}from"./chunk-WCF6RCN4.js";import{g as q,h as S}from"./chunk-K76UQU77.js";import"./chunk-RRLCB7T7.js";import*as g from"three";function R(y,f,k){let M=[],l=(r,u)=>[Math.sin(r*Math.PI*2/7),Math.cos(r*Math.PI*2/7),u];for(let r=0;r<7;r++){let u=l(r,1),v=l(r+1,1),i=l(r,-1),d=l(r+1,-1);M.push(0,0,-1,...i,...d,...u,...v,...i,...v,...d,...i,0,0,1,...v,...u)}let p=new g.BufferGeometry;p.setAttribute("position",new g.Float32BufferAttribute(M,3));let w=I({transparent:!0,depthWrite:!1,forceSinglePass:!0,side:g.DoubleSide,uniforms:k,fragmentChunks:["hash21_h","noise2d"],vertex:`
      uniform float age;
      varying vec3 local;
      void main(){
        float lock=smoothstep(.04,.31,age);
        float release=smoothstep(.77,1.,age);
        float radius=2.49*lock*(1.-release);
        local=position;
        vec3 p=vec3(position.xy*radius,position.z*.78*lock);
        p.y+=2.53;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragment:`
      uniform float age,time,mode;
      uniform vec3 lo,mid,hi;
      varying vec3 local;
      float line(float d,float w){
        float aa=clamp(.65*fwidth(d),.001,.036);
        return 1.-smoothstep(w-aa,w+aa,abs(d));
      }
      void main(){
        vec2 p=local.xy;
        float z=local.z;
        float a=atan(p.x,p.y+.00001),radius=length(p);
        float slice=.897597901;
        float angle=mod(a,slice)-.5*slice;
        float edge=.90096887-radius*cos(angle);

        float facet=step(.999,abs(z));
        float coast=mix((1.-abs(z))*.21,edge,facet);
        float enamel=line(coast-.015,.011)+.81*line(coast-.081,.004);
        float relief=line(coast-.043,.014)*smoothstep(.59,.78,cos(14.*a));
        float marks=line(coast-.053,.012)*line(sin(a*49.),.19);
        float studs=line(abs(angle)-.445,.029)*line(coast-.055,.053);
        float frame=max(enamel,marks+relief+studs);
        float t=time+.47*z;
        float winding=1.89*log(radius+.16)-t*1.17;
        vec2 whorl=vec2(cos(a+winding),sin(a+winding))*radius;
        float f=noise(whorl*5.7+z*2.7-t*.59);
        float g=noise(whorl*12.7+f*1.58+t*.34);
        float micro=${f.lod>=2?"g":"noise(whorl*39.+g*2.67+f*4.-t)"};
        float liquid=.49*f+.32*g+.19*micro;
        float spiral=sin(4.*a+8.9*log(radius+.146)-t*3.1+2.56*liquid);
        float peak=smoothstep(.73,1.,spiral);
        float foam=smoothstep(.58,.85,liquid+.18*peak+.11*smoothstep(.4,.96,radius));
        float light=pow(max(0.,spiral),8.)*(.25+.75*micro);
        float fill=smoothstep(.08,.44,age)*(1.-smoothstep(.63,.98,age));
        float level=.19+1.04*(2.*fill-1.)+.16*sin(4.5*p.x-3.*t)+.27*(f-.5);
        float body=1.-smoothstep(level-.044,level+.012,p.y);
        vec3 water=mix(lo*.47,mid,.074+.48*liquid+.24*peak);
        water+=hi*(foam*.79+light*.43)*(.45+.55*g);
        water*=.13+.84*smoothstep(.02,.7,radius);
        water+=hi*(.67*line(p.y-level,.017)+.31*line(radius-.17-.047*spiral,.014));
        water*=.63+.37*facet;
        float rim=exp(-19.*abs(coast));
        float opacity=.11+body*.74+.48*rim+frame;
        vec3 col=mix(lo,water,body)+mid*(.135+rim*.72);
        col+=hi*(frame*(1.73+.55*sin(a*7.+t*4.))+.18*rim);
        if(mode==3.)col=floor(col*5.+.5)/5.;
        float fade=smoothstep(.06,.27,age)*(1.-smoothstep(.79,.98,age));
        gl_FragColor=vec4(col,fade*min(1.,opacity));
      }`}),c=new g.Mesh(p,w);c.name="Seven shores",c.frustumCulled=!1,c.renderOrder=5,y.add(c)}function A(y,f,k,M){let{stroke:l,ellipse:p,radial:w,burst:c,flash:r,particle:u,spin:v,random:i,jitter:d,window:h}=M,{PI:b,cos:m,sin:s}=Math,T=2*b,P=(e,o,t=0)=>[m(e)*o,s(e)*o,t],z=Math.min(1,f.density??1),F=f.scaleTag==="epic"?2.74:f.scaleTag==="medium"?2.16:1.75;for(let e=0;e<94*z;e++){let o=i()*T,t=d()*1.34,a=(.56+.61*i())*F,n=.04+i()*.68;u(v([m(o)*a,t,s(o)*a*.67]),[.28*m(o),.28+i()*.73,.28*s(o)],n,.16+.23*i(),.006+.011*i(),0,.47)}if(f.motif==="seven-shores"){R(y,f,k),h(.13,.74),w(7,(e,o)=>{let t=s(e)*2.46,a=m(e)*2.46+.07;for(let n of[-1,1])p(.131,.131,.8*n,.045,1,o*.011,t,a);l(n=>[t,a,1.7*n-.85],.09,1,.08,18),r([t,a,.87],.76,.18+.024*o),c([t*.89,a*.89,.84],17,4,.27+.018*o,.84)});for(let e=0;e<4;e++)l(o=>{let t=e*b/2+o*7.14,a=2-1.74*o;return[m(t)*a,s(t)*a,.79+.33*s(o*b)]},.04,1,.048*e,87,0,.35);h(.38,.57);for(let e of[-1,1])for(let o=0;o<5;o++)l(t=>[e*(1.62+1.53*t-.16*o),-.86+t*(3.74-.34*o)-3.36*t*t,.77+1.18*t],.12-.018*o,o%2,.034*o,40),c([e*(2.37-o*.14),.09-o*.17,1.4],27,4,.42,1.26);for(let e=0;e<3;e++)p(2.9-e*.37,.07,0,.049,1,.068*e,0,-2.36,2.14-.21*e)}else if(f.motif==="blooming-blades"){h(.135,.74),w(11,(e,o)=>{let t=(a,n)=>{let x=e-.52+1.37*a,j=.16+2.61*a;return[m(x)*j-s(x)*n,s(x)*j*.89+m(x)*n,.46+1.15*s(b*a+e*2)]};l(a=>t(a,0),.32,0,.016*o,67,.16),l(a=>t(a,.25*s(b*a)),.041,1,.016*o,55,.16),c(t(.84,0),11,4,.41+.013*o,1.76)});for(let e=0;e<158*z;e++){let o=i()*T,t=.81+2.24*i();u(v(P(o,t,d()*1.27)),[m(o)*1.12,-.5-.85*i(),s(o)],.36+.32*i(),.28+.26*i(),.037+.083*i(),4,i())}}else if(f.motif==="mist-blade"){h(.16,.76);for(let e of[-1,1])for(let o=0;o<5;o++)l(t=>[6.15*t-3.08,e*(1.13+.117*o)*s(b*t),.41*o-.81],o===0?.27:.039,o%2,o*.037,64);w(42,(e,o)=>{let t=.84+i()*.29;l(a=>P(e+.12*a,.35+(t-.35)*a,.38+.39*s(b*a)),o%3?.042:.069,o%3?0:1,.096+o*.002,18)}),p(1.02,1.02,.52,.094,1,.13),p(.21,.76,.76,.19,2,.18);for(let e=0;e<69*z;e++){let o=3.1*d(),t=1.69*d();u(v([o,t,.41*d()]),[.28*o,.18*t+.4,.4*d()],.024+.42*i(),.38+.28*i(),.61+.82*i(),3,i())}h(.49,.49);for(let e=-1;e<=1;e++)l(o=>[.076*e,2.89-5.22*o,.96+.23*o],e===0?.105:.022,1,.018*(e+1),32);c([0,-2.26,1.21],137,0,.49,2.3),r([0,-2.25,1.23],1.53,.5)}else if(f.motif==="breath-edge"){h(.17,.79);for(let e of[-1,1])for(let o=0;o<9;o++){let t=o/8;l(a=>{let n=a*5.27+.54*t,x=(1-.77*a)*(.92+.36*t);return[e*(3.32*a+.14),e*x*s(n)+e*(.12+t*.79),x*m(n)*1.71+t*.65]},o%4===0?.19:.042,o%4===0?0:1,.021*o,62,.13,.86)}for(let e of[-1,1])c([e*2.21,.13*e,.83],83,0,.37,1.36);r([0,0,.53],1.29,.26)}else if(f.motif==="burial-of-the-sun"){h(.04,.76);for(let e=0;e<6;e++)p(1.19+e*.109,1.19+e*.109,.12*e,.145,e%2,.017*e,0,.84,.42);w(28,(e,o)=>{l(t=>{let a=e-.67*t,n=1.28+t*(.81+.55*s(o*1.69));return[n*m(a),.88+n*s(a)*.74,.22+t*1.32]},o%3?.094:.23,o%3?1:0,.009*o,49,-.51)}),r([0,.81,.76],2.96,.21),h(.28,.65),w(19,(e,o)=>{l(t=>[(1.66+.78*t)*m(e+1.37*t),1.25-3.58*t,1.67*s(e+1.37*t)],.082,o%2,.008*o,36,0,.64),c([2.35*m(e),-2.22,1.91*s(e)],17,2,.37,1.07)}),r([0,-2.24,0],3.24,.43),c([0,-2.24,0],163,0,.42,3.54)}}function B(y,f,k){return _(y,f,k,{windows:C(f),motif:A,main:!0})}var J=S({key:"spirit",kinds:[q({kind:"spirit",render:B,camera:{rig:"edge"}})]});export{J as default};
