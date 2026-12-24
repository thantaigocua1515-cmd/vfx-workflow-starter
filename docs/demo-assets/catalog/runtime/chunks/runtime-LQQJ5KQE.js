/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{e as pa}from"./chunk-BGWS2OEP.js";import{a as ua}from"./chunk-ZC5GZ5SZ.js";import{a as va}from"./chunk-GG5D4FJJ.js";import{a as ga,c as xa}from"./chunk-3PYJLW22.js";import{a as ia,b as ca}from"./chunk-JI64NH5M.js";import{a as na}from"./chunk-BWYAJC7O.js";import{a as ra,b as Ce}from"./chunk-CUZXXIUU.js";import{a as fa}from"./chunk-IETMFLPE.js";import{a as ha}from"./chunk-W7TXHDZZ.js";import{c as ma}from"./chunk-RUYWFLCU.js";import{h as da}from"./chunk-HI4QOPLZ.js";import{a as ta,c as ea,e as aa,h as oa,j as sa,k as la}from"./chunk-5OZZKQT5.js";import{a as Qe}from"./chunk-DDBXUDSI.js";import"./chunk-T364L23R.js";import{a as Ve}from"./chunk-TBNQO6U6.js";import"./chunk-EL3PWCDF.js";import"./chunk-OTWDEXDG.js";import"./chunk-LBMHEBDW.js";import"./chunk-2ITEJF5K.js";import"./chunk-ZEGKRK7M.js";import"./chunk-VVG4VRWQ.js";import"./chunk-NLYQLGHP.js";import"./chunk-YVU2IX5J.js";import"./chunk-ZBQNLAUZ.js";import"./chunk-BEZRHZ2I.js";import"./chunk-F7GTHP3D.js";import"./chunk-2GDVODZW.js";import"./chunk-FYYWSUXQ.js";import"./chunk-FBKD4EDO.js";import"./chunk-2YMK3GJC.js";import"./chunk-CKBNM3XB.js";import"./chunk-DZSJHDOV.js";import"./chunk-FVI5VHSV.js";import"./chunk-T43EHL4N.js";import{c as Ee}from"./chunk-MX7VL4MH.js";import"./chunk-J43MLQ6V.js";import"./chunk-XWNEEBJH.js";import"./chunk-CFP5CYJC.js";import"./chunk-WH566JCZ.js";import"./chunk-ATRET4PC.js";import"./chunk-GFIE3HWI.js";import"./chunk-UFSLZ3BX.js";import"./chunk-ND7VJBCE.js";import{a as ae,d as Ae,e as Ye}from"./chunk-EBVVJZJG.js";import"./chunk-EXPUXHHD.js";import{c as Je,d as Fe,e as me}from"./chunk-IYWVHLT3.js";import{d as Xe,i as Ke,j as Ze,n as Xt}from"./chunk-WCF6RCN4.js";import"./chunk-OY7DGLOJ.js";import"./chunk-ZRFPKG5E.js";import"./chunk-5DBFDVHM.js";import{g as De,h as Ne}from"./chunk-K76UQU77.js";import"./chunk-AETYKGT4.js";import"./chunk-VT6KQNEF.js";import"./chunk-Q5ZUWJQK.js";import"./chunk-RRLCB7T7.js";import*as _t from"three";function ya(d,t){let{kind:a,id:z=1,seed:S=1,colors:Z,style:F="stylized",density:T=1,turbulence:n=1,mod:e=!1}=t,s=F==="cinematic",D=t.quality==="eco"||t.lod>=2,X=[1,.84,.62,.44][t.lod]??1,_={time:{value:0},wind:{value:new _t.Vector2},code:{value:z},turb:{value:n},mode:{value:s||F==="natural"?0:F==="toon"?2:1},extra:{value:e?1:0},base:{value:new _t.Color(Z[0])},mid:{value:new _t.Color(Z[1])},tip:{value:new _t.Color(Z[2])},grain:{value:null}},W=ae(((S|0)^Math.imul(z,456791))>>>0);function y(){let E=new Uint8Array(16384);for(let k=0;k<E.length;k++)E[k]=W()*256;let O=new _t.DataTexture(E,128,128,_t.RedFormat);return O.wrapS=O.wrapT=_t.RepeatWrapping,O.magFilter=O.minFilter=_t.LinearFilter,O.needsUpdate=!0,O}let x=`
    uniform float time,code,turb,mode,extra;
    uniform vec2 wind;
    uniform vec3 base,mid,tip;
    varying vec4 info;
    varying vec2 coord;
    const float tau=6.28318530718;
    float bell(float a){return max(0.,4.*a*(1.-a));}
    float fade(float a){return smoothstep(0.,.09,a)*(1.-smoothstep(.68,1.,a));}
    vec2 polar(float a){return vec2(cos(a),sin(a));}
    vec3 palette(float h){return mix(mix(base,mid,sat(2.*h)),tip,sat(2.*h-1.));}
  `,I=0;function b(E,O,k,it=6,L=1,G=!1){let rt=s&&["wind","motes","fireflies","stars","shards","leaves"].includes(a)?t.quality==="eco"?1.3:a==="leaves"?1.65:2.55:1,Q=G?E:Math.max(1,Math.round(E*rt*T*(e?.44:1)));L>12&&(L=Math.max(9,Math.ceil(L*X)));let U=new _t.InstancedBufferGeometry,ft=[],mt=[];for(let H=0;H<=L;H++){let at=H*2,Tt=2*H/L-1;ft.push(Tt,-1,0,Tt,1,0),H<L&&mt.push(at,at+2,at+1,at+1,at+2,at+3)}U.setAttribute("position",new _t.Float32BufferAttribute(ft,3)),U.setIndex(mt);let zt=new Float32Array(Q*4),kt=new Float32Array(Q*4);for(let H=0;H<Q;H++)zt.set([W(),W(),W(),W()],H*4),kt.set([W(),W(),(H+.5)/Q,H],H*4);U.setAttribute("randoms",new _t.InstancedBufferAttribute(zt,4)),U.setAttribute("offsets",new _t.InstancedBufferAttribute(kt,4)),U.instanceCount=Q;let P=k.includes("n2(");P&&!_.grain.value&&(_.grain.value=y());let R=Xt({uniforms:_,side:_t.DoubleSide,transparent:!0,depthWrite:!1,toneMapped:!1,forceSinglePass:!0,chunks:["sat","spin"],vertex:x+`
        attribute vec4 randoms,offsets;
        void main(){
          float t=time, a=randoms.x,b=randoms.y,c=randoms.z,d=randoms.w;
          float e=offsets.x,f=offsets.y,i=offsets.z,j=offsets.w;
          float r=fract(a+t*.5), h=c, alpha=1., angle=0.;
          float v=(position.x+1.)*.5, w=position.y;
          vec3 p=vec3(0.);
          vec2 sz=vec2(.1);
          coord=position.xy;
          bool flatOnGround=false;
          ${O}
          info=vec4(r,h,alpha,e);
          vec2 q=spin(angle)*(position.xy*sz);
          if(flatOnGround) p.xz+=q;
          vec4 mv=modelViewMatrix*vec4(p,1.);
          if(!flatOnGround) mv.xy+=q*length(modelViewMatrix[0].xyz);
          gl_Position=projectionMatrix*mv;
        }`,fragment:x+(P?`
        uniform sampler2D grain;
        float n2(vec2 xy){
          vec2 u=fract(xy);
          return texture2D(grain,(floor(xy)+.5+u*u*(3.-2.*u))/128.).r;
        }`:"")+`
        float edge(float x,float dist){
          float aa=max(.008,.66*fwidth(dist));
          return 1.-smoothstep(x-aa,x+aa,dist);
        }
        void main(){
          vec2 q=coord;
          float r=info.x,h=info.y,k=info.w,alpha=info.z,l=length(q);
          vec3 col=palette(h);
          ${k}
          if(alpha<.003)discard;
          gl_FragColor=vec4(col,sat(alpha));
        }`});P&&(I++,R.addEventListener("dispose",()=>{--I===0&&_.grain.value.dispose()}));let Y=new _t.Mesh(U,R);Y.frustumCulled=!1,Y.renderOrder=it,Y.name="VFX · "+a,d.add(Y)}let l=`
    float g=max(0.,1.-l);
    col=mix(col,tip,smoothstep(.35,.91,g));
    alpha*=g*g;
  `,M=`
    float glint=abs(q.x*q.y)*46.+l;
    float core=edge(.94,glint);
    float glow=max(0.,1.-l);
    col=mix(col,tip,core);
    alpha*=core+glow*glow*(mode==2.?.15:.85);
  `,$=`
    float stretch=sat(.21+.74*k+.28*abs(2.*r-1.));
    vec2 p=q*vec2(1.,.94);
    float head=length(p-vec2(0.,.19))-.65;
    float tail=length(p-vec2(0.,clamp(p.y,-.79*stretch,.17)))-(.43+.4*p.y)*stretch;
    float d=min(head,tail)-.16*pow(sat(1.-abs(head-tail)/.64),2.);
    float f=sat(1.+d*1.63);
    float caustic=edge(.123,abs(d+.14))*(.36+.6*sat(.28-p.y));
    float spec=edge(.13,length((p-vec2(-.28,.45))*vec2(1.13,.77)));
    float rim=edge(.052,abs(d+.038));
    if(mode==2.){
      col=mix(base,mid,step(.03,p.y-f*.18));
      col=mix(col,tip,sat(caustic*.8+spec+rim*.58));
      alpha*=.96;
    }else{
      col=mix(base,mid,.39+.47*sat(.46+p.y-.58*f));
      col=mix(col,palette(h),.29)+tip*(.4*f*f+caustic*.75+1.57*spec+.32*rim);
      alpha*=.58+.39*f+spec;
    }
    alpha*=edge(0.,d);
  `,w=`
    float g=max(0.,1.-l);
    float d=length(vec2(q.x,q.y-clamp(q.y,-.45,.42)))-(.17+.088*q.y);
    float core=edge(.01,d);
    col=mix(mid,palette(.65+.4*h),core)*(.84+.76*edge(-.07,d));
    alpha*=.72*g*g+core;
  `,A=`
    vec2 z=vec2(q.x*1.64,q.y*1.47);
    float a=length(z-vec2(.33,.22))-.74;
    float b=length(z-vec2(-.51,.06))-.61;
    float c=length(z-vec2(.07,-.39))-.65;
    float field=min(a,min(b,c));
    float rims=min(abs(a+.08),min(abs(b+.08),abs(c+.08)));
    float glint=edge(.085,rims);
    col=mix(mid,tip,sat(.34+.6*q.y+glint*.71));
    alpha*=edge(.0,field)*(.36+.51*glint+.14*sat(q.y+.5));
  `,B=`
    float across=abs(q.y);
    float ripple=.11*sin(14.*q.x-7.*time+k*19.)+.043*sin(35.*q.x+k*13.);
    float distanceToLip=across-.78-ripple;
    float reflected=edge(.08,abs(distanceToLip+.13));
    float fillet=edge(.07,abs(q.y-.31-ripple));
    col=mix(palette(h*.68),tip,sat(reflected+fillet*.49+across*.23));
    alpha*=edge(0.,distanceToLip);
  `,m=`
    vec2 u=q*2.7+vec2(k*77.,-time*.43);
    float n=n2(u)*.53+n2(u*2.3+time*.36)*.3+n2(u*4.9)*.17;
    float dist=l-(n-.5)*.49;
    float z=sat(1.-dist+.16*q.y);
    col=mix(palette(h*.68),tip,(.1+.52*n)*z);
    if(mode==2.){
      alpha*=edge(.77,dist)*.89;
      col=palette(h*.44+step(.52,z)*.28+step(.69,z)*.17);
    }else{
      alpha*=mode==1.?smoothstep(.02,.49,1.-dist)*(.42+.66*n):sat((1.-l)*1.6*n+.48*n-.29)*edge(1.,l);
    }
  `,j=`
    float a=atan(q.y,q.x);
    float wave=sin(a*5.+time*2.7+k*17.)+.43*sin(a*13.-time*2.);
    float d=l-.84-(.011+.009*turb)*wave;
    float mainRing=edge(.024,abs(d));
    float broken=edge(.009,abs(d+.109+.021*wave))*smoothstep(-.64,.18,wave);
    float wake=edge(.007,abs(d-.058))*(.48+.38*sin(17.*a+time*3.));
    float bead=length(vec2(fract(a*7.63944)-.5,d*9.+.39));
    float foam=edge(.21,bead)*smoothstep(-.38,.73,wave);
    col=mix(mid,tip,sat(.27+.26*cos(a*3.+r*tau)+foam+.43*mainRing));
    alpha*=mainRing+.83*broken+wake+foam+.21*max(0.,1.-l);
  `,J=(E=5)=>b(E,`
    r=fract(t*.61+i);
    flatOnGround=true;
    float rad=.1+2.35*pow(r,.74);
    sz=vec2(rad);
    p.y=.047+.01*e;
    p.xz+=wind*r*.038;
    alpha=fade(r)*(.95-.32*extra);
    if(code==42.)p.y=1.6;
    if(code==966.)p.y+=1.8*r;
  `,j,3),g=()=>b(1,`
    flatOnGround=true;p.y=.028;sz=vec2(2.42);
  `,`
    vec2 uv=q*3.1+wind*.07*time;
    float n=n2(uv+time*.34)+.5*n2(uv*2.1-time*.51);
    float rad=l+.12*n;
    float wave=.5+.5*sin(n*14.+rad*19.-time*2.);
    float foam=smoothstep(.90,.99,wave);
    col=palette(.14+.24*wave+.34*foam+.16*n);
    alpha*=edge(.98,rad)*(.74+.22*foam);
  `,1,1,!0),ht=(E=130)=>b(E,`
    r=fract(t*(.8+.51*b)+a);
    p.xz=polar(tau*c)*(.21+r*(.7+1.6*d))+wind*r*r*.12;
    p.y=.06+bell(r)*(.13+.8*e);
    sz=vec2(.022+.044*f,.039+.055*f);
    vec2 outflow=polar(tau*c)*(.7+1.6*d)+wind*.24*r;
    vec3 velocity=mat3(modelViewMatrix)*vec3(outflow.x,(4.-8.*r)*(.13+.8*e),outflow.y);
    angle=-atan(velocity.x,velocity.y+.00001);
    alpha=fade(r);h=.52+.47*b;
  `,$,8),et=(E=136)=>b(E,`
    r=fract(a+t*(.4+.42*b));
    float high=r*(2.5+2.1*e);
    float turn=tau*(c+r*(.29+e*.24));
    float rad=(.2+1.2*f)*(.48+r);
    if(code==412.){
      turn=tau*(a+c+r*1.14);
      rad=(.44+d*.68)*(1.+r*1.63);
      high=r*5.25;
    }
    p.xz=polar(turn)*rad+(wind*.24*r*r)+polar(t*2.+b*tau)*.09*turb;
    p.y=.04+high;
    angle=atan((.72*sin(turn)-wind.x*.16),1.);
    sz=vec2(.027+.057*d,.046+.1*d)*(1.-r*.58);
    h=.5+.5*f;alpha=fade(r)*(.83+.17*cos(t*13.+c*17.));
  `,w,10);if(a==="steps")b(6,`
      r=fract(t*.36-j/6.);
      float foot=mod(j,2.)-.5;
      flatOnGround=true;sz=vec2(.25,.42);angle=-1.05+foot*.25;
      p=vec3((j-2.5)*.61+foot*.22,.05,(2.5-j)*.37+foot*.5);
      alpha=fade(r)*.95;
    `,`
      float toe=length((q-vec2(0.,-.36))*vec2(1.17,1.8));
      float heel=length((q-vec2(0.,.57))*vec2(1.45,2.7));
      float sole=min(toe,heel);
      ${s?`
      float grit=n2(q*73.+k*8.)*.55+.45*n2(q*12.);
      float lugs=step(.54,fract((q.y-.32*abs(q.x)) *8.));
      float shape=edge(.79+grit*.19,sole);
      float rim=edge(.96+grit*.16,sole)-shape;
      float pressure=shape*(.55+.45*grit)*(1.-.56*lugs);
      col=palette(.17+grit*.23)*(.09+rim*.98+grit*.23)+tip*rim*.22;
      alpha*=min(1.,pressure+rim*.61);
      `:`
      float groove=step(.49,fract((q.y+abs(q.x)*.18)*3.));
      col=palette(.09+.4*groove+.34*smoothstep(.77,1.,sole)+.2*(1.-r));
      alpha*=edge(.94,sole);
      `}
    `,3,1,!0),b(42,`
      float boot=mod(j,6.);
      r=fract(t*.36-boot/6.-a*.033);
      float foot=mod(boot,2.)-.5;
      p=vec3((boot-2.5)*.61+foot*.22,.05+.85*r,(2.5-boot)*.37+foot*.5);
      p.xz+=polar(c*tau)*(.15+.45*r)+wind*.21*r;
      sz=vec2(.12+.18*r);angle=t*.68+b*tau;
      alpha=fade(r)*max(0.,.62-1.1*r);
    `,m);else if(a==="dust"||a==="smoke"||a==="mist"){let E=a==="dust",O=a==="mist",k=E?`
      float walk=code<27.?1.:0.;
      float phase=floor(c*4.);
      r=fract(t*(walk==1.?.59:.75)-phase*.25*walk-a*.18);
      p.xz=polar(tau*b)*(.13+(1.-pow(1.-r,3.))*(.36+1.76*d)*(1.-.52*walk));
      p.xz+=vec2(.77,-.44)*(phase-1.5)*walk;
      p.xz+=wind*.14*r*r;
      p.y=.08+r*(.4+.87*f)+.17*bell(r);
      sz=vec2(.19+.71*r)*(.65+.64*e);
      alpha=fade(r)*(1.-.52*r)*.73;
    `:O?`
      r=fract(a+t*(.096+.072*e));
      vec2 dir=normalize(wind+vec2(.0001));
      p.xz=polar(c*tau)*sqrt(f)*(3.+e*2.)+(r-.5)*wind*.64;
      p.xz+=polar(b*tau+t*.55)*.34*turb;
      p.y=.18+b*.84+.16*sin(c*8.+t);
      if(code==91.||code==92.){p.y+=3.8;if(code==92.)p.x+=sign(p.x)*2.5*(1.+sin(t));}
      sz=vec2(1.6+1.3*d,.63+.64*d);
      alpha=fade(r)*(.28+.26*e);
    `:`
      r=fract(a+t*(.18+.18*e));
      p.xz=polar(b*tau+t*.25)*(.08+.39*f+r*.59);
      p.xz+=wind*.47*r*r+polar(d*tau+r*8.-time*.72)*(.32*r+.08)*turb;
      p.y=.14+r*(3.46+1.24*c);
      if(code==125.||code==126.||code==232.||code==460.){
        p.y=1.3+r*.78+.23*sin(t+c*tau);
        p.x+=3.86*r-1.74;
        if(code==126.)p.z+=sign(f-.5)*.38;
      }
      sz=vec2(.21+r*(.68+1.08*b))*(1.-.32*extra);
      angle=t*(d-.5)+c*tau;
      alpha=fade(r)*(.86-.46*r);
    `;b(E?66:O?38:46,k,m,4),E&&b(115,k+`
      sz=vec2(.01+.036*f,.018+.058*d);
      p.y*=bell(r)*(1.+f);angle=d*tau+9.*r;alpha=fade(r);
    `,"alpha*=edge(.94,abs(q.x)+abs(q.y));",7)}else if(a==="ripple")!e&&t.surfaceRipple&&g(),t.raindropRipples?b(96,`
      r=fract(a+t*(1.+f));flatOnGround=true;p.xz=polar(c*tau)*sqrt(b)*2.;
      p.y=.06;sz=vec2(.08+r*.45);alpha=fade(r);
    `,j,3):J();else if(a==="splash")J(3),!!t.bubbleSplash?b(92,`
        r=fract(a+t*(.19+.23*d));
        p.xz=polar(b*tau)*(.26+f*1.36)+wind*r*r*.22+polar(r*11.+c*tau)*.18*turb;
        p.y=r*(2.8+1.9*e);sz=vec2(.035+b*b*.25)*(.49+r);
        alpha=fade(r);
      `,`
        float rim=smoothstep(.65,.94,l);
        float light=edge(.113,length(q-vec2(-.26,.59)));
        col=mix(palette(h*.49+.2),tip,rim*.9+light);
        alpha*=edge(.98,l)*(.26+.69*rim+light);
      `):(e||b(1,`
        r=fract(t*.79);
        float theta=tau*v, top=.5+.5*w;
        float petal=.5+.5*cos(11.*theta+.88*sin(5.*theta)+.94*r);
        float teeth=petal*petal*(.61+.39*sin(7.*theta+1.7*r));
        float crown=bell(sat(r*1.22));
        float reach=.13+1.73*pow(r,.66)+top*(.16+.42*crown+.37*teeth);
        p.xz=polar(theta)*reach+wind*.14*r*r;
        p.y=.049+top*crown*(.89+.31*petal+teeth*1.57+.21*sin(theta*4.+3.*r));
        sz=vec2(0.);
        h=.18+.49*top+.072*sin(13.*theta+8.*r);
        alpha=fade(r)*crown;
      `,`
        float y=.5+.5*q.y;
        float bend=.04*sin(23.*q.x+5.*r)+.038*sin(47.*q.x-8.*r);
        float x=q.x*9.+.12*sin(7.*y);
        vec2 cell=vec2(fract(x)-.5,2.38*(y-.43-bend));
        float erosion=.075+.15*smoothstep(.22,.71,r)+.082*cos(7.*floor(x));
        float dist=length(cell)-erosion;
        float lip=.95-y+bend;
        float highlight=edge(.055,abs(lip-.034))+.69*edge(.044,abs(dist-.04));
        float striation=edge(.047,abs(cell.x-.21+.086*sin(8.*y)));
        col=mix(palette(h),tip,sat(highlight+striation*.44));
        alpha*=edge(0.,-lip)*(1.-edge(0.,dist))*(.44+.3*y+.27*highlight);
      `,5,144,!0),!D&&!e&&b(91,`
        r=fract(t*.79-.12*a);
        float theta=tau*c;
        p.xz=polar(theta)*(.38+2.56*r+.27*d)+wind*.14*r*r;
        p.y=.09+bell(r)*(.15+.45*e);
        sz=vec2(.052+.19*b,.041+.11*b);
        h=.7+.3*f;alpha=fade(r)*.89;
      `,A,7),b(216,`
        r=fract(t*.79-a*.137);
        float velocity=.64+1.87*c;
        float height=.43+2.27*e;
        p.xz=polar(tau*b)*(.22+velocity*r)+wind*.17*r*r;
        p.y=.05+bell(r)*height;
        if(code==301.||code==302.||code==309.||code==310.){p.y+=1.2*(1.-r);p.x+=r*1.6;}
        vec2 outflow=polar(tau*b)*velocity+wind*.34*r;
        vec3 dir=mat3(modelViewMatrix)*vec3(outflow.x,height*(4.-8.*r),outflow.y);
        angle=-atan(dir.x,dir.y+.00001);
        float radius=.018+.087*f*f;
        sz=vec2(radius,radius*(1.12+.31*length(dir.xy)));
        alpha=fade(r);
      `,$,8),b(19,`
        r=fract(t*.79-a*.08);
        float z=max(.0,r-v*.31);
        float sp=.9+1.45*c;
        p.xz=polar(b*tau)*(.13+sp*z)+wind*.17*z*z;
        p.y=.035+bell(z)*(.89+1.67*e);
        p.xz+=polar(b*tau+1.571)*w*(.05+.19*d)*sin(3.14159*v)*(1.-r);
        sz=vec2(0.);h=.37+.46*v;alpha=fade(r)*.89;
      `,B,5,16));else if(a==="rain"||a==="snow"){let E=a==="snow",O=!!t.hailFall,k=E?t.lightSnow?520:1110:t.drizzleRain?710:1780,it=`
      float speed=${E&&!O?".123+b*.108":".94+b*.6"};
      r=fract(a+t*speed);
      p.xz=vec2((c-.5)*19.,(d-.5)*15.);
      vec2 drift=wind*.96;
      if(code==53.||code==58.||code==59.)drift+=vec2(3.8,1.);
      p.xz+=drift*(r-.5);
      p.y=9.*(1.-r)+.06;
      alpha=.54+.42*e;h=.55+.45*f;
    `;E&&!O?b(k,it+`
        p.xz+=polar(t*1.78+c*tau)*(.13+.38*d)*turb;
        if(code==59.)p.y*=.19;
        angle=a*tau+t*d;sz=vec2(.026+.056*e*e)*(mode==2.?1.45:1.);
      `,`
        float a=abs(mod(atan(q.y,q.x)+tau/12.,tau/6.)-tau/12.);
        vec2 ray=l*polar(a);
        float trunk=length(ray-vec2(min(.81,ray.x),0.))-.081;
        vec2 limb=ray-vec2(.43,0.);
        vec2 axis=vec2(.78,.626);
        float branch=length(limb-axis*clamp(dot(limb,axis),0.,.31))-.056;
        float crystal=edge(0.,min(trunk,branch));
        col=mix(col,tip,crystal);
        alpha*=mode==0.?1.-smoothstep(.23,1.,l):sat(crystal+.36*(1.-l));
      `):O?b(520,it+`
        if(r>.79)p.y=.07+bell((r-.79)/.21)*.58*e;
        else p.y=9.*(1.-r/.79)+.07;
        sz=vec2(code==60.?.03+.036*e:.078+.084*e);
      `,$):(b(k,it+`
        vec3 dir=mat3(modelViewMatrix)*vec3(-drift.x,9.,-drift.y);
        angle=-atan(dir.x,dir.y);
        sz=vec2(.008+.011*b,.089+.21*e);
        if(code==51.)sz*=.61;
        if(code==55.){sz=vec2(.073,.124)*(.5+e);p.z=4.;}
      `,t.lensRain?$:`
        float shaft=length(vec2(q.x,q.y-clamp(q.y,-.71,.66)))-.33*(1.18-.64*q.y);
        col=mix(col,tip,edge(.14,length(q-vec2(0.,-.59))));
        alpha*=edge(.0,shaft)*(.69-.31*q.y);
      `,7),b(Math.floor(k/4),it+`
        r=fract(a+t*speed+.42)/.42;
        alpha*=r>1.?0.:fade(r);
        p.y=.047;p.xz+=drift*(1.-fract(a+t*speed));
        sz=vec2(.07+.22*r);flatOnGround=true;
      `,j,3))}else if(a==="wind"||a==="leaves"){let E=`
      vec2 dir=length(wind)>.001?normalize(wind):vec2(1.,0.);
      vec2 side=vec2(-dir.y,dir.x);
      float speed=.23+.036*length(wind)+.12*d;
      r=fract(a+speed*t);
      float u=(r-.5)*8.;
    `;(a==="wind"||t.windLeaves)&&b(a==="wind"?13:5,E+`
        u+=(v-.5)*4.;
        float curl=smoothstep(-1.6,1.6,u)*tau;
        float amp=.24+.39*e;
        float thick=${s?"(.044+.089*b)":"(.014+.052*b)"}*w*bell(v);
        float puff=sin(1.48*u+6.*c+t)*.36;
        p.y=.72+b*3.1+(puff+amp*(1.-cos(curl)))*turb+thick;
        p.xz=dir*(u+sin(curl)*amp*turb)+side*((e-.5)*4.+.39*sin(u*.98+c*tau)-thick*.6);
        if(code==115.||code==146.)p.y*=.37;
        if(code==134.){p.x=sign(e-.5)*(3.+e);p.z=u;p.y=.55+b*4.+thick;}
        sz=vec2(0.);alpha=fade(r)*(.49+.38*c)*pow(bell(v),.46);
        h=.46+.53*v;
      `,s?`
        float a=n2(vec2(q.x*4.-time*2.35,k*47.));
        float w=q.y+.46*(a-.5);
        float n=n2(vec2(q.x*4.-time*3.1,w*7.+k*23.))*.65+.35*n2(vec2(q.x*9.-time*5.1,w*19.));
        col=mix(col,tip,.2+.46*n);
        alpha*=pow(max(.0,1.-abs(q.y)),1.6)*(.09+.4*n*n)+.16*exp(-abs(w)*56.)*a;
      `:"alpha*=edge(.99,abs(q.y));col=mix(col,tip,.45+.37*q.y);",5,60),s&&b(a==="wind"?75:29,E+`
      vec2 d2=dir*(u+.3*turb*sin(c*12.+t*2.))+side*(c-.5)*8.;
      p=vec3(d2.x,.22+(1.5+e*2.)*b+turb*.13*sin(t+u*1.7),d2.y);
      sz=vec2(1.46,.29)*(.43+.65*a);
      angle=.13*sin(3.*t+b*18.);
      h=.24+.6*e;alpha=fade(r)*.089;
    `,m,4),b(a==="wind"?82:110,E+`
      float spinAngle=t*(1.3+b)+c*tau;
      p.xz=dir*u+side*((e-.5)*5.2+.67*turb*cos(spinAngle));
      p.y=.37+b*4.+.4*sin(u*1.5+f*tau)*turb;
      if(code==103.||code==574.||code==11.){
        p.xz=polar(tau*c+r*7.)*(.46+e*1.64)+wind*.17*r;
        p.y=.16+4.*r+.21*sin(spinAngle);
      }
      if(code==104.||code==94.||code==143.||code==236.)p.y=4.8*(1.-r)+.32*sin(spinAngle);
      angle=t*(1.8+c*3.)+b*tau;
      sz=vec2(.064+.084*f,.036+.05*f)*vec2(1.,.31+.69*abs(cos(spinAngle)));
      alpha=fade(r);h=b;
    `+(a==="wind"?s?"sz*=.18;":"sz*=.29;":s?"sz*=.77;":""),a==="wind"?l:s?`
      float vein=q.y-.19*q.x*q.x;
      float xx=q.x;
      float grain=n2(q*32.+k*94.);
      float dist=abs(vein)*.92+xx*xx+grain*.11+.049*sin(xx*21.+vein);
      vec3 albedo=palette(.11+h*.53+.17*smoothstep(-.19,.06,vein));
      float grooves=fract(5.*(xx-abs(vein)*.58));
      float rib=(1.-smoothstep(.0,.13,grooves))*smoothstep(.0,.2,abs(vein));
      float spine=1.-smoothstep(.006,.065,abs(vein));
      float lit=.24+.42*grain+.21*sin(time*2.+k*11.)+.26*(1.-abs(xx));
      col=albedo*lit+tip*(rib*.11+spine*.24+.05*grain);
      if(code==104.||code==94.){dist=l+.31*max(0.,q.x-3.*abs(q.y));col=palette(.33+.5*h+.17*q.x)*lit;}
      if(code==133.||code==118.||code==137.)dist=max(abs(q.x),abs(vein))+.1*grain;
      if(code==144.||code==117.)dist=abs(vein)*2.1+q.x*q.x;
      alpha*=edge(.94,dist);
    `:`
      float bend=q.y-.19*q.x*q.x;
      float dist=abs(bend)*.98+q.x*q.x;
      col=palette(.06+h*.71+step(0.,bend)*.2);
      if(code==104.||code==94.){
        dist=l+.21*max(0.,q.x-3.*abs(q.y));col=palette(.23+.6*h+.23*q.x);
      }else if(code==133.||code==118.||code==137.)dist=max(abs(q.x),abs(bend));
      else if(code==144.||code==117.)dist=abs(bend)*2.1+q.x*q.x;
      else col=mix(col,tip,.55*edge(.06,abs(bend)));
      alpha*=edge(.93,dist);
    `,8)}else if(a==="motes"||a==="fireflies"||a==="stars"){let E=a==="fireflies",O=a==="stars",k=`
      r=fract(a+t*(.16+.14*e));
      vec2 orbit=polar(c*tau+t*(.51+.7*b));
      p.xz=orbit*(.5+2.35*d)+wind*.17*(r-.5)+polar(r*11.+b*tau)*.3*turb;
      p.y=.17+r*(2.49+2.2*f);
      if(code==150.){p.xz=polar(b*tau)*c*2.9;p.y=4.*a;r=a;}
      if(code==90.||code==950.)p.y=4.86-p.y;
      if(code==994.){p.xz*=.17;p.y*=.56;}
      h=.31+.55*e;
      alpha=fade(r)*(.69+.31*sin(c*tau+t*(2.7+3.*e)));
    `;E?(b(t.butterflies?29:82,k+`
        p.y=.62+2.5*d+.46*sin(t*1.92+a*tau);
        p.xz+=polar(5.*t+6.*e)*(.099+.21*turb);
        if(code==592.)p.xz=vec2((r-.5)*5.,.66*sin(r*7.)+.4*c);
        if(code==112.){angle=sin(a+t*3.)*.52;sz=vec2(.19*(.48+.52*abs(cos(12.*t+b*tau))),.16);}
        else sz=vec2(.09+.2*f);
      `,t.butterflies?`
        float wing=length((abs(q)-vec2(.48,.37))*vec2(2.42,1.87));
        ${s?`
        wing+=.058*sin(24.*q.y)+.08*n2(q*19.);
        col*=.52+.19*cos(atan(abs(q.y),abs(q.x))*53.);
        `:""}
        float body=edge(.09,abs(q.x)+q.y*q.y*.21);
        col=mix(col,base,max(body,step(.74,wing)));
        col=mix(col,tip,edge(.16,length(abs(q)-vec2(.58,.55))));
        alpha*=sat(body+edge(.97,wing));
      `:`
        float g=max(0.,1.-l);
        col=mix(col,tip,smoothstep(.48,.88,g));
        ${s?`
        float flick=.71+.29*sin(time*5.27+k*61.);
        col=col*(1.+4.*exp(-l*23.))*flick;
        alpha*=edge(.056,l)+g*g*g*.37;
        `:"alpha*=edge(.17,l)+g*g*.91;"}
      `,9),t.butterflies||b(28,k+`
          p.y=.62+2.5*d+.46*sin(t*1.92+a*tau);
          sz=vec2(.42+.35*f);alpha*=.18;
        `,l,6)):s?(b(O?82:234,k+`
          angle=.23*cos(a*79.)+.072*sin(t*.4);
          sz=vec2(.066+d*d*d*.32)*(.25+.75*alpha);
          if(${O?"false":"true"})sz*=.41;
          if(code==150.)angle=0.;
        `,`
          float center=exp(-31.*l);
          float diffraction=exp(-abs(q.y)*155.)*.49+exp(-abs(q.x)*127.)*.26;
          float n=pow(max(0.,1.-l),4.);
          col=mix(mid,tip,smoothstep(.03,.94,center))*(1.71+center*3.);
          alpha*=edge(.045,l)+n*.16+diffraction*sqrt(n);
        `,9),b(36,k+`
          angle=.2*t;sz=vec2(.45+b*.33);alpha*=.13;
        `,l,6)):(b(O?78:184,k+(O?`
        angle=.28*sin(t*2.+b*tau);sz=vec2(.16+.27*d*d)*(.33+.67*alpha);
      `:"sz=vec2(.037+.086*d*d);"),O?M:w,8),O||b(18,k+"sz=vec2(.14+.08*d);angle=.19*sin(t*1.34+c);",M,9))}else if(a==="waterfall"){let E=`
      float narrow=code==152.||code==175.||code==186.||code==187.||code==189.||code==190.||code==640.? .28:1.;
      float xx=(b-.5)*3.1;
      p.xz=vec2(xx*narrow,.45*(c-.5))+vec2(.05*sin(t*3.+xx*2.),.38*sqrt(r));
      p.y=.04+(1.-r)*4.68;
      p.xz+=wind*r*r*.053;
      if(code==155.&&r>.48)p.x+=sign(xx)*(r-.48)*.7;
    `;b(34,`
      r=v;
    `+E+`
      p.x+=w*(.094+.11*e)*narrow+.038*cos(7.*r+t*2.3+c*14.)*turb;
      sz=vec2(0.);h=.21+.41*a+.14*v;alpha=.84;
    `,`
      float n=n2(vec2(q.y*1.4+k*83.,r*3.15-time*3.74));
      col=palette(h+.26*(n-.5)+.22*smoothstep(.81,.99,abs(q.y)));
      alpha*=smoothstep(.0,.08,r);
    `,4,18),b(304,`
      r=fract(t*(1.08+.43*d)+a);
      r=r*(.34+.66*r);
    `+E+`
      angle=.04*wind.x*r;sz=vec2(.013+.026*d,.08+.56*e*r);
      h=.67+.33*f;alpha=fade(r)*.81;
    `,"alpha*=edge(.98,abs(q.x)+q.y*q.y);",6),b(58,`
      r=fract(a+t*(.53+.61*e));
      p.xz=vec2((c-.5)*3.,.34+(b-.5)*.8)+polar(d*tau)*.56*r+wind*.13*r;
      p.y=.07+.58*r;sz=vec2(.14+.36*r);h=.62+.35*f;alpha=fade(r)*.78;
    `,A,7),ht(111)}else if(a==="fountain"){let E=`
      float azimuth=(code==171.?floor(b*8.)/8.:b)*tau;
      float height=code==171.?2.47:(2.64+1.91*c);
      float span=code==171.?2.05:.36+1.48*d;
      if(code==172.){height=.82;span=1.65;azimuth=.51;}
      if(code==956.){height+=.52*cos(3.*t+b);span=1.88;}
      p.y=.05+bell(r)*height;
      p.xz=polar(azimuth)*(r*span)+wind*.21*r*r;
      if(code==956.) p.xz+=polar(floor(e*5.)*tau/5.)*1.29;
      p.xz+=polar(e*tau+r*7.)*.044*turb;
    `;b(25,`
      r=v;
    `+E+`
      p.xz+=polar(azimuth+1.57)*w*(.03+.09*a)*(1.-v*.56);
      sz=vec2(0.);h=.36+.23*b+.19*sin(33.*v-14.*t);alpha=.72;
    `,B+"alpha*=1.-smoothstep(.61,.99,r);",4,38),b(231,`
      r=fract(a+t*(.64+.32*c));
    `+E+`
      p.xz+=polar(f*tau)*r*.35;
      vec2 motion=polar(azimuth)*span+wind*.42*r;
      vec3 velocity=mat3(modelViewMatrix)*vec3(motion.x,height*(4.-8.*r),motion.y);
      angle=-atan(velocity.x,velocity.y+.00001);
      sz=vec2(.025+.051*c,.034+.11*d*abs(2.*r-1.));h=.55+.4*f;alpha=fade(r);
    `,$,7),ht(73)}else if(a==="wave")if(!!t.riverWave)b(34,`
        p=vec3((v-.5)*5.1,.12+.04*sin(v*13.-4.*t+2.*i),(i-.5)*2.33+.13*w);
        p.z+=.35*sin(5.*v+t*.45)+wind.y*.045*v;
        sz=vec2(0.);alpha=fade(v);h=.13+b*.36;
      `,`
        float n=n2(vec2(q.x*4.-time*2.1,k*81.+q.y*.5));
        col=palette(h+.19*n+.42*smoothstep(.72,.93,n));
      `,4,35),b(93,`
        r=fract(a+.86*t);p=vec3((r-.5)*5.1,.18+.06*sin(r*13.-4.*t+2.*c),(c-.5)*2.33);
        p.z+=.35*sin(5.*r+t*.45)+wind.y*.045*r;
        sz=vec2(.09+.21*d,.019+.04*b);flatOnGround=true;alpha=fade(r);h=.66+.28*e;
      `,"alpha*=edge(.88,l);",5);else{let O=`
        float z=p.z;
        float water=1.+.11*sin(z*3.+t*3.)+.06*sin(z*7.-t*4.)*turb;
        float curl=smoothstep(.57,1.,u);
        p.x=(r-.5)*4.41-.94*sin(u*4.32)+.64*curl+.09*wind.x+.08*sin(z*5.+t*4.)*curl;
        p.y=.06+water*(1.-cos(u*3.87))*1.42-.59*curl*curl;
      `;b(16,`
        r=fract(t*.47);
        float u=v;
        p.z=(i-.5)*4.76+w*.17;
      `+O+`
        sz=vec2(0.);h=.14+.46*v+.12*a;alpha=fade(r)*.89;
      `,`
        float u=.5+.5*q.x;
        float n=n2(vec2(q.x*5.-3.*time,k*10.+q.y*.6));
        float vein=q.y+.17*sin(11.*u+4.*time+k*9.)+.36*(n-.5);
        float glint=edge(.062,abs(vein-.32))+.55*edge(.046,abs(vein+.48));
        float crest=smoothstep(.66,.93,u+.27*(n-.5));
        float flecks=edge(.19,length(vec2(fract(u*12.-1.8*time)-.5,vein-.35)));
        col=palette(h*.7+.21*n+.16*glint+.42*crest)+tip*flecks*crest;
        alpha*=smoothstep(0.,.09,u);
      `,5,39),D||b(56,`
        r=fract(t*.47);
        float u=.72+.22*c;
        p.z=(i-.5)*4.77;
      `+O+`
        p.y+=.14+.09*sin(8.*t+14.*i);
        sz=vec2(.14+.21*e,.11+.15*b);
        angle=.36*sin(3.*t+i*6.);alpha=fade(r)*.78;
      `,A,6),b(191,`
        r=fract(t*.47);
        float u=.69+.19*f;
        p.z=(c-.5)*4.84;
      `+O+`
        float v2=fract(a+1.65*t);
        float height=.26+.76*e;
        p.x+=v2*(1.15+d);p.y+=bell(v2)*height-v2*v2*2.08;
        p.xz+=wind*.18*v2*v2;
        vec3 velocity=mat3(modelViewMatrix)*vec3(1.15+d,height*(4.-8.*v2)-4.16*v2,.0);
        angle=-atan(velocity.x,velocity.y+.00001);
        sz=vec2(.017+.071*b*b,.026+.145*b*abs(2.*v2-1.));alpha=fade(v2)*fade(r);h=.62+.38*f;
      `,$,7)}else if(a==="flame"){let E=!!t.flameJet,O=!!t.candleFlame;b(1,`
      flatOnGround=true;p.y=.049;
      sz=vec2(code==205.?.84:2.08)*(1.+.037*sin(t*11.));h=.51;
      if(code==405.||code==420.||code==233.)p.x=-1.52;
    `,l,2,1,!0);let k=`
      p.xz=polar(tau*c)*(.79-.59*r)*e+wind*.29*r*r;
      p.xz+=polar(2.6*t+a*tau+6.*r)*(.03+.19*r)*turb;
      p.y=.11+r*(1.85+1.93*b);
      float span=(1.-r*.78)*(.33+.47*d);
      angle=atan(-.21*wind.x*r+.19*sin(4.*r+t*3.+e*13.),1.);
      if(code==205.||code==201.){p.xz*=.38;span*=.59;p.y*=.77;}
      if(code==435.)p.x+=sign(f-.5)*.81;
      if(code==233.||code==405.||code==420.){
        p=vec3(r*4.58-2.2,1.43+p.x*(.21+1.45*r),p.z);
        angle-=1.571;span*=.67+1.18*r;
      }
      sz=vec2(span,span*1.98);
    `;b(O?10:29,`
      r=fract(a+t*(.74+.48*b));
    `+k+`
      alpha=fade(r)*.89;
    `,`
      float y=.5+.5*q.y;
      vec2 xy=vec2(q.x*1.84+k*61.,y*3.48-2.7*time);
      float n=.66*n2(xy)+.34*n2(xy*2.35+time*.33)-.5;
      float swish=.14*sin(6.*y+time*4.9+k*7.)*y;
      float width=abs(q.x+swish)+.11*y;
      float d=width+.82*q.y*q.y+.37*y+n*.52;
      float heat=sat(1.-.7*d-.5*r);
      if(mode==2.)heat=floor(heat*4.)*.33;
      col=code==424.?palette(1.-heat):palette(heat);
      alpha*=mode==0.?sat((1.-d)*1.62):edge(.92,d);
    `,6),b(O?6:15,`
      r=fract(a+t*(.85+.22*b));
    `+k+`
      p.y*=.71;p.z+=.13;sz*=.69;alpha=fade(r);
    `,`
      float x=q.x+.21*sin(time*6.+q.y*4.+k*23.);
      float dist=abs(x)*1.13+q.y*q.y*.83+.34*q.y;
      col=palette(.93-.36*r-.17*dist);
      alpha*=mode==0.?sat(1.-dist):edge(.69,dist);
    `,7),!e&&!E&&!O&&et(51)}else if(a==="sparks")e||t.risingSparks?et(e?183:225):(b(220,`
        r=fract(a+t*(.84+.52*e));
        vec2 direction=polar(b*tau);
        float speed=1.38+1.69*d, elevation=1.4+1.6*c;
        p.xz=direction*r*speed+wind*.15*r*r;
        p.y=1.14*(1.-r)+bell(r)*elevation;
        if(code==37.||code==289.){p.y*=.46;p.x+=1.36*r;}
        vec3 dir=mat3(modelViewMatrix)*vec3(direction.x*speed,elevation*(4.-8.*r)-1.14,direction.y*speed);
        angle=-atan(dir.x,dir.y);
        sz=vec2(.047+.038*f,.09+.052*length(dir.xy))*(1.-r*.68);
        h=.53+.42*b;alpha=fade(r);
      `,w,9),b(1,`
        p.y=code==37.||code==289.?.53:1.13;
        sz=vec2(1.05,.92)*(.89+.099*cos(21.*t));h=.72;
      `,l,8,1,!0));else if(a==="burst"){let E=`
      float pulse=fract(.67*t);
      float stepId=code==418.?floor(c*3.):0.;
      r=fract(pulse-.15*stepId-.084*b);
      float reach=1.-pow(1.-r,3.);
      vec2 dir=polar(a*tau);
      float height=1.36;
      float speed=1.13+1.83*d;
      p.xz=dir*speed*reach+wind*.23*r*r;
      if(code==418.)p.x+=1.76*(stepId-1.);
      p.y=height*(1.-r)+bell(r)*(.22+2.54*e);
      alpha=fade(r);
    `;b(178,E+`
      vec3 velocity=mat3(modelViewMatrix)*vec3(dir.x*speed,2.4*e-.42-r*1.43,dir.y*speed);
      angle=-atan(velocity.x,velocity.y);
      sz=vec2(.063+.084*b,.17+(1.-r)*.83*f)*(1.-.63*r);
      h=.78-.43*r+.25*d;
    `,`
      float dist=abs(q.x)+abs(q.y)*.86;
      col=mix(col,tip,edge(.34,dist));
      alpha*=edge(.81,dist);
    `,8),b(26,E+`
      p.xz*=.59;p.y*=.88;sz=vec2(.29+.74*r);angle=a*tau+t;
      alpha*=1.-r;h=.81-.67*r;
    `,m,5),b(1,`
      r=fract(.67*t);p.y=1.37;sz=vec2(.36+2.6*pow(r,.43));
      h=.88;alpha=max(0.,1.-1.4*r);angle=r*1.4;
    `,M,10,1,!0)}else a==="shards"&&(b(94,`
      r=fract(.64*t-.14*b);
      float az=tau*a, width=.042+.138*d*d, height=width*(1.38+1.28*f);
      ${s?"width*=.24+.78*f*f;height*=.39+.81*e*e;":""}
      vec2 dir=polar(az);
      float fall=min(r/.78,1.);
      p.xz=dir*(.26+2.41*c)*pow(r,.71)+wind*.12*r*r;
      p.y=1.2*(1.-fall)+bell(fall)*(.48+2.34*e)+.11;
      if(r>.78)p.y+=bell((r-.78)/.22)*.39*e;
      if(code==120.||code==584.||code==643.){
        r=fract(a+t*.19);
        p.xz=polar(t*1.27+tau*d)*(.33+1.69*b)+wind*.1*r;
        p.y=.28+4.18*r;
      }
      if(code==635.||code==452.||code==391.){
        height*=1.71;
        p.x=(r-.5)*5.7;p.y=1.61+(e-.5)*2.8*r;
      }
      float phi=v*tau+r*7.+c*tau;
      vec3 point=vec3(cos(phi)*width,0.,sin(phi)*width);
      if(w>0.)point=vec3(0.,height,0.);
      point.xy=spin(r*8.+az)*point.xy;
      point.yz=spin(4.*r+d*tau)*point.yz;
      p+=point;h=.24+.39*b+.2*cos(phi)+.1*w;sz=vec2(0.);
      alpha=fade(r);
    `,`
      ${s?`
      vec3 norm=normalize(cross(dFdx(vec3(q,h)),dFdy(vec3(q,h)))+vec3(.00001));
      float noise=n2(q*28.+k*79.);
      float streak=abs(sin(h*17.+time*2.41));
      float edgeF=pow(streak,34.)*pow(abs(norm.z),6.);
      col=palette(.23+.56*h)*(.16+.48*noise+.23*abs(norm.y))+tip*(.08+edgeF*1.54);
      `:"col=palette(h+.18*step(.5,q.y));"}
      if(code==219.)col=.53+.47*cos(k*tau+vec3(0.,2.1,4.2));
    `,7,5),b(72,`
      r=fract(.64*t-.12*b);
      p.xz=polar(tau*a)*(1.+1.86*e)*r+wind*.11*r;
      p.y=1.17*(1.-r)+bell(r)*(.13+1.97*c);
      sz=vec2(.023+.05*b);h=.73+.26*f;alpha=fade(r);angle=a*tau+6.*r;
    `,"alpha*=edge(.91,abs(q.x)+abs(q.y));",8));return(E,O=0,k=0)=>{_.time.value=E,_.wind.value.set(O,k)}}import*as V from"three";var wa=`
  float light,unused;
  float u=uv.x;
  vec4 crossPoint=evaluatePath(tm,u,light);
  vec3 start=evaluatePath(tm,max(0.,u-.0017),unused).xyz;
  vec3 endPoint=evaluatePath(tm,min(1.,u+.0017),unused).xyz;
  vec3 tangent=normalize(endPoint-start+vec3(.000001));
  vec3 lift=vec3(-sin(strand.x),cos(strand.x),.0);
  if(loopArc>.5)lift=vec3(0.,1.,0.);
  if(crescent>.5||whip>.5||storm>.5||thrust>.5)lift=vec3(0.,.0,1.);
  vec3 across=normalize(cross(tangent,lift)+vec3(.000001));
  vec3 lateral=normalize(cross(across,tangent)+vec3(.000001));
  float twist=.27*cos(tm*3.1+strand.w*3.+4.*u)+.17*strand.w;
  vec2 bevel=vec2(cos(twist),sin(twist));
  vec3 n=bevel.x*across+bevel.y*lateral;
  vec3 b=bevel.x*lateral-bevel.y*across;
  float theta=TAU_*uv.y;
  vec2 section=vec2(cos(theta),sin(theta));
  float radius=crossPoint.w*(.79+.31*sin(u*PI_));
  float torque=.24+.37*pow(max(0.,sin(u*PI_)),.71);
  float blade=section.x-.53+.11*sin(tm*3.1+23.*u)*turb;
  float spine=section.y*torque*(1.-.52*abs(section.x));
  vec3 position3=crossPoint.xyz+radius*(n*blade+b*spine);
  mv=modelViewMatrix*vec4(position3,1.);
  vn=normalMatrix*normalize(n*section.x*torque+b*section.y);
  vp=vec3(section,strand.w);
  vis=light;
`,ba=`
  float u=uv0.x;
  float phase=variation+.76*vp.z;
  float w=vp.x;
  float flow=mist(vec2(u*7.7-tm*1.72,phase+2.7*w));
  float ridges=mist(vec2(u*12.61-tm*3.87,phase+13.69*w+flow));
  float along=sin(3.14159265*u);
  float scallop=(flow-.49)*.54+(ridges-.47)*.34;
  float width=clamp(.65*fwidth(w),.016,.53);
  float weld=abs(w+.48+.6*scallop);
  float hair=exp(-weld/(.022+width))*(.053/(.053+width));
  float streak=abs(w-.051+.43*scallop);
  hair+=.79*exp(-streak/(.019+width))*(.036/(.036+width));
  float edge=smoothstep(.72,.989,w);
  float erosion=smoothstep(-1.,-.39,w+scallop);
  float facing=clamp(abs(dot(normalize(vn),normalize(ve))),0.,1.);
  float fresnel=pow(1.-facing,2.4);
  float locus=exp(-20.*abs(u-.231-.069*sin(3.*tm)));
  float spectral=.6*pow(max(0.,w),6.)+.49*hair+.13*locus;
  vec3 shade=mix(c0*.19,c1,.21+.17*flow);
  col=mix(shade,mix(c1,c2,.68),clamp(.22*fresnel+.25*ridges+spectral,0.,1.));
  col+=c2*(hair*.73+edge*(.47+.71*flow)+.39*fresnel);
  col*=.67+.55*flow;
  a=(.31+.47*flow+.33*hair)*erosion*smoothstep(.025,.31,along);
  a*=.34+.87*pow(max(0.,u),.23);
  if(mode>.65){
    a*=.66;
    col=floor(col*5.+.41)*.2;
  }
`;import*as de from"three";var lo=`
  attribute vec4 strand,loomId;
  const float PI_ = 3.14159265359;
  const float TAU_ = 6.28318530718;
  float unit(float x){return clamp(x,0.,1.);}
  float bell(float v){return max(0.,sin(PI_*unit(v)));}
  float fade(float t,float t0,float t1,float t2,float t3){
    return smoothstep(t0,t1,t)*(1.-smoothstep(t2,t3,t));
  }
`,io=`
  float light,unused;
  vec4 v=evaluatePath(tm,uv.x,light);
  float stepX=uv.x<.998?.001:-.001;
  vec3 dir=evaluatePath(tm,uv.x+stepX,unused).xyz-v.xyz;
  vec3 forward=mat3(modelViewMatrix)*dir*sign(stepX);
  mv=modelViewMatrix*vec4(v.xyz,1.);
  // Perspective differential, including the z component of the stroke.
  vec2 slope=forward.xy+forward.z*mv.xy/max(.025,-mv.z);
  vec2 side=vec2(-slope.y,slope.x)/max(.000001,length(slope));
  mv.xy+=side*(2.*uv.y-1.)*v.w*length(modelViewMatrix[0].xyz);
  vis=light;
  vp=vec3(strand.xy,strand.w);
`,ro=`
  attribute vec4 grain;
  uniform float wakeAge,wakeSpeed;
`,no=`
  float age=fract(grain.z+tm/(wakeAge*(.64+.82*grain.x)));
  float seconds=age*wakeAge*(.64+.82*grain.x);
  float light;
  vec4 src=evaluatePath(tm-seconds,.025+.92*grain.w,light);
  float angle=TAU_*grain.y;
  vec3 dir=vec3(cos(angle),1.85*(grain.x-.39),sin(angle));
  float power=wakeSpeed*(.21+1.79*grain.w);
  vec3 kick=power*dir;
  vec3 buoyancy=vec3(.11*wind.x,-.77*power,.11*wind.y);
  vec3 loc=src.xyz+dir*src.w*(grain.z-.21)+seconds*(kick+buoyancy*seconds);
  vec3 speed=mat3(modelViewMatrix)*(kick+2.*buoyancy*seconds);
  vec2 axis=speed.xy/max(.0001,length(speed.xy));
  float width=(.016+.043*grain.x*grain.x)*(.73+.38*grain.y);
  float height=width*(1.1+min(5.,1.24*length(speed.xy)));
  mv=modelViewMatrix*vec4(loc,1.);
  mv.xy+=(vec2(-axis.y,axis.x)*width*position.x+axis*height*position.y)*2.*length(modelViewMatrix[0].xyz);
  vis=light*fade(age,.0,.051,.23,1.)*smoothstep(.0,.11,loc.y+1.9);
  vp=grain.xyz;
`,co=`
  float d=length(vec2(p.x*1.65,p.y));
  float radius=.17+.12*mode;
  float heart=1.-smoothstep(radius-.13,radius+.07+fwidth(d)*.48,d);
  float blush=exp(-5.*d*d);
  a=(.82*heart+.9*blush)*(1.-smoothstep(.67,.98,r))*(.62+.38*sin(vp.z*178.+tm*5.));
  col=mix(c1,c2,sat(.23+vp.x*.39+heart*.65))*(1.62+heart*2.7);
`;function fo(d){return`
    float t=uv0.x;
    float shift=variation+vp.x*2.87;
    vec2 adv=vec2(t*6.28-tm*2.1+shift,p.y*1.62);
    float sweep=mist(adv*.73+vec2(.24*tm,4.));
    float flow=mist(adv*vec2(1.7,4.2)+vec2(-tm,.94*sweep));
    float ripple=${d?"mist(adv*vec2(3.1,8.2)+vec2(-1.72*tm,2.1*flow))":"flow"};
    float q=.61*sweep+.29*flow+.1*ripple;
    float bend=(q-.5)*turb*.48;
    float w=p.y+bend;
    float d=abs(w+.08);
    float aa=clamp(.65*fwidth(w),.011,.38);
    float hot=exp(-d*d/(.014+.039*aa));
    float blade=ink(w-.065,.019+.65*aa);
    float thread=ink(w+.38+.12*(sweep-.5),.011+.24*aa);
    float wisp=ink(w-.38+.21*(flow-.5),.013+.31*aa);
    float fibers=exp(-abs(ripple-.52)*22.)*smoothstep(.19,.62,flow);
    float envelope=1.-smoothstep(.49,1.,abs(p.y));
    float veil=exp(-3.3*w*w)*(.21+.76*flow+.34*ripple);
    float luminous=.76*hot+.74*blade+.47*thread+.27*wisp+.57*fibers*veil;
    float scatter=.69*veil+1.1*luminous;
    float along=.7+.51*sweep+.27*sin(t*21.-tm*5.1+shift);
    float cutout=mix(1.,smoothstep(.16,.71,flow+.26*hot+.19*ripple),.7);
    float edgeLight=clamp(luminous+.41*veil,0.,1.);
    vec3 dye=mix(c0*.42,c1,.14+.77*edgeLight);
    vec3 tip=mix(c2,vec3(1.),.24*smoothstep(1.13,1.9,luminous));
    col=mix(dye,tip,smoothstep(.35,1.47,luminous))*(.49+1.55*luminous);
    a=scatter*envelope*along*cutout;
    float cell=smoothstep(.41-aa,.49+aa,scatter);
    float line=smoothstep(1.23-aa,1.31+aa,scatter);
    col=mix(col,mix(c1,c2,line+.12*hot)*1.21,.87*mode);
    a=mix(a,(cell*.76+line*.33)*envelope,.84*mode);
  `}function za({draw:d,recipe:t,hash:a,detail:z,root:S}){let{density:Z=1,mod:F=!1,lod:T=0}=t;return({parent:n=S,count:e,path:s,data:D,specs:X={},knots:_=70,spray:W=300,age:y=.53,speed:x=1.38,order:I=4,solids:b=0})=>{let l=Object.fromEntries(Object.entries(X).map(([m,j])=>[m,{value:j}])),M=Object.keys(X).map(m=>"uniform float "+m+";").join(`
`)+lo+s,$=Array.from({length:e},(m,j)=>D(j)),w=(m,j,J,g=1)=>{let ht=new de.InstancedBufferGeometry().copy(new de.PlaneGeometry(1,1,j,g));ht.instanceCount=m;let et=new Float32Array(4*m),E=new Float32Array(4*m),O=J&&new Float32Array(4*m);for(let k=0;k<m;k++){let it=$[k%e];if(et.set(it.slice(0,4),4*k),it.length>4&&E.set(it.slice(4),4*k),J)for(let L=0;L<4;L++)O[k*4+L]=a(9019+4*k+L)}return ht.setAttribute("strand",new de.InstancedBufferAttribute(et,4)),$[0].length>4&&ht.setAttribute("loomId",new de.InstancedBufferAttribute(E,4)),J&&ht.setAttribute("grain",new de.InstancedBufferAttribute(O,4)),ht},A=Math.max(14,Math.round(_*(z?T===0?1:.79:T===3?.34:.53)));if(b>0&&!F){let m=w(b,A,!1,z?14:7),j=d(m,ba,n,I-1,wa,M,l);j.frustumCulled=!1,j.name="Edge · profiled wake"}let B=d(w(e,A,!1),fo(z),n,I,io,M,l);if(B.frustumCulled=!1,B.name="Strands",!F&&W&&T!==3){let m=Math.max(18,Math.round(W*Z*(z?1:.52))),j=d(w(m,1,!0),co,n,I+2,no,M+ro,{...l,wakeAge:{value:y},wakeSpeed:{value:x}});j.material.blending=de.AdditiveBlending,j.frustumCulled=!1,j.name="Wake"}return B}}var ka=`
  vec4 evaluatePath(float t,float u,out float light) {
    float q=t/period;
    float phase=q-strand.y+.271;
    if(looping>.5)phase=fract(phase);
    float v=strand.z;
    float history=unit(u*(.97+.16*strand.w)+.024*v);
    float sweep=smoothstep(.0,.56,phase);
    float retention=fade(phase,.035,.23,.54,1.08);
    float cut=(-.82+sweep*1.68-history*.91)*PI_;
    float side=sin(v*4.8+.088)*.11*v;
    float orbit=2.58+side-.088*v;
    float offset=sin(u*PI_)*(.074+.036*v);
    float along=sin(cut)*orbit;
    float z=cos(cut)*orbit;
    float raise=side+heightStep*strand.x;
    float angle=strand.x;
    if(thrust>.5){
      along=6.28*(sweep-.5)-u*2.83;
      raise+=.09*sin(u*6.);
      z=.49*sin(t*5.+u);
    }
    if(whip>.5){
      along=(sweep-.49)*2.1+2.67-5.73*u;
      z=.67*sin(u*10.-t*5.);
      raise+=1.17*sin(u*8.15-t*6.6)*sin(2.84*u);
    }
    if(storm>.5){
      along=(sweep-.49)*3.3+2.9-5.8*u;
      z=1.2+1.6*strand.w+sin(u*PI_)*.55;
      raise+=sin(angle*22.)*.93;
    }
    // A convex wave front receding in depth after the primary cut.
    if(crescent>.5){
      float a=(.5-u)*2.73;
      along=sin(a)*2.36;
      raise+=cos(a)*2.53-1.6;
      z=3.-5.4*smoothstep(.32,1.,phase);
    }
    if(claws>.5)raise+=(loomId.x-1.)*.47;
    float x=along*cos(angle)-raise*sin(angle);
    float y=along*sin(angle)+raise*cos(angle);
    if(loopArc>.5){
      x=along;
      y=.27*sin(cut*2.)+side;
    }
    float soften=history*history;
    vec3 loc=vec3(x,y,z);
    loc.y+=offset*sin(6.7*u+v*1.77+t*7.)+.06*wind.y*soften;
    loc.xz+=.066*wind*soften;
    float dilation=unit(sin(PI_*u));
    float size=v<.5?.6:(.056+.029*strand.w);
    float d=size*thickness*pow(dilation,.67)*(.53+.81*retention);
    float develop=smoothstep(.04,.19,phase-u*.087);
    float pulse=exp(-abs((phase-.36)-u*.25)*8.);
    light=(v<.5?1.:.63)*retention*develop*(.83+.31*pulse);
    return vec4(loc,d);
  }
`,qa=`
  vec4 evaluatePath(float t,float u,out float light){
    float p=t/period;
    float clock=p+.47+strand.x;
    if(recycle>.5)clock=fract(clock);
    else if(rebound>.5){
      clock=p<.19666667?p/.59:p<.86333333?.33333333+(p-.19666667)*.5:.66666667+(p-.86333333)/.41;
    }else{
      float r=unit(p/contact);
      clock=(r*.82+.18*r*r)*distanceAtHit+max(p-contact,0.)*1.3;
    }
    float f=clock-u*tailLife;
    float h=sin(PI_*f)*strand.y;
    if(rebound>.5)h=abs(sin(1.5*TAU_*f))*(2.99-.89*f)-.9;
    vec3 pos=vec3((f-.5)*6.92,1.31+strand.z+h+.018*wind.x*f,.41*sin(TAU_*f)+wind.y*f*.11+strand.z*.55);
    if(gravity>.5)pos=vec3(strand.z+(f-.9)*lean+wind.x*f*.091,
      strand.y*(1.-f),wind.y*f*.105+strand.w);
    if(circle>.5)pos=vec3(strand.z,strand.y*(1.-f),strand.w);
    float braid=loomId.x;
    float w=loomId.y;
    if(shaft>.5 && gravity<.5){
      // An arrow's laminar core follows its shaft. Turbulence develops
      // behind the nock, leaving the fletching and engraved tip readable.
      float tip=sin(PI_*clock)*strand.y;
      float slope=PI_*cos(PI_*clock)*strand.y;
      float taper=1.-smoothstep(.19,.42,u*tailLife);
      pos.y=mix(pos.y,1.31+strand.z+tip+(f-clock)*slope+.018*wind.x*clock,taper);
      pos.z=mix(pos.z,.41*sin(TAU_*clock)+(f-clock)*.41*TAU_*cos(TAU_*clock)+wind.y*clock*.11+strand.z*.55,taper);
    }
    float phi=6.28*loomId.z+t*5.-u*10.+sin(3.8*u+w*8.+t);
    float twist=braid<.5?0.:tipSize*(.27+.54*w)*bell(u)*(.58+.33*sin(8.*u+3.*t+w));
    if(shaft>.5)twist*=.027+.53*smoothstep(.22,.39,clock-f);
    pos+=vec3(gravity,1.-gravity,0.)*twist*sin(phi)+vec3(0.,0.,twist*cos(phi));
    pos.xz+=.057*wind*u*u;
    float width=tipSize*(braid<.5?bodyWidth:.066+.063*w)*(1.-u*.98);
    float shape=smoothstep(.0,.11,f)*(1.-smoothstep(.85,1.,f));
    if(recycle>.5)shape*=1.-smoothstep(.86,1.,clock);
    if(recycle<.5 && rebound<.5)shape*=1.-smoothstep(contact,contact+.31,p);
    if(recycle<.5)shape*=step(.0,p);
    light=shape*(braid<.5?.96:.61)*smoothstep(.0,.06,u);
    if(shaft>.5)light*=.11+.69*smoothstep(.19,.32,clock-f);

    return vec4(pos,width);
  }
`,Ta=`
  vec4 evaluatePath(float t,float u,out float light){
    float speed=.61+strand.y*.43;
    float orbit=strand.x+t*speed*2.3+u*(8.1+strand.w);
    float k=1.37*bell(u)*arched;
    float amp=(strand.z<.5?.41:1.);
    float curl=turb*amp*(.4*sin(orbit)+.14*sin(orbit*2.+t));
    float path=reversePath>.5?1.-u:u;
    vec3 p=vec3((path-.5)*6.45,1.97+k+.56*sin(u*5.74+t*.73)+curl,
      cos(orbit)*.49*amp+.64*cos(PI_*u+t*.66));
    p.xz+=wind*(.11*u*u);
    if(grounded>.5){
      p=vec3(.69*cos(u*5.74+t*.39)+cos(orbit)*.49,
        .38+.24*sin(orbit),6.78*(u-.5)+wind.y*.09*u);
      p.x+=.029*wind.x*u;
    }
    float pulse=fract(t*speed*.89+strand.w*.5);
    float moving=exp(-abs(pulse-path)*14.);
    float glow=.52+.19*sin(8.*u-3.*t+strand.x)+.45*moving;
    if(looping<.5){
      float front=t/period;
      glow*=fade(front-u*.39,-.06,.08,.51,.73);
    }
    light=glow;
    return vec4(p,bell(u)*(strand.z<.5?.59:.08+.05*strand.y)*(.74+.71*moving));
  }
`;import*as be from"three";function Ma({recipe:d,draw:t,root:a,detail:z,hash:S,filaments:Z}){let F=9+Math.round(Math.min(9,d.density*5)),T=z?3:2,n=new be.InstancedBufferGeometry().copy(new be.PlaneGeometry(1,1,z?24:12,z?6:3));n.instanceCount=F*2*T;let e=new Float32Array(n.instanceCount*4);for(let y=0;y<n.instanceCount;y++){let x=Math.floor(y/(F*2));e.set([Math.floor(y/F)%2===0?1:-1,y%F/(F-1),x,S(y%F+72*x)],4*y)}n.setAttribute("quill",new be.InstancedBufferAttribute(e,4));let s=d.wingStyle==="boots",D=s?.61:1,X=s?.84:2.13,_=d.wingStyle==="electric"?1:d.wingStyle==="fire"||d.wingStyle==="phoenix"?2:0,W=t(n,`
    float v=uv0.x;
    float w=abs(p.y);
    float side=p.y<0.?-1.:1.;
    float flow=v-.14*w+.03*vp.x;
    float fine=mist(vec2(flow*18.,w*.81+variation));
    float layer=mist(vec2(flow*8.-tm*1.72,p.y*1.46+tm*.22));
    float trunk=exp(-19.*w)*smoothstep(.0,.13,v);
    float veins=sin(173.*flow+fine*4.6);
    float barb=pow(.5+.5*veins,7.);
    float edge=.76+.12*layer+.059*(fine-.5)-.071*barb;
    float erosion=temper>.5?.14:.05;
    edge+=erosion*(layer-.51)*v*2.;
    float limit=max(.05,.5*fwidth(p.y));
    float feather=1.-smoothstep(edge-.09-limit,edge+limit,w);
    float fringe=exp(-18.*abs(w-edge));
    float sheen=pow(.5+.5*cos(flow*6.9-tm*3.2+vp.x*2.7),5.);
    float glow=trunk*.59+barb*.18+sheen*.18+fringe*.51;
    if(temper>1.5){
      glow+=.52*exp(-abs(layer-.57)*21.)*v;
    }else if(temper>.5){
      float spark=ink(p.y+.41*(fine-.5),.026);
      glow+=spark*.46;
    }
    float light=sat(.13+.48*v+.21*layer+.08*side+.14*vp.y);
    col=mix(c0*.31,c1,.21+.67*light)*(.34+.41*light);
    col=mix(col,c2,.48*smoothstep(.43,1.08,light));
    col+=c2*glow*(.68+.72*v);
    a=feather*(.53+.31*layer+.16*sheen)+.31*glow;
    a*=smoothstep(.0,.057,v)*(1.-smoothstep(.87,1.,w));
  `,a,4,`
    float s=quill.y;
    float row=quill.z;
    float v=uv.x;
    float skew=uv.y*2.-1.;
    float spread=1.-row*.27;
    float pulse=sin(tm*2.28-.83*s);
    float rise=s+.08*quill.w;
    float beat=pulse*(.24+.19*s);
    vec3 shaft=vec3(.11+1.92*s,1.47*s+.61*sin(s*3.14),.22*row);
    vec3 tip=vec3(1.+2.07*s+.74*sin(s*2.24),-1.46+3.41*pow(s,1.59)+.22*quill.w,.15*row-.42*s);
    vec3 slope=(tip-shaft)*spread;
    float arch=(.17+.16*s)*spread;
    vec3 loc=shaft+slope*v;
    loc.y+=arch*sin(3.14159*v)+.21*row;
    float along=.24+.91*s+.16*v;
    loc.y+=beat*along;
    float width=(.164+.126*s)*pow(max(0.,sin(v*3.14159)),.64)*spread;
    vec2 side=normalize(vec2(-slope.y-3.14159*arch*cos(v*3.14159),slope.x));
    loc.xy+=side*skew*width;
    loc.z+=width*(.69-.59*abs(skew))+.031*sin(v*9.+tm*4.+quill.w);
    loc.z+=.47*sin(2.28*tm-1.57*s-.67*v)*along;
    loc.x*=quill.x;
    loc*=wingSpan;
    loc.y+=axisY;
    loc.xz+=.061*wind*v*v*wingSpan;
    vp=vec3(s,row,quill.w);
    mv=modelViewMatrix*vec4(loc,1.);
  `,"attribute vec4 quill; uniform float wingSpan,axisY;",{wingSpan:{value:D},axisY:{value:X},temper:{value:_}});W.frustumCulled=!1,Z({parent:a,count:z?16:8,knots:56,age:.89,speed:.58,spray:440,path:`
      vec4 evaluatePath(float t,float v,out float light) {
        float s=strand.y;
        float h=bell(v);
        float beat=sin(t*2.28-.83*v)*(.12+.36*v);
        float span=.02+v*(2.61+.84*s);
        float y=1.57*h+v*(2.17*s-.11)+beat+.12*strand.z;
        float z=.51*sin(t*2.28-1.57*v)+.23*s+.41;
        vec3 p=vec3(strand.x*span,y,z)*wingSpan;
        p.y+=axisY;
        p.xz+=.051*wind*v*v;
        light=.25+.36*strand.w;
        return vec4(p,wingSpan*(.034+.044*s)*h);
      }
    `,specs:{wingSpan:D,axisY:X},data:y=>[y%2===0?1:-1,S(Math.floor(y/2)+61),S(y+8),S(y+51)],order:5})}import*as se from"three";var po=`
  vec4 evaluatePath(float t,float v,out float light) {
    float q=t/period;
    if(looping>.5)q=fract(q);
    float feed=smoothstep(.03,contact,q);
    float pulse=smoothstep(contact-.18,contact,q);
    float fall=1.-smoothstep(contact,contact+.13,q);
    float jitter=strand.w-.5;
    float phase=fract(strand.z+t*(.214+.36*strand.y));
    float orbit=2.23*phase+strand.x+1.91*t;
    float r=(.57+.77*strand.y+.61*feed+v*(.69+.58*strand.w))*(1.-.84*pulse);
    r+=.051*sin(t*4.2+strand.x+v*5.)*turb;
    float az=orbit-(1.4+2.7*strand.z)*v;
    float tilt=-.26+.65*jitter+.14*sin(t+strand.x);
    vec3 loc=vec3(cos(az)*r,sin(az)*r*sin(tilt),sin(az)*r*cos(tilt));
    loc.y+=.21*jitter+v*.11*sin(az*3.+t);
    loc.xz+=.033*wind*v*v;
    float w=(.051+.18*pow(strand.w,3.))*pow(bell(v),.62);
    float build=.45+.55*feed;
    light=(.37+.39*strand.w)*build*fall*bell(phase)*smoothstep(.0,.11,q);
    return vec4(loc,w*build);
  }
`,ho=`
  vec4 evaluatePath(float t,float v,out float light) {
    float q=t/period;
    if(looping>.5)q=fract(q);
    float age=inward>.5?unit((contact-q)/contact):unit((q-contact)/(1.-contact));
    float shell=unit(age*(1.51+.46*strand.w)-v*.47);
    float distanceFromCore=(2.6+1.54*strand.z)*sqrt(shell);
    float azimuth=strand.x+v*(.49*strand.w-.21)*(inward>.5?2.36:.77);
    float altitude=.91*(strand.y-.43)+.83*strand.w-.39;
    float extent=cos(altitude)*distanceFromCore;
    float y=sin(altitude)*distanceFromCore;
    vec3 loc=vec3(cos(azimuth)*extent,y,sin(azimuth)*extent);
    loc.xz+=wind*(.11*age*age);
    loc.y-=.53*age*age;
    float w=(.037+.147*strand.w*strand.w)*pow(bell(v),.63);
    light=fade(shell,.0,.064,.54,1.)*fade(age,.0,.064,.64,1.)*(.46+.47*strand.z)*step(0.,q);
    return vec4(loc,w);
  }
`,Sa=`
  float phase=progress;
  float angle=atan(p.y,p.x+.00001);
  vec2 dir=vec2(cos(angle),sin(angle));
  float eddy=mist(dir*6.37+vec2(tm*.57,variation));
  float cloud=mist(p*7.31+eddy*2.7+phase*.64);
  float foam=mist(p*19.+cloud*2.38+variation+phase*.43);
  float front=.87*sqrt(phase);
  float ring=r-front+(eddy-.53)*.162+(cloud-.51)*.12+(foam-.51)*.074;
  float hot=exp(-abs(ring)*28.);
  float light=ink(ring,.006+.006*cloud);
  float ejecta=mist(dir*39.+vec2(1.6*cloud,r*2.-phase*2.1));
  float shaft=smoothstep(.56,.92,ejecta)*(1.-smoothstep(-.28,.51,ring));
  float dust=exp(-abs(ring)*5.)*cloud*(.39+foam);
  float phaseOut=pow(1.-phase,.59)*(1.-smoothstep(.74,.97,r));
  float central=exp(-r*5.)*pow(1.-phase,3.)*3.3;
  float power=.67*hot+.43*shaft+.26*eddy+central+.46*light;
  a=(.39*dust+hot*cloud+.67*shaft+central+.43*light)*phaseOut;
  col=mix(c0*.33,c1,smoothstep(.14,.66,power));
  col=mix(col,c2,smoothstep(.41,1.3,power))*(.36+1.57*power);
`;function mo(d){return`
    // The local view ray traverses a sphere; thickness controls both
    // absorption and the depth of its turbulent shell. The camera may
    // freely orbit or turn off the cinematic framing.
    vec3 start=normalize(vp);
    vec3 dir=-normalize(vn);
    vec3 eyeRay=normalize(ve);
    float depth=max(.0,dot(-dir,eyeRay));
    vec3 ray=normalize(eyeRay*mat3(viewMatrix));
    float span=2.*depth;
    float absorb=1.,ion=0.,gas=0.;
    const int count=${d};
    for(int j=0;j<count;j++){
      float stepDepth=(float(j)+.5)/float(count);
      vec3 loc=start-ray*span*stepDepth;
      vec2 uv=loc.xy+loc.z*vec2(.55,-.84);
      float d=length(loc);
      vec2 g=rot(1.32*d+.19*tm)*uv;
      float pressure=mist(g*2.6+vec2(variation+tm*.45,loc.z));
      float eddy=mist(g*6.81+pressure*2.04+tm*.14);
      float zone=(d-.52)+(pressure-.51)*.46+(eddy-.5)*.24;
      float warm=exp(-abs(zone)*11.);
      float conflagration=exp(-abs(eddy-.56)*24.)*smoothstep(.27,.73,pressure);
      float density=(warm*.73+conflagration*.69+.38*pressure)*span/float(count);
      gas+=absorb*density;
      ion+=absorb*density*(warm*.56+conflagration*.97+.23*eddy);
      absorb*=exp(-density*2.2);
    }
    float corona=exp(-abs(depth-.34)*7.);
    float hearth=pow(depth,18.)*(1.-reverseField);
    vec2 skin=rot(.36*tm)*start.xy+start.z*vec2(.73,.41);
    float plasmaFold=mist(skin*3.1+vec2(.39*tm,variation));
    float whirl=mist(skin*7.61+plasmaFold*2.83+tm*.24);
    float region=exp(-abs(whirl-.51)*21.)*plasmaFold;
    float heat=sat(gas*1.04+ion*1.06+corona*.32+hearth*.33+contactFlash*.44+region*.54);
    vec3 cloud=mix(c0*.29,c1,smoothstep(.13,.74,heat));
    cloud=mix(cloud,c2,smoothstep(.63,1.,heat));
    vec3 heart=mix(c0*.018,cloud,smoothstep(.13,.85,1.-depth));
    col=mix(cloud,heart,.96*reverseField)*(.24+1.02*heat+1.68*contactFlash+.36*region);
    a=sat(.09+gas*1.43+.4*corona+.71*hearth+.62*reverseField)*smoothstep(.01,.38,depth);
  `}function Aa({recipe:d,draw:t,glint:a,child:z,pool:S,push:Z,root:F,filaments:T,detail:n,opacity:e,hash:s}){let D=d.kind==="implosion",{density:X=1,duration:_=2.13,loop:W=!1}=d,y=D?.787:.8,x=z(),I=1.94;x.position.y=I;let b={contact:y,period:_,looping:+W,inward:+D},l=Math.max(9,Math.round((n?30:19)*X));T({parent:x,path:po,count:l,knots:72,specs:b,spray:560,age:.43,speed:.82,data:g=>[g*2.399963,s(g+57),s(g+204),s(g+31)]}),T({parent:x,path:ho,count:l*2,knots:33,specs:b,spray:590,age:.21,speed:2.76,data:g=>[g*2.399963,s(g+78),s(g+91),s(g+130)]});let M={value:0},$={value:0},w=t(new se.PlaneGeometry(9.54,9.54),Sa,x,3,`
    mv=modelViewMatrix*vec4(0.,0.,0.,1.);
    mv.xy+=position.xy*length(modelViewMatrix[0].xyz);
  `,"",{progress:M});w.material.blending=se.AdditiveBlending;let A=t(new se.PlaneGeometry(10.3,10.3),Sa,F,1,"","",{progress:M});A.rotation.x=-Math.PI*.5,A.position.y=.069,A.material.blending=se.AdditiveBlending;let B=t(new se.SphereGeometry(1,n?68:32,n?39:18),mo(n?8:4),x,3,"","",{contactFlash:$,reverseField:{value:+D}});B.material.side=se.FrontSide;let m=a(x,0,0,.03,6.65,1.29),j=S(6.7,.044),J=(g,ht,et)=>se.MathUtils.smoothstep(g,ht,et);Z(g=>{let ht=W?g/_%1:g/_,et=se.MathUtils.clamp((ht-y)/(1-y),0,1),E=J(ht,.03,.69),O=J(ht,y-.17,y),k=1-J(et,.16,.89),it=1-O*.89;M.value=D?Math.max(0,1-ht/y):et;let L=O*k,G=Math.exp(-Math.abs(ht-y)*36),rt=.33+.85*E+.074*Math.sin(g*7);B.scale.setScalar(Math.max(.01,rt*it+Math.sqrt(et)*(D?.6:4.34))),e(B,(.41+.55*E)*k*(1-.79*et)),$.value=G,e(m,.13+.14*E+.79*G+.26*L),e(j,.26+.36*E+.45*G);let Q=D?1-J(ht,y-.12,y):J(ht,y,y+.017);w.visible=A.visible=Q>.006,e(w,Q*.78),e(A,Q*.59)})}import*as Zt from"three";function Fa({draw:d,glint:t,pool:a,push:z,root:S,child:Z,opacity:F,filaments:T,suspension:n,recipe:e}){let{sin:s,cos:D,PI:X}=Math,_=!!e.haloCoronet,W=Z(),y=Z(W),x=d(new Zt.PlaneGeometry(5.42,5.42),`
    float az=atan(p.y,p.x+.00001);
    float phi=az/tau+.5;
    float parallax=.011*sin(az*7.+tm);
    float err=mist(vec2(az*3.-tm,r*13.)+variation);
    float slices=fract(phi*72.+.5)-.5;
    float dial=ink(r-.652,.007)+.83*ink(r-.691,.0024)+.47*ink(r-.619,.003);
    float engrave=ink(slices,.059)*smoothstep(.698,.71,r)*(1.-smoothstep(.74,.746,r));
    float lobe=fract(phi*12.+.5)-.5;
    float jewel=abs(lobe)*.32+abs(r-.725);
    float diamond=ink(jewel-.037,.004)+.81*(1.-smoothstep(.009,.013,jewel));
    float arch=length(vec2(lobe*.43,r-.545));
    float lattice=ink(arch-.132,.003)*smoothstep(.54,.65,r);
    float t=.5+.5*cos(phi*12.*tau);
    float flame=exp(-abs(lobe)*13.)*exp(-abs(r-.732)*(12.-4.*t));
    float shaft=ink(lobe*.3,.0028)*smoothstep(.73,.79,r)*(1.-smoothstep(.79,.871+.08*cos(4.*az),r));
    float dust=mist(vec2(az*16.,r*3.-tm*.44));
    float aura=exp(-abs(r-.662+parallax)*9.)*(.46+.47*err)*(.2+1.24*dust*dust);
    float pulse=pow(.5+.5*cos(az*3.-tm*2.7),15.);
    float planeLit=.28+.38*err+.71*pulse;
    float metal=.59*dial+.23*engrave+diamond*.58+.32*lattice+.21*shaft;
    float filigree=metal*(.69+.67*planeLit)+.18*flame;
    float thermal=filigree+.37*aura+.072*flame;
    col=mix(c0*.33,c1,.23+.61*sat(thermal));
    col=mix(col,c2,smoothstep(.22,.96,thermal))*(.42+.86*thermal);
    a=(.92*filigree+.45*aura+.29*flame)*(1.-smoothstep(.81,.985,r));
  `,y,4);x.material.blending=Zt.AdditiveBlending;let I=d(new Zt.PlaneGeometry(5.16,5.16),`
    float ang=atan(p.y,p.x+.00001);
    float petal=cos(ang*6.);
    float theta=cos(ang*3.+tm*.67);
    float sweep=smoothstep(-.26,.4,theta);
    float spine=ink(r-.901,.004)+.43*ink(r-.873,.0019);
    float scallop=ink(r-.864-.029*petal,.0032);
    float inner=ink(r-.531,.0033)+.58*ink(r-.502,.0019);
    float soft=exp(-abs(r-.897)*44.);
    float pin=abs(fract(ang/tau*18.+.5)-.5);
    float key=ink(abs(r-.531)+pin*.17-.027,.004);
    float halo=.38*exp(-abs(r-.548)*11.)*pow(.5+.5*petal,6.);
    float trace=spine+.35*scallop+.29*soft;
    float heat=trace*sweep+inner*(1.-sweep)+key+halo;
    col=mix(c1,c2,sat(heat+.17))*1.12;
    a=.69*heat*(1.-smoothstep(.922,.99,r));
  `,y,3);I.position.z=-.29,I.material.blending=Zt.AdditiveBlending;let b=_?14:12;T({parent:y,path:`
    vec4 evaluatePath(float t,float v,out float light){
      float a=strand.x+t*.56+(.74*v-.24);
      float crest=pow(bell(v),.7);
      float radius=(halo>.5?1.86:1.75)+.25*strand.z+.23*v;
      float elevation=halo>.5?.34*sin(3.*a+t*1.6)+.42*v:(.21+.53*strand.y)*crest*1.93;
      vec3 pos=vec3(radius*cos(a),radius*sin(a),elevation);
      if(halo<.5)pos.z+=.13*wind.y*v*v;
      float thickness=halo>.5?.032+.024*strand.z:.15;
      light=.53+.34*sin(t*2.4+strand.x*4.);
      return vec4(pos,thickness*crest);
    }
  `,count:b,knots:32,spray:360,age:.89,speed:.52,data:w=>[w*2*X/b,w%3*.5,s(w*3.2),0],specs:{halo:+_}});let M=t(y,0,0,.03,4.71,.26),$=a(5.78,.056);if(_){let w=d(new Zt.PlaneGeometry(3.21,4.89),`
      float cutoff=1.-smoothstep(.79,1.,r);
      float falloff=exp(-abs(p.x)*2.8);
      float rays=mist(vec2(p.x*24.+.14*sin(p.y+tm),p.y-tm*.27)+variation);
      float beam=pow(sat(rays*1.16),3.)*falloff*cutoff;
      col=mix(c0,c1,.19+.76*rays);
      a=.34*beam;
    `,W,2);w.material.blending=Zt.AdditiveBlending,w.position.y=-1,n(S,0,310)}z(w=>{W.position.y=(_?2.74:2.08)+.12*s(w*1.31),y.rotation.x=(_?-.36:-X*.49)+.11*s(w*.71),y.rotation.y=_?.27*s(w*.72):0,x.rotation.z=.19*w,I.rotation.z=-.31*w,I.rotation.x=.18*s(w*1.72),F($,.71+.14*s(w*1.71)),F(M,.35+.23*s(w*1.96))})}function Va({draw:d,filaments:t,root:a,push:z,recipe:S}){let Z=d(new Zt.PlaneGeometry(3.84,8.36),`
    vec2 g=p*vec2(1.92,4.18);
    vec2 q=abs(g)-vec2(.879,2.93);
    float d=length(max(q,vec2(0.)))+min(max(q.x,q.y),0.)-.14;
    float w=clamp(fwidth(d),.004,.12);
    float line=ink(d,.019+.14*w);
    float track=ink(d+.132,.006+.11*w);
    float field=1.-smoothstep(-.27,.0,d);
    float misty=mist(vec2(g.x*4.2,g.y*1.6+tm*.91));
    float index=g.y*1.11-tm*1.84;
    vec2 shaft=vec2(abs(g.x),fract(index+.5)-.5);
    float sd=shaft.y+.53*shaft.x-.22;
    float arrow=ink(sd,.051)*(1.-smoothstep(.47,.59,shaft.x));
    float tip=ink(sd+.156,.018)*(1.-smoothstep(.29,.49,shaft.x));
    float fire=exp(-abs(sd)*7.4)*(1.-smoothstep(.34,.61,shaft.x));
    float trackMarks=ink(fract(g.y*5.)-.5,.066)*ink(abs(g.x)-.927,.022);
    float phase=fract(tm*.56);
    float front=exp(-abs((.5+.16*g.y)-phase)*14.);
    float edge=exp(-abs(d)*6.)*(.5+.8*misty);
    float spill=exp(-abs(d)*3.)*misty;
    float light=line+.31*track+.58*trackMarks+.34*edge;
    float body=(.44*arrow+.36*tip+.31*fire+.26*front)*(.78+.51*front);
    float heat=light+.43*spill+field*body;
    col=mix(c0*.66,c1,.12+.73*sat(heat));
    col=mix(col,c2,.64*smoothstep(.42,1.39,heat))*(.67+.94*heat);
    a=(.29*field+.47*misty*field+heat)*(1.-smoothstep(.78,.97,max(abs(p.x),abs(p.y))));
  `,a,2);Z.rotation.x=-Math.PI*.5,Z.position.y=.069;let F=d(new Zt.PlaneGeometry(1,1),`
    float w=exp(-abs(p.y+1.)*1.9);
    float n=mist(vec2(p.x*27.-tm*1.9,p.y*1.8-tm));
    col=mix(c0*.61,c1,n);
    a=.73*w*n*(1.-smoothstep(.76,1.,abs(p.x)));
  `,a,3);F.scale.set(6.6,1.23,1),F.position.set(1.009,.67,0),F.rotation.y=-Math.PI*.5;let T=F.clone();T.position.x=-1.009,a.add(T),t({parent:a,path:`
    vec4 evaluatePath(float t,float u,out float light){
      float q=fract(t*.79+strand.y);
      float f=q-u*.23;
      float drift=.13*sin(3.3*f+4.*strand.z+t*2.);
      vec3 pos=vec3(strand.x*(1.027+drift),.14+.24*bell(q)*strand.z,5.83*(.5-f));
      light=.61*bell(q)*smoothstep(.0,.11,f);
      return vec4(pos,.048*bell(u));
    }`,count:12,knots:23,spray:215,age:.54,speed:.74,data:n=>[n%2===0?1:-1,n/12,Math.sin(n*7.9)*.5+.5,0]}),z(n=>{Z.scale.x=.22+.78*Zt.MathUtils.smoothstep(n/(S.duration||2),0,.21),F.position.x=Z.scale.x*1.009,T.position.x=-F.position.x})}function Ca({draw:d,parent:t,recipe:a,hash:z,heal:S=!1,up:Z=!1}){let T=Math.max(5,Math.round((S?11:Z?15:19)*(.37+.63*(a.density||1)))),n=new Zt.InstancedBufferGeometry().copy(new Zt.PlaneGeometry(1,1)),e=new Float32Array(T*4);n.instanceCount=T;for(let D=0;D<T;D++)e.set([D/T,z(D+412),z(D+19),z(D+54)],D*4);n.setAttribute("signature",new Zt.InstancedBufferAttribute(e,4));let s=d(n,`
    vec2 g=abs(p);
    float phase=vp.x;
    float variant=floor(7.*vp.y);
    float feather=max(.032,.72*fwidth(p.y));
    float thin=.034+.023*mode;
    float body=ink(g.x,thin)*(1.-smoothstep(.51,.57,g.y));
    float limb=ink(p.y-.047*variant+.61*g.x,thin)*(1.-smoothstep(.37,.45,g.x));
    float loop=ink(.76*g.x+abs(p.y-.17)-.29,thin);
    float base=ink(.84*g.x+abs(p.y+.34)-.17,thin);
    float gem=ink(length(vec2(p.x,p.y-.57))-.084,thin);
    float prong=ink(.84*g.x+abs(p.y)-.42,thin)*(1.-smoothstep(.09,.18,abs(p.y)));
    float radial=ink(r-.696,.021);
    float power=step(.51,vp.z);
    float rune=body;
    if(variant<1.5)rune+=limb+base+.41*radial;
    else if(variant<3.5)rune+=loop+base+.34*radial;
    else if(variant<4.5)rune+=prong+gem;
    else rune+=loop+.41*gem+.81*prong;
    if(isHeal>.5){
      float d=min(max(g.x-.132,g.y-.49),max(g.x-.49,g.y-.132));
      rune=1.-smoothstep(-feather,feather,d);
      rune+=.51*ink(r-.68,.021)*power;
    }
    float halo=exp(-r*r*5.);
    float beat=.63+.37*sin(phase*6.28+tm*2.9);
    col=mix(c1,c2,sat(.25+beat*.38+.33*rune))*(.81+.69*beat);
    a=(.61*sat(rune)+.29*halo)*(1.-smoothstep(.73,.96,r));
  `,t,5,`
    float age=fract(signature.x+tm*(isHeal>.5?.47:.21));
    float angle=6.283185*signature.x+tm*.52;
    float radius=raised>.5?2.54:1.97;
    float wave=.78+.22*sin(4.*angle+tm*1.3);
    float rise=raised>.5?.24+.31*sin(3.*angle-tm):.53+.12*sin(2.*angle+tm*.61);
    float size=raised>.5?.63:.54;
    if(isHeal>.5){
      float lift=age*age*(3.-2.*age);
      radius=.73+.63*signature.z+.33*lift;
      rise=.13+4.38*lift;
      angle+=.47*sin(age*4.73+signature.z*6.28);
      size=.51+.36*signature.y;
      vis=sin(3.14159*age);
    }
    vec3 loc=vec3(cos(angle)*radius,rise,sin(angle)*radius);
    vec3 side=vec3(-sin(angle),0.,cos(angle));
    vec3 upwards=vec3(.0,1.,.0);
    if(isHeal>.5){
      loc.xz+=wind*(.11*age*age);
      side=vec3(cos(angle*.36),0.,sin(angle*.36));
    }
    if(raised>.5)upwards=vec3(cos(angle),0.,sin(angle));
    loc+=size*(position.x*side+position.y*upwards);
    vis*=wave;
    vp=signature.xyz;
    mv=modelViewMatrix*vec4(loc,1.);
  `,"attribute vec4 signature;uniform float isHeal,raised;",{isHeal:{value:+S},raised:{value:+Z}});return s.frustumCulled=!1,s.material.blending=Zt.AdditiveBlending,s}import*as ue from"three";function Ba(d,t,a,z){let S=[],Z=[],F=[],{PI:T,cos:n,sin:e}=Math,s=!!a.crossbowBolt,D=z?16:9,X=!!a.heavyShaft,_=X?1.31:a.slenderShaft?.66:1,W=s?.81:X?1.11:1;function y(b,l,M,$=1){let w=S.length/3;b.forEach(([A,B,m],j)=>{for(let J=0;J<l;J++){let g=J*2*T/l,ht=w+j*l+J,et=w+j*l+(J+1)%l;S.push(A<-.06?A*W:A,B*_*n(g),B*_*$*e(g)),Z.push(M,m),j&&F.push(ht-l,et-l,ht,ht,et-l,et)}})}y([[-2.15,.011,.1],[-2.12,.059,.7],[-2.02,.049,.4],[-1.98,.039,.2],[-.07,.041,.3],[.011,.036,.6]],D,0),[-2.04,-1.47,-1.41,-.41,-.35,-.28,-.22].forEach((b,l)=>{let M=l===0?.077:.055;y([[b-.021,M*.67,0],[b-.017,M,1],[b+.017,M,1],[b+.021,M*.67,0]],D,1)}),y([[-.17,.04,0],[-.095,.072,.16],[-.038,.082,.56],[.397,.006,1]],D,2),y([[s?-.107:-.193,.012,.63],[-.144,.058,.69],[-.018,.179,.86],[.063,.161,.76],[.198,.113,.9],[.414,.003,1]],8,2,.37);for(let b=0;b<3;b++){let l=z?15:6,M=S.length/3;for(let $=0;$<=l;$++){let w=$/l,A=-2.103+.618*w,B=b*T*2/3-.54*w;for(let m=0;m<3;m++){let j=.043+m*.079*(.36+.63*e(w**.75*T))*(1-w**4),J=.17*(m===1);if(S.push(A*W,j*n(B+J),j*e(B+J)),Z.push(3+m*.5,w),m&&$){let g=M+$*3+m;F.push(g-1,g-3,g,g-1,g-4,g-3)}}}}let x=new ue.BufferGeometry;x.setAttribute("position",new ue.Float32BufferAttribute(S,3)),x.setAttribute("uv",new ue.Float32BufferAttribute(Z,2)),x.setIndex(F),x.computeVertexNormals();let I=d(x,`
    vec3 n=normalize(vn);
    vec3 view=normalize(ve);
    n*=sign(dot(view,n));
    float face=sat(dot(n,normalize(vec3(-.29,.83,.57))));
    float rim=1.-sat(dot(n,view));
    vec3 reflection=reflect(-view,n);
    float ridge=pow(sat(1.-abs(reflection.y-.35)*.8),6.);
    float edge=pow(rim,2.);
    float grain=noise2d(vp.xy*vec2(12.,185.));
    float hot=pow(sat(1.-abs(vp.x-.1*sin(tm*8.))),14.);
    if(uv0.x<.5){
      col=mix(vec3(.015,.007,.004),c0,.44+.29*grain)*(.46+.41*face);
      col+=c2*(.11*ridge+.13*edge);
    }else if(uv0.x<2.5){
      float bright=.19+.36*face+ridge*.54+edge*.51+pow(uv0.y,7.);
      float line=ink(abs(vp.y)-.07+.17*vp.x,.009);
      col=mix(.14*c0,.66*c1,bright)+c2*(.23*hot+line*.51+.19*ridge+.55*edge);
    }else{
      float w=uv0.x-3.;
      float barbs=ink(fract(uv0.y*19.-w*2.9)-.5,.056);
      float stripe=ink(uv0.y-.32,.047);
      col=mix(c0*.47,c2,.48*stripe+.17*barbs+.34*w);
      col+=c2*(pow(w,8.)+.31*ridge);
      a=(1.-smoothstep(.88,1.,w))*(.78+.22*barbs);
    }
  `,t,5);return I.material.depthWrite=!0,I}function $a(d,t,a,z,S=!1){let Z=[],F=[],T=[],{PI:n,abs:e,sin:s,cos:D,sign:X}=Math,_=!!a.daggerBlade,W=z?16:10;function y(l,M,$=W,w=1,A=!1){let B=Z.length/3;l.forEach(([m,j,J,g=0,ht=0],et)=>{for(let E=0;E<$;E++){let O=(E+.5)*2*n/$,k=rt=>X(rt)*e(rt)**w,it=m,L=g+j*k(D(O))+ht*s(O)**2,G=J*k(s(O));if(A?Z.push(L,it,G):Z.push(it,L,G),F.push(M,et/(l.length-1)),et){let rt=B+et*$+E,Q=B+et*$+(E+1)%$;T.push(rt-$,Q-$,rt,rt,Q-$,Q)}}})}y([[-2.49,.004,.004],[-2.37,.142,.133],[-2.28,.116,.104],[-2.23,.071,.068],[-1.71,.078,.073],[-1.59,.099,.085]],0);let x=(l,M,$)=>y([[l-$,M*.71,M*.71],[l-$*.72,M,M],[l+$*.72,M,M],[l+$,M*.71,M*.71]],1);x(-2.39,.133,.022),x(-2.24,.098,.039),x(-1.86,.104,.047);for(let l=0;l<6;l++)x(-2.19+l*.054,.084,.013);if(S){y([[-1.71,.081,.081],[-.83,.112,.112],[-.57,.196,.181],[-.39,.08,.08]],0);for(let M=0;M<4;M++)x(-1.68+.21*M,.116,.031);let l=(M,$)=>y(M.map(([w,A,B])=>[w,A,B,-.31]),$,W,.38,!0);l([[-1.12,.31,.32],[-1.06,.39,.39],[-.86,.37,.37],[-.67,.31,.31],[-.44,.34,.34],[-.33,.39,.36],[.33,.39,.36],[.44,.34,.34],[.67,.31,.31],[.86,.37,.37],[1.06,.39,.39],[1.12,.31,.32]],4);for(let M of[-1,1]){let $=(w,A,B,m=.039)=>l([[M*(w-m),A*.91,A*.91],[M*(w-.63*m),A,A],[M*(w+.63*m),A,A],[M*(w+m),A*.91,A*.91]],B);$(.49,.389,1,.072),$(.61,.359,1),$(.79,.398,1,.072),$(.98,.409,1,.037),l([[M*1.04,.39,.39],[M*1.08,.44,.44],[M*1.16,.44,.44],[M*1.21,.39,.39],[M*1.213,.004,.004]],2)}y([[-.78,.036,.038],[-.53,.29,.45],[-.32,.42,.49],[-.11,.29,.45],[.17,.036,.038]],1,W,.72),y([[-.57,.007,.32],[-.29,.29,.63],[-.02,.007,.32]],3,8)}else{let l=_?-.22:.37;y([[-1.73,.09,.04],[-1.58,.229,.079],[-1.39,.261,.086],[-1.22,.177,.081],[-1.06,.181,.079],[-.59,.161,.064],[-.36,.138,.059],[l-.09,.041,.016],[l,.004,.004]],2,12,.73),y([[-1.62,.054,.072],[-1.39,.086,.092],[-1.16,.046,.09],[-.47,.026,.067],[l-.14,.001,.018]],4,8,.78);for(let M of[-1,1]){let $=_?.67:1,w=(A,B)=>y(A.map(([m,j,J,g])=>[M*m*$,j,J,g]),B,z?12:8,.74,!0);w([[0,.151,.137,-1.62],[.14,.136,.11,-1.63],[.28,.084,.08,-1.68],[.39,.063,.071,-1.691],[.52,.083,.061,-1.638],[.64,.071,.051,-1.54],[.735,.051,.035,-1.43],[.823,.003,.003,-1.34]],1),w([[.11,.103,.057,-1.61],[.23,.058,.068,-1.57],[.31,.044,.058,-1.49],[.38,.023,.042,-1.42],[.43,.004,.01,-1.27]],2),w([[.43,.064,.068,-1.68],[.46,.079,.089,-1.67],[.51,.086,.069,-1.65]],3)}y([[-1.93,.017,.041],[-1.77,.165,.161],[-1.65,.228,.186],[-1.55,.18,.179],[-1.39,.096,.112],[-1.21,.003,.074]],1,12),y([[-1.82,.017,.08],[-1.64,.118,.24],[-1.44,.015,.085]],3,8)}let I=new ue.BufferGeometry;I.setAttribute("position",new ue.Float32BufferAttribute(Z,3)),I.setAttribute("uv",new ue.Float32BufferAttribute(F,2)),I.setIndex(T),I.computeVertexNormals();let b=d(I,`
    vec3 n=normalize(vn);
    vec3 view=normalize(ve);
    n*=sign(dot(view,n));
    float face=sat(dot(n,normalize(vec3(-.43,.71,.67))));
    float rim=1.-sat(dot(n,view));
    vec3 env=reflect(-view,n);
    float ridge=pow(sat(1.-abs(env.y-.48)*.74),5.);
    float streak=pow(sat(.5+.5*cos(vp.x*4.12-tm*5.+vp.y*1.67)),12.);
    float grain=noise2d(vp.xy*vec2(8.,126.));
    float metal=.17+.47*face+.41*ridge+.19*grain;
    float bevel=pow(rim,2.1)*(.73+.24*grain);
    float shine=.19*streak+.51*bevel+.39*ridge;
    vec3 steel=mix(vec3(.019,.024,.037),c1,.42)*metal+c2*shine;
    if(uv0.x<.5){
      float leather=.21*ink(fract(vp.x*19.+vp.y*2.)-.5,.094);
      col=mix(vec3(.013,.007,.004),c0,.23+.24*grain)*metal+c2*(.12*shine+leather);
    }else if(uv0.x<1.5){
      col=mix(c1,vec3(.69,.46,.17),.33)*metal*.79+c2*(shine+.17);
    }else if(uv0.x<2.5){
      float distanceToEdge=abs(vp.y)-(.17-.044*(vp.x+1.));
      float line=ink(distanceToEdge,.014)*smoothstep(-1.35,-1.21,vp.x);
      float tip=pow(uv0.y,9.);
      col=steel+c2*(.51*line+.39*tip+.24*streak);
    }else if(uv0.x<3.5){
      float flare=pow(sat(.5+.5*cos(tm*3.1)),3.);
      col=mix(c0,c2,.41+.49*ridge)*(.97+face+1.56*flare);
    }else{
      float w=abs(fract(vp.x*7.+.5)-.5);
      float detail=ink(.21*w+abs(vp.y)-.039,.014);
      float glint=pow(.5+.5*sin(vp.x*6.-tm*5.),3.);
      col=steel*.33+c2*detail*(.28+1.17*glint);
    }
  `,t,5);return b.material.depthWrite=!0,b}function Pa(d,t){let{kind:a,colors:z,style:S="stylized",seed:Z=1,density:F=1,turbulence:T=1,mod:n=!1}=t,{sin:e,cos:s,abs:D,min:X,max:_,pow:W,sqrt:y,PI:x}=Math,I=2*x,b=r=>r-Math.floor(r),l=r=>b(e(68.138*r+Z*.671)*31337.375),M=0,$=()=>l(++M),w=r=>_(0,X(1,r)),A=r=>(r=w(r),r*r*(3-2*r)),B=(r,p=1,c=0)=>b(r/p+c),m=new V.Group;d.add(m);let j=null,J=()=>j={point:new V.Vector3,back:new V.Vector3(0,1,0),strength:1},g=S==="cinematic",ht=t.lod||0,et=ht<2&&t.quality!=="eco",E=[],O=S==="toon"?1:S==="natural"||g?0:.44,k=r=>E.push(r),it=(r=m)=>{let p=new V.Group;return r.add(p),p},L=r=>({value:r}),G={c0:L(new V.Color(z[0])),c1:L(new V.Color(z[1])),c2:L(new V.Color(z[2])),tm:L(0),mode:L(O),turb:L(T),wind:L(new V.Vector2),variation:L($()*8+1)},rt=`
    varying vec2 uv0;
    varying vec3 vp, vn, ve;
    varying float vis;
    uniform vec3 c0,c1,c2;
    uniform float tm,mode,turb,variation,alpha;
    uniform vec2 wind;
  `,Q=`
    float hsh(vec2 p){
      vec3 p3=fract(p.xyx*vec3(.1031,.103,.0973));
      p3+=dot(p3,p3.yzx+33.33);
      return fract((p3.x+p3.y)*p3.z);
    }
    float noise2d(vec2 p){
      vec2 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hsh(i),hsh(i+vec2(1.,0.)),f.x),mix(hsh(i+vec2(0.,1.)),hsh(i+1.),f.x),f.y);
    }
    float mist(vec2 p){
      return .56*noise2d(p)+.29*noise2d(p*2.15+1.)+.15*noise2d(p*4.4-3.);
    }
    float ink(float v,float width){
      float a=max(fwidth(v)*.65,.0001);
      return 1.-smoothstep(max(.0,width-a),width+a,abs(v));
    }
    vec3 hue(float v){
      float k=mix(sat(v),floor(4.*sat(v)+.15)*.25,mode*mode);
      vec3 palette=mix(mix(c0,c1,smoothstep(.03,.54,k)),c2,smoothstep(.5,.96,k));
      if(mode<.1)palette=mix(palette,vec3(dot(palette,vec3(.2126,.7152,.0722))),.21);
      return palette;
    }
    const float tau=6.28318530718;
${g?`
    // A rotated, ridged fractal for the erosion of luminous boundaries.
    float vapor(vec2 st){
      mat2 m=mat2(1.619,1.203,-1.203,1.619);
      float f=noise2d(st)*.49;
      st=m*st+11.47;
      f+=noise2d(st)*.266;
      ${et?`st=m*st+14.712;
      f+=noise2d(st)*.14;
      st=m*st+15.327;
      f+=noise2d(st)*.069;
      return f+noise2d(m*st)*.035;`:"return f*1.14+.069;"}
    }
    float vein(vec2 p,float width){
      float d=abs(vapor(p)-.5);
      return exp(-d*width);
    }
    vec3 plasma(float heat){
      vec3 e=mix(c0*.33,c1,smoothstep(.07,.53,heat));
      e=mix(e,c2,smoothstep(.48,1.,heat));
      float spike=smoothstep(.87,1.14,heat);
      return mix(e,vec3(.98),spike*.38)*(.51+2.9*max(0.,heat-.48)+spike*1.14);
    }
`:""}
  `;function U(r,p,c=m,i=2,o="",h="",f={}){let v=Xt({uniforms:{...G,alpha:L(1),...f},transparent:!0,side:V.DoubleSide,depthWrite:!1,toneMapped:!1,forceSinglePass:!0,chunks:["sat","rot"],vertex:rt+h+`
      void main(){
        vis=1.;
        uv0=uv;
        vp=position;
        vn=normalMatrix*normal;
        vec4 mv=modelViewMatrix*vec4(vp,1.);
        #ifdef USE_INSTANCING
          mv=modelViewMatrix*instanceMatrix*vec4(vp,1.);
          vn=normalMatrix*mat3(instanceMatrix)*normal;
        #endif
        `+o+`
        ve=-mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,fragment:rt+Object.keys(f).map(q=>"uniform float "+q+";").join("")+Q+`
      void main(){
        vec2 p=uv0*2.-1.;
        float r=length(p);
        vec3 col=c1;
        float a=1.;
        `+p+`
        float opacity=sat(a*vis*alpha);
        if(opacity<.003) discard;
        gl_FragColor=vec4(col,opacity);
        #include <tonemapping_fragment>
      }`}),u=new V.Mesh(r,v);return u.renderOrder=i,c.add(u),u}let ft=za({draw:U,recipe:t,hash:l,detail:et,root:m}),mt=(r,p)=>r.material.uniforms.alpha.value=p,zt=(r,p,c,i)=>U(new V.PlaneGeometry(r,r),p,c,i);function kt(r,p,c,i,o,h=0){let f=U(new V.PlaneGeometry(o,o),`
      float core=exp(-19.*r*r);
      float halo=pow(max(0.,1.-r),2.);
      float spark=power*halo/(.15+abs(p.x*p.y)*530.);
      col=mix(c1,c2,sat(core+spark));
      a=halo*.74+spark;
${g?`
      float iris=exp(-6.*r);
      float slit=max(.006,.43*fwidth(p.y));
      float streak=exp(-abs(p.y)/slit-abs(p.x)*4.)*min(1.,.009/slit);
      float lobe=exp(-abs(p.x)*200.-abs(p.y)*8.);
      float star=(streak+.14*lobe)*power;
      a=(.61*iris+star*.75)*(1.-smoothstep(.76,1.,r));
      col=plasma(.59+.56*exp(-r*30.)+.71*star);
`:""}
    `,r,5,`
      mv=modelViewMatrix*vec4(0.,0.,0.,1.);
      mv.xy+=position.xy*vec2(length(modelViewMatrix[0].xyz),length(modelViewMatrix[1].xyz));
    `,"",{power:L(h)});return f.material.blending=V.AdditiveBlending,f.position.set(p,c,i),f}function P(r=5,p=.05,c=m){let i=zt(r,`
      col=hue(1.-r);
      a=pow(max(0.,1.-r*r),2.)*.62;
${g?`
      a*=.57*(.37+vapor(p*4.+tm*.05));
      col=mix(c0,c1,.8);
`:""}
    `,c,0);return i.rotation.x=-x/2,i.position.y=p,i.material.blending=V.AdditiveBlending,i}function R(r=2,p=2.44,c=1.84,i=!1,o=m){for(let h=0;h<r;++h){let f=zt(2*p,`
        float off=r-.86+.02*turb*sin(uv0.y*16.+tm*4.)*sin(uv0.x*22.-tm*2.);
        float core=ink(off,.012+.008*mode);
        float edge=ink(off+.1,.004);
        float light=exp(-abs(off)*16.);
        a=core+edge*.68+light*.85+.25*(1.-smoothstep(-.4,.0,off))*smoothstep(-.8,-.4,off);
        col=hue(light*.64+core*.52+edge*.44);
${g?`
        vec2 st=p*6.+variation+tm*.31;
        float vort=vapor(st);
        float n=vapor(st*1.6+1.62*vort);
        float ring=off*.93 + (n-.53)*.165*turb;
        float foam=exp(-abs(ring)*49.);
        float ridges=vein(st*2.7+vort,17.)*exp(-abs(ring)*8.);
        float fault=ink(ring,.0045);
        float streak=ink(ring+.041+.012*n,.002)*smoothstep(.33,.74,n);
        float grit=exp(-abs(ring)*8.)*smoothstep(.38,.66,vort);
        a=(.46*foam+.65*fault+ridges*.51+.33*grit+.29*streak)*(1.-smoothstep(.92,1.,r));
        col=plasma(.18+foam*.44+fault*.58+.35*streak+.42*ridges);
`:""}
      `,o,2);f.rotation.x=-x/2,f.position.y=.065+.006*h,k(v=>{let u=B(v,c,h/r+.135),q=i?1-u:u;f.scale.setScalar(.05+.96*y(q)),mt(f,A(u*9)*(1-A((u-.62)/.38)))})}}function Y(r=m,p=4.4,c=!0,i=1,o=0){let h=U(new V.PlaneGeometry(p,p),`
      float th=atan(p.y,p.x+.00001)/tau+.5;
      float lobes=n;
      float phi=fract(th*lobes+.5)-.5;
      float major=ink(r-.931,.009)+ink(r-.89,.0035)+ink(r-.731,.009);
      float ticks=ink(fract(th*lobes*12.+.5)-.5,.105)*step(.936,r)*step(r,.96);
      float dec=ink(abs(phi)*.34+abs(r-.937)-.033,.006);
      float q=floor(th*lobes*3.);
      vec2 v=vec2(fract(th*lobes*3.)-.5,(r-.811)*7.);
      float poly=ink(v.x,.044)*step(abs(v.y),.36);
      float rune=step(.24,hsh(vec2(q,variation))) * ink(abs(v.x)-abs(v.y)*.9,.05);
      float mark=step(.32,hsh(vec2(variation,q))) * ink(v.x-v.y-.22,.055);
      float text=step(abs(v.x),.28)*step(abs(v.y),.34)*sat(poly+rune+mark);
      float star=0.;
      if(center>.5) {
        float aa=cos(phi*tau/lobes)*r,bb=cos((.5-abs(phi))*tau/lobes)*r;
        star=ink(aa-.49,.007)+ink(bb-.49,.007)+ink(r-.28,.008)
             +ink(abs(phi)*.36+abs(r-.291)-.068,.006)+ink(r-.206,.005);
        vec2 diamond=abs(rot(tm*.6)*p);
        star+=ink(diamond.x+diamond.y-.15,.012)+step(diamond.x+diamond.y,.08);
      }
      float s=sat(major+ticks+dec+text+star);
      a=s+.25*exp(-abs(r-.84)*6.)*(1.-smoothstep(.93,.998,r))+.18*center*(1.-smoothstep(.65,.78,r));
      col=hue(.23+.6*s+.15*sin(tm*2.+th*tau*3.)+.16*text);
      if(grow>0.) a*=1.-smoothstep(grow,grow+.03,th);
${g?`
      float etch=vapor(p*13.+variation);
      float patina=noise2d(p*166.);
      float thread=ink(r-.697,.0017)+ink(r-.666,.0028)*step(.3,fract(th*133.));
      float pitch=fract(th*lobes*6.);
      float point=ink(length(vec2((pitch-.5)*.11,r-.682))-.015,.002);
      float thorn=ink(abs(phi)*.33-r+.31,.003)*step(.18,r)*step(r,.693);
      float fringe=exp(-abs(r-.876)*22.)*vapor(rot(.14*tm)*p*8.);
      float detail=(thread+point+.73*thorn*center)*step(th,grow<0.?1.:grow);
      float pulse1=.63+.28*sin(th*tau*4.-tm*2.4+r*17.)+.34*etch;
      float gleam=smoothstep(.64,.92,patina)*s;
      a=(a+detail+fringe*.44)*(.41+.57*etch+.24*patina)*pulse1;
      col=plasma(.17+(.56+.1*patina)*max(s,detail)*pulse1+.39*gleam+.14*etch);
`:""}
    `,r,3,"","",{n:L(t.sealLobes??5+Z%4),center:L(c?1:0),grow:L(-1)});return h.rotation.x=-x/2,h.position.y=.083,k(f=>{h.rotation.z=f*.34*i,o&&(h.material.uniforms.grow.value=.004+X(1.02,B(f,o)*1.7)),mt(h,.87+.13*s(3*f))}),h}function H(r,p,c,i=1,o=0,h=m){a!=="bolt"&&a!=="quake"&&a!=="crack"&&p>=20&&(p=Math.max(14,Math.ceil(p*(et?g&&ht===0?1.57:1.12:ht===3?.48:.73))));let f=(p+1)*r*2,v=new Float32Array(f*3),u=new Float32Array(f*3),q=new Float32Array(f*2),C=new Float32Array(f*2),st=[],N=new V.BufferGeometry;for(let pt=0,yt=0;pt<r;pt++)for(let gt=0;gt<=p;gt++,yt+=2)q[2*yt]=q[2*yt+2]=gt/p,q[2*yt+3]=1,gt<p&&st.push(yt,yt+1,yt+2,yt+1,yt+3,yt+2);N.setIndex(st);let lt=(pt,yt,gt)=>N.setAttribute(pt,new V.BufferAttribute(yt,gt).setUsage(V.DynamicDrawUsage));lt("position",v,3),lt("normal",u,3),lt("uv",q,2),lt("stroke",C,2);let ct=U(N,`
      float d=abs(p.y);
      float pixel=clamp(.53*fwidth(p.y),.011,.23);
      float hard=mix(.14,.28,mode);
      float shine=1.-smoothstep(hard-pixel*.43,hard+.12+pixel*.41,d);
      float rim=1.-smoothstep(.25,.65,d);
      float glow=pow(max(0.,1.-d),1.6);
      float flick=.08*sin(tm*6.-uv0.x*32.);
      col=hue(.21+.48*rim+.37*shine+flick);
      a=shine*.71+rim*.28+glow*.92;
      if(skin>.5 && skin<1.5){
        float v=.33+.43*uv0.y+.1*sin(tm*3.-p.x*8.);
        col=hue(v+.32*ink(uv0.y-.845,.043));
        a=(1.-smoothstep(.8,1.,d))*(.12+uv0.y+.29*mode);
      }else if(skin>1.5){
        col=mix(c0*.24,hue(1.-d*2.),shine);
        a=1.-smoothstep(.68,.92,d);
      }
${g?`
      vec2 along=vec2(uv0.x*6.-tm*2.7+variation,uv0.y*4.);
      float roll=vapor(along+vec2(.26*tm,1.3));
      float fiber=vapor(vec2(uv0.x*11.-tm*5.,uv0.y*19.+roll*3.1*turb));
      float bias=.88+.16*sin(uv0.x*8.+tm*5.)+.16*roll;
      float abrasion=pow(sat(1.-roll),2.);
      float off=p.y+(roll-.5)*.21*turb;
      float width=clamp(fwidth(off)*.58,.012,.22);
      ${et?`
      float gust=noise2d(vec2(uv0.x*27.-tm*6.+variation,uv0.y*11.+fiber*1.21));
      float silk=ink(off-.27-.14*(roll-.5)-.08*(gust-.5),width+.014);
      float rimGrain=exp(-abs(fiber*.71+gust*.29-.51)*34.);
      `:"float gust=roll,silk=0.,rimGrain=0.;"}
      float hair=ink(off,width+.021);
      float vein1=ink(off+(.25-.11*roll),width+.012);
      float vein2=ink(off-(.41+.085*roll),width);
      float tail=pow(sat(1.-d),1.5);
      float wash=sat(1.4*tail-.4+fiber*.8)*smoothstep(.25,.68,roll);
      if(skin<.5){
        float filaments=ink(fiber-.54,.021)*tail;
        float energy=hair*.81+.21*vein1+.14*vein2+.76*exp(-abs(off)*9.)+.51*wash+.39*filaments;
        energy+=.22*silk*gust+.33*rimGrain*tail;
        a=energy*bias*(1.-smoothstep(.75,1.,d));
        col=plasma(.17+.65*energy+.31*hair+.19*fiber);
      }else if(skin<1.5){
        float spine=off-.59;
        float rimLit=ink(spine,.025+width);
        float tendril=ink(spine+.113+.03*roll,width)*.75;
        float fold=ink(spine+.67+.1*roll,width)*.34*smoothstep(.26,.65,fiber);
        float padding=smoothstep(-1.,.51,off)*(1.-smoothstep(.62,1.,off));
        float soot=smoothstep(.12,.94,fiber)*padding;
        float pulse2=exp(-abs(spine)*9.);
        float flow=exp(-abs(fiber-.57)*46.)*padding;
        float arc=ink(spine+.26+.072*gust+.09*fiber,width)*(.28+.73*gust);
        float heat=.32*wash+.22*flow+.39*soot+.59*pulse2+rimLit+.27*tendril+.22*fold;
        heat+=.3*arc+.19*rimGrain*padding;
        col=plasma(.91*heat*bias+.15+.09*roll);
        a=(.26*wash+soot+.61*pulse2+.39*flow+rimLit+.6*tendril+fold+.37*arc)
           *(.72+.49*roll)*(1.-smoothstep(.79,1.,d));
      }else{
        float split=abs(off)+.31*(fiber-.53);
        float depth=1.-smoothstep(.03,.61,split);
        float lava=exp(-split*split*70.)*smoothstep(.21,.57,roll);
        float heat=exp(-abs(split-.41)*22.)*.61*roll;
        col=mix(vec3(.006,.004,.003),plasma(.41*roll+.9*lava+.66*heat),sat(lava+.58*heat));
        a=sat(depth+heat+.28*wash)*(1.-smoothstep(.72,.93,d));
      }
`:""}
${!g&&S!=="toon"?`
      float twine=noise2d(vec2(uv0.x*13.-tm*4.+variation,p.y*5.));
      float peel=ink(p.y+.32+.1*(twine-.5),.016+pixel);
      float braid=ink(p.y-.52+.17*(twine-.5),.021+pixel);
      col+=c2*(.22*peel+.14*braid)*(.37+twine);
      a*=.83+.28*twine;
`:""}
    `,h,4,`
      vec2 delta=(modelViewMatrix*vec4(normal,0.)).xy;
      vec2 side=vec2(-delta.y,delta.x)/max(.00001,length(delta));
      mv.xy+=side*stroke.x*length(modelViewMatrix[0].xyz);
      vis=stroke.y;
    `,"attribute vec2 stroke;",{skin:L(o)});ct.frustumCulled=!1;let ot;function tt(pt,yt,gt,$t,Ot=1){v[ot*3]=v[ot*3+3]=pt,v[ot*3+1]=v[ot*3+4]=yt,v[ot*3+2]=v[ot*3+5]=gt,C[ot*2]=-(C[ot*2+2]=$t*i*(g?o===1?1.21:1.55:1)),C[ot*2+1]=C[ot*2+3]=Ot}return k((pt,yt,gt)=>{ot=0;for(let $t=0;$t<r;$t++)for(let Ot=0;Ot<=p;Ot++,ot+=2)c($t,Ot/p,pt,yt,gt,tt,Ot);for(let $t=0,Ot=0;$t<r;++$t)for(let ee=0;ee<=p;ee++,Ot+=6){let ie=ee?Ot-6:Ot,oe=ee===p?Ot:Ot+6;for(let Rt=0;Rt<3;Rt++)u[Ot+Rt]=u[Ot+Rt+3]=v[oe+Rt]-v[ie+Rt]}N.attributes.position.needsUpdate=N.attributes.normal.needsUpdate=N.attributes.stroke.needsUpdate=!0}),g&&!n&&(a==="slash"||a==="projectile"||a==="meteor"||a==="trail"||a==="nova"||a==="implosion"||a==="aura"&&t.wingStyle)&&at(h,a==="meteor"||a==="nova"?2:3,a==="trail"?165:360,ct),ct}function at(r,p,c,i=null){if(!g||n)return;let o=Math.max(32,Math.round(c*F)),h=new V.InstancedBufferGeometry().copy(new V.PlaneGeometry(1,1));h.instanceCount=o;let f=new Float32Array(o*4),v=new Float32Array(o*4);for(let q=0;q<f.length;q++)f[q]=l(q+526);h.setAttribute("flash",new V.InstancedBufferAttribute(f,4)),h.setAttribute("birth",new V.InstancedBufferAttribute(v,4).setUsage(V.DynamicDrawUsage));let u=U(h,`
      float z=exp(-14.*p.x*p.x*(1.-.33*p.y)-3.*p.y*p.y);
      float heart=exp(-57.*p.x*p.x-8.*p.y*p.y);
      float flicker=.86+.14*sin(tm*13.+uv0.y*7.+vp.x*18.);
      a=(z*.92+heart*.85)*flicker*(1.-smoothstep(.76,1.,r));
      col=plasma(.37+.39*z+.56*heart+.11*vis);
    `,r,6,`
      float phase=fract(tm*(.41+flash.w*.38)+flash.x);
      float ang=6.283185*(flash.y+tm*.041);
      float size=.009+pow(flash.z,3.)*.039;
      float flashRate=sin(phase*3.141592);
      vec3 direction=vec3(cos(ang),flash.z-.32,sin(ang));
      vec3 loc=birth.xyz;
      if(profile<.5){
        float rr=.51+flash.w*1.69;
        loc=vec3(cos(ang)*rr,.06+4.12*phase,sin(ang)*rr);
        loc.xz+=wind*.14*phase*phase+vec2(sin(phase*19.+variation),cos(phase*13.+variation))*.11;
        direction.y=1.79;
        vis=flashRate*flashRate*(.42+.5*sin(tm*5.+flash.x*198.));
      }else if(profile<1.5){
        float elev=flash.w*2.-1.;
        float radius=2.14+.16*sin(phase*13.8);
        loc=radius*vec3(sqrt(max(.0,1.-elev*elev))*cos(ang),elev,sqrt(max(.0,1.-elev*elev))*sin(ang));
        loc.xz+=wind*.013*phase;
        vis=flashRate*flashRate;
      }else{
        float age=phase*phase;
        float space=profile<2.5?1.32:.79;
        loc+=direction*(.017+age*space);
        loc.xz+=.043*wind*age;
        loc.y+=age*(.57-.92*phase);
        vis=birth.w*(1.-age)*(.36+.85*flash.w);
      }
      vec2 lateral=(modelViewMatrix*vec4(direction,0.)).xy;
      lateral/=max(.0001,length(lateral));
      vec2 front=vec2(-lateral.y,lateral.x);
      float lengthAxis=profile<1.5?1.28:(1.6+4.8*flash.w);
      mv=modelViewMatrix*vec4(loc,1.);
      mv.xy+=(front*position.x+lateral*position.y*lengthAxis)*size*length(modelViewMatrix[0].xyz)*2.;
    `,"attribute vec4 flash,birth;uniform float profile;",{profile:L(p)});if(u.frustumCulled=!1,u.material.blending=V.AdditiveBlending,i){let q=i.geometry.attributes,C=q.position.array,st=q.stroke.array,N=q.position.count/2;k(()=>{for(let lt=0;lt<o;lt++){let ct=Math.floor(f[lt*4+1]*N);v[lt*4]=C[ct*6],v[lt*4+1]=C[ct*6+1],v[lt*4+2]=C[ct*6+2],v[lt*4+3]=st[ct*4+1]}h.attributes.birth.needsUpdate=!0})}}function Tt(r,p=1,c={}){let{shield:i=0,black:o=0,hex:h=0}=c,f=g&&!!t.rockyCore,v=et?g?68:48:ht===3?20:32,u=f?new V.IcosahedronGeometry(p,[12,9,6,4][ht]??9):new V.SphereGeometry(p,v,Math.floor(v*.625));if(f){let C=u.attributes.position;for(let st=0;st<C.count;++st){let N=C.getX(st),lt=C.getY(st),ct=C.getZ(st),ot=1+.088*e(N*11+Z)*e(lt*14-ct*3)+.069*s(lt*7-N+ct*24)+.041*e(61*lt+N*53-ct*26);C.setXYZ(st,N*ot,lt*ot,ct*ot)}u.computeVertexNormals()}let q=U(u,`
      vec3 v=normalize(vp);
      float edge=pow(1.-sat(dot(normalize(vn),normalize(ve))),1.45);
      float a1=atan(v.x,v.z+.00001);
      vec2 coord=vec2(a1*2.+tm,v.y*6.-tm*.4);
      float spirals=mist(rot(tm*.22+v.y*2.)*v.xz*4.5+v.y+vec2(tm*.21,v.y-tm*.28));
      float veins=.5+.5*sin(v.y*14.+a1*3.+turb*spirals*9.-tm*2.);
      float glint=pow(max(0.,dot(normalize(vn),normalize(vec3(-.32,.56,1.)))),40.);
      float pattern=0.;
      if(hex>.5){
        const vec2 S=vec2(1.,1.73205);
        vec2 grid=vec2(uv0.x*30.,uv0.y*15.);
        vec2 x=mod(grid,S)-S*.5;
        vec2 y=mod(grid+S*.5,S)-S*.5;
        vec2 g=abs(dot(x,x)<dot(y,y)?x:y);
        float dist=max(g.x,dot(g,vec2(.5,.866025)));
        pattern=ink(dist-.49,.016);
      }
      if(shield>.5) {
        float ring=exp(-28.*abs(length(v-vec3(.26,.26,.93))-fract(tm*.41)*2.));
        float scan=pow(.5+.5*sin(v.y*3.-tm*2.5),12.);
        float detail=pattern*(.3+.3*spirals+.42*scan);
        col=hue(.22+edge*.78+detail*.69+scan*.21+ring*.8+glint);
        a=.18+.69*edge+detail+.14*spirals+glint*.5+ring*.73+.05*veins;
      } else {
        float color=(.21+spirals*.56+.15*veins+.58*glint)*(1.-black);
        col=mix(hue(color),c0*.065,black)+c2*pow(edge,3.);
        col+=c1*edge*1.1;
      }
${g?`
      vec2 sheet=v.xy*3.1+v.z*vec2(1.63,-1.37);
      float cloud=vapor(sheet*1.8-vec2(tm*.14,tm*.27));
      float striation=vapor(sheet*4.+cloud*2.7+tm*.41);
      float filigrain=noise2d(sheet*41.);
      float discharge=vein((sheet+.39*cloud)*4.3+tm*.16,28.);
      if(shield>.5){
        float arc=length(v-vec3(.26,.26,.93));
        float surge=abs(arc+.13*(cloud-.5)-fract(tm*.41)*2.);
        float front=exp(-surge*18.);
        float blast=pow(sat(1.-surge),8.)*discharge;
        float crackle=discharge*pow(sat(cloud*1.46),3.)*striation;
        float grain=step(.73,filigrain)*striation*edge;
        float mesh=pattern*(.09+.59*cloud*cloud+.79*front+.24*edge);
        float glancing=pow(edge,.63)*(.4+.47*cloud);
        float sparkle=pow(edge,4.)*2.;
        float charge=sat(mesh+.19*front+.57*blast+glancing+.48*crackle+.38*grain);
        col=plasma(.11+.83*charge+.23*edge+.25*discharge+.64*blast)+c2*(sparkle+.34*glint);
        a=.042+.49*mesh+.17*cloud*striation+.86*glancing+glint*.43+.33*crackle+.56*front+.42*blast;
      }else if(rock>.5){
        vec2 st=(vp.xy+vec2(.73,.45)*vp.z)*4.1;
        float coarse=vapor(st);
        float slag=vapor(st*3.3+coarse*2.2);
        float pit=vein(st*1.33+slag,28.);
        vec3 N=normalize(cross(dFdx(ve),dFdy(ve)));
        float diffuse=.09+max(0.,dot(N,normalize(vec3(-.5,.9,.8))));
        float temperature=smoothstep(.34,.8,coarse+.12*slag);
        float cracks=pit*smoothstep(.25,.65,coarse);
        float emission=sat(temperature*.91+cracks*.76+edge*.54)*.98;
        vec3 mineral=mix(vec3(.021,.017,.014),c0*.16,coarse)*diffuse*(.17+.91*slag);
        col=mineral+plasma(emission+.18)*emission*(.07+hotStone*1.63);
      }else if(nova>.5){
        float shell=pow(edge,1.32);
        float filament=vein(sheet*2.6+tm*.28+striation,21.);
        float impact=cloud*striation*1.47+.63*filament*striation;
        col=plasma(impact+.29+.45*shell);
        a=(.092+.18*cloud+.62*shell+.71*filament*striation)*smoothstep(.17,.57,cloud+.21*filament);
      }else{
        float whorl=vapor(rot(2.4*cloud+tm*.33)*sheet*1.78+vec2(.51,tm*.37));
        float plume=vapor(sheet*2.2+1.6*whorl+vec2(-tm*.28,.16));
        float fold=exp(-abs(plume-.57)*23.);
        float corona=sat(whorl*.53+striation*.33+fold*.35+.45*edge);
        col=mix(plasma(.21+corona),c0*.024+vec3(.003),black);
        col+=plasma(.57+edge*.41)*pow(edge,2.)*(.54+.71*cloud);
        a=black>.1?1.:sat(.51+plume+.4*discharge-edge*.31);
      }
`:""}
    `,r,2,"","",{shield:L(i),hex:L(h),black:L(o),rock:L(f?1:0),hotStone:L(t.hotStone?1:0),nova:L(a==="nova"||a==="implosion"?1:0)});return q.material.side=V.FrontSide,q}function dt(r,p=1.5,c=3,i=.42){H(c,54,(o,h,f,v,u,q)=>{let C=o*I/c+f*(1.9+.3*l(o))-h*4.7,st=p*(1+(g?.04:.12)*e(2*C+f*.7+o*2.1)),N=s(C)*st,lt=e(C)*st,ct=i*e(3.84*o+.37*f+2);q(N,lt*e(ct)+.15*e(f*2+o*4.1),lt*s(ct),(.08+.07*l(o))*e(x*h)*(g?.37:1),g?.52:.9)},1,1,r)}function St(r=m,p=1.2,c=5.75,i=1){let o=U(new V.CylinderGeometry(p*.77,p,c,48,1,!0),`
      float up=uv0.y;
      float face=abs(dot(normalize(vn),normalize(ve)));
      float v=.5+.5*cos(tau*uv0.x*19.+up*.17*turb*sin(tm*.7));
      float bands=pow(v,8.)*(.44+.56*sin(tau*uv0.x*5.-tm*1.4));
      float pulse=.5+.5*sin(up*6.-tm*2.);
      float rays=pow(face,6.);
      float core=pow(face,24.);
      col=hue(.21+.31*rays+.38*core+.28*bands+.1*pulse);
      a=(.14+rays*.34+core*.55+bands*.29+pulse*.11)
        *smoothstep(.06,.68,face)*(1.-smoothstep(.62,1.,up));
${g?`
      float n=vapor(vec2(uv0.x*95.+variation+sin(up*7.-tm)*.5,up*3.6-tm*.48));
      float thread=vapor(vec2(uv0.x*188.+6.*n,up*1.6-tm*.68));
      float ribbon=pow(thread,3.)*4.;
      float charge=.23*n+.54*ribbon+.63*core;
      a*=.68*(.21+1.31*thread)*smoothstep(.28,.71,n)+.18*core;
      col=plasma(charge+.2*up);
`:""}
    `,r,3);return o.material.side=V.FrontSide,o.position.y=c/2,k((h,f,v)=>{let u=1+.07*e(h*3.1)+.035*e(8*h);o.scale.set(u,1,u),o.rotation.y=h*.27;let q=.003*v,C=-.003*f;o.rotation.x=q,o.rotation.z=C,o.position.x=-C*c*.5,o.position.z=q*c*.5,mt(o,i)}),o}function Lt(){let r=!!t.slitGate,p=!!t.horizontalGate,c=it();c.position.y=p?.17:2.17,c.rotation.x=p?-x/2:-.12,c.scale.x=r?.36:p?1:.79;let i=zt(4.5,`
      vec2 v=p;
      float m=mist(rot(tm*.6)*p*3.1+vec2(tm*.14,.0));
      float dist=r+.056*(m-.5)*turb;
      float k=atan(p.y,p.x+.00001);
      vec2 q=rot(4.*r+tm*.56+1.25*m*turb)*v;
      float waves=mist(vec2(q.x*4.,q.y*3.)+vec2(0.,tm*.53));
      float wisps=sin(k*4.+dist*22.+tm*3.+turb*waves*9.)*.5+.5;
      float rift=smoothstep(.0,.85,dist);
      float halo=exp(-19.*abs(dist-.767));
      float peak=ink(dist-.765,.008);
      float filaments=pow(wisps,4.)*waves;
      float sh=hsh(floor(q*64.));
      float dots=step(.987,sh)*ink(length(fract(q*64.)-.5),.09);
      col=hue(.14+waves*.42+filaments*.29+rift*.13+halo*.38+peak*.38);
      col=mix(c0*.08,col,smoothstep(.03,.78,dist));
      col+=c2*(dots*.93+peak*.6);
      a=(1.-smoothstep(.72,.79,dist))+.7*halo*(1.-smoothstep(.9,1.,r));
    `,c,1),o=Y(c,4.59,!1,-1);o.rotation.set(0,0,0),o.position.set(0,0,.01),r&&(o.visible=!1);let h=it(c);h.rotation.x=x/2,dt(h,1.9,r?3:5,.16),k((f,v,u)=>{let q=B(f,3.8,.24),C=t.pulseGate?A(q*3.8)*(1-A((q-.72)*4)):.97+.015*e(3*f);c.scale.set((r?.36:p?1:.79)*C,C,C),c.rotation.z=.026*v*e(.74*f)+.019*u,t.flickerGate&&mt(i,.86+.13*e(f*19))}),P(5)}function Ct(){let r=!!t.darkOrb,p=a==="eclipse",c=it(),i=p?1.52:r?1.05:t.wideOrb?1.45:1.04,o=Tt(c,i,{black:r||t.eclipseCore?1:0,shield:t.fluidOrb?1:0});if(t.eyeOrb){let f=it(c),v=zt(1.43,`
        float s=atan(p.y,p.x+.0001);
        float iris=.4+.2*cos(s*44.+2.*tm)+.12*sin(s*65.)+.13*cos(16.*r);
        float slit=length(p*vec2(2.5,1.));
        float highlight=length(p-vec2(-.18,.27));
        col=mix(c0*.06,hue(iris+.24),smoothstep(.42,.48,slit));
        col+=c2*(1.-smoothstep(.07,.1,highlight));
        a=1.-smoothstep(.74,.88,r);
      `,f,5);v.position.z=i,k(u=>{f.rotation.set(-.31+.12*e(u),.27*e(u*1.6),.04*s(u))})}let h=kt(c,0,0,0,i*4.8);if(h.renderOrder=1,p||r){let f=zt(i*3.8,`
        float k=atan(p.y,p.x+.00001);
        float turbulence=mist(8.*rot(r*4.+tm*.24)*p+vec2(.0,tm*.88));
        float w=sin(k*41.+tm*3.+r*7.+turbulence*6.)*.5+.5;
        float line=exp(-abs(r-.548)*26.);
        col=hue(line*.94+turbulence*.5);
        a=step(.48,r)*sat(line+pow(w,3.)*turbulence*.72+
            .18)* (1.-smoothstep(.57,.84+.16*turbulence,r));
      `,c,1);if(f.rotation.x=-.31,r&&!p){let v=it(c);v.rotation.z=.28,dt(v,1.7,8,.13)}}else{dt(c,i*1.41,t.swirlArms??3,.88);let f=Y(c,i*3.2,!1,-1);f.rotation.x=.42,at(c,0,120);let v=t.orbitStars?5:2;for(let u=0;u<v;u++){let q=it(c);Tt(q,.12+u*.02),kt(q,0,0,0,1.3,.24),k(C=>{let st=C*(1.9+.3*(u%2))+u*I/v;q.position.set(1.69*s(st),.75*e(st*2),1.69*e(st))})}}k((f,v,u)=>{if(c.position.set(.03*v*s(.81*f),2.34+.16*e(.7*f+1),.03*u*e(.74*f)),o.rotation.y=.53*f,c.rotation.z=.11*e(.4*f),mt(h,.68+.23*e(f*2.7)),c.scale.setScalar(1+.033*e(f*3)),t.stoneOrb){let q=B(f,3.8,.4);c.position.set((q-.5)*5.92,i+.03,0),c.rotation.z=-q*I,c.scale.setScalar((t.growingOrb?.44+.86*q:1)*A(q*7)*(1-A((q-.85)*7)))}}),P()}function Mt(){let r=!!t.hexShield,p=!!t.discShield,c=!!t.domeShield,i=it(),o=t.shieldCopies??1;i.position.y=c?.45:1.94;let h=o>1?1.1:c?2.36:2.03;for(let v=0;v<o;v++){let u=it(i);if(Tt(u,h,{shield:1,hex:r?1:0}),Tt(u,h*1.045,{shield:1,hex:r?0:1}),p){let q=Y(u,h*2,!0);q.rotation.x=0,q.position.set(0,0,h+.01),u.scale.z=.16;let C=I*v/o;u.rotation.y=C,o>1&&u.position.set(1.52*e(C),0,1.52*s(C))}}p?at(i,1,160):(dt(i,h*1.03,3,.68),at(i,1,390)),t.clockIcon&&At("clock"),P();let f=Y(m,c?4.95:3.64,!1);k((v,u,q)=>{let C=B(v,3,.16),st=t.dismissShield?W(1-C,1.6)+.02:1;i.scale.setScalar(st),i.rotation.y=o>1?.57*v:0,mt(f,.66+.25*e(2*v)),f.scale.setScalar(1+.035*e(2.4*v))})}function Bt(){if(a==="laser"){let o=!!t.prismLaser,h=o?5:3;H(h,42,(f,v,u,q,C,st)=>{let N=v*12-u*8+I*f/h,lt=f===0?0:o?(f-2.5)*v:.25*e(x*v);st((v-.5)*5.8,2.1+(v-.5)*.8+(o?lt:lt*e(N))+.012*q*e(9*v+u),lt*s(N)*.5+C*.047*e(v*x),(f===0?.44:.102)*(1+.12*e(34*v+6*u)),.95)}),kt(m,-2.74,1.72,0,3.7,1),kt(m,2.8,2.5,0,2.8,.7);return}let r=!!t.lootBeam;if(!n&&t.sunbeamRays){let o=t.sunbeamRays;for(let h=0;h<o;++h){let f=it(),v=.64+(t.reverseRayTilt?-.28:.16)*l(h);f.position.set((h/(o-1)-.5)*3.76,0,l(h+5)*2-1);let u=St(f,.32+l(h+8)*.67,7.85,.49);k((q,C,st)=>{f.rotation.z=v+.026*e(q*.71+h)+.011*C,f.rotation.x=.021*st,mt(u,.33+.17*e(q*.73+h))})}P();return}let p=!!t.multiBeam,c=p?6:1;for(let o=0;o<c;++o){let h=it();o&&h.position.set(1.9*s(o*I/(c-1)),0,1.9*e(o*I/(c-1))),St(h,o?.46:r?.39:1.1,5.7,n?.67:1),!o&&!n&&kt(h,0,.33,0,3.8,.61)}if(P(4.87),n)return;if(r){let o=U(new V.OctahedronGeometry(.27),`
        col=hue(.61+normalize(vn).x*.36+.12*sin(4.*tm));
      `,m,5);o.scale.y=1.36,o.material.depthWrite=!0,k(h=>{o.rotation.y=h*1.6,o.position.y=1.03+.16*e(2*h)})}let i=3+Math.round(4*F);H(i,42,(o,h,f,v,u,q)=>{let st=f*(1.1+l(o)*.67)+o*I/i+h*5.2,N=(r?.31:1)*(.51+l(o)*.72);q(N*s(st)+v*.022*h,.04+5.25*h,N*e(st)+u*.022*h,.05+.06*l(o+1),e(x*h)*.8)},1,1),r||R(2,2.43)}function qt(){if(!n&&t.coronetSigil){Fa({draw:U,glint:kt,pool:P,push:k,root:m,child:it,opacity:mt,filaments:ft,suspension:at,recipe:t});return}let r=a==="heal",p=a==="runes",c=!n&&!!t.uprightSigil,i=it();c&&(i.rotation.x=1.27,i.position.y=2.24);let o=t.sigilEmblem??"",h=Y(i,n?4.36:4.7,!o&&(p||r),1,t.runeGrow?3.7:0);if(!n){if(o&&At(o),(p||r)&&Ca({draw:U,parent:i,recipe:t,hash:l,heal:r,up:c}),at(m,0,350),P(5.36),c){kt(i,0,0,0,3.44,.37);let f=Y(i,t.wideInnerSeal?3.7:2.85,!1,-1);f.position.y=.23,k((v,u,q)=>{i.rotation.z=u*.018,i.position.y=2.28+.11*s(v*1.9)+q*.011})}if(!c){St(m,1.84,3.8,.37);let f=Math.max(2,Math.round((p?3:6)*F)),v=!!t.descendingSigil,u=p?0:r?1:Z%4+2;ft({parent:m,count:f,path:`
          vec4 evaluatePath(float t,float v,out float light) {
            float phase=fract(strand.x+t*(.24+.17*strand.w));
            float height=descending>.5?1.-phase:phase;
            float theta=TAU_*strand.x+t*1.28-v*3.64;
            float r=1.16+.47*strand.z+.17*sin(t+v*6.);
            float h=.13+3.69*height-.75*(v-.5)*(1.-2.*descending);
            if(profile>1.5 && profile<2.5){
              r*=.7+.35*bell(v);h=.21+3.61*v;
              theta+=2.72*sin(phase*TAU_);
            }else if(profile>2.5 && profile<3.5){
              r+=.33*sin(v*4.7+strand.y+t);
              h=.23+3.63*bell(v)*(.53+.47*strand.z);
            }else if(profile>3.5 && profile<4.5){
              h=.14+4.*v;
              r*=.57+.56*bell(1.-v);
              theta=TAU_*strand.x+t*.62+1.57*bell(v);
            }else if(profile>4.5){
              h=.39+1.73*bell(v)+1.2*phase;
              r+=.37*sin(v*6.+t);
              theta+=3.8*phase;
            }
            vec3 loc=vec3(r*cos(theta),h,r*sin(theta));
            loc.xz+=.033*wind*h;
            float width=(.083+.098*strand.w)*bell(v);
            light=.79*bell(phase)*smoothstep(.0,.21,h);
            return vec4(loc,width);
          }`,data:q=>[q/f,l(127+q),l(83+q),l(113+q)],specs:{descending:+v,profile:u},knots:56,spray:et?137:0,age:.72,speed:.51})}k(f=>{h.scale.setScalar(.97+.026*e(f*1.7))})}}function At(r){let p={skull:`
        vec2 q=vec2(abs(p.x),p.y);
        float face=max(length((q-vec2(.0,.17))*vec2(1.,1.09))-.77,-q.y-.41);
        float jaw=max(q.x-.46,abs(q.y+.5)-.28);
        float teeth=max(q.y+.59,abs(fract(q.x*4.+.55)-.5)-.07);
        float hole=length(rot(.4)*(q-vec2(.32,.08))*vec2(.87,1.1))-.19;
        float nose=q.x+abs(q.y+.27)*.62-.104;
        float empty=min(teeth,min(hole,nose));
        float d=min(face,jaw);
        col=mix(c0*.18,hue(.73+.19*q.y),smoothstep(-.02,.0,empty));
        col=mix(c0*.38,col,1.-smoothstep(-.03,.0,d));
        a=1.-smoothstep(.032,.048,d);
      `,heart:`
        vec2 q=p*1.16;
        float d=length(vec2(q.x,q.y+.24-.72*sqrt(abs(q.x))))-.84;
        col=hue(.37-d*.83+.17*q.y);
        a=1.-smoothstep(-.01,.01,d);
      `,clock:`
        float ang=atan(p.x,p.y+.00001);
        float speed=1.+.25*variation;
        float longHand=max(abs((rot(tm*speed)*p).x)-.023,abs((rot(tm*speed)*p).y-.31)-.32);
        float shortHand=max(abs((rot(.144*tm*speed+2.)*p).x)-.04,abs((rot(.144*tm*speed+2.)*p).y-.23)-.23);
        float ticks=ink(fract(ang*12./tau+.5)-.5,.043)*step(.69,r)*step(r,.81);
        float lines=ink(r-.89,.018)+ticks+1.-smoothstep(-.005,.008,min(shortHand,longHand));
        col=hue(.09+.79*lines);a=lines+.41*step(r,.92);
      `,mark:`
        float circle=ink(r-.7,.04)+ink(r-.18,.032);
        float mark=step(.49,r)*step(r,.97)*ink(min(abs(p.x),abs(p.y)),.0625);
        a=sat(circle+mark)+.28*step(r,.68);col=hue(.12+.86*(circle+mark));
      `,shield:`
        vec2 q=vec2(abs(p.x),p.y);
        float s=max(max(q.x-.66,q.y-.85+.39*q.x),-q.y-.85+.84*q.x*q.x);
        float seam=abs(p.x-.12*sin(7.*p.y));
        col=mix(hue(.64+.17*s+.22*p.y),c2,ink(s+.13,.038));
        a=step(s,.0)*smoothstep(.018,.05,seam);
      `,cross:`
        float d=min(max(abs(p.x)-.13,abs(p.y)-.91),max(abs(p.y-.18)-.14,abs(p.x)-.67));
        col=hue(.7-.26*d+.16*sin(4.*tm));
        a=1.-smoothstep(.0,.019,d);
      `}[r],c=zt(r==="clock"?3.74:2.63,g?p+`
      float erosion=vapor(uv0*19.+vec2(tm*.24,1.));
      float detail=vein(p*8.+erosion,28.);
      a*=.61*erosion+.31*detail+.28;
      col=mix(col,plasma(.71+detail*.32),.58*detail)*(.27+.84*erosion+.22*detail);
    `:p,m,6);c.rotation.x=-.31,k((i,o,h)=>{c.position.set(o*.025,2.24+.095*e(i*2.7),.24+h*.032),c.scale.setScalar(r==="heart"?1+.19*W(.5+.5*e(6.7*i),6):1+.02*e(i*2.3))}),r==="heart"&&kt(m,0,2.24,0,4,.27)}function Jt(){let r=t.wingStyle==="phoenix";if(Ma({recipe:t,draw:U,root:m,detail:et,hash:l,filaments:ft}),r&&H(7,28,(p,c,i,o,h,f)=>{let v=i*3.8+p*1.81+c*5.2;f((p-3)*.33*c+o*.1*c,2.38-2.27*c,.33*e(v)*c+h*.21*c,.19*e(x*c))},1,1),t.wingStyle!=="boots"){kt(m,0,2.18,0,4.32,.42);let p=Y(m,1.56,!1);k(c=>{p.position.y=3.12+.09*e(2.4*c)})}P()}function Gt(r,p,c,i,o,h=.43){if(n||t.loop||t.shieldMode==="still")return;let f=(a==="quake"||a==="crack")&&c<1||a==="meteor",v=U(new V.PlaneGeometry(o,o),`
      float age=contactAge;
      float theta=atan(p.y,p.x+.00001);
      float noiseS=mist(6.6*p+vec2(age*1.6,variation));
      float front=r-.82*sqrt(age)+.094*(noiseS-.51);
      float edge=ink(front,.018+.017*noiseS);
      float fine=ink(front+.061+.015*noiseS,.007);
      float shell=exp(-abs(front)*8.);
      float rays=pow(.5+.5*cos(theta*27.+noiseS*8.6),13.);
      float core=exp(-5.4*r)*pow(1.-age,3.)*2.7;
      float cloud=.37*shell*(noiseS+.71*rays);
      a=(edge*.54+fine*.36+cloud+core)*(1.-age)*(1.-smoothstep(.74,1.,r));
      col=hue(.47+.41*edge+.25*rays+.56*core);
      ${g?`
      float debris=vein(p*13.4+noiseS*2.1,19.)*shell;
      a+=debris*.45*(1.-age)*(1.-smoothstep(.74,1.,r));
      col=plasma(.38+.41*edge+.38*debris+.4*cloud+.41*core);
      `:""}
    `,m,6,f?"":`
      mv=modelViewMatrix*vec4(0.,0.,0.,1.);
      mv.xy+=position.xy*length(modelViewMatrix[0].xyz);
    `,"",{contactAge:L(0)});v.material.blending=V.AdditiveBlending,v.position.set(p,f?.063:c,i),f&&(v.rotation.x=-x*.5),a==="slash"&&mt(v,t.softSlashPressure?.26:.53),v.frustumCulled=!1,k(u=>{let q=(u-r*(t.duration||1))/h;v.visible=q>=0&&q<1,v.material.uniforms.contactAge.value=w(q)})}function Le(){Aa({recipe:t,draw:U,glint:kt,child:it,pool:P,push:k,root:m,filaments:ft,detail:et,opacity:mt,hash:l}),t.clockIcon&&At("clock")}function Me(){let r=a==="quake",p=!!t.verticalCrack,c=it();p&&(c.rotation.x=x*.41,c.position.y=2.36);let i=t.twinCrack?2:5+Z%4;if(H(2*i,14,(h,f,v,u,q,C,st)=>{let N=h>=i,lt=h%i,ct=B(v,3.66,.25),ot=A(ct*4),tt=lt*I/i+.5*l(lt+7),pt=N?.43+.57*f:f,yt=N?.57*f:0,gt=(l((N&&st?h:lt)*65+((N?6:0)+st))-.5)*.55*e(pt*x),$t=(1.72+.65*l(lt))*pt,Ot=(1-pt)*(.088+.065*l(h))*(N?.65:1);C($t*s(tt+yt+gt),.041+.01*e(v+2*lt),$t*e(tt+yt+gt),Ot,A((ot-pt)*9)*(1-A((ct-.8)*5)))},1,2,c),g){let h=zt(5.73,`
        float open=smoothstep(.07,.38,fract(tm/3.66+.25));
        float keep=1.-smoothstep(.84,1.,fract(tm/3.66+.25));
        float m=vapor(p*9.+variation);
        float split=vein(p*6.2+1.25*m,45.);
        float rough=vein(p*17.+.5*m,57.);
        float grains=noise2d(p*129.);
        float fault=(split+.47*rough)*smoothstep(.21,.56,m);
        a=(fault+.29*m)*keep*(1.-smoothstep(.022,.94*open+.06,r));
        col=mix(vec3(.01,.008,.006),plasma(.35+.37*m+grains*.26),max(.01,fault));
      `,c,1);h.rotation.x=-x/2,h.position.y=.02,n||at(c,0,175)}else n||at(c,0,90);let o=kt(c,0,.14,0,2.8,.7);if(k(h=>{mt(o,.35+.55*A(B(h,3.66,.25)*4)*(1-A((B(h,3.66,.25)-.72)*4)))}),!n&&!p&&r&&R(2,2.48,2.36),r){let h=Math.max(9,Math.round((g?115:40)*F)),f=new V.DodecahedronGeometry(1,g&&et?1:0);if(g){let q=f.attributes.position;for(let C=0;C<q.count;C++){let st=q.getX(C),N=q.getY(C),lt=q.getZ(C),ct=.86+.19*e(7.31*st-4.3*N+6.84*lt);q.setXYZ(C,st*ct,N*ct,lt*ct)}f.computeVertexNormals()}let v=new V.InstancedMesh(f,new V.MeshStandardMaterial({color:z[0],flatShading:!0,roughness:.83}),h),u=new V.Object3D;for(let q=0;q<h;++q)v.setColorAt(q,new V.Color(z[0]).lerp(new V.Color(z[2]),l(q)*.5));v.material.color.set(16777215),v.frustumCulled=!1,m.add(v),k((q,C,st)=>{for(let N=0;N<h;++N){let lt=I*N/h+q*.06,ct=.51+l(N)*1.52,ot=B(q,1.73,l(N+22)),tt=4*ot*(1-ot),pt=g?.019+.38*W(l(N+4),4):.11+.29*l(N+4);u.position.set(ct*s(lt)+C*.029*tt,tt*(1.22+1.94*l(N+5))-.31,ct*e(lt)+st*.029*tt),u.rotation.set(N+q,ot*3,2*q+N),u.scale.set(pt*.8,pt,pt*.86),u.updateMatrix(),v.setMatrixAt(N,u.matrix)}v.instanceMatrix.needsUpdate=!0})}}function ne(){let r=!!t.horizontalLightning,p=!!t.groundLightning,c=n?1:t.quadLightning?4:2,i=c*(n?3:6),o=et?32:16,h=new Float32Array(c*(o+1)*3),f=(u,q,C)=>l(u*169+q*253+C*31)-.5,v=kt(m,r?2.36:0,p?.14:r?2.06:.31,0,3.8,.78);k((u,q,C)=>{let st=Math.floor(u*7);mt(v,.36+.56*l(st+8));for(let N=0,lt=0;N<c;++N){let ct=I*N/c+e(u*.72);for(let ot=0;ot<=o;++ot){let tt=ot/o,pt=e(x*tt)*T,yt=(f(N,ot,st)*.83+.44*e(9*tt+st+N))*pt,gt=(f(N+2,ot,st)*.94+.34*s(9*tt+st+N))*pt,$t=(N===0?0:1.55)*(t.evenLightningSpread?1:tt);h[lt++]=r?5.4*(tt-.5):yt+$t*s(ct)+q*.046*tt,h[lt++]=p?.12+.06*D(yt):r?2.12+yt+.36*N:5.63*tt,h[lt++]=$t*e(ct)+gt+C*.052*tt+(p?5.1*(tt-.5):0)}}}),H(i,o,(u,q,C,st,N,lt,ct)=>{let ot=u%c,tt=Math.floor(u/c),pt=Math.floor(C*7),yt=(ot*(o+1)+(tt?2+Math.floor(l(u+pt)*(o-5)):ct))*3,gt=u*2.7+pt,$t=tt?q*(.65+1.36*l(u+pt)):0,Ot=s(gt)*$t+(tt?.5*f(u,ct,pt)*T*e(x*q):0),ee=e(gt)*$t+(tt?.7*f(u+8,ct,pt)*T*e(x*q):0),ie=(tt?.073*(1-q):ot===0?.207:.126)*(.88+.43*l(ct+pt+2));lt(h[yt]+Ot,h[yt+1]-(p?0:$t*.66),h[yt+2]+ee,ie,(.58+.39*l(pt+u))*(tt?1-q*.65:1))},n?.69:1),!r&&!n&&R(2,2.52,1.94)}function ve(){let r=!!t.crossSlash||!!t.flurrySlash,p=!!t.clawSlash,c=!!t.jabSlash,i=!!t.ringSlash,o=!!t.verticalSlash,h=t.flurrySlash?16:p||t.tripleJab?3:r?2:1,f=t.slowSlash?1.74:1.28+l(22)*.39,v=it();v.position.y=2.27,v.rotation.x=i?.12:p?.09:.26;let u=h===1&&!t.noSlashTrack?J():null,q=t.wideSlash?1.22:p?.61:t.flurrySlash?.39:1,C=!!t.whipSlash,st=i||!!t.loopSlash,N=ot=>t.flurrySlash?ot*1.168:o?1.39:p?.84:r?ot?-.76:.76:C?.14:.39+l(15)*.27,lt=t.flurrySlash?2:et?5:3;if(ft({parent:v,path:ka,count:lt*h,knots:et?94:60,solids:h,spray:t.flurrySlash?860:495,age:.61,speed:C?1.14:2.26,data:ot=>{let tt=ot%h,pt=Math.floor(ot/h);return[N(tt),t.flurrySlash?.164*(tt%5)+.011*Math.floor(tt/5):p?.04*tt:.164*tt,pt,l(ot+76),tt,0,0,0]},specs:{period:f,looping:+!!t.loop,thrust:+c,claws:+p,loopArc:+st,whip:+C,storm:+!!t.flurrySlash,crescent:+!!t.crescentSlash,thickness:q,heightStep:0}}),u){let ot=N(0),tt=new V.Vector3,pt=(yt,gt,$t,Ot)=>{let ee=A(yt/.56),ie=(-.82+ee*1.68-gt*.91)*x,oe=e(ie)*2.58,Rt=s(ie)*2.58,he=0;c&&(oe=6.28*(ee-.5)-gt*2.83,he=.09*e(gt*6),Rt=.49*e($t*5+gt)),C&&(oe=(ee-.49)*2.1+2.67-5.73*gt,Rt=.67*e(gt*10-$t*5),he=1.17*e(gt*8.15-$t*6.6)*e(2.84*gt)),t.crescentSlash&&(oe=e((.5-gt)*2.73)*2.36,he=s((.5-gt)*2.73)*2.53-1.6,Rt=3-5.4*A((yt-.32)/.68)),st?Ot.set(oe,.27*e(ie*2),Rt):Ot.set(oe*s(ot)-he*e(ot),oe*e(ot)+he*s(ot),Rt),Ot.applyQuaternion(v.quaternion).add(v.position)};k(yt=>{let gt=t.loop?B(yt,f,.271):yt/f+.271;pt(gt,0,yt,u.point),pt(gt,.01,yt,tt),u.back.copy(tt).sub(u.point).normalize(),u.strength=A((gt-.035)/.195)*(1-A((gt-.54)/.54))*.76})}let ct=kt(v,0,0,.2,3.72,.69);if(g&&u){let ot=kt(m,0,0,0,2.1,1.3);k(tt=>{ot.position.copy(u.point),mt(ot,u.strength*(.82+.17*e(tt*16.1)))})}k(ot=>{mt(ct,W(e(x*B(ot,f,.12)),8))})}function Nt(r,p=!1){return $a(U,r,t,et,p)}function we(){let r=!!t.swordProjectile,p=a==="meteor",c=!!t.arrowProjectile,i=!!t.showerProjectiles,o=i?Math.max(3,Math.round(9*F)):t.projectileCount??1,h=p?1.39+l(23):2.32+l(47)*.44,f=r?i?.53:t.largeSword?1.21:.91:(i?.37:1)*(c?1.05:t.largeBoulder?.82:.57),v=Array.from({length:o},()=>new V.Object3D),u=v[0],q=[],C=null;if(r)Nt(u,!!t.hammerWeapon);else if(c)C=Ba(U,u,t,et);else{let K=Tt(u,t.slimCore?.57:.87,{black:t.darkCore?1:0});t.elongatedCore&&(K.scale.x=1.84)}if(o>1)for(let K of[...u.children]){K.updateMatrix();let nt=new V.InstancedMesh(K.geometry,K.material,o);nt.renderOrder=K.renderOrder,nt.frustumCulled=!1,nt.instanceMatrix.setUsage(V.DynamicDrawUsage),m.add(nt),u.remove(K),q.push({mesh:nt,local:K.matrix})}m.add(u);let st=kt(u,c?.33:0,0,0,c?1.38:3.58,c?.23:.51),N=o===1?J():null,lt=N&&a==="projectile"&&!n;lt&&(u.name="Flight anchor");let ct=!!t.reboundPath,ot=t.heavyTripleMeteor?-3.8:t.steepMeteor?2.36:t.flatProjectile||r?.08:1.95,tt=new V.Matrix4;function pt(K,nt,Ft,vt,wt){if(p){let Wt=i?l(K)*3.9-1.95:0,Yt=6.1+l(K+4)*.68;wt.set(Wt+(nt-.9)*ot+Ft*nt*.091,Yt*(1-nt),vt*nt*.105+(i?3.4*l(K+93)-1.7:0)),t.ringMeteor&&wt.set(1.75*s(K*I/o),Yt*(1-nt),1.75*e(K*I/o))}else{let Wt=ct?D(e(I*nt*1.5))*(2.99-.89*nt)-.9:e(x*nt)*(1.12+.55*l(K+7)),Yt=o>1?(l(K+8)-.5)*2.21:0;wt.set((nt-.5)*6.92,1.31+Yt+Wt+.018*Ft*nt,.41*e(I*nt)+vt*nt*.11+Yt*.55)}}let yt=new V.Vector3,gt=!!(t.loop||o>1||n),$t=p?.41:t.earlyContact?.42:.79,Ot=p?.88:.89,ee=(K,nt)=>{if(gt)return B(nt,h,.47+K*(t.ringMeteor?.021:.61803));let Ft=nt/h;if(ct)return Ft<.19666667?Ft/.59:Ft<.86333333?1/3+(Ft-.19666667)*.5:2/3+(Ft-.86333333)/.41;let vt=w(Ft/$t);return(vt*.82+.18*vt*vt)*Ot+_(Ft-$t,0)*1.3},ie=new V.Vector3(1,0,0),oe=0,Rt=0;if(C&&lt&&!gt){C.geometry.computeBoundingBox();let{min:K,max:nt}=C.geometry.boundingBox,Ft=.96/(nt.x-K.x);d.userData.setArrowRelease=vt=>{let wt=vt?oe:0;u.scale.setScalar(Rt+Ft*wt),C.position.x=-nt.x*wt,st.position.x=.33*(1-wt)}}if(k((K,nt,Ft)=>{for(let vt=0;vt<o;vt++){let wt=ee(vt,K);if(pt(vt,wt,nt,Ft,v[vt].position),pt(vt,wt+.001,nt,Ft,yt),yt.sub(v[vt].position),v[vt].quaternion.setFromUnitVectors(ie,yt.normalize()),v[vt].scale.setScalar(f*(.001+A(wt*7)*(1-A((wt-.83)*5.99)))),C&&lt&&!gt&&(oe=1-A(wt*7),Rt=u.scale.x,C.position.x=0,st.position.x=.33),N&&(N.point.copy(v[vt].position),N.back.copy(yt).normalize().negate(),N.strength=v[vt].scale.x*(c?.85:1.55)),o>1){v[vt].updateMatrix();for(let Wt of q)Wt.mesh.setMatrixAt(vt,tt.multiplyMatrices(v[vt].matrix,Wt.local))}}for(let vt of q)vt.mesh.instanceMatrix.needsUpdate=!0;mt(st,.84+.11*e(K*11))}),ft({path:qa,count:o*(et?i?4:7:3),spray:i?550:330,age:p?.43:.76,speed:p?2.36:.83,knots:52,specs:{period:h,gravity:+p,lean:ot,tipSize:f,bodyWidth:c?.21:r?.39:.89,circle:+!!t.ringMeteor,contact:$t,recycle:+gt,rebound:+ct,distanceAtHit:Ot,tailLife:c?.58:.54,shaft:+c},data:K=>{let nt=K%o,Ft=Math.floor(K/o),vt=p?6.1+l(nt+4)*.68:1.12+.55*l(nt+7),wt=p?i?l(nt)*3.9-1.95:0:o>1?(l(nt+8)-.5)*2.21:0,Wt=t.ringMeteor?1.75*s(nt*I/o):wt,Yt=t.ringMeteor?1.75*e(nt*I/o):i?3.4*l(nt+93)-1.7:0;return[nt*(t.ringMeteor?.021:.61803),vt,Wt,Yt,Ft,l(K+3),l(K+6),0]}}),(g||S==="natural")&&p&&o===1){let K=it(),nt=kt(K,0,.36,0,6.7,1.17);R(2,2.9,h,!1,K);let Ft=H(Math.round(31*F),14,(vt,wt,Wt,Yt,Qt,Dt)=>{let Kt=gt?b(ee(0,Wt)+.12):w(Wt/h-$t),It=w(2.72*Kt-.26*wt),pe=l(vt+19)*I,fe=(.69+l(vt+41)*1.69)*y(It),ge=.07+It*(1-It)*(1.37+l(vt+67)*5.3);Dt(s(pe)*fe+Yt*.041*It,ge,e(pe)*fe+Qt*.041*It,.105*(1-wt)*e(x*It),1-It)},1,0,K);k((vt,wt,Wt)=>{let Yt=gt?b(ee(0,vt)+.12):w(vt/h-$t);pt(0,.92,wt,Wt,K.position),K.position.y=.02,K.visible=(gt||vt/h>=$t)&&Yt<.57,Ft.visible=Yt<.48,mt(nt,W(1-Yt,9)*1.33);let Qt=K.children[1],Dt=K.children[2];for(let Kt=0;Kt<2;++Kt){let It=w(Yt*1.8-Kt*.158);(Kt?Dt:Qt).scale.setScalar(.03+y(It)),mt(Kt?Dt:Qt,e(x*It))}})}else p&&!i&&R(1,2.65,h)}function ce(){if(t.slashTrail){ve();return}if(t.projectileTrail){we();return}if(t.weaponTrail){let i=it();Nt(i);let o=J();ft({parent:i,path:`
          vec4 evaluatePath(float t,float v,out float light) {
            float q=fract(t*.47+strand.y);
            float a=strand.x+v*5.87+q*6.28;
            float radius=.17+.12*bell(v)+.051*sin(7.*v-t+strand.x);
            vec3 p=vec3(-1.56+1.87*v,radius*cos(a),radius*sin(a));
            light=bell(q)*(.43+.41*strand.w);
            return vec4(p,bell(v)*.09);
          }`,count:8,data:f=>[f*I/8,l(f+1),l(f+3),l(f+66)],spray:190,age:.78,speed:.42,knots:40});let h=kt(i,.37,0,0,1.43,.57);k(f=>{i.position.set(.9,3.8+.14*e(f*1.6),.21),i.rotation.z=.93,i.rotation.x=.38*e(1.7*f),i.scale.setScalar(1.56),o.point.set(-1.17,0,0).applyQuaternion(i.quaternion).add(i.position),o.back.set(1,0,0).applyQuaternion(i.quaternion),o.strength=.72,mt(h,.39+.28*e(3.21*f))}),P(4.01);return}if(t.telegraphTrail){Va({draw:U,filaments:ft,root:m,push:k,recipe:t});return}let r=!!t.archedTrail,p=!!t.groundedTrail,c=Math.max(2,Math.round(5*F));ft({path:Ta,count:c,knots:78,spray:218,age:.85,speed:.58,data:i=>[i*I/c,l(i+177),i,l(i+12)],specs:{period:t.duration||2,looping:+!!t.loop,grounded:+p,arched:+r,reversePath:+!!t.reverseTrail}})}function ke(){let r=28+Math.round(10*F),p=new V.TorusGeometry(.098,.027,6,13),c=new V.MeshBasicMaterial({color:z[1]}),i=new V.InstancedMesh(p,c,r),o=new V.Object3D;i.frustumCulled=!1,m.add(i);let h=new V.Color(z[2]),f=new V.Color(z[1]);i.setColorAt(0,h),c.color.set(16777215);function v(st,N,lt,ct,ot){let tt=st*9.17+N*1.18;return ot.set(1.51*s(tt)+lt*.061*st,.58+3.1*st+.27*e(tt+1.23),1.51*e(tt)+ct*.086*st)}let u=new V.Vector3,q=new V.Vector3,C=new V.Color;k((st,N,lt)=>{for(let ct=0;ct<r;++ct){let ot=ct/r;v(ot,st,N,lt,o.position),v(ot+1/r,st,N,lt,u),q.copy(u).sub(o.position),o.lookAt(u),o.rotateY(x/2),ct%2&&o.rotateX(x/2),o.scale.set(q.length()*6.85,1.21,1.07),o.updateMatrix(),i.setMatrixAt(ct,o.matrix),i.setColorAt(ct,C.copy(f).lerp(h,W(.5+.5*e(ct*.64-st*3.1),4)))}i.instanceMatrix.needsUpdate=i.instanceColor.needsUpdate=!0}),P()}function qe(){let r=a==="vines",p=a==="wall",c=!!t.rootVines,i=!!t.blossomGrowth&&!n,o=!!t.prisonGrowth&&!n,h=!!t.spireGrowth&&!n,f=i?Math.max(14,Math.round(13+11*F)):Math.max(5,Math.round((r?7:p?17:14)*(.43+.61*F))),v=[],u=[],q=[],C=i?et?16:10:et?r?12:14:8,st=g&&p&&!!t.moltenWall,N=g&&p&&!!t.energyWall,lt=g&&!!t.hardenedGrowth;for(let tt=0;tt<f;tt++){let pt=tt*2.39996,gt=(p?.33:1.55)*y(tt/f),$t=tt===0&&!p?4.18:(p?2.45:.95)+$()*(p?.85:2.33),Ot=(r?.14:p?.36:tt?.43:.78)*(.76+.46*$())*(g?r?.76:p?1.18:.82:1),ee=g?l(tt*147+31)-.5:0,ie=p?4.2*(tt/(f-1)-.5):s(pt)*gt,oe=e(pt)*gt,Rt=(K,nt,Ft)=>{if(i){let Dt=tt/f,Kt=Dt**.75,It=W(_(1e-5,e(x*K)),.74),pe=(.43+.4*Kt)*It,fe=pt+.29*K,ge=pe*s(nt),Se=e(nt)*pe*.29+.19*It*D(s(nt)),He=(.12+2.63*Kt)*K**1.41+Se,so=.16+(4.5-2.67*Kt)*K+.61*e(x*K)*(1-1.8*Kt)+.17*Se;return[He*s(fe)-ge*e(fe),so,He*e(fe)+ge*s(fe)]}if(o){let Dt=1.89+.31*e(x*K)-.71*K*K*K,Kt=tt*I/f+.11*e(x*K);return[Dt*s(Kt)+Ft*s(nt),$t*K-.012,Dt*e(Kt)+Ft*e(nt)]}if(h){let Dt=tt===0,Kt=Dt?0:.88+K*.63,It=Ft*(Dt?1.27:.66);return[Kt*s(pt)+It*s(nt),K*$t*(Dt?1.1:.51)-.012,Kt*e(pt)+It*e(nt)]}let vt=c?2.4:5.86,wt=ie+(r?(.43+.14*tt/f)*(s(pt+K*vt)-s(pt)):ie*.41*K),Wt=oe+(r?.5*(e(pt+K*vt)-e(pt+1)):oe*.5*K),Yt=g?r?.15*e(K*10+pt)*e(2.95*K):ee*K*.71:0,Qt=g?1+.117*e(nt*2+pt):1;return[wt+Yt+s(nt)*Ft*Qt,$t*K-.012,Wt+e(nt)*Ft*Qt+Yt*.51]},he=i?et?31:16:st||N?24:r?g?39:24:8;for(let K=0;K<=he;++K){let nt=i||r||N||st?K/he:[0,.084,.162,.52,.694,.754,.802,.953,1][K],Ft=Ot*(st||N?1-.86*nt**2:r?1-nt*nt:[.82,.97,1,.952,.9,.855,.711,.207,.007][K]),vt=v.length/3;for(let wt=0;wt<C;wt++){let Wt=I*wt/C+pt,Yt=g&&!i&&!r&&!st&&!N&&K>0&&K<8?.031*(l(tt*235+K*21+wt*3)-.5):0;if(v.push(...Rt(nt+Yt,Wt,Ft)),u.push(tt/f,nt),!K)continue;let Qt=vt+wt,Dt=vt+(wt+1)%C;q.push(Qt-C,Qt,Dt,Dt,Dt-C,Qt-C)}}if(r&&g){let K=t.sparseLeaves?10:29;for(let nt=0;nt<K;nt++){let Ft=.1+.82*l(nt*7+tt*83),vt=pt+2.39996*nt,wt=Rt(Ft,vt,0),Wt=(.29+l(tt+nt*97)*.37)*(K===10?.72:1),Yt=l(tt+92*nt)*.68-.14;for(let Qt=0;Qt<=10;Qt++){let Dt=Qt/10,Kt=W(_(0,e(x*Dt)),.87)*(.27+.029*(Qt%2)),It=v.length/3;for(let pe=-1;pe<=1;++pe){let fe=pe*Kt,ge=Dt+.033*e(vt*3+Dt*6),Se=.44*e(Dt*2.7)+Dt*Yt-D(fe)*.39;v.push(wt[0]+Wt*(ge*s(vt)-fe*e(vt)),wt[1]+Wt*Se,wt[2]+Wt*(ge*e(vt)+fe*s(vt))),u.push(2+pe*.5,Dt)}Qt>0&&q.push(It-3,It,It-2,It-2,It,It+1,It-2,It+1,It-1,It-1,It+1,It+2)}}}else if(r)for(let K=0;K<12;K++){let nt=.19+.78*$(),Ft=pt+2.42*K,vt=.34+$()*.29,wt=v.length/3,Wt=Rt(nt,Ft,0);v.push(...Wt,...Rt(nt+.06,Ft-.58,vt*.57),...Rt(nt+.1,Ft,vt),...Rt(nt+.036,Ft+.66,vt*.55)),u.push(tt/f,.3,tt/f,.61,tt/f,.97,tt/f,.46),q.push(wt,wt+1,wt+3,wt+3,wt+1,wt+2)}}let ct=new V.BufferGeometry;ct.setIndex(q),ct.setAttribute("position",new V.Float32BufferAttribute(v,3)),ct.setAttribute("uv",new V.Float32BufferAttribute(u,2)),ct.computeVertexNormals();let ot=U(ct,`
      vec3 face=normalize(cross(dFdx(ve),dFdy(ve)));
      vec3 smoothN=normalize(vn);
      face=normalize(mix(face,sign(dot(face,smoothN))*smoothN,${i?".84":r?".56":".42"}));
      float facet=dot(face,normalize(vec3(-.44,.63,.61)));
      float ray=pow(max(0.,facet),12.);
      float stripe=sin(vp.y*4.-tm*2.6+uv0.x)*.5+.5;
      float seam=pow(stripe,11.)*.18;
      float luma=.13+uv0.y*.5+facet*.23+seam+.065*sin(uv0.x*27.);
      col=hue(luma)+c2*ray*.43;
      col+=c2*.17*pow(1.-abs(dot(face,normalize(ve))),6.);
${g?`
      vec2 stone=vec2(vp.x+.66*vp.z,vp.y-.34*vp.z);
      float noiseStone=vapor(stone*5.);
      float sediment=vapor(vec2(vp.x+vp.z*.64,vp.y*.19)*27.);
      float grain=noise2d(stone*159.);
      float edge=pow(1.-sat(abs(dot(face,normalize(ve)))),3.);
      if(vine>.5){
        float bark=vein(stone*vec2(19.,2.8)+noiseStone,15.);
        if(uv0.x>1.){
          vec2 uv=vec2((uv0.x-2.)*2.,uv0.y);
          float center=ink(uv.x,.044);
          float veinlets=ink(fract(uv.y*9.-abs(uv.x)*.62+noiseStone*.08)-.5,.041);
          float top=sat(.36*facet+.34*noiseStone+.41*uv.y);
          vec3 diffuse=mix(c0*.33,c1,top);
          col=diffuse*(.14+.62*sat(facet)+.14*grain);
          col+=c2*(.04*veinlets+.16*center+.15*edge)*top;
        }else{
          col=mix(vec3(.021,.013,.008),c0,.14+.43*sediment)*(.62+.37*facet);
          col+=plasma(.59)*bark*.28*seam;
        }
      }else if(molten>.5||energy>.5){
        float coil=vapor(stone*vec2(3.1,1.9)-vec2(.21,tm*2.4));
        float jets=vapor(stone*vec2(8.,3.2)+2.3*coil-vec2(.31,tm*4.6));
        float hot=sat(.74-uv0.y*.72+.29*coil+.71*(jets-.55));
        col=plasma(hot+.1*jets);
        a=smoothstep(.11,.68,hot)*(.57+.41*jets)*(1.-smoothstep(.72,1.,uv0.y));
      }else if(hardened>.5){
        float fissure=vein(stone*2.+.47*noiseStone,43.);
        vec3 base=mix(c0*.53,c1*.39,sediment);
        col=base*sat(.28+.4*facet+.36*noiseStone)*(.4+.56*grain);
        col+=plasma(.56)*fissure*.28*stripe+c2*pow(max(facet,0.),22.)*.28;
      }else{
        // Grazing light and internal faults use different normal frames.
        vec3 reflection=reflect(-normalize(ve),face);
        vec3 planeLight=normalize(vec3(-.2,.89,.26));
        float highlight=pow(sat(dot(normalize(planeLight+normalize(ve)),face)),42.);
        float caustic=vein(stone*2.58+.21*reflection.xy+.26*noiseStone,51.);
        float crack=vein((stone+.21*reflection.xy)*vec2(9.,6.)+.51*noiseStone,68.);
        float bubble=pow(grain,21.)*smoothstep(.45,.86,sediment);
        float sub=pow(sat(.12+.46*uv0.y+.4*sediment+.19*noiseStone),2.);
        vec3 refraction=mix(c0*.32,c1,sat(.16+.51*sub+.23*reflection.y));
        vec3 reflectance=mix(vec3(.027,.038,.045),c2,smoothstep(.0,.42,reflection.y));
        col=mix(refraction*(.39+sub),reflectance,.16+.49*edge);
        col+=c2*(bubble*.28+pow(edge,3.)*1.41+caustic*.44+crack*.27+highlight*1.43);
        col+=c1*seam*(sediment+noiseStone)*.61;
        // An internal layer behind the surface normal. View-dependent
        // parallax prevents the faults looking painted onto the facet.
        vec2 shift=reflection.xy*.32*(1.-edge);
        float strata=mist(stone*1.77+shift*2.7+.13*noiseStone);
        float sheet=exp(-abs(strata-.54)*38.);
        float layer=mist(stone*4.32-shift+vec2(.13*strata,tm*.067));
        float taper=smoothstep(.03,.61,uv0.y);
        float sparkle=smoothstep(.68,.91,layer);
        col*=.52+.42*strata+.23*taper;
        col+=c1*(.32*sheet+.67*sparkle+.16*seam)*taper;
        col+=c2*.43*pow(sat(uv0.y),6.);
        ${i?`
          float sheen=pow(.5+.5*cos(uv0.y*11.-tm*2.7+uv0.x*5.),7.);
          float basal=.54*(1.-smoothstep(.07,.53,uv0.y));
          vec3 gel=mix(c0*.33,c1,.21+.56*uv0.y);
          col=mix(col,gel*(.38+.63*layer),.39);
          col+=c2*(basal+.22*sheen*strata+.73*pow(edge,3.3));
        `:""}
      }
`:""}
    `,m,2,`
      float cycle=fract(tm*.18+.24);
      float open=smoothstep(.04,.31,cycle-uv.x*.102)*(1.-smoothstep(.76,1.,cycle));
      ${g?`
        open=smoothstep(.015,.23,cycle-min(1.,uv.x)*.061)*(1.-smoothstep(.84,1.,cycle));
        if(uv.x>1.)vp.xz+=.031*(uv.y*uv.y)*sin(uv.y*4.+tm*4.+position.yx);
      `:""}
      ${g?`
        if(molten>.5||energy>.5){
          float amp=position.y*.29;
          float lift=sin(uv.x*73.9-tm*2.7);
          vp.y*=.87+.22*lift;
          vp.x+=.12*amp*sin(uv.y*8.+uv.x*84.-tm*6.)+.18*amp*sin(uv.y*5.-tm*3.);
          vp.z+=.13*amp*cos(uv.y*12.+uv.x*21.-tm*5.);
          vp.xz+=wind*amp*amp*.18;
          open=.91+.19*sin(tm*3.1+uv.x*14.);
        }
      `:""}
      ${i?`
        float unfurl=smoothstep(.03,.47,tm/${(t.duration||5).toFixed(5)}+.15*uv.x);
        vp.xz*=.23+.77*unfurl;
        vp.y+=.49*(1.-unfurl)*uv.y;
        open=smoothstep(-.02,.16,tm/${(t.duration||5).toFixed(5)}-.09*uv.x);
        open*=1.-smoothstep(.75,1.,tm/${(t.duration||5).toFixed(5)});
      `:""}
      vp.y*=open;
      vp.xz+=wind*vp.y*vp.y*(.0017+vine*.006);
      vp.xz+=turb*vine*.17*sin(vp.y*1.41+position.xz+tm)*vp.y;
      vis=smoothstep(.02,.19,open);
      mv=modelViewMatrix*vec4(vp,1.);
    `,"uniform float vine,molten,energy;",{vine:L(r?1:0),molten:L(st?1:0),energy:L(N?1:0),hardened:L(lt?1:0)});if(ot.material.depthWrite=!(N||st),i||o||h){let pt=zt(i?5.9:o?6.1:4.7,`
        float phi=atan(p.y,p.x+.0001);
        float radial=pow(abs(cos(phi*8.+r*.59)),24.);
        float veins=mist(p*6.+variation+tm*.13);
        float tendril=exp(-abs(r-.67-.12*veins)*29.)*veins;
        float light=(.5*radial+.76*tendril)*smoothstep(.24,.53,r);
        col=mix(c1,c2,sat(.16+.51*veins+.42*light));
        a=(.51*light+.18*veins)*(1.-smoothstep(.67,.97,r));
      `,m,1);if(pt.rotation.x=-x*.5,pt.position.y=.054,pt.material.blending=V.AdditiveBlending,i){let yt=kt(m,0,2.88,.18,3.35,.53);k(gt=>mt(yt,.48*A(gt*.93)*(.54+.46*e(gt*3.21))))}}if(g){at(m,0,r?195:325);let tt=kt(m,0,.49,0,4.2,.34);k(pt=>mt(tt,.32+.15*e(pt*4.6)))}P(4.47)}function _e(){let r=a==="flag",p=a==="rainbow",c=p&&t.doubleRainbow?2:a==="aurora"?3:1;if(r){let i=new V.Mesh(new V.CylinderGeometry(.051,.086,4.76,9),new V.MeshStandardMaterial({color:6832158}));i.position.set(-1.59,2.38,0),m.add(i);let o=new V.Mesh(new V.OctahedronGeometry(.15),new V.MeshStandardMaterial({color:16767352}));o.position.set(-1.59,4.77,0),m.add(o)}for(let i=0;i<c;i++){let o=U(new V.PlaneGeometry(1,1,86,18),`
        float x=uv0.x, y=uv0.y;
        if(fabricMode<.5){
          float v=.21+.13*cos(p.x*11.+tm*4.)+.24*y;
          float edge=step(.94,abs(p.y))+step(.964,abs(p.x));
          vec2 b=p*vec2(1.33,1.);
          float emblem=ink(abs(b.x)+abs(b.y)-.54,.034)+ink(length(b)-.29,.025);
          col=hue(v+.62*sat(edge+emblem));
          a=1.;
          if(torn>.1) a*=step(x,.94+.15*noise2d(vec2(y*31.,variation)));
${g?`
          float grime=vapor(p*4.+variation);
          float grain=noise2d(uv0*187.);
          float warp=vapor(vec2(x*19.,y*3.1)+variation);
          float relief=.61+.34*sin(p.x*11.+tm*4.+warp);
          float braid=ink(abs(p.y)-.876,.009)*step(.46,fract(x*120.));
          float edgeFade=1.-smoothstep(.74,.97,x);
          col=mix(c0*.17,c1*.77,sat(.3+grime-.41*warp))*relief*(.56+.38*grain);
          col+=c2*(.57*emblem+.13*sat(edge)+.49*braid)*(.32+.68*warp);
          a*=step(.28,warp+edgeFade);
`:""}
        }else if(fabricMode<1.5){
          vec3 rainbow=.5+.5*cos((y*.81+vec3(.21,-.12,-.45))*tau);
          col=mix(pow(rainbow,vec3(2.2)),c1,.19)+.05;
          a=(1.-pow(abs(p.y),7.))*.81*smoothstep(.0,.13,x)*smoothstep(.0,.13,1.-x);
${g?`
          float grain=vapor(vec2(x*15.,y*3.)+vec2(tm*.15,0.));
          a*=pow(1.-abs(p.y),1.23)*(.22+.53*grain);
          col=mix(col,vec3(.78),.18);
`:""}
        }else{
          float wave=mist(vec2(x*17.+tm,y*1.3));
          float veil=pow(1.-y,1.8);
          float lines=pow(noise2d(vec2(x*155.,tm*1.6)),4.);
          col=hue(.12+.37*veil+.6*wave+.15*cos(x*8.));
          a=(.58+.29*wave+.52*lines)*veil*smoothstep(.0,.05,y)*(1.-pow(abs(p.x),5.));
${g?`
          float glow=vapor(vec2(x*48.+.48*y+tm*.085,y*2.1+tm*.21));
          float particle=noise2d(vec2(x*244.+wave,tm*.37));
          float curtain=pow(glow*particle,1.61);
          float body=exp(-abs(y-.16+.18*glow)*7.);
          col=plasma(.21+.31*wave+.36*curtain+.15*veil+.22*body);
          a*=(.15+.81*curtain+.53*body);
`:""}
        }
      `,m,2+i,`
        float f=uv.x;
        if(fabricMode<.5){
          float s=sin(11.*f-tm*(2.+.55*length(wind))+uv.y*.7);
          vp.x=-1.59+f*3.47;
          vp.y=2.53+2.01*uv.y+(.16*s-.08)*f;
          vp.z=(wind.y*.09+.39*s)*f;
${g?`
          vp.y+=.087*sin(uv.y*9.+f*4.-tm*5.)*f-.37*f*f/(1.+.43*length(wind));
          vp.z+=.076*cos(uv.y*6.+f*24.-tm*6.)*f+.131*sin(uv.y*7.+f*16.-tm*3.1)*f;
`:""}
        }else if(fabricMode<1.5){
          float theta=(1.-f)*3.14159265;
          float rad=2.35+uv.y*.91+offset*.98;
          vp=vec3(rad*cos(theta),rad*sin(theta)+.16,.22*offset+.11*cos(tm*.7+f*5.));
        }else{
          float theta=f*8.+offset*1.31+tm*.52;
          vp.x=position.x*7.15+wind.x*.16*uv.y;
          vp.y=.53+offset*.51+.58*sin(theta)+3.6*uv.y;
          vp.z=1.28*cos(theta)+.35*sin(2.4*theta)-offset*.48+wind.y*.14*uv.y;
        }
        mv=modelViewMatrix*vec4(vp,1.);
      `,"uniform float fabricMode,offset,torn;",{fabricMode:L(r?0:p?1:2),offset:L(i),torn:L(t.tornFlag?1:0)});o.frustumCulled=!1}n||at(m,0,r?70:110)}function Et(){if(t.chainLinks){ke();return}if(t.causticWeb){let c=zt(7.86,`
        vec2 st=p*5.31+wind*.017;
        float z=mist(st*.71+tm*.24);
        st+=.21*turb*vec2(sin(st.y*2.7+tm*1.1),cos(st.x*1.8-tm*.87));
        st+=.23*vec2(z,mist(st.yx*.97+tm*.16));
        vec2 lattice=floor(st),cell=fract(st);
        float nearCell=8.,nextCell=8.;
        for(int x=-1;x<=1;x++){
          for(int y=-1;y<=1;y++){
            vec2 k=vec2(float(x),float(y));
            float a0=hsh(k+lattice);
            float a1=hsh(k+lattice+vec2(27.5,2.7));
            vec2 warp=.5+.38*sin(tau*vec2(a0,a1)+vec2(.71,-.58)*tm);
            float d=length(k-cell+warp);
            nextCell=min(nextCell,max(nearCell,d));
            nearCell=min(nearCell,d);
          }
        }
        float d=nextCell-nearCell;
        float soft=clamp(.42*fwidth(d),.017,.19);
        float caustic=1.-smoothstep(.0,.058+soft,d);
        vec2 axis=rot(tm*.046)*st;
        float secondary=mist(axis*1.46+tm*.13);
        float light=exp(-d*7.)*(.44+.63*secondary)+.56*caustic;
        float ripple=ink(secondary-.49,.017);
        float shine=light*(.67+.12*z+.43*ripple)+.29*ripple;
        a=(.14+.26*z+.61*shine)*(1.-smoothstep(.51,1.,r));
        col=mix(c0*.26,c1,sat(.27+.77*shine));
        col=mix(col,c2,sat(.69*shine))* (.41+1.23*shine);
      `,m,2);c.rotation.x=-x/2,c.position.y=.059;let i=St(m,2.46,4.14,.11);i.material.blending=V.AdditiveBlending;return}if(t.starMapWeb){let c=it(),i=[[-2.63,1.27,.1],[-1.88,.18,.61],[-1.22,.58,.97],[-.51,.13,.69],[.26,.72,.23],[1.14,1.71,-.37],[1.72,.89,-.62],[2.65,.43,-.29],[.94,-.44,-.16],[1.59,-1.47,.36],[.21,-.93,.36],[-1.01,-1.68,.67],[-1.48,-.64,.18]],o=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[4,6],[6,7],[6,8],[8,9],[8,10],[3,10],[10,11],[11,12],[12,1]];ft({parent:c,count:o.length,path:`
          vec4 evaluatePath(float t,float v,out float light){
            vec3 loc=mix(strand.xyz,loomId.xyz,v);
            float hot=exp(-abs(fract(t*.27+strand.w)-v)*14.);
            light=.31+.64*hot;
            return vec4(loc,.024+.021*hot);
          }`,data:u=>[...i[o[u][0]],l(u),...i[o[u][1]],0],knots:11,spray:et?177:0,speed:.47,age:1.13});let h=zt(7.72,`
        float az=atan(p.y,p.x+.0001);
        float arms=sin(az*3.+r*13.-tm*.39);
        vec2 q=rot(r*1.41-.19*tm)*p;
        float s=mist(q*4.86+variation+.12*tm);
        float grain=mist(q*18.6+s*2.1);
        float veil=pow(sat(.47*s+.41*grain+.31*arms),3.);
        float arc=ink(r-.713,.0021)+ink(r-.749,.0017);
        float gauge=ink(fract(az*21.)-.5,.067)*smoothstep(.69,.71,r)*(1.-smoothstep(.73,.74,r));
        float radial=pow(sat(.5+.5*arms),2.);
        float ring=arc*radial+.46*gauge;
        col=mix(c0*.34,c1,.21+.68*grain)+c2*ring*.36;
        a=(.72*veil+.74*ring+.13*grain)*(1.-smoothstep(.54,.91,r));
      `,c,2);h.position.z=-1.38,h.material.blending=V.AdditiveBlending;let f=new V.InstancedBufferGeometry().copy(new V.PlaneGeometry(1,1));f.instanceCount=i.length,f.setAttribute("starLocation",new V.InstancedBufferAttribute(new Float32Array(i.flat()),3));let v=U(f,`
        float hot=exp(-156.*r*r);
        float halo=exp(-8.*r);
        float u=exp(-84.*abs(p.x)-4.5*abs(p.y));
        float v=exp(-116.*abs(p.y)-3.6*abs(p.x));
        float light=hot+halo+.57*u+.74*v;
        col=mix(c1,c2,sat(.13+1.21*light))*(.62+1.83*light);
        a=light*(1.-smoothstep(.66,.93,r));
      `,c,5,`
        float pulse=.5+.5*sin(tm*2.3+starLocation.x*3.93);
        mv=modelViewMatrix*vec4(starLocation,1.);
        mv.xy+=position.xy*(.91+.91*pulse)*length(modelViewMatrix[0].xyz);
      `,"attribute vec3 starLocation;");v.material.blending=V.AdditiveBlending,v.frustumCulled=!1,c.position.y=2.48,k(u=>{c.rotation.y=.35*e(.54*u)});return}let r=!!t.netTrap,p=U(new V.PlaneGeometry(4.6,4.6,45,45),`
      float phi=atan(p.y,p.x+.00001)*1.909859;
      float d=(fract(phi+.5)-.5);
      float lines=ink(d*max(.1,r),.008);
      float silk=ink(fract(r*9.-d*d+.5)-.5,.037);
      if(net>.1){
        vec2 mesh=fract(p*5.)-.5;
        silk=ink(mesh.x,.04);
        lines=ink(mesh.y,.04);
      }
      float glitter=pow(.5+.5*sin(p.x*4.+p.y*6.-tm*2.),9.);
      a=sat(lines+silk)*(.62+.37*glitter)*(1.-smoothstep(.93,1.,r));
      col=hue(.65+.35*glitter);
${g?`
      float highlights=pow(vapor(p*11.-tm*.09),9.);
      float beads=length(vec2(d*.35,fract(r*9.+.5)-.5));
      float pearl=exp(-beads*26.)*smoothstep(.24,.74,glitter);
      float dew=exp(-beads*72.)*smoothstep(.52,.89,glitter);
      float cut=smoothstep(.03,.13,r)*(1.-smoothstep(.83,.97,r));
      a*=.47+.41*mist(p*3.4+.12*tm)+.56*highlights;
      a+=cut*(.72*pearl+.51*dew);
      col=plasma(.32+.41*glitter+highlights+.43*pearl+dew);
`:""}
    `,m,2,`
      vp.z+=.24*sin(tm*2.+position.x*2.)*cos(position.y*2.+tm)+.021*wind.y;
      vp.x+=.056*wind.x*uv.y;
      mv=modelViewMatrix*vec4(vp,1.);
    `,"",{net:L(r?1:0)});p.position.y=2.34,p.rotation.x=-.19,p.rotation.z=r?.72:.09,n||at(m,0,85)}switch(a){case"orb":case"eclipse":t.heartOrb?At("heart"):Ct();break;case"shield":Mt();break;case"portal":Lt();break;case"runes":case"aura":case"heal":!n&&t.wingStyle?Jt():qt();break;case"beam":case"laser":Bt();break;case"nova":case"implosion":Le();break;case"bolt":ne();break;case"slash":ve();break;case"projectile":case"meteor":we();break;case"trail":t.wingStyle==="boots"?Jt():ce();break;case"vines":case"crystals":case"wall":qe();break;case"quake":case"crack":Me();break;case"rainbow":case"aurora":case"flag":_e();break;case"web":Et();break}if(!n&&!t.loop&&t.shieldMode!=="still"){if(a==="laser"&&t.strikeAt!=null&&Gt(t.strikeAt,2.8,2.5,0,3.39),a==="orb"&&t.strikeAt!=null&&Gt(t.strikeAt,0,2.35,.31,4.76),a==="portal"&&t.strikeAt!=null&&Gt(t.strikeAt,0,2.26,0,4.21),a==="beam"&&t.strikeAt!=null&&Gt(t.strikeAt,0,.25,0,4.53),a==="slash"&&!t.noSlashPressure&&(Gt(.096,.05,2.21,2.11,2.78,.26),t.crossSlash&&Gt(.26,0,2.17,2.11,2.5,.24),t.flurrySlash&&(Gt(.424,0,2.45,2.11,3.17,.23),Gt(.752,0,2.24,2.11,3.81,.26))),a==="projectile"&&(t.earlyContact&&Gt(.42,2.7,1.31+e(x*.89)*(1.12+.55*l(7)),-.26,3.43),t.reboundPath&&(Gt(2/3-.47,1.15,.41,-.35,2.54,.29),Gt(1+1/3-.47,-1.15,.41,.35,2.18,.24))),a==="meteor")if(t.ringMeteor)Gt(.326,0,.37,0,5.72,.49);else if(t.tripleMeteor)for(let r=0;r<3;r++)Gt(b(.41-r*.61803),t.heavyTripleMeteor?l(r)*3.9-1.95:0,.51,0,2.85,.29);else g||Gt(.41,0,.42,0,4.51);(a==="quake"||a==="crack"&&!t.quietCrack)&&Gt(.803,0,t.verticalCrack?2.36:.16,0,a==="quake"?4.35:2.86)}let Ut=(r,p=0,c=0)=>{G.tm.value=r,G.wind.value.set(p,c);for(let i=0;i<E.length;i++)E[i](r,p,c)};return j&&(Ut.bindLayer=(r,p)=>{let c={flame:.57,smoke:.56,sparks:.61,motes:.64,stars:.57,bolt:.41}[r];if(!c)return;let i=new V.Vector3(0,1,0);k(()=>{p.position.copy(j.point),p.quaternion.setFromUnitVectors(i,j.back),p.scale.setScalar(Math.max(.001,c*j.strength))})}),Ut}import*as bt from"three";var vo=`
uniform float clock, chaos;
uniform vec2 drift;
const float TAU=6.28318530718;
vec2 axis(float h) {
  return drift*h*h*.11 + (vec2(sin(h*6.-clock*1.65),cos(h*7.-clock*1.45))*h*.32
            +vec2(sin(h*12.+clock),cos(h*10.+clock))*.093)*chaos;
}
float widthAt(float h) {
  #ifdef WHIRLPOOL
  return .24+2.2*h+.51*h*h+.058*chaos*sin(19.*h+clock*2.7);
  #endif
  return .295+.82*h+.51*h*h+.69*exp(-h*17.)+chaos*(.075*sin(h*16.-clock*3.)+.036*cos(h*21.+clock*2.7));
}
vec3 xyz(float a,float h,float r) {
  vec2 p=axis(h)+vec2(cos(a),sin(a))*r;
  #ifdef WHIRLPOOL
  float lip=smoothstep(.72,1.1,h);
  float y=2.28*(1.-exp(-3.3*h))-.62*lip;
  y+=chaos*h*(.18*sin(4.*a+clock*3.-8.*h)+.059*cos(11.*a+2.*clock));
  return vec3(p.x,max(.03,y),p.y);
  #else
  return vec3(p.x,h*5.18,p.y);
  #endif
}
`,uo=`${Xe}
${Ke}
${Ze}
`,go=`
uniform vec3 deep,mid,hot;
uniform float style;
vec3 ramp(float x){
 x=clamp(x,0.,1.);
 if(style>1.5) x=floor(x*4.99)*.25;
 else if(style>.5) x=mix(x,floor(x*7.99)/7.,.45);
 vec3 c=mix(deep*.73,mid,smoothstep(.15,.55,x));
 return mix(c,hot*1.2,smoothstep(.49,1.,x));
}`;function Ia(d,t){let a=ae(t.seed),z=!!t.basinVortex,S=!!t.waterVortex,Z=[1,.82,.59,.39][t.lod]??1,F={};z&&(F.WHIRLPOOL=1),S&&(F.SEA_SPRAY=1),Z<.6&&(F.LOW_DETAIL=1);let T=t.style==="natural"?0:t.style==="toon"?2:1,n={clock:{value:0},chaos:{value:t.turbulence},drift:{value:new bt.Vector2},style:{value:T},deep:{value:new bt.Color(t.colors[0])},mid:{value:new bt.Color(t.colors[1])},hot:{value:new bt.Color(t.colors[2])},level:{value:t.density}};function e(w,A,B,m,j={}){let J=Xt({uniforms:n,defines:F,transparent:!0,side:bt.DoubleSide,depthWrite:!1,forceSinglePass:!0,vertex:vo+A,fragment:go+B.replace(/END/g,""),...j}),g=new bt.Mesh(w,J);return g.frustumCulled=!1,g.renderOrder=m,d.add(g),g}for(let w=0;w<2;w++){let A=z?7.22:5.15,B=e(new bt.PlaneGeometry(A,A),`
      varying vec2 coord;
      void main(){coord=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,`varying vec2 coord;uniform float clock;
      void main(){float d=length(coord);
        float light=1.-smoothstep(.15,.96,d);
        vec3 col=mix(deep,mid,light);
        float a=light*(.67+.12*sin(clock*4.-d*11.))+.18*(1.-smoothstep(.0,.06,abs(d-.74)));
        float angle=atan(coord.y,coord.x);
        float lane=angle*5.+clock*3.1-d*18.+.37*sin(7.*angle-clock*2.);
        float arc=abs(sin(lane*.5));
        float strands=(1.-smoothstep(.0,.11+fwidth(arc),arc))*smoothstep(.1,.52,d)*(1.-smoothstep(.74,.97,d));
        col=mix(col,hot,strands*.76);
        a+=strands*.78;
        gl_FragColor=vec4(col,a*${w?"1.":"0.68"});END}`,1+w,{blending:w?bt.AdditiveBlending:bt.NormalBlending});B.rotation.x=-Math.PI*.5,B.position.y=.019}for(let w=0;w<2;w++){let A=w===0;e(new bt.PlaneGeometry(1,1,Math.ceil(Z*88),Math.ceil(Z*69)),`
    varying vec3 v;
    void main(){
      float a=uv.x*TAU;
      float h=uv.y;
      float w=a+clock*2.3-h*9.;
      float rip=(.095*sin(3.*w+h*4.)+.053*sin(5.*w+clock)+.045*sin(a*7.+clock*4.-h*15.))*chaos;
      float radius=widthAt(h)*(${A?".79":"1.0"}+rip);
      h+=sin(2.*a-clock*3.-13.*h)*.019*h*chaos;
      v=vec3(cos(a),sin(a),h);
      vec3 pos=xyz(a,h,radius);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
    }`,uo+`
    varying vec3 v; uniform float clock,chaos,level;
    void main(){
      float h=max(.0,v.z);
      float a=atan(v.y,v.x);
      float phase=a+clock*2.12-h*8.15+${A?"2.1":"0."};
      vec2 uv=vec2(phase*1.4323945,h*6.-clock*1.22);
      float noise=fbm(vec2(cos(phase)*2.6+h*4.1,sin(phase)*2.6-h*7.+clock*1.65));
      #ifdef LOW_DETAIL
      float eddy=noise;
      #else
      float eddy=fbm(vec2(cos(phase*2.)*4.-h*8.,sin(phase*2.)*3.+clock*2.1));
      #endif
      float distort=(noise-.5)*chaos;
      float turn=phase*3.+distort*4.4+.68*sin(h*15.-clock*1.9);
      float twist=.5+.5*cos(turn);
      float wave=sin(turn*2.+eddy*4.);
      float trail=.63*twist+.27*noise+.15*eddy+.10*wave;
      float density=${A?"0.83":"0.29"}+.19*level+trail*.62-h*.34;
      float edge=.65+noise*.44+.105*sin(a*5.+clock*3.-h*11.)+.056*wave-${A?".037":".0"};
      float top=edge-h;
      #ifdef WHIRLPOOL
      density+=.42;
      top+=.07;
      #endif
      float opacity=min(top*3.4,density-.55);
      float blur=style<.5?.24:(style>1.5?.006:.041);
      float alpha=smoothstep(-blur,blur,opacity);
      if(alpha<.006) discard;
      float value=${A?".29":"-.14"}+trail*.84+distort*.31+.17*(1.-h)-.36*h;
      value+=.26*exp(-h*13.)+.24*(1.-smoothstep(.0,.096,opacity));
      if(style<.5) value+=.33*(eddy-.5);
      float ridges=abs(sin(turn+eddy*2.));
      float sheen=1.-smoothstep(.0,.074+fwidth(ridges),ridges);
      vec3 color=ramp(value+sheen*.11);
      #ifdef SEA_SPRAY
      float bubbles=length(fract(vec2(phase*6.3661977+h*4.,h*13.-clock*1.7)+noise*.38)-.5);
      float froth=1.-smoothstep(.014,.104+fwidth(bubbles),abs(bubbles-.31));
      float lip=1.-smoothstep(.0,.136,top);
      color=mix(color,hot,clamp(froth*(.11+.78*lip)+.24*sheen+.58*lip,0.,1.));
      #endif
      gl_FragColor=vec4(color,alpha*${A?".995":".95"}); END
    }`,A?4:5,{side:z?bt.DoubleSide:bt.BackSide})}let s=[],D=[],X=[],_=[],W=Math.floor(10+27*t.density),y=Math.max(16,Math.ceil(48*Z));for(let w=0;w<W;w++){let A=s.length/3,B=w<6,m=w%4===0,j=a()*Math.PI*2,J=B?.012+a()*.082:a(),g=(.025+a()**2*.24)*(m?.56:1),ht=a(),et=1.3+a()*3.2,E=B?.1:.095+a()*.18,O=1.7+a()*1.7,k=a();for(let it=0;it<=y;it++){for(let G=-1;G<=1;G+=2)s.push(it/y,G,B?2:m?1:0),D.push(j,J,g,ht),X.push(et,E,O,k);let L=A+it*2;it<y&&_.push(L,L+1,L+2,L+2,L+1,L+3)}}let x=new bt.BufferGeometry;x.setAttribute("position",new bt.Float32BufferAttribute(s,3)),x.setAttribute("a1",new bt.Float32BufferAttribute(D,4)),x.setAttribute("a2",new bt.Float32BufferAttribute(X,4)),x.setIndex(_),e(x,`
    attribute vec4 a1,a2;
    varying vec4 v;
    void main(){
      float s=position.x;
      bool ring=position.z>1.5;
      float age=ring?a1.y:fract(a1.y+clock*(.205+a1.w*.1));
      float fade=ring?1.:smoothstep(0.,.1,age)*(1.-smoothstep(.82,1.,age));
      float h=ring?age+.027*s:age*.80+s*a2.y;
      float a=a1.x-clock*a2.z+s*a2.x;
      float wide=a1.z*pow(max(0.,sin(3.141593*s)),.82)*fade;
      h+=.016*sin(a*3.+clock*4.)*chaos+(ring?.025:.16)*wide*position.y;
      float radius=ring?(.55+a1.w*1.48-.3*s):(widthAt(h)+.07+a1.w*a1.w*.43);
      #ifdef WHIRLPOOL
      if(position.z==1.) radius+=.17+.12*sin(a+clock*4.);
      #else
      if(position.z==1.) radius+=.57+.27*sin(a+clock*4.);
      #endif
      radius+=position.y*wide*(ring?.9:.47);
      vec3 p=xyz(a,h,radius);
      v=vec4(s,position.y,fade,a2.w);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,`
    varying vec4 v;
    void main(){
      float x=-.15+.91*v.w+.22*v.y+.26*v.x;
      float f=v.x, y=v.y+.15*sin(f*15.+v.w*37.)+.047*cos(f*29.);
      float ribbon=abs(y)-.71;
      float lace=abs(y-.78+.12*sin(11.*f))-.042;
      float stroke=min(ribbon,lace);
      float aa=max(.041,.61*fwidth(stroke));
      float alpha=smoothstep(.0,.56,v.z)*(1.-smoothstep(-aa,aa,stroke));
      float rim=1.-smoothstep(.01,.092+aa,abs(ribbon+.152));
      float cut=1.-smoothstep(.01,.109+aa,abs(y+.33));
      vec3 color=mix(ramp(x-.18*cut),hot,rim*.68);
      gl_FragColor=vec4(color,alpha); END
    }`,7);let I=Math.max(40,Math.floor(230*t.density)),b=new bt.InstancedBufferGeometry().copy(new bt.OctahedronGeometry(1,0)),l=new Float32Array(I*4);for(let w=0;w<l.length;w++)l[w]=a();if(b.setAttribute("props",new bt.InstancedBufferAttribute(l,4)),b.instanceCount=I,e(b,`
    attribute vec4 props;
    varying float shade;
    void main(){
      float h=fract(props.x+clock*(.13+.28*props.y));
      float a=TAU*props.z-clock*(1.9+2.6*props.x)+6.*h;
      float rr=widthAt(h)+props.w*1.42+.04;
      float k=.015+.046*pow(props.y,3.);
      bool dark=props.z<.18;
      if(dark) k*=1.6;
      k*=smoothstep(.0,.09,h)*(1.-smoothstep(.83,1.,h));
      vec3 p=xyz(a,h,rr);
      vec3 vert=position*k;
      p+=vec3(cos(a)*vert.x+sin(a)*vert.z*1.6,vert.y+vert.z*.42,sin(a)*vert.x-cos(a)*vert.z*1.6);
      shade=dark?(-.1-.2*normal.y):(.32+.68*props.y+.2*sin(clock*4.+a));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,`varying float shade;
      void main(){gl_FragColor=vec4(shade<0.?deep*.1+vec3(-shade*.13):ramp(shade),1.);END}`,9),S||Z>.58){let w=Math.max(24,Math.round((S?318:146)*t.density)),A=new bt.InstancedBufferGeometry().copy(new bt.PlaneGeometry(2,2));A.setAttribute("jet",new bt.InstancedBufferAttribute(Float32Array.from({length:w*4},a),4)),A.instanceCount=w,e(A,`
      attribute vec4 jet;
      varying vec2 q;
      varying float opacity;
      void main(){
        float t=fract(jet.x+clock*(.45+.37*jet.y));
        float a=jet.z*TAU-clock*1.91+t*2.51;
        float h=jet.w*.82+.07;
        #ifdef WHIRLPOOL
        h=.44+jet.w*.46;
        #endif
        float span=widthAt(h)+.46*t;
        vec3 p=xyz(a,h,span);
        vec3 origin=p;
        vec3 next=xyz(a+.025,h,span+.0046);
        float launch=.45+1.23*jet.y;
        p.y+=launch*(4.*t*(1.-t)-.43*t);
        vec3 tangent=next-origin;
        tangent.y+=launch*(3.57-8.*t)*.01;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec2 dir=normalize((modelViewMatrix*vec4(tangent,0.)).xy+vec2(.0001));
        float radius=(.012+.041*jet.x*jet.x)*length(modelViewMatrix[0].xyz);
        vec2 side=vec2(-dir.y,dir.x);
        mv.xy+=radius*(position.x*side+position.y*dir*(1.12+2.2*abs(.5-t)));
        q=position.xy;
        opacity=smoothstep(.0,.16,t)*(1.-smoothstep(.58,1.,t));
        gl_Position=projectionMatrix*mv;
      }`,`
      varying vec2 q;
      varying float opacity;
      void main(){
      #ifdef SEA_SPRAY
        float d=length(q-vec2(0.,clamp(q.y,-.32,.19)))-.54-.21*q.y;
        float light=1.-smoothstep(.03,.24,length(q-vec2(-.21,.38)));
        vec3 color=mix(mid,hot,.54+.39*q.y)+hot*light*1.74;
      #else
        float d=abs(q.x)+.31*abs(q.y)-.28;
        vec3 color=mix(mid,hot,.71)*1.44;
      #endif
        float gg=max(.02,.53*fwidth(d));
        gl_FragColor=vec4(color,opacity*(1.-smoothstep(-gg,gg,d)));END
      }`,10)}let M=new bt.InstancedBufferGeometry().copy(new bt.PlaneGeometry(1,1));M.setAttribute("rank",new bt.InstancedBufferAttribute(new Float32Array([0,.14,.29,.45,.6,.77,.88]),1)),M.instanceCount=7,e(M,`
    attribute float rank; varying vec2 coord; varying float h;
    void main(){
      h=rank;
      vec4 mv=modelViewMatrix*vec4(xyz(.0,h,.0),1.);
      mv.xy+=vec2(position.x*1.35,position.y)*(.9+min(1.63,widthAt(h))*3.35)*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*mv;
      coord=uv-.5;
    }`,`
    varying vec2 coord; varying float h;
    void main(){float f=max(0.,1.-length(coord)*2.);gl_FragColor=vec4(mix(mid,deep,.39),(.26-.14*h)*f*f);END}
    `,8,{blending:bt.AdditiveBlending});let $=a()*19;return(w,A,B)=>{n.clock.value=w+$,n.drift.value.set(A,B)}}import*as $e from"three";var{sin:te,cos:ze,PI:We,max:ja,min:Ga}=Math,Be=$e.MathUtils.smoothstep,Te=d=>d-Math.floor(d);function Oa(d,t){let{start:a,batch:z,fine:S,glow:Z,shade:F}=ra(d,t),T=t.skyfallStyle==="ice",n=t.skyfallStyle==="star",e=t.skyfallStyle==="rock",s=!!t.meteorSpread,D=s?ja(4,Math.round((n?17:11)*Ga(1,t.density))):1,X=na(d,t),_=z(Ce(T?1:S?6:2,t.seed,e?.26:.18),T?"jewel":n?"plasma":"basalt",D),W=z(Ce(0,t.seed,.28),T?"jewel":e?"dark":"basalt",D*28),y=z(new $e.OctahedronGeometry(1),"light",S?920:290),x=z(Ce(0,t.seed,.21),"plasma",S?390:142),I=Math.floor(S?765/D:260/D),b=$=>Te(te($*12.33+t.seed*37.711)*6712.815),l=t.reverseSlant?-4.21:t.siegeArc?3.7:n?4.7:T?-1.35:e?.62:2.4,M=Array.from({length:D},($,w)=>{let A=b(w)*2*We,B=b(w+41),m=w===0?0:n?(B-.5)*8:ze(A)*(1+2.6*B),j=w===0?0:te(A)*2.1,J=s?(n?.067:.143)+b(w+14)*.23:t.giantMeteor?.96:T?.71:.8;return{x:m,z:j,radius:J,slant:l+(s?(b(w+25)-.5)*(t.wideSlant?5.7:1.6):0),a:A,hit:w===0?.41:t.tripleMeteor&&w<3?[.41,.174,.792][w]:.18+.63*b(w*3+17)}});return($,w,A)=>{let B=Te($/t.duration);a($,B),_.begin(),W.begin(),y.begin(),x.begin(),X((B-.41)*t.duration,B,0,0,s?.53:1.22);for(let m=0;m<D;m++){let j=M[m],{x:J,z:g,a:ht,radius:et,hit:E,slant:O}=j,k=B-E,it=1+k/(s?.36:.41);if(it<=0||k>.35)continue;let L=Ga(1,it),G=1-L**(n?1.1:1.73),rt=te(L*We),Q=5.81+.62*te(ht),U=t.wavyFall?te(L*6+ht)*2:e?-.4:T?.26:1.05,ft=et*Be(it,0,.136)*(1-Be(k,0,.072)),mt=J-G*O+U*rt+.025*w*rt,zt=ft*.77+Q*G+(t.siegeArc?1.24*rt:0),kt=g+G*(1+te(ht)*2)+.32*rt*ze(ht)+A*.05*rt,P=Math.atan2(O,Q);if(_.add(mt,zt,kt,ft,ft*(t.glacialSpike?2.45:T?1.38:1),ft,T?.22:$*2.7,ht+$,T?P:$),F.add(J,.055,g,et*6*Be(L,.39,1),et*4,1,-We/2),Z.add(mt,zt,kt-.27,ft*(e?1.6:4.7)),k>=0){let R=1-Be(k,0,.27);Z.add(J,.21,g,et*8*R,2.1*et*R,1)}for(let R=0;R<I;R++){let Y=R*2.39996+ht,H=Te(73.117*te(R*36.743+ht)),at=Te($*(e?1.24:2.3)+H*17);if(k>0){let qt=k/.35,At=et*(.37+(3.3+2.7*H)*qt),Jt=et*ja(.01,qt*(4+9*Te(Y)-12*qt)),Gt=.027*(1-qt)*(.57+H);y.add(J+At*ze(Y),Jt,g+At*te(Y),Gt,Gt*(1+3*H),Gt,R,Y,Y);continue}let Tt=ft*(.68+.37*te(Y*11)+.54*at),dt=Y+$*2.1+te(11*at+3*Y)*.39*t.turbulence,St=at*(n?3.4:e?1.34:T?2.82:4.32),Lt=mt-St*O/Q+ze(dt)*Tt+at*.06*w,Ct=zt+St+ft*.43*te(dt*4),Mt=kt+te(dt)*Tt+at*.06*A,Bt=(1-at)*(.013+.022*H)*(s?.65:1);if(y.add(Lt,Ct,Mt,Bt,Bt*(2+8*H),Bt,.12*te(Y),0,P+.098*te(dt)),R%3===0&&!e){let qt=(.083+.132*H)*(1-at)*ft;x.add(Lt,Ct,Mt,qt,qt*(T?5.16:3.17),qt,.1*ze(Y),0,P+.145*te(Y+$))}if(R<26&&!n){let qt=ft*(.07+H*.14);W.add(mt+ze(Y)*ft,zt+(H-.22)*ft*1.74,kt+te(Y)*ft,qt,qt*(T?4.6:1.32),qt,$,Y,P+.43*te(Y))}}}}}import*as re from"three";function xo(d,t,a){let z=t.streamLanes??2,S=me({width:1,height:1,segX:[150,111,76,45][t.lod],segY:1,count:z*Math.max(2,Math.round((t.density??1)*8))}),Z=Xt({uniforms:a,transparent:!0,side:re.DoubleSide,forceSinglePass:!0,depthWrite:!1,blending:re.AdditiveBlending,vertex:`
      uniform float tm,seed,chaos,period,steady;
      uniform vec2 breeze;
      varying vec3 ribbon;
      varying float wet;
      const float tau=6.2831853;
      const float lanes=${z}.;
      vec3 streamline(float a,float i,float t){
        float lane=mod(i,lanes),band=floor(i/lanes);
        float b=t*1.51+lane*(tau/lanes)+seed;
        float face=.82*sin(a*7.9-b*.51)+.38*cos(a*13.8+t*1.37);
        float phi=a*${t.speedLines?"2.1":"8.8"}-b+face*.41;
        float curl=sin(phi+face*.48);
        float bunch=sin(3.1415926*a);
        float rad=(.48+1.12*bunch)*(.82+.21*sin(b+1.31))+band*.046;
        float ripple=sin(19.*a+.46*band-1.6*t)*chaos;
        float x=(a-.5)*11.8+.28*cos(phi)*bunch;
        float y=${t.lowAirflow?"1.36":"2.45"}+rad*curl+face*.53+.17*ripple+.055*band;
        float z=rad*cos(phi)+.61*sin(a*4.3-b)+ripple*.16;
        vec2 dir=length(breeze)>.1?normalize(breeze):vec2(1.,0.);
        vec2 XZ=mat2(dir.x,dir.y,-dir.y,dir.x)*vec2(x,z);
        return vec3(XZ.x,max(.13,y),XZ.y);
      }
      void main(){
        float i=float(gl_InstanceID),band=floor(i/lanes),n=fract(i*.618+seed);
        float time=tm*(.61+.083*length(breeze));
        float a=uv.x,p=tm/period;
        float flow=steady>.5?fract(.26*time+n*.46+seed):p*1.34-.18;
        float crest=abs(a-flow);
        if(steady>.5)crest=min(crest,1.-crest);
        float width=exp(-19.*crest*crest);
        vec3 h=streamline(a,i,time);
        vec4 v=modelViewMatrix*vec4(h,1.);
        vec2 tangent=(modelViewMatrix*vec4(streamline(a+.002,i,time)-h,0.)).xy;
        float radius=band<.5?.24+.25*width:.032+.047*n;
        v.xy+=normalize(vec2(-tangent.y,tangent.x)+vec2(.00001))*radius*position.y*2.;
        ribbon=vec3(a,position.y*2.,band);
        wet=pow(max(0.,sin(3.141593*a)),1.6)*(.25+.75*width);
        if(steady<.5)wet*=1.-smoothstep(.15,.43,crest);
        gl_Position=projectionMatrix*v;
      }`,fragment:`
      varying vec3 ribbon;
      varying float wet;
      uniform vec3 lo,mid,hi;
      uniform float tm;
      void main(){
        float u=ribbon.x,v=ribbon.y;
        float h=abs(v+.068*sin(u*54.-4.*tm));
        float w=max(.025,.68*fwidth(v));
        float bound=1.-smoothstep(.71,1.,abs(v));
        float powder=exp(-4.3*h*h);
        float spine=.054/max(w,.054)*(1.-smoothstep(.0,.062+w,h));
        float thread=abs(v-.32*sin(u*12.7-tm*1.3));
        float edge=.024/max(w,.024)*(1.-smoothstep(.0,.034+w,thread));
        float light=powder*.125+spine*.92+edge*.49;
        if(ribbon.z>.5)light=(powder*.14+spine*.62)/(1.+.21*ribbon.z);
        vec3 c=mix(mix(lo,mid,.71),hi,smoothstep(.03,.61,light));
        gl_FragColor=vec4(c*1.4,min(1.,bound*light*wet));
      }`}),F=new re.Mesh(S,Z);F.name="Advected streamlines",F.frustumCulled=!1,F.renderOrder=5,d.add(F)}function La(d,t){let a=e=>({value:e}),[z,S,Z]=t.colors.map(e=>new re.Color(e)),F={tm:a(0),seed:a(t.seed%71*.031),chaos:a(t.turbulence??1),period:a(t.duration),steady:a(+t.loop),lo:a(z),mid:a(S),hi:a(Z),breeze:a(new re.Vector2)};xo(d,t,F);let T=me({count:Math.max(16,Math.floor(870*(t.density??1)))}),n=new re.Mesh(T,Xt({uniforms:F,blending:re.AdditiveBlending,transparent:!0,depthWrite:!1,vertex:`
      uniform float tm,seed,chaos,period,steady;
      uniform vec2 breeze;
      varying vec3 q;
      float rnd(float n){return fract(sin(mod(n*473.01,733.14))*9437.687);}
      void main(){
        float i=float(gl_InstanceID)+seed*31.,a=rnd(i),b=rnd(i+5.73),c=rnd(i+73.2);
        float t=tm*(.12+length(breeze)*.019);
        float u=steady>.5?fract(t*(1.+c)+a):tm/period*1.24-.24*a;
        float rad=(.11+2.01*b)*(.74+.26*sin(4.1*t+a*7.3));
        float phi=a*14.1+u*7.3-seed*2.7-t*1.91+b;
        vec2 dir=length(breeze)>.1?normalize(breeze):vec2(1.,0.);
        vec2 p=mat2(dir.x,dir.y,-dir.y,dir.x)*vec2((u-.5)*11.,rad*cos(phi));
        float y=2.38+rad*sin(phi)+.71*chaos*cos(phi*.43+b);
        vec4 v=modelViewMatrix*vec4(p.x,max(.07,y),p.y,1.);
        v.xy+=mat2(dir.x,-dir.y,dir.y,dir.x)*(position.xy*vec2(.035+.088*b,.022+.019*c));
        q=vec3(position.xy,(.25+.7*c)*smoothstep(0.,.26,u)*(1.-smoothstep(.69,1.,u)));
        gl_Position=projectionMatrix*v;
      }`,fragment:`
      uniform vec3 mid,hi;
      varying vec3 q;
      void main(){
        float d=dot(q.xy,q.xy);
        gl_FragColor=vec4(mix(mid,hi,.57),exp(-5.3*d)*q.z);
      }`}));return n.name="Entrained grains",n.frustumCulled=!1,n.renderOrder=6,d.add(n),(e,s,D)=>{F.tm.value=e,F.breeze.value.set(s,D)}}function _a(d){return d.mod?null:d.kind==="meteor"&&!d.classicMeteor?Oa:d.kind==="wind"?La:d.kind==="steps"&&d.trackVariant!=null?(t,a)=>fa(t,{...a,variant:a.trackVariant}):d.kind==="vortex"&&d.waterVortex?(t,a)=>ca(t,{...a,variant:2}):d.kind==="flame"&&!d.classicFlame?(t,a)=>pa(t,a,!0):d.kind==="shield"&&d.aureoleWard?Qe:null}var{sin:Pe,PI:Wa,max:Ua,min:yo,abs:wo}=Math,Da=2*Wa,Ra=d=>yo(1,Ua(0,d)),bo=(d,t,a)=>{let z=Ra((d-t)/(a-t));return z*z*(3-2*z)};function Ha(d,t,a,z,S,Z,F){let T=(1-bo(a,.16,.51))*F;t.aim+=1.38*T,t.zoom-=.12*T}function Na(d,t,a,z){if(!t.parent||t.name!=="Flight anchor")return t.getWorldPosition(z);let S=d.seed??d.id;function Z(W){let y=Pe(68.138*W+S*.671)*31337.375;return y-Math.floor(y)}let F=a/(2.32+Z(47)*.44),T=!!d.reboundPath,n=d.earlyContact?.42:.79,e=Ra(F/n),s=T?F<.19666667?F/.59:F<.86333333?1/3+(F-.19666667)*.5:2/3+(F-.86333333)/.41:(e*.82+.18*e*e)*.89+Ua(F-n,0)*1.3,[D,X]=da(d,a/((d.rate??1)*(d.energy??1))),_=T?wo(Pe(Da*s*1.5))*(2.99-.89*s)-.9:Pe(Wa*s)*(1.12+.55*Z(7));return z.set((s-.5)*6.92,1.31+_+.018*D*s,.41*Pe(Da*s)+X*s*.11),t.parent.localToWorld(z)}import*as Vt from"three";var Ue;function zo(){if(!Ue){let z=ae(4718593),S=new Float32Array(884736),Z=new Float32Array(884736);for(let T=4,n=1.16;T<=64;T*=2,n*=.57){let e=new Float32Array(T**3);for(let X=0;X<e.length;X++)e[X]=z()-.5;let s=Array.from({length:96},(X,_)=>{let W=_*T/96,y=Math.floor(W),x=W-y;return[y,(y+1)%T,x*x*(3-2*x)]}),D=0;for(let[X,_,W]of s)for(let[y,x,I]of s){let b=(X*T+y)*T,l=(X*T+x)*T,M=(_*T+y)*T,$=(_*T+x)*T;for(let w=0;w<96;w++){let[A,B,m]=s[w],j=e[b+A]*(1-m)+e[b+B]*m,J=e[l+A]*(1-m)+e[l+B]*m,g=e[M+A]*(1-m)+e[M+B]*m,ht=e[$+A]*(1-m)+e[$+B]*m,et=((1-I)*j+I*J)*(1-W)+((1-I)*g+I*ht)*W;S[D]+=et*n,Z[D++]+=Math.abs(et)*n}}}let F=Ue=new Uint8Array(884736*2);for(let T=0;T<884736;T++)F[T*2]=Math.max(0,Math.min(255,128+S[T]*220)),F[T*2+1]=Math.min(255,Z[T]*380)}let a=new Vt.Data3DTexture(Ue,96,96,96);return a.format=Vt.RGFormat,a.minFilter=a.magFilter=Vt.LinearFilter,a.wrapS=a.wrapT=a.wrapR=Vt.RepeatWrapping,a.unpackAlignment=1,a.needsUpdate=!0,a}var Ea=`
uniform float clock, chaos, weight, funnel, burn, phase;
uniform vec2 breeze;
uniform vec3 shadowHue, brightHue, coreHue;
const float TAU=6.28318530718;
vec2 axis(float h){
  return .108*breeze*h*h+chaos*h*vec2(.237*sin(h*7.1-clock*1.86)+.085*cos(h*12.6+clock*2.7),.26*cos(h*8.6-clock*1.65));
}
float radius(float h){
  return .335+.69*h+.49*h*h+.67*exp(-h*17.)+.029*chaos*sin(clock*3.4-h*15.);
}
mat2 swing(float x){float c=cos(x),s=sin(x);return mat2(c,s,-s,c);}
`;function Ya(d,t){let a=!!t.waterVortex,z=!!t.basinVortex,S=!!t.fireVortex,Z=!S&&!t.plainVortex,F=t.lod??0,T=F>=2||t.quality==="eco",n=F===0&&!T,e=!!t.dustVortex,s=!!t.petalVortex,D=ae(t.seed),X=l=>({value:l}),_={clock:X(0),phase:X(D()*53),chaos:X(t.turbulence??1),breeze:X(new Vt.Vector2),weight:X(t.density??1),shadowHue:X(new Vt.Color(t.colors[0])),brightHue:X(new Vt.Color(t.colors[1])),coreHue:X(new Vt.Color(t.colors[2])),flowTex:X(zo()),burn:X(S?1:Z?.63:a?.06:0),funnel:X(z?1.54:5.94),quality:X(t.lod===3?19:t.lod===2?27:t.lod===1?40:t.quality==="eco"?36:t.quality==="ultra"?82:58)};function W(l,M,$,w,A={}){let B=Xt({uniforms:_,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertex:Ea+M,fragment:Ea+$.replace(/END_COLOR/g,""),...A}),m=new Vt.Mesh(l,B);return m.frustumCulled=!1,m.renderOrder=w,d.add(m),m}W(new Vt.BoxGeometry(2,2,2),`
    varying vec3 eye,back,halfBox;
    void main(){
      halfBox=vec3(3.2+.11*abs(breeze.x),funnel*.5,3.2+.11*abs(breeze.y));
      eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
      back=position*halfBox+vec3(0.,halfBox.y,0.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(back,1.);
    }`,`
    precision highp sampler3D;
    varying vec3 eye,back,halfBox;
    uniform sampler3D flowTex;
    uniform float quality;
    float randPixel(vec2 p){vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
    // Signed distances are expressed in local funnel radii. A polynomial
    // union avoids hard seams where independent circulation cells meet.
    float softUnion(float a,float b,float k){
      float h=max(k-abs(a-b),0.)/k;
      return min(a,b)-.25*k*h*h;
    }
    void main(){
      vec3 rd=normalize(back-eye);
      vec3 origin=eye-vec3(0.,halfBox.y,0.);
      vec3 inv=sign(rd+1.e-7)/max(abs(rd),vec3(.000001));
      vec3 a=(-halfBox-origin)*inv,b=(halfBox-origin)*inv;
      vec3 front=min(a,b),rear=max(a,b);
      float nearT=max(0.,max(front.x,max(front.y,front.z)));
      float endT=min(rear.x,min(rear.y,rear.z));
      if(endT<=nearT)discard;
      // Bound the visible range before marching. This keeps fine structure
      // close to the ground even when the wind bends the top far off axis.
      float den=dot(rd.xz,rd.xz);
      if(den>.035){
        float at=-dot(eye.xz,rd.xz)/den;
        float centerHeight=clamp((eye.y+rd.y*at)/funnel,0.,1.);
        float approx=min(1.,centerHeight+.47*abs(rd.y)+.07);
        float extent=radius(approx)*1.84+.4+.115*length(breeze)*approx*approx;
        if(funnel<2.)extent=3.1;
        nearT=max(nearT,at-extent/sqrt(den));
        endT=min(endT,at+extent/sqrt(den));
      }
      if(endT<=nearT)discard;
      float dt=(endT-nearT)/quality;
      float dist=nearT+dt*randPixel(gl_FragCoord.xy);
      vec3 light=vec3(0.);
      float through=1.;
      float t=clock;
      float fire=smoothstep(.15,.83,burn);
      vec3 warm=mix(shadowHue,brightHue,.26);
      vec3 soot=mix(shadowHue*.16+vec3(.032,.036,.042),vec3(.016,.012,.011),fire);
      float scatterExt=3.1*pow(max(weight,.1),.68);
      float pulse=.5+.5*sin(clock*2.7+phase);
      vec3 keyLight=normalize(vec3(-.69,.67,.26));
      float backlit=pow(max(0.,dot(-rd,keyLight)),4.);
      for(int i=0;i<82;i++){
        if(dist>endT||through<.012)break;
        vec3 p=eye+rd*dist;dist+=dt;
        float h=clamp(p.y/funnel,0.,1.);
        vec2 lateral=p.xz-axis(h);
        float len=length(lateral);
        float span=radius(h);
        if(funnel<2.)span=2.33*pow(.08+h,.58);
        if(len>span*2.05+.19)continue;
        float radial=len/span;
        float angle=h*${t.dragonVortex?"13.5":a?"8.2":e?"9.5":"10.6"}-t*2.35+.31*sin(h*9.13-t*2.18);
        vec2 twisted=swing(angle)*lateral;
        // The large eddy drags the fine field with it. Differential rotation
        // folds the illuminated shell back into the cooler outer smoke.
        vec3 loc=vec3(twisted.x,p.y*.68-t*.81,twisted.y);
        vec2 large=texture(flowTex,loc*.32+phase).rg-.5;
        float warp=large.x*(.52+.71*chaos);
        vec2 shear=swing(.43*radial+warp*.9+angle*.22)*twisted;
        vec3 q=vec3(shear.x,p.y*.63-.78*t,shear.y)+vec3(large.x,large.y,-large.x)*.31*chaos;
        vec2 fine=texture(flowTex,q*vec3(1.48,.61,1.64)+phase).rg-.5;
        vec2 fizz=${T?"fine*.44":"texture(flowTex,q*3.79+fine.y*.11-vec3(0.,.61*t,0.)).rg-.5"};
        float turb=warp+(.54*fine.x+.21*fizz.x)*(.32+.68*chaos);
        float curl=sin(atan(twisted.y,twisted.x+.00001)*3.+turb*2.3+1.25*radial+h*2.1);
        vec2 cell=twisted/span+vec2(fine.y,fine.x)*.21*chaos;
        // Flame envelope, two separated helical tubes and the low toroidal
        // roll all share a single extinction/emission integration pass.
        float body=radial-.83-.34*curl-turb*.93;
        float lead=length(cell-vec2(1.05+warp*.34,.28*curl))-${t.dragonVortex?".39":".229"}-.12*fine.y;
        ${T?"float satellite=lead;":`
        float lee=length(cell+vec2(.73+.32*curl,1.01+warp*.61))-.125-.13*fine.x;
        float satellite=softUnion(lead,lee,.16);`}
        float rolling=length(vec2(len-.91-warp*.24,p.y-.16-.17*curl))-.16;
        float field=softUnion(body,satellite,.31);
        field=softUnion(field,rolling*1.69,.17);
        float sheet=exp(-abs(field+.026+.18*fizz.x)*8.6);
        float core=-field;
        float hot=core+.14*large.y+.15*fine.y+.1*fizz.y+.16*sheet;
        float fray=h+.17*turb-.05*curl;
        float cap=1.-smoothstep(.76,1.,fray);
        float metal=1.-smoothstep(.26,.9,h);

        float collar=exp(-h*22.);
        float ashes=smoothstep(.31,.83,fray)*smoothstep(-.72,.18,core)*(.89+.91*large.y);
        float fireFront=smoothstep(-.34,.4,hot)*smoothstep(-.48,.57,core+.14);
        float edgeFall=1.-smoothstep(.9,1.,h);
        float matter=(fireFront*(1.-.33*h)+ashes*.55+sheet*.12)*cap*edgeFall;
        if(matter<.002)continue;

        float oxygen=clamp(.40+.42*hot+.21*large.y+.24*fine.x+.16*fizz.x+.03*collar-.115*h,0.,1.);
        float tongue=clamp(.53+.5*hot+.19*curl+.15*fine.y+.027*collar-h*.37,0.,1.);
        float fuel=mix(oxygen,tongue,.62);
        float bod=clamp(fuel*1.04+.095*metal-.03*collar-.055,0.,1.);
        float charred=smoothstep(.06,.41,bod);
        vec3 col=mix(soot,shadowHue*.48,charred);
        col+=warm*pow(bod,2.)*1.08+brightHue*pow(bod,3.7)*2.34+coreHue*pow(bod,8.1)*2.95;
        col*=.18+.82*(1.-smoothstep(.53,1.0,fray));
        col=mix(col,soot*(1.+large.y),smoothstep(.47,.99,fray)*smoothstep(.10,.68,.67-bod));
        // A short up-light probe approximates self-shadow. Reuse the
        // coarser density when the emitter is too distant for penumbrae.
        vec3 normal=normalize(vec3(lateral.x,.26+.36*fine.y,lateral.y));
        float incident=.48+.49*dot(normal,keyLight);
        ${n?`
        float cover=texture(flowTex,loc*.32+phase+vec3(-.073,.081,.047)).r;
        float occlusion=1.-.61*smoothstep(.35,.91,cover+.23*core);
        `:"float occlusion=.82-.21*large.x;"}
        float lightWrap=.19+incident*occlusion+.17*backlit;
        float rib=sheet*(.52+.46*fine.y+.29*fizz.x);
        vec3 scatter=mix(soot,brightHue*.79+coreHue*.17,clamp(.42+fine.x*.41+.83*turb+.24*curl+.22*radial,0.,1.));
        scatter=scatter*lightWrap+coreHue*rib*(.15+.47*incident);
        ${a?"scatter+=coreHue*pow(max(0.,fizz.y+.38),3.)*sheet*.88;":""}
        ${t.stormVortex?"scatter+=coreHue*exp(-abs(fine.x+.05)*72.)*sheet*(1.+5.*pow(pulse,11.));":""}
        // Below the flame cap, thin hot reaction fronts wrap around pockets
        // of soot. Warm light leaks into the overhanging cooler vortices.
        col*=.67+.27*occlusion;
        col+=brightHue*sheet*(.14+.59*metal)*(.71+pulse*.29);
        col+=coreHue*pow(bod,5.)*rib*.77;
        col+=warm*ashes*incident*occlusion*.27;
        col=mix(scatter,col,fire);
        float trans=exp(-dt*scatterExt*matter);
        light+=through*(1.-trans)*col;
        through*=trans;
      }
      float alpha=1.-through;
      if(alpha<.005)discard;
      gl_FragColor=vec4(max(light/alpha,vec3(0.)),alpha);
      END_COLOR
    }`,4,{side:Vt.BackSide,depthTest:!1});let y=W(new Vt.PlaneGeometry(5.62,5.62),`
    varying vec2 uv0;
    void main(){uv0=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,`
    precision highp sampler3D;
    uniform sampler3D flowTex; varying vec2 uv0;
    void main(){
      float r=length(uv0);
      vec2 uv=swing(clock*.29+r*1.3)*uv0;
      vec2 f=texture(flowTex,vec3(uv*1.63,clock*.13)).rg;
      float grains=texture(flowTex,vec3(uv0*7.4,phase)).r;
      float ring=exp(-6.*abs(r-.55+.24*(f.x-.5)));
      float factor=clamp((.88+f.x*.42-r)*.77,0.,1.);
      float coals=smoothstep(.54,.91,grains*.5+f.y*.51)*ring;
      float a0=atan(uv.y,uv.x+.0001);
      float grooves=abs(sin(a0*6.+8.9*r+2.7*f.x+.47*grains));
      float wake=exp(-grooves*9.2)*ring*(.51+.45*f.y);
      coals+=wake*.47;
      vec3 col=shadowHue*factor*.29+brightHue*(factor*factor+coals*2.)+coreHue*coals*coals*1.46;
      float a=clamp(.56*factor+.55*ring+coals+.31*wake,0.,1.)*(1.-smoothstep(.71,1.,r));
      gl_FragColor=vec4(col,a*(.35+.64*burn));
      END_COLOR
    }`,2,{side:Vt.DoubleSide,blending:Vt.AdditiveBlending});y.rotation.x=-Math.PI*.5,y.position.y=.024;let x=Math.max(16,Math.floor((S?1360:650)*(t.density??1)*(T?.45:1))),I=new Float32Array(x*4);for(let l=0;l<I.length;l++)I[l]=D();let b=me({count:x,attributes:{seed4:[I,4]}});if(W(b,`
    attribute vec4 seed4;
    varying vec2 vUV;
    varying vec4 mote;
    vec3 stream(float age,vec4 s,float kind){
      float a=s.x*TAU+age*(9.6+s.w*4.)-clock*.97;
      float b=.22+.78*s.w+.48*sin(6.7*age+s.y*TAU)*chaos;
      float h=age*(.32+.74*s.z);
      float r=radius(h)*(.93+s.z*.63)+b*.92+age*s.w*.39;
      if(kind>.5){
        // Rolling fragments thrown from the base curve back under gravity.
        h=max(0.,h-.57*age*age);
        r=.51+age*(1.74+1.24*s.x)+b*.39;
        a-=age*6.4;
      }
      if(funnel<2.)r=2.*sqrt(max(age,0.))*s.z+.12;
      vec2 xz=axis(h)+r*vec2(cos(a),sin(a))+.15*breeze*age*age;
      return vec3(xz.x,h*funnel+.12*sin(2.*a)*age,xz.y);
    }
    void main(){
      float speed=.20+seed4.x*.38;
      float age=fract(seed4.y+clock*speed);
      float ash=step(${s?".57":e?".73":".91"},seed4.w);
      vec3 p=stream(age,seed4,ash);
      vec3 prev=stream(age-.004*speed,seed4,ash);
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec2 path=(modelViewMatrix*vec4(p-prev,0.)).xy;
      vec2 normal=normalize(path+vec2(.0001));
      float flake=cos(clock*5.2+seed4.x*27.);
      if(ash>.5)normal=swing(clock*3.7+seed4.y*9.)*normal;
      float w=(.0058+.008*seed4.x*seed4.x)*(1.+ash*${s?"4.":"1.42"})*length(modelViewMatrix[0].xyz);
      float trail=length(path)*(.62+seed4.y*1.56)*(1.-ash);
      mv.xy+=vec2(normal.y,-normal.x)*position.x*w*(1.-ash*.49*abs(flake))+normal*position.y*(w+trail);
      gl_Position=projectionMatrix*mv;
      vUV=position.xy;
      float energy=seed4.z*.53+.47*(1.-age);
      float behind=smoothstep(-1.3,1.1,(modelViewMatrix*vec4(p.x,0.,p.z,0.)).z);
      float fade=smoothstep(.0,.061,age)*(1.-smoothstep(.58,.99,age))*(.71+.28*sin(clock*10.+seed4.x*161.));
      mote=vec4(energy,fade*(.41+.59*behind)*smoothstep(.0,.12,p.y),ash,flake);
    }`,`
    varying vec2 vUV;
    varying vec4 mote;
    void main(){
      vec2 p=vUV;
      float tip=length(vec2(p.x,p.y-.32));
      float d=length(vec2(p.x*(1.-p.y*.35),p.y));
      float alpha=(1.-smoothstep(.08,1.,d))*(.62+.51*exp(-tip*4.));
      vec3 color=mix(shadowHue,brightHue,mote.x)*2.65+coreHue*pow(mote.x,3.)*1.8;
      if(mote.z>.5){
        float edge=abs(p.x+.21*p.y)+abs(p.y-.13*p.x)*.71;
        alpha=1.-smoothstep(.48,.92,edge);
        color=${s?"mix(shadowHue,coreHue,.58+.36*mote.w)":e?"mix(shadowHue*.14,brightHue*.51,mote.x)":a?"coreHue*.82":"shadowHue*.061+brightHue*.35*smoothstep(.35,.91,edge)"};
      }
      gl_FragColor=vec4(color,alpha*mote.y*1.17);
      END_COLOR
    }`,13,{side:Vt.DoubleSide}),!T){let l=Math.max(4,Math.min(46,Math.round((n?27:16)*(t.density??1)))),M=new Vt.InstancedBufferGeometry().copy(new Vt.PlaneGeometry(1,1,n?42:25,1)),$=new Float32Array(l*4);for(let w=0;w<$.length;w++)$[w]=D();M.setAttribute("eddy",new Vt.InstancedBufferAttribute($,4)),M.instanceCount=l,W(M,`
      attribute vec4 eddy;
      varying vec4 st; varying vec2 trailState;
      vec3 drift(float u,float life){
        float h=life*(.64+.47*eddy.y)+(u-.5)*(.11+.26*eddy.z);
        float a=eddy.x*TAU+h*${t.dragonVortex?"-13.5":a?"-8.2":e?"-9.5":"-10.6"}+clock*2.35;
        float hook=sin(5.*u+eddy.z*TAU+clock*.87);
        a+=.29*hook-.36*u*u-.17*chaos*sin(3.*u+clock+eddy.w*TAU);
        float r=radius(max(h,0.))*(1.12+.32*eddy.w)+.13+.56*eddy.y+.14*hook;
        if(funnel<2.)r=2.15*sqrt(max(0.,h))+.47*eddy.w;
        vec2 lateral=axis(h)+r*vec2(cos(a),sin(a));
        return vec3(lateral.x,h*funnel+.12*hook,lateral.y);
      }
      void main(){
        float u=uv.x;
        float life=fract(eddy.w+clock*(.13+.13*eddy.x));
        vec3 p=drift(u,life),delta=drift(u+.003,life)-p;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec2 tangent=(modelViewMatrix*vec4(delta,0.)).xy;
        vec2 side=normalize(vec2(-tangent.y,tangent.x)+vec2(.0001));
        float nearSide=(modelViewMatrix*vec4(p.x,0.,p.z,0.)).z;
        float width=.036+.146*eddy.z;
        mv.xy+=side*position.y*2.*width*sin(u*3.141592)*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*mv;
        float front=smoothstep(-1.3,.18,nearSide);
        float vis=smoothstep(.02,.21,life)*(1.-smoothstep(.68,.98,life));
        vis*=smoothstep(.04,.31,p.y)*(1.-smoothstep(.78*funnel,funnel,p.y));
        st=vec4(u,position.y*2.,vis*(.11+.89*front),eddy.x);
        trailState=vec2(eddy.y,eddy.z);
      }`,`
      precision highp sampler3D;
      uniform sampler3D flowTex;
      varying vec4 st; varying vec2 trailState;
      void main(){
        if(st.z<.006)discard;
        float u=st.x;
        vec2 f=texture(flowTex,vec3(u*.79-clock*.28,st.y*.094+st.w,trailState.x+clock*.16)).rg;
        float d=abs(st.y+.51*(f.x-.5)+.063*sin(u*33.+clock*3.));
        float haze=pow(max(0.,1.-d),2.);
        float vein=exp(-19.*d);
        float split=exp(-abs(d-.41+.29*f.x)*31.)*f.y;
        float taper=sin(u*3.141592);
        float a=(.45*haze+.76*vein+.59*split)*taper*st.z*(.31+.93*f.x);
        vec3 color=mix(shadowHue,brightHue,.44+.5*f.y)+coreHue*(.47+vein+.33*split);
        gl_FragColor=vec4(color*(.8+.41*burn),a*${t.style==="natural"?".45":"1."});
        END_COLOR
      }`,9,{side:Vt.DoubleSide,blending:Vt.AdditiveBlending})}return(l,M=0,$=0)=>{_.clock.value=(z?-1:1)*l*(S?.91:.73)+_.phase.value,_.breeze.value.set(M,$)}}import{InstancedBufferAttribute as ko}from"three";function Ie(d,t,a,z){let S=d.geometry,Z=S.instanceCount;if(Z<2)return;let F=Array.from({length:Z},(s,D)=>D),T=s=>S.getAttribute(t).getX(s);F.sort((s,D)=>T(s)-T(D));let n=new Set(F.slice(0,Math.floor(Z/2))),e=d.clone(!1);e.geometry=S.clone(),e.material=d.material.clone(),e.material.uniforms={...d.material.uniforms},d.name=a,e.name=z;for(let[s,D]of Object.entries(S.attributes))if(D.isInstancedBufferAttribute)for(let X of[d,e]){let _=F.filter(x=>n.has(x)===(X===d)).sort((x,I)=>x-I),W=D.itemSize,y=new D.array.constructor(_.length*W);_.forEach((x,I)=>y.set(D.array.subarray(x*W,(x+1)*W),I*W)),X.geometry.setAttribute(s,new ko(y,W,D.normalized)),X.geometry.instanceCount=_.length}d.parent.add(e)}import*as jt from"three";function Xa(d,t){let{kind:a,id:z,seed:S,colors:Z,density:F=1,turbulence:T=1,mod:n=!1,quality:e="auto"}=t,s=F*(e==="eco"?.72:e==="ultra"?1.22:1),D=Math.min(3,Math.max(0,t.lod|0)),X=(e==="eco"?.78:e==="ultra"?1.21:1)*[1,.86,.75,.56][D],_=e!=="eco"&&D<2,W={day:[1.06,1.05,1],night:[.27,.48,.83],dusk:[1.14,.79,.69],studio:[.85,.94,1]}[t.mood]||[1,1,1],y=(Math.imul(z+17,2654435761)^(S|0))>>>0,x=()=>(y=Ye(y)>>>0)/4294967296,I=new jt.DataTexture(Uint8Array.from({length:65536},()=>x()*255),256,256,jt.RedFormat);I.wrapS=I.wrapT=jt.RepeatWrapping,I.minFilter=I.magFilter=jt.LinearFilter,I.needsUpdate=!0;let b=!!t.moltenFluid,l=!!t.clearWater,M=G=>({value:G}),$={phaseClock:M(0),azimuth:M((S??z)*.71%(Math.PI*2)),sunColor:M(new jt.Vector3(...W)),seconds:M(0),breeze:M(new jt.Vector2),atlas:M(I),detail:M(T),deep:M(new jt.Color(Z[0])),tint:M(new jt.Color(Z[1])),light:M(new jt.Color(Z[2])),hot:M(b?1:0),clearWater:M(l?1:0),code:M(z),extra:M(n?1:0),coverage:M(s)},w=`
    uniform float phaseClock,azimuth,seconds,detail,code,extra,hot,clearWater,coverage;
    uniform sampler2D atlas;
    uniform vec3 deep,tint,light,sunColor;
    varying float elongation;
    uniform vec2 breeze;
    varying vec3 vWorld;
    varying vec2 uv0,flow;
    varying vec4 pInfo;
    const float tau=6.28318530718;
    float bell(float x){return max(0.,x*(1.-x)*4.);}
    vec2 polar(float a){return vec2(cos(a),sin(a));}
    float N(vec2 p) {
      vec2 f=fract(p);
      return texture2D(atlas,(floor(p)+f*f*(3.-2.*f)+.5)*(1./256.)).r;
    }
    float V(vec2 m){
      const mat2 r=mat2(1.59,1.39,-1.39,1.59);
      float v=.55*N(m);m=r*m+18.47;
      v+=.26*N(m);m=r*m+11.25;
      ${_?"v+=.13*N(m)+.06*N(r*m);return v;":"return v*1.234568;"}
    }
    float FB(vec2 m){
      ${_?"return .56*N(m)+.29*N(m*2.08+32.)+.15*N(m*4.29+78.);":"return .67*N(m)+.33*N(m*2.08+32.);"}
    }
    float life(float t){return smoothstep(0.,.04,t)*(1.-smoothstep(.72,1.,t));}
    float fadeOut(float t){return 1.-smoothstep(.75,1.,t);}
    vec3 pearl(){
      vec3 neutral=mix(vec3(.82,.93,1.),light,.29);
      return mix(mix(tint,light,.61),neutral,clearWater*.92);
    }
  `,A=`
    // Jittered bubble rims in flowing cells with derivative filtering.
    float suds(vec2 coord,float amount){
      ${_?`
        float seed=N(floor(coord)+17.);
        vec2 local=fract(coord)-.5+.19*vec2(seed-.5,fract(9.73*seed)-.5);
        float d=length(local)-mix(.11,.39,seed);
        float aa=clamp(.65*fwidth(d),.016,.26);
        float film=1.-smoothstep(.021,.042+aa,abs(d));
        float skin=smoothstep(-aa,aa,d);
        return amount*mix(1.,.34+.5*skin+.59*film,1.-smoothstep(.14,.46,aa));`:"return amount;"}
    }
    vec3 material(vec3 norm,float thickness,float bubbles,float grain) {
      vec3 cam=normalize(cameraPosition-vWorld);
      vec3 n=dot(norm,cam)<0.?-norm:norm;
      float cosine=sat(dot(n,cam));
      float fresnel=.02037+.97963*pow(1.-cosine,5.);
      vec3 reflection=reflect(-cam,n);
      vec3 transmitted=refract(-cam,n,.7502);
      vec3 key=normalize(vec3(-.44,.68,.59));
      float lit=.32+.49*sat(dot(n,key))+.24*sat(n.y);
      float keyDot=sat(dot(reflection,key));
      float rimKey=sat(dot(reflection,normalize(vec3(.54,.42,-.75))));
      float glare=pow(keyDot,142.)+pow(rimKey,210.)*.74;
      // Sky, mountain silhouette, low sun and reflected ground.
      float ridge=.081+.066*sin(reflection.x*16.+reflection.z*6.)+.042*(grain-.5);
      float horizon=smoothstep(ridge-.052,ridge+.063,reflection.y);
      vec3 sky=mix(vec3(.019,.046,.069),mix(vec3(.63,.82,1.),vec3(.075,.24,.49),sat(reflection.y)),horizon);
      sky+=vec3(.95,.74,.57)*pow(keyDot,14.)+vec3(.65,.83,1.)*pow(rimKey,22.);
      // Project a refracted ray through the local layer and integrate
      // wavelength-dependent attenuation. Short paths retain the caustic.
      float path=(.23+sat(thickness)*1.3)/max(.4,-dot(transmitted,n));
      vec3 ray=vWorld+transmitted*path;
      vec2 floorUV=ray.xz+ray.y*vec2(.34,.85)-breeze*seconds*.022;
      float rays=sin(floorUV.x*9.1+floorUV.y*5.2+seconds*1.41)+cos(floorUV.y*11.7-seconds*1.72+grain*3.1);
      float focus=exp(-7.3*abs(rays));
      vec3 pigment=mix(tint,vec3(.003,.32,.35)+tint*.14,clearWater*.7);
      vec3 transmittance=exp(-(vec3(2.18,1.48,1.26)-pigment*.88)*path);
      vec3 bed=(vec3(.15,.24,.27)+.56*pigment)*(.52+.51*grain+.79*focus);
      vec3 through=mix(deep*.24+pigment*.17,bed,transmittance);
      through+=pigment*(.05+.26*pow(sat(dot(-transmitted,key)*.5+.53),4.))*(.32+.68*grain);
      vec3 col=mix(through*(.29+1.24*lit),sky,.07+.9*fresnel);
      vec3 white=pearl()*(.56+.61*lit)*(.63+.52*grain);
      col=mix(col,white,sat(bubbles));
      col+=vec3(3.2,2.95,2.73)*glare*(1.-sat(bubbles));
      col*=mix(vec3(1.),sunColor,.83);
      vec3 lava=mix(deep*.24,tint*1.63,smoothstep(.22,.62,grain))*1.33;
      lava+=light*2.4*pow(sat(grain+bubbles*.58),5.);
      return mix(col,lava,hot);
    }
    vec3 facet(vec3 rip){
      vec3 n=cross(dFdx(vWorld),dFdy(vWorld));
      return normalize(n*inversesqrt(max(dot(n,n),1e-18))+rip+vec3(.00001));
    }
    float edge(float x,float y){float w=max(fwidth(x)*.68,.003);return 1.-smoothstep(y-w,y+w,x);}
  `;function B(G,rt,Q,U,ft,mt,zt,kt="",P=!1){let R=Math.max(1,Math.round(Q));U>16&&(U=Math.max(9,Math.round(U*X))),ft>16&&(ft=Math.max(8,Math.round(ft*X)));let Y=new jt.InstancedBufferGeometry,H=new Float32Array(3*(U+1)*(ft+1)),at=new Uint16Array(6*U*ft),Tt=0,dt=0;for(let qt=0;qt<=ft;qt++)for(let At=0;At<=U;At++)if(H[Tt++]=At/U,H[Tt++]=qt/ft,Tt++,At<U&&qt<ft){let Jt=qt*(U+1)+At;at[dt++]=Jt,at[dt++]=Jt+1,at[dt++]=Jt+U+1,at[dt++]=Jt+U+1,at[dt++]=Jt+1,at[dt++]=Jt+U+2}Y.setIndex(new jt.BufferAttribute(at,1)),Y.setAttribute("position",new jt.BufferAttribute(H,3));let St=new Float32Array(R*4),Lt=new Float32Array(R*4),Ct=Math.imul(y^2654435769,2246822507)>>>0;for(let qt=0,At=0;qt<R;qt++,At+=4)St[At]=x(),St[At+1]=x(),St[At+2]=x(),St[At+3]=x(),Lt[At]=x(),Lt[At+1]=x(),Lt[At+2]=(qt+.5)/R,Lt[At+3]=qt;y=Ct,Y.setAttribute("variationA",new jt.InstancedBufferAttribute(St,4)),Y.setAttribute("variationB",new jt.InstancedBufferAttribute(Lt,4)),Y.instanceCount=R;let Mt=Xt({name:"Hydro · "+G,uniforms:$,transparent:!P,side:jt.DoubleSide,depthWrite:P,toneMapped:!1,forceSinglePass:!0,chunks:["sat"],vertex:w+kt+`
      attribute vec4 variationA,variationB;
      void main(){
        float a=variationA.x,b=variationA.y,c=variationA.z,d=variationA.w;
        float e=variationB.x,f=variationB.y,i=variationB.z,j=variationB.w;
        float t=seconds,u=position.x,v=position.y;
        vec2 q=position.xy*2.-1.;
        vec3 p=vec3(0.);
        uv0=q;flow=position.xy;
        pInfo=vec4(a,b,c,1.);
        vec2 size=vec2(0.);
        vec3 velocity=vec3(0.,1.,0.);
        ${mt}
        elongation=sat(1.-size.x/max(size.y,.0001));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec2 dir=(modelViewMatrix*vec4(velocity,0.)).xy;
        dir/=max(length(dir),.00001);
        mv.xy+=mat2(dir.y,-dir.x,dir.x,dir.y)*(q*size)*length(modelViewMatrix[0].xyz);
        vWorld=(modelMatrix*vec4(p,1.)).xyz;
        gl_Position=projectionMatrix*mv;
      }`,fragment:w+A+`
      void main(){
        float t=seconds;
        vec2 q=uv0;
        float alpha=pInfo.w;
        vec3 col=pearl();
        ${zt}
        if(alpha<.002) discard;
        gl_FragColor=vec4(max(col,vec3(0.)),sat(alpha));
      }`}),Bt=new jt.Mesh(Y,Mt);Bt.name="Hydro · "+G,Bt.renderOrder=rt,Bt.frustumCulled=!1,d.add(Bt),t.splitParts&&G==="drifting flakes"&&Ie(Bt,"variationB","Fine snow","Large flakes")}let m=`
    // Signed distance to an elongated droplet with a tapering tail.
    float stretch=elongation;
    vec2 local=q;
    local.x+=stretch*(pInfo.y-.5)*.24*(1.-q.y*q.y);
    local.y-=.075*stretch;
    local.x*=1.+stretch*(.21-.48*local.y);
    float sdf=length(local)-(.845-.041*stretch);
    float aa=clamp(fwidth(sdf)*.59,.035,.68);
    float coverageMask=1.-smoothstep(-aa,aa,sdf);
    vec2 lens=local*1.16;
    float height=sqrt(max(0.,1.-dot(lens,lens)));
    float rim=pow(1.-height,2.4);
    vec2 glint=lens-vec2(-.29,.35);
    vec2 caustic=lens-vec2(.28,-.43);
    float gleam=exp(-dot(glint,glint)*16.)+exp(-dot(caustic,caustic)*9.)*.58;
    vec3 lensColor=mix(tint*.24,pearl(),.25+.42*pInfo.y+.31*rim);
    lensColor+=pearl()*(gleam*2.65+.54*rim+.09*stretch);
    col=mix(lensColor*mix(sunColor,vec3(1.),.43),tint*1.53+light*(.67*pInfo.z+gleam),hot);
    alpha*=coverageMask*(.57+.29*height+.35*rim+.22*gleam);
  `,j=`
    float r2=dot(q,q);
    if(r2>=1.||alpha<.004)discard;
    vec2 m=q*vec2(1.7,2.1)+flow*37.-vec2(.13,.41)*t;
    float curl=FB(m*1.51+vec2(.29*t,12.));
    float vapor=V(m+vec2(curl,1.-curl)*1.8);
    float body=smoothstep(.18,.84,vapor+.17-.52*r2);
    float edgeLight=pow(sat(.47+curl-.51*vapor),4.);
    col=mix(pearl()*.51,light,.39*vapor+.38*edgeLight);
    col=mix(col,tint*.74,hot);
    col*=mix(sunColor,vec3(1.),.37+.63*hot);
    alpha*=body*sat(1.-r2)*.61;
  `;function J(G,rt,Q,U=""){B("skimming spray",8,G*s,1,1,`
      float age=fract(a+t*(.57+.32*c));
      vec2 dir0=polar(tau*b);
      p.xz=dir0*(.33+age*(.78+e))*${rt.toFixed(3)}+breeze*age*age*.24;
      p.y=.12+age*(.23+1.24*f)*${Q.toFixed(3)};
      size=vec2(.4+.98*age,.46+.73*age)*(.65+.57*d);
      p.xz+=.18*polar(tau*c+.39*t)*bell(age)*detail;
      pInfo.w=.38*life(age)*(.49+.51*f)*inversesqrt(max(1.,coverage));
      velocity.xy=polar(b*tau+t*(d-.5));
      flow=vec2(b,d);
      ${U}
    `,j)}function g(G,rt,Q=!1){B("runoff & reflections",1,1,56,56,`
      p.xz=q*${G.toFixed(3)};
      flow=p.xz;
      float r=length(p.xz);
      p.y=.042+.04*sin(r*15.-t*6.)*exp(-r*.53)+.013*cos(p.x*7.+p.z*3.-t*1.9);
      p.y+=.012*(V(p.xz*4.+.72*t)-.5);
    `,`
      float r=length(q);
      vec2 m=flow*vec2(2.1,4.8)-breeze*t*.042;
      float d=length(flow);
      float sc=FB(m*.43+4.)-.5;
      float rim=r+sc*.31+.062*N(m*2.);
      vec2 front=normalize(flow+.001)*sin(d*16.-t*6.+1.9*sc);
      float rough=V(m+front*.17+vec2(.33,-.74)*t);
      float wet=FB(m*4.-vec2(.14,.28)*t);
      vec2 warp=vec2(rough-.5,wet-.5)*vec2(.21,.33);
      vec3 up=normalize(vec3(warp.x+.057*front.x,1.,warp.y+.116*front.y));
      float foam=smoothstep(.55,.82,.39*rough+.61*wet+.17*exp(-d*d*.46));
      float strand=abs(rim-.825+.061*(wet-.5));
      float edgeFoam=(1.-smoothstep(.0,.076,strand))*(.36+.72*rough);
      float inside=1.-smoothstep(.74,.97,rim);
      float froth=suds(flow*9.7+.17*front+warp+vec2(.42,.18)*t,.66*foam+edgeFoam);
      col=material(up,.32+.44*inside,${Q?".11":"1."}*froth,rough);
      col+=pearl()*.083*smoothstep(.42,.64,wet)*(1.-smoothstep(.64,.74,wet));
      col*=mix(vec3(1.),vec3(.59,.71,.76),clearWater*(1.-sat(froth)));
      if(code==4.){
        col=mix(deep*.24,tint*.42,sat(.16+.51*wet+.25*rough));
        col+=light*.15*pow(sat(rough+.24*foam),5.);
        inside*=.52+.46*rough;
      }
      alpha*=inside*${rt.toFixed(3)};
    `)}function ht(G,rt,Q=""){B("capillary waves",3,G,1,1,`
      float age=fract(a+t*(.58+.21*b));
      float radius=(.18+age*${rt.toFixed(3)});
      vec2 origin=vec2(0.);
      float force=.94;
      ${Q}
      p.xz=origin+q*radius;
      p.y=.059+.004*b;
      pInfo=vec4(age,b,c,force*life(age));
    `,`
      float r=length(q);
      vec2 m=(vWorld.xz-breeze*t*.024);
      float n=FB(7.5*m)-.5;
      float age=pInfo.x;
      float wav=r+.018*n*detail;
      float center=wav-.77;
      float taper=exp(-106.*center*center);
      float w=sin(center*64.+n*.42);
      float breakage=.34+.65*FB(m*4.+.11*t);
      float hi=smoothstep(-.14,.86,w)*taper;
      float spec=pow(sat(hi*1.3),2.);
      float lens=pow(sat(.47+.57*w),2.);
      col=mix(tint*.054,pearl(),lens)*sunColor;
      col+=light*.53*spec*breakage;
      alpha*=breakage*(.28*taper+hi*.67);
    `)}function et(G){let rt=!!t.hailFall||!!t.pelletRain,Q=!!t.dripFall,U=Q?1:G?t.lightSnow?4200:8400:rt?1400:t.drizzleRain?7400:14200,ft=s*(n?.41:1);!n&&!G&&(!b||Q)&&g(Q?2.54:4.7,Q?.79:.58,!0);let mt=`
      vec2 gust=breeze*.57;
      if(code==53.||code==58.||code==59.)gust+=vec2(3.2,.25);
      float speed=${G?".112+.132*d":rt?".81+.43*b":Q?"1.":"1.12+.92*b"};
      float age=fract(a+t*speed);
      vec2 ground=(vec2(b,c)-.5)*vec2(22.,20.);
    `;if(G){B("drifting flakes",10,U*ft,1,1,mt+`
        p.xz=ground+gust*(age-.5)*3.1;
        p.xz+=polar(b*tau+t*(1.7+d))*(.13+.44*e)*detail;
        p.x+=.22*sin(3.7*age+b*14.+t*.73)*detail;
        p.y=.018+10.*(1.-age);
        if(code==59.)p.y*=.18;
        velocity=vec3(gust.x*.62+cos(t*3.+c*tau),-1.6-d*1.7,gust.y*.51);
        float nearBlur=smoothstep(-4.8,-1.6,(modelViewMatrix*vec4(p,1.)).z);
        float width=.007+.022*pow(e,2.6);
        size=vec2(width,width*(1.05+.095*length(gust)))*(1.+nearBlur*4.);
        size.x*=.57+.43*abs(sin(t*(4.+f*4.)+b*tau));
        pInfo=vec4(nearBlur,e,c,life(age)*(.47+.51*e)*(1.-.59*nearBlur));
      `,`
        float r=length(q);
        float b=pInfo.x;
        float sparkle=.72+.27*sin(pInfo.y*77.+t*3.);
        col=mix(tint*.62,light,.46+pInfo.z*.44)*sparkle;
        if(code==69.||code==785.) col*=.24;
        alpha*=(1.-smoothstep(.21*(1.-b),1.,r));
      `),!n&&t.blizzardMist&&J(95,5.3,1.4,"pInfo.w*=.66;");return}let zt=y;!n&&!Q&&!b&&B("landing impacts",3,760*ft,1,1,mt+`
      float age2=age/.43;
      if(age2>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
      p.xz=ground*.59+q*(.026+.30*age2);
      p.y=.057;
      pInfo=vec4(age2,b,f,.71*life(age2));
    `,`
      float d=length(q)-.7;
      float rim=exp(-132.*d*d)+.53*exp(-136.*(d+.23)*(d+.23));
      col=mix(tint*.23,light,.71);
      alpha*=rim*(.45+.49*q.y);
    `),y=zt,B("wind-driven rain",9,Q?1:U*ft,1,1,mt+`
      float z=age;
      if(j<floor(2200.*coverage*mix(1.,.41,extra)+.5))ground*=.59;
      p.xz=ground+gust*(age-1.)/speed;
      p.y=11.*(1.-age)+.012;
      if(extra>.5&&code==642.){p.xz*=.17;p.y*=.54;}
      velocity=vec3(gust.x,-11.*speed,gust.y);
      float strength=.48+.51*f;
      float w=.0044+.0048*e;
      float l=.062+.17*f;
      ${t.drizzleRain?"l*=.48;strength*=.62;":""}
      ${t.needleRain?"l*=2.6;w*=2.4;":""}
      ${rt?`
        z=min(1.,age/.73);p.y=10.*(1.-z)+.025;
        if(age>.73){
          float rebound=(age-.73)/.27;
          p.y+=bell(rebound)*(.14+.69*c);
          p.xz+=polar(a*tau)*rebound*.37;
        }
        w=(code==61.?.043:.019)*(.61+f);l=w*(1.+step(.73,age)*.19);
        if(code==492.)l*=5.;
      `:""}
      ${Q?`
        age=fract(t);
        p.xz=gust*.054*(age-1.);p.y=5.1*(1.-age*age)+.04;
        w=.054;l=.064+.1*age;
      `:""}
      size=vec2(w,l);
      pInfo=vec4(age,b,c,strength*smoothstep(.0,.08,age));
    `,rt||Q?m:`
      float d=abs(q.x+.08*(1.-q.y*q.y));
      float w=sat(1.2-d*1.7);
      float trail=(1.-q.y*q.y)*(.63+.36*q.y);
      col=mix(tint*.54,light,.42+.45*pInfo.y);
      col=mix(col,tint*1.7+light*pInfo.z,hot);
      alpha*=w*trail*.81;
    `),!n&&!b&&(y=zt,Q&&ht(1,2.9,"age=fract(t);radius=.12+age*2.65;"),B("rebounding spray",7,Q?156:2200*ft,1,1,mt+`
        float z=age/.24;
        ${Q?"z=fract(t-.12*a)/.43;ground=vec2(0.);":""}
        vec2 bounce=polar(b*32.)*(.06+c*.18);
        p.xz=ground*.59+bounce*z;
        p.y=.032+bell(z)*(.028+.19*e);
        velocity=vec3(bounce.x,.34*(.5-z),bounce.y);
        size=vec2(.006+.004*d,.014+.021*f)*${Q?"1.8":"1."};
        pInfo.w=life(z)*.86;
      `,m)),!n&&t.lensRain&&B("lens refraction",12,73,1,1,`
        float z=fract(a+t*(.086+.12*b));
        vec4 lens=vec4((vec2(b,1.-z)-.5)*vec2(2.55,1.66)+.014*polar(t*1.6+c),-2.,1.);
        p=(inverse(modelViewMatrix)*lens).xyz;
        size=vec2(.027,.041)*(.34+c);
        pInfo.w=life(z);
      `,`
        float r=length(q);
        col=light*(.28+1.3*exp(-20.*dot(q-vec2(-.12,-.52),q-vec2(-.12,-.52))));
        alpha*=.63*exp(-60.*(r-.69)*(r-.69))+.08*edge(r,.65);
      `)}function E(G,rt){B("basalt and river stones",0,[80,64,49,32][D],26,18,`
      const float W=${G.toFixed(3)},H=${rt.toFixed(3)};
      float side=mod(j,2.)<.5?-1.:1.;
      vec3 center,extent;
      if(j<1.){
        center=vec3(0.,H*.44,-1.92);
        extent=vec3(W*1.14,H*.54,1.21);
      }else if(j<9.){
        float row=floor((j-1.)*.5);
        float h=H*(1.019-.173*row+.117*c-.084*sin(a*7.+row));
        center=vec3(side*(W*(.89+.12*a)+.46+.47*row),h*.43,-1.45+.53*row);
        extent=vec3(.59+.33*d,h*.58,1.18+.41*e);
      }else if(j<19.){
        center=vec3((a-.5)*W*1.9,H*(.14+.59*b),-.72);
        extent=vec3(.48+.45*c,.32+.77*d,.23+.41*e);
        if(code==155.&&j<13.){
          center=vec3(side*.81,2.23,-.33);extent=vec3(1.13,.77,1.11);
        }
      }else if(j<31.){
        float offset=floor((j-19.)*.5)*.51;
        center=vec3(side*(W+.83+1.33*a),.12+.36*d,-.48+offset);
        extent=vec3(.58+c*.69,.47+b*.86,.57+e*.72);
      }else{
        float bank=a*2.7;
        center=vec3(side*(W+.14+bank),.14*e,1.34+.5*bank+2.01*(b-.5));
        extent=vec3(.14+c*.53,.12+b*.31,.22+d*.36);
      }
      float angle=tau*u,latitude=q.y*1.570796;
      vec3 local=vec3(cos(angle)*cos(latitude),sin(latitude),sin(angle)*cos(latitude));
      // Rounded edges on slate strata, independent of the time sample.
      local=sign(local)*pow(abs(local),vec3(.56+.19*c,.49,.59));
      float splits=V(local.xy*vec2(2.4,4.)+local.z+vec2(j*21.1,a));
      float flake=N(local.yx*vec2(19.,3.7)+local.z+f*62.);
      local*=.97+.19*(splits-.5)+.058*(flake-.5);
      local.x+=local.y*(.24*d-.12);
      local.y+=local.x*(.13*e-.08);
      p=center+local*extent;
      pInfo=vec4(local.y,j,splits,1.);
    `,`
      vec3 normal=facet(vec3(0.));
      vec2 uv=vec2(vWorld.x+vWorld.z*.53,vWorld.y-.17*vWorld.x+.14*vWorld.z);
      uv+=.16*vec2(FB(uv*1.73+8.1),FB(uv*1.92+74.9));
      float rock=V(uv*vec2(3.2,5.9)+pInfo.y*2.1);
      float strata=FB(uv*vec2(6.7,22.4)+rock*1.2);
      float grit=N(uv*vec2(31.,46.));
      float chisel=smoothstep(.22,.74,rock*.56+grit*.17+strata*.27);
      float up=sat(normal.y*.78+.32);
      float moss=smoothstep(.53,.81,rock+.32*up-.09*abs(vWorld.y))*(1.-hot);
      float direct=sat(dot(normal,normalize(vec3(-.64,.57,.53))));
      float ao=smoothstep(-.06,.86,vWorld.y)*(.63+.37*sat(pInfo.x+.37));
      vec3 slate=mix(vec3(.016,.023,.032),vec3(.15,.16,.17),chisel*(.43+.4*strata));
      slate=mix(slate,vec3(.031,.047,.029),moss);
      vec3 eye=normalize(cameraPosition-vWorld);
      vec3 halfV=normalize(eye+vec3(-.47,.72,.54));
      float sheen=pow(sat(dot(normal,halfV)),19.)*strata*.15;
      float shadow=.49+.47*smoothstep(.22,.91,pInfo.z);
      float wet=sat(1.4-abs(vWorld.x)*.34);
      col=(slate*(.29+direct*.6+.56*up)+sheen*wet)*sunColor*(.29+.79*ao)*shadow;
      col+=wet*tint*.014*(.34+strata)+hot*wet*tint*.18;
      col+=pearl()*.013*smoothstep(.49,.91,grit)*up*up*(.21+strata);
      col+=hot*mix(tint,light,.41)*.32*wet*exp(-48.*abs(strata+.37*rock-.94));
    `,"",!0)}function O(){let G=t.cascadeWidth??1.88,rt=t.shortCascade?3.82:4.83,Q=G<.48,U=!n&&!!t.mountainFalls;U&&E(G,rt);let ft=G.toFixed(3),mt=rt.toFixed(3),zt=`
      vec3 sheet(float u,float f,float offset,float t){
        float x=u*${ft};
        float edgeNoise=.07*sin(x*7.+t*.75)+.034*sin(x*16.-t);
        float y=${mt}*(1.-f*f)+edgeNoise*(1.-f);
        float dist=f*(.93+.26*sin(x*4.8+.42*t))+.19*f*f;
        float speed=sin(x*15.+t*.42)+.48*cos(28.*x+.9*t);
        vec2 lateral=vec2(x,-.61+dist+speed*.039+offset);
        lateral+=f*f*(vec2(.09*sin(x*4.+t),speed*.085)*detail+breeze*.068);
        ${U?`
          // A shallow headrace turns into an accelerating fall. Most flow
          // enters at the centre, then splits around protruding shale.
          float lip=smoothstep(.0,.24,f);
          float forks=.67*sin(x*3.47)+.32*sin(x*6.37+1.64);
          float shift=-.29+.25*forks;
          lateral.x=x*(.88+.27*f*f)+shift*(1.-.84*f)+.17*forks*f;
          lateral.x+=breeze.x*.052*f*f+.037*speed*f*detail;
          lateral.y=-1.42+1.41*lip+1.03*f+.27*forks+.11*speed+offset;
          lateral.y+=breeze.y*.056*f*f+detail*.082*sin(x*9.+f*12.-t*3.);
          y=${mt}*(1.-f*f)+(.17*forks+edgeNoise)*(1.-f);
          if(code==155.){
            lateral.y+=.36*smoothstep(.45,.65,f);
            lateral.x+=.38* sin(2.91*x)*smoothstep(.52,.78,f);
          }
        `:""}
        if(code==179.)lateral=polar(u*3.14159)*(1.3+dist*.43+offset);
        return vec3(lateral.x,y,lateral.y);
      }`;g(Math.max(G+1.85,2.85),.84),B("turbulent curtain",5,D===3?1:2,Q?26:96,54,`
      float x=q.x;
      float z=1.-v;
      p=sheet(x,z,j*.085,t);
      vec2 m=vec2(x*${ft}*4.+j*4.,(z-t*.75)*4.);
      float bulge=V(m);
      p.z+=(bulge-.5)*(.17+.18*z);
      p.x+=(FB(m+19.)-.5)*.11*z;
      p.y+=.065*(bulge-.5);
      flow=vec2(x*${ft},z);
      pInfo=vec4(u,z,j,1.);
    `,`
      float z=pInfo.y;
      float x=flow.x+6.8*pInfo.z;
      float now=z-t*.80;
      vec2 base=vec2(x*4.4,now*2.7);
      float chop=FB(base+vec2(.0,.27*t));
      float warp=(FB(base*.62)-.5)*(.108+.254*z*z)*detail;
      float stream=x+warp;
      float lush=V(vec2(stream*8.6,now*2.3));
      float threads=FB(vec2(stream*37.,now*3.8));
      float silk=N(vec2(stream*117.,now*6.));
      float column=V(vec2(stream*3.6,.47*t+z*2.));
      float current=FB(vec2(stream*10.,now*11.));
      float foam=smoothstep(.22,.77,.44*threads+.14*silk+.24*lush+.18*current+.27*z*z*z-.16);
      float reflectance=.47*threads+.23*silk+.3*lush;
      vec3 normal=facet(vec3((threads-.5)*1.6,(silk-.5)*.3,(chop-.5)*.6));
      float impact=smoothstep(.77,1.,z+warp*.18);
      float net=suds(vec2(stream*12.,now*19.),foam*.76+impact*.31);
      col=material(normal,1.-column,net,reflectance);
      col*=.52+.71*chop+.39*lush;
      col+=pearl()*.25*pow(sat(threads+.09*silk),4.);
      float outline=abs(q.x)+.28*(lush-.46)+z*.15*(chop-.5);
      float band=smoothstep(.21,.57,column*.68+.32*threads);
      alpha*=band*(1.-smoothstep(.76,1.,outline))*smoothstep(.0,.155,z+warp*.37);
      alpha*=.81+.16*foam;
      ${U?`
        float split=abs(q.x+.12*sin(5.*q.x+.22*t)-.066*warp);
        float lip=.22+.12*sin(q.x*4.+.3)+.082*(chop-.5);
        float core=(1.-smoothstep(.53,.91,split-.27*z*z+.14*(lush-.5)));
        float inlet=smoothstep(.015,.19,z+lip*.22+warp*.13);
        float cleft=sin(flow.x*8.15+1.7*warp)+.59*cos(flow.x*12.3+.39*t);
        float thin=smoothstep(-1.28,-.43,cleft+.55*(lush-.5)+z*z*.64);
        float wisps=smoothstep(.27,.73,lush*.49+threads*.31+chop*.2);
        float plume=smoothstep(.48,.97,z+.35*(current-.54));
        float crown=(1.-smoothstep(.02,.17,abs(z-lip)))*wisps;
        float scatter=.27*wisps+.23*crown+.27*plume+.095*silk;
        alpha*=inlet*core*(.075+.92*thin)*(.79+.33*plume);
        col*=vec3(.87,.86,.81)*(.65+.53*wisps);
        col+=pearl()*scatter*mix(.12,.43,smoothstep(.25,.68,column))*(1.-hot);
      `:""}
    `,zt),B("accelerating spray",6,(Q?970:3900)*s,1,1,`
      float z=fract(a+t*(.72+.29*c));
      float x=(b-.5)*2.;
      p=sheet(x,z,.13+(d-.5)*(.28+z*z*.81),t);
      p.x+=.45*(e-.5)*z*z;
      p.y+=.086*(b-.5);
      float radius=(.003+.011*f*f);
      velocity=vec3(.18*breeze.x*z,-.24-8.*z,1.+.18*breeze.y);
      size=vec2(radius,.021+.11*z*(.37+f));
      pInfo=vec4(z,c,b,life(z)*(.22+.58*e));
      ${U?`
        float jet=(.46+.54*smoothstep(-1.24,.33,sin(x*8.15)+.43*cos(x*12.3)));
        pInfo.w*=jet*(1.-smoothstep(.6,.98,abs(x)-z*z*.19))*smoothstep(.05,.34,z);
        size.y*=.59;
      `:""}
    `,`
      float w=exp(-4.3*q.x*q.x)*max(0.,1.-q.y*q.y);
      col=mix(pearl()*.62,light,.53+.27*pInfo.y);
      alpha*=w;
    `,zt),B("impact jets",7,(Q?800:2050)*s,1,1,`
      float age=fract(a+t*(.96+.83*d));
      vec2 dir0=polar(b*tau*7.);
      float depth=(.61+2.*f)*age;
      p=sheet(c*1.98-.99,1.,.04,t);
      p.xz+=dir0*depth*.68+age*age*breeze*.1;
      p.y=.077+bell(age)*(.14+.94*e*e);
      velocity=vec3(dir0.x,(1.-2.*age)*e*4.,dir0.y);
      size=vec2(.005+.013*b*b,.009+.04*abs(1.-2.*age)*e);
      pInfo.w=.92*life(age);
    `,m,zt),U&&(B("foam undercut",6,1,71,27,`
        p=sheet(q.x,1.,.04,t);
        p.z+=q.y*1.19;
        vec2 p0=vec2(p.x*3.2,p.z*4.8-t*2.2);
        float billow=V(p0);
        p.y=.078+bell(v)*bell(u)*(.14+.53*billow);
        flow=p0;
      `,`
        float fluff=V(flow*1.36);
        float fleck=FB(flow*4.72+fluff);
        float mask=length(q*vec2(.93,1.03))+.16*(fleck-.5);
        col=mix(material(facet(vec3(fluff-.5,.02,fleck-.5)),.31,.54,fluff),pearl(),.38*fleck);
        alpha*=smoothstep(.17,.71,.55*fluff+.45*fleck)*(1.-smoothstep(.54,.96,mask));
      `,zt),J(36,.69,1.73,"p.z+=1.46;p.x+=(a-.5)*"+(G*1.49).toFixed(3)+";pInfo.w*=.51;"),J(24,.37,1.14,"p.z+=.79;p.x+=(a-.5)*"+(G*1.81).toFixed(3)+";p.y+=1.17+1.31*d;pInfo.w*=.23;"),J(17,.53,.54,"p.y+="+rt.toFixed(3)+"-.25;p.x+=(a-.5)*"+(G*1.24).toFixed(3)+";pInfo.w*=.21;")),J(Q?21:53,.87,1.3,"p.z+=.59;p.x+=(a-.5)*"+(G*1.6).toFixed(3)+";")}function k(){let G=!!t.gardenFountain,rt=!!t.lowFountain,Q=G?2.27:rt?1.42:1.22,U=rt?2.27:G?3.77:4.59,ft=G?10:17,mt=`
      vec3 pour(float index,float z,float dispersion,float scale,float t){
        float angle=index*tau;
        float phase=index*13.+t*1.91;
        vec2 dir=polar(angle+t*.055);
        float gain=.73+.18*cos(index*31.4)+.09*sin(phase);
        float peak=${U.toFixed(3)}*gain*scale;
        if(index<.001)peak=${U.toFixed(3)}+.19*cos(2.7*t);
        float reach=index<.001?.06:${Q.toFixed(3)}*(1.+.13*cos(3.*phase*.11));
        float scatter=.27*dispersion*z;
        vec2 lateral=dir*(reach*(.041+z)+scatter)+breeze*z*z*.107;
        float ch=sin(z*22.-t*9.+index*32.)*.48+.26*cos(index*77.+z*28.-t*16.);
        float distortion=.054*ch*detail;
        lateral+=vec2(distortion,.037*sin(phase-19.*z));
        if(code==172.)lateral.x+=z*1.34;
        if(code==200.)peak*=1.32;
        float y=.051+bell(z)*peak;
        if(code==200.)y=z*peak*1.48;
        return vec3(lateral.x,y,lateral.y);
      }`;g(3.43,.9),B("refractive jets",4,ft,D<2?11:7,96,`
      float row=j/${ft.toFixed(2)};
      float age=v;
      p=pour(row,age,0.,1.,t);
      vec3 forward=normalize(pour(row,age+.002,0.,1.,t)-pour(row,age-.002,0.,1.,t)+1.e-6);
      vec3 side=normalize(cross(forward,vec3(.413,.021,.904)));
      vec3 up=cross(forward,side);
      float arc=u*tau;
      float w=(j<.5?.083:.048)*(1.-.41*v);
      float scatter=(N(vec2(sin(arc)*5.+row*82.,(age-t*.67)*22.))-.5)*.37;
      p+=(side*cos(arc)+up*sin(arc))*w*(1.+scatter+.56*bell(age));
      flow=vec2(u,age-t*.67);
      pInfo=vec4(row,age,scatter,1.);
    `,`
      float age=pInfo.y;
      float n=FB(flow*vec2(4.,33.));
      float fine=N(flow*vec2(18.,111.));
      vec3 normal=facet(vec3(n-.5,fine-.5,.12)*.77);
      float foam=smoothstep(.42,.79,.66*n+.25*fine+.23*age);
      col=material(normal,.24+.19*n,suds(flow*vec2(4.,54.),foam*.72),n);
      alpha*=.77*smoothstep(.0,.23,n-.5*age*age+.2);
    `,mt),B("ballistic beads",7,(G?4400:6500)*s,1,1,`
      float row=floor(b*${ft.toFixed(2)})/${ft.toFixed(2)};
      float age=fract(a+t*(.46+.33*c));
      float dispersion=(f-.5)*3.;
      float scale=.93+.14*e;
      if(d<.28){row=c;dispersion*=2.6;scale=.18+.86*e;}
      p=pour(row,age,dispersion,scale,t);
      p.xz+=polar(d*tau)*(.017+.28*c*bell(age)*detail);
      vec3 next=pour(row,age+.002,dispersion,scale,t);
      vec3 prev=pour(row,age,dispersion,scale,t);
      velocity=(next-prev)*500.;
      float width=.004+.012*c*c;
      size=vec2(width,width+.006*length(velocity)*f);
      pInfo=vec4(age,d,e,life(age)*(.39+.61*e));
    `,m,mt),t.reverseGravityFountain||B("jet landing",8,1280*s,1,1,`
        float row=floor(b*${ft.toFixed(2)})/${ft.toFixed(2)};
        float age=fract(a+t*(1.9+.74*e));
        vec2 lateral=polar(f*tau);
        p=pour(row,1.,.0,1.,t);
        p.xz+=lateral*(.035+age*(.12+.35*d))+breeze*.033*age;
        p.y+=bell(age)*(.044+.28*c*c);
        velocity=vec3(lateral.x,1.32*(1.-2.*age),lateral.y);
        size=vec2(.004+.008*d,.007+.015*abs(1.-2.*age)*e);
        pInfo.w=.78*life(age);
      `,m,mt),J(49,1.16,1.25,"p.y+=.63*bell(age);pInfo.w*=.67;")}function it(){let G=!!t.slashSplash,rt=!!t.highSplash,Q=!!t.claySplash,U=!!t.viscousSplash,ft=rt?4.21:G?1.03:t.lowSplash?1.84:2.73,mt=`
      float cycle(float t){return phaseClock;}
      float ridge(float g){
        return .46+.14*sin(9.*g+1.8)+.18*cos(14.*g)+.11*sin(23.*g+3.)+.067*cos(g*31.);
      }
      vec3 arc(float g,float z,float k,float f,float t){
        float peak=${ft.toFixed(3)}*(.36+.5*k+.14*sin(g*11.+2.7));
        float r=.17+(1.42+1.66*f)*z;
        // Slender lobes retain their momentum as the surrounding film drains.
        float lobe=pow(sat(.48+.48*cos(g*${rt?"6.":"5."}+.3*sin(7.*g)+azimuth)),4.);
        float broken=.11*sin(13.*g+2.)+.071*cos(17.*g+1.);
        peak*=.63+.71*lobe+.23*k+broken;
        r*=1.+.47*lobe+.34*broken+.13*sin(g*3.)+.26*bell(z);
        ${Q?"r*=1.24;peak*=1.18;":""}
        vec2 lateral=polar(g)*r+z*z*breeze*.104;
        float y=.051+bell(z)*peak;
        ${G?"lateral.x+=2.2*z-1.; lateral.y*=.32; y+=1.38*(1.-z);":""}
        if(code==4.)lateral+=z*vec2(.72,.19);
        if(code==6.)lateral+=z*vec2(1.09,-.64);
        if(code==162.)lateral.x+=.66*z;
        if(code==606.)y+=1.2*(1.-z);
        return vec3(lateral.x,y,lateral.y);
      }`;g(3.43,G?.46:Q?.92:.81),!n&&!G&&!U&&ht(3,3.54,"age=sat((phaseClock-.31*i)*1.18);radius=.08+age*3.89;"),B("impact crown",5,1,198,26,`
      float age=cycle(t);
      float g=u*tau;
      float burst=ridge(g);
      float z=age*(.91+.14*burst);
      p=arc(g,z,burst,.52+.2*cos(g*8.),t);
      float uplift=.091*sin(g*5.+v*9.-t*3.)+.08*(N(vec2(p.x*5.,v*7.-t*3.))-.5);
      p.y=.068+(p.y-.068)*(v+.083*bell(v))+uplift*v;
      p.xz*=.56+.51*v-.119*bell(v)+.072*sin(g*17.+v*4.);
      p.xz+=polar(g)*(.14*sin(v*1.81)+.13*cos(v*5.7+3.2*burst))*bell(age);
      p.xz+=polar(g)*.042*sin(37.*g+v*5.)*detail;
      pInfo=vec4(age,v,burst,life(age)*(1.-smoothstep(.41,.78,age)));
      flow=vec2(u*46.,v*3.-t*3.);
    `,`
      float n=FB(flow);
      float f=V(flow*2.7);
      float r=smoothstep(.86,1.,pInfo.y);
      float stress=n*.66+.34*f+.1*r-.23*pInfo.x*pInfo.y;
      float holes=smoothstep(.241,.391,stress);
      float tear=1.-smoothstep(.006,.061,abs(stress-.32));
      float rib=pow(sat(.47+.57*cos(flow.x*3.23+n*3.41)),6.);
      float froth=suds(flow*vec2(1.34,4.15)+n,.49*r+.53*tear+.19*rib+.24*smoothstep(.51,.76,n));
      vec3 normal=facet(vec3(n-.5,f-.5,(n-f))*.85);
      col=material(normal,.18+.39*rib,froth,n);
      col+=pearl()*(.13*tear+.24*r+.33*pow(sat(rib*f),3.));
      float air=smoothstep(.01,.13,1.-pInfo.y+.16*(n-.37));
      alpha*=holes*(.47+.47*air);
      ${U?`
        col=mix(deep*.61,tint*.86,sat(n*.64+.42*r+.31*tear));
        col+=light*.43*(.28*tear+.19*r+.73*pow(sat(rib*f),3.));
      `:`
        float sheen=pow(sat(.47+.54*sin(13.*f+flow.x*.82)),9.);
        col+=pearl()*(.28*sheen*r+.41*tear+.19*sheen*rib);
      `}
    `,mt),B("fragmentation",6,Math.round(63*s),1,30,`
      float g=tau*b;
      float age=cycle(t);
      float z=sat(age*(.82+.65*f)-v*(.18+.24*e));
      p=arc(g,z,d,c,t);
      vec3 dv=arc(g,z+.003,d,c,t)-p;
      vec3 tangent=normalize(cross(dv,vec3(.01,.01,1.))+.00001);
      p+=tangent*q.x*(.014+.068*e)*bell(v)*(1.12-age);
      flow=vec2(v*7.,c*57.);
      pInfo=vec4(age,v,f,life(z)*(.47+.46*d)*fadeOut(age));
    `,`
      float n=FB(flow-vec2(t*6.,0.));
      col=material(facet(vec3(n-.5,.2,.11)),.35,.2+.65*n,n);
      alpha*=sat(1.-abs(q.x)*.91)*smoothstep(.16,.58,n+.15-pInfo.x*.46);
      ${U?"col=mix(deep*.34,tint*.85,n)+light*.24*pow(n,5.);":""}
    `,mt),!n&&!G&&!U&&D<3&&B("cavity rebound",6,1,29,25,`
      float z=sat((cycle(t)-.19)*1.51);
      float g=u*tau;
      float rise=bell(z);
      float column=${(ft*.72).toFixed(3)}*rise;
      float radius=(.16+.63*pow(1.-v,3.)+.12*v*v)*(.81+.19*sin(7.*g+v*5.-t*3.));
      float jet=N(vec2(5.*cos(g)+v*3.,v*12.-z*8.));
      p.xz=polar(g)*radius*(.37+.63*rise)+breeze*.087*v*v*z;
      p.y=.054+v*column*(.96+.12*ridge(g))+.16*v*(jet-.5);
      flow=vec2(u*19.,v*8.-z*8.);
      pInfo=vec4(z,v,jet,life(z));
    `,`
      float stream=V(flow);
      float top=smoothstep(.68,1.,pInfo.y);
      float crack=smoothstep(.12,.43,stream+.14*(1.-top)-.16*pInfo.x);
      float foam=suds(flow*1.63,.18+.41*top+.28*(1.-crack));
      col=material(facet(vec3(stream-.5,pInfo.z-.5,.04)),.34,foam,stream);
      alpha*=crack*.89;
    `,mt),Q&&B("clay flecks",8,472*s,1,1,`
        float z=sat((cycle(t)-.23*a)*(.96+.76*e));
        float landed=smoothstep(.961,1.,z);
        p=arc(tau*b,z,.39+.8*d,c,t);
        velocity=arc(tau*b,z+.011,.39+.8*d,c,t)-p;
        p.xz+=vec2(.28*(f-.5),.44*(e-.5));
        p.y+=.12*bell(z)*sin(f*tau);
        float w=.017+.073*f*f;
        size=vec2(w*(1.+.87*landed),w*(1.+.62*c-.71*landed));
        velocity=mix(velocity,vec3(0.,1.,0.),landed);
        pInfo=vec4(z,d,f,smoothstep(.0,.13,z)*fadeOut(cycle(t)));
      `,`
        float theta=atan(q.y,q.x+.0001)+pInfo.x*11.+pInfo.y*6.;
        float d=length(q)-.71+.091*sin(theta*5.)+.056*cos(theta*3.);
        float aa=clamp(fwidth(d)*.68,.041,.49);
        float roll=exp(-19.*dot(q-vec2(-.19,.34),q-vec2(-.19,.34)));
        col=mix(deep*.37,tint*.91,sat(.44+.51*q.y+.27*pInfo.y))+.51*roll*light;
        alpha*=1.-smoothstep(-aa,aa,d);
      `,mt);let zt=y;if(B("separating droplets",8,(G?1240:3600)*s,1,1,`
      float age=cycle(t);
      float z=(age-a*.21)*(.91+.72*e);
      float g=b*tau;
      p=arc(g,z,d,c,t);
      velocity=(arc(g,z+.001,d,c,t)-p)*1000.;
      p+=vec3(c-.5,e-.5,f-.5)*(.051+.14*z);
      float w=.0041+.021*pow(f,4.)+.015*pow(f,22.);
      p.xz+=breeze*.053*z*z;
      size=vec2(w,w+.0036*length(velocity)*b);
      pInfo=vec4(z,c,b,life(z)*fadeOut(age)*(.49+.51*f));
    `,m+(U?"col=mix(deep*.47,tint, .36+.42*pInfo.y)+light*(gleam*.53+.21*rim);":""),mt),_&&!G&&!n&&!U){let kt=y;y=zt,B("droplet wakes",7,168*s,1,1,`
        float z=(cycle(t)-a*.21)*(.91+.72*e);
        float flight=(z-1.)*3.7;
        if(flight<=0.||flight>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
        p=arc(b*tau,1.,d,c,t);
        p.xz+=vec2(c-.5,f-.5)*.191+breeze*.053;
        p.xz+=q*(.043+.36*flight);
        p.y=.078;
        pInfo=vec4(flight,b,c,.87*life(flight)*fadeOut(cycle(t)));
      `,`
        float d=length(q)-.75;
        float ring=exp(-116.*d*d)+.38*exp(-86.*(d+.3)*(d+.3));
        col=mix(tint*.16,pearl(),sat(.54+q.y*.63))*sunColor;
        alpha*=ring;
      `,mt),y=kt}!G&&!U&&J(32,1.4,1.31,"pInfo.w*=life(phaseClock)*smoothstep(.075,.29,phaseClock);")}function L(){let G=!!t.riverWave||!!t.magmaRiver,rt=!!t.epicWave,Q=G?.17:rt?3.5:t.waveHeight??2.47,U=G?2.36:3.98,ft=`
      vec3 sea(float x,float s,float t) {
        float height=${Q.toFixed(3)};
        float rise=smoothstep(.11,.84,s);
        float shape=.91+.065*cos(x*2.47-.53*t)+.043*sin(x*5.2+t*1.1);
        float ridge=smoothstep(.69,1.,s);
        float chop=N(vec2(x*4.3,s*13.-1.4*t))-.5;
        float curl=sin(clamp((s-.58)*7.5,0.,3.15));
        // The plunging lip crosses x=0 on phase .68. Its front travels
        // from the negative bank to the positive bank across one cycle.
        float phase=fract(phaseClock-.037*x+1.);
        float swell=.765+.235*cos(tau*(phase-.49));
        float plunge=smoothstep(.49,.68,phase)*(1.-smoothstep(.68,.95,phase));
        float bend=.07*sin(t+x*3.)+.047*cos(t*1.4-x*5.);
        float z=3.72-5.02*s+ridge*2.77+swell*.38+chop*.16*ridge;
        float falls=.18+.807*plunge;
        z+=rise*(.42*sin(tau*(phase-.38))+.62*plunge);
        float face=height*shape*swell*rise*(.56+.51*curl);
        float bank=1.-smoothstep(.46,1.04,abs(x)/${U.toFixed(3)});
        float y=.049+bank*face*(1.-falls*smoothstep(.81,.985,s));
        y+=.13*rise*chop*detail+.054*sin(20.*s-2.7*t)*smoothstep(.0,.3,s);
        z+=bend*rise+sin(x*1.46+t)*.36;
        ${G?`
          z=(.5-s)*7.6;
          y=.11+.035*sin(s*36.-t*3.)+.1*chop+.027*cos(x*5.+t);
          x+=.33*sin(t*.4+z*.76);
        `:""}
        vec2 shear=breeze*(.118*ridge*ridge+.017*rise);
        x+=shear.x;
        z+=shear.y;
        y+=ridge*.054*detail*sin(8.7*x-2.6*t+.6*chop);
        if(code==198.) {x=sign(x)*(.72+abs(x)*.95); y+=1.33*exp(-abs(x)*.91);}
        return vec3(x,y,z);
      }`;g(4.36,.74),B("breaking crest",4,1,108,83,`
      p=sea(q.x*${U.toFixed(3)},v,t);
      flow=vec2(p.x*1.95,v*12.2-t*2.88);
      float front=fract(phaseClock-.037*p.x+1.);
      pInfo=vec4(v,q.x,smoothstep(.47,.68,front)*(1.-smoothstep(.68,.92,front)),1.);
    `,`
      float s=pInfo.x;
      float warp=FB(flow*.53+1.);
      vec2 m=flow+vec2(warp-.5,.11)*.69-breeze*t*.029;
      float n=V(m*2.4);
      float wash=V(m*4.6+warp*2.);
      float micro=N(m*29.3);
      float fine=FB(m*12.7-warp);
      vec2 ripple=vec2(n-.51,wash-.5)*.51+(fine-.5)*.18;
      vec3 normal=facet(vec3(ripple.x,(fine-.5)*.18,ripple.y));
      float white=V(m*1.84+wash);
      float line=smoothstep(.76,.97,s+(wash-.51)*.34);
      float fold=smoothstep(.61,.76,s+.22*warp);
      float broken=smoothstep(.42,.69,n*.38+wash*.38+fine*.18+micro*.06);
      float foam=sat(.87*line+.41*broken+smoothstep(.61,.79,white+(n-.45)*.26)+.24*fold-.27);
      ${G?"foam=.75*broken+smoothstep(.62,.84,white);":""}
      float ledge=abs(s-.823+.041*(n-.5)+.063*(wash-.5));
      float crest=(1.-smoothstep(.004,.053,ledge))*(.38+.51*fine);
      float sheet=suds(vec2(m.x*8.,m.y*3.67)+ripple+vec2(.18,-.21)*t,foam*.74+crest*.45+.29*pInfo.z*line);
      col=material(normal,.58-.33*n+.32*(1.-s),sheet,.37*n+.44*wash+.19*micro);
      col*=.57+.59*white;
      if(clearWater>.5){
        float depth=smoothstep(.1,.77,s);
        vec3 shallow=vec3(.024,.146,.168)*(.46+1.01*wash);
        col=mix(col,shallow,(1.-foam)*.42*depth);
        col+=pearl()*.095*pow(sat(.66+wash-.41*micro),5.)*foam;
      }
      col+=tint*.18*smoothstep(.54,.74,white)*fold;
      float mask=abs(pInfo.y)+.24*(warp-.5)+.1*(n-.5);
      alpha*=smoothstep(.0,.16,s)*smoothstep(.0,.055,1.-s+(wash-.5)*.09)*(1.-smoothstep(.64,1.,mask));
      alpha*=.89+.08*foam;
    `,ft),B("wind-borne spindrift",7,(G?1100:4100)*s,1,1,`
      float z=fract(a+t*(.81+.69*e));
      float x=(b-.5)*${(U*1.73).toFixed(3)};
      float s=${G?".08+.87*c":".73+.13*c"};
      p=sea(x,s,t);
      p.z+=z*(.13+1.25*d);
      p.xz+=z*z*breeze*.18+polar(c*tau)*z*.21;
      p.y+=bell(z)*(.074+${G?".16":".85"}*d)-z*z*${G?".06":"1.22"};
      velocity=vec3(.21*breeze.x*z,1.-2.*z,1.15*d);
      float w=.004+.012*f*f;
      size=vec2(w,w+.016*e);
      pInfo=vec4(z,d,e,life(z)*(1.-smoothstep(.3,.5,abs(b-.5))));
    `,m,ft),G||J(63,1.16,1.28,`
      float x=(a-.5)*5.8;
      float front=fract(phaseClock-.037*x+1.);
      float overturn=smoothstep(.47,.68,front)*(1.-smoothstep(.68,.93,front));
      p.x+=x;p.z+=1.65+.65*overturn;
      p.y+=.13+.28*overturn;pInfo.w*=.42+.91*overturn;`)}return(a==="rain"||a==="snow")&&et(a==="snow"),a==="waterfall"&&O(),a==="splash"&&it(),a==="fountain"&&k(),a==="wave"&&L(),a==="ripple"&&(n||g(3.48,.93),n&&t.sourceKind==="rain"?ht(137*s,.36,"origin=vec2(c-.5,d-.5)*7.1;force=.32;"):n&&t.sourceKind==="waterfall"?ht(17,1.6,"origin=vec2(2.42*(c-.5),.44+.4*b);force=.32;"):ht(n?3:6,n?2.62:3.47,n?"force=.43;":"age=fract(t*.61-i);radius=.069+age*3.75;force=.76;"),!n&&t.rippleRebound&&B("droplet rebound",7,465*s,1,1,`
        float z=fract(t*1.22-.061*b);
        vec2 off=polar(d*tau);
        p.xz=off*z*(.32+.81*b)+breeze*.014*z;
        p.y=.06+bell(z)*(.07+.51*c*c);
        velocity=vec3(off.x*.45,1.-2.*z,off.y*.45);
        size=vec2(.007+.009*e,.016+.018*f);
        pInfo.w=life(z);
      `,m)),(G,rt=0,Q=0)=>{$.seconds.value=G;let U=G/(t.duration||4);$.phaseClock.value=t.loop?U%1:Math.min(1,U),$.breeze.value.set(rt,Q)}}import*as xt from"three";function Ka(d,t){let{kind:a,seed:z=1,density:S=1,turbulence:Z=1,colors:F,mod:T=!1}=t,{sin:n,cos:e,PI:s,exp:D,sqrt:X,min:_,max:W,floor:y,pow:x}=Math,I=s*2,b=t.style==="natural",l=t.lod||0,M=l<2&&t.quality!=="eco",$=P=>_(1,W(0,P)),w=P=>$(P)**2*(3-2*$(P)),A=(P=z)=>ae(P),B=A(z^82455319),m=[],j=P=>({value:P}),J={low:j(new xt.Color(F[0])),tint:j(new xt.Color(F[1])),high:j(new xt.Color(F[2])),clockS:j(0),castS:j(0),breeze:j(new xt.Vector2),powerS:j(1),disorder:j(Z),fieldS:j(null),salt:j(B()*58),softS:j(+b)};function g(){if(J.fieldS.value)return;let P=new Uint8Array(256*256);for(let Y=0;Y<P.length;Y++)P[Y]=B()*256;let R=new xt.DataTexture(P,256,256,xt.RedFormat);R.minFilter=R.magFilter=xt.LinearFilter,R.wrapS=R.wrapT=xt.RepeatWrapping,R.needsUpdate=!0,J.fieldS.value=R}let ht=`
    uniform vec3 low,tint,high;
    uniform vec2 breeze;
    uniform float clockS,castS,powerS,disorder,salt,softS;
    const float tau=6.28318530718;
    varying vec2 q;
    varying vec3 dataS;
  `,et=`
    uniform sampler2D fieldS;
    float sample2(vec2 p){
      vec2 f=fract(p);
      return texture2D(fieldS,(floor(p)+.5+f*f*(3.-2.*f))/256.).r;
    }
    float sample3(vec3 p){
      float z=fract(p.z);
      vec2 q=p.xy+floor(p.z)*vec2(37.,113.);
      return mix(sample2(q),sample2(q+vec2(37.,113.)),z*z*(3.-2.*z));
    }
    float fb(vec2 p){
      mat2 m=mat2(1.69,1.25,-1.25,1.69);
      float v=.52*sample2(p);
      p=m*p+.73;v+=.26*sample2(p);
      ${M?`p=m*p+.47;v+=.13*sample2(p);
      p=m*p+.79;v+=.065*sample2(p);
      return v+.012;`:"return v*1.14+.052;"}
    }
    float clouds(vec3 x){
      const mat3 m=mat3(.00,.8,.6,-.8,.36,-.48,-.6,-.48,.64);
      float s=.51*sample3(x);x=m*x*2.08;
      s+=.265*sample3(x);x=m*x*2.11;
      ${M?"s+=.143*sample3(x);x=m*x*2.05;return s+.082*sample3(x);":"return s*1.18+.043;"}
    }
    float ridge(float x,float k){return exp(-abs(x)*k);}
  `,E=`
    void main(){
      q=position.xy;dataS=vec3(0.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,O=`
    void main(){
      q=position.xy;dataS=vec3(0.);
      vec4 mv=modelViewMatrix[3];
      mv.xy+=vec2(length(modelViewMatrix[0].xyz),length(modelViewMatrix[1].xyz))*position.xy;
      gl_Position=projectionMatrix*mv;
    }`;function k(P,R,Y,H,{order:at=4,add:Tt=!0,noisy:dt=!1,params:St={},attributes:Lt="",functions:Ct=""}={}){dt&&g();let Mt=Xt({uniforms:{...J,...St},transparent:!0,side:xt.DoubleSide,depthWrite:!1,forceSinglePass:!0,blending:Tt?xt.AdditiveBlending:xt.NormalBlending,chunks:["sat","turn"],vertex:ht+Lt+Y,fragment:ht+(dt?et:"")+Ct+`
        void main(){
          float t=clockS;
          vec3 col=tint;
          float alpha=1.;
          ${H}
          if(alpha<.001)discard;
          gl_FragColor=vec4(max(vec3(.0),col),sat(alpha));
        }`}),Bt=new xt.Mesh(R,Mt);return Bt.frustumCulled=!1,Bt.renderOrder=at,P.add(Bt),Bt}function it(P=d){let R=new xt.Group;return P.add(R),R}function L(P,R,Y,H,at=1,Tt=.25,dt=d){let St=k(dt,new xt.PlaneGeometry(2,2),O,`
      float r=length(q);
      float width=exp(-r*r*14.);
      float point=exp(-r*22.);
      float slitAA=max(.006,.43*fwidth(q.y));
      float flareS=exp(-abs(q.y)/slitAA-abs(q.x)*4.)*min(1.,.009/slitAA);
      float halo=exp(-abs(r-.21)*57.)*(.44+.42*sin(t*4.3+r*16.));
      float corona=exp(-r*4.8);
      float v=corona*.45+point*.8+(flareS*slit+halo*.12)*(1.-softS);
      col=mix(tint,high,sat(point*3.+flareS*.4))*(.36+1.15*width+point*3.);
      alpha=v*powerS*strength*(1.-smoothstep(.76,1.,r))*(1.-.49*softS);
    `,{order:8,params:{strength:j(at),slit:j(Tt)},functions:"uniform float strength,slit;"});return St.position.set(P,R,Y),St.scale.setScalar(H),St}function G(P=2.6,R=.65){let Y=k(d,new xt.PlaneGeometry(2,2),E,`
      float r=length(q),n=fb(q*9.+salt);
      float v=exp(-4.05*r)*(.63+.84*n)*(1.-smoothstep(.68,1.,r));
      col=mix(tint,high,exp(-r*7.))*(.53+v*1.9);
      alpha=v*powerS*strength;
      ${a==="bolt"&&!T?`
      float cycle=fract(clockS*3.85+${(z*.013).toFixed(6)});
      float d=r-.53*sqrt(cycle)+.046*(n-.5);
      float surge=ridge(d,101.)*(1.-cycle);
      float spokes=sin(atan(q.y,q.x+.0001)*15.+n*9.+cycle);
      float mark=exp(-abs(spokes)*19.)*ridge(d,4.1);
      alpha+=powerS*strength*(surge*.63+.32*mark);
      col+=high*(surge+.41*mark);`:""}
    `,{order:1,noisy:!0,params:{strength:j(R)},functions:"uniform float strength;"});return Y.rotation.x=-s/2,Y.position.y=.018,Y.scale.setScalar(P),Y}function rt(P,R,Y,H){let at=W(32,Math.round(Y*S*(T?.44:1))),Tt=new Float32Array(4*at);for(let Lt=0;Lt<Tt.length;Lt++)Tt[Lt]=B();let dt=me({count:at,attributes:{serial:[Tt,4]}}),St={gate:`
        float a=b*tau+clockS*(.27+c*.23)+u*u*1.74;
        float r=radius*(.37+1.53*pow(1.-u,2.)+.07*sin(8.*u+12.*c));
        vec2 o=vec2(cos(a),sin(a));
        center=vec3(o*r,(c-.5)*1.25*(1.-u)-u*.3);
        tangent=vec3(vec2(-o.y,o.x)*r*u*1.47-.95*o,0.);
        center.x+=breeze.x*.034*(1.-u);
        speed=.095+.47*d+.67*u;
      `,corona:`
        float a=b*tau+clockS*(.35+c*.31)+u*1.37;
        float y=c*2.-1.,rw=sqrt(max(.0,1.-y*y));
        float r=radius*(1.12+.18*d+.96*u*u);
        vec3 o=vec3(cos(a)*rw,y,sin(a)*rw);
        center=o*r;
        tangent=vec3(-o.z,.06,o.x)*2.1+o*u;
        speed=.27+.59*d;
        center.xz+=breeze*.043*u;
      `,pillar:`
        float a=b*tau+clockS*.43+u*1.7;
        float r=radius*(.13+.97*pow(c,2.));
        center=vec3(cos(a)*r,u*6.7,sin(a)*r);
        center.xz+=breeze*.096*u;
        tangent=vec3(-.2*r*sin(a),1.75,.2*r*cos(a));
        speed=.12+1.27*d;
      `,hit:`
        float a=b*tau;
        float f=1.-exp(-3.3*u);
        float r=radius*(.05+c*.96)*f;
        center=vec3(cos(a)*r,.01+4.*u*(1.-u)*(.09+1.3*d*d),sin(a)*r);
        center.xz+=breeze*.022*u;
        tangent=vec3(cos(a)*(.32+c),(.5-u)*3.,sin(a)*(.32+c));
        speed=.12+.81*c+2.6*(1.-f);
      `}[R];k(P,dt,`
      attribute vec4 serial;
      uniform float radius;
      void main(){
        float b=serial.x,c=serial.y,d=serial.z;
        float u=fract(serial.w+clockS*(.21+.53*d)*${R==="hit"?"1.95":"1."});
        vec3 center,tangent;
        float speed;
        ${St}
        vec4 mv=modelViewMatrix*vec4(center,1.);
        vec3 dir=mat3(modelViewMatrix)*tangent;
        vec2 x=normalize(dir.xy+vec2(.0001)),perp=vec2(-x.y,x.x);
        float s=max(.001,length(modelViewMatrix[0].xyz));
        float szR=fract(37.61*b+1.6*c+27.1*d);
        float size=(.0046+.0091*pow(szR,3.))*(1.-.19*softS);
        speed*=1.-.58*softS;
        mv.xy+=s*(position.x*x*size*(1.+speed*6.7)+position.y*perp*size);
        gl_Position=projectionMatrix*mv;
        q=position.xy;
        dataS=vec3(smoothstep(0.,.09,u)*(1.-smoothstep(.43,1.,u)),szR,d);
      }`,`
        vec2 st=q*vec2(1.,1.-.33*q.x);
        float core=exp(-dot(st,st)*8.6);
        float v=(.33*exp(-dot(q,q)*3.3)+.77*core)*(1.-smoothstep(.7,1.,length(q)));
        col=mix(tint,high,sat(.14+dataS.y+.37*v))*(.67+2.1*v);
        alpha=v*dataS.x*(.94+dataS.z)*powerS;
      `,{order:10,params:{radius:j(H)}})}function Q(P,R=d){let Y=P==="filaments"||P==="rim"||T,H=P==="filaments",at=P==="rim",Tt=P==="skip",dt=at?6:H?5:P==="fork"?3:1,St=at||H?l>1?16:32:l>1?64:128,Lt=Math.floor((Y?4:P==="fork"?8:18)*(.6+S*.51)*(b?.59:1)*(l>1?.49:1)),Ct=l>1?1:Y?2:b?3:4,Mt=dt*(St+1+Lt*(33+Ct*13)+12)*(M?2:1),Bt=new xt.BufferGeometry,qt=new Float32Array(Mt*6),At=new Float32Array(Mt*6),Jt=new Float32Array(Mt*8),Gt=Mt>32767?new Uint32Array(Mt*6):new Uint16Array(Mt*6),Le=[["position",qt,3],["axisL",At,3],["strengthL",Jt,4]];for(let[Et,Ut,r]of Le)Bt.setAttribute(Et,new xt.BufferAttribute(Ut,r).setUsage(xt.DynamicDrawUsage));Bt.setIndex(new xt.BufferAttribute(Gt,1).setUsage(xt.DynamicDrawUsage)),k(R,Bt,`
      attribute vec3 axisL;
      attribute vec4 strengthL;
      void main(){
        vec3 v=position;
        float z=salt+strengthL.w+clockS*11.;
        v.x+=disorder*.009*sin(z+v.y*6.1+v.x*3.2);
        v.z+=disorder*.014*cos(z+v.y*4.8);
        v.xz+=breeze*.022*max(v.y,0.);
        vec4 mv=modelViewMatrix*vec4(v,1.);
        vec2 tangent=normalize((mat3(modelViewMatrix)*axisL).xy+vec2(.0001));
        vec2 norm=vec2(-tangent.y,tangent.x);
        float spread=abs(strengthL.x);
        mv.xy+=norm*length(modelViewMatrix[0].xyz)*strengthL.x;
        gl_Position=projectionMatrix*mv;
        q=vec2(sign(strengthL.x),strengthL.y);
        dataS=vec3(spread,strengthL.z,strengthL.w);
      }`,`
        float aa=clamp(.065+.49*fwidth(q.x),.1,.61);
        float x=abs(q.x);
        float phaseT=q.y*67.-clockS*11.+dataS.z;
        float flicker=sin(phaseT)*.63+.37*cos(phaseT*2.37);
        float vein=abs(q.x-(.29+.082*flicker)*sin(q.y*13.+dataS.z));
        float peel=exp(-vein/(.027+.48*aa))*max(.0,flicker)*.47;
        float fil=exp(-x*16.);
        float glow=exp(-x*4.1);
        float head=exp(-x*x/(aa*aa));
        float v=(.30*glow+1.15*head+.26*fil+peel)*(1.-smoothstep(.78,1.,x));
        float kink=.87+.13*sin(q.y*13.+t*13.4+dataS.z);
        col=(tint*.9+high*.1)*(.68+glow*1.3)+mix(high,vec3(1.),.52)*(head*3.71+fil)+tint*peel*3.;
        alpha=v*dataS.y*kink*powerS*min(1.0,.62*sqrt(.18/aa)+.36);
      `,{order:8});let Me=-1,ne,ve,Nt,we=.48+.68*Z,ce=()=>Nt()*2-1,ke=(Et,Ut,r,p)=>{let c=new Array(r+1);c[0]=Et,c[r]=Ut;for(let i=r/2;i>=1;i/=2){for(let o=i;o<r;o+=i*2){let h=c[o-i],f=c[o+i];c[o]=[(h[0]+f[0])*.5+ce()*p,(h[1]+f[1])*.5+ce()*p*.72,(h[2]+f[2])*.5+ce()*p]}p*=.593}return c},qe=(Et,Ut,r,p,c)=>{let i=Et;if(M&&Et.length>12){i=[Et[0]];for(let o=1;o<Et.length;o++){let h=Et[W(0,o-2)],f=Et[o-1],v=Et[o],u=Et[_(Et.length-1,o+1)],q=[];for(let C=0;C<3;C++)q[C]=(9*(f[C]+v[C])-h[C]-u[C])*.0625;i.push(q,v)}}for(let o=0;o<i.length;o++){let h=i[o],f=i[W(0,o-1)],v=i[_(i.length-1,o+1)],u=o/(i.length-1),q=p?1-u*.92:1-.24*e(I*u),C=i!==Et&&o%2===1,st=.011+(.77+.39*(C?.5:Nt()))*Ut*X(q)*(b?.72:1),N=r*q*(.75+.47*(C?.5:Nt()));if(o>0){let lt=ve*2-2;Gt[ne++]=lt,Gt[ne++]=lt+1,Gt[ne++]=lt+2,Gt[ne++]=lt+2,Gt[ne++]=lt+1,Gt[ne++]=lt+3}for(let lt=0;lt<2;lt++){let ct=ve*2+lt;for(let ot=0;ot<3;ot++)qt[ct*3+ot]=h[ot],At[ct*3+ot]=v[ot]-f[ot];Jt[ct*4]=(lt?1:-1)*st,Jt[ct*4+1]=u,Jt[ct*4+2]=N,Jt[ct*4+3]=c}ve++}};function _e(Et){ne=0,ve=0,Nt=A(Math.imul(Et,7919)+Math.imul(z,6907)>>>0);for(let Ut=0;Ut<dt;Ut++){Nt=A(Math.imul(Et,7919)+Math.imul(z,6907)+Math.imul(Ut,2857)>>>0);let r=[ce()*.57,8.35,.2],p=[0,.03,0],c=.136,i=.59,o=I*(Ut+Nt())/dt;if(H){let v=.86+.44*Nt(),u=.83*ce();r=[e(o)*v,u,n(o)*v],p=[e(o+.32)*2.16,u+ce()*.9,n(o+.32)*2.16],i=.18,c=.057}else if(at){let v=o+.39+.64*Nt();r=[e(o),n(o),.04],p=[e(v),n(v),.04],i=.079,c=.027}else Tt?(r=[-3.68,2.1,0],p=[3.68,2.1,0],i=.64,c=.102):P==="fork"?(r=[n(o)*4.4,6.6,e(o)*4.4],p=t.ringedBolt?[e(o)*1.6,.01,n(o)*1.6]:[0,.03,0],c=.087):P==="body"?(r=[.04,3.8,0],p=[0,.12,0],c=.067,i=.43):t.smoothBolt&&(i=.27);Y&&!at&&!H&&(c*=.56);let h=ke(r,p,St,i*we),f=Nt()*I;qe(h,c,Y?.72:1.04,H,f);for(let v=0;v<Lt;v++){let u=1+y(Nt()*(St-1)),q=h[u],C=(.46+.88*Nt())*(at?.19:H?.42:1.68),st=I*Nt(),N=[q[0]+C*e(st),q[1]+C*(Tt?ce():-.28-.94*Nt()),q[2]+C*n(st)];!at&&!H&&(N[1]=W(.013,N[1]));let lt=ke(q,N,32,.182*C*we);qe(lt,c*(.31+.32*Nt()),.37+.53*Nt(),!0,f);for(let ct=0;ct<Ct;ct++){let ot=lt[2+y(26*Nt())],tt=[ot[0]+C*.42*ce(),ot[1]-C*.49*Nt(),ot[2]+C*.28*ce()];!at&&!H&&(tt[1]=W(.013,tt[1])),qe(ke(ot,tt,8,.068*C*we),c*.27,.18+.44*Nt(),!0,f)}}}for(let Ut of Object.values(Bt.attributes))Ut.clearUpdateRanges(),Ut.addUpdateRange(0,ve*2*Ut.itemSize),Ut.needsUpdate=!0;Bt.index.clearUpdateRanges(),Bt.index.addUpdateRange(0,ne),Bt.index.needsUpdate=!0,Bt.setDrawRange(0,ne)}m.push(Et=>{let Ut=y(Et*(at?7.1:H?5.8:3.85)+z*.013);Me!==Ut&&(_e(Ut),Me=Ut)})}function U(){let P=!!t.horizontalBolt||!!t.horizontalArc,R=!!t.aroundBolt,Y=R?it():d;R&&(Y.position.y=2.26),Q(R?"filaments":P?"skip":t.forkBolt?"fork":T||t.bodyBolt?"body":"stroke",Y),!P&&!R?(G(3.75,T?.52:1.32),L(0,.15,0,3.25,T?.5:1.93,.74),T||rt(d,"hit",320,2.85)):P&&(L(-3.61,2.1,0,2.12,1,.55),L(3.61,2.1,0,2.13,1.14,.55)),m.push(H=>{let at=((H*3.85+z*.013)%1+1)%1,Tt=.48+.35*D(-at*5)+.35*D(-Math.abs(at-.37)*23)+.12*e(H*5.7);J.powerS.value=(T?.72:1.04)*Tt})}function ft(){let P=!!t.horizontalGate,R=!!t.slitGate,Y=!!t.voidGate,H=it(),at=R?.355:P?2.36:1.72,Tt=P?2.36:2.28;if(H.position.y=P?.09:2.28,H.rotation.x=P?-s*.5:-.04,t.tiltedGate&&(H.rotation.z=-.42),k(H,new xt.PlaneGeometry(3.52,3.52),`
      void main(){
        q=position.xy;
        mat3 m=mat3(modelViewMatrix);
        vec3 eye=normalize(-modelViewMatrix[3].xyz);
        dataS=vec3(dot(eye,normalize(m[0])),dot(eye,normalize(m[1])),dot(eye,normalize(m[2])));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,`
      float r=length(q);
      if(r>1.75)discard;
      vec2 p=q;
      float instability=.5+.5*disorder;
      p.x+=fracture*.2*(fb(vec2(q.y*4.,t*.74))-.5);
      p-=dataS.xy*(.27*max(.0,1.-r));
      p.x-=breeze.x*.006*q.y;
      float d=length(p);

      vec2 offset=vec2(salt,-t*.54);
      vec2 root=turn(1.7*d-.42*t)*p;
      if(softS>.5){
        root=turn(.39*d-.13*t)*p;
        root-=breeze*.009*d;
        d+=.36*(fb(root*2.9+offset*.38)-.5);
      }
      float broad=fb(root*2.7+offset*.57);
      vec2 shear=turn(3.4*d-.49*t-.96*broad)*p;
      float rag=fb(shear*7.9+offset);
      float spall=fb(shear*27.+broad*5.+offset);
      float ring=d-1.+(.135*(broad-.5)+.095*(rag-.5)+.038*(spall-.5))*instability;
      vec3 hot=mix(tint,high,.4);
      float px=clamp(.54*fwidth(ring),.009,.071);
      float edge=exp(-abs(ring)/max(.0156,px))*min(1.,.018/px);
      float shine=ridge(ring,9.);
      float s=rag*.67+spall*.33;
      float lace=ridge(ring+.04*(rag-.5)+.022*(spall-.5),163.);
      float thread=ridge(ring-.22*(rag-.51)+.058*(spall-.5),104.);
      float filament=lace+.59*thread+.38*ridge(ring+.18*(broad-.44)-.32*(rag-.5),142.);
      float pulses=(.45+.94*smoothstep(.22,.74,spall))*(1.-.68*softS);
      float burning=(.15+1.85*pow(rag,3.))*shine;
      float glow=(.29+1.46*smoothstep(.29,.83,s))*ridge(ring,4.7);
      vec3 edgeLight=(tint*2.3+low*.39)*burning+tint*.36*glow;
      edgeLight+=hot*edge*pulses*1.35+high*filament*3.62*pulses;
      ${M?`
      // Refracted inner seam. Angular transport moves the caustic separately
      // from the slower sheath and the distant image inside the aperture.
      float caustic=fb(turn(t*.51-d*1.42)*p*vec2(24.,18.)+spall*1.67);
      float crest=ring+.068+.063*(caustic-.5);
      float causticRim=exp(-abs(crest)/px)*sat(.95-2.*abs(rag-.47));
      edgeLight+=high*causticRim*(.57+spall*.64)+tint*ridge(crest,21.)*.41;
      `:""}
      vec3 vapor=(low*.63+tint*.47)*pow(sat(1.42*(s-.17)),2.)*ridge(ring,2.1);
      vec3 interior=low*.011;
      if(ring<.09&&realmCode>.5){
        vec2 view=dataS.xy/max(.33,abs(dataS.z));
        vec2 uv=q*vec2(.89,1.12)+.018*(rag-.5);
        interior=otherWorld(uv,view,t,low,tint,high);
      }else if(ring<.09){
        float dist=log(d+.065);
        vec2 warp=turn(2.42*dist-.6*t+1.12*rag)*p/(.39+d*.73);
        float fine=fb(warp*10.4+offset*.74+spall*.25);
        float fold=fb(warp*5.7+fine*.91+turn(1.18*t)*vec2(.6,.0));
        float ridges=pow(1.-abs(2.*fold-1.),8.);
        float layer=pow(.5+.5*cos(dist*24.-t*3.+rag*10.+fine*7.),2.);
        float flux=.08+.67*pow(fold,2.)+.21*layer+.16*ridges;
        float mist=fb(warp*26.-t*.31);
        float stars=smoothstep(.78,.97,sample2(warp*173.));
        interior+=(low*.6+tint*.32)*flux*flux;
        interior+=(tint*.34+high*.085)*flux*mist*layer*layer;
        interior+=high*stars*pow(mist,4.);
        interior*=smoothstep(.0,.56,d);
        interior*=1.-voidGate*.92;
        interior+=mirrorGate*mix(tint,high,fold)*(.13+.3*p.y+.4*flux);
      }
      float thickness=sat((s-.33)*3.1+1.64*glow);
      float edgeFall=smoothstep(.12,.67,ring);
      col=interior+powerS*(edgeLight+vapor*thickness+high*.073*ridge(ring+.2,6.)*s*s);
      alpha=max(1.-smoothstep(-.02,.08,ring),sat(thickness*ridge(max(.0,ring),3.7)+filament+glow))*(1.-edgeFall);
      if(softS>.5){
        float layer=fb(root*5.7+rag*1.14-vec2(.073*t,t*.41));
        float mist=pow(sat(.12+layer+spall*.33),2.);
        vec3 vaporColor=mix(low*.27,tint*1.42,mist);
        col=col*.51+vaporColor*mist*ridge(ring,3.27);
        alpha=max(.71*alpha,1.-smoothstep(-.62,.54,ring-.21*mist));
      }
    `,{order:4,noisy:!0,add:!1,params:{realmCode:j(t.realm??(Y?3:2)),realmDepth:j(t.depth??1),fracture:j(+R),voidGate:j(+Y),mirrorGate:j(+!!t.mirrorGate)},functions:"uniform float fracture,voidGate,mirrorGate;"+va(l)}),!P&&!b&&!t.noRimGate&&Q("rim",H),rt(H,"gate",R?360:800,1),!P){if(!b&&l<2)for(let dt of[.12,2.62,4.83,5.67])L(e(dt),n(dt),.038,.78,.74,.28,H);L(0,.14,.08,2.32,1.51,.64)}G(3.5,.79),m.push((dt,St,Lt)=>{let Ct=(dt*.284+.19)%1,Mt=t.pulseGate?.02+.98*w(4.4*Ct)*(1-w((Ct-.76)*4.15)):1+.014*n(dt*2.37);H.scale.set((t.aperture??1)*at*Mt,Tt*(R?.49+.51*Mt:Mt),_(at,Tt)),H.rotation.y=P?0:.095*n(dt*.71),H.rotation.z=(t.tiltedGate?-.42:0)+St*.006,J.powerS.value=(t.flickerGate?.82+.29*n(dt*13.4):1)*(.92+.104*n(dt*3.73))})}function mt(){let P=!!t.darkOrb,R=!!t.fluidOrb,Y=!!t.stoneOrb,H=!!t.fireOrb,at=!!t.orbitMoons,Tt=P?1.26:R?1.6:Y?1.39:t.smallOrb?.55:1.12,dt=it();dt.position.y=Y?Tt:2.43;let St=P&&t.blackHoleOrb?2.82:1.77;k(dt,new xt.PlaneGeometry(St*2,St*2),`
      void main(){
        q=position.xy;
        vec4 mv=modelViewMatrix[3];
        mv.xy+=vec2(length(modelViewMatrix[0].xyz),length(modelViewMatrix[1].xyz))*position.xy;
        dataS=normalize(vec3(modelViewMatrix[0].z,modelViewMatrix[1].z,modelViewMatrix[2].z));
        gl_Position=projectionMatrix*mv;
      }`,`
      float r=length(q);
      if(r>limit)discard;
      vec2 p=q;

      if(heartS>0.)p.y-=.53*sqrt(abs(p.x));
      vec2 uv=turn(t*.43)*p*vec2(1.,1.-.33*heartS);
      float z=sqrt(max(0.,1.-min(r*r,1.)));
      vec3 n=vec3(uv,z);
      vec3 angle=vec3(dataS.xy*.52,0.);
      vec3 f=n*2.17+angle+vec3(salt,t*.44,-t*.84);
      float a=clouds(f);
      float b=clouds(f*2.11+a*1.7+vec3(0.,-.63*t,.18*t));
      float warp=(a-.51)*.17+(b-.46)*.056;
      float d=length(p)-1.+warp*disorder;
      float inner=1.-smoothstep(-.042,.045,d);
      float shell=ridge(d,34.);
      float fringe=ridge(d,7.5);
      vec3 hot=mix(tint,high,.53);
      vec3 fieldColor=low*.13;
      float rim=pow(1.-z,2.);
      float tendrils=.0;
      if(d<.4){
        vec2 swirl=turn(2.*z+2.6*b+.46*t)*p;
        float wisps=fb(swirl*6.2+vec2(.0,t*.32));
        float c=fb(swirl*13.3+vec2(-1.6*t,a*3.5));
        float streak=abs(a*1.17+.28*b+.32*wisps-.85);
        float web=ridge(streak,47.)+ridge(c+.31*b-.65,52.)*.3;
        float corona=shell*(.52+.83*c)+.62*fringe*wisps;
        float stormy=sat(.49*a+.42*b+.29*wisps);
        ${M?`
        float shellNoise=sample3(f*7.37+vec3(wisps*2.2,b*2.36,t));
        float ridged=ridge(shellNoise*.27+.73*wisps-.49,42.);
        web+=.32*ridged;
        corona+=.48*ridged*fringe;
        `:""}
        tendrils=web*fringe;
        vec3 plasma=low*.5*stormy+tint*(stormy*stormy+.21*web*web);
        plasma+=high*.16*web*web*wisps+tint*.29*wisps*wisps;
        vec3 core=high*exp(-r*4.2)*(1.1+2.35*stormy);
        fieldColor=plasma+core;
        if(fluid>.5||stone>.5){
          vec3 normalS=normalize(vec3(p,z)+vec3(a,b,c)*.23-.13);
          vec3 spec=normalize(vec3(-.43,.57,.67));
          float lens=pow(max(0.,dot(normalS,spec)),73.);
          float horizon=smoothstep(-.12,.03,normalS.y+b*.21-.1);
          float lines=ridge(b+.19*c-.62,43.);
          fieldColor=mix(low*.27,tint*.37,horizon)*(.17+.86*stormy);
          fieldColor+=high*(1.68*lens+.45*rim+.31*lines*lines);
          if(stone>.5){
            float rough=fb(p*58.+vec2(a,b)*3.);
            float facing=sat(dot(normalS,spec));
            fieldColor=mix(low,tint,sat(rough*1.3-.18))*(.13+facing*.88)*(.54+b-.53*lines);
          }
        }
        if(dark>.5)fieldColor=low*.03;
        if(eye>.5){
          float rad=length(p*vec2(2.8,.87));
          float iris=fb(vec2(atan(p.y,p.x+.0001)*29.,r*3.+t*.67));
          fieldColor=mix(vec3(.002),tint*iris+high*pow(iris,5.),smoothstep(.53,.59,rad));
        }
        float roughness=1.-.91*stone-.54*fluid;
        fieldColor*=inner;
        fieldColor+=hot*1.36*corona*roughness+high*1.47*web*fringe*roughness;
        fieldColor+=mix(tint,high,.32)*1.46*ridge(d-.1*(c-.57),88.)*roughness;
      }
      if(softS>.5&&dark<.5&&eye<.5){
        vec3 normalS=normalize(vec3(p,z)+vec3(a,b,a)*.22-.14);
        float diffuse=sat(dot(normalS,normalize(vec3(-.57,.79,.32))));
        float grain=fb(14.*uv+2.6*b+.38*t);
        vec3 body=mix(low,tint,sat(.14+grain*diffuse*1.23));
        fieldColor=mix(fieldColor,body*inner*(.29+1.6*grain),.51);
        fieldColor+=hot*pow(diffuse,42.)*.52;
      }
      col=fieldColor*powerS;
      alpha=max(inner*(1.-.39*fluid),sat(shell+fringe+tendrils));
      if(blackHole>.5){
        vec2 v=turn(-.21)*p;
        v.y+=.21*exp(-3.*abs(v.x))+.035*b;
        v.y+=.27*exp(-2.*abs(r-1.));
        float u=length(v*vec2(.62,2.83));
        float flow=fb(vec2(u*15.-t*1.3,atan(v.y,v.x+.0001)*1.75+t*.57));
        float disk=pow(flow+.13,3.)*ridge(.98-u,2.25)*smoothstep(.42,.9,r);
        disk+=ridge(v.y-.03*flow,36.)*(.34+.42*flow);
        vec3 diskC=mix(tint,high,sat(disk*.95));
        col+=diskC*disk*3.1+high*.61*pow(disk,3.);
        alpha=max(alpha,sat(disk*2.));
      }
      alpha*=1.-smoothstep(limit-.26,limit,r);
    `,{add:!1,noisy:!0,params:{dark:j(+P),fluid:j(+R),stone:j(+Y),heartS:j(+!!t.heartOrb),eye:j(+!!t.eyeOrb),blackHole:j(+!!t.blackHoleOrb),limit:j(St)},functions:"uniform float dark,fluid,stone,heartS,eye,blackHole,limit;"}),Y||(rt(dt,"corona",H?456:335,1),!R&&!P&&!b&&L(0,0,0,2.74,.65,.59,dt),H&&!t.noOrbFilaments&&Q("filaments",dt));let Lt=[];if(at){let Ct=it();for(let Mt=0;Mt<5;Mt++)Lt.push(L(0,0,0,1.42,1.5,.29,Ct))}G(2.7,.62),m.push((Ct,Mt,Bt)=>{let qt=Ct*.41%1,At=t.collapsingOrb?.16+.84*(1-w(qt*1.18)):t.growingOrb?.51+.46*qt:t.heartOrb?.95+.14*x(W(0,n(Ct*6)),4):1+.026*n(2.7*Ct);dt.scale.setScalar(Tt*At),dt.position.y=Y?Tt*At:2.32+.14*n(Ct*1.1),dt.position.x=Y?(qt-.5)*5.3:Mt*.029,dt.position.z=Bt*.028,J.powerS.value=t.flickerOrb?.66+.27*n(Ct*8.6):.96+.054*n(Ct*3.46)}),Lt.forEach((Ct,Mt)=>m.push(Bt=>{let qt=Bt*1.36+I*Mt/5,At=t.fastOrb?(Bt*.43+Mt/5)%1:1;Ct.position.set(2*e(qt)*At,dt.position.y+n(qt*2.5+.43*Bt)*.92,n(qt)*2*At)}))}function zt(){let P=a==="laser",R=!P&&!!t.ambientBeam,Y=!!t.slenderBeam,H=!!t.prismLaser,at=t.beamColumns??(R?4:H?3:1),Tt=R?1.39:T?.98:P?Y?.4:t.wideLaser?1.34:.84:Y?.59:at>1?.91:1.52;for(let dt=0;dt<at;dt++){let St=dt-.5*(at-1),Lt=new xt.Vector3,Ct=new xt.Vector3,Mt=new xt.Vector3;P?(Ct.set(-3.48,2.1,0),Mt.set(3.48,2.12+St*1.52,.04),t.twinBeam&&(Ct.y+=St*.74),t.highStrike&&(Mt.y+=1.84),t.lowLaserEnd&&(Mt.y=.21)):(Ct.set(1.33*St,.01,at===1?0:1.14*n(dt*.94)),Mt.copy(Ct),Mt.y=R?10:8,R&&(Mt.x-=2.38));let Bt=it(),qt=Ct.clone();Lt.copy(Mt).sub(Ct);let At=H?[new xt.Color("#ff3d38"),new xt.Color("#45f897"),new xt.Color("#9787ff")][dt]:J.tint.value;k(Bt,new xt.PlaneGeometry(2,2,1,M?36:14),`
        uniform vec3 startS,beamS;
        uniform float radius,bandS,runS;
        void main(){
          float f=uv.y;
          vec3 center=startS+beamS*f;
          center.xz+=breeze*.009*sin(f*tau*.5)*disorder;
          center.y+=runS*sin(f*3.14159)*.084*sin(clockS*2.7+bandS);
          vec3 direction=mat3(modelViewMatrix)*beamS;
          vec2 n=normalize(vec2(-direction.y,direction.x)+vec2(.0001));
          vec4 mv=modelViewMatrix*vec4(center,1.);
          mv.xy+=n*position.x*radius*length(modelViewMatrix[0].xyz);
          gl_Position=projectionMatrix*mv;
          q=vec2(position.x,f);
          dataS=vec3(bandS,runS,1.);
        }`,`
          float u=q.x,h=q.y;
          float y=h*6.96;
          float tm=t*(1.4+dataS.x*.016);
          vec2 trail=vec2(u*4.6,y*.71-2.18*tm);
          float broad=fb(trail+salt+dataS.x);
          float dist=fb(2.2*trail+vec2(tm,broad*1.65));
          float fine=fb(vec2(u*42.,y*4.-tm*16.)+2.6*broad+dataS.x);
          float diff=fb(vec2(u*14.+dist*1.4,y*1.61-tm*5.2));
          float flux=.21+.54*broad+.28*fine;
          float deviation=(broad-.5)*.24*disorder;
          float x=u+deviation+.018*(fine-.5)*disorder;
          float p=tm*3.57-y*3.+dataS.x+diff*.96;
          float a=sin(p)*.17,b=sin(p*1.46+.47)*.33;
          float aa=clamp(.51*fwidth(x),.008,.12);
          float strand=ridge(x-a,53.)+ridge(x-b+.11*dist,83.)*.75+ridge(x+.47*sin(p*.85+dist),103.)*.29;
          float flareS=ridge(x,4.4)*flux;
          float hotFilament=exp(-abs(x)/max(.023,aa))*min(1.,.031/aa);
          ${M?`
          float weft=sample2(vec2(u*71.+diff*1.43,y*9.3-12.1*tm));
          float fringe=abs(abs(x)-.27-.13*(weft-.5)-.067*dist);
          strand+=exp(-fringe/(.012+aa))*(.21+.53*weft);
          `:""}
          float edge=pow(diff+.19,5.)*ridge(x,1.88);
          float m=pow(sat(1.27*fine),6.);
          float light=ridge(x,11.52)*(.61+1.26*m);
          float bed=ridge(x,4.06)*pow(broad+.28,3.);
          float shell=bed+light+strand*.5+edge;
          col=hueS*(light*1.63+edge*1.37+strand*1.53+flareS*.98);
          col+=high*(2.88*hotFilament+strand*1.19+pow(m,2.)*bed);
          col+=low*shell*.73;
          alpha=sat((.38*bed+light+strand+edge+flareS)*powerS);
          if(softS>.5){
            float vol=pow(sat(broad+.29),2.)*ridge(x,3.21);
            float penumbra=ridge(x,6.)*sat(.28+diff);
            col=hueS*(.48+vol*1.46)+high*(.21*vol+.83*penumbra+hotFilament);
            alpha=sat(.77*vol+penumbra*.64+hotFilament*.47);
          }
          if(shade>.5){
            col=mix(col,low*.08,ridge(x,9.));
            alpha=max(alpha,ridge(x,13.));
          }
          if(ambientS>.5){
            float variation=fb(vec2((u+.031*sin(.37*t))*13.+dataS.x,h*.4+.19*t));
            float shaft=sat(.3+variation+.8*(fine-.62))*pow(sat(1.-abs(u)),1.44);
            col=hueS*mix(.78,1.4,broad)+high*variation*.66;
            alpha=shaft*.31*powerS*smoothstep(-.05,.46,h);
          }
          float ends=dataS.y>.5?smoothstep(0.,.04,h)*(1.-smoothstep(.96,1.,h)):1.-smoothstep(.76,1.,h);
          alpha*=ends*strength*(1.-smoothstep(.66,1.,abs(u)));
        `,{order:6,noisy:!0,add:!t.voidLaser,params:{hueS:j(At),startS:j(qt),beamS:j(Lt),radius:j(Tt),bandS:j(dt*3.8),runS:j(+P),ambientS:j(+R),shade:j(+!!t.voidLaser),strength:j(T?.25:at>=2?.81:1)},functions:"uniform vec3 hueS; uniform float ambientS,strength,shade;"}),!R&&!T&&(L(...Ct.toArray(),P?1.94:2.41,1.26,.4),P&&L(...Mt.toArray(),2.26,1.72,.54))}!P&&!T&&(G(3.5,R?.45:1.12),rt(d,"pillar",R?360:830,R?3.5:Y?.67:1.61),!R&&!Y&&rt(d,"hit",230,1.9)),m.push(dt=>{J.powerS.value=(.93+.064*n(7*dt)+.076*n(3.6*dt))*(t.pulsingBeam?.46+.74*x(.5+.5*n(dt*3.1),2):1)})}if(a==="bolt")U();else if(a==="portal")ft();else if(a==="orb"&&t.twinOrbBodies&&!T){let P=ua(d,t,2);m.push(R=>P.moons(J.castS.value,R,.48))}else a==="orb"?mt():zt();let kt=t.strikeAt??null;if(!T&&!t.loop&&kt!==null){let P=k(d,new xt.PlaneGeometry(2,2),O,`
      float age=(castS-contactTime)*4.8;
      if(age<0.||age>=1.)discard;
      float r=length(q),a=atan(q.y,q.x+.0001);
      float n=fb(q*6.+t*.81);
      float d=r-.81*sqrt(age)+.08*(n-.51);
      float ring=ridge(d,49.)+.41*ridge(d+.073,78.);
      float rays=pow(.5+.5*cos(a*31.+n*12.7),13.)*ridge(d,6.);
      float core=exp(-r*4.6)*(1.-age)*2.1;
      float flare=exp(-abs(q.y)*58.-abs(q.x)*3.7);
      col=high*(1.75*core+.96*flare+.63*ring)+tint*(.94+.56*rays);
      alpha=(core+.61*ring+.59*rays+.44*flare)*(1.-age)*(1.-smoothstep(.79,1.,r));
    `,{order:9,noisy:!0,params:{contactTime:j(kt)},functions:"uniform float contactTime;"});P.position.set(a==="laser"?3.48:0,t.highStrike?3.96:a==="laser"?2.12:t.groundStrike?.22:2.33,.24),P.scale.setScalar(a==="laser"?1.61:2.46),m.push(()=>{let R=J.castS.value-kt;P.visible=R>=0&&R<.21})}return(P,R=0,Y=0)=>{J.castS.value=P/(t.duration||1),b&&(P*=.81),J.clockS.value=P,J.breeze.value.set(R,Y);for(let H=0;H<m.length;H++)m[H](P,R,Y)}}import*as Ht from"three";function qo(){let d=new Uint8Array(131072),t=Ae(347);for(let z=0;z<d.length;z+=2)d[z]=t();for(let z=0;z<256;z++)for(let S=0;S<256;S++)d[2*(S+256*z)+1]=d[2*((S+37&255)+256*(z+17&255))];let a=new Ht.DataTexture(d,256,256,Ht.RGFormat);return a.magFilter=a.minFilter=Ht.LinearFilter,a.wrapS=a.wrapT=Ht.RepeatWrapping,a.needsUpdate=!0,a}function Za(d,t){let{kind:a,id:z,seed:S=z,colors:Z,density:F=1,turbulence:T=1,mod:n=!1,sourceKind:e=a}=t,s=e==="burst",D=a==="smoke",X=a==="mist",_=a==="dust",W=s&&!!t.chainBurst,y=t.quality==="eco"?Math.max(2,t.lod|0):Math.max(0,t.lod|0),x=!!t.flameJet,I=!!t.candleFlame,b=!!t.torchFlame,l=!!t.narrowSmoke,M=!!t.sandstorm,$=!!t.groundDust,w=!!t.physicalBurst,A=Z.map(O=>new Ht.Color(O)),m=A[1].r>A[1].b*1.7&&A[1].r>.62&&!w&&!_,j={detail:{value:y},seconds:{value:0},air:{value:new Ht.Vector2},turbulence:{value:T},shade:{value:A[0]},tint:{value:A[1]},bright:{value:A[2]},extra:{value:n?1:0},period:{value:t.gunshotBurst?1.7:t.chainBurst?1.48:2.86},ember:{value:m?1:0},ident:{value:z},origin:{value:S%32749*.0123}},J=ae((S^Math.imul(z,2246822519))>>>0),g=`
    uniform vec3 shade,tint,bright;
    uniform float detail,seconds,turbulence,extra,period,ember,ident,origin;
    uniform vec2 air;
    varying vec2 uv0;
    varying float localEvent;
    varying vec4 life,patchData;
    const float tau=6.28318530718;
    vec2 polar(float a){return vec2(cos(a),sin(a));}
    mat2 rot(float a){vec2 z=polar(a);return mat2(z.x,z.y,-z.y,z.x);}
    float ageAt(float t){return fract(t/period)*period;}
    float pulse(float t){return .91+.053*sin(t*12.7)+.043*sin(25.3*t)+.03*sin(5.1*t);}
    vec3 temp(float heat){
      float a=sat(heat);
      vec3 cool=mix(shade*.28,tint*1.19,smoothstep(.02,.74,a));
      vec3 warm=mix(cool,bright*vec3(2.4,1.53,.76),smoothstep(.72,1.09,a));
      vec3 palette=mix(cool,bright*1.76,smoothstep(.64,1.09,a));
      return mix(palette,warm,ember)*(1.+2.65*max(0.,heat-.75));
    }
  `,ht=`
    uniform sampler2D lattice;
    float n(vec3 p){
      vec3 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      vec2 c=texture2D(lattice,(i.xy+f.xy+i.z*vec2(37.,17.)+.5)/256.).rg;
      return mix(c.x,c.y,f.z);
    }
    const mat3 twist=mat3(.00,.8,.60,-.8,.36,-.48,-.60,-.48,.64);
    float field(vec3 p){
      float f=n(p)*.485;
      p=twist*p*2.08+13.81;
      f+=n(p)*.257;
      if(detail>=3.)return .5+(f-.371)*1.12;
      p=twist*p*2.06+7.13;
      f+=n(p)*.138;
      if(detail>=2.)return .5+(f-.44)*1.06;
      p=twist*p*2.04+31.7;
      f+=n(p)*.077;
      p=twist*p*2.03+12.6;
      return f+n(p)*.043;
    }
  `;function et(O,k,it,L,{add:G=!1,textured:rt=!0,segments:Q=1}={}){rt&&!j.lattice&&(j.lattice={value:qo()});let U=Q===1?1:Math.max(9,Math.ceil(Q*[1.69,1.25,.84,.56][Math.min(3,y)])),ft=new Ht.PlaneGeometry(2,2,1,U),mt=O>5&&y>=2?.68:1,zt=W?3*Math.max(1,Math.round(O*mt*.48)):Math.max(1,Math.round(O*mt)),kt=new Float32Array(zt*4),P=new Float32Array(zt*4);for(let at=0;at<zt;at++)kt.set([J(),J(),J(),J()],at*4),P.set([J(),J(),(at+.5)/zt,at],at*4);let R=Fe(ft,zt,{jitter:[kt,4],params:[P,4]});ft.dispose();let Y=Xt({uniforms:j,transparent:!0,side:Ht.DoubleSide,depthWrite:!1,forceSinglePass:!0,blending:G?Ht.AdditiveBlending:Ht.NormalBlending,chunks:["sat"],vertex:g+`
        attribute vec4 jitter,params;
        vec4 mv(vec3 p){return modelViewMatrix*vec4(p,1.);}
        float scaleOf(){return length(modelViewMatrix[0].xyz);}
        void main(){
          float t=seconds,evt=ageAt(t),a=jitter.x,b=jitter.y,c=jitter.z,d=jitter.w;
          float e=params.x,f=params.y,i=params.z,j=params.w;
          ${W?`
            float lane=mod(j,3.);
            float local=evt-period*lane*${Ee};
            evt=max(0.,local);
          `:""}
          localEvent=evt;
          vec3 pos=vec3(0.);
          uv0=position.xy;life=vec4(0.);patchData=jitter;
          vec2 offset=vec2(0.);
          ${it}
          ${W?`
            pos.x+=1.76*(lane-1.);
            if(local<0.)life.x=0.;
            else life.x*=smoothstep(.0,.026,local);
          `:""}
          if(life.x<.0009){gl_Position=vec4(3.,3.,3.,1.);return;}
          vec4 view=mv(pos);
          view.xy+=offset*scaleOf();
          gl_Position=projectionMatrix*view;
        }`,fragment:g+(rt?ht:"")+`
        void main(){
          float t=seconds,evt=localEvent;
          vec2 q=uv0;
          float fade=life.x,age=life.y,s=life.z,h=life.w;
          float alpha=0.;
          vec3 col=vec3(0.);
          ${L}
          if(alpha<.001)discard;
          gl_FragColor=vec4(max(col,vec3(0.)),sat(alpha));
        }`}),H=new Ht.Mesh(R,Y);H.frustumCulled=!1,H.renderOrder=k,H.name="Thermal transport · "+a,d.add(H),t.splitParts&&X&&Ie(H,"params","Low mist","High mist")}if(a==="flame"){let O=I||b,k=n?s?3.72:2.45:I?2.25:b?3.3:x?5.8:t.flameHeight??4.7,it=n?s?1.38:.39:I?.03:b?.19:t.wideFlame?1.48:x?.12:.87,L=n?s?1.17:.54:I?.32:b?.57:x?1.35:1.04,G=Q=>Number(Q).toFixed(3),rt=x?`
      pos.x=-2.94+g*extent;
      pos.y=1.52+pos.y*.09+g*g*.91;
      pos.yz+=vec2(.21*sin(g*18.-t*9.),.23*cos(g*15.-t*7.))*g*turbulence;
      vec3 along=vec3(1.,.04+g*.26,.08);
      radius*=.23+1.39*g;
    `:`
      pos.y=.024+g*extent;
      vec3 along=vec3(air.x*.042*g,1.,air.y*.042*g);
    `;et((O?2.4:n?2.8:5.7)*Math.pow(F,.57)+1,7,`
      float g=uv.y;
      float time=t*(${I?".49":"1."});
      float angle=tau*fract(j*.381966+origin);
      float root=pow(i,.77);
      float lift=1.-root*.54;
      float extent=${G(k)}*lift*(.94+.08*b+.047*sin(time*4.+angle));
      float phase=angle+g*6.-time*6.7;
      pos.xz=polar(angle)*(${G(it)}*root*(1.-.33*g));
      ${t.twinFlame?"pos.x+=mod(j,2.)<.5?-.79:.79;":""}
      float radius=(.64+.44*c)*${G(L)}*(.78+.54*g);
      float stride=radius*g*(.33+.36*g)*turbulence;
      pos.xz+=stride*(.64*polar(phase)+.32*polar(time*3.6+angle+g*12.));
      pos.xz+=air*extent*g*g*(${I?".025":".056"});
      ${rt}
      vec3 tangent=mat3(modelViewMatrix)*along;
      vec2 side=vec2(tangent.y,-tangent.x)/max(.18*scaleOf(),length(tangent.xy));
      offset=position.x*side*radius;
      if(length(side)<.95)offset.y+=position.x*radius*(1.-length(side));
      life=vec4(1.-.18*i,g,137.*d+a*17.,.12+.87*e);
    `,`
      float x=q.x,y=age;
      float tm=t*(.84+.32*h)*${I?".55":"1."};
      vec3 p=vec3(2.4*x,3.8*y-tm*3.45,s+tm*.92);
      float tease=.49+.47*turbulence;
      vec3 bend=vec3(n(p*.88),n(p*.94+8.1),n(p*.68+21.4))-.5;
      p+=bend*tease;
      float curls=field(p*1.4);
      float lace=n(p*5.7+bend*3.3);
      float fine=.5;
      if(detail<2.){
        float footprint=max(fwidth(p.x),fwidth(p.y));
        fine=mix(n(p*15.3+s),.5,smoothstep(.03,.13,footprint));
        // Secondary advection tears the outer sheet into translucent tendrils.
        vec3 micro=twist*p*4.38+vec3(lace*1.6,-tm*.81,bend.x*3.1);
        curls+=(n(micro)-.5)*.117;
        lace=mix(lace,n(micro*1.76+curls),.23);
      }
      float lean=x+(.32+.45*y)*(curls-.49)*tease+.11*bend.x;
      float root=1.-smoothstep(.0,.32,y);
      float pillar=abs(lean)*(.91+.42*y);
      float taper=.64+.11*sin(y*5.4)-.66*y-.09*root;
      float ridges=(curls-.49)*(.86+.18*y)+bend.x*.22+.052*(lace-.5);
      float body=taper-pillar+ridges*tease;
      float rim=1.-smoothstep(.018,.28,abs(body));
      float shreds=smoothstep(.47,.86,lace+fine*.12);
      float tongues=smoothstep(-.13,.22,body+.06*(fine-.5));
      float heat=.61+.34*body-.46*y+.28*(curls-.5)+.22*rim+.18*shreds-.13*root;
      heat+=.048*sin(3.1*tm+s)+.36*(1.-smoothstep(.0,.57,y))*(1.-abs(x));
      float airGap=.32+.68*smoothstep(.16,.62,curls+.08*(fine-.5)+.2*root);
      float veil=exp(-abs(body-.018)*9.4)*smoothstep(.34,.79,lace+.14*(fine-.5));
      float original=smoothstep(-.19,.15,body)*(.22+.58*airGap)+rim*shreds*.23+veil*.153;
      heat+=veil*(.12+.11*y)-.081*(1.-airGap);
      alpha=original*fade*(1.-smoothstep(.73,.995,abs(x)))*(1.-smoothstep(.66,1.,y));
      alpha*=smoothstep(.0,${s?".136":".057"},y+(.11*curls-.057)*smoothstep(.0,.027,y));
      ${s?"alpha*=1.-smoothstep(.58,2.1,evt);":""}
      col=temp(heat)*pulse(tm)*(.74+.39*tongues);
      col+=tint*veil*(.41+.34*shreds)+bright*.22*exp(-16.*abs(body+.012))*shreds;
      ${t.darkFlame?"col=mix(shade*.18,col*1.65,rim*rim);alpha=sat(alpha*1.58);":""}
    `,{segments:24}),!n&&!x&&!O&&!t.twinFlame&&et(1,3,`
        pos=vec3(position.x*1.96,.019,position.y*1.54);
      `,`
        float d=length(q);
        if(d>1.)discard;
        vec3 p=vec3(q*9.,origin);
        float emberBed=field(p);
        float fissure=pow(1.-abs(2.*n(p*4.9+emberBed)-1.),4.);
        float bed=(emberBed+.56*fissure)*(.82+.18*n(p*1.8+t*1.21));
        alpha=(1.-smoothstep(.34,.95,d+.43*(emberBed-.5)))*.92;
        col=temp(max(.0,bed-.15))*bed*.72+shade*.027;
      `)}function E(O,k,it,L){let G=O==="detonation",rt=O==="mist",Q=O==="dust";et(Math.max(4,k*Math.sqrt(F)),G?6:4,`
      float cycle=fract(i+t*.224);
      float angle=tau*(c+origin);
      float rad=.5,fall=1.;
      vec2 skew=vec2(1.);
      ${it}
      float roll=(c-.5)*2.1*cycle*turbulence;
      float shapeNoise=.9+.26*e;
      offset=position.xy*rad*skew*shapeNoise;
      life=vec4(fall,cycle,173.*c+61.*b,roll);
      patchData=vec4(a,b,pos.y,rad*skew.y*shapeNoise);
    `,`
      if(fade<.003||dot(q,q)>1.)discard;
      float localY=patchData.z+q.y*patchData.w;
      vec2 uv=rot(h)*q;
      float phase=(.46+.33*patchData.x)*t;
      vec3 p=vec3(uv*2.74,s+phase*.57);
      p.y-=phase*.6;
      float wobble=.84+.64*turbulence;
      vec3 roll=vec3(n(p*.88),n(p*.94+15.2),n(p*.69+7.13))-.48;
      p+=roll*wobble;
      float f=field(p*1.52);
      float l=length(uv+roll.xy*.37);
      float edge=.65-l+.81*(f-.5)+.19*roll.z;
      float a=smoothstep(-.19,.47,edge)*(1.-smoothstep(.76,1.,length(q)));
      float volume=a*(.6+.77*f);
      float scatter=.0;
      if(detail<2.){
        // Two additional samples along the light vector estimate local optical
        // depth. Gradients below give the near side its smaller self-shadow.
        vec3 incident=vec3(-.25,.37,.11);
        vec3 sampleAt=p*1.52;
        float extinction=.64*n(sampleAt+incident)+.36*n(sampleAt+incident*2.7);
        float shell=1.-smoothstep(.036,.4,abs(edge));
        float wisp=n(sampleAt*3.92+roll*2.19);
        scatter=sat(.49+1.66*(f-extinction)+.53*(wisp-.5));
        volume*=.93+.26*shell*wisp+.1*scatter;
      }
      vec3 normal=normalize(vec3(q+roll.xy*.72,sqrt(max(.0,1.-dot(q,q)))));
      vec2 grad=clamp(vec2(dFdx(f),dFdy(f))*min(49.,.32/max(.001,fwidth(q.x))),-.75,.75);
      float light=sat(.49+dot(normal,vec3(-.44,.63,-.16))+dot(grad,vec2(.26,-.36))-.21*a);
      float rim=1.-abs(normal.z);
      float direct=.22+.53*light+.28*rim+.26*f;
      if(detail<2.)direct*=.68+.54*scatter+.12*rim;
      volume=1.-exp(-1.39*volume);
      
      alpha=volume*fade*${L.toFixed(3)}*(1.+.093*min(detail,3.));
      alpha*=smoothstep(-.03,.095,localY);
      ${G?`
        float core=.81-1.53*age+1.26*(f-.51)-.76*l+.38*roll.y;
        float fire=smoothstep(-.026,.22,core);
        vec3 soot=mix(tint*.16,vec3(.029,.024,.021),ember);
        vec3 cloud=soot*direct+vec3(.083,.065,.044)*light*(.28+rim+age);
        float heat=.34+.84*core+.21*light+.46*(f-.5);
        col=mix(cloud,temp(heat)*(.69+.44*direct),fire);
        col+=tint*(.31+.69*scatter)*exp(-abs(core-.04)*11.)*1.53;
        col+=tint*.12*pow(max(0.,1.-age),3.)*rim;
      `:rt?`
        col=(tint*.67+bright*.15)*(.52+.61*direct);
        alpha*=.63+.58*f;
      `:Q?`
        col=mix(shade,tint,.22+.38*light)*(.54+.55*direct);
        col+=bright*.081*pow(light,3.);
      `:`
        vec3 ash=mix(shade*.79+tint*.36,vec3(.025,.02,.018),ember);
        vec3 silver=mix(bright,vec3(.52,.56,.64),ember);
        col=ash*(.21+.54*direct)+silver*.23*(.08+light*light+rim*.64)*(.59+.51*f);
        col+=silver*.14*scatter*rim*(.7+light);
        float embers=ember*exp(-max(0.,localY)*.89);
        col+=tint*embers*(.19+light*.23+rim*.17)*pulse(t);
        ${s?"col+=tint*exp(-3.48*evt)*direct;":""}
      `}
    `)}if(D||X){let O=`
      rad=(.51+cycle*1.12)*(.86+.5*d);
      pos.y=.089+5.1*cycle;
      pos.xz=polar(angle)*(.095+.45*cycle)*e;
      pos.xz+=polar(2.4*t-7.6*cycle)*.23*turbulence*cycle;
      pos.xz+=air*cycle*cycle*.56;
      fall=smoothstep(.0,.048,cycle)*(1.-smoothstep(.51,1.,cycle));
    `;l&&(O=`
      rad=(.09+.54*cycle)*(.69+.5*d);
      pos.y=.25+cycle*4.29;
      pos.xz=polar(angle)*.1*f+air*cycle*cycle*.34;
      pos.xz+=polar(2.6*t-10.4*cycle)*.25*cycle*turbulence;
      fall=smoothstep(.0,.065,cycle)*(1.-smoothstep(.46,1.,cycle));
    `),n&&e==="flame"&&(O+=`
      pos.y=.91+pos.y*.91;
      pos.xz*=1.34;
      rad*=1.14;
      fall*=smoothstep(.07,.31,cycle);
    `),n&&e==="projectile"&&(O+=`
      pos*=.72; rad*=.58;fall*=.8;
    `),t.highSmoke&&(O=`
      rad=1.84+c;
      pos=vec3((d-.5)*10.,3.41+e*1.12,(f-.5)*4.);
      pos.xz+=air*(cycle-.5)*.8;
      skew=vec2(1.37,.78);
      fall=sin(cycle*3.14159);
    `),X&&!t.risingMist&&(O=`
      cycle=fract(a+t*(.112+.034*e));
      pos=vec3((d-.5)*9.,.23+.46*e+.37*cycle,(f-.5)*6.8);
      pos.xz+=air*(cycle-.5)*1.44;
      rad=1.05+1.6*cycle;
      skew=vec2(1.68,.46);
      fall=smoothstep(.0,.19,cycle)*(1.-smoothstep(.69,1.,cycle));
    `),(t.horizontalSmoke||x)&&(O=`
      rad=(.14+1.11*cycle)*(.84+.52*d);
      pos=vec3(-2.56+cycle*5.2,1.68+cycle*.6,0.);
      pos.yz+=polar(angle)*cycle*.76*e;
      pos.xz+=air*cycle*cycle*.41;
      fall=smoothstep(.0,.09,cycle)*(1.-smoothstep(.43,1.,cycle));
    `),n&&e==="dust"&&(O=`
      rad=.31+cycle*.66;
      pos.xz=polar(angle)*cycle*1.64+air*cycle*.27;
      pos.y=.1+.72*cycle;
      fall=sin(cycle*3.14159);
    `),s&&(O=`
      cycle=evt/period;
      float expansion=1.-exp(-cycle*7.);
      rad=.43+expansion*(.71+.91*e);
      pos.xz=polar(angle)*(.41+.91*e)*expansion+air*cycle*cycle*.59;
      pos.y=.23+expansion*(.49+1.33*f)+cycle*2.36;
      fall=smoothstep(.0,.16,cycle)*(1.-smoothstep(.4,.99,cycle));
    `),E(X?"mist":"smoke",n?13:X?19:l?32:22,O,n?.48:X?.34:l?.68:.84)}if((_||a==="burst")&&E("dust",M?24:$?26:19,M?`
      pos=vec3((d-.5)*11.,.11+e*e*4.,(f-.5)*5.);
      pos.x+=4.*(cycle-.5);
      pos.xz+=air*(cycle-.5)*2.;
      rad=1.19+1.54*cycle;
      skew=vec2(1.36,.71);
      fall=sin(cycle*3.14159);
    `:`
      cycle=${s?"evt/period":"fract(t*.57)"};
      cycle=max(.0,cycle-.08*b);
      float expansion=1.-exp(-cycle*5.);
      float range=${s?"3.47":$?"1.63":"2.52"};
      rad=(.23+expansion*.92)*(.67+.65*f);
      pos.xz=polar(angle)*range*(.4+.73*d)*expansion;
      pos.xz+=air*cycle*cycle*.28;
      pos.y=.09+cycle*(.31+.8*e);
      ${$&&!s?`
        float eddy=sin(3.*angle+2.3*expansion);
        rad*=.58+.24*e;
        pos.y+=.32*expansion*(.6+eddy);
        pos.xz+=polar(angle)*expansion*(.63*eddy+.21*e);
        pos.x+=cycle*.67;
      `:""}
      ${t.fallingDust?"pos.y=4.83-4.52*cycle;":""}
      skew=vec2(1.24,.66);
      fall=smoothstep(.0,.053,cycle)*(1.-smoothstep(.24,.91,cycle));
    `,s?.47:$?.61:.79),a==="burst"&&(et(1,8,`
      pos.y=.81;
      offset=position.xy*(3.25+evt*1.48);
      life.x=exp(-evt*7.9);
    `,`
      float d=length(q);
      float ray=exp(-abs(q.y)*71.-abs(q.x)*4.);
      float optics=exp(-d*6.37)+.19*ray;
      col=bright*5.4;
      alpha=fade*optics*(1.-smoothstep(.31,.94,d));
    `,{add:!0,textured:!1}),w||E("detonation",17,`
      cycle=max(0.,evt-.051*a)/(period*(.62+.31*c));
      float k=1.-exp(-cycle*9.);
      pos.xz=polar(angle)*k*(.28+1.56*b)+air*.47*cycle*cycle;
      pos.y=.41+k*(.31+1.76*(1.-b)+.77*e)+cycle*1.67;
      rad=.29+(1.27+.54*b)*k;
      fall=1.-smoothstep(.28,.92,cycle);
    `,1.15)),a==="burst"&&y<3&&t.heavyBurst&&et(1,5,`
      float cycle=sat(evt/(period*.39));
      float radius=(1.-pow(1.-cycle,3.6))*${W?"2.64":"4.29"};
      pos=vec3(position.x*radius,.061,position.y*radius);
      pos.xz+=air*cycle*cycle*.083;
      life=vec4(smoothstep(.0,.054,cycle)*(1.-smoothstep(.16,.97,cycle)),cycle,origin,.0);
    `,`
      float d=length(q);
      if(d>1.)discard;
      vec3 p=vec3(q*4.71,s-age*2.17);
      float grains=field(p);
      float r=d-.74+.17*(grains-.5);
      float front=exp(-abs(r)*36.);
      float trail=exp(-abs(r+.13)*8.71)*smoothstep(.23,.71,grains);
      col=mix(shade*.75+tint*.36,temp(.47+.41*front),front*(1.-age));
      alpha=(.57*front+.46*trail)*fade*(1.-smoothstep(.84,1.,d));
    `),a==="burst"&&t.heavyBurst&&(et(21*Math.sqrt(F),7,`
      float cycle=sat((evt-a*.072)*(.94+.38*b));
      float u=uv.y,front=1.-exp(-cycle*6.7);
      float stretch=front*(.16+.84*u);
      float dist=stretch*(2.24+2.35*d);
      vec3 direction=normalize(vec3(cos(c*tau),.24+1.52*e,sin(c*tau)));
      pos=vec3(0.,.47,0.)+direction*dist;
      pos.y-=dist*dist*.058*cycle;
      pos.xz+=air*cycle*cycle*.17;
      pos.xz+=polar(tau*d+u*5.7+cycle)*stretch*.097*turbulence;
      vec2 sp=(mat3(modelViewMatrix)*direction).xy;
      vec2 side=vec2(-sp.y,sp.x)/max(.15,length(sp));
      offset=side*position.x*(.08+.18*f)*(.49+.52*sin(u*3.14159))*(1.14-.76*u+cycle*.38);
      life=vec4((1.-smoothstep(.24,.98,cycle))*smoothstep(.0,.07,cycle),cycle,71.*a+origin,u);
    `,`
      if(fade<.003)discard;
      vec3 p=vec3(q.x*1.17,h*12.7-age*5.3,s);
      float grit=field(p);
      float edge=.13+grit*.71-abs(q.x+.52*(grit-.5));
      float a=smoothstep(-.1,.37,edge)*smoothstep(.01,.29,h)*(1.-smoothstep(.89,1.,h));
      float temperature=(1.-age)*.67+grit*.45-.3*abs(q.x);
      float fire=smoothstep(.22,.91,h)*(1.-smoothstep(.19,.62,age));
      col=mix(vec3(.026,.022,.021)*(grit+.5),temp(temperature),fire);
      alpha=a*fade*(.51+.39*grit);
    `,{segments:13}),m&&et(1,2,`
        float spread=1.-exp(-evt*5.4);
        pos=vec3(position.x*3.14*spread,.016,position.y*3.14*spread);
        life.x=(1.-smoothstep(min(1.62,.79*period),period,evt))*smoothstep(.0,.16,evt);
      `,`
        float r=length(q);
        if(r>1.)discard;
        vec3 p=vec3(q*8.15,origin);
        float crags=field(p);
        float ash=pow(max(0.,1.-r),.64);
        float heat=1.-smoothstep(.0,1.81,evt);
        float seam=pow(1.-abs(n(p*3.36)*2.-1.),13.);
        float coals=pow(crags,3.)*heat*(.41+4.54*seam);
        col=vec3(.014,.009,.006)*crags+tint*coals;
        alpha=fade*(1.-smoothstep(.37,.88,r+.47*(crags-.5)));
      `)),a==="sparks"||a==="burst"||_){let O=e==="vortex",k=!n&&a==="sparks"&&!!t.strikeSparks,it=n&&!O&&!s&&!x,L=a==="burst"?570:O?815:M?1320:_?236:k?692:n?317:612,G=O?`
      float spin=tau*b+time*(1.9+1.6*e)+u*4.;
      float r=.36+.94*u+.51*u*u+.94*pow(c,1.3)+.58*(1.-u)*e;
      pos.xz=polar(spin)*r;
      pos.xz+=polar(spin*1.04-1.6*time)*(.13+.21*u)*turbulence;
      pos.xz+=air*u*u*(.13+.34*e);
      pos.y=.14+u*(4.88+1.26*f);
    `:x?`
      pos=vec3(-2.87+u*6.1,1.54+u*u*1.31,0.);
      pos.yz+=polar(angle)*u*(.21+1.36*c);
      pos.xz+=air*u*u*.38;
    `:M?`
      pos.xz=vec2(16.*(u-.5),8.*(e-.5))+air*(u-.5);
      pos.y=.17+b*b*4.73+sin(9.*u+d*9.)*.13*turbulence;
    `:s||k||_?`
      float power=${_?"1.99":k?"3.83":"4.04"};
      float travel=(1.-exp(-u*3.79))*power;
      pos.xz=polar(angle)*travel*(.23+.82*c);
      pos.xz+=air*u*u*.22;
      pos.y=${_?".13":".61"}+travel*(.32+.81*e)-power*u*u*2.08;
      ${k?"pos.x+=.66*travel;pos.x-=1.52;pos.y+=.46;":""}
      ${t.elevatedDust?"pos.y+=2.66;":""}
      if(pos.y<0.)pos.y=-.17*pos.y*exp(-abs(pos.y));
    `:`
      
      pos.xz=polar(angle+.93*u)*(.29+pow(c,.85)*(.68+u*1.36));
      pos.xz+=.18*polar(u*8.34+time*2.4+angle)*turbulence;
      pos.xz+=air*(u*u)*(.26+.41*e);
      pos.y=.04+u*(3.52+1.66*f);
      ${it?"pos*=.88;":""}
    `;et(L*F,11,`
      float angle=tau*b,rate=.34+.41*d;
      ${k?"rate=.95+.54*d;":""}
      ${x?"rate+=.68;":""}
      float cycle=fract(a+t*rate),exposure=.018+.022*pow(f,2.);
      ${s?"cycle=(evt-a*.19)/(1.11+.95*d);rate=1./(1.11+.95*d);":""}
      ${_&&!M?"cycle=(fract(t*.57)-a*.04)*1.58;rate=.9;":""}
      ${k?"cycle=fract(t*1.29-a*.053)*(.92+.64*d);rate=1.29*(.92+.64*d);":""}
      float alive=smoothstep(.0,.072,cycle)*(1.-smoothstep(.59,1.,cycle));
      vec3 p0=vec3(.0);
      for(int k=0;k<2;k++){
        float lag=k==0?exposure:0.;
        float u=sat(cycle-lag*rate),time=t-lag;
        ${G}
        if(k==0)p0=pos;
      }
      vec2 delta=(mv(pos).xy-mv(p0).xy)/scaleOf();
      float speed=length(delta);
      vec2 along=speed>.0001?delta/speed:vec2(0.,1.);
      float size=(.008+.017*pow(d,4.))*(.67+.4*e);
      float trail=.5*speed*(.11+.89*c)*${_?".37":"1."};
      pos=mix(p0,pos,.5);
      offset=along*position.x*(trail+size*1.75)+vec2(-along.y,along.x)*position.y*size*2.1;
      life=vec4(alive,cycle,trail/size,1.41*d);
      patchData.x=.54+.46*sin(angle*41.+t*7.+c*23.);
    `,`
      float lead=(abs(q.x)*(s+1.75)-s)*.76;
      float r=length(vec2(max(.0,lead),q.y*2.1));
      float taper=.64+.36*q.x;
      float pin=exp(-r*r*5.61);
      float trail=exp(-r*r*1.38);
      trail*=.84+.16*smoothstep(-.63,.88,q.x);
      float flicker=.54+.48*patchData.x;
      float intensity=flicker*taper*(.51+.57*h);
      alpha=fade*intensity*(pin+.49*trail);
      col=temp(.62+.39*(1.-age)+.12*q.x+.21*pin)*(1.02+.72*intensity);
      ${_||w?"col=mix(shade*.44,tint*.83,patchData.x);alpha*=1.24;":""}
    `,{textured:!1,add:!_&&!w})}return(O,k=0,it=0)=>{j.seconds.value=O,j.air.value.set(k,it)}}import*as Pt from"three";var je=new Map;function xe(d,t){for(let a of d.split(" "))je.set(a,t)}xe("aura heal vines crystals runes empower vault biome celestia grimoire ritual",0);xe("dust ripple wave splash fountain waterfall burst quake crack cataclysm tide frontier",1);xe("trail slash blade spirit gesture breath duel",2);xe("orb implosion nova portal rift elemental curse psyche fracture",3);xe("bolt beam laser wall vortex flame plumes smoke pyre umbra tempest",4);xe("shards sparks web mythos prism babylon conflux",5);xe("wind",6);function Ge(d){return!d.mod&&d.main!==!1&&d.shieldMode!=="still"&&je.has(d.kind)}var ye;function To(){if(!ye){ye=new Uint8Array(16384*2);let a=Ae(381047);for(let z=0;z<ye.length;z+=2)ye[z]=a();for(let z=0;z<128;z++)for(let S=0;S<128;S++)ye[2*(S+128*z)+1]=ye[2*((S+23&127)+128*(z+13&127))]}let t=new Pt.DataTexture(ye,128,128,Pt.RGFormat);return t.magFilter=t.minFilter=Pt.LinearFilter,t.wrapS=t.wrapT=Pt.RepeatWrapping,t.needsUpdate=!0,t}var Oe=`
  uniform float seconds,gain,depthScale,curl,profile,spread,extent,pitch,seed,drift;
  uniform vec3 rise;
  uniform vec3 ink,hue,fire;
  uniform vec2 air,thrust;
  uniform vec2 reaction;
  varying vec4 source;
  uniform sampler2D lattice;
  float noise3(vec3 p){
    vec3 g=floor(p),w=fract(p);
    w=w*w*(3.-2.*w);
    vec2 uv0=(g.xy+w.xy+g.z*vec2(23.,13.)+.5)/128.;
    vec2 k=texture2D(lattice,uv0).rg;
    return mix(k.r,k.g,w.z);
  }
`,Ja=`
  attribute vec4 strand;
  const float tau=6.28318530718;
  // r controls radius. s is a position on a continuous path, never a
  // sprite's screen coordinate. Each pass samples the same field.
  vec3 advect(float s){
    float a=strand.x*tau+seed;
    float k=strand.y,d=strand.z;
    float sweep=seconds*drift;
    float side=strand.w>.5?1.:-1.;
    float twist=sin(a+s*4.67+sweep*1.72)*curl;
    float launch=reaction.x;
    float r=spread*(.43+.64*d);
    float y=(s-.5)*extent;
    vec3 p;
    if(profile<.5){
      // Shafts in a shallow conical fan, with two independently revolving
      // layers in front of and behind the emitter.
      a+=sweep*.47+(.3+.59*pitch)*s+.178*twist;
      r*=.38+1.08*s+.09*twist;
      p=vec3(r*cos(a),.18+extent*s*(.58+.47*k),r*sin(a));
    }else if(profile<1.5){
      a+=sweep*.56+s*(1.12+.55*k)+.1*twist;
      r*=.71+.36*k+.48*launch;
      p=vec3(cos(a)*r,.2+extent*(.16+.63*k)+.14*twist,r*sin(a));
    }else if(profile<2.5){
      // Inclined arcs are aligned with the last real cut.
      float angle=(s-.5)*1.32+a+sweep*.94;
      float tilt=pitch+.21*twist+thrust.y*.49;
      float edge=r*(.86+.25*launch);
      vec2 plane=vec2(edge*cos(angle),.54*edge*sin(angle)+.48*side);
      p=vec3(plane.x*cos(tilt)-plane.y*sin(tilt),extent+dot(plane,vec2(sin(tilt),cos(tilt))),
        edge*.86*sin(angle)+.73*side);
    }else if(profile<3.5){
      a+=sweep*side+(s-.5)*2.21;
      r*=.78+.23*cos(2.*a+sweep)+.16*twist+.24*launch;
      float tilt=pitch+.87*side;
      p=vec3(r*cos(a),extent+r*sin(a)*cos(tilt),r*sin(a)*sin(tilt)+side*.38);
    }else if(profile<4.5){
      a+=s*1.76+sweep+.23*twist;
      r*=(.62+.69*s)*(1.+launch*.36);
      p=vec3(r*cos(a),rise.x+extent*s*(.63+.59*k),r*sin(a));
      p.xz+=s*s*rise.y*air;
      p.x+=s*rise.z;
    }else if(profile>5.5){
      vec2 dir=length(air)>.06?normalize(air):vec2(1.,0.);
      float phi=a+s*8.6-sweep;
      vec2 xz=mat2(dir.x,dir.y,-dir.y,dir.x)*vec2((s-.5)*8.9,cos(phi)*r*.69);
      p=vec3(xz.x,2.4+.62*r*sin(phi)+.23*twist,xz.y);
    }else{
      float yaw=a+sweep*.41;
      float ray=r*(.1+1.32*s+.29*launch);
      p=vec3(cos(yaw)*ray,extent+sin(yaw)*ray*.79+twist*.18,(k-.5)*(1.+3.81*s));
    }
    p.xz+=air*min(1.13,s*s)*.061;
    p.z*=depthScale;
    p.xy+=thrust*launch*.43;
    p.y=max(.048,p.y);
    return p;
  }
`,Mo=Oe+Ja+`
  varying vec3 eye,entry;
  varying vec4 horizon;
  void main(){
    float u=.33+.36*strand.y+.13*sin(seconds*.93+strand.x*tau);
    vec3 center=advect(u);
    vec3 delta=advect(u+.085)-advect(u-.085);
    vec3 axis=normalize(delta+vec3(.00001,.00001,.0));
    vec3 wing=normalize(cross(axis,abs(axis.z)>.94?vec3(0.,1.,0.):vec3(0.,0.,1.)));
    vec3 back=cross(wing,axis);
    float width=(.286+.52*strand.z)*(.68+.106*spread);
    if(profile>3.5&&profile<4.5)width*=min(.78,.28+.36*spread);
    float span=clamp(length(delta)*1.84,.49,2.52);
    if(profile>.5&&profile<1.5)span*=1.34;
    vec3 radius=vec3(width,span,width*(.49+.51*depthScale));
    mat3 basis=mat3(wing,axis,back);
    vec3 viewer=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
    eye=transpose(basis)*(viewer-center)/radius;
    entry=position;
    vec3 surface=center+basis*(radius*entry);
    horizon=vec4(vec3(wing.y,axis.y,back.y)*radius,center.y);
    source=vec4(strand.x,strand.y,center.z,strand.w);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(surface,1.);
  }`,So=Oe+`
  varying vec3 eye,entry;
  varying vec4 horizon;
  void main(){
    vec3 ray=normalize(entry-eye);
    // entry is close to the origin and maintains precision for distant cameras.
    vec3 middle=entry-ray*dot(ray,entry);
    float d2=dot(middle,middle);
    if(d2>=1.)discard;
    float halfChord=sqrt(1.-d2);
    float height=dot(horizon.xyz,middle)+horizon.w;
    float ground=smoothstep(-.04,.24,height);
    vec3 p=middle*vec3(1.55,2.29,1.55)+vec3(5.*source.y,-seconds*.56,51.*source.x+seconds*.18);
    float k=noise3(p);
    float haze=noise3(p+ray*.68*halfChord);
    float eddy=noise3(p*2.39+vec3(k,0.,haze)*curl);
    float field=.31*k+.32*haze+.37*eddy;
    float slope=.68+.61*(k-haze);
    float fog=smoothstep(.15,.83,field)*halfChord*(1.-d2);
    float edge=exp(-abs(field-.55)*26.)*halfChord*(1.-d2);
    float shade=clamp(.24+slope*.48+.26*source.w,0.,1.);
    vec3 paint=mix(ink,hue,.34+.43*shade);
    vec3 light=mix(paint,fire,.1+.17*shade);
    float nearSide=smoothstep(-.5,2.,source.z);
    float alpha=(.176*fog+.055*edge)*ground*gain*(1.-.39*nearSide);
    vec3 c=light*(.57+.63*slope)+hue*reaction.y*.27;
    gl_FragColor=vec4(c,clamp(alpha,0.,.39));
  }`,Ao=Oe+Ja+`
  varying vec2 st;
  void main(){
    st=vec2(uv.x,uv.y*2.-1.);
    vec3 point=advect(uv.x);
    vec3 tangent=advect(uv.x+.012)-advect(uv.x-.012);
    vec4 projected=modelViewMatrix*vec4(point,1.);
    vec2 axis=(modelViewMatrix*vec4(tangent,.0)).xy;
    vec2 side=vec2(-axis.y,axis.x)/max(.0001,length(axis));
    float size=.14+.26*strand.z+.17*reaction.x;
    projected.xy+=st.y*side*size*length(modelViewMatrix[0].xyz);
    source=vec4(strand.x,strand.y,point.z,smoothstep(.02,.24,point.y));
    gl_Position=projectionMatrix*projected;
  }`,Fo=Oe+`
  varying vec2 st;
  void main(){
    float u=st.x;
    float wave=sin(u*3.141592);
    float textureFlow=noise3(vec3(6.*u-seconds*drift*2.,16.*source.x,source.y*8.+seconds*.41));
    float dist=abs(st.y+.39*(textureFlow-.5)*curl);
    float edge=max(.024,.62*fwidth(dist));
    float contour=(1.-smoothstep(.0,.046+edge,dist))*min(1.,.049/edge);
    float glow=exp(-dist*5.7);
    float thread=contour*textureFlow+glow*.23;
    float flare=smoothstep(.19,.81,textureFlow);
    float tap=source.w*gain*wave*wave*(.31+.69*flare)*(1.-smoothstep(.63,1.,abs(st.y)));
    float alpha=tap*thread*(.31+.32*reaction.y);
    gl_FragColor=vec4(mix(hue,fire,.48*contour+.15),min(.68,alpha));
  }`;function Qa(d,t){if(!Ge(t)||t.volume===0)return null;let a=Math.min(3,Math.max(t.quality==="eco"?2:0,t.lod|0)),z=je.get(t.kind),S=g=>({value:g}),Z=(t.seed??t.id??0)>>>0,F=ae(Z),T=F(),n=F()>.5?1:-1,[e,s,D]=t.colors.map(g=>S(new Pt.Color(g))),X=t.scaleTag==="small"?.71:t.scaleTag==="epic"?1.09:1,_=([2.24,2.87,2.48,2.63,1.42,3.21,2.31][z]+.51*(T-.5))*X,W=[5.33,.81,2.27,2.53,4.61,2.36,2.4][z],y=new Pt.Vector3(.09,0,0),x=t.kind==="plumes"?Math.floor(t.variant/8):-1;x>=0&&(y.set(x===0?1.08:x===3?.73:.24,x===3?.1:.67,x===3?-3.47:0),_=x===0||x===3?.47:x===4?.23:.77,W=x===3?3.46:4.62),(t.kind==="flame"||t.kind==="smoke")&&(_=t.candleFlame?.18:.61*X,W=t.candleFlame?3.84:4.64,y.y=t.kind==="smoke"?.43:.22),(t.kind==="umbra"||t.kind==="pyre")&&(_*=1.28);let I={seconds:S(0),rise:S(y),gain:S(1),depthScale:S(t.parallax??1),curl:S(t.turbulence??1),profile:S(z),spread:S(_),extent:S(W),pitch:S(n*(.27+.79*T)),seed:S(T*6.283),drift:S(n*(.43+.44*F())),ink:e,hue:s,fire:D,lattice:S(To()),reaction:S(new Pt.Vector2),air:S(new Pt.Vector2),thrust:S(new Pt.Vector2)},b=[],l=[11,8,6,4][a],M=Float32Array.from({length:l*4},F);for(let g=0;g<l;g++)M[4*g]=(g+.38*M[4*g])/l;function $(g,ht,et,E,O=!1){let k=Fe(g,l,{strand:[M,4]}),it=Xt({uniforms:I,transparent:!0,depthWrite:!1,forceSinglePass:!0,side:O?Pt.DoubleSide:Pt.FrontSide,blending:Pt.AdditiveBlending,vertex:ht,fragment:et}),L=new Pt.Mesh(k,it);L.name=E,L.renderOrder=O?7:1,L.frustumCulled=!1,d.add(L),b.push(L)}$(new Pt.BoxGeometry(2,2,2),Mo,So,"Refracted air"),a<2&&!["plumes","dust","waterfall","smoke","flame","burst","splash"].includes(t.kind)&&$(new Pt.PlaneGeometry(1,1,a===0?37:24,1),Ao,Fo,"Glancing rays",!0);let w=Ve(t),A=["smoke","flame","wind","dust","plumes","sparks"].includes(t.kind),B=t.kind==="vault"?.48:A?t.candleFlame?.18:.52:["curse","umbra","rift","psyche","elemental","pyre"].includes(t.kind)?1.39:1,m=(t.volume??1)*B*(t.style==="natural"?.66:t.style==="toon"?.63:t.look==="ink"?1.13:1),j=t.duration||3,J=Pt.MathUtils.smoothstep;return(g,ht=0,et=0)=>{let E=t.loop?g/j%1:Math.min(1,g/j),O=t.loop?1:J(E,.024,.22)*(1-J(E,.72,.993)),k=0,it=0,L=0,G=0;for(let rt of w){let Q=(E-rt.at)*j;if(Q<0||Q>1.3)continue;let U=Math.exp(-2.87*Q)*rt.power;k+=U*8.6*Q,it+=U,L+=U*(rt.x||0),G+=U*(rt.y||0)}I.seconds.value=t.loop&&t.kind==="vault"?1.31*Math.sin(E*Math.PI*2):g,I.reaction.value.set(Math.min(1,k),Math.min(1,it)),I.thrust.value.set(L,G),I.air.value.set(ht,et),I.gain.value=O*m*(1+.47*Math.min(1,it));for(let rt of b)rt.visible=I.gain.value>.003}}import*as le from"three";var Vo={vault:[.39,.4,2.4,4.6,.79],spirit:[.79,-.41,1.81,5.75,.71],biome:[.38,.86,2.64,4.4,.95],frontier:[.41,-.49,2.61,2.4,1.3],celestia:[.72,.35,3.62,5.8,.77],mythos:[.52,.62,2.62,5.3,.77],gesture:[.36,-.65,2.45,3.85,1.04],grimoire:[.67,-.29,2.41,4.4,.7],curse:[-.23,-1.08,2.31,5.18,1.07],pyre:[1.49,.72,2.54,5.4,1.33],prism:[.69,.75,2.86,5.11,1.2],breath:[.48,.68,2.61,3.79,.92],tempest:[-.86,-.52,2.45,4.6,.72],psyche:[-.41,.86,2.46,4.13,1.2],umbra:[1.07,-.63,2.59,4.41,1],ritual:[.94,.83,2.61,6.1,.96],duel:[.83,-.56,2.62,4.1,.82],babylon:[-.52,.46,3.45,5.9,.95],dust:[.18,.34,1.35,1.35,.61]},Co=ae,to=`
  uniform vec3 lowTint,tint,hot;
  uniform float seconds,phase,swirl,age,strike,weight,style,soil;
  uniform vec2 breeze,thrust;
  uniform vec4 flow;
  varying vec2 plane;
  varying vec4 power;
`,Bo=to+`
  attribute vec4 pick;
  vec3 advect(float t){
    float a=pick.x*6.28318,b=pick.y,c=pick.z,h=pick.w;
    float time=t*flow.x;
    float theta=a+flow.y*t*(.46+c)+.26*swirl*sin(2.4*b+1.24*t+c*5.2);
    float v=fract(b+time*(.14+.089*h));
    float rad=flow.z*(.25+.95*c+.12*swirl*sin(6.28318*v+time+a));
    float height=.08+flow.w*v;
    float offset=age+t-seconds;
    float kick=1.-exp(-max(0.,offset)*(1.61+2.*h));
    float push=kick*weight;
    if(soil>.5){
      float delay=b*.15;
      float life=clamp(phase*1.52-delay,0.,1.);
      float range=pow(life,.76)*(.5+2.35*pick.z);
      rad=range*(1.+.39*cos(a*3.+1.7));
      theta=a+.15*t;
      height=.09+(1.-life)*life*5.5*b*(.27+c);
    }else{
      float spin=smoothstep(.15,.43,phase)*(1.-smoothstep(.42,.88,phase));
      rad*=1.-.33*swirl*spin*(1.-c)+.32*push;
      height+=1.2*push*(.3+h)*sin(a+b*4.);
    }
    vec2 xz=vec2(cos(theta),sin(theta))*rad;
    xz+=.12*breeze*(v-.31);
    xz.y+=soil>.5?0.:1.71*(h-.33);
    vec3 loc=vec3(xz.x,height,xz.y);
    loc.xy+=thrust*push*1.09;
    return loc;
  }
  void main(){
    vec3 p=advect(seconds);
    vec4 local=modelViewMatrix*vec4(p,1.);
    vec2 dv=(modelViewMatrix*vec4(p-advect(seconds-.018),0.)).xy;
    float speed=length(dv);
    vec2 d=normalize(dv+vec2(.0001));
    float blur=smoothstep(.64,3.84,abs(p.z));
    float scale=.014+.023*pick.w+.102*blur+.012*strike;
    if(soil>.5)scale*=.87;
    vec2 size=vec2(scale+min(.098,speed*.86),scale);
    local.xy+=mat2(d.x,d.y,-d.y,d.x)*(position.xy*size);
    gl_Position=projectionMatrix*local;
    float v=fract(pick.y+seconds*flow.x*(.14+.089*pick.w));
    float fade=smoothstep(0.,.18,v)*(1.-smoothstep(.74,1.,v));
    float pulse=.14+.72*pow(.5+.5*cos(seconds*4.+pick.z*25.),3.);
    if(soil>.5){
      float life=phase*1.52-.15*pick.y;
      fade=smoothstep(.0,.11,life)*(1.-smoothstep(.59,.98,life));
      pulse=.38+.49*pick.w;
    }
    plane=position.xy;
    power=vec4((pulse+.55*strike)*fade*smoothstep(.04,.18,p.y),blur,pick.z,pick.w);
  }`,$o=to+`
  void main(){
    vec2 q=plane;
    float r=length(q);
    float aa=min(.42,.54*fwidth(r));
    float spot=1.-smoothstep(.075,.29+aa,r);
    float lens=exp(-4.*r*r)*.16+.054*exp(-abs(r-.58)*12.);
    float shape=mix(spot+.16*exp(-6.*r*r),lens,power.y);
    float glint=exp(-14.*abs(q.x*q.y)-r*2.)*smoothstep(.82,.98,power.w);
    vec3 c=mix(tint,hot,power.z*.88)*(1.+strike*.37);
    c=mix(c,lowTint,.47*power.y);
    float alpha=(shape+.41*glint)*power.x*style;
    gl_FragColor=vec4(c*1.27,min(1.,alpha));
  }`;function eo(d,t){let a=Vo[t.kind],z=t.kind==="dust";if(t.kind==="vault"&&t.loop||t.mod||!a||t.lod>1||t.quality==="eco"||z&&!t.groundDust||t.shieldMode==="still")return;let S=Co(t.seed??t.id),Z=Ve(t),F=Z.filter(y=>["blast","quake","splash"].includes(y.type)&&y.power>.3).map(y=>({point:y.point||[0,y.type==="blast"?1.68:.14,0],at:y.at,power:y.power*.86,ground:y.type!=="blast"})),T=F.length&&t.lod===0&&!z?xa(d,t,F,ga(S)):null,n=Math.max(16,Math.round((t.density??1)*(z?560:498)*(t.style==="natural"?.76:1))),e=me({count:n,attributes:{pick:[Je(n,4,S),4]}}),s=y=>({value:y}),D=t.colors.map(y=>s(new le.Color(y))),X={seconds:s(0),phase:s(0),age:s(-1),strike:s(0),weight:s(0),swirl:s(t.turbulence??1),lowTint:D[0],tint:D[1],hot:D[2],thrust:s(new le.Vector2),breeze:s(new le.Vector2),style:s(t.style==="natural"?.69:1),flow:s(new le.Vector4(...a)),soil:s(+z)},_=new le.Mesh(e,Xt({uniforms:X,transparent:!0,blending:le.AdditiveBlending,depthWrite:!1,vertex:Bo,fragment:$o}));_.renderOrder=8,_.name="Drift · secondary transport",_.frustumCulled=!1,d.add(_);let W=le.MathUtils.smoothstep;return(y,x,I)=>{let b=y/t.duration;X.breeze.value.set(x,I),X.phase.value=t.loop?.31:b,X.seconds.value=y,X.style.value=(t.style==="natural"?.68:1)*(t.loop?1:W(b,0,.135)*(1-W(b,.78,1)));let l,M=0;for(let $ of Z)$.at<=b&&(l=$);l&&(M=(b-l.at)*t.duration),X.age.value=l?M:-1,X.strike.value=l?l.power*Math.exp(-M*4.3):0,X.weight.value=l?a[4]*l.power:0,X.thrust.value.set(l?.x??0,l?.y??0),T?.(b,x,I)}}var Po=`dust splash ripple steps shards leaves sparks motes quake trail wind wave waterfall mist burst rain snow
  smoke vortex bolt beam rainbow aurora meteor projectile eclipse stars crack fireflies web fountain flame flag
  crystals slash aura runes orb vines implosion nova shield laser wall heal portal`,oo=[[Po,{}]],ut=(d,t)=>oo.push([d,t]);ut("dust steps splash ripple smoke rain snow mist wind leaves motes fireflies waterfall fountain wave flame sparks burst shards stars",{basic:ya});ut("vortex",{basic:Ia,detailed:Ya});ut("flame smoke burst dust sparks mist",{detailed:Za});ut("splash ripple rain snow waterfall fountain wave",{detailed:Xa});ut("bolt portal laser beam orb",{detailed:Ka});ut("portal",{detailedWhen:d=>d.realm});ut("splash ripple fountain wave waterfall",{wetLens:ia});ut("meteor wind steps vortex flame shield",{upgrade:_a});var Io=new Map([["cuts",oa],["freeze",aa],["conduct",ea],["dissolve",ta],["drain",sa],["bloom",la]]);ut("nova wave ripple motes trail vines",{upgrade:d=>d.mod||d.subject==="cloud"?null:Io.get(d.surfaceResponse)});ut("steps",{loopRestart:!0});ut("dust",{camera:{rig:"dust"}});ut("splash ripple",{camera:{rig:"surface"}});ut("steps",{camera:{rig:"trail"}});ut("shards crystals",{camera:{rig:"crystal"}});ut("leaves wind flag",{camera:{rig:"wind"}});ut("sparks motes stars fireflies",{camera:{rig:"particles"}});ut("quake crack",{camera:{rig:"ground"}});ut("trail slash",{camera:{rig:"edge"}});ut("wave",{camera:{rig:"sea"}});ut("waterfall",{camera:{rig:"cascade"}});ut("mist rain snow",{camera:{rig:"weather"}});ut("burst nova",{camera:{rig:"blast"}});ut("smoke",{camera:{rig:"smoke"}});ut("vortex",{camera:{rig:"vortex"}});ut("bolt beam laser",{camera:{rig:"beam"}});ut("rainbow aurora eclipse",{camera:{rig:"sky"}});ut("meteor",{camera:{rig:"meteor"}});ut("projectile",{camera:{rig:"flight"}});ut("web shield wall",{camera:{rig:"field"}});ut("fountain",{camera:{rig:"jet"}});ut("flame",{camera:{rig:"flame"}});ut("aura heal",{camera:{rig:"aura"}});ut("runes",{camera:{rig:"sigil"}});ut("orb implosion",{camera:{rig:"orbit"}});ut("vines",{camera:{rig:"growth"}});ut("portal",{camera:{rig:"portal"}});ut("waterfall meteor",{camera:{slope:-1}});ut("fountain smoke",{camera:{slope:1}});ut("trail",{camera:{centre:-.79}});ut("meteor",{camera:{move:Ha}});ut("projectile",{camera:{follow:Na,anchor:"Flight anchor"}});ut("shield rain snow motes smoke mist wave",{camera:{calm:!0}});ut("smoke vortex flame burst mist dust rain snow wind leaves steps fountain waterfall splash ripple wave",{flat:ha});ut("portal",{flat:ma,covers:["runes"]});ut("flame meteor",{look:{hot:!0,fiery:!0}});ut("burst",{look:{fiery:!0,light:19}});ut("bolt",{look:{light:16}});ut("portal orb",{look:{light:12}});ut("smoke dust leaves rain snow splash mist wind motes ripple shards waterfall steps wave vortex",{look:{light:1.8}});ut("vortex",{look:{glow:8.1}});ut("steps",{look:{close:!0}});var ao=d=>d&&typeof d=="object"&&!Array.isArray(d)&&Object.getPrototypeOf(d)===Object.prototype;function jo(d,t){let a={...d};for(let[z,S]of Object.entries(t))a[z]=ao(S)&&ao(d[z])?{...d[z],...S}:S;return a}var Re=new Map;for(let[d,t]of oo)for(let a of d.trim().split(/\s+/))Re.set(a,jo(Re.get(a)??{kind:a},t));var Go=[{key:"transport",build:eo},{key:"volume",build:Qa,main:!0,supports:Ge}],ql=Ne({key:"classic",kinds:[...Re.values()].map(De),layers:Go,fallback:De({kind:"*",basic:Pa})});export{ql as default};
