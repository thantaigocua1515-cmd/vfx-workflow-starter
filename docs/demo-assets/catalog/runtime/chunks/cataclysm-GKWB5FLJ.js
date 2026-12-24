/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as Dt}from"./chunk-ZC5GZ5SZ.js";import{a as Ct,c as Lt}from"./chunk-3PYJLW22.js";import"./chunk-CUZXXIUU.js";import{e as At}from"./chunk-ATRET4PC.js";import"./chunk-ND7VJBCE.js";import{a as wt}from"./chunk-EBVVJZJG.js";import"./chunk-EXPUXHHD.js";import"./chunk-IYWVHLT3.js";import{n as Tt}from"./chunk-WCF6RCN4.js";import"./chunk-ZRFPKG5E.js";import"./chunk-RRLCB7T7.js";import*as b from"three";function t1(st,x){let dt=x.variant??x.id-1501,lt=Math.floor(dt/12),k=dt%12,{sin:m,cos:v,sqrt:Yt,pow:Zt,exp:it,abs:$t,max:W,min:K,floor:Q,PI:E}=Math,D=2*E,L=t=>W(0,K(1,t)),X=t=>L(t)**2*(3-2*L(t)),S=t=>1-(1-L(t))**3,nt=(t,n,e)=>it(-((t-n)**2)/(e*e)),ht=x.style==="cinematic",tt=x.style==="toon",$=x.quality==="eco"?0:ht?2:1,mt=W(0,K(3,x.lod|0)),pt=$>0&&mt<2,St=(x.seed??x.id)>>>0,I=wt(St^2904274034),ut=Ct(I),C=[0,1,0],H=[0,0,1],u=[0,.036,0],G=[0,0,0],F=(t,n,e,f=1)=>[n*v(t),e,n*m(t)*f],g=(t,n,e,f)=>[t[0]+n,t[1]+e,t[2]+f],_=(t,n,e)=>[t[0]+(n[0]-t[0])*e,t[1]+(n[1]-t[1])*e,t[2]+(n[2]-t[2])*e],V=t=>({value:t}),Y={clockX:V(0),phaseX:V(0),windX:V(new b.Vector2),startX:V(I()*9.7),vitalX:V(1),darkX:V(new b.Color(x.colors[0])),midX:V(new b.Color(x.colors[1])),lightX:V(new b.Color(x.colors[2])),noiseX:V(ut),fluxX:V(x.turbulence??1),modeX:V(tt?0:ht?3:x.style==="natural"?2:1),affinityX:V(k)},vt=`
    #define CALDERA_DETAIL ${pt?1:0}
    uniform vec3 darkX,midX,lightX;
    uniform vec2 windX;
    uniform float clockX,phaseX,startX,vitalX,fluxX,modeX,affinityX;
    const float tau=6.28318530718;
    varying vec2 uvX;
    varying vec4 styleX;
    varying vec3 localX;
  `,jt=`
    uniform sampler2D noiseX;
    float n2(vec2 p){
      vec2 f=fract(p);
      return texture2D(noiseX,(floor(p)+f*f*(3.-2.*f)+.5)/256.).r;
    }
    float fb(vec2 p){
      mat2 m=mat2(1.71,1.27,-1.27,1.71);
      float v=n2(p);p=m*p+.84;
      #if CALDERA_DETAIL
        v=.56*v+.27*n2(p);p=m*p+.74;
        return v+.17*n2(p);
      #else
        return .67*v+.33*n2(p);
      #endif
    }
    float halo(float d,float v){return exp(-abs(d)*v);}
    float ink(float d,float w){
      float a=clamp(.65*fwidth(d),.00065,.036);
      return 1.-smoothstep(w-a,w+a,abs(d));
    }
  `,ot=[];function O(t,n,e,f,o,{blend:l=!0,parts:s=1,extra:i="",noise:a=!0}={}){let c=new b.InstancedBufferGeometry().copy(new b.PlaneGeometry(2,2,s,1)),r=["aStart","aFinish","aParam","aHint"].map(T=>{let U=new b.InstancedBufferAttribute(new Float32Array(e*4),4);return U.setUsage(b.DynamicDrawUsage),c.setAttribute(T,U),U});c.instanceCount=0;let d=Tt({uniforms:Y,transparent:!0,side:b.DoubleSide,depthWrite:!1,forceSinglePass:!0,blending:l?b.AdditiveBlending:b.NormalBlending,chunks:["sat","rot"],vertex:vt+`
        attribute vec4 aStart,aFinish,aParam,aHint;
        ${i}
        void main(){
          styleX=aParam;
          uvX=position.xy;localX=vec3(0.);
          float t=clockX;
          vec4 mv=modelViewMatrix*vec4(aStart.xyz,1.);
          float unit=length(modelViewMatrix[0].xyz);
          ${f}
          gl_Position=projectionMatrix*mv;
        }`,fragment:vt+(a?jt:"")+`
        void main(){
          vec2 q=uvX;
          float t=clockX,s=styleX.x;
          vec3 col=midX;
          float alpha=1.;
          ${o}
          alpha*=styleX.z*vitalX;
          if(alpha<.0014)discard;
          if(modeX<.5){
            alpha=floor(alpha*5.+.68)*.2;
            col=floor(min(col,vec3(1.25))*5.+.32)/5.;
          }else if(modeX<1.5)col=min(col*1.12,vec3(1.46));
          gl_FragColor=vec4(clamp(col,vec3(0.),vec3(8.)),sat(alpha));
        }`}),p=new b.Mesh(c,d);p.name="VFX · "+t,p.frustumCulled=!1,p.renderOrder=n,st.add(p);let P={n:0,finish(){if(p.visible=this.n>0,c.instanceCount=this.n,!!this.n)for(let T of r)T.clearUpdateRanges(),T.addUpdateRange(0,this.n*4),T.needsUpdate=!0},write(T,U,qt,Nt,Ht,zt,Bt=0,Ut=0,rt=G,Wt=0){if(qt<.001||zt<.002||this.n>=e)return;let et=this.n++;r[0].setXYZW(et,T[0],T[1],T[2],qt),r[1].setXYZW(et,U[0],U[1],U[2],Ut),r[2].setXYZW(et,Nt,Ht,zt,Bt),r[3].setXYZW(et,rt[0],rt[1],rt[2],Wt)}};return ot.push(P),P}let Et=O("Seals",3,92,`
    vec3 n=normalize(aFinish.xyz);
    vec3 x=normalize(cross(abs(n.y)>.96?vec3(0.,0.,1.):vec3(0.,1.,0.),n));
    vec3 y=cross(n,x);
    vec2 p=rot(aParam.w)*position.xy*aStart.w;
    mv=modelViewMatrix*vec4(aStart.xyz+x*p.x+y*p.y,1.);
  `,`
    float r=length(q);
    if(r>1.) discard;
    float a=atan(q.y,q.x+.00001);
    float d=r-.825;
    if(modeX<.5){
      float point=.52+.48*cos(floor(a*8./tau+.5)*3.14159);
      float y=abs(fract(a*8./tau+.5)-.5);
      float graphic=step(abs(r-.74),.033)+step(.68,r)*step(r,.93-y*.61)*point;
      graphic+=step(abs(r-.55),.014)+step(abs(d),.008);
      if(s>1.5)graphic=step(.3,r)*step(r,.92-.64*y);
      col=mix(midX,lightX,step(.753,r));
      alpha=.84*graphic*step(r,.95);
    }else if(modeX<1.5){
      vec2 paint=rot(5.*r-t*.63)*q;
      float grain=fb(paint*6.8+vec2(startX,-t*.47));
      float brush=.78+.22*sin(a*3.+t*.84);
      float stroke=ink(d+(grain-.48)*.17*brush,.062*brush);
      float trace=ink(d+.131+(grain-.52)*.11,.018*brush);
      float edge=ink(d+.215-.068*sin(a*4.-1.4*t),.013);
      col=mix(midX,lightX,smoothstep(.71,.91,r))*(.77+.36*grain);
      alpha=stroke+.76*trace+edge*.79;
      if(s>1.5)alpha=pow(max(0.,1.-r),2.);
    }else{
    float k=styleX.y;
    if(s<.5){
      float count=10.+2.*mod(affinityX,4.);
      float phi=fract(a*count/tau+.5)-.5;
      float theta=(abs(phi)-.5)*tau/count;
      float teeth=step(.24,fract(a*count*3./tau));
      float radial=r*cos(theta);
      float seg=ink(d,.004)+ink(r-.781,.003)+ink(r-.708,.0025);
      seg+=ink(radial-.76,.003)+ink(radial-.49,.003);
      seg+=teeth*ink(r-.799,.006);
      float ring=ink(length(vec2(phi*.31,r-.643))-.048,.0035);
      float ray=ink(phi*.25,.003)*(step(.54,r)-step(.725,r));
      float mark=ink(abs(phi)*.33+abs(r-.635)-.091,.004);
      float center=ink(r-.28,.004)+ink(r*cos((abs(fract(a*3./tau+.5)-.5))*tau/3.)-.226,.003)*step(r,.5);
      float light=.92*seg+.74*mark+.56*ring+.71*ray+.67*center;
      float veil=halo(d,11.)+halo(r-.635,12.)*.64;
      col=midX*(.62+veil)+lightX*light*1.56;
      alpha=.11*veil+.74*light;
    }else if(s<1.5){
      float u=fb(rot(r*1.13-t*.43)*q*6.+t*.41);
      float f=fb(q*21.+u*1.83);
      d+=fluxX*(u-.5)*.084;
      float stripe=halo(d,77.)+.39*halo(d+(f-.5)*.073,48.);
      float foam=sat(.49+1.4*(f-.47))*halo(d,10.);
      #if CALDERA_DETAIL
        float shear=n2(q*58.+f*1.77+vec2(.73*t,u));
        float curl=d+.064+.086*(f-.5)+.011*(shear-.5);
        float echo=ink(curl,.0035)+.25*halo(curl,38.);
        stripe+=echo*(.23+.46*shear);
        foam*=.6+.77*shear;
      #endif
      col=midX*(.89+foam)+lightX*stripe*1.8;
      alpha=(.19*foam+stripe*.95+.11*max(0.,-d))*smoothstep(.0,.45,r);
    }else if(s<2.5){
      float n=fb(q*8.+startX);
      float f=fb(q*29.+n);
      float v=sin(a*11.+3.7*n+f*1.38);
      float cut=halo(v,24.)+halo(sin(a*23.+6.2*f),64.)*.32;
      float rift=halo(d+.17*(f-.5),54.)+.43*halo(d+.08+n*.22,67.);
      col=darkX*.46+midX*1.49*(cut+rift)+lightX*1.4*cut;
      alpha=(.28*n+cut+rift)*(1.-smoothstep(.67,.99,r));
    }else{
      float w=fb(q*4.2-t*.31);
      float glint=exp(-r*r*5.);
      col=mix(midX,lightX,glint*.64);
      alpha=glint*(.62+.44*w);
    }
    }
    alpha*=1.-smoothstep(.9,1.,r);
  `),Mt=O("Cores",5,42,`
    mv.xy+=unit*position.xy*aStart.w*1.44;
    uvX*=1.44;
    localX=vec3(modelViewMatrix[0].z,modelViewMatrix[1].z,modelViewMatrix[2].z)/max(.001,unit);
  `,`
    float r=length(q);
    if(r>1.44)discard;
    float z=sqrt(max(0.,1.-r*r));
    vec2 p=rot(.36*t+styleX.w)*q;
    float c=fb(p*3.+vec2(startX-t*.3,z*1.47+localX.x));
    float l=fb(10.*p+vec2(z*2.7,c*1.67)-t*.41);
    float d=r-1.+.11*(c-.5)*fluxX;
    float edge=halo(d,21.);
    float zone=1.-smoothstep(-.03,.026,d);
    float white=halo(d+.062*(l-.47),71.);
    #if CALDERA_DETAIL
      vec2 uv=rot(t*.18+1.47*z)*p;
      float mist=n2(uv*16.+vec2(c*3.1,l*2.7));
      float lace=d+.04*(l-.47)+.095*(mist-.28);
      white+=.57*ink(lace,.0047)+.42*halo(lace,39.);
      edge*=.73+.52*mist;
    #endif
    vec2 f=rot(z*3.1+2.*c-t*.7)*p;
    float g=fb(f*9.+vec2(1.6*l,t*.85));
    float threads=halo(g+.46*c-.68,32.);
    vec3 coat=midX*.89*edge+lightX*(.66*white+.63*threads*edge);
    if(s<.5){
      col=darkX*.4+midX*(.43+.64*c+.67*g*g)+lightX*(2.71*exp(-r*4.7)+.75*threads)*z;
    }else if(s<1.5){
      vec3 n=normalize(vec3(q,z)+vec3(l,c,g)*.26-.13);
      float diffuse=max(0.,dot(n,normalize(vec3(-.72,.42,.3))));
      float fissure=halo(l+.36*c-.67,98.)+.33*halo(c-.53,61.);
      col=vec3(.11,.097,.083)*(.18+.82*diffuse)*(.41+g)+darkX*.08;
      col+=((1.05+styleX.y)*midX+(.15+.54*styleX.y)*lightX)*fissure;
      coat*=.65;
    }else{
      float ripples=halo(sin(27.*r+12.*c+t),4.);
      col=darkX*.031+midX*(.17*ripples*edge);
      coat+=midX*.47*halo(d,6.);
    }
    alpha=zone+sat(edge*1.5+white)*(1.-smoothstep(1.,1.41,r));
    col+=coat;
    if(modeX<.5){
      float sky=dot(vec3(p,z),vec3(-.64,.72,.24));
      vec3 cel=mix(darkX*.29,midX,step(-.16,sky));
      cel=mix(cel,lightX,step(.66,sky));
      if(s>1.5)cel=mix(darkX*.18,midX*.47,step(.6,sky));
      col=mix(cel,vec3(.006,.007,.013),step(.931,r));
      col=mix(col,lightX,step(.994,r));
      alpha=1.-smoothstep(1.02,1.04,r);
    }else if(modeX<1.5){
      float angle=atan(p.y,p.x+.0001)+r*2.7;
      float brush=sin(angle*4.+c*4.+l*.87);
      float hull=r-1.+.084*(l-.59)+.08*brush;
      float light=.48+.68*dot(vec3(p,z),vec3(-.64,.51,.2))+.18*brush;
      col=mix(darkX*.47,midX,sat(light));
      if(s>1.5)col*=.24;
      col+=lightX*(.79*ink(hull,.032)+.47*ink(brush+.13,.103));
      col+=midX*.76*ink(hull+.11,.026);
      alpha=1.-smoothstep(-.01,.04,hull);
    }else if(modeX<2.5){
      float fine=fb(p*35.+c*2.+l*.81);
      float crag=fb(p*63.+vec2(l,c)+fine*.83);
      vec3 n=normalize(vec3(q,z)+vec3(fine,crag,c)*.32-.16);
      float daylight=sat(dot(n,normalize(vec3(-.68,.7,.34))));
      vec3 soot=mix(vec3(.016,.017,.021),darkX*.39+vec3(.137,.136,.128),daylight);
      vec3 stone=soot*(.12+1.23*crag+fine*.71);
      col=col*(s<.5?.71:.46)+stone*zone*(s>1.5?.15:1.);
      alpha=max(zone,alpha*.83);
    }
  `,{blend:!1}),gt=O("Light crowns",10,144,`
    mv.xy+=unit*position.xy*aStart.w;
  `,`
    float r=length(q);
    float core=exp(-31.*r*r);
    float veil=exp(-r*3.6)*(1.-smoothstep(.75,1.,r));
    float streak=styleX.w*exp(-abs(q.y)*121.-abs(q.x)*4.7);
    col=mix(midX,lightX,sat(core+streak))*(.36+1.86*core+1.92*streak);
    alpha=.42*veil+.67*core+streak;
    #if CALDERA_DETAIL
      if(s<3.&&modeX>1.5){
        vec2 axis=q/max(.001,r);
        float corona=n2(axis*13.+startX);
        float glint=pow(corona,5.)*veil;
        col+=lightX*glint*.81;alpha+=.67*glint;
      }
    #endif
    if(s>3.){
      float a=fb(q*3.7+startX-vec2(.18*t,t*.76));
      float b=fb(q*8.+a*1.6-vec2(.24*t,.16*t));
      col=mix(vec3(.062,.065,.067),midX*.39,sat(a+b-.36));
      alpha=smoothstep(.27,.94,a+.44*b)*(1.-smoothstep(.16,1.04,r));
    }
    if(modeX<.5){
      float spikes=length(q)*.91+sqrt(abs(q.x*q.y))*3.6;
      alpha=step(spikes,.63);
      col=mix(lightX,midX,step(.42,spikes));
    }else if(modeX<1.5)alpha*=.76;
    else if(modeX<2.5&&s<3.)alpha*=.48;
  `,{noise:!0}),Ft=O("Tory energii",7,172,`
    vec3 a=aStart.xyz,b=aFinish.xyz;
    vec3 c=.5*(a+b)+aHint.xyz;
    float f=uv.x,k=aParam.x;
    vec3 pos=mix(mix(a,c,f),mix(c,b,f),f);
    vec3 v=mat3(modelViewMatrix)*mix(c-a,b-c,f);
    vec2 side=normalize(vec2(-v.y,v.x)+vec2(.0001));
    float size=aStart.w;
    float pulse=max(0.,sin(f*3.14159265));
    float N=t*3.82+aParam.w;
    float amp=fluxX*size*pulse;
    float n=sin(f*13.+N)+.6*sin(f*24.-N*1.63)+.25*sin(f*41.+2.4*N);
    float curve=amp*n*(k<.5?.24:k>2.5?.54:0.);
    if(k>2.5&&k<3.5)curve+=amp*1.32*sin(f*9.+N);
    if(k>3.5)curve=0.;
    mv=modelViewMatrix*vec4(pos,1.);
    mv.xy+=unit*side*(size*position.y+curve);
    uvX.x=f;
    localX=vec3(length(b-a),size,aHint.w);
  `,`
    float f=q.x,d=abs(q.y),phi=styleX.w;
    float weight=styleX.y;
    float cap=smoothstep(.0,.06,f)*(1.-smoothstep(.93,1.,f));
    if(s<.5){
      float g=fb(vec2(f*5.-3.2*t,d*3.7)+phi);
      float y=q.y+.33*(g-.5)*fluxX;
      float w=fb(vec2(9.*f-t*6.,q.y*11.)+g*1.7);
      float plume=halo(y,4.2)*pow(g+.36,3.);
      float stripe=halo(y,22.);
      float tendril=halo(y-.31*sin(f*16.-t*4.+g*2.7),39.);
      float cloud=.29*halo(d,2.13)*w*w;
      if(modeX>1.5&&modeX<2.5){
        tendril*=.18;
        stripe*=.61;
        plume=halo(y,2.46)*pow(w+.31,3.);
      }
      float core=stripe+.69*tendril+cloud;
      #if CALDERA_DETAIL
        if(modeX>1.5){
          float fiber=n2(vec2(f*23.-t*5.,q.y*17.+phi)+w);
          float edge=y+.53*(g-.48)-.22*sin(f*15.+phi-t*3.2);
          float twist=ink(edge,.016)*(.38+.78*fiber);
          float filigree=halo(edge+.085*(fiber-.5),31.);
          plume*=.72+.57*fiber;
          core+=.33*twist+.34*filigree;
        }
      #endif
      if(modeX<1.5){
        float panel=.18+.085*sin(f*12.-t*9.+phi)+.045*sin(f*37.+t*9.);
        cloud=ink(y+.25*sin(12.*f+t*4.),.023);
        core=ink(y,panel)+.6*cloud;plume=ink(y,panel+.11);
      }
      alpha=cap*(core+.72*plume+.08*cloud);
      col=midX*(.69+plume)+lightX*core*2.33;
    }else if(s<2.5){
      bool blade=s>1.5;
      float boundary=blade?mix(.09,.194,smoothstep(.74,.77,f)):.94;
      boundary*=smoothstep(.0,blade?.118:.57,f);
      if(blade){
        boundary+=.71*max(0.,1.-abs(f-.795)*27.);
        boundary-=.126*smoothstep(.814,.86,f);
        boundary+=.097*max(0.,1.-abs(f-.966)*29.);
      }else{
        boundary*=1.-.33*f;
        boundary*=1.-smoothstep(.94,1.,f);
      }
      if(modeX<.5)boundary*=1.+.16*step(.6,f);
      float grad=fb(vec2(f*5.7,q.y*2.7)+phi);
      float ridge=blade?.0:.26*sin(phi)*boundary;
      float outline=ink(d-boundary,.018);
      float bevel=1.-smoothstep(-.012,.012+min(.18,fwidth(q.y)),q.y-ridge);
      float sharp=halo(q.y-ridge,22.);
      float split=halo(grad-.47,39.);
      float light=bevel*.34+.21*sharp+.37*split;
      col=mix(darkX*.92,midX*1.14,light)+lightX*(.83*outline+.38*sharp+.67*pow(grad,7.));
      if(blade)col+=midX*.35+lightX*.26*bevel;
      #if CALDERA_DETAIL
        if(modeX>1.5){
          float grain=n2(vec2(f*(blade?18.:38.),q.y*(blade?47.:21.))+phi);
          float spark=halo(grad-.62+grain*.14,35.);
          col*=.81+.34*grain;
          col+=lightX*(blade?sharp*.5:.19*spark);
        }
      #endif
      if(modeX<.5)col=mix(midX*.29,lightX,step(d,boundary*.46));
      float aa=clamp(.56*fwidth(d-boundary),.014,.18);
      alpha=1.-smoothstep(boundary-aa,boundary+aa,d);
    }else if(s<3.5){
      float filament=halo(q.y,8.82);
      #if CALDERA_DETAIL
        float fork=.28*sin(23.*f+phi+t*2.)*sin(f*3.14159);
        filament+=.38*ink(q.y+fork,.023)*n2(vec2(f*22.-t*3.,phi));
      #endif
      col=midX*1.1+lightX*filament*3.86;
      alpha=(filament*1.7+.23*halo(d,3.8))*cap;
    }else{
      float w=pow(max(0.,sin(3.141593*f)),.58);
      float g=fb(vec2(f*3.-t*2.,q.y*6.)+phi);
      float edge=modeX<1.5?.036:.27;
      float v=.29+.43*g;
      float crest=halo(q.y-v*w,21.);
      col=midX*(.68+g)+lightX*(.66*crest+1.65*halo(d,6.));
      alpha=cap*(1.-smoothstep(w*v-edge,w*v+edge,d))*(.36+g);
    }
    if(modeX<.5&&(s<.5||s>2.5)){
      float shape=sin(f*3.141593)*.52+step(.71,f)*.24;
      float radius=abs(q.y-.16*sign(sin(21.*f+phi)));
      vec3 cel=mix(lightX,midX,step(shape*.47,radius));
      col=mix(cel,vec3(.014,.007,.023),step(shape,radius));
      alpha=1.-smoothstep(shape+.103,shape+.12,radius);
    }
    alpha*=1.-smoothstep(.81,1.,d);
  `,{parts:($===2?[74,54,34,21]:[48,38,27,17])[mt],blend:!tt}),Xt=W(78,Q((x.density??1)*(tt?180:$===2?1670:$===1?830:440))),yt=O("Shard rain",11,Xt,`
    float age=phaseX,peak=aHint.x;
    float delay=aStart.w*.092;
    float a=aStart.x*6.2831853;
    float speed=aStart.y;
    float vertical=aStart.z;
    float fall=max(.0,age-peak-delay);
    float flight=sat(fall/(.213+.19*speed));
    float gather=1.-smoothstep(.0,peak+.04,age+delay*.35);
    float arc=a+gather*(1.9+3.1*speed)+flight*.46;
    float spread=(1.-exp(-4.3*flight))*(.69+4.21*speed);
    float radius=gather*(1.23+4.2*speed)+spread;
    radius+=aFinish.w*(1.-flight)*(.83+1.1*(1.-gather));
    float h=aHint.y*(1.-flight)*(1.-gather)+gather*(.23+vertical*5.8)+flight*(1.-flight)*(1.+16.*vertical*vertical);
    h+=(1.-flight)*(1.-gather)*(vertical-.18)*aFinish.w*3.;
    if(affinityX==3.)h+=.88*sin(arc*2.1)*flight;
    if(affinityX==8.)arc+=.84*sin(4.*age)*flight;
    if(affinityX==10.)h+=2.2*flight;
    vec3 p=vec3(cos(arc)*radius,max(.045,h),sin(arc)*radius*.68);
    vec3 d=vec3(cos(arc),(.5-flight)*vertical*3.4,sin(arc));
    if(flight<.0001)d=vec3(-sin(arc)*radius-cos(arc),.41-vertical,cos(arc)*radius-sin(arc));
    p.xz+=windX*.055*(gather+flight);
    mv=modelViewMatrix*vec4(p,1.);
    vec2 x=normalize((mat3(modelViewMatrix)*d).xy+.0001);
    float scale=.0035+.009*aFinish.y*aFinish.y;
    float trail=(.48+gather*1.7+(1.-flight)*4.2);
    if(modeX<.5){scale*=4.68;trail*=.87;}
    if(modeX>.5&&modeX<1.5)trail*=2.6;
    if(modeX>1.5&&modeX<2.5)trail*=.55;
    mv.xy+=scale*unit*(x*position.x*trail+vec2(-x.y,x.x)*position.y);
    styleX.z=(1.-smoothstep(.22,1.,flight))*(.38+.66*aFinish.z)*(.72+.28*sin(t*9.1+a*59.));
    localX=vec3(aFinish.xyz);
  `,`
    float r=dot(q,q);
    float core=modeX<.5?step(abs(q.x)+abs(q.y),.8):exp(-4.*r);
    col=mix(midX,lightX,localX.y)*(.74+1.65*core);
    alpha=core;
  `,{noise:!1}),{peak:B,height:at,shards:A,bend:Vt}=At(x,I);for(let t=0;t<Xt;t++)yt.write([I(),I(),I()],[I(),I(),I()],I()*.98+.018,1,1,1,0,I()**3,[B,at,0]);yt.finish(),ot.pop();let ct=tt,ft=x.style==="stylized",J=x.style==="natural",Pt=J?.73:ct?.93:1,bt=($===2?1:.8)*(.66+.34*K(1.7,x.density??1)),M=k%2?1:-1,j=(t,n,e=1,f=0,o=1,l=0)=>Mt.write(t,G,n,f,o,e,l),q=(t,n,e=1,f=.17)=>gt.write(t,G,n,0,0,e,f),h=(t,n,e,f=1,o=0,l=0,s=G)=>Ft.write(t,n,e*(ct?1.32:ft?1.13:J?.81:1),o,1,f,l,0,s),N=(t,n,e,f=1,o=0,l=0)=>Et.write(t,n,e,o,0,f,l),z=(t,n,e,f,o)=>N(t,n,e,f*(J?.38:1),J?1:0,o),xt=(t,n=1,e=u)=>N(e,C,t,n,3),R=(t,n,e=3.9,f=1,o=C)=>{n<=0||n>=1||N(t,o,e*S(n),f*(1-n)*1.23,1,.65*n)};function y(t,n,e=1,f=1){if(n<0||n>1)return;let o=f*(1-n);q(t,e*(.59+2.42*S(n*4)),o*(.48+kt(n)*1.27),.37);let l=[t[0],.047,t[2]];xt(e*3,o*.75,l),R(l,n*1.1,e*2.8,o),e>.71&&(N(l,C,e*2.6*S(n*6),o*.93,2,0),R(l,n*1.27-.23,3.7*e,o*.73))}let kt=t=>it(-6*t);function w(t,n,e=1,f=26){if(n<=0||n>=1)return;let o=W(6,Q(f*bt));for(let l=0;l<o;l++){let s=A[l%48],i=l*2.39996+M*.06,a=L(n-s[1]*.047),c=(1-it(-a*5.4))*e*(1.3+s[0]*2.91),r=m(i)*c*(.47+.46*s[3]),d=g(t,v(i)*c,r+3.9*a*(1-a)*s[2],c*.77*(s[1]*2-1));d[1]=W(.073,d[1]);let p=_(t,d,.28+.66*S(a*1.23));h(p,d,(.043+s[2]*.147)*e,(1-a)**2*(.64+.62*s[0]),ft?4:k===2?3:0,l*3.8),s[2]>.77&&q(d,.17+.28*s[1],1-a,.1)}}function It(t,n,e){if(n<=0||n>=1)return;let f=(1-n)**1.37;if(k===3||k===6)for(let o=0;o<4;o++)R(k===3?t:u,n*1.4-o*.092,4.14+o*.31,.78,k===3?[v(o),.25+o*.09,m(o)]:C);else if(k===5){let o=m(E*n)*1.4;j(g(u,0,1.29,0),o,f,2),N(t,H,3.2*(1-n),f,1,e)}else if(k===8)for(let o=0;o<3;o++)z(g(t,0,o*.57,0),[.13*v(e),1,.21*m(e)],2+n*1.6,f,e*M+o*.7);else if(k===7)N(u,C,5*S(n*6),f*1.36,2,1.58);else for(let o=0;o<13;o++){let l=A[o],s=D*o/13,i=1.6+1.66*l[0],a=F(s,i,.07,.63),c=(.51+1.9*l[1])*m(E*L((n-l[2]*.14)*1.17)),r=g(a,v(s)*c*.28,c,m(s)*c*.28);if(k===1)h(r,a,.094+l[3]*.28,f,1,s);else if(k===2)h(t,r,.069,f,3,s,[.21,.97,0]);else if(k===9||k===4)h(g(a,0,3.2*kt(n),0),g(r,0,.78,0),.38,f,k===9?2:0,s);else if(k===10)h(a,r,.164,f,4,s,[m(e+s)*.81,.47,v(s)]);else{let d=_(t,r,L(n*3));h(_(a,d,.44),d,.093,f,4,s,[.21*m(s),.73,.14]),k===0&&q(d,.47,f*.56)}}}let Z=lt===0||lt===2?Dt(st,x,k):null,Rt=[(t,n,e,f)=>{Z.moons(t,n,f);let o=[0,2.6,0],l=t-f;if(q(o,2.67,nt(t,f,.024)*1.5,1),l>0)for(let s=0;s<20;s++){let i=s*2.4,a=A[s],c=S(l/.23)*(.55+3.26*a[0]),r=[(a[1]-.5)*c*.74,2.6+v(i)*c,m(i)*c];h(_(o,r,.58),r,.027+.11*a[2],1-X(l/.18),k===2?3:1,i)}w(o,(t-f)/.39,1.36,37),y(o,(t-f)/.43,1.6),R(o,(t-f)/.29,4.6,.41,[.18,.71,.67])},(t,n,e,f)=>{for(let s=0;s<5;s++){let i=e(s*.046,.76-s*.041),a=5.81-s*.83,c=(3.91-s*.49)*S((t-s*.046)*4.6);z([0,a,0],[.1*m(n+s),1,.13],c,i,M*n*(s%2?.6:-.6)),s>0&&h([0,a,0],[0,a+.89,0],.37,i);for(let r=0;r<3;r++){let d=n*.6+r*D/3+s*.42;q(F(d,c*.833,a),.74,i,.38)}}let o=[0,5.87,0],l=S((t-.27)/.27);h(o,_(o,u,l),1.17,e(.27,.83),0,n),q([0,5.72,0],2.42,e(.13,.74),.66),y(u,(t-f)/.46,1.68),w(u,(t-f)/.41,1.2)},(t,n,e,f)=>{Z.begin(n,t);let o=Q(bt*21);for(let a=0;a<o;a++){let c=A[a],r=(t-.39*c[0]-.01)/.279;if(r<0)continue;let d=[(c[1]-.5)*8.71,.075,(c[2]-.5)*5.7],p=.115+.256*c[3];if(r<1){let P=Z.fall(a,r,c,d,M);Z.stone(P,p,n,a);let T=Z.fall(a,W(0,r-.34),c,d,M);h(P,T,p*(k===6?1.39:1.06),.79,k===2?3:0,a,[.26*m(a),.18*v(n+a),.29]),pt&&h(P,g(T,.38*m(a),-.29,.25*v(a)),p*.27,.55,0,a+3)}y(d,(r-1)*1.6,p*1.88)}let l=X((t-.35)/.32),s=[-2.67*M,6.55,-.86],i=_(s,u,l);Z.stone(i,.93*e(.32,.71),n,11),h(s,i,.53,e(.35,.69),0,2,[.24,.59,-.57]),y(u,(t-f)/.33,1.87),w(u,(t-f)/.32,1.23)},(t,n,e,f)=>{for(let l=0;l<15;l++){let s=D*l/15,i=.27+l*.014,a=(1-L((t-i)/.124)**2)*(3.66+.48*v(3*s)),c=F(s+.85*M*(1-X(t/.4)),2.81,.048,.73),r=g(c,0,a,0);h(r,g(r,.43*v(s),1.87,.43*m(s)),.63,e(.009*l,.83),2,s),q(r,.65,e(.036,.63),.14),y(c,(t-i-.124)/.23,.56)}let o=[0,4.35*(1-L((t-.46)/.18)**2),0];h(o,g(o,0,4.35,0),1.32,e(.36,.86),2),h(o,[0,6.17,0],.59,e(.38,.69)),y(u,(t-f)/.36,1.64),w(u,(t-f)/.31)},(t,n,e,f)=>{let o=[0,2.8,0],l=e(0,.68),s=(.32+1.24*X(t/.39))*(1-X((t-.52)/.13));j(o,s,1,2);for(let i=0;i<4;i++)N(o,[.18,.88,.27+i*.09],s*(1.64+i*.41),l*.72,1,n*.87+i);for(let i=0;i<26;i++){let a=A[i],c=n*M*(.36+a[1]*.83)+i*2.399,r=1-X((t-.15*a[3])/(.64-.15*a[3])),d=(2.51+2.48*a[1])*r,p=g(o,d*v(c),r*(a[2]-.5)*4,d*.51*m(c));h(p,g(p,.44*m(c),.69*r,.41*v(c)),.217*r,l,1,c),i%3===0&&h(p,o,.21,l,4,c,[m(c),1.26*a[2],v(c)])}q(o,3.54,nt(t,.65,.061)*1.83,.77),w(o,(t-f)/.35,1.13,32),R(o,(t-f)/.28,5.3,1.19,H)},(t,n,e,f)=>{let o=[0,3.21,0],l=e(0,.82);j(o,1.57,l,0),j([3.62*M*(1-X(t/.54)),3.21,.26],1.61,l,2),z(o,H,2.78,l,n*.26);for(let s=0;s<24;s++){let i=n*.22+s*D/24,a=e(.015*s,.79);h(g(o,1.63*v(i),1.63*m(i),0),g(o,(1.8+A[s][1])*v(i),(1.8+A[s][1])*m(i),.02),.096,a,4,s)}h([-5.22,3.21,.1],[5.22,3.21,.1],.38,e(.49,.81),0,1.2),q(o,2.97,e(.46,.79),1.25),w(o,(t-f)/.4,1.32),R(o,(t-f)/.43,5.42,1.24)},(t,n,e,f)=>{for(let l=0;l<7;l++){let s=l*E/6,i=[4.26*v(s),1.31+3.68*m(s),-.8],a=[-.4*v(s),-.33*m(s),1],c=e(.036*l,.79-l*.018);z(i,a,1.16,c,n*M*(l%2?1:-1)),j(i,.31*c,1,0),q(i,1.23,c);let r=.29+.04*l;h(i,_(i,u,S((t-r)/.092)),.38,e(r,.765),0,l)}let o=e(.27,.75);z(u,C,3.7,o,n*.7),q(u,2.54,o,.66),w(u,(t-f)/.39,1.37),y(u,(t-f)/.38,1.51)},(t,n,e,f)=>{let o=X(t/f),l=e(0,.73),s=.29+4.06*o,i=[0,s,0];for(let a of[-1,1]){let c=u;for(let r=1;r<=16;r++){let d=r/16,p=n*2.8+d*D*1.67,P=m(E*d)*a*(2.15-.67*o),T=[v(p)*P,s*d,m(p)*P];h(c,T,.31,l,4,r),r%3===0&&q(T,.81,l*.66),c=T}}j(i,.38+.71*o,l,0),z(i,C,1.42+o,l,n),R(i,(t-f)/.29,4.1,1,H),w(i,(t-f)/.3,1.24)},(t,n,e,f)=>{for(let l=0;l<23;l++){let s=l*D/23,i=F(s,3.75,.026,.55),a=.21*A[l][0],c=S((t-a)/.25),r=X((t-.36)/.27),d=.38+2.63*c+A[l][1],p=F(s,4.43-3.97*r,d*c,.57);h(p,i,.39+.26*A[l][2],e(a,.83),1,s),y(i,(t-a)/.33,.41)}let o=4.94*S((t-.22)/.42);h([0,o,0],u,1.24,e(.16,.88),1,n*.21),z([0,o*.74,0],C,2.86,e(.29,.83),n*.24),w([0,3.73,0],(t-f)/.36,1.16),y(u,(t-f)/.37,1.66)},(t,n,e,f)=>{let o=X((t-.23)/.42);for(let s=0;s<12;s++){let i=s*D/12,a=F(i,3.41,.03,.69),c=F(i,3.41*(1-o),S((t-.018*s)*4)*(5.17-2.24*o),.69);h(a,c,.26,e(.018*s,.84),0,i,[o*2.21*v(i),o*2.11,o*2.21*m(i)]),q(c,1.07,e(.015*s,.74),.19),s%3===0&&z(a,C,1.26,e(.05,.81),n*.43)}z(u,C,4.11,e(0,.83),n*.38);let l=[0,2.91,0];j(l,o*.87,e(.44,.8),2),w(l,(t-f)/.35,1.09),R(l,(t-f)/.32,4.64,.97,H)},(t,n,e,f)=>{for(let o=0;o<9;o++){let l=o*D/9,s=[(o-4)*1.06,.042,1.32*m(l*2)],i=o*.037,a=.199+o*.04;z(s,C,1.25,e(i,a+.18),n*M+l);let c=g(s,.18*v(l),.13+3.4*S((t-a)/.11),.18*m(l));h(s,c,.37,e(a,a+.19),0,l),h(c,[0,1.17,0],.12,e(.424+o*.018,.67),3,o),y(s,(t-a)/.211,.53)}j([0,1.17,0],.68,e(.44,.68),0),y(u,(t-f)/.34,1.49),w([0,1.17,0],(t-f)/.31)},(t,n,e,f)=>{let o=X((t-.42)/.24),l=e(0,.72),s=[0,2.71,0];for(let a of[-1,1]){let c=g(s,0,a*2.45*v(o*E),m(o*E)*a*2.45),r=[0,v(o*E),m(o*E)];z(c,r,3.4,l,n*a);for(let d=0;d<12;d++){let p=d*D/12+M*n*.61,P=g(c,2.58*v(p),-2.58*m(p)*r[2],2.58*m(p)*r[1]);h(P,s,.135,l,4,p);let T=_(P,s,.52+.42*m(t*6+p));h(T,g(T,.14,.38,0),.14,l,1,p)}}let i=g(s,0,-2.62*L((t-.53)/.15)**2,0);j(i,.71,e(0,.73),1,t),y(u,(t-f)/.32,1.69),w(u,(t-f)/.31)},(t,n,e,f)=>{let o=X(t/.74),l=e(0,.81),s=[-3.63+7.26*o,5.47,-.74],i=[-4.3+8.56*o,.04,1.48*m(o*E*5)];z(s,[0,.82,.59],1.44,l,-n),j(s,.47,l,1,1.71),h(s,i,.54,l),z(i,C,1.56,l,n),q(i,1.83,l,.39);for(let c=0;c<13;c++){let r=c/12,d=[-4.3+8.56*r,.05,1.48*m(r*E*5)];y(d,(o-r)/.28,.58),r<o&&N(d,C,.84,e(0,.84),2,n*.06)}let a=[4.21,.06,0];y(a,(t-f)/.3,1.51),w(a,(t-f)/.28,1.09)},(t,n,e,f)=>{let o=X(t/f),l=e(0,.72);for(let s=0;s<3;s++){let i;for(let a=0;a<=17;a++){let c=a/17,r=M*(n*1.26-2.81*c)+s*D/3,d=(1.34+2.66*m(E*o))*(1-X((o-.67)*3.1-c*.61)),p=F(r,d,.14+(1-o)*3.73+1.02*(1+v(2*r))*c,.72);i&&h(i,p,.38*(1-c)+.061,l,4,a),a===0&&(j(p,.34,l,0),q(p,1.14,l)),i=p}}z(u,C,3.46,e(.19,.74),n*.71),y(u,(t-f)/.32,1.58),w(u,(t-f)/.33,1.41)},(t,n,e,f)=>{let o=X(t/.42);for(let l=0;l<21;l++){let s=l*2.39996,i=A[l],a=.18+o*(.69+i[0]*2.46)+3.79*L((t-.48-i[1]*.093)/.23)**2,c=e(i[1]*.12,.73+i[2]*.031),r=F(s+M*.42*n*(1-o),1.02+2.89*i[2],a,.67);j(r,.17+i[3]*.27,c,1,o),h(r,g(r,0,-K(a-.03,1.84),0),.14,c,0,l),l%4===0&&y([r[0],.03,r[2]],(t-i[1]*.14)/.28,.51)}z(u,C,4.46,e(.01,.84),-n*.3),h(u,[0,6.1,0],1.17,e(.43,.88),0),w([0,3.47,0],(t-f)/.33,1.46),R(u,(t-f)/.35,4.67)},(t,n,e,f)=>{let l=[0,.03+3.54*(1-L((t-.31)/.24)**3),0],s=g(l,0,5.87,0);z([0,4.41,-.09],H,2.79,e(0,.78),n*.23),h(l,s,2.48,e(0,.81),2),h(g(l,0,.4,0),s,.23,e(0,.85),0),q(l,1.93,e(.13,.68),.72),y(u,(t-f)/.45,1.55),h([-4.72,.23,0],[4.72,.23,0],.54,e(.57,.74)),w([0,1.98,0],(t-.71)/.29,1.36,34),R(u,(t-.71)/.29,5.19)},(t,n,e,f)=>{let o=e(.03,.71),l=[0,2.44,0],s=1-X((t-.47)/.16),i=[];for(let a=0;a<11;a++){let c=a*D/11+n*.23,r=g(l,4.32*v(c)*s,2.27*m(c)*s,1.28*v(3*c)*s);i.push(r),q(r,1.43,e(a*.02,.68),.74),j(r,.148,e(a*.02,.67),0)}for(let a=0;a<11;a++)h(i[a],i[(a+4)%11],.088,e(.072+a*.021,.69),0,a),a%2===0&&h(i[a],l,.113,e(.28,.69),3,a);z(l,H,2.16,o,n),h(l,u,.99,e(.56,.78)),w(l,(t-f)/.36,1.31),y(u,(t-f)/.37,1.37)},(t,n,e,f)=>{for(let o=0;o<18;o++){let l=Q(o*.5),s=o%2?1:-1,i=l*.041,c=[s*(.84+2.87*m(l*.36)),.049,2.32-l*.58],r=e(i,i+.43),d=(1.79+A[l][1]*2.53)*S((t-i)*7.4),p=g(c,s*.44,d,0);N(c,C,1.58,r,2,n*.07),h(c,p,.39,r,0,l),q(p,.84,r),y(c,(t-i)/.33,.46)}h(u,[0,6.2,0],1.73,e(.43,.79)),w(u,(t-f)/.34,1.57,42),y(u,(t-f)/.34,1.81)},(t,n,e,f)=>{let o=[0,2.91,0],s=(.63+1.27*X(t/.39))*(1-X((t-.39)/.17))*(.91+.09*m(n*9.6));j(o,s,1,0);for(let i=0;i<3;i++){let a=i*D/3+n*.42;N(o,[v(a),.61,m(a)],1.26*s,e(0,.59),1,n*i)}q(o,3.48,nt(t,f,.078)*1.36,.87);for(let i=0;i<25;i++){let a=D*i/25,c=S((t-f)/.34),r=4.72*c,d=g(o,v(a)*r,m(a)*r*.69,A[i][1]*c*2.4);h(o,d,.11+A[i][3]*.21,e(f,.89),4,i,[m(a)*.41,v(a)*.31,0])}w(o,(t-f)/.44,1.35,34);for(let i=0;i<3;i++)R(o,(t-f-i*.051)/.33,4.22+i*.48,1.14,[.36*i,.19*i,1])},(t,n,e,f)=>{let o=[0,3.51,-.66],l=e(0,.73);j(o,1.54,l,2),z(o,H,2.66,l,n*.28);for(let i=0;i<9;i++){let a=i*E/8,c=[4.34*v(a),1.16+4.48*m(a),-1.11],r=e(i*.023,.66+i*.012);z(c,H,.89,r,-n+i);let d=[c[0]*.78,.036,.13],p=_(c,d,L((t-.19-i*.028)/.18)**2);h(p,g(p,.4*v(a),2.11,0),.56,r,2),h(c,p,.19,r),y(d,(t-.37-i*.028)/.26,.5)}let s=[0,1.3,.03];for(let i of[-1,1])h([i*4.85,5.63,.02],s,1.01,e(.49,.78),0,i);q(s,3.1,e(.54,.77),.79),z(u,C,4.02,e(.21,.88),-n*.43),w(s,(t-f)/.33,1.4,42),y(u,(t-f)/.32,1.78)}],_t=Lt(st,x,[{point:[0,at,0],at:B,power:1,ground:at<.57}],ut);return(t,n=0,e=0)=>{let f=L(t/(x.duration||6)),o=L(f+Vt*m(f*D)),l=(a,c)=>X((o-a)/.073)*(1-X((o-c+.083)/.083)),s=t+Y.startX.value;Y.clockX.value=s,_t(o,n,e),Y.phaseX.value=o,Y.windX.value.set(n,e),Y.vitalX.value=Pt*X(o/.043)*(1-X((o-.874)/.126));for(let a of ot)a.n=0;Rt[lt](o,s,l,B);let i=[0,at,0];if(It(i,(o-B)/(1-B),s),xt(3.21,l(0,.94)*.39),J){let a=X((o-B+.12)*7.4);for(let c=0;c<12;c++){let r=D*c/12,d=A[c],p=F(r,.36+(1.46+d[1]*2.05)*a,.08+(d[0]+.43)*a,.69);gt.write(g(p,n*.116*a,0,e*.116*a),G,(.31+1.24*a)*(.51+d[2]),4,0,l(.03,.96)*(.16+.51*a))}}else if(ct){let a=m(E*L((o-B+.05)/.21));for(let c=0;c<20;c++){let r=c*D/20,d=a*(3.25+A[c][1]*1.42),p=g(i,d*v(r),d*m(r)*.76,A[c][0]*.27);h(_(i,p,.29),p,.24*a,a,4,c)}}else if(ft)for(let a=0;a<8;a++){let c=s*.59+a*D/8,r=F(c,3.8,.24+A[a][2]*.94,.72),d=F(c+1.63,3.44,2.52+A[a][1],.72);h(r,d,.34,l(.01+a*.031,.78+a*.018)*.61,4,a,[.92*v(c),.13,.77*m(c)])}for(let a of ot)a.finish()}}export{t1 as cataclysm};
