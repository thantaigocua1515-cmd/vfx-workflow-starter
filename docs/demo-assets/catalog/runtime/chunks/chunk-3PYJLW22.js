/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as D}from"./chunk-EBVVJZJG.js";import{e as $}from"./chunk-IYWVHLT3.js";import{n as A}from"./chunk-WCF6RCN4.js";import*as t from"three";function I(f){let e=new Uint8Array(131072);for(let s=0;s<e.length;s+=2)e[s]=f()*256;for(let s=0;s<256;s++)for(let l=0;l<256;l++)e[2*(l+s*256)+1]=e[2*((l+37&255)+(s+17&255)*256)];let a=new t.DataTexture(e,256,256,t.RGFormat);return a.magFilter=a.minFilter=t.LinearFilter,a.wrapS=a.wrapT=t.RepeatWrapping,a.needsUpdate=!0,a}var k=`
  float slab(sampler2D source,vec3 p){
    vec3 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    vec2 samplePair=texture2D(source,(i.xy+f.xy+i.z*vec2(37.,17.)+.5)/256.).rg;
    return mix(samplePair.x,samplePair.y,f.z);
  }
  float billow(sampler2D source,vec3 p){
    const mat3 shear=mat3(.00,.8,.60,-.8,.36,-.48,-.60,-.48,.64);
    vec3 tilted=shear*p*2.15+11.7;
    return .57*slab(source,p)+.29*slab(source,tilted)+.14*slab(source,shear*tilted*2.17);
  }
`;function W(f,e,a,s){if(!a.length)return;let l=Math.max(0,Math.min(3,e.lod|0)),h=e.quality==="eco"||e.style==="toon"||e.style==="stylized"?5:[13,10,7,5][l],r=e.kind==="cataclysm",w=e.element==="Fire",x=["Ice","Water","Air"].includes(e.element),n=["Shadow","Cosmos"].includes(e.element),g=["Metal","Earth"].includes(e.element)&&!r,y=new t.InstancedBufferGeometry().copy(new t.PlaneGeometry(2,2)),i=(o,c)=>y.setAttribute(o,new t.InstancedBufferAttribute(new Float32Array(a.flatMap(c)),4));i("eventAt",({point:o,at:c})=>[...o,c]),i("pulse",({power:o,ground:c},q)=>[Math.sqrt(o),c?1:0,((e.seed||e.id)+q*31.7)%73,r?.32:c?.38:.235]),y.instanceCount=a.length;let d=o=>({value:o}),[M,b,z]=e.colors.map(o=>d(new t.Color(o))),m={ink:M,mid:b,tip:z,atlas:d(s),phase:d(0),wind:d(new t.Vector2),curl:d(e.turbulence??1)},p=`
    varying vec3 observer,through;
    varying vec4 state;
    uniform vec2 wind;
    uniform float phase,curl;
  `,P=A({transparent:!0,depthWrite:!1,uniforms:m,vertex:p+`
      attribute vec4 eventAt,pulse;
      void main(){
        float age=(phase-eventAt.w)/pulse.w;
        if(age<=.0||age>=1.){
          gl_Position=vec4(3.,3.,1.,1.);
          return;
        }
        float travel=1.-exp(-4.2*age);
        float extent=pulse.x*(.12+travel)*${r?"4.46":"2.82"};
        vec3 o=eventAt.xyz;
        o.xz+=wind*(.044+.19*age)*age*age;
        o.y+=extent*(.14*age+.11*pulse.y);
        vec4 mv=modelViewMatrix*vec4(o,1.);
        float scale=length(modelViewMatrix[0].xyz);
        vec3 offset=vec3(position.xy*extent*scale,0.);
        mat3 toLocal=transpose(mat3(modelViewMatrix))/scale;
        float compensation=min(1.59,1.+.82*pow(scale*extent/max(.01,length(mv.xyz)),2.));
        mv.xyz+=compensation*offset;
        observer=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
        observer=(observer-o)/extent;
        through=toLocal*mv.xyz;
        state=vec4(age,pulse.y,pulse.z,o.y/extent);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:p+k+`
      uniform vec3 ink,mid,tip;
      uniform sampler2D atlas;
      float unit(float x){return clamp(x,0.,1.);}
      void main(){
        float age=state.x,earth=state.y;
        vec3 ray=normalize(through);
        // Intersect in characteristic radii. Avoid far-camera cancellation
        // by measuring the closest point instead of subtracting squared terms.
        vec3 radii=vec3(.99,mix(.92,.69+.26*age,earth),.99);
        vec3 ro=observer/radii,rd=normalize(ray/radii);
        float centre=-dot(ro,rd);
        vec3 closest=ro+rd*centre;
        float bound=1.-dot(closest,closest);
        if(bound<=0.)discard;
        float span=sqrt(bound);
        float first=max(-span,-centre);
        float last=span;
        float floorY=-state.w/radii.y;
        if(rd.y>.00001)first=max(first,(floorY-closest.y)/rd.y);
        if(rd.y<-.00001)last=min(last,(floorY-closest.y)/rd.y);
        if(last<=first)discard;
        float stepSize=(last-first)/float(${h});
        float dither=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
        float t=first+stepSize*(.18+.64*dither);
        float fuel=exp(-age*${w?"3.15":g?"6.5":"4.25"});
        vec3 total=vec3(0.);
        float trans=1.;
        for(int i=0;i<${h};i++,t+=stepSize){
          vec3 q=closest+rd*t;
          float d=length(q);
          vec3 advect=q*(2.84+age*.82)+vec3(state.z,-age*2.96,age*.36);
          vec2 crossSection=vec2(length(q.xz)-.61,q.y-.077*earth);
          float toroid=length(crossSection);
          float f=slab(atlas,advect*.91);
          vec3 eddy=q*(f-.5)*curl;
          float high=${h>6?"billow(atlas,advect+eddy*2.72)":"slab(atlas,advect*1.53+eddy*2.72)"};
          float n=.46*f+.54*high;
          float chips=slab(atlas,advect*2.19+.67*eddy);
          n+=.21*(chips-.5);
          float rim=.59+.89*(n-.5)-d;
          float front=.19+(n-.5)*.69-toroid;
          float mask=max(rim,mix(-.29,front,earth));
          float mass=smoothstep(-.116,.165,mask)*(1.-smoothstep(.73,1.,d));
          float fire=unit((1.04-.93*d+1.67*(n-.51))*fuel);
          float shell=exp(-abs(mask-.027)*26.)*unit(n+.14);
          float density=(.61+.82*chips)*mass*${g?"3.2":"2.52"}+shell*.79;
          float alpha=1.-exp(-density*stepSize);
          float light=unit(.41-.41*q.x+.46*q.y+(n-.5)*.92);
          vec3 smoke=${g?"mix(vec3(.045,.033,.026),vec3(.334,.261,.181),light)":x?"mix(mid*.31,tip*.67,light)":"mix(ink*.28,mid*.31,light)"};
          vec3 scatter=smoke*(.46+.76*light)+tip*(.048+.34*shell)*light*light;
          vec3 burn=mix(mid,tip,smoothstep(.23,.66,fire))*fire*(1.12+3.6*fire+2.6*shell);
          burn+=mid*shell*pow(max(.0,1.-age),3.)*chips*2.7;
          ${n?"burn*=smoothstep(.19,.62,d);scatter*=.24+shell;":""}
          ${x?"burn+=tip*shell*.34;":""}
          total+=trans*alpha*(scatter+burn);
          trans*=1.-alpha;
        }
        float opacity=(1.-trans)*smoothstep(0.,.048,age)*(1.-smoothstep(.33,1.,age));
        if(opacity<.002)discard;
        vec3 col=total/max(.0001,1.-trans);
        ${e.style==="toon"?"col=floor(col*5.+.45)/5.;":""}
        gl_FragColor=vec4(col,opacity*${e.style==="natural"?".59":r?".92":".82"});
      }`}),v=new t.Mesh(y,P);v.name="Impact front · volume",v.frustumCulled=!1,v.renderOrder=5,f.add(v);let S=C(f,e,a,m,l,r);return(o,c,q)=>{v.visible=a.some(T=>o>T.at&&o<T.at+(r?.32:T.ground?.38:.235)),S.visible=v.visible,m.phase.value=o,m.wind.value.set(c,q)}}function C(f,e,a,s,l,u){let h=Math.max(9,Math.round((u?196:74)*Math.sqrt(e.density??1)*(e.quality==="eco"?.49:1))),r=[],w=[],x=[],n=D(e.seed);for(let{point:d,at:M,power:b,ground:z}of a){let m=Math.ceil(h*(.43+.4*b));for(let p=0;p<m;p++)r.push(...d,M),w.push(Math.sqrt(b),z?1:0,(u?.32:z?.38:.235)*(.61+n()*.39),p*2.39996),x.push(n(),n(),n(),n())}let g=$({segX:[18,13,9,5][l],segY:1,count:r.length/4,attributes:{eventAt:[r,4],pulse:[w,4],scatter:[x,4]}}),y=A({uniforms:s,transparent:!0,side:t.DoubleSide,depthWrite:!1,forceSinglePass:!0,blending:t.AdditiveBlending,vertex:`
      attribute vec4 eventAt,pulse,scatter;
      uniform float phase,curl;
      uniform vec2 wind;
      varying vec4 traceData;
      void main(){
        float age=(phase-eventAt.w)/pulse.z-scatter.x*.094;
        if(age<.0||age>1.){
          gl_Position=vec4(3.,3.,1.,1.);
          return;
        }
        float tail=pow(scatter.z,4.);
        float d=max(.0,age-uv.x*(.031+.24*tail));
        float a=pulse.w+1.54*scatter.w;
        float slope=mix(-.83+1.77*scatter.y,.06+.93*scatter.y*scatter.y,pulse.y);
        vec3 axis=vec3(cos(a),0.,sin(a))*sqrt(max(.0,1.-slope*slope));
        axis.y=slope;
        float impulse=${u?"7.82":"4.66"}*pulse.x*(.47+.61*scatter.x);
        float force=exp(-2.87*d);
        float drop=${u?"5.83":"3.12"}*(.41+.76*scatter.x);
        vec3 p=eventAt.xyz+axis*impulse*(1.-force);
        p.y-=drop*d*d;
        p.xz+=wind*(.19+.52*scatter.y)*d*d;
        float wobble=sin(7.*d+scatter.w*13.);
        p.xz+=vec2(axis.z,-axis.x)*curl*.44*wobble*d;
        vec3 velocity=axis*(impulse*2.87*force);
        velocity.y-=2.*d*drop;
        vec2 screen=(mat3(modelViewMatrix)*velocity).xy;
        vec2 across=vec2(-screen.y,screen.x)/max(.0001,length(screen));
        float width=(.012+.033*scatter.w*scatter.w)*(1.-age*.71)*(1.12-.76*uv.x);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        mv.xy+=across*width*position.y*length(modelViewMatrix[0].xyz);
        float envelope=smoothstep(.01,.08,age)*(1.-smoothstep(.16,1.,age))*smoothstep(-.04,.077,p.y);
        traceData=vec4(position.y,uv.x,scatter.w,envelope);
        gl_Position=projectionMatrix*mv;
      }`,fragment:`
      uniform vec3 mid,tip;
      varying vec4 traceData;
      void main(){
        float s=traceData.y;
        float width=abs(traceData.x);
        float coverage=.21/(.21+.53*fwidth(width));
        float centre=exp(-width*width*11.);
        float core=(centre*.79+.21*exp(-width*width*3.))*coverage;
        float alpha=core*traceData.w*(1.-smoothstep(.0,.97,s));
        vec3 col=mix(mid,tip,smoothstep(.19,.89,traceData.z+.28*centre)*(1.-s));
        gl_FragColor=vec4(col*(.98+1.58*centre),alpha);
      }`}),i=new t.Mesh(g,y);return i.name="Odpryski · smugi balistyczne",i.frustumCulled=!1,i.renderOrder=9,f.add(i),i}export{I as a,k as b,W as c};
