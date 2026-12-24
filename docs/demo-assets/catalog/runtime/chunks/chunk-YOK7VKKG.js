/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
var K=`
  vec3 q=p;
  q.xz+=.15*sin(vec2(5.,3.)*q.y+uClock);
  vec3 f=warp(q*2.35-vec3(.3,1.2,.18)*uClock);
  float d=length(q*vec3(1.,1.16,1.)+f*.42);
  float billow=.68-d+.32*f.y+.09*f.x;
  float opacity=smoothstep(-.13,.14,billow);
  float sun=saturate(.48+.42*f.z+.18*q.y+.15*sin(8.*q.x-4.*q.y));
  vec3 rgb=mix(dark,light,pow(sun,1.6));
  rgb=mix(rgb,accent,flash*exp(-2.2*d)*1.5);
  return vec4(rgb,opacity*3.8);`,ee=`
  float d=length(p);
  vec3 q=p;
  q.xy=spin(q.xy,uClock*.72-1.6*d);
  vec3 n=warp(q*3.6+vec3(0.,-.64*uClock,uClock*.37));
  float shell=.61-d+.17*n.r+.08*n.g;
  float veins=1.-smoothstep(.01,.08,abs(n.r+.47*n.g));
  float m=smoothstep(-.04,.05,shell);
  float curl=pow(max(0.,1.-abs(n.b+.14)*2.8),3.);
  vec3 rgb=mix(dark,mid,smoothstep(-.09,.07,shell));
  rgb=mix(rgb,high*1.98,smoothstep(.09,.24,shell+.23*n.b));
  rgb+=high*(veins*.63+curl*.65)*smoothstep(-.08,.12,shell);
  float rays=max(0.,n.b+.24)*(1.-smoothstep(.46,.69,d-.14*n.x));
  return vec4(rgb,11.*m+1.4*rays);`,se=`
  float depth=p.x;
  float r=length(p.zy);
  float a=atan(p.y,p.z+.00001);
  float arc=a+side*2.9*uClock+depth*4.-r*4.5;
  vec3 n=warp(vec3(cos(arc),sin(arc),r+depth)*2.2+vec3(0.,0.,-uClock));
  float radius=.54+.21*depth+.12*n.y;
  float shell=abs(r-radius-.11*n.z);
  float f=1.-smoothstep(.01,.159,shell);
  float bands=pow(.5+.5*sin(6.*arc+9.*n.x),3.);
  float fray=smoothstep(.18,.7,.5+n.z);
  vec3 color=side>0.?vec3(.06,.68,.49):vec3(.085,.29,.95);
  vec3 rgb=mix(.045*color,color*.81,f)+vec3(.62,.95,1.)*(bands+.21*fray)*f;
  return vec4(rgb,7.3*f*(.24+fray)*(1.-smoothstep(.38,.93,abs(depth))));`,te={steam:`vec3 light=vec3(1.09,1.3,1.5),accent=vec3(1.8,1.22,.7);
    float flash=1.-smoothstep(.04,.45,phase);`+K,dust:`vec3 light=vec3(.34,.48,.69),accent=vec3(2.,.84,.22);
    float flash=1.-smoothstep(.02,.37,phase);`+K,haze:`vec3 light=high*.58,accent=mid;
    float flash=.1;`+K,sun:ee,storm:ee,crystal:ee,gates:se,horizon:`
    float r=length(p.xy),d=length(p);
    if(d<.335)return vec4(.0003,.0009,.003,170.);
    vec2 polar=spin(p.xy,(1.6*uClock+1.5)*.8+3.1/(r+.04));
    vec3 n=warp(vec3(polar*4.3,p.z*4.-uClock*.44));
    float torus=length(vec2(r-.39-.04*n.x,p.z*1.42));
    float rings=exp(-92.*abs(torus-.024));
    float ribbons=pow(.5+.5*sin(42.*r+6.*n.g+3.*uClock),3.);
    float dust=(1.-smoothstep(.08,.51,torus))*(.4+ribbons)*smoothstep(-.38,.29,n.y);
    vec3 rgb=mix(vec3(.023,.037,.13),vec3(.54,.77,1.4),ribbons+.28*n.z);
    return vec4(rgb+vec3(2.4,2.1,2.)*rings,14.*rings+4.4*dust);`,breaker:`
    float h=p.y*.5+.5;
    float u=saturate((h-.095)*1.22);
    float a=atan(p.z,p.x+.00001)+yaw;
    float r=length(p.xz);
    float head=smoothstep(0.,.56,phase)*1.12;
    float curl=smoothstep(.55,1.,u);
    float path=turns*u*6.28318+.18*sin(u*7.-uClock*2.);
    float arc=sin(.5*(a-path));
    float radial=.66-.34*u+.16*curl;
    vec3 n=warp(vec3(p.x*3.,u*6.-1.9*uClock,p.z*3.));
    float shell=length(vec2(r-radial+.086*n.y,arc*.32+.042*n.x));
    float strength=smoothstep(.0,.11,head-u)*(1.-smoothstep(.6,.98,phase)*(1.-smoothstep(.05,.69,u)));
    float crest=.17+.062*sin(u*4.7)+.055*n.r;
    float fill=smoothstep(-.03,.034,crest-shell)*strength*smoothstep(.05,.14,h)*(1.-smoothstep(.84,.98,h));
    float vein=pow(1.-saturate(abs(n.b-.43*n.r)*2.),6.);
    float top=smoothstep(.13,.21,shell+.055*n.y);
    vec3 rgb=mix(dark,mid,.38+.32*n.x+.24*sin(8.*u-1.65*uClock));
    rgb=mix(rgb,high*(.82+.24*n.y),saturate(top*.29+vein*.39+.21*curl));
    rgb+=vec3(1.,.51,.18)*pow(u,3.)*sin(phase*3.14159)*.52;
    return vec4(rgb,fill*10.);`,collision:`
    float age=smoothstep(.02,.24,phase);
    float compress=smoothstep(.54,.74,phase);
    float explosion=smoothstep(.75,.99,phase);
    vec3 q=p;
    q.x+=.052*sin(uClock*6.)*(1.-compress);
    float r=length(q.yz);
    vec3 n=warp(vec3(q.yz*3.7,abs(q.x)*2.8+uClock*2.4));
    float radius=(.59-.31*abs(q.x))*(1.-compress*.83)*age;
    float impact=max(abs(q.x)-.56,r-radius)+.17*n.y;
    float nova=length(q)-(.065+.18*compress+.68*explosion+.06*n.x);
    float f=1.-smoothstep(-.05,.08,min(impact,nova));
    float edge=saturate(.28+.7*n.b+.46*r);
    vec3 hot=mix(vec3(2.4,.76,.19),vec3(1.32,.126,.024),edge);
    vec3 cold=mix(vec3(.28,1.3,2.2),vec3(.14,.08,1.4),edge);
    vec3 rgb=mix(hot,cold,smoothstep(-.09,.09,q.x+.11*n.x));
    rgb+=vec3(1.,.89,.58)*(3.1*exp(-17.*abs(q.x))+.54*n.r+2.6*explosion);
    return vec4(rgb,f*6.2);`,mantle:`
    vec3 n=warp(p*vec3(4.,2.,4.)-vec3(0.,2.8*uClock,0.));
    float h=.5+.5*p.y;
    float r=length(p.xz+.14*n.xy);
    float fire=1.-smoothstep(.04,.22,abs(r-.52+.21*n.x)+.14*h);
    vec3 rgb=mix(vec3(.9,.06,.008),vec3(2.8,1.17,.23),saturate(.96-h+.52*n.y));
    return vec4(rgb,fire*4.*smoothstep(-.91,-.37,p.y)*(1.-smoothstep(.05,.96,p.y+.53*n.z))*(1.-smoothstep(-.2,.23,p.z)));`,ion:`
    vec3 n=warp(vec3(p.xy*3.,p.z*8.-uClock*4.));
    float d=length(p.xy+.36*n.xy);
    float s=1.-smoothstep(.14,.7,d);
    return vec4(mix(mid,high,s*s*.46),s*(.47+.35*n.z)*(1.-smoothstep(.68,.98,abs(p.z))));`,fault:`
    float r=length(p.xz);
    vec3 n=warp(p*5.-uClock);
    float d=abs(r-.72+.16*n.x);
    float h=.34+.32*n.g+.25*sin(23.*atan(p.z,p.x+.00001));
    float a=(1.-smoothstep(.03,.24,d))*smoothstep(-.7,-.5,p.y)*(1.-smoothstep(-.38,h+.05,p.y));
    return vec4(mix(mid,high,saturate(.41+.67*n.x)),a*3.);`,glass:`
    vec3 n=warp(vec3(p.xy*3.,p.z-uClock));
    float f=abs(length(p.xy)-.55+.05*n.y);
    float k=1.-smoothstep(.01,.07,abs(p.z+.08*n.x));
    float pulse=1.-smoothstep(.0,.08,abs(length(p.xy)-fract(phase*3.)));
    return vec4(mix(mid,high,saturate(.4+n.x)),k*(.3+1.3*pulse+2.*exp(-14.*f))*(1.-smoothstep(.56,.8,length(p.xy))));`,script:`
    vec3 n=warp(vec3(spin(p.xy,uClock*.58)*4.,p.z*3.));
    float f=abs(length(p.xy)-.57+.064*n.b);
    return vec4(mix(mid,high,.45+.37*n.g),exp(-9.*f-5.*abs(p.z))*(.85+.9*n.x));`,edge:`
    vec3 n=warp(p*3.+vec3(uClock*2.,0.,0.));
    float d=length(p.xy+.08*n.xy);
    float f=abs(d-.54+.09*n.y);
    return vec4(mix(mid,high,saturate(.42+n.r)),(1.-smoothstep(.35,.8,d))*exp(-7.*abs(p.z)-9.*f)*4.);`};var U=(s,e,o)=>{let t=Math.max(0,Math.min(1,(o-s)/(e-s)));return t*t*(3-2*t)};function oe(s,e){let o=e.medium;if(!["ice","intercept","recoil","wake","collision","fault","splinters","ion","glass","lance"].includes(o))return null;let{T:t,group:y}=s,a=s.jumpRng(524),D=Math.ceil((o==="ice"?28:o==="collision"?112:84)*s.lodFactor),X=Array.from({length:D},()=>[a(),a(),a(),a()]),k=o==="collision"||o==="fault"||o==="splinters",Y=k?new t.DodecahedronGeometry(1):new t.OctahedronGeometry(1),L=o==="lance"||o==="glass"||o==="wake"&&parseInt(s.palette[1].slice(1,3),16)>154,W=new t.MeshStandardMaterial({roughness:k?.74:.18,metalness:k?.15:.32,color:k?4280421:15923711,flatShading:!0,emissive:k?1319474:L?16751138:6473983,emissiveIntensity:k?.38:.77}),f=new t.InstancedMesh(Y,W,D);f.frustumCulled=!1,f.name="kinetic-"+o,f.instanceMatrix.setUsage(t.DynamicDrawUsage),y.add(f);let p=o==="recoil"?new t.Mesh(new t.TorusGeometry(1,.047,8,56),new t.MeshBasicMaterial({color:5504987,transparent:!0,depthWrite:!1,blending:t.AdditiveBlending})):null;p&&(p.name="palm-pressure",y.add(p));let j=new t.Object3D,I=new t.Vector3,P=new t.Vector3,M=new t.Vector3,Z=new t.Vector3(0,0,1),v=new t.Vector3,N=new t.Vector3,n=o==="glass"?new t.Quaternion().setFromEuler(new t.Euler(-(e.pitch??0)*Math.PI/180,(e.yaw??0)*Math.PI/180,0,"YXZ")):null,z=new t.Color,i=new t.Color(16751926),C=new t.Color(6082303);k||f.setColorAt(0,C);let S=Array.from({length:10},()=>new t.Vector3),$=(x,B,b,l,d,m)=>{let V=B&&s.anchors?.sample?.(B,Math.max(0,b));return V?y.worldToLocal(x.fromArray(V)):x.set(l,d,m)};function c(x,B){let b=B.tScene??x,l=Math.min(1,Math.max(0,x/s.duration)),d=U(0,.055,l)*(1-U(.79,1,l));if($(I,e.from,b,-4,1.3,0),$(P,e.to,b,4,1.3,0),o==="recoil"&&$(I,e.palm,b,0,1.4,0),o==="wake")for(let R=0;R<S.length;R++){let O=R/9*e.trailSpan;$(S[R],e.from,b-O,Math.sin((b-O)*3)*3,1.35,Math.cos((b-O)*3)*2)}let m=(l-.59)/.41;p&&(p.position.copy(I),p.position.x-=Math.max(0,m)*1.15,p.rotation.y=Math.PI*.5,p.scale.setScalar(.08+.68*U(0,1,m)),p.material.opacity=U(0,.14,m)*(1-U(.56,1,m)));let V=0;for(let R=0;R<D;R++){let[O,E,A,u]=X[R],J=Math.PI*2*O,H=Math.cos(J),_=Math.sin(J),g=j.position,T=.08,h=.02,G=.5;if(o==="ice"){let r=(l-.26*O)/.72;if(r<0||r>=1)continue;g.set((.8-r)*e.length,1.18+e.radius*(E-.5)*2.1,e.radius*(u-.5)*2.6),v.set(-1,(.5-E)*.16,(.5-u)*.18),h=(.028+.065*A)*Math.sin(Math.PI*r),T=h*(4+7*u),G=0}else if(o==="intercept"){let r=R%2,Q=(l-(r?.815:.475))*s.duration;if(M.lerpVectors(I,P,r?.64:.5),M.y+=r?.45:-.02,Q<0){let q=1+Q/(.38+E*.13);if(q<=0||R%4>1)continue;g.lerpVectors(P,M,q),g.y+=_*(1-q)*.65,g.z+=H*(1-q)*.98,v.subVectors(M,P),h=.029*Math.sin(q*Math.PI),T=h*12,G=0}else{let q=Q/(.44+.32*A);if(q>=1)continue;v.set(H,_,u*2-1).normalize(),g.copy(M).addScaledVector(v,(2+5*E)*q),g.y-=1.1*q*q,h=(.018+.046*u)*(1-q),T=h*8,G=u>.19?1:0}}else if(o==="wake"){let r=Math.min(8,Math.floor(u*9)),w=u*9-r;g.lerpVectors(S[r],S[r+1],w),v.subVectors(S[r],S[r+1]),g.y+=_*u*e.width-.21*u*u,g.z+=H*u*e.width,h=e.width*(.01+.045*A)*(1-.67*u),T=h*(1.5+4*E),G=L?1:0}else if(o==="glass"){let r=l-(e.impactAt??.43)-E*((e.lastImpactAt??.61)-(e.impactAt??.43));if(r<0||r>.27)continue;let w=r/.27;v.set(H,_,.08+.56*A).normalize().applyQuaternion(n),g.copy(v).multiplyScalar((.32+w)*e.radius),g.y-=w*w*.27,h=(.01+.033*u)*(1-w),T=h*3,G=E>.43?1:0}else if(o==="recoil"){if(m<=0)continue;g.copy(I).addScaledVector(v.set(-1.3,H,_),m*(.43+.75*A)),h=(1-m)*.025,T=h*6,G=0}else if(k){let r=o==="collision"?.54:.045,w=(l-r-.13*A)/(1-r);if(w<=0)continue;o==="collision"?M.lerpVectors(I,P,.5):M.set(0,0,0),v.set(H,.17+1.6*E,_);let Q=o==="fault"?e.maxRadius:o==="collision"?10:4,q=o==="fault"?.17+.84*A:w*(.49+.96*u);g.copy(M).addScaledVector(v,Q*q),g.y=M.y+Math.max(0,(o==="fault"?2.9:6.8)*w*(1.44-w*1.72)*(E+.24)),h=(.05+.24*A)*U(0,.09,w)*(1-U(.69,1,w)),T=h*(.54+1.15*O)}else{let r=o==="lance"?U(.08,.24,l):1;g.lerpVectors(I,P,u*r),v.subVectors(P,I),N.set(Math.cos(J+b*6),_,Math.sin(J+b*6)),g.addScaledVector(N,(o==="lance"?e.radius:e.width)*(.5+A*1.7)),h=(o==="lance"?.008:.015)*(1+E)*U(.085,.18,l),T=h*(3+11*A),G=o==="lance"?1:0}h<=0||(k?j.rotation.set(3*O+b*u,4*u+b*E,5*E+3*b*A):v.lengthSq()>1e-6?j.quaternion.setFromUnitVectors(Z,v.normalize()):j.quaternion.identity(),j.scale.set(h,h*(.5+.65*u),T).multiplyScalar(d),j.updateMatrix(),f.setMatrixAt(V,j.matrix),k||f.setColorAt(V,z.copy(C).lerp(i,G)),V++)}f.count=V,f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0)}return{update:c,dispose(){f.removeFromParent(),f.dispose(),W.dispose(),Y.dispose(),p&&(p.removeFromParent(),p.geometry.dispose(),p.material.dispose())}}}var ae=`
  varying vec3 vEye,vExit;
  void main(){
    vExit=position;
    vEye=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`;function ne(s){let e=s.T,o=s.jumpRng(617),t=new Uint8Array(1024*32*4);for(let a=0;a<t.length;a++)t[a]=o()*255;let y=new e.Data3DTexture(t,32,32,32);return y.minFilter=y.magFilter=e.LinearFilter,y.wrapS=y.wrapT=y.wrapR=e.RepeatWrapping,y.needsUpdate=!0,y}var ie=(s,e)=>`
  uniform highp sampler3D fieldMap;
  uniform mat4 modelViewMatrix,projectionMatrix;
  uniform float phase,opacity,uClock,offset,side,yaw,turns;
  uniform vec3 dark,mid,high;
  varying vec3 vEye,vExit;
  float saturate(float x){return clamp(x,0.,1.);}
  vec2 spin(vec2 p,float a){return mat2(cos(a),sin(a),-sin(a),cos(a))*p;}
  vec3 flow(vec3 p){return texture(fieldMap,(p+offset)/32.).xyz-.5;}
  vec3 warp(vec3 p){
    vec3 n=flow(p);
    vec3 m=flow(p*2.35+2.18*n+vec3(0.,uClock*.4,0.));
    return n+.58*m+.30*flow(p*5.73+1.79*m+2.1*n);
  }
  vec4 field(vec3 p){
    ${te[s]}
  }
  void main(){
    vec3 ray=normalize(vExit-vEye);
    vec3 inv=1./(ray+.000001);
    vec3 plane=min((-1.-vEye)*inv,(1.-vEye)*inv);
    float start=max(0.,max(plane.x,max(plane.y,plane.z)));
    float stepSize=max(.00001,length(vExit-vEye)-start)/float(${e});
    vec3 delta=ray*stepSize;
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    vec3 p=vEye+ray*start+delta*(.35+.3*jitter);
    vec3 first=p;
    vec4 sum=vec4(0.);
    for(int i=0;i<${e};i++,p+=delta){
      float edge=max(abs(p.x),max(abs(p.y),abs(p.z)));
      vec4 f=field(p);
      float a=1.-exp(-max(0.,f.a)*stepSize*(1.-smoothstep(.88,1.,edge)));
      if(sum.a<.036)first=p;
      sum+=(1.-sum.a)*vec4(f.rgb*a,a);
      if(sum.a>.987)break;
    }
    if(sum.a*opacity<.005)discard;
    vec4 clip=projectionMatrix*modelViewMatrix*vec4(first,1.);
    gl_FragDepth=.5+.5*clip.z/clip.w;
    gl_FragColor=vec4(sum.rgb/max(sum.a,.0001),sum.a*opacity);
  }`,F=(s,e,o)=>{let t=Math.max(0,Math.min(1,(o-s)/(e-s)));return t*t*(3-2*t)},re=new Set(["sun","storm","crystal","steam","dust","haze","horizon","gates","mantle"]);function he(s,e,o){let{T:t,group:y}=s,a=e.medium,D=re.has(a)||a==="ice"?null:o(s,e),X=oe(s,e);if(!Object.hasOwn(te,a))return{update(n,z){D?.update(n,z),X?.update(n,z)},dispose(){D?.dispose(),X?.dispose()}};let k=ne(s),Y=new t.BoxGeometry(2,2,2);Y.computeBoundingSphere();let L=()=>new t.Vector3,W=L(),f=L(),p=L(),j=L(),I=new t.Vector3(0,0,1),P=n=>new t.Color(s.palette[n]);function M(n){let z={fieldMap:{value:k},uClock:{value:0},phase:{value:0},opacity:{value:0},side:{value:n},offset:{value:s.seed%409/23},dark:{value:P(0)},mid:{value:P(1)},high:{value:P(2)},yaw:{value:(e.yaw??0)*Math.PI/180},turns:{value:e.turns??1}},i=s.material({vertex:ae,fragment:ie(a,[46,34,22,14][s.lod]),uniforms:z,side:t.BackSide,transparent:!0,depthWrite:!1,blending:t.NormalBlending}),C=new t.Mesh(Y,i);return C.name="volume-"+a,C.renderOrder=a==="breaker"?6:a==="glass"||a==="script"?2:8,y.add(C),{mesh:C,uniforms:z,side:n}}let Z=a==="gates"?[M(-1),M(1)]:[M(1)],v=(n,z,i)=>{if(!n)return!1;let C=s.anchors?.sample?.(n,i)??s.anchors?.get?.(n);return C?(y.worldToLocal(z.fromArray(C)),!0):!1};function N(n,z={}){D?.update(n,z),X?.update(n,z);let i=Math.max(0,Math.min(1,n/s.duration)),C=z.tScene??n,S=F(0,.32,i),$=F(0,.09,i)*(1-F(.73,1,i)),c=e.radius??e.maxRadius??1;for(let{mesh:x,uniforms:B,side:b}of Z){let l=x.position,d=x.scale;l.set(0,0,0);let m=$;switch(a){case"steam":case"dust":case"haze":{let V=c*(.23+1.64*F(0,.68,i));l.set(.22*c*Math.sin(i*3.1),e.rise*i*.72,.24*c*i),d.set(V,V*.93,V),m*=Math.min(1,e.density);break}case"sun":case"storm":case"crystal":l.y=1.3,d.setScalar(c*(.09+1.57*F(0,.87,i))),m=F(0,.05,i)*(1-F(.88,1,i));break;case"horizon":l.y=1.4,d.setScalar(e.coreRadius*3.2*(.04+F(0,.44,i))),x.rotation.set(.15,.16*Math.sin(n*2),-.24);break;case"gates":l.set(0,1.4,b*e.separation*(.18+.32*S)),d.set(e.vortexDepth*.41,e.vortexRadius*1.27,e.vortexRadius*1.27).multiplyScalar(.16+.84*S);break;case"breaker":d.set(c*1.5,e.coilHeight*.67,c*1.5),l.y=e.coilHeight*.54,m*=.84;break;case"mantle":d.set(c*1.65,c*2.15,c*1.65).multiplyScalar(.31+S*.69),l.y=c*.79,m*=.74;break;case"ion":case"collision":case"edge":{v(e.from,W,C)||W.set(-3,1.4,0),v(e.to,f,C)||f.set(3,1.4,0),p.subVectors(f,W);let V=Math.max(.001,p.length());l.lerpVectors(W,f,a==="edge"?F(0,.65,i):a==="collision"?e.clashRatio+.06*Math.sin(i*Math.PI*6):.5),a==="ion"?(x.quaternion.setFromUnitVectors(I,p.normalize()),d.set(e.width*4,e.width*4,V*.55)):a==="collision"?(x.quaternion.setFromUnitVectors(new t.Vector3(1,0,0),p.normalize()),d.setScalar(e.sphereRadius*(1.9+1.46*F(.72,.96,i))),m=F(0,.16,i)*(1-F(.93,1,i))):(x.quaternion.setFromUnitVectors(I,p.normalize()),d.set(c*1.7,c*1.7,c*.55));break}case"fault":d.set(c*1.15,2.4,c*1.15).multiplyScalar(.08+.92*S),l.y=d.y*.5;break;case"glass":case"script":d.set(c*1.56,c*1.56,c*.56).multiplyScalar(.09+.91*S),x.rotation.set((e.pitch??(e.tiltX??90)-90)*Math.PI/180,(e.yaw??e.tiltY??0)*Math.PI/180,0,"YXZ");break}B.uClock.value=n,B.phase.value=i,B.opacity.value=m,x.visible=m>.001,x.visible&&["sun","storm","crystal","breaker","collision","mantle","gates"].includes(a)&&(y.localToWorld(j.copy(l)),s.emitLight({position:j.toArray(),color:s.palette[1],intensity:m*d.x*6,distance:8+d.x}))}}return{update:N,dispose(){D?.dispose?.(),X?.dispose();for(let{mesh:n}of Z)n.removeFromParent(),n.material.dispose();Y.dispose(),k.dispose()}}}export{ae as a,ne as b,he as c};
