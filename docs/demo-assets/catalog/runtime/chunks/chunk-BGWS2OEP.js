/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as N,d as S}from"./chunk-EBVVJZJG.js";import{e as P}from"./chunk-IYWVHLT3.js";import{n as V}from"./chunk-WCF6RCN4.js";import*as a from"three";function R(){let e=new Uint8Array(65536),l=S(71791);for(let t=0;t<e.length;t+=4)e[t]=l(),e[t+1]=l();for(let t=0;t<128;t++)for(let c=0;c<128;c++){let s=4*(c+t*128),f=4*((c+17&127)+(t+43&127)*128);e[s+2]=e[f],e[s+3]=e[f+1]}let r=new a.DataTexture(e,128,128,a.RGBAFormat);return r.magFilter=r.minFilter=a.LinearFilter,r.wrapS=r.wrapT=a.RepeatWrapping,r.needsUpdate=!0,r}var _=`
  uniform float seconds,phase,jitter,swirl,mode,look,fade,flash,front,cycle;
  uniform vec3 ash,fire,core;
  uniform vec2 gust;
  uniform vec4 body;
  const float TAU=6.28318530718;
  float sq(float x){return x*x;}
  vec2 polar(float a){return vec2(cos(a),sin(a));}
  mat2 spin(float a){vec2 h=polar(a);return mat2(h.x,h.y,-h.y,h.x);}
`,$=`
  uniform sampler2D kilnField;
  vec2 flow(vec3 p){
    vec3 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    vec4 pair=textureLod(kilnField,(i.xy+f.xy+i.z*vec2(17.,43.)+.5)/128.,0.);
    return mix(pair.rg,pair.ba,f.z);
  }
  vec3 tone(vec3 c){
    if(look==1.)return .81*c;
    if(look==2.)return 1.09*c;
    if(look==3.)return .034+floor(6.*c+.28)/6.;
    return c;
  }
`;function A(e,l){let r=Math.max(e.quality==="eco"?2:0,Math.min(3,e.lod|0)),[t,c,s]=e.colors.map(n=>new a.Color(n)),f=e.seed??e.id,o=n=>({value:n}),i={seconds:o(0),phase:o(0),cycle:o(0),kilnField:o(R()),ash:o(t),fire:o(c),core:o(s),swirl:o(e.turbulence??1),mode:o(l),look:o({natural:1,stylized:2,toon:3}[e.style]||0),jitter:o(f%121*.813),gust:o(new a.Vector2),body:o(new a.Vector4),fade:o(1),flash:o(0),front:o(0)};function b(n,h,p,d,u,v={}){let y=V({uniforms:{...i,...v.uniforms},transparent:!0,depthWrite:!1,blending:v.add?a.AdditiveBlending:a.NormalBlending,side:v.two?a.DoubleSide:a.FrontSide,forceSinglePass:!0,chunks:["sat"],vertex:_+d[0],fragment:_+$+d[1].replace("FINISH","")}),g=new a.Mesh(p,y);return g.name="Kiln / "+h,g.renderOrder=u,g.frustumCulled=!1,n.add(g),g}function z(n,h=1,p=1){let d=Float32Array.from({length:n*4},N(f^Math.imul(n,317)));return P({segX:h,segY:p,count:n,attributes:{lot:[d,4]}})}function q(n,h=0,p=0){let d=n/e.duration;i.phase.value=e.loop?d%1:d,i.cycle.value=Math.cos(2*Math.PI*d),i.seconds.value=n;let u=Math.hypot(h,p);if(i.gust.value.set(h,p).multiplyScalar(1/(2.4+.62*u)),e.contacts?.length&&e.cine){let v=n-e.cine.hit*e.duration,y=n-e.cine.wave*e.duration;i.flash.value=v<0?0:Math.exp(-v*4.4),i.front.value=y<0?0:Math.min(1,y*.95)}return i.phase.value}return{uniforms:i,update:q,layer:b,copies:z,lod:r,variant:l,density:e.density??1}}var B=[`
  varying vec2 uv0;
  void main(){
    uv0=position.xy;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,.018,position.y,1.);
  }
`,`
  varying vec2 uv0;
  void main(){
    float t=seconds;
    vec2 p=uv0;
    vec2 coarse=flow(vec3(p*5.,jitter));
    vec2 fine=flow(vec3(p*19.+coarse*2.7,jitter+3.));
    vec2 hot=flow(vec3(p*8.+coarse*1.6,jitter+.68*t));
    float l=length(p);
    float r=l+.098*(coarse.x-.5)+.055*(fine.y-.5);
    float rim=mode==0.?.415:mode==9.?.53:mode==11.?phase*.81:mode==3.?.28:.12;
    if(mode==8.)r=length(vec2(max(0.,abs(p.x)-.51),p.y*.59))+.09*(fine.x-.5);
    if(mode==10.)r=length(vec2(abs(p.x)-.47,p.y*.67))+.08*(fine.y-.5);
    float u=abs(r-rim);
    float cracks=1.-smoothstep(.002,.047,abs(fine.x+.19*coarse.x-.58));
    float fireline=exp2(-34.*u)*(hot.y+.17)+.18*exp2(-8.*u);
    float scorch=(1.-smoothstep(.19,.88,r))*(.36+.55*fine.y);
    float blast=exp2(-67.*abs(l-.22-.69*front))*(1.-front)*smoothstep(0.,.04,front);
    float mul=mode==1.||mode==2.||mode==4.||mode==5.?.26:1.;
    float glow=fireline*(.38+.96*hot.x+1.6*cracks)*mul;
    vec3 c=vec3(.008,.003,.004)+.19*ash*scorch+glow*mix(ash,fire,.48)+blast*(core+fire);
    c+=flash*fire*(1.-smoothstep(0.,.7,r));
    float alpha=sat(.84*scorch+1.42*glow+blast+.19*flash)*(1.-smoothstep(.79,.982,l))*fade;
    gl_FragColor=vec4(tone(c),alpha);
    FINISH
  }
`],G=[`
  attribute vec4 lot;
  varying vec2 pixel;
  varying vec2 attenuation;
  void main(){
    float age=fract(lot.x+seconds*(.31+.52*lot.y));
    float turn=TAU*lot.z+2.7*age;
    vec2 d=polar(turn);
    float strength=mode==0.?.56:mode<6.?.68:.88;
    float height=(.65+4.9*lot.w*lot.w)*age;
    vec2 foot=d*(.37+(1.-lot.w)*1.62);
    if(mode==0.){
      foot=d*(2.08+lot.y*1.19*age);
      height=(.34+2.27*lot.w*lot.w)*sin(age*3.141593);
    }
    if(mode==7.)foot=d*(.64+.47*age);
    if(mode==8.)foot.x=7.1*(lot.z-.5);
    if(mode==9.)foot=d*2.4;
    if(mode==10.)foot=vec2(sign(lot.z-.5)*1.78*(1.-age),lot.y-.5);
    if(mode==11.){
      foot=d*(phase*4.05+.24*lot.y);
      height*=.57;
    }
    vec2 wind=gust*age*age*1.71;
    vec3 p=vec3(foot.x+wind.x,height+.043,foot.y+wind.y);
    vec3 tangent=vec3(.18*d.x+gust.x,.63,.18*d.y+gust.y);
    if(mode<6.&&mode>0.){
      vec3 axis=normalize(vec3(d.x,lot.y*2.-1.,d.y));
      if(mode==5.)axis=vec3(d.x,lot.y*.15-.07,d.y);
      float radius=(mode==5.?1.11+.77*lot.x:1.04+.48*age)*body.w;
      p=body.xyz+radius*axis;
      tangent=vec3(-d.y,.14,d.x);
      if(mode==5.)p.xy=body.xy+spin(.25+.16*cycle)*(p.xy-body.xy);
      if(mode==3.&&phase>.64){
        float ageOut=(phase-.64)*2.8;
        p=vec3(d.x,.0,d.y)*ageOut*(2.6+lot.z*3.1);
        p.y=.11+5.23*lot.y*sin(ageOut*3.14);
        tangent=vec3(d.x,cos(3.14*ageOut),d.y);
      }
    }
    float impulse=flash*lot.y;
    p.xz+=d*impulse;
    p.y+=impulse*lot.w;
    vec4 center=modelViewMatrix*vec4(p,1.);
    vec2 dir=normalize((modelViewMatrix*vec4(tangent,0.)).xy+.00001);
    float size=(.016+.037*pow(lot.w,5.))*(1.+impulse);
    vec2 offset=position.xy*vec2(size,size*(1.5+3.1*lot.y));
    center.xy+=(dir*offset.y+vec2(dir.y,-dir.x)*offset.x)*length(modelViewMatrix[0].xyz);
    gl_Position=projectionMatrix*center;
    pixel=position.xy;
    attenuation=vec2(fade*strength*sin(3.141593*age)*(.66+.34*sin(19.*seconds+turn)),lot.y);
  }
`,`
  varying vec2 pixel;
  varying vec2 attenuation;
  void main(){
    float r=dot(pixel,pixel);
    float halo=exp2(-7.*r),bead=exp2(-32.*r);
    gl_FragColor=vec4((fire*3.1+core*(bead+.1)*2.1)*(.45+attenuation.y),attenuation.x*(.52*halo+bead));
    FINISH
  }
`];import*as w from"three";var K=[`
  attribute vec4 grain;
  varying vec3 pos,N;
  varying float temp;
  void main(){
    float i=grain.x;
    vec2 dir=polar(2.39996323*i);
    float size=.062+.24*grain.z*grain.z;
    float radial=1.69*sqrt(grain.w);
    if(mode==0.){
      radial=1.52+1.79*grain.w*grain.w;
      size*=.64;
    }
    vec3 n=normalize(position);
    float shape=.85+.14*sin(23.*n.x+17.*n.z+11.*n.y+i);
    vec3 v=n*size*shape*vec3(1.,.68,.74);
    v.xz=spin(15.71*grain.y)*v.xz;
    pos=vec3(dir.x*radial,.017+.34*size,dir.y*radial)+v;
    if(mode==0.){
      float a=fract(.77*seconds+grain.z);
      pos.y+=(.095+1.01*grain.y)*sin(3.141593*a)*step(.71,grain.w);
    }
    N=n;
    N.xz=spin(15.71*grain.y)*N.xz;
    temp=.57+.49*grain.y-.24*grain.w;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
  }
`,`
  varying vec3 pos,N;
  varying float temp;
  void main(){
    vec2 a=flow(pos*8.46);
    vec2 b=flow(pos*23.1+1.91*a.x);
    float chill=1.-sat(dot(normalize(N),normalize(vec3(-pos.x,.86,-pos.z))));
    float coal=sat(temp+.58*a.y+.27*b.x-.53*chill+.048*sin(seconds*4.74+pos.x*4.31));
    float vein=1.-smoothstep(.003,.084,abs(a.x+.29*b.y-.63));
    vec3 stone=vec3(.054,.055,.061)*(.51+.57*b.x)*(.75+.53*N.y);
    vec3 c=stone+ash*(.028+.17*coal)+fire*(.057+1.92*vein)*sq(coal);
    c+=mix(fire,core,.41)*sq(smoothstep(.71,1.,coal))*(.21+2.21*vein);
    gl_FragColor=vec4(c,fade);
    FINISH
  }
`];function H(e,l,r,t){let c=[231,184,137,93][t],s=new w.InstancedBufferGeometry().copy(new w.IcosahedronGeometry(1,t>1?0:1)),f=new Float32Array(c*4);for(let i=0;i<c;i++)f.set([i,(.317*i+.12)%1,i*.231109%1,i*.743113%1],4*i);s.setAttribute("grain",new w.InstancedBufferAttribute(f,4)),s.instanceCount=c;let o=l(e,"Cracked fuel",s,K,1);o.material.depthWrite=!0,r.hearthFuel==="wide"&&o.scale.set(1.47,1,.43)}import*as m from"three";var U=[`
  attribute vec4 lot;
  uniform vec3 extent;
  uniform float lift;
  varying vec2 coord;
  varying vec3 thermals;
  void main(){
    float t=seconds,v=position.x,u=.5+.5*position.y;
    float age=fract(lot.y+t*(.38+.71*lot.z));
    float warm=sin(3.141593*age);
    float h=(.014+.28*lot.z+.49*lot.w*lot.w)*u;
    float azimuth=6.283185*lot.x+1.23*sin(1.7*age)-.47*h;
    float distance=(.31+.25*lot.y)*(1.-.91*u);
    float curl=9.7*u-4.1*t+lot.z*17.;
    vec2 fold=polar(curl*.67)*(.024+.049*u)*swirl;
    vec2 p=extent.xz*(distance*polar(azimuth)+fold)+gust*h*(.38+.62*h)*lift;
    vec4 center=modelViewMatrix*vec4(p.x,h*extent.y,p.y,1.);
    float size=extent.x*(.033+.097*lot.w)*(.28+.73*warm);
    center.x+=length(modelViewMatrix[0].xyz)*size*v;
    gl_Position=projectionMatrix*center;
    coord=vec2(v,u);
    thermals=vec3(warm,lot.y,age);
  }
`,`
  varying vec2 coord;
  varying vec3 thermals;
  uniform float plume;
  void main(){
    float u=coord.y,v=coord.x;
    vec3 loc=vec3(v*.52,3.8*u-1.6*seconds,thermals.y*19.);
    vec2 n=flow(loc),m=flow(loc*2.7+n.x);
    float ridge=abs(v+.64*(n.x-.5)+.22*(m.x-.5));
    float fold=exp2(-7.*ridge);
    float w=(1.-v*v)*sin(3.141593*sqrt(sat(u)));
    float tongue=w*(.34+.96*fold)*(.32+.87*n.y);
    float burn=1.-smoothstep(.19,.81,u+.1*thermals.z-.23*m.x);
    vec3 color=mix(ash,fire*1.68,smoothstep(.04,.31,u))+core*fold;
    color=mix(vec3(.086,.091,.11),color,burn);
    gl_FragColor=vec4(color,.69*tongue*thermals.x*fade*plume);
    FINISH
  }
`];function L(e,l){return[`
    varying vec3 entry,eye;
    uniform vec3 extent;
    uniform float lift;
    void main(){
      entry=position+vec3(0.,.5,0.);
      vec3 p=entry*extent;
      p.xz+=gust*entry.y*lift;
      eye=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
      eye.xz-=gust*(eye.y/extent.y)*lift;
      eye/=extent;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }
  `,`
    varying vec3 entry,eye;
    uniform vec3 extent;
    uniform float lift,plume,soot,quiet,velocity;
    void main(){
      vec3 ray=normalize(entry-eye);
      vec3 side=mix(vec3(-1.,0.,-1.),vec3(1.),step(vec3(0.),ray));
      vec3 dist=abs(side-entry)/max(vec3(.000001),abs(ray));
      float range=min(dist.x,min(dist.y,dist.z));
      // Keep the spacing fixed along each viewing direction. Scaling
      // it to the clipped chord would cause bands wherever rays hit the floor.
      float span=1./max(max(abs(ray.x),abs(ray.z))*.5,abs(ray.y));
      float ds=span/float(${e});
      vec3 delta=ray*ds;
      float jittered=fract(52.982*.999*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      vec3 p=entry+(.407+.186*jittered)*delta;
      float weight=1.;
      vec3 radiance=vec3(0.);
      float t=seconds*velocity;
      float breeze=.42+.47*swirl;

      vec2 curvingWind=gust*lift/extent.xz;
      for(int i=0;i<${e};i++,p+=delta){
        if((float(i)+.5)*ds>range)break;
        float h=p.y;
        vec2 q=p.xz+curvingWind*(h-h*h)*.69;
        vec2 noiseSpace=q;
        float width=.51-.81*h;

        float power=1.;
        if(mode==7.){
          q=spin(9.2*h-t*2.7)*q;
          q.x=abs(q.x)-.278+.12*h;
          width=.272-.18*h;
          power=1.19;
        }
        if(mode==8.){
          q.x=max(0.,abs(q.x)-.54)*1.32;
          q.y*=.69;
          width=.34-.5*h;
        }
        if(mode==9.){
          q=vec2(length(q)-(.57-.31*h+.046*cycle),0.);
          width=.14-.165*h;
          power=.77;
        }
        if(mode==10.){
          q.x=abs(q.x)-.524+.86*h;
          q.y*=.73;
          width=.194-.117*h;
          power=.61;
        }
        if(mode==11.){
          q=vec2(length(q)-(.035+phase*.774-.164*h),0.);
          width=.155-.193*h;
          power=.7;
        }
        if(length(q)>max(width,.052)+.44*power)continue;
        vec3 a=vec3(noiseSpace*3.7,h*3.81-t*1.14);
        a.xy+=vec2(jitter,.73*jitter);
        vec2 drift=flow(a*.71+vec3(t*.12,0.,0.))-.5;
        vec2 rolling=flow(a*1.45+vec3(drift*1.82,t*.28))-.5;
        float variance=1.04*power*breeze*(1.-.84*quiet)*(.49+.51*smoothstep(0.,.26,h));
        q+=drift*variance*(.26+.67*h);
        q+=rolling*variance*(.076+.16*h);
        float rad=length(q);
        vec3 b=vec3(a.xy*1.77+drift*2.37+rolling*1.12,h*3.33-t*1.73);
        vec2 sheet=flow(b)-.5;
        vec2 detail=flow(b*2.23+vec3(sheet*.91,t*.14))-.5;
        ${l?"detail+=.41*(flow(b*4.68+vec3(rolling*2.14,-t*.47))-.5);":""}
        // Inner and outer temperature fields share the moving folds. The
        // smoke takes over as temperature drops, without a second billboard.
        float tongues=variance*(.47*sheet.x+.165*detail.x+.204*rolling.x);
        float distanceToGas=max(.038,width)-rad+variance*(.12*sheet.y+.07*detail.y);
        float sense=width-rad+tongues;
        if(mode==6.)sense+=.069*(1.-smoothstep(.0,.11,h));
        float thin=smoothstep(-.069,.074,sense);
        float hot=smoothstep(-.02,.245,sense);
        float height=sat(h/plume);
        float shallow=1.-smoothstep(.0,.137,h);
        float root=.58*shallow*sat(1.34-.72*hot+.54*sheet.y);
        float combustion=smoothstep(-.003,.016,h)*thin*(1.-smoothstep(.29,.83,height+.19*sheet.y));
        float mist=smoothstep(-.097,.153,distanceToGas)*smoothstep(.025,.35,h)
                  *(1.-smoothstep(.52,.98,h))*(.94+.77*rolling.y+.63*detail.x);
        float fold=smoothstep(.062,.36,abs(sheet.x+.61*rolling.x+.35*detail.x));
        float ridges=1.-smoothstep(.043,.26,abs(sheet.y+.23*detail.y+.24*drift.x));
        float density=combustion*(1.43+.58*fold)+1.65*soot*mist*(1.-combustion);
        float edge=max(abs(p.x),abs(p.z));
        density*=1.-smoothstep(.79,.995,edge);
        float contribution=1.-exp2(-density*ds*8.6);
        float energy=sat(.137+.81*hot-.43*h+sheet.y*.39+detail.y*.19-root+.28*fold-.16*ridges);
        vec3 base=mix(ash*.17,fire*1.13,smoothstep(.0,.54,energy));
        base=mix(base,core*1.67,smoothstep(.54,.99,energy));
        vec3 sootColor=vec3(.075,.078,.099)*(.44+2.2*ridges)+ash*.035+fire*(.09+.13*hot)*sq(1.-h);
        vec3 color=mix(sootColor,base*(.68+.46*thin)*(.84+.38*fold),sat(combustion*1.36));
        radiance+=weight*contribution*color;
        weight*=1.-contribution;
        if(weight<.019)break;
      }
      float alpha=1.-weight;
      gl_FragColor=vec4(tone(radiance/max(.002,alpha)),alpha*fade);
      FINISH
    }
  `]}var O={6:[3.02,6.94,3.02,2.1,1,.92],7:[2.68,8.35,2.68,1.59,1.18,.88],8:[5.31,6.32,1.86,1.61,.91,1.25],9:[4.19,5.67,4.19,1.21,.86,.61],10:[3.64,7.77,1.57,.82,1.47,.47],11:[5.18,4.05,5.18,1.04,1.19,1.06]},X={201:[1.23,5.67,1.23,1.33,1.37,.68],203:[2.76,6.24,2.76,1.62,1,1.2],204:[2.47,7.94,2.47,2.11,.94,1.72],205:[.68,4.69,.68,.39,.45,.09],207:[3.41,5.81,1.44,.63,.89,.53],208:[3.51,2.51,2.68,.7,.74,.57],222:[4.68,6.82,2.55,2.01,1.28,1.57],233:[3.57,6.81,1.71,.56,1.33,.53],421:[2.22,7.1,2.22,1.83,1.19,.47],422:[3.01,7.86,3.01,1.37,1.14,1.28],423:[2.83,7.51,2.83,1.55,1.15,.82],424:[2.72,7.28,2.72,2.07,.89,1.52],435:[2.97,5.62,1.59,1.31,1.29,.81],708:[3.92,5.69,3.92,1.1,.71,.46],784:[3.51,7.29,3.51,1.99,1.13,1.68],901:[2.15,5.88,2.15,1.47,1.32,1.15],991:[2.63,6.21,2.63,1.63,.93,.97]};function ie(e,l,r=!1){let t=r?{207:8,222:8,233:10,422:7,435:10,708:9,784:7}[l.id]??6:l.variant,{uniforms:c,layer:s,copies:f,lod:o,update:i,density:b}=A(l,t),[z,q,n,h,p,d]=r&&X[l.id]||O[t]||O[6],u=!!l.hearthCandle,v=new m.Vector3(z,q,n),y=m.MathUtils.clamp(b,.25,1.7);s(e,"Radiant footprint",new m.PlaneGeometry(2,2),B,0,{two:!0}).scale.set(z,1,n),l.hearthFuel&&H(e,s,l,o);let T={extent:{value:v},lift:{value:h},velocity:{value:p},quiet:{value:u?1:0},plume:{value:1},soot:{value:d*(.91+.13*y)}};if(s(e,"Advected gas",new m.BoxGeometry(2,1,2),L([33,25,17,11][o],o<2),2,{uniforms:T}),t===6&&!u){let k=f(7+Math.ceil(b*17),1,o>1?12:25);s(e,"Flame veils",k,U,3,{uniforms:T,two:!0})}let j=u?null:s(e,"Convection sparks",f(Math.max(8,Math.floor(257*b))),G,4,{add:!0}),M=m.MathUtils.smoothstep;return(k,W=0,D=0)=>{let x=i(k,W,D),I=1,F=1,C=1;!r&&!l.loop&&(I=.09+.91*M(x,0,.108)-.69*M(x,.76,.98),F=1-.81*M(x,.76,.94),C=M(x,0,.027)*(1-M(x,.9,1))),t===8&&(F=.89+.11*Math.cos(2*Math.PI*(x-.3))),t===10&&(F=.9+.1*Math.cos(2*Math.PI*(x-.66))),v.y=q*I,T.plume.value=F,T.lift.value=h*I,c.fade.value=C,j&&j.scale.set(z/(t===8?5.31:t===9?4.19:t===10?3.64:t===11?5.18:3),v.y/7,n/(t===8?5.4:3))}}export{A as a,B as b,G as c,H as d,ie as e};
