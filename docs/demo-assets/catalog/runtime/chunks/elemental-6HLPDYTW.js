/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as Z,b as aa}from"./chunk-3PYJLW22.js";import{a as K}from"./chunk-EBVVJZJG.js";import{g as Y}from"./chunk-IYWVHLT3.js";import{n as U}from"./chunk-WCF6RCN4.js";import"./chunk-RRLCB7T7.js";import*as s from"three";function ta(A,a,y,e){let f=a===3,l=a===12,d=a===20,r=e?4:y>.8?10:y>.55?7:4,b=`
    ${f?`
    float rad=1.09+.064*sin(2.4*t);
    vec3 centre=vec3(0.,2.52+.09*sin(t*1.6),.0);
    vec3 radii=vec3(rad,1.23+.09*cos(t*2.7),rad);
  `:l?`
    float r=2.64*smoothstep(.0,.58,phase)+.13;
    vec3 centre=vec3(0.,2.28,0.);
    vec3 radii=vec3(1.,.82,.79)*r;
  `:d?`
    vec3 centre=vec3(.0,2.38,.49);
    vec3 radii=vec3(1.13+.091*sin(t*2.3));
  `:`
    vec3 centre=vec3(.0,2.46,.0);
    vec3 radii=vec3(.76+.17*sin(t*1.47));
  `}
    centre=bent(centre);
    radii*=vec3(reach,heightScale,min(reach,1.07));
  `;return A(f?"wave core":l?"compression front":d?"void lens":"star heart",5,1,1,1,`
    ${b}
    vec3 eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
    vec3 facing=normalize(eye-centre+vec3(.00001));
    vec3 right=normalize(cross(abs(facing.y)<.98?vec3(0.,1.,0.):vec3(1.,0.,0.),facing));
    float sizeMax=max(max(radii.x,radii.y),radii.z);
    float perspective=min(1.43,1.06+.81*pow(sizeMax/max(length(eye-centre),.02),2.));
    p=centre+(right*q.x+cross(facing,right)*q.y)*perspective*sizeMax;
    rayStart=(eye-centre)/radii;
    rayEnd=(p-eye)/radii;
  `,`
    vec3 rd=normalize(rayEnd);
    vec3 closest=rayStart-dot(rayStart,rd)*rd;
    float radius=length(closest);
    float aa=clamp(.84*fwidth(radius),.002,.066);
    if(radius>1.08+aa)discard;
    vec3 lightDir=normalize(vec3(-.48,.76,.53));
    vec3 field=closest*3.68+vec3(.0,t*.53,.21*t);
    float cells=billow(atlas,field+randSeed);
    float rip=slab(atlas,field*3.67+.88*cells);
    float sd=radius-1.+${f?".11*(cells-.5)+.028*(rip-.5)":l?".044*(cells-.5)":".017*(cells-.5)"};
    float edgeLight=exp(-abs(sd)/(.016+aa))*(.023/(.023+aa));
    float cover=1.-smoothstep(-aa-.012,aa+.012,sd);
    float z=sqrt(max(.0,-sd*(2.+sd)));
    vec3 p=closest-rd*z;
    vec3 n=normalize(p+.00001+.059*vec3(cells-.5,rip-.5,.0));
    vec3 domain=p*vec3(3.54,4.87,3.54)+vec3(randSeed,t*.39,-.19*t);
    ${f?`
      float h=billow(atlas,domain+cells*.83);
      float vein=billow(atlas,domain*2.26+vec3(h*.66,0.,.39*t));
      vec3 normal=normalize(n+vec3(h-.5,vein-.5,rip-.5)*.51);
      float fr=pow(1.-sat(dot(-rd,normal)),3.16);
      vec3 reflection=reflect(rd,normal);
      float sky=smoothstep(-.16,.41,reflection.y);
      float glint=pow(sat(dot(reflection,lightDir)),93.);
      vec3 bend=refract(rd,normal,.76);
      float mist=.0;
      float caustics=.0;
      for(int i=0;i<${r};i++){
        float f=(float(i)+.5)/float(${r});
        vec3 drop=p+bend*(2.*z*f);
        vec3 fluid=vec3(drop.x+drop.y*.5,drop.y,drop.z)*vec3(3.8,6.12,3.8);
        float swarm=slab(atlas,fluid+vec3(.23*t,-.73*t,.0)+randSeed);
        float ridge=slab(atlas,fluid*1.34+.63*swarm+1.6*vec3(.24*t,.0,-.17*t));
        mist+=max(.0,swarm*.61+.39*ridge-.38);
        caustics+=exp(-abs(swarm+ridge*.56-.83)*38.)*(.24+.92*f);
      }
      vec3 tint=mix(deep*.46,mid*.83,sat(1.-z*1.1+mist*${(1.6/r).toFixed(4)}));
      col=tint+hot*(caustics*${(1.36/r).toFixed(4)}+.13*h);
      col+=hot*(.5*sky*fr+glint*3.4+.84*edgeLight+pow(fr,.66)*.42);
      col+=hot*(.69*exp(-abs(vein-.54)*46.)*pow(1.-sat(z),.48));
      float boundary=exp(-abs(sd+.036+.01*vein)*36.);
      col+=hot*(1.84*boundary+.33*fr+.71*edgeLight);
      alpha=cover*(.89+.12*fr)+.52*edgeLight;
    `:l?`
      float offset=radius+.08*(cells-.5);
      float echo=exp(-abs(offset-.893)*74.)+.47*exp(-abs(offset-.78)*94.);
      float trail=slab(atlas,closest*10.+2.71*cells+vec3(.0,-t*.58,.0));
      float breath=pow(abs(dot(lightDir,n)),2.);
      float mist=pow(1.-sat(z),1.25)*(.4+.56*trail);
      col=mid*(.44+breath*.86)+hot*(edgeLight*1.93+echo*.65+.91*mist);
      col+=hot*(2.22*edgeLight+.88*echo*smoothstep(.41,.72,cells));
      alpha=cover*(.061+mist*.64+.61*echo*trail)+edgeLight*.94;
      alpha*=1.-smoothstep(.59,.87,phase);
    `:`
      vec2 halo=vec2(length(closest),atan(closest.y,closest.x+.00001));
      float windings=cos(halo.x*36.+6.*cells-t*1.72+sin(halo.y*3.-t)*2.);
      float plasma=billow(atlas,domain*1.8+vec3(.0,t*.61,.37*t)+cells*2.);
      float jet=pow(.5+.5*windings,4.)*smoothstep(.24,.91,plasma);
      float rim=exp(-abs(halo.x-.782)*11.)*(.27+1.44*jet);
      ${d?`
        float horizon=smoothstep(.612,.661,halo.x+.029*(rip-.5));
        col=mix(deep*.015,mid*(.18+jet*2.)+hot*rim*.76,horizon);
        col+=hot*(1.71*exp(-abs(halo.x-.638)*96.)+.54*edgeLight);
        float tilted=closest.y-.31*closest.x;
        float ray=exp(-abs(tilted)*52.)*smoothstep(.56,.71,halo.x);
        col+=mix(mid,hot,.46)*ray*1.72;
        alpha=cover*(1.-smoothstep(.88,1.04,halo.x));
      `:`
        float brightness=pow(sat(.47*cells+.82*plasma+.25*rip),3.7);
        col=mid*(.36+1.78*brightness)+hot*(brightness*1.74+rim+.69*edgeLight);
        alpha=cover*(.78+.22*z);
      `}
    `}
  `),b}function $a(A,a){let y=Number.isInteger(a.variant)?a.variant:a.id-1741,e=Math.floor(y/10),f=y%10,l=(...t)=>t.includes(e),d=l(13,14,15),r=l(0,1,2,3,4,23),w=l(5,10,11,12),b=l(6,7,8,9),v=l(4,23),u=l(17,18),$=l(16),ua=l(19,20,21,22),q=a.style==="cinematic",B=a.style==="natural",C=a.style==="toon",P=a.style==="stylized",O=a.duration||4,I=f===6?1:f===7?2:f===9?3:0,S=[2,1,1,3,2,6,1,2,1,3,8,3,6,5,9,3,6,9,8,12,6,5,3,3][e]+I,h=[1,.81,.62,.43][a.lod]??1,T=a.quality==="eco"?.58:a.quality==="ultra"?1.18:1,x=(a.density||1)*T*(q?1:B?.79:P?.42:.22),ea=[1,.72,1.22,.91,.98,1.24,.82,.62,.48,1.16][f],oa=[1,.78,1.16,.94,.92,1.07,1.08,.94,.84,1.11][f],ia=[1,.83,1.07,.94,1.22,.61,1.1,.98,.91,1.07][f],sa=[1,-1,.86,-1.24,.8,1.04,-.9,1.42,-.8,1.1][f],g=K((a.seed||a.id)^Math.imul(y+7,1799228463)),la=Z(g),o=t=>({value:t}),M={t:o(0),phase:o(0),life:o(1),drift:o(new s.Vector2),atlas:o(la),deep:o(new s.Color(a.colors[0])),mid:o(new s.Color(a.colors[1])),hot:o(new s.Color(a.colors[2])),flowCount:o(S),hand:o(sa),reach:o(oa),heightScale:o(ia),girth:o(ea),variation:o(f),style:o(q?0:B?1:P?2:3),energy:o(a.turbulence??1),randSeed:o(g()*37)},R=`
    ${aa}
    uniform sampler2D atlas;
    uniform vec3 deep,mid,hot;
    uniform vec2 drift;
    uniform float t,phase,life,flowCount,hand,reach,heightScale,girth,variation,style,energy,randSeed;
    varying vec2 uv0,flowCoord;
    varying vec3 world,rayStart,rayEnd,streamNormal;
    varying vec4 info;
    const float tau=6.28318530718;
    float bell(float x){return sat(4.*x*(1.-x));}
    float N(vec2 uv) {
      vec2 f=fract(uv);
      return texture2D(atlas,(floor(uv)+f*f*(3.-2.*f)+.5)/256.).r;
    }
    float V(vec2 m){
      const mat2 r=mat2(1.59,1.39,-1.39,1.59);
      float v=.55*N(m);m=r*m+18.47;
      v+=.26*N(m);
      ${h>.6?"m=r*m+11.25;v+=.13*N(m)+.06*N(r*m);":"v+=.095;"}
      return v;
    }
    vec2 polar(float a){return vec2(cos(a),sin(a));}
    vec3 palette(float h){return mix(mix(deep,mid,sat(2.*h)),hot,sat(2.*h-1.));}
    float lifeOf(float z){return smoothstep(.0,.13,z)*(1.-smoothstep(.59,1.,z));}
    vec3 bent(vec3 p){
      p.x*=reach;
      p.y*=heightScale;
      p.z*=min(reach,1.07);
      p.xz+=drift*min(p.y,5.)*.014;
      if(variation==3.)p.x*=cos(phase*tau*.62);
      if(variation==5.)p.x+=.22*sin(phase*tau*.93+.27*p.y);
      if(variation==7.)p.z+=.34*sin(3.*p.y+phase*tau);
      if(variation==9.)p.xz*=1.+.069*cos(phase*tau*2.-p.y);
      return p;
    }
  `;function n(t,c,m,i,L,da,ma,ha=""){let N=Math.max(1,Math.round(m)),k=new s.InstancedBufferGeometry,_=[],H=[];for(let p=0;p<=L;p++)for(let j=0;j<=i;j++){_.push(j/i,p/L,0);let F=p*(i+1)+j;j<i&&p<L&&Y(H,F,F+1,F+i+1,F+i+2)}k.setIndex(H),k.setAttribute("position",new s.Float32BufferAttribute(_,3));let Q=new Float32Array(N*4),J=new Float32Array(N*4);for(let p=0;p<N;p++)Q.set([g(),g(),g(),g()],p*4),J.set([g(),g(),p,(p+.5)/N],p*4);k.setAttribute("attrA",new s.InstancedBufferAttribute(Q,4)),k.setAttribute("attrB",new s.InstancedBufferAttribute(J,4)),k.instanceCount=N;let va=U({name:"Elemental · "+t,uniforms:M,side:s.DoubleSide,transparent:!0,depthWrite:!1,toneMapped:!1,forceSinglePass:!0,chunks:["sat"],vertex:R+ha+`
        attribute vec4 attrA,attrB;
        void main(){
          float a=attrA.x,b=attrA.y,c=attrA.z,d=attrA.w,e=attrB.x,f=attrB.y;
          float j=attrB.z,i=attrB.w,u=position.x,v=position.y;
          vec2 q=position.xy*2.-1.;
          rayStart=vec3(0.);rayEnd=vec3(0.);streamNormal=vec3(0.);
          uv0=q;flowCoord=position.xy;info=vec4(a,b,c,1.);
          vec3 p=vec3(0.),velocity=vec3(0.,1.,0.);vec2 size=vec2(0.);
          ${da}
          world=(modelMatrix*vec4(p,1.)).xyz;
          vec4 mv=modelViewMatrix*vec4(p,1.);
          vec2 dir=(modelViewMatrix*vec4(velocity,0.)).xy;
          dir/=max(length(dir),1.e-6);
          mv.xy+=mat2(dir.y,-dir.x,dir.x,dir.y)*(q*size)*length(modelViewMatrix[0].xyz);
          gl_Position=projectionMatrix*mv;
        }`,fragment:R+`
        vec3 facet(vec3 rip){
          vec3 n=cross(dFdx(world),dFdy(world));
          return normalize(n*inversesqrt(max(dot(n,n),1.e-18))+rip+vec3(.00001));
        }
        float edge(float x,float target){float w=max(fwidth(x)*.68,.005);return 1.-smoothstep(target-w,target+w,x);}
        void main(){
          vec3 col=hot;
          float alpha=info.w;
          vec2 q=uv0;
          ${ma}
          if(style==1.)col=mix(col,vec3(dot(col,vec3(.23,.66,.11))),.093)*.79;
          if(style==2.)col=mix(col,floor(col*8.+.5)/8.,.44);
          if(style==3.){col=floor(min(col,vec3(1.62))*5.+.41)/5.;alpha=smoothstep(.15,.23,alpha)*.95;}
          alpha*=life;
          if(alpha<.006)discard;
          gl_FragColor=vec4(max(vec3(0.),col),sat(alpha));
        }`}),V=new s.Mesh(k,va);V.frustumCulled=!1,V.renderOrder=c,V.name="Elemental · "+t,A.add(V)}let z=`
    vec3 pointOn(float u,float k){
      float h=phase;
      float ang=k*tau/flowCount;
      float spin=h*tau;
      if(variation==6.)spin-=k*.48;
      if(variation==8.)spin*=1.24;
      vec3 p=vec3(0.);
      ${[`float a=ang+.74*spin+hand*(u*6.51+.65*sin(u*4.2-spin));
      float r=2.22-1.28*u+.41*sin(6.6*u-spin);
      p=vec3(r*cos(a),.16+u*4.33,r*.75*sin(a));`,`float strike=smoothstep(.17,.61,h);float x=2.*u-1.;
      float a=hand*6.1*u+spin+ang;
      p=vec3(mix(-1.3+1.67*cos(a),x*3.13,strike),.24+u*2.7+sin(a)*(1.-.77*strike)+.37*sin(7.*u+spin*2.),1.41*sin(a)*(.92-.64*strike));
      p.y+=bell(u)*sin(2.44*h)*1.3-2.15*smoothstep(.66,1.,h)*u;`,"p=vec3((u-.5)*5.,.04,0.);",`float a=u*tau+ang+.37*spin*hand;
      float tilt=.44+sin(ang+.24*spin)*.72;
      float r=1.99+.22*cos(a*3.+spin);
      p=vec3(1.17*r*cos(a),2.52+r*sin(a)*cos(tilt),r*sin(a)*sin(tilt));
      p.xz=mat2(cos(ang),sin(ang),-sin(ang),cos(ang))*p.xz;`,`float a=ang+u*5.7*hand+spin*.57;float rad=1.07+u*1.43;
      p=vec3(cos(a)*rad,.21+u*2.76+sin(4.5*u+h)*.46,rad*sin(a)*.64);`,`float x=(u-.5)*4.46;
      p=vec3(x*cos(ang)+.56*sin(4.*u+spin+ang),.05+bell(u)*(3.45+.84*sin(ang+spin)),x*sin(ang)*.71+.47*cos(u*5.+spin));`,"","","","",`float a=ang+spin*.43+hand*(u*4.26+sin(3.13*u+spin)*.6);float r=2.17+.52*sin(u*3.76+spin);
      p=vec3(cos(a)*r,.12+u*4.33+.14*sin(3.*a),.68*r*sin(a));`,`float a=u*3.8-1.9+spin*.26-.63;
      float signX=mod(k,2.)<.5?1.:-1.;
      p=vec3(signX*3.11*sin(a),.57+u*2.84+signX*.83*cos(a)+.21*cos(ang),1.46*cos(a)+.36*sin(ang));`,`float a=ang+hand*u*4.47+spin*.3;float r=2.64*smoothstep(.0,.58,h)+.13;
      p=vec3(r*sin(u*3.14)*cos(a),2.28-r*.82*cos(u*3.14),r*.79*sin(u*3.14)*sin(a));`,`float a=ang+hand*u*7.89-spin;float r=1.09+u*.88+.12*cos(3.*a+spin);
      p=vec3(r*1.18*cos(a)+.97*(u-.5),2.31+r*sin(a)+.24*cos(u*4.+spin),4.1*(u-.5));`,`float a=ang+hand*1.13*u+.34*spin;float r=.17+u*2.87;
      p=vec3(cos(a)*r,.13+bell(u)*(2.68+.54*cos(ang*3.+spin))+.63*(1.-u),r*.72*sin(a));`,`float a=hand*6.06*u+ang-spin*.84;
      p=vec3(2.37*cos(a)*sin(4.65*u+spin*.32),.13+u*4.37+.41*cos(a),1.47*sin(a));`,`float a=ang+.36*spin+hand*u;
      float y=.11+u*(3.46+.76*cos(ang));
      float fork=floor(t*10.)+k*7.;
      vec2 noise=vec2(N(vec2(u*19.,fork)),N(vec2(u*36.,fork+44.)))-.5;
      vec2 arc=polar(a)*(.42+u*2.44)+noise*vec2(.73,.64);
      p=vec3(arc.x,y+.46*noise.y,arc.y*.69);`,`float a=ang+.85*sin(4.2*u+ang)+.11*spin;
      float r=.19+pow(u,1.72)*(1.79+.67*sin(ang*7.))+.18*sin(9.*u+ang);
      p=vec3(cos(a)*r,.06+u*(3.73+.71*cos(ang*3.))+.54*sin(3.1*u),r*.77*sin(a));`,`float a=ang+hand*u*3.87+.34*spin+.23*sin(2.*spin+u*4.);
      float r=.44+u*(1.71+.46*cos(ang*5.));
      p=vec3(cos(a)*r,.14+u*(3.47+.71*cos(ang+spin))+.36*sin(u*7.+ang),r*.79*sin(a));`,`float signX=mod(k,2.)<.5?1.:-1.;
      float spread=smoothstep(.0,.48,h);float layer=1.-k/flowCount;
      p=vec3(signX*u*(1.16+1.86*spread),.62+u*(.87+3.26*layer)+1.11*bell(u),.44*cos(ang+u*4.)+.64*bell(u));`,`float a=ang+spin*.68+hand*7.7*u;float r=2.81*(1.-u)+.09;
      p=vec3(r*cos(a),2.38+.76*sin(a)+1.47*cos(ang)*(1.-u),1.96*u-1.32+r*sin(a)*.42);`,`float a=ang+.42*spin+hand*tau*u;float r=1.42+.8*(.5+.5*cos(ang+spin));
      p=vec3(1.28*r*cos(a),2.46+r*(.61*sin(a)+.29*cos(a)),r*sin(a)*cos(ang));`,`float a=ang+u*tau+spin*.29;float r=1.36+.77*cos(a*5.+ang+spin);
      r*=.27+.73*smoothstep(.0,.5,h);
      p=vec3(r*cos(a),2.54+r*sin(a),.82*sin(a*3.+ang));`,`float a=ang+hand*u*tau+.48*spin;float r=1.83+.24*sin(u*5.+spin+ang);
      p=vec3(r*cos(a),2.31+r*.94*sin(a),.95*sin(2.*a+ang));`][e]}
      p.xz+=vec2(.041*sin(u*17.+spin+ang),.052*cos(u*26.-spin+ang))*energy;
      p.y=max(.023,p.y);
      return bent(p);
    }
    vec3 onTrack(float u,float k,float theta,float dist) {
      vec3 p=pointOn(u,k);
      vec3 dir=normalize(pointOn(u+.001,k)-p+vec3(.000001));
      vec3 side=normalize(cross(dir,vec3(.106,.098,.984))+.00001);
      vec3 up=cross(dir,side);
      return p+(side*cos(theta)+up*sin(theta))*dist;
    }
    float trim(float u,float k){
      ${a.loop?"return 1.;":`float start=k/flowCount*(variation==6.?.22:.11);
      float reveal=smoothstep(.0,.43,phase-start);
      float tail=smoothstep(.62,1.,phase);
      return (1.-smoothstep(reveal-.084,reveal+.02,u))*smoothstep(tail-.09,tail+.025,u);`}
    }
  `,E=l(3,12,20,21)?ta(n,e,h,a.quality==="eco"):null,X=`
    vec3 noiseOffset=vec3(macro-.5,fine-.5,grain-.5)*.48;
    vec3 n=${e===2?"facet(noiseOffset)":"normalize(streamNormal+noiseOffset+vec3(.00001))"};
    if(dot(n,cameraPosition-world)<.0){
      n=-n;
      alpha*=.53;
    }
    vec3 eye=normalize(cameraPosition-world);
    float fresnel=pow(1.-sat(abs(dot(n,eye))),2.48);
    vec3 ref=reflect(-eye,n);
    float sky=smoothstep(-.26,.52,ref.y);
    float glint=pow(sat(dot(normalize(vec3(-.44,.68,.59)),ref)),62.);
    float thickness=sat(dot(n,eye)*(.56+.44*grain));
    vec3 absorption=exp(-(vec3(1.34,.36,.19)+.73*deep)*thickness);
    vec3 waterBody=mix(deep*.17,mid*.56,.18+.44*macro)*absorption;
    vec3 refracted=refract(-eye,n,.755);
    vec3 flow=world*vec3(2.61,3.54,2.61)+refracted*(.46+.96*thickness)+vec3(.0,-.96*t,randSeed);
    float sheet=slab(atlas,flow+macro);
    float corrugation=slab(atlas,flow*1.86+sheet*1.24);
    float thread=abs(sheet+.48*corrugation-.719);
    float line=.024/max(.024,fwidth(thread));
    float focused=exp(-thread/(.025+.29*fwidth(thread)))*line;
    waterBody+=hot*absorption*(.018+.32*focused+.14*smoothstep(.57,.84,sheet));
    vec3 surface=mix(deep*.18,hot*.31,sky);
    col=mix(waterBody,surface,.14+.77*fresnel);
    col=mix(col,hot*(.42+.66*grain),sat(foam*(.15+.65*smoothstep(.57,.84,corrugation))));
    float bands=.5+.5*sin(18.*macro+13.*grain+3.1*fine);
    float caustic=smoothstep(.91,.99,bands)*(1.-fresnel);
    float sunPath=pow(sat(dot(normalize(vec3(.54,.42,-.8)),ref)),21.);
    col+=hot*(.012*sky+glint*2.9+sunPath*.49+.094*caustic);
    col+=hot*pow(fresnel,.64)*(.016+.22*sheet);
    col=mix(col,hot*1.04,fresnel*.11);
  `,D=`
    vec2 h=q*2.1+flowCoord*34.;
    float n=V(h+V(h*1.52-t*.41)*1.3);
    float m=smoothstep(.03,.85,n+.03-dot(q,q)*.68);
    col=mix(mid,hot,n)*.72;
    alpha*=m*sat(1.-dot(q,q));
  `,G=`
    float drop=length(q-vec2(0.,clamp(q.y,-.33,.24)))-.584-.21*q.y;
    float shine=pow(sat(1.-length(q-vec2(-.22,.37))),4.);
    float rim=edge(abs(drop+.08),.065);
    col=mix(mid*.72,hot,.34+.43*rim);
    col+=hot*(shine*2.4+.24*info.z);
    alpha*=edge(drop,.0)*(.62+.31*rim+.27*shine);
  `,ra=`
    float h=max(.0,1.-dot(q,q));
    float core=sat(1.-abs(q.x)*3.-q.y*q.y*1.23);
    col=palette(.39+.61*info.y)*(.74+1.91*core)+hot*core;
    alpha*=sat(h*h*.45+core);
    if(style==3.)alpha=info.w*edge(abs(q.x)+abs(q.y),.85);
  `;function na(){let t=[.34,.29,0,.24,.14,.26,0,0,0,0,.14,.21,.21,.32,.27,.39,.042,.087,.048,.14,.35,.095,.102,.136][e],c=h<.48?1:h<.7?2:q?4:B?3:2,m=Math.max(5,Math.round((C?8:P?10:r?17:12)*(.27+.73*h))),i=Math.max(33,Math.round(($?127:u?68:112)*h*(T>1?T:1)));n("flow",5,S*c,m,i,`
      float k=mod(j,flowCount);
      float layer=floor(j/flowCount);
      float z=v;
      float angle=tau*u;
      float lifeSpan=trim(z,k);
      float stream=z*14.-t*4.4+k*5.+randSeed;
      float pulse=N(vec2(stream*1.23,k*4.+layer));
      float vapor=V(vec2(z*7.7-t*1.6+layer*7.,sin(angle)*1.22+cos(angle)*.55+k*11.));
      float width=${t.toFixed(4)}*girth*(.56+.57*pulse+.39*vapor);
      if(style==1.)width*=.81;
      if(style==2.)width*=1.24;
      float span=pow(bell(z),style>1.?.74:.39);
      width*=.04+.95*span;
      ${u?"width*=1.34-z;":""}
      float theta=angle;
      // Periodic sampling avoids a visible seam where the tube wraps.
      vec2 circumference=polar(angle);
      vec3 flowP=vec3(circumference*(1.71+energy*.32),stream*.73);
      float warp=slab(atlas,flowP+randSeed);
      float tide=slab(atlas,flowP*2.9+warp+3.3);
      if(style<2.5)width*=1.+(.61*(warp-.5)+.28*(tide-.5))*min(1.63,energy);
      float dist=width;
      if(layer>.5){
        float phi=layer*2.47+18.*z-t*3.13;
        float offset=width*(.72+layer*.52);
        vec2 crossSection=polar(phi)*offset+polar(angle)*width*(layer>1.5?.104:.187);
        theta=atan(crossSection.y,crossSection.x);
        dist=length(crossSection);
      }else if(style>1.5){
        vec2 brush=polar(angle)*vec2(1.63,.32);
        brush=mat2(cos(3.*z),sin(3.*z),-sin(3.*z),cos(3.*z))*brush;
        theta=atan(brush.y,brush.x);
        dist=width*length(brush);
      }
      ${r||w||d?`
      if(layer<.5&&style<1.5){
        vec2 surface=polar(theta)*vec2(1.32+.41*vapor,.39+.26*pulse);
        float tilt=2.61*z+.44*sin(9.*z+k*1.82)+t*.51;
        vec2 R=polar(tilt);
        surface=mat2(R.x,R.y,-R.y,R.x)*surface;
        theta=atan(surface.y,surface.x);
        dist=width*length(surface);
      }`:""}
      vec3 spine=pointOn(z,k);
      vec3 tangentN=normalize(pointOn(z+.001,k)-spine+vec3(.000001));
      vec3 side=normalize(cross(tangentN,vec3(.106,.098,.984))+.00001);
      vec3 axis=side*cos(theta)+cross(tangentN,side)*sin(theta);
      ${r||d?"if(layer>.5)dist*=.62+.51*warp;":""}
      p=spine+axis*(dist*lifeSpan);
      streamNormal=normalize(mat3(modelMatrix)*axis);
      ${E?`
      ${E}
      rayEnd=(p-centre)/radii;
      rayStart=normalize(((inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz-p)/radii);
      `:""}
      flowCoord=vec2(z*13.-t*3.4,angle+13.*k+12.*layer);
      info=vec4(z,layer,vapor,lifeSpan*(layer>.5?.77:1.));
    `,`
      float z=info.x;
      float layer=info.y;
      vec2 uv=flowCoord;
      float grain=V(uv*.74+.31*info.z);
      float macro=V(uv*vec2(.66,1.51)+grain);
      float fine=N(uv*vec2(4.,7.)-macro*2.);
      float fibre=V(uv*vec2(.76,3.8)+macro*.84);
      float density=.39*macro+.27*grain+.2*fine+.14*fibre;
      float foam=smoothstep(.46,.79,density+.08*fibre);
      float rim=1.-sat(abs(dot(facet(vec3(.00001)),normalize(cameraPosition-world))));
      ${E?`
        float along=dot(rayEnd,rayStart);
        float distanceFromCore=length(rayEnd-min(along,0.)*rayStart);
        alpha*=mix(${e===12?".44":e===3?".19":".04"},1.,smoothstep(.85,1.08,distanceFromCore));
      `:""}
      ${r?X+`
        float swell=slab(atlas,world*3.86+vec3(randSeed,t*.74,.0));
        float sail=smoothstep(.16,.42,swell*.73+.27*macro);
        col+=hot*(layer>.5?.081:.002)*swell;
        col*=.67+.44*swell;
        alpha*=sail;
        float mistLine=1.-smoothstep(.02,.23,abs(fibre-.57));
        alpha*=(.44+.36*foam+.13*mistLine)*smoothstep(.28,.61,density);
        col+=hot*(.12+.33*foam)*mistLine*fresnel;
      `:d?`
        vec3 plasma=world*vec3(3.43,1.31,3.43)+vec3(.11*t,-1.67*t,randSeed);
        float convection=slab(atlas,plasma+.63*grain);
        float flames=billow(atlas,plasma*1.59+convection*2.31);
        // A chord through a thin, moving shell. Hot filaments illuminate
        // the near soot layer, and shaded lobes remain visible on the rear.
        vec3 eye=normalize(cameraPosition-world);
        vec3 normal3=normalize(streamNormal+.054*(vec3(macro,fine,fibre)-.5));
        float thickness=sat(abs(dot(normal3,eye)));
        float interior=slab(atlas,plasma-.67*thickness*eye+convection);
        float ember=.141*grain+.119*macro+.08*fibre+.232*convection+.29*flames+.138*interior;
        float core=smoothstep(.587,.761,ember);
        float vein=exp(-48.*abs(ember-.634));
        float folds=smoothstep(.22,.91,abs(normal3.y)+.24*convection);
        float scattering=max(.042,dot(normal3,normalize(vec3(.32,.68,.72))));
        float soot=smoothstep(.32,.56,ember-.052*folds);
        col=deep*(.08+.31*soot)+mid*(.13+.85*scattering+.36*rim)*soot+hot*core*2.39;
        col+=mix(mid,hot,.4)*vein*(.27+.63*grain);
        col*=.54+.43*fine;
        if(layer>.5)col=mix(col,hot*1.22,core*.53);
        alpha*=smoothstep(.339,.61,ember*.83+.17*fine)*(.61+.39*grain);
      `:w?`
        col=palette(.4+.58*fibre)*(.53+.43*grain)+hot*rim*.31;
        alpha*=smoothstep(.29,.64,density)*(.12+.26*macro+.21*rim);
        alpha*=.53+.47*smoothstep(.43,.74,fine+.17*grain);
        ${e===12?"alpha*=.48;":""}
      `:u?`
        vec3 n=facet(vec3(fine-.5,fibre-.5,grain-.5)*.38);
        float key=.26+.74*sat(dot(n,normalize(vec3(-.65,.73,.31))));
        col=mix(deep*.51,mid*.56,fibre*key);
        float vein=smoothstep(.53,.8,macro+.16*fine)*(.51+.49*sin(z*16.-t*2.8+info.z));
        col+=mid*vein*1.7+hot*.56*pow(rim,2.)*fibre;
        if(layer>.5)col=mix(mid*.52,hot,vein);
      `:$?`
        float thread=pow(sat(abs(dot(normalize(streamNormal),normalize(cameraPosition-world)))),2.);
        float high=pow(.5+.5*cos(z*24.-t*13.4),3.);
        col=mix(deep*.73,mid*1.22,.16+.74*thread)+hot*thread*(1.2+1.23*high);
        if(layer>.5)col=mix(col,mid,.71);
        alpha*=.73+.24*sin(t*29.+grain*3.);
      `:`
        float value=.63*grain+.37*fibre;
        col=palette(.26+.79*value)*(.52+.92*rim+foam*1.8);
        col+=hot*pow(rim,4.)*macro;
        alpha*=.37+.63*smoothstep(.27,.64,value);
        ${e===20?"col=mix(deep*.12,col,.067+pow(rim,3.)*.4);alpha*=.57;":""}
        ${e===19||e===21||e===22?`
        float key=sat(dot(facet(vec3(.001)),normalize(vec3(-.25,.78,.36))));
        float sheen=pow(.5+.5*sin(world.z*4.73-t*2.11+macro*3.),4.);
        col=col*(.24+.37*key+.3*sheen)+hot*pow(rim,7.)*.29;
        alpha*=.57+.39*sheen;
        `:""}
      `}
      float filament=sin(fibre*22.+uv.y*4.+grain*3.)*.5+.5;
      float glintLine=smoothstep(.84,.99,filament)*(.051/(.051+fwidth(fibre)))*rim;
      col+=hot*glintLine*.63;
      if(style==2.){
        col=palette(.22+.68*fibre+.15*rim)*1.24+hot*glintLine*.57;
        alpha*=smoothstep(.2,.48,grain+fibre*.39);
      }
      if(style==3.){
        col=palette(rim>.82?.01:macro>.63?.94:macro>.39?.58:.33);
        alpha=info.w*(layer>.5?.72:.98);
      }
    `,z),n("drogi drobin",8,(u?1600:r?3800:$?2100:2900)*x,1,1,`
      float k=floor(c*flowCount);
      float z=fract(a+t*(.24+.38*f));
      ${u?"z=a;":""}
      float spread=(.13+.61*b*b)*(.29+.92*e)*girth;
      float angle=tau*d+t*(.74+.78*c);
      p=onTrack(z,k,angle,spread);
      velocity=(pointOn(z+.004,k)-pointOn(z,k))*200.;
      float age=fract(f+t*.72);
      p.xz+=drift*age*age*.037;
      float w=.0038+.013*pow(b,3.);
      size=vec2(w,w+.0017*length(velocity)*f);
      ${d?`
        p.y+=age*age*.47;
        p.xz+=drift*age*age*.084;
        size*=vec2(.82,1.28);
      `:r?`
        p.y-=age*age*.52;
        velocity.y-=age*1.31;
      `:w?`
        size=vec2(.003,.044+.039*b);
      `:u?`
        velocity.xy=polar(t*1.14+e*tau);
        p.y+=.36*sin(t*1.72+f*tau);
        size=vec2(.014+.044*b*b);
      `:""}
      ${$?"size*=vec2(.61,.43);":""}
      if(style>1.5)size*=1.76;
      info=vec4(z,b,c,trim(z,k)*lifeOf(z)*(.44+.56*f));
      ${u?"info.w*=.48+.52*abs(sin(t*1.35+e*tau));":""}
    `,r?G:ra,z),$&&n("rozwidlenia",7,S*(q?13:8),4,h>.71?17:9,`
      float k=mod(j,flowCount);
      float z=.17+.78*d;
      float w=trim(z,k);
      float time=t*6.+a*7.;
      vec3 root=pointOn(z,k);
      vec3 outward=normalize(root-vec3(.0,root.y,.0)+vec3(.001));
      vec3 across=cross(outward,vec3(0.,1.,0.));
      vec3 tip=normalize(.87*outward+(a-.5)*3.1*across+vec3(.0,b*2.7-1.42,.0));
      vec2 jag=vec2(N(vec2(v*12.01,time)),N(vec2(v*19.31,time+36.)))-.5;
      float activeBand=smoothstep(.24,.56,N(vec2(time*1.7,j*3.42)));
      p=root+v*tip*(.63+1.11*f)+across*jag.x*v*.62;
      p.y+=v*jag.y*.53;
      p+=.018*(1.-v)*(across*cos(u*tau)+outward*sin(u*tau))*girth;
      info=vec4(u,v,c,w*activeBand*(1.-v));
    `,`
      float streak=.5+.5*cos(info.y*21.-t*14.+info.z);
      col=mid*1.43+hot*(.42+.79*streak);
      alpha*=.94;
    `,z),C||n("otulina",6,(d?135:w?140:90)*x,1,1,`
      float k=floor(c*flowCount);
      float z=fract(a+t*(.164+.25*d));
      float arc=tau*b+t*.87;
      p=onTrack(z,k,arc,.46*e);
      p.xz+=drift*(.014+.033*f);
      velocity.xy=polar(arc);
      size=vec2(.38+.55*c)*girth;
      flowCoord=vec2(e,f);
      info.w=trim(z,k)*lifeOf(z)*${w?".34":r?".072":d?".146":".122"};
    `,d?`
      float n=V(flowCoord*33.+q*1.62-vec2(.12,1.)*t+V(q*3.7+.61*t));
      float heat=sat(n-.61*dot(q,q)+.23);
      col=deep*.49+mid*.81*heat+hot*1.4*pow(heat,4.);
      alpha*=smoothstep(.16,.76,heat)*sat(1.-dot(q,q));
    `:D,z),u&&(n("luminous leaves",7,S*(q?37:21),4,7,`
        float k=mod(j,flowCount);
        float z=.12+.87*a;
        float grow=trim(z,k);
        float yaw=tau*c+t*.19;
        vec2 dirLeaf=polar(yaw);
        vec3 origin=pointOn(z,k);
        float blade=(.19+.44*f*f)*grow;
        vec3 axis=normalize(vec3(dirLeaf.x,.19+.76*e,dirLeaf.y));
        vec3 lateral=normalize(cross(axis,vec3(.11,.97,.07)));
        p=origin+axis*v*blade+lateral*q.x*blade*bell(v)*.23;
        p.y+=.095*bell(v)-.046*abs(q.x)*bell(v)+.16*sin(t*1.61+d*tau)*v;
        p.xz+=drift*.019*v;
        info=vec4(v,a,c,grow);
      `,`
        float veins=sin((info.x-.31*abs(q.x))*66.);
        float rib=pow(sat(1.-abs(q.x)),9.);
        float blossom=smoothstep(.41,.96,sin(info.y*21.-t*1.78)*.5+.5);
        col=palette(.14+.24*info.x+.08*veins+.22*rib);
        col+=(mid*1.48+hot*1.1*(rib+pow(info.x,5.)))*blossom;
        alpha*=.93;
      `,z),n("kwiatostany",9,S*8,1,1,`
        float k=mod(j,flowCount);
        float z=.67+.31*a;
        p=pointOn(z,k);p.xz+=polar(tau*b)*.075;
        size=vec2(.11+.13*c);
        info.w=trim(z,k)*(.71+.29*sin(t*2.6+a*19.));
      `,`
        float d=length(q);
        col=mid*1.91+hot*pow(sat(1.-d),4.)*6.;
        alpha*=pow(sat(1.-d),2.);
      `,z))}function ca(){let t=e===9,c=[12,19,17,28,21,32][[4,6,7,8,9,23].indexOf(e)]+I*3,m=`
      vec3 block(float i,float j,vec3 p,float seed){
        float z=phase;
        float spin=hand*tau*z;
        float angle=i*tau;
        float yaw=angle,tilt=.12*sin(j*137.);
        vec3 base=vec3(0.);
        float rim=sin(j*3.1+12.);
        float scale=.88+.16*cos(j*61.3+1.);
        ${e===4?`
          float unfold=smoothstep(.03,.44,z-i*.21);
          angle=hand*(i-.5)*3.19;
          float radius=.51+1.63*unfold;
          base=vec3(radius*sin(angle),-.08,-cos(angle)*radius+.51);
          tilt=sin(angle)*-.53;
          yaw=angle;
          p*=vec3(.39,3.8*unfold*scale*scale,.46);
          p.y-=3.9*smoothstep(.71,.99,z-i*.03);
        `:e===6?`
          float x=(i-.5)*5.82;
          float h=z-i*.37;
          float raise=1.-pow(1.-smoothstep(.0,.24,h),2.7);
          tilt=hand*(-.21+.19*rim);
          yaw=.21*rim;
          base=vec3(x,-.09,.57*sin(6.6*x)+.33*rim);
          p*=vec3(.46,3.73*(.59+.54*bell(i))*scale,.58);
          p.y-=4.76*(1.-raise+smoothstep(.65,.94,z-i*.06));
          p.y+=.13*rim*sin(32.*h)*exp(-6.*abs(h-.21));
        `:e===7?`
          float orbit=angle+spin*(.78+.22*rim);
          float d=1.94+.49*cos(angle*3.+spin);
          base=vec3(d*cos(orbit),1.81+1.19*sin(orbit)+.52*cos(3.*angle+spin),.79*d*sin(orbit));
          yaw=orbit*1.82;tilt=angle-spin*.38;
          p.y-=.5;
          p*=vec3(.39,.89,.41)*(.4+seed)*scale;
        `:e===8?`
          float lane=mod(j,7.)/6.;
          float row=floor(j/7.)/3.;
          float h=z-row*.34-.09*abs(lane-.5);
          float rush=bell(sat((h-.02)*1.69));
          float d=(lane-.5)*5.44;
          base=vec3(d,-.18,(row-.5)*3.86+1.36*(h-.25));
          tilt=(lane-.5)*.54+.26*sin(h*tau);
          yaw=.22*rim;
          p*=vec3(.63,3.72*scale*(.48+.65*bell(lane)),.72);
          p.z+=p.y*.41;
          p.y-=4.32*(1.-rush);
        `:e===9?`
          float orbit=angle+spin;
          float d=2.06+.24*sin(spin*2.+angle*3.);
          base=vec3(d*cos(orbit),2.16+1.27*sin(orbit),.94*cos(orbit*2.+spin));
          yaw=orbit;tilt=orbit-1.57;
          p.y-=.37;
          p*=vec3(.15,1.77,.093)*scale;
        `:`
          float orbit=angle+spin*.68;
          float d=1.91+.26*cos(spin+angle*3.);
          base=vec3(d*cos(orbit),2.27+d*.94*sin(orbit),.95*sin(2.*orbit+angle));
          yaw=orbit;tilt=orbit-1.57;
          p.y-=.3;
          p*=vec3(.144,.92,.17)*scale;
        `}
        p.xy=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*p.xy;
        p.xz=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw))*p.xz;
        return bent(base+p);
      }
    `;n("stone fragments",4,c,C?5:8,5,`
      float side=mod(floor(u*${C?"5.":"8."}+.5),${C?"5.":"8."});
      float cap=smoothstep(.7,1.,v);
      float rad=(1.-pow(v,${v||t?"3.":"12."}))*(.82+.37*N(vec2(side+j*4.,v*4.)));
      float y=v;
      ${!v&&!t?"y=mix(v,.92+.079*cos(c*17.),step(.78,v));":""}
      ${v?"rad*=1.-v*.44;":"rad*=.91+.26*bell(v);"}
      ${t?"rad=step(v,.91);":""}
      float a0=tau*u+.41*b;
      vec2 xz=polar(a0)*rad;
      y+=.081*(N(vec2(j,side+v*1.3))-.5)*bell(v);
      p=block(i,j,vec3(xz.x,y,xz.y),c);
      flowCoord=vec2(u*5.+j,v*6.);
      info=vec4(u,v,c,1.);
    `,`
      vec2 m=flowCoord;
      float stone=V(m+world.xy*1.14);
      float coarse=V(m*2.7+stone*2.);
      float fine=N(m*12.61);
      float grain=.53*stone+.31*coarse+.16*fine;
      vec3 n=facet(vec3(stone-.5,fine-.5,coarse-.5)*.32);
      vec3 eye=normalize(cameraPosition-world);
      float sun=sat(dot(n,normalize(vec3(-.57,.82,.39))));
      float edgeLight=pow(1.-sat(abs(dot(n,eye))),2.);
      float spec=pow(sat(dot(normalize(vec3(-.44,.68,.59)),reflect(-eye,n))),29.);
      ${v||t?`
        col=palette(.14+.42*grain)*(.23+.82*sun);
        col+=hot*(spec*2.43+edgeLight*.88);
        col+=mid*pow(info.y,3.)*1.67;
        alpha*=.89;
      `:`
        float strata=sin(m.y*6.38+.34*m.x+stone*3.74);
        float fissure=1.-smoothstep(.035,.112,abs(strata));
        float warmth=smoothstep(.2,.8,sin(phase*tau-info.y*2.7)*.5+.5);
        col=mix(deep*.44,mid*.83,grain)*(.35+sun*.86);
        col+=hot*edgeLight*.17;
        col+=mid*.41*spec;
        col=mix(col,deep*.13,fissure*.72);
        col+=mix(mid,hot,warmth)*fissure*pow(coarse,4.)*2.7;
      `}
      if(style>1.5)col=palette(.13+.51*sun+.21*edgeLight);
    `,m),n("rumowisko",7,Math.round((v?560:260)*x),5,3,`
      float age=fract(a+t*(.29+.51*b));
      float k=floor(c*${c.toFixed(1)});
      vec3 center=block((k+.5)/${c.toFixed(1)},k,vec3(.17,.61,.11),b);
      float s=(.013+.089*pow(b,3.))*lifeOf(age);
      vec2 rim=polar(u*tau+age*7.)*(s*bell(v));
      p=center+vec3(rim.x,s*q.y,rim.y);
      p.xz+=polar(d*tau)*(.39+age*.91)+drift*age*.08;
      p.y+=bell(age)*(.71+.84*c)-age*age*2.67;
      info.w=lifeOf(age);
    `,`
      vec3 n=facet(vec3(.03));
      float light=sat(.44+.51*dot(n,normalize(vec3(-.47,.73,.58))));
      col=palette(light*${v?".89":".56"});
    `,m),!v&&!t&&n("rock dust",8,103*x,1,1,`
      float age=fract(a+t*(.44+.36*f));
      float k=floor(c*${c.toFixed(1)});
      p=block((k+.5)/${c.toFixed(1)},k,vec3(.11,.12,.17),b);
      p.y=max(.071,p.y)+age*(.34+.63*e);
      p.xz+=polar(b*tau)*(.21+.83*age)+drift*age*.16;
      flowCoord=vec2(e,b);
      velocity.xy=polar(t*.43+tau*b);
      size=vec2(.62+.44*age);
      info.w=.37*lifeOf(age);
    `,D,m)}function fa(){let t=`
      vec3 wave(float x,float s) {
        float rise=smoothstep(0.,.44,phase);
        float peak=rise*(1.-smoothstep(.57,.96,phase));
        float bend=.64+.35*sin(phase*tau*.91+.16*x);
        float lift=smoothstep(.1,.82,s);
        float shape=.95+.077*cos(2.42*x-.51*t)+.042*sin(5.18*x+t*1.07);
        float ridge=smoothstep(.65,1.,s);
        float chop=N(vec2(x*4.23,s*13.-1.4*t))-.5;
        float curl=sin(clamp((s-.58)*7.5,0.,3.15));
        float z=2.41-5.31*s+ridge*2.79+2.42*phase+chop*.16*ridge;
        float bank=1.-smoothstep(.48,1.02,abs(x)/3.48);
        float y=.049+3.99*shape*peak*bank*lift*(.49+.54*curl);
        y*=1.-smoothstep(.41,.89,phase)*smoothstep(.78,1.,s);
        y+=.19*lift*chop*energy+.049*sin(24.*s-t*2.7)*lift;
        z+=lift*(.23*sin(x*1.17+t)+.073*cos(x*5.25-t)+.1*bend);
        return bent(vec3(x,y,z));
      }
    `;n("breaking wave",4,1,Math.round(132*h),Math.round(96*h),`
      p=wave(q.x*3.48,v);
      flowCoord=vec2(p.x*1.91,v*13.-t*3.98);
      info=vec4(v,q.x,u,1.);
    `,`
      float s=info.x;
      float warp=V(flowCoord*.53+1.);
      vec2 m=flowCoord+vec2(warp-.5,.11)*.69;
      float macro=V(m*2.44);
      float grain=V(m*4.6+warp*2.);
      float fine=N(m*29.3);
      float foam=sat(.84*smoothstep(.73,.97,s+(grain-.5)*.24)+.56*smoothstep(.42,.69,.45*grain+.31*macro+.24*fine)+smoothstep(.57,.78,warp+.14*(grain-.31))-.22);
      ${X}
      float mask=abs(info.y)+.24*(warp-.5)+.1*(macro-.5);
      alpha*=smoothstep(.0,.16,s)*smoothstep(.0,.13,1.-s+(grain-.5)*.24)*(1.-smoothstep(.69,1.,mask));
      if(style>=2.)col=palette(foam>.54?.96:macro>.51?.63:.32);
    `,t),n("kipiel",7,Math.round(5600*x),1,1,`
      float z=fract(a+t*(.89+.73*e));
      float x=(b-.5)*5.89;
      p=wave(x,.73+.14*c);
      p.z+=z*(.13+1.1*d);
      p.xz+=z*z*drift*.18+polar(c*tau)*z*.21;
      p.y+=bell(z)*(.074+.91*d)-z*z*1.37;
      velocity=vec3(.28*drift.x*z,1.-2.*z,1.15*d);
      float w=.004+.012*f*f;
      size=vec2(w,w+.016*e);
      info=vec4(z,d,e,lifeOf(z)*(1.-smoothstep(.3,.5,abs(b-.5))));
    `,G,t),n("wave mist",8,63*x,1,1,`
      float age=fract(a+t*.71);
      p=wave((b-.5)*5.62,.79+.13*c);
      p.y+=.17+.59*age;
      p.xz+=drift*age*.14;
      p.z+=.93*age;
      flowCoord=vec2(d,e);
      velocity.xy=polar(t*.47+tau*b);
      size=vec2(.42+.74*age);
      info.w=.42*lifeOf(age);
    `,D,t)}return e===2?fa():b||na(),(b||v)&&ca(),n("impact zone",2,1,1,1,`
    p=vec3(q.x*3.69,.035,q.y*3.28);
    p.xz*=reach;
  `,`
    float r=length(q);
    float m=V(q*8.+t*.41);
    float d=V(q*22.-drift*t*.026);
    float w=sin(r*43.-t*5.+(d-.5)*2.12+(m-.5)*2.4);
    float ring=smoothstep(.62,.95,w)*(1.-smoothstep(.21,.82,r))*smoothstep(.16,.81,d);
    float pool=1.-smoothstep(.14,.83,r+.34*(m-.5));
    col=mix(deep*.36,mid,m*.61+.18);
    ${r?`col=mix(col,hot,ring*.48);col+=hot*pow(d,6.);
      alpha*=pool*.44+ring*.29;`:b?`
      col=deep*.29;
      alpha*=.76*pool;`:`
      col=mix(mid,hot,sat(m*.46+ring*.52));
      alpha*=pool*.22+ring*.11;`}
    if(style==3.)alpha=pool*.37;
  `),(t,c=0,m=0)=>{let i=pa(t);M.phase.value=i/O,M.t.value=i,M.life.value=a.loop?1:W(0,.056,i/O)*(1-W(.79,1,i/O)),M.drift.value.set(c,m)};function pa(t){return Math.max(0,a.loop?t:Math.min(t,O))}function W(t,c,m){let i=Math.max(0,Math.min(1,(m-t)/(c-t)));return i*i*(3-2*i)}}export{$a as elemental};
