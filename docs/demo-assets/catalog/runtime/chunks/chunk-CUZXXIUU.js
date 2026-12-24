/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{n as T}from"./chunk-WCF6RCN4.js";import*as e from"three";var I=`
  float hash3(vec3 p){
    p=fract(p*.1031);p+=dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
  }
  float rock(vec3 p){
    vec3 a=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    vec3 d=vec3(1.,0.,0.);
    return mix(mix(mix(hash3(a),hash3(a+d.xyy),f.x),mix(hash3(a+d.yxy),hash3(a+d.xxy),f.x),f.y),
               mix(mix(hash3(a+d.yyx),hash3(a+d.xyx),f.x),mix(hash3(a+d.yxx),hash3(a+1.),f.x),f.y),f.z);
  }
`;function S(p,i){let[x,v,l]=i.colors.map(o=>new e.Color(o)),r=i.lod<2&&i.quality!=="eco",s={time:{value:0},fade:{value:1},low:{value:x},mid:{value:v},hot:{value:l},grain:{value:i.turbulence??1},salt:{value:i.seed%127*.123}},c=new Map;function m(o){if(c.has(o))return c.get(o);let t=o==="glow",n=o==="shadow",d=t||n,a=T({uniforms:s,transparent:!0,side:e.DoubleSide,forceSinglePass:!0,depthWrite:!d,blending:t?e.AdditiveBlending:e.NormalBlending,vertex:`
      varying vec3 pos,norm,eye;
      void main(){
        vec3 n=normal;
        vec4 p=vec4(position,1.);
        #ifdef USE_INSTANCING
          mat3 m=mat3(instanceMatrix);
          n=m*(n/max(vec3(.0000001),vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
          p=instanceMatrix*p;
        #endif
        vec4 v=modelViewMatrix*p;
        pos=position;norm=normalMatrix*n;eye=-v.xyz;
        gl_Position=projectionMatrix*v;
      }`,fragment:`
      varying vec3 pos,norm,eye;
      uniform float time,fade,grain,salt;
      uniform vec3 low,mid,hot;
      ${I}
      void main(){
        vec3 p=pos*3.1+salt;
        float a=fade;
        vec3 col;
        ${d?`
          float d=length(pos.xy)*2.;
          float v=smoothstep(0.,1.,1.-d);
          ${n?"col=vec3(.002,.003,.006);a*=v*.86;":"col=mix(mid,hot,v*v*v);a*=v*v*.68;"}
        `:`
          vec3 n=normalize(norm)*(gl_FrontFacing?1.:-1.),v=normalize(eye);
          float broad=rock(p*2.);
          float grit=${r?"rock(p*18.)":"broad"};
          n=normalize(n+vec3(broad-.5,grit-.5,broad-grit)*grain*.136);
          vec3 l=normalize(vec3(-.51,.79,.43));
          float diffuse=max(0.,dot(n,l));
          float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
          float spec=pow(max(0.,dot(n,normalize(l+v))),34.);
          float stripe=reflect(-v,n).y;
          float env=exp(-abs(stripe-.29)*9.)+.52*exp(-abs(stripe+.54)*19.);
          float ao=.74+.25*broad+.13*grit;
          ${o==="bronze"||o==="dark"?`
            vec3 alloy=mix(vec3(.64,.28,.062),mid,.24);
            col=(alloy*(.048+.74*diffuse+env*.86)+hot*(spec*1.52+.22*rim))*ao;
            ${o==="dark"?"col*=vec3(.21,.32,.49);":""}
          `:o==="light"?`
            col=mix(mid,hot,.31+.57*diffuse+.1*grit)*(.91+rim*.65+spec);
          `:o==="jewel"?`
            col=low*.46+mid*(.14+diffuse*.39+env*.58)+hot*(rim*.67+spec*1.7);
          `:`
            float f=rock(p*1.31+grain*(broad-.5)+time*.14)+.13*(grit-.5);
            float seam=1.-smoothstep(.004,.068,abs(f-.51));
            float heat=${o==="plasma"?"smoothstep(.21,.81,f)*.8+seam*.55":"seam*seam*.87"};
            col=mix(vec3(.015,.011,.019),low,.35)*(.44+diffuse*1.5)*ao;
            col+=mid*(heat+.27*rim+.1*diffuse)+hot*(spec*.42+heat*heat*.49+.21*rim);
          `}
        `}
        if(a<.003)discard;
        gl_FragColor=vec4(col,a);
      }`});return c.set(o,a),a}function f(o,t,n){return t.renderOrder=n==="shadow"?0:n==="glow"?8:2,o.add(t),t}function z(o,t,n,d=0){let a=f(o,new e.Mesh(t,m(n)),n);return a.position.y=d,a}function g(o,t,n,d=p){let a=f(d,new e.InstancedMesh(o,m(t),n),t);a.frustumCulled=!1;let h=new e.Object3D;return a.instanceMatrix.setUsage(e.DynamicDrawUsage),{begin(){a.count=0,a.instanceMatrix.needsUpdate=!0},add(k,U,N,u,M=u,b=u,C=0,D=0,G=0){u<=1e-5||M<=1e-5||b<=1e-5||a.count>=n||(h.position.set(k,U,N),h.scale.set(u,M,b),h.rotation.set(C,D,G),h.updateMatrix(),a.setMatrixAt(a.count++,h.matrix))}}}let w=g(new e.PlaneGeometry,"shadow",18),y=g(new e.PlaneGeometry,"glow",24);function $(o,t){s.time.value=o,s.fade.value=i.loop?1:e.MathUtils.smoothstep(t,0,.064)*(1-e.MathUtils.smoothstep(t,.84,1)),w.begin(),y.begin()}return{mesh:z,batch:g,fine:r,start:$,shade:w,glow:y}}function _(p,i,x=.16){let v=new e.IcosahedronGeometry(1,p),l=v.attributes.position;for(let r=0;r<l.count;r++){let s=l.getX(r),c=l.getY(r),m=l.getZ(r),f=1+x*(Math.sin(s*5.2+i+m*2)*Math.cos(c*7.7-i)+.54*Math.cos(m*9+s*3+i)+.24*Math.sin(s*23+c*19));l.setXYZ(r,s*f,c*f,m*f)}return v.computeVertexNormals(),v}export{S as a,_ as b};
