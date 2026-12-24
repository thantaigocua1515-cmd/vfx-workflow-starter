/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as we}from"./chunk-T43EHL4N.js";import{d as de}from"./chunk-MX7VL4MH.js";import{a as ve}from"./chunk-EBVVJZJG.js";import{b as qe}from"./chunk-IYWVHLT3.js";import{n as Me}from"./chunk-WCF6RCN4.js";import{g as xe,h as ke}from"./chunk-K76UQU77.js";import"./chunk-RRLCB7T7.js";import*as x from"three";function Ve(Ae,C){let{sin:f,cos:v,abs:pe,PI:h,min:oe,max:$}=Math,U=2*h,Be=C.variant%100,K=C.source&&C.flight&&C.impact?C:we()[Be],re={natural:1,stylized:2,toon:3}[C.style]||0,se=oe(3,$(0,C.lod|0)),N=se<2&&C.quality!=="eco",B=[N?C.quality==="ultra"?108:84:42,62,42,27][se],F=(t,n,r)=>x.MathUtils.smoothstep(t,n,r),[Te,Ue,Ie]=C.colors.map(t=>new x.Color(t)),G=t=>({value:t}),Q={ink:G(Te),ray:G(Ue),star:G(Ie),t:G(0),phase:G(0),mode:G(re),chaos:G(C.turbulence??1),strength:G(1),air:G(new x.Vector2),center:G(new x.Vector3),level:G(se)},me=`
    uniform vec3 ink,ray,star,center;
    uniform vec2 air;
    uniform float t,phase,mode,chaos,strength,level;
    float field(vec2 p){
      vec2 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
                 mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
  `;function ie(t,n,r,s,c=x.AdditiveBlending){let o=Me({uniforms:Q,side:x.DoubleSide,transparent:!0,forceSinglePass:!0,depthWrite:!1,blending:c,chunks:["sat","hash21_a","rotateBy"],vertex:me+n,fragment:me+r.replace("FINAL","")}),a=new x.Mesh(t,o);return a.renderOrder=s,a.frustumCulled=!1,Ae.add(a),a}let X=new x.BufferGeometry,E=new x.BufferGeometry;function H(t,n,r,s){let c=qe(r,s);return t.setAttribute(n,c),c.array}let ne=H(X,"position",72,3),R=H(X,"gateInfo",72,4),Ce=ie(X,`
    attribute vec4 gateInfo; varying vec4 p; varying vec3 eye;
    void main(){
      p=gateInfo;
      vec4 mv=modelViewMatrix*vec4(position,1.);
      eye=normalize(-mv.xyz)*mat3(modelViewMatrix);
      gl_Position=projectionMatrix*mv;
    }
  `,`
    varying vec4 p;varying vec3 eye;
    void main(){
      vec2 q=p.xy;
      float type=p.z;
      float d=length(q),a=atan(q.y,q.x+.00001);
      if(type==5.){
        float age=sat((phase-.526)*4.1);
        vec2 st=rotateBy(q,.11*t+.19*sin(7.*d-t*2.));
        float grit=field(st*8.-.84*age);
        if(level<2.)grit=.61*grit+.39*field(st*19.+grit-.79*age);
        float r=d-.72+.18*(grit-.5);
        float upper=exp(-abs(r)*27.);
        float foam=exp(-abs(r+.13)*8.6)*smoothstep(.41,.69,grit);
        float jet=pow(abs(cos(a*16.+grit*3.)),14.);
        float f=upper+foam*(.42+.92*jet);
        vec3 col=mix(ink,ray,.52+grit*.39)+star*(.58*upper+.49*foam);
        if(mode==3.)f=step(.51,f);
        gl_FragColor=vec4(col*(.91+f),sat(f*p.w*strength)*(1.-smoothstep(.82,1.,d)));
      }else{
      if(type==1.)d=max(abs(q.x),abs(q.y))+.21*min(abs(q.x),abs(q.y));
      if(type==2.)d=abs(q.x)+abs(q.y);
      if(type==3.)d=length(vec2(q.x,q.y+.12*sin(5.*q.x+t)+.071*sin(14.*q.x-t*2.)));
      if(type==4.)d+=.12*cos(a*7.+t*.67);
      float rimNoise=field(q*8.+t*.43)-.5;
      d+=rimNoise*(.036+.052*chaos);
      if(d>1.17)discard;
      vec2 uv=rotateBy(q*.95+.112*eye.xy,1.9*d-.24*t-.34*sin(t*.39+d));
      vec2 neb=uv*3.1+.2*vec2(sin(t*.4),cos(t*.3));
      float warp=field(neb)+.5*field(neb*2.5)+.25*field(neb*6.2);
      if(level<2.)warp+=.12*field(neb*14.)+.0625*field(neb*31.);
      float dust=sat((warp-.63)*1.59);
      float arm=exp(-abs(uv.y+.14*sin(uv.x*3.8))*3.8);
      vec3 col=ink*(.18+.47*dust)+ray*(dust*dust*.35+.32*arm*dust)+star*(arm*pow(dust,3.)*.45);
      vec2 farUV=rotateBy(q+.18*eye.xy,t*.053)*41.;
      float seed=hash(floor(farUV)),r=length(fract(farUV)-.5);
      float stars=step(.876,seed)*exp(-r*r*87.)*(.44+.4*sin(27.*seed+2.6*t));
      if(level<2.){
        vec2 nearUV=rotateBy(q+.38*eye.xy,-t*.04)*16.;
        float v=hash(floor(nearUV));
        vec2 delta=abs(fract(nearUV)-.5);
        stars+=step(.93,v)*exp(-20.*min(delta.x,delta.y)-6.*max(delta.x,delta.y))*(1.9+sin(v*74.+t));
      }
      col+=mix(ray,star,.84)*stars*2.7;
      float edge=abs(d-.88);
      float aa=max(.002,.49*fwidth(d));
      float line=exp(-edge/(.009+aa))+.52*exp(-abs(d-.98)/(.006+aa));
      if(level<2.&&mode<2.){
        float swirl=field(rotateBy(q,t*.37+d*2.)*31.);
        float peel=abs(d-.925-.029*sin(12.*a+2.*t)-.071*(swirl-.5));
        line+=.44*exp(-peel/(.003+aa))*(.48+swirl);
      }
      float fire=exp(-edge*7.7)*(.29+.94*field(q*22.-t*1.9));
      float bright=pow(abs(sin(a*12.+t*1.4+d*3.)),14.);
      if(mode==3.){
        col=floor(col*8.)/8.;
        line=step(edge,.032);
        fire=step(.43,fire)*.36;
      }
      col+=ray*fire*1.6+star*line*(1.28+bright*1.44);
      if(mode==2.)col+=ray*.18*(.5+.5*cos(d*51.-6.*t));
      if(mode==1.)col*=.77;
      gl_FragColor=vec4(col,(1.-smoothstep(.97,1.15,d))*p.w*strength);
      } FINAL
    }
  `,4,x.NormalBlending),Y=N?5632:3072,ce=H(E,"position",Y*2,3),le=H(E,"flow",Y*2,3),g=H(E,"paint",Y*2,4),be=new Uint16Array(Y*6);for(let t=0;t<Y-1;t++){let n=t*2;be.set([n,n+1,n+2,n+2,n+1,n+3],6*t)}E.setIndex(new x.BufferAttribute(be,1));let je=ie(E,`
    attribute vec3 flow;
    attribute vec4 paint;
    varying vec4 shape;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);
      vec2 d=(mat3(modelViewMatrix)*flow).xy;
      vec2 side=vec2(-d.y,d.x)/max(.00001,length(d));
      float w=paint.y*(mode==1.?.79:mode==2.?1.21:1.);
      mv.xy+=side*w*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*mv;
      shape=paint;
    }
  `,`
    varying vec4 shape;
    void main(){
      float u=shape.z,y=shape.x;
      float d=abs(y),f=shape.w;
      float power=abs(f);
      float spark=0.;
      if(f<0.){
        d=length(vec2(y,u*2.-1.));
        spark=exp(-18.*d)*3.;
        d*=1.24;
      }else if(power>1.5){
        float n=field(vec2(u*19.-t*3.,y*5.+t))-.5;
        d=abs(y+.18*chaos*n);
        float band=sin(55.*u-18.*t+14.*n+y*19.);
        float aa=sat(1.-fwidth(band)*.57);
        spark=exp(-abs(band)*4.8)*.55*aa+exp(-d*19.)*1.52;
        if(level<2.&&mode<2.){
          float curl=field(vec2(31.*u-t*5.,y*3.6+n*2.));
          float skin=abs(y+.13*n+.18*(curl-.5));
          float thread=abs(skin-.37-.082*sin(u*26.+t*7.));
          spark+=exp(-thread*35.)*(.44+.51*curl);
          d=mix(d,skin,.6);
        }
        d=max(.0,d+n*.078);
        power*=.49;
      }
      float core=exp(-d*6.8);
      if(f>0.&&level<2.&&mode<2.){
        float stream=field(vec2(u*15.-4.7*t,y*3.27));
        d=abs(d+.13*(stream-.5));
        power*=.78+.34*stream;
        spark+=.14*stream*exp(-abs(.55-d)*16.);
      }
      float glow=pow(max(0.,1.-d),2.);
      float flicker=.88+.093*sin(46.*u-4.1*t+.93*sin(32.*u+3.*t));
      vec3 c=mix(ray,star,sat(core+spark*.59))*(1.31+core*2.+spark);
      if(mode==1.)c=mix(c,ray,.52);
      if(mode==2.)glow*=.76+.24*cos(d*15.+u*2.);
      if(mode==3.){glow=step(d,.37);c=mix(ray,star,step(d,.13));}
      gl_FragColor=vec4(c,sat(glow*power*flicker*strength));FINAL
    }
  `,9),fe=new x.InstancedBufferGeometry().copy(new x.PlaneGeometry(2,2)),ue=Math.max(32,Math.round((C.density??1)*(re===0?635:re===3?126:342)));fe.instanceCount=ue,fe.setAttribute("particle",new x.InstancedBufferAttribute(Float32Array.from({length:4*ue},ve(C.seed??C.id)),4)),ie(fe,`
    attribute vec4 particle;
    varying vec4 light;
    void main(){
      float x=particle.x,y=particle.y,z=particle.z,w=particle.w;
      float a=6.283*y;
      float age=fract(x+.143*t);
      vec3 p,v;
      if(z<.65){
        age=sat((phase-.526-.082*x)/(.32+.19*z));
        v=vec3(cos(a)*(.6+3.*w),1.2+5.*x,sin(a)*(.6+3.*w));
        p=center+v*age;
        float ground=p.y-age*age*5.7;
        p.y=max(0.,ground)+.14*max(0.,-ground)*exp(-abs(ground));
        v.y-=11.4*age;
        if(ground<0.)v.y*=-.14;
      }else{
        a+=2.*age+t*.32;
        float rad=(1.-age)*3.95;
        p=vec3(rad*cos(a),.13+4.8*age,rad*sin(a));
        v=vec3(-sin(a),1.41,cos(a));
      }
      p.xz+=.12*air*age*age+.063*chaos*sin(p.yx*4.+t);
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec2 dir=(mat3(modelViewMatrix)*v).xy;dir/=max(.001,length(dir));
      float size=(mode==3.?.021:.005)+.023*w*w;
      mv.xy+=(dir*position.y*(2.5+3.*z)+position.x*vec2(-dir.y,dir.x))*size*length(modelViewMatrix[0].xyz);
      light=vec4(position.xy,clamp(sin(age*3.14159),0.,1.),w);
      gl_Position=projectionMatrix*mv;
    }
  `,`
    varying vec4 light;
    void main(){
      float d=abs(light.x)+light.y*light.y;
      if(mode<2.)d=mix(d,length(vec2(light.x,light.y*.82)),.43);
      float a=mode==3.?step(d,.86):exp(-3.3*d);
      gl_FragColor=vec4(mix(ray,star,light.w)*3.5,a*light.z*strength);FINAL
    }
  `,11);let p=0,j=0,_=0,S=0,ee=0,te=0,d=(t,n=0,r=0,s=0)=>[t[0]+n,t[1]+r,t[2]+s],Z=(t,n,r)=>[t[0]+r*(n[0]-t[0]),t[1]+r*(n[1]-t[1]),t[2]+r*(n[2]-t[2])],m=(t,n,r,s=0)=>d(t,n*v(r),n*f(r)*v(s),n*f(r)*f(s)),k=(t,n)=>{for(let r=0;r<t;r++)n(r*U/t,r,r/t)},V=t=>{t(-1),t(1)},M=h/2;function y(t,n,r,s=0,c=0,o=0,a=1){if(_>=72||n<.002||r<.002||a<.005)return;let e=v(c),i=f(c),l=v(o),u=f(o),q=(L,P)=>{let J=L*n,W=P*r,ye=J*i+W*e;ne[3*_]=t[0]+J*e-W*i,ne[3*_+1]=t[1]+ye*l,ne[3*_+2]=t[2]+ye*u,R[4*_]=L,R[4*_+1]=P,R[4*_+2]=s,R[4*_+3]=a,_++},T=1.21;q(-T,-T),q(T,-T),q(T,T),q(T,T),q(-T,T),q(-T,-T)}function b(t,n,r,s,c=0){if(S+t+4>=Y||n<2e-4||pe(r)<.005)return;let o=s(0),a=o;for(let e=0;e<=t;e++){let i=e===t?a:s((e+1)/t),l=e/t,u=(1-c+c*4*l*(1-l))*n,q=T=>{for(let L=S*2;L<S*2+2;L++){let P=3*L,J=4*L,W=L%2?1:-1;ce[P]=a[0],ce[P+1]=a[1],ce[P+2]=a[2],le[P]=i[0]-o[0],le[P+1]=i[1]-o[1],le[P+2]=i[2]-o[2],g[J]=W,g[J+1]=W*T,g[J+2]=l,g[J+3]=r}S++};e||q(0),q(u),e===t&&q(0),o=a,a=i}}let w=(t,n,r=.045,s=.88)=>b(1,r,s,c=>c?n:t),D=(t,n,r=.87)=>b(1,n,-r,s=>d(t,0,(2*s-1)*n)),A=(t,n,r=0,s=U,c=.048,o=0,a=.92,e=0)=>b($(6,Math.ceil(B*pe(s)/U)),c,a,i=>m(t,n,r+s*i,o),e);function O(t,n,r=0,s=0){A(t,n,0,U,.041,s),A(t,n*.91,0,U,.019,s);let c=N?36:18;k(c,(o,a)=>{let e=o+r;a%3===0?(w(m(t,n*.92,e,s),m(t,n*1.14,e,s),.054),D(m(t,n*1.14,e,s),.16),A(t,n*1.064,e+.06,3*U/c-.12,.022,s)):w(m(t,n*.94,e,s),m(t,n*1.039,e+.031,s),.023)})}function z(t,n,r=.36){w(t,n,r*1.91,.24),w(t,n,r,2.1),N&&V(s=>b(39,r*.127,.86,c=>d(Z(t,n,c),s*r*(.48+.38*f(13*c+p*4))*f(h*c),0,r*.3*v(10*c-p)),.89))}function ae(t,n,r=.51,s=.15){let c=Math.hypot(t[0]-n[0],t[1]-n[1],t[2]-n[2]),o=$(3,Math.floor(c/(s*1.51))),a=e=>d(Z(t,n,e),0,-r*f(e*h),.11*f(e*U)*v(p));b(o,.25,.25,a);for(let e=0;e<o;e++){let i=a(e/o),l=a((e+1)/o),u=Z(i,l,.5),q=Math.atan2(l[1]-i[1],l[0]-i[0]);b(N?12:7,.039,.93,T=>{let L=f(U*T)*s*(e%2?.42:.73),P=v(U*T)*s*1.18;return d(u,v(q)*P-f(q)*L,f(q)*P+v(q)*L,f(U*T)*s*(e%2?.72:.24))})}}function I(t,n,r=.21){let s=Math.atan2(n[1]-t[1],n[0]-t[0]),c=Z(t,n,.36);w(t,n,r*1.68,.74),V(o=>{let a=m(c,r*o,s+M);w(t,a,.042),w(a,n,.042)})}let he=[0,.092,0],Fe=[0,4.36,-.62],_e=[-2.85,3.98,-.4],Pe=[2.6,.83,.5];function Ge(t,n){let r=Fe,s=he,c=1-.42*n,o=p*.41;switch(K.source){case"sun":y(r,1.56*t,1.56*t,0,0,.53),O(r,1.71*t,o,.53),k(16,(a,e)=>I(m(r,1.57*t,a+o,.53),m(r,(e%2?2.16:1.88)*t,a+o,.53),.046));break;case"fault":r=[-.32,3.86,-.65],s=[1.29,.17,.42],y(r,t*3.47,t*.85*c,3,.18),V(a=>b(B,.073,1.02,e=>d(r,(e-.5)*7.8*t,((e-.5)*1.45+.91*a*f(e*h)+.23*f(e*27+p))*t),.84));break;case"twins":r=_e,s=Pe,V(a=>{let e=a<0?r:s;y(e,1.25*t,1.25*t,0,0,.14*a),O(e,1.33*t,o*a,.14*a),A(e,1.62*t,o*a,4.31,.11,.14*a,.88,.84)});break;case"tidal":r=[-2.76,.46,0],s=[2.76,.46,0],V(a=>{let e=a<0?r:s;y(e,1.67*t,1.61*t,0,0,1.24),k(3,(i,l)=>A(d(e,0,l*.14),t*(1.9-l*.24),i+p*a,4,.082,1.26,.94,.87))});break;case"iris":r=[0,3.62,-.52],y(r,t*2.15,1.43*t*c,0,0,.1),V(a=>b(B,.154,1,e=>d(r,(e-.5)*5.82*t,a*t*f(e*h)*1.49*c),.87)),y(d(r,.25*f(p),0,.21),.34*t,1.27*t*c,2);break;case"locks":r=[0,3.69,-.38],y(r,t*1.58,t*1.58,1,h/4),O(r,t*1.73,o),V(a=>{let e=d(r,a*1.44*t,0,.12);ae(d(r,a*4.44*t,1.56,.16),e,.9*(1-n)),I(e,d(e,a*.45,.67),.11)});break;case"lily":r=[0,3.6,-.61],y(r,1.66*t,1.66*t,4),k(7,(a,e)=>b(Math.floor(B*.55),.072,.96,i=>m(r,t*(.76+1.6*f(i*h)),a+.59*(i-.5)+o*.67,.12),.65));break;case"abyss":r=[0,3.62,-.75],y(r,t*1.86,t*1.86),k(5,a=>b(B,.125,.79,e=>m(r,t*(1.67+e*1.42),a+e*2.74-p,.25*f(5*e)),.94));break;case"kite":r=[-1.6,3.55,-.39],s=[1.71,.26,.45],y(r,1.93*t,2.21*t,2),k(4,(a,e)=>{let i=m(r,t*(e%2?2.13:1.87),a);w(i,m(r,t*(e%2?1.87:2.13),a+M),.068),I(i,m(r,t*2.46,a),.08)});break;case"furnace":r=[0,3.82,-.56];for(let a=3;a>=0;a--){let e=d(r,0,a*.53),i=t*(1.16+a*.23-.19*f(p*2+a));a===0&&y(e,i,i,0,0,1.08),A(e,i,0,U,.14,1.08),A(e,i*1.13,o*(a%2?1:-1),4.4,.046,1.08)}break;case"spire":r=[-2.2,4.66,-.34],s=[1.6,.14,.12],y(r,t,t,2),V(a=>{w(d(r,a*1.04*t,-4.55),r,.097);for(let e=1;e<=4;e++)I(d(r,a*.23*e*t,-e),d(r,a*.41*e*t,-e+.66),.092)});break;case"steps":r=[-1.9,4.31,-.62],s=[1.64,.21,.13],y(r,t*1.13,t*1.13,1);for(let a=0;a<7;a++){let e=d(r,0,-.96-.47*a,a*.16);k(4,i=>w(m(e,(1.27+a*.31)*t,i+.69,M),m(e,(1.27+a*.31)*t,i+.69+M,M),.065))}break;case"roots":r=[-2.44,1.68,-.35],s=[1.58,.22,.46],y(r,1.16*t,1.32*t,4),k(9,(a,e)=>b(22,.081,.88,i=>d(r,(.45+1.35*i)*v(a)*t+.089*f(i*9+e+p),-1.62*i,1.35*f(a)*i),.61));break;case"moon":r=[1.22,3.77,-.7],s=[-1.26,.51,.28],y(r,1.9*t,1.9*t),V(a=>A(d(r,a*.34,0,.12),t*1.71,.63+o*a,3.91,.28,.26,.92,1));break;case"eclipse":r=[0,3.58,-.8],y(r,1.92*t,1.92*t),y(d(r,.46*v(o),.21,.16),1.53*t,1.53*t),k(4,(a,e)=>A(r,t*(2.08+e*.1),a-o,2.4,.11,.17,.85,.96)),b(28,.086,.78,a=>d(r,(a-.5)*8.73*t),1);break;case"horns":y(r,1.27*t,1.27*t,1,.785),V(a=>{for(let e=0;e<3;e++)b(32,.11-e*.025,.93,i=>d(r,a*t*(.37+(2.56+e*.22)*i),1.46*i-1.57*f(i*h),.47*i),.86)});break;case"pendulum":r=[1.71*f(o*2),3.35+.53*Math.abs(v(o*2)),-.38],ae([0,5.97,-.53],r,.16),y(r,1.19*t,1.22*t,2,o),O(r,1.24*t,o),s=[-.83*r[0],.22,.44];break;case"basin":r=[0,4.21,-.59],y(r,2.84*t,2.84*t,0,0,1.2);for(let a=0;a<5;a++)A(d(r,0,.26*a),t*(2.91-.17*a),0,U,.052,1.2);break;case"pylons":r=[-2.52,3.94,-.5],s=[2.52,1.19,.28],V(a=>{let e=d(he,a*2.52);I(e,d(e,0,5.22*t),.46);let i=a<0?r:s;y(i,t*1.11,t*1.11,2);for(let l=0;l<4;l++)A(d(e,0,.63+1.19*l),t*.71,o,5.5,.072,M)});break;case"wheel":r=[1.38,3.45,-.41],s=[-1.76,.18,.64],y(r,1.42*t,1.42*t),O(r,2.12*t,o),k(12,a=>w(m(r,1.24*t,o+a),m(r,2.1*t,o+a+.13),.089));break}return[r,s]}function Le(t,n,r,s){if(s<.002)return;let c=Z(t,n,r),o=e=>Z(t,n,e*r),a=.41*s;switch(D(t,.48+s*.91,1.22),K.flight){case"lance":z(t,c,a*1.41),V(e=>b(B,.09,.89,i=>d(o(i),e*i*.58*s,.12*f(i*12+p),.24*v(i*8)),.78));break;case"braid":V(e=>b(B,a*.68,2.1,i=>d(o(i),e*.7*f(i*10-3*p)*f(i*h),0,e*.7*v(i*10-3*p)*f(i*h)),.47));for(let e=1;e<5;e++)A(o(e/5),.67*f(h*e/5),e+p,4.19,.042,M);break;case"zig":{let e=Math.floor(p*13)+.91*F(p*13%1,.52,1),i=(l,u)=>d(o(l),f(l*h)*f(l*67+e+u)*.38,f(l*h)*v(l*39-e+u)*.31,.2*f(l*117+e));if(b(N?78:39,a*.37,2.12,l=>i(l,0)),b(27,a*1.47,.43,l=>i(l,0)),N)for(let l=0;l<5;l++)b(12,.054,.78,u=>d(i((l+.5+u*.63)/6,0),u*.56*f(l+e),u*.78*v(2*l+e)),.73);break}case"arch":k(5,(e,i)=>b(B,a*(i?.19:.82),i?.83:1.9,l=>{let u=l*r,q=f(u*h);return d(o(l),.32*q*v(e+p),q*(2.5+.51*f(e+p)),q*f(e+p))},.37));break;case"bite":V(e=>{let i=d(o(.48),1.29*e,.57);I(t,i,a*.63),I(i,c,a*.85),b(B,a*.53,.86,l=>d(o(l),e*1.38*f(l*h),.57*f(l*h)),.83)});break;case"chain":ae(t,c,.23+.24*f(p*3),.207),V(e=>w(d(t,e*.3),c,.074*s,.64)),I(o(.77),c,.24);break;case"flute":z(t,c,a*.61);for(let e=0;e<9;e++){let i=(e+p*3)%9/9;A(o(i),(.31+i*1.11)*s,0,U,.022+.087*i,1.21,.89)}break;case"spiral":k(3,e=>b(B,a*.48,1.8,i=>m(o(i),s*(1.29-.99*i),e+i*10-p*2.7,1.31),.83));break;case"arc":{let e=Math.atan2(c[1]-t[1],c[0]-t[0]),i=m(c,-1.62,e);for(let l=0;l<4;l++)A(i,1.62-l*.15,e-1.42,2.84,l?.045:a,.24,l?.9:1.93,1);V(l=>w(t,m(i,1.62,e+l*1.41),.066*s,.69));break}case"drill":z(t,c,a),k(3,e=>b(B,a*.42,2.05,i=>m(o(i),s*(1-i)*1.53,e+i*18-p*4,1.31),.42));break;case"refract":{let e=o(.32);z(t,e,a),k(6,i=>{let l=m(o(.71),1.24*s,i+p,.72);w(e,l,.11*s,1.03),w(l,c,.15*s,1.21),D(l,.62*s)});break}case"rake":for(let e=0;e<7;e++){let i=f(j*15-.13*e),l=d(c,1.78*i,.01,.77*v(j*15-.13*e));e?w(t,l,.09*s,.83-e*.09):z(t,l,a*.82),D(l,.49*s)}break;case"vein":b(B,a*.63,1.89,e=>d(o(e),.29*f(e*9+p)*f(e*h),.33*f(e*12)*f(e*h)),.61);for(let e=0;e<8;e++){let i=(e+.5)/9,l=d(o(i),.29*f(i*9+p)*f(i*h),.33*f(i*12)*f(i*h));b(18,.052*s,.91,u=>d(l,u*.84*f(e*4),u*1.27+.11*f(u*10),u*.34),.75)}break;case"orbit":k(3,(e,i)=>{let l=q=>m(o(q),1.33*f(q*h),e+7*q+p*1.86,.99);b(B,a*.27,.92,l,.53);let u=l(.24+.54*(.5+.5*f(p+e)));y(u,.27*s,.27*s),D(u,.62*s)});break;case"cut":b(B,a*.63,1.86,e=>d(o(e),.53*f(e*h),0,.41*f(e*h)),.81);for(let e=0;e<5;e++){let i=o(.14+.17*e),l=(-.63+.23*f(e))*(e%2?1:-1);b(22,a*(e===2?.76:.27),1.22,u=>m(i,s*(2*u-1)*(2.66-.37*e),l+.19*(u-.5)),.98)}break;case"spear":I(t,c,a*.91),V(e=>{I(o(.74),d(o(.51),.64*e),a*.26),w(d(o(.36),.17*e),c,.045*s,.89)}),A(o(.74),.67*s,p,U,.087,1.15);break;case"pendulum":{let e=d(c,1.39*f(p*2.7),.71*(1-v(p*2.7)));ae(t,e,.18),y(e,.49*s,.49*s,2,p),A(t,Math.hypot(e[0]-t[0],e[1]-t[1]),-2.42,1.88,a*.38,.15,.95,.97);break}case"rain":for(let e=0;e<(N?51:26);e++){let i=(p*.63+e*.174)%1,l=f(e*52)*1.81,u=v(e*41)*1.33;w(d(o(i),l,0,u),d(o(oe(1,i+.17)),l+.046*ee,0,u+.045*te),(.034+.036*(e%3))*s,.93)}break;case"ribbon":for(let e=-6;e<=6;e++)b(B,.042*s,.71,i=>d(o(i),(.47*e/6+1.12*f(i*8-p*2))*f(h*i),.092*e*f(h*i)*f(i*5),.66*v(i*8-p*2)),.82);break}D(c,1.28*s,1.07)}function Ne(t,n,r){if(n<.003)return;let s=n*(1+r*.72),c=d(t,0,.071);switch(D(t,1.64*n,.91),K.impact){case"crater":for(let o=0;o<4;o++)A(c,(2.21-.35*o)*s,p+o,5.6,.15-o*.029,M,.83,.43);k(14,o=>w(m(c,1.72*s,o,M),m(c,2.61*s,o+.083,M),.068*n));break;case"petals":k(11,(o,a)=>b(27,.077*n,.87,e=>m(d(c,0,.65*n*f(e*h)),s*2.27*f(e*h),o+.59*(e-.5)+.37*p,1.1),.83));break;case"fence":for(let o=-7;o<=7;o++){let a=o*.34*s;b(13,.081*n,.91,e=>d(c,a+.092*f(e*37+o+p*20),e*(1.26+.73*f(o+p))*n,.23*f(o*3)),.54)}break;case"wave":for(let o=0;o<6;o++)b(B,.093*n,.8,a=>m(d(c,0,.093*f(a*31+p*3)),s*(.81+.41*o+.19*f(a*12+p)),U*a,M),.49);break;case"cuts":for(let o=-2;o<=2;o++)b(17,.133*n,1.74,a=>d(c,(o*.79+1.47*(a-.5))*s,.07+a*1.36*n,(a-.5)*1.26),.96);break;case"prison":k(9,o=>b(23,.088*n,.95,a=>m(d(c,0,a*2.26*n),s*1.41*(1-.83*a**3),o+a*.54,M),.31)),O(c,1.54*s,p,M);break;case"well":y(c,s*1.73,s*1.73,0,0,1.39),k(5,o=>b(B,.139*n,1,a=>m(c,(2.57-2.28*a)*s,o+a*4.11-p,1.42),.91));break;case"wings":V(o=>{for(let a=0;a<9;a++)I(c,d(c,o*s*(1.31+a*.15),n*(2.63-.23*a),.34*v(a)),.087*n)});break;case"lava":k(10,(o,a)=>b(21,.12*n,1,e=>m(c,2.36*e*s,o+.12*f(e*24+a),M),.62));break;case"shard":k(12,(o,a)=>{let e=m(c,s*.57,o,M);I(e,m(d(c,0,(1.98+.78*f(a*13))*n),1.4*s,o+.26,M),.15*n)});break;case"wall":for(let o=-4;o<=4;o++){let a=.53*o*s,e=(1.74+.48*f(o*4))*n;V(i=>w(d(c,a+.19*i*s),d(c,a+.19*i*s,e),.081*n)),w(d(c,a-.19*s,e),d(c,a+.19*s,e),.083*n)}break;case"tree":for(let o=0;o<8;o++){let a=d(c,0,(1.59-.14*o)*n),e=(o%2?1:-1)*s,i=d(a,e*(.64+.13*o),.76*n,.47*v(o));I(c,a,.096*n),I(a,i,.061*n),V(l=>w(i,d(i,.37*l*s,.51*n),.045*n))}break;case"halo":O(d(c,0,1.37*n),s*1.53,p*.66,.9),k(3,o=>A(d(c,0,1.37*n),s*1.83,o+p,1.86,.13,.9,.95,.82));break;case"rift":y(d(c,0,1.09*n,.42),2.71*s,.94*n,3,-.17),V(o=>b(B,.089*n,.91,a=>d(c,5.95*s*(a-.5),n*(1.04-(a-.5)+o*f(h*a)*.97+.19*v(a*23+p)),.44),.84));break;case"cross":k(4,o=>I(c,m(c,2.46*s,o+h*.24,1.31),.19*n)),A(c,1.14*s,p,U,.062,1.31);break;case"net":k(9,o=>w(c,m(c,2.03*s,o,M),.043*n));for(let o=1;o<5;o++)k(9,a=>w(m(c,.51*o*s,a,M),m(c,.51*o*s,a+U/9,M),.036*n));break;case"crown":O(c,1.49*s,p,M),k(10,(o,a)=>{let e=m(c,1.43*s,o,M),i=m(d(c,0,n*(a%2?1.32:1.91)),1.71*s,o,M);I(e,i,.21*n),D(i,.32*n)});break;case"veil":for(let o=-12;o<=12;o++)b(28,.057*n,.63,a=>d(c,.194*o*s+.18*f(8*a+p+o*.34)+.054*ee*a*a,n*a*2.57,.54*v(o*.39)+.052*te*a*a),.76);break}}return(t,n=0,r=0)=>{p=t,j=oe(1,$(0,t/C.duration)),ee=n,te=r,S=_=0,Q.t.value=p,Q.phase.value=j,Q.air.value.set(ee,te),Q.strength.value=F(j,0,.12)*(1-F(j,.82,1));let s=F(j,.49,.79),c=F(j,.01,.26)*(1-.79*F(j,.67,.95)),[o,a]=Ge(c,s);if(Q.center.value.set(...a),Le(o,a,F(j,.29,de),F(j,.17,.37)*(1-F(j,.64,.82))),Ne(a,F(j,.49,.65),F(j,.59,.9)),["crater","wall","lava","wave","cuts","shard","cross","prison","fence"].includes(K.impact)){let e=i=>{let l=(j-de+.024-i)/.245;if(l<=0||l>=1)return;let u=(i?3.5:4.7)*(1-(1-l)**3);y(d(a,0,.066),u,u,5,.17*p,M,F(l,0,.1)*(1-F(l,.12,.95))*(i?.61:1))};e(0),(K.impact==="wall"||K.impact==="crater")&&e(.1)}X.setDrawRange(0,_),E.setDrawRange(0,$(0,S-1)*6),Ce.visible=_>0,je.visible=S>0;for(let e of[X,E])for(let i of Object.values(e.attributes)){let l=(e===X?_:S*2)*i.itemSize;i.clearUpdateRanges(),l>0&&(i.addUpdateRange(0,l),i.needsUpdate=!0)}}}var Ye=ke({key:"babylon",kinds:[xe({kind:"babylon",render:Ve,camera:{rig:"formation",shot:"rise"}})]});export{Ye as default};
