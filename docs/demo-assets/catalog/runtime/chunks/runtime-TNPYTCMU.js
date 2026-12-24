/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as ja,b as Da}from"./chunk-YOK7VKKG.js";import{j as Za,m as Qa}from"./chunk-ZW4M2CDE.js";import"./chunk-DFQWGSHI.js";import{D as Ja,E as en,F as tn,G as on,I as an,T as ln,b as co,c as Ka,v as ea}from"./chunk-N4IJXPL3.js";import{c as nn}from"./chunk-H7IHQDH3.js";import{a as ta}from"./chunk-CPCUV22Z.js";import{a as Oa,b as Na,d as pn}from"./chunk-ILUR5UFZ.js";import{a as Qe,b as Jt,c as ae,d as qe,e as Ge,f as Xe,g as He,h as Ae,i as Qo,j as Ko,k as Jo,l as oe,m as Oe,n as je,o as _e,p as Vo,q as Ha}from"./chunk-SFWRKTQV.js";import{b as un,d as dn,f as fn,g as mn,i as vn,l as hn}from"./chunk-5OZZKQT5.js";import{a as rn,b as sn}from"./chunk-DDBXUDSI.js";import{b as Ht}from"./chunk-T364L23R.js";import"./chunk-TBNQO6U6.js";import{b as eo}from"./chunk-EL3PWCDF.js";import"./chunk-OTWDEXDG.js";import"./chunk-LBMHEBDW.js";import"./chunk-2ITEJF5K.js";import{e as $a,f as Xa,i as Ya}from"./chunk-DL5JRIW4.js";import"./chunk-SZKAYZ3D.js";import"./chunk-ZEGKRK7M.js";import"./chunk-VVG4VRWQ.js";import"./chunk-NLYQLGHP.js";import"./chunk-YVU2IX5J.js";import"./chunk-ZBQNLAUZ.js";import"./chunk-BEZRHZ2I.js";import"./chunk-F7GTHP3D.js";import"./chunk-2GDVODZW.js";import"./chunk-FYYWSUXQ.js";import"./chunk-FBKD4EDO.js";import"./chunk-2YMK3GJC.js";import"./chunk-CKBNM3XB.js";import{m as Ca}from"./chunk-DZSJHDOV.js";import"./chunk-FVI5VHSV.js";import"./chunk-T43EHL4N.js";import"./chunk-MX7VL4MH.js";import"./chunk-J43MLQ6V.js";import"./chunk-XWNEEBJH.js";import"./chunk-CFP5CYJC.js";import"./chunk-WH566JCZ.js";import"./chunk-ATRET4PC.js";import{A as Kt,D as So,E as La,F as se,G as R,H as so,I as Me,J as lo,K as Ft,L as Wa,M as Ba,N as ft,O as qa,P as zo,Q as Ga,R as vr,S as hr,a as $e,c as Fa,d as Aa,e as Mo,h as Ia,i as Ua,j as Ra,k as _a,p as bo,q as To,r as Vt,s as Qt,y as Ea}from"./chunk-GFIE3HWI.js";import"./chunk-UFSLZ3BX.js";import"./chunk-ND7VJBCE.js";import"./chunk-EBVVJZJG.js";import"./chunk-EXPUXHHD.js";import{d as Zo}from"./chunk-IYWVHLT3.js";import{n as we}from"./chunk-WCF6RCN4.js";import"./chunk-OY7DGLOJ.js";import"./chunk-ZRFPKG5E.js";import"./chunk-M4OYURMY.js";import"./chunk-5DBFDVHM.js";import{F as Yo}from"./chunk-K76UQU77.js";import"./chunk-4H67AHCI.js";import"./chunk-HWF657Y4.js";import"./chunk-NABZTEWM.js";import{e as cn}from"./chunk-AETYKGT4.js";import{e as uo}from"./chunk-VT6KQNEF.js";import"./chunk-Q5ZUWJQK.js";import"./chunk-RRLCB7T7.js";function gn(e,t,a){let{T:o}=e,i=t.trailSpan,n=Math.max(12,Math.ceil(i*36*e.lodFactor)),r=Math.max(10,Math.round(22*e.lodFactor)),c=Array.from({length:n+1},()=>new o.Vector3),s=new o.Vector3,l=new o.Vector3,d=new o.Vector3,u=new o.Vector3,m=new o.Quaternion,f=new o.Vector3,p=new o.BufferGeometry,v=[],g=(n+1)*(r+1),x=e.geo.dynamicAttribute(g,3),M=e.geo.dynamicAttribute(g,3),h=new o.BufferAttribute(new Float32Array(2*g),2);for(let A=0;A<=n;A++)for(let T=0;T<=r;T++){let P=A*(r+1)+T,U=P+r+1;h.setXY(P,A/n,T/r),A<n&&T<r&&v.push(P,U,P+1,U,U+1,P+1)}p.setAttribute("position",x).setAttribute("uv",h).setAttribute("radial",M).setIndex(v);let b=Ge(e);b.uIntensity.value=t.intensity;let w=oe(e,{uniforms:b,vertex:`
      attribute vec3 radial;
      varying vec2 coord;
      varying float facing;
      void main(){
        coord=uv;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        facing=abs(dot(normalize(normalMatrix*radial),normalize(-mv.xyz)));
        gl_Position=projectionMatrix*mv;
      }`,fragment:`
      uniform vec3 uShadow,uMid,uHigh;
      uniform float uEnv,uIntensity,uSeed,uTime;
      varying vec2 coord;
      varying float facing;
      void main(){
        float age=coord.x;
        float a=coord.y*6.2831853+age*2.7+.23*sin(age*7.-uTime*4.);
        vec2 ring=vec2(cos(a),sin(a));
        float n=fbm(3.2*ring+vec2(age*2.-uTime*1.6,uSeed+age*1.7));
        float stream=.5+.5*cos(a*8.+5.*n+age*3.);
        float line=pow(stream,14.);
        float rim=pow(1.-sat(facing),2.2);
        float tendril=smoothstep(.15,.55,n+.18*line-.57*age);
        float life=(1.-smoothstep(.58,1.,age))*(.64+.36*smoothstep(.0,.063,age));
        vec3 col=mix(uShadow,uMid,.56+.42*n);
        col=mix(col,uHigh,.42*line+.33*rim);
        float density=(.11+.95*rim+.58*line+.18*stream)*(.25+.75*tendril);
        gl_FragColor=vec4(col*uIntensity,density*life*uEnv*(1.-age*.64));
      }`}),C=a.mesh("flight-aura",p,w,4);return{update(A,T={}){let P=T.tScene??A;e.group.updateWorldMatrix(!0,!1);let U=0;for(let z=0;z<=n;z++){let F=P-i*z/n,k=Ae(e,t.from,Math.max(0,F));k?e.group.worldToLocal(c[z].fromArray(k)):c[z].set(2.4*Math.sin(F*2.6),1.6+.7*Math.sin(F*5.2),1.3*Math.cos(F*2.6)),z&&(U+=c[z].distanceTo(c[z-1]))}let I=U/i,y=A/e.duration,S=T.actor?ae(0,.045,y)*(1-ae(.89,1,y)):1;if(b.uTime.value=P,b.uEnv.value=ae(.09,1.8,I)*S,C.visible=b.uEnv.value>1e-4,!!C.visible){l.set(0,0,1),d.set(0,1,0);for(let z=0;z<=n;z++){s.subVectors(c[Math.min(n,z+1)],c[Math.max(0,z-1)]),s.lengthSq()<1e-8?s.copy(l):s.normalize(),m.setFromUnitVectors(l,s),d.applyQuaternion(m).normalize(),u.crossVectors(d,s).normalize(),l.copy(s);let F=z/n,k=t.width*(.7+.3*ae(.5,8,I))*(.67+.39*ae(0,.15,F))*(1-.83*F);for(let _=0;_<=r;_++){let W=z*(r+1)+_,V=2*Math.PI*_/r,L=Math.sin(V*3+P*5-F*8)+.54*Math.sin(V*7-P*7+F*13);f.copy(d).multiplyScalar(Math.cos(V)).addScaledVector(u,Math.sin(V)),M.setXYZ(W,f.x,f.y,f.z),f.multiplyScalar(k*(1+t.spread*(.15+.52*F)*L)).add(c[z]),x.setXYZ(W,f.x,f.y,f.z)}}x.needsUpdate=M.needsUpdate=!0}},dispose:()=>a.dispose()}}function gr(e,t,a,o,i,n){let r=(e-.5)*Math.PI*1.35,c=Math.cos(o),s=Math.sin(o),l=Math.max(.2,t-a*1.35),d=t,u=Math.sin(r),m=Math.cos(r)-.25,f=Math.sin(r*.85)*s*.95,p=m*s*.48;i[0]=u*l,i[1]=1.25+f-p*.35,i[2]=m*l*c,n[0]=u*d,n[1]=1.25+f+p*.35,n[2]=m*d*c}$e({...Oe("blk-ribbon-slash"),build(e,t){let a=He(e),o=Math.max(10,Math.round(48*e.lodFactor)),i=Ko(e,o),n=Qo(e),r={...Ge(e),uWidth:{value:t.width},uArc:{value:t.arcAngle*qe}};r.uIntensity.value=t.intensity;let c=oe(e,{uniforms:r,vertex:`
        attribute float aEdge;
        varying vec2 vUv;
        varying float vEdge;
        void main(){
          vUv = uv;
          vEdge = aEdge;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook, uSeed;
        varying vec2 vUv;
        varying float vEdge;
        ${_e}
        void main(){
          float u = vUv.x;
          float v = vEdge;
          float headFade = smoothstep(0.0, 0.72, u);
          float tipFade = 1.0 - smoothstep(0.92, 1.0, u);
          float n = fbm(vec2(u * 6.0 - uTime * 3.2, v * 4.5 + uSeed));
          float bladeCore = smoothstep(0.28, 0.96, v);
          float razor = pow(sat(v), 5.0) * smoothstep(0.35, 0.98, u);
          float wisp = smoothstep(0.18, 0.85, n + v * 0.55 - (1.0 - u) * 0.45);
          float alpha = sat((bladeCore * 0.75 + wisp * 0.65) * headFade * tipFade) * uEnv;
          vec3 col = rampPalette(u * 0.45 + v * 0.55 + n * 0.15, uShadow, uMid, uHigh);
          col = mix(col, uHigh * 1.45 + vec3(0.25), razor * 0.85);
          gl_FragColor = vec4(col * uIntensity, sat(alpha));
        }
      `});a.mesh("ribbon-slash",i.geometry,c,4);let s=Math.max(0,Math.round(t.sparkCount*e.lodFactor)),l=null;if(s>0){let v=e.jumpRng(11),g=e.geo.seededArray(s,4,v);l=e.geo.dynamicAttribute(s,4);let x=e.geo.instancedPlane({count:s,attributes:{aSeed:[g,4],aPos:l}}),M=oe(e,{uniforms:r,vertex:`
          uniform float uTime, uPhase;
          attribute vec4 aSeed, aPos;
          varying vec2 vUv;
          varying float vHeat;
          ${je}
          void main(){
            vUv = uv;
            vHeat = aPos.w;
            float sz = (0.04 + 0.08 * aSeed.z) * vHeat;
            vec3 vel = vec3(aSeed.x - 0.5, 0.4 + aSeed.y * 0.6, aSeed.w - 0.5);
            gl_Position = projectionMatrix * streakMV(aPos.xyz, vel, position.xy, sz * 0.6, sz * 3.2);
          }
        `,fragment:`
          uniform vec3 uShadow, uMid, uHigh;
          uniform float uEnv, uIntensity, uLook;
          varying vec2 vUv;
          varying float vHeat;
          ${_e}
          void main(){
            vec2 d = (vUv - 0.5) * 2.0;
            float m = exp(-dot(d, d) * 3.8);
            vec3 col = rampPalette(vHeat, uShadow, uMid, uHigh);
            gl_FragColor = vec4(col * uIntensity * 1.4, sat(m * vHeat * uEnv));
          }
        `});a.mesh("ribbon-sparks",x,M,5)}let d=Array.from({length:o+1},()=>[0,0,0]),u=Array.from({length:o+1},()=>[0,0,0]),m=t.tilt*qe,f=e.jumpRng(23),p=Array.from({length:s},()=>[f(),f(),f()]);return{update(v,g={}){let x=Xe(v,e,t,"once");r.uTime.value=x.t,r.uPhase.value=x.p,r.uEnv.value=x.env;let M=g.tScene??x.t,h=Math.max(.02,t.trailSpan),b=x.dur,w=t.arcAngle/180;t.from&&t.to&&n.refresh();for(let C=0;C<=o;C++){let A=C/o,T=Math.max(0,M-(1-A)*h),P=Ae(e,t.from,T,null),U=Ae(e,t.to,T,null);if(P&&U)n.write(d[C],P),n.write(u[C],U);else{let I=Qe(x.p-(1-A)*h/b,0,1),y=ae(.08,.88,I)*w+(.5-w*.5);gr(y,t.radius,t.width,m,d[C],u[C])}}if(Jo(i,d,u),l){let C=l.array;for(let A=0;A<s;A++){let T=p[A],P=Math.min(o,Math.floor(T[0]*o)),U=u[P],I=d[P],y=.55+.45*T[1],S=(1-P/o)*.45;C[A*4]=I[0]+(U[0]-I[0])*y+(T[2]-.5)*S,C[A*4+1]=I[1]+(U[1]-I[1])*y+S*(.2+T[1]*.5),C[A*4+2]=I[2]+(U[2]-I[2])*y+(T[0]-.5)*S,C[A*4+3]=ae(.04,.3,P/o)*ae(.05,.25,x.p)*(1-ae(.85,1,x.p))}l.needsUpdate=!0}},dispose:()=>a.dispose()}}});$e({...Oe("blk-crescent-wave"),build(e,t){let a=He(e),o=Math.max(12,Math.round(36*e.lodFactor)),i=[],n=[],r=[];for(let h=0;h<=o;h++){let b=h/o,w=(b-.5)*Math.PI*.95,C=Math.sin(b*Math.PI),A=t.radius,T=Math.max(.05,t.radius-t.thickness*1.45*Math.pow(C,.6)),P=Math.sin(w)*A,U=Math.cos(w)*A*.65,I=Math.cos(w)*A*.45,y=Math.sin(w)*T,S=Math.cos(w)*T*.65,z=Math.cos(w)*T*.45-t.thickness*.65*C;i.push(y,S,z,P,U,I),n.push(b,0,b,1),r.push(0,1)}let c=e.geo.buildGeometry({position:[i,3],uv:[n,2],aEdge:[r,1]},e.geo.stripIndices(o)),s={...Ge(e)};s.uIntensity.value=t.intensity;let l=oe(e,{uniforms:s,vertex:`
        uniform float uPhase;
        attribute float aEdge;
        varying vec2 vUv;
        varying float vEdge;
        void main(){
          vUv = uv;
          vEdge = aEdge;
          vec3 p = position;
          p *= 0.85 + 0.35 * smoothstep(0.0, 0.35, uPhase);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook, uSeed;
        varying vec2 vUv;
        varying float vEdge;
        ${_e}
        void main(){
          float horn = sin(vUv.x * 3.14159265);
          float n = fbm(vec2(vUv.x * 7.0, vEdge * 4.0 - uTime * 4.5 + uSeed));
          float front = pow(sat(vEdge), 3.6) * horn;
          float wake = smoothstep(0.1, 0.85, n * 0.55 + vEdge * 0.65) * horn;
          vec3 col = rampPalette(vEdge * 0.75 + n * 0.2, uShadow, uMid, uHigh);
          col = mix(col, uHigh * 1.6, front * 0.75);
          float alpha = sat((wake * 0.85 + front) * uEnv);
          gl_FragColor = vec4(col * uIntensity, alpha);
        }
      `}),d=new e.T.Group;a.add(d),a.mesh("crescent-blade",c,l,4,d);let u=Math.max(6,Math.round(28*e.lodFactor)),m=e.geo.seededArray(u,4,e.jumpRng(41)),f=e.geo.instancedPlane({count:u,attributes:{aSeed:[m,4]}}),p=oe(e,{uniforms:s,vertex:`
        uniform float uTime, uPhase;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vFade;
        ${je}
        void main(){
          vUv = uv;
          float ang = (aSeed.x - 0.5) * 2.6;
          float r = ${t.radius.toFixed(2)} * (0.7 + 0.3 * aSeed.y);
          float lag = fract(aSeed.z + uPhase * 2.2);
          vec3 p = vec3(sin(ang) * r, cos(ang) * r * 0.36, cos(ang) * r * 0.7 - lag * 1.35);
          vFade = (1.0 - lag) * sin(aSeed.x * 3.14159);
          float sz = 0.05 + 0.07 * aSeed.w;
          gl_Position = projectionMatrix * streakMV(p, vec3(0.0, 0.0, 1.0), position.xy, sz * 0.7, sz * 2.6);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying float vFade;
        ${_e}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.5);
          vec3 col = rampPalette(vFade, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
        }
      `});a.mesh("crescent-wake",f,p,5,d);let v=new e.T.Vector3,g=new e.T.Vector3,x=new e.T.Vector3(0,0,1),M=Oe("blk-crescent-wave").events.find(h=>h.type==="impact").at;return{update(h,b={}){let w=Xe(h,e,t,"once");if(s.uTime.value=w.t,s.uPhase.value=w.p,s.uEnv.value=w.env,t.from&&t.to){let{actor:T,schedule:P}=b,U=S=>T&&P?P.displayToSim((T.at[0]+S*(T.at[1]-T.at[0]))*P.duration):S*w.dur,I=Ae(e,t.from,U(0)),y=Ae(e,t.to,U(Math.max(M,w.p)));if(I&&y){e.group.worldToLocal(v.fromArray(I)),e.group.worldToLocal(g.fromArray(y)),d.position.lerpVectors(v,g,Math.min(1,w.p/M)),d.quaternion.setFromUnitVectors(x,g.sub(v).normalize()),d.rotateZ(t.tilt*qe),s.uEnv.value*=1-ae(M,1,w.p);return}}let C=Qe(w.p*t.speed,0,1.2),A=-t.travel*.4+t.travel*C;d.position.set(A*.75,1.25,A*.45),d.rotation.set(0,Math.PI*.32,t.tilt*qe)},dispose:()=>a.dispose()}}});$e({...Oe("blk-motion-trail"),build(e,t){let a=He(e);if(t.aura)return gn(e,t,a);let o=Math.max(12,Math.round(Math.min(44,Math.ceil(t.trailSpan*60))*e.lodFactor)),i=Math.max(1,Math.min(5,Math.round(t.ribbonCount*(e.lod>=3?.5:1)))),n={...Ge(e)};n.uIntensity.value=t.intensity;let r=oe(e,{uniforms:n,vertex:`
        attribute float aEdge;
        varying vec2 vUv;
        varying float vEdge;
        void main(){
          vUv = uv;
          vEdge = aEdge;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uEnv, uIntensity, uLook, uSeed;
        varying vec2 vUv;
        varying float vEdge;
        ${_e}
        void main(){
          float u = vUv.x;
          float center = 1.0 - abs(vEdge * 2.0 - 1.0);
          float streak = fbm(vec2(u * 5.0 - uTime * 3.8, vEdge * 2.5 + uSeed));
          float alpha = sat(pow(u, 1.35) * (1.0 - smoothstep(0.92, 1.0, u)) * pow(center, 0.7) * (0.55 + 0.65 * streak)) * uEnv;
          vec3 col = rampPalette(u * 0.65 + center * 0.35, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, alpha);
        }
      `}),c=Qo(e),s=[];for(let l=0;l<i;l++){let d=Ko(e,o);a.mesh("motion-ribbon-"+l,d.geometry,r,3+l);let u=Array.from({length:o+1},()=>[0,0,0]),m=Array.from({length:o+1},()=>[0,0,0]);s.push({rib:d,fromPts:u,toPts:m,phase:l*2.094,sign:l%2===0?1:-1})}return{update(l,d={}){let u=Xe(l,e,t,"loop");n.uTime.value=u.t,n.uPhase.value=u.p,n.uEnv.value=u.env;let m=d.tScene??u.t,f=Math.max(.04,t.trailSpan);t.from&&c.refresh();for(let p=0;p<=o;p++){let v=p/o,g=Math.max(0,m-(1-v)*f),x=Ae(e,t.from,g,null),M=Ae(e,t.to,g,null);for(let h=0;h<s.length;h++){let{fromPts:b,toPts:w,phase:C,sign:A}=s[h],T=h===0?0:t.spread*(.5+.4*(h/i));if(x&&M){let P=Math.cos(g*5+C)*T,U=Math.sin(g*4+C)*T*.6;c.write(b[p],x,P,U),c.write(w[p],M,P,U)}else if(x){let P=t.width*(.5+.5*v),U=Math.sin(g*4.2+C)*T;c.write(b[p],x,-P*.5,U),c.write(w[p],x,P*.5,U)}else{let P=g*3.6+C*.25,U=Math.sin(P)*1.7,I=1.25+Math.sin(P*2)*.42+A*T*.5,y=Math.cos(P)*1.25,S=t.width*(.35+.65*v);b[p][0]=U,b[p][1]=I-S*.5,b[p][2]=y,w[p][0]=U,w[p][1]=I+S*.5,w[p][2]=y}}}for(let{rib:p,fromPts:v,toPts:g}of s)Jo(p,v,g)},dispose:()=>a.dispose()}}});$e({...Oe("blk-impact-flash"),build(e,t){let a=He(e),o={...Ge(e),uRays:{value:t.rays},uFlash:{value:t.flashPower},uSize:{value:t.size}};o.uIntensity.value=t.flashPower;let i=new e.T.PlaneGeometry(2,2),n=oe(e,{uniforms:o,vertex:`
        uniform float uPhase, uSize;
        varying vec2 vUv;
        ${je}
        void main(){
          vUv = uv;
          float pop = smoothstep(0.0, 0.08, uPhase) * (1.0 - smoothstep(0.18, 0.85, uPhase));
          float s = uSize * (0.65 + 1.45 * pop);
          gl_Position = projectionMatrix * billboardMV(vec3(0.0, 1.2, 0.0), position.xy * s);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uPhase, uRays, uFlash, uLook;
        varying vec2 vUv;
        ${_e}
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float a = atan(p.y, p.x);
          float cross = exp(-abs(p.x) * 18.0) * exp(-abs(p.y) * 2.6) + exp(-abs(p.y) * 18.0) * exp(-abs(p.x) * 2.6);
          float star = pow(abs(cos(a * uRays * 0.5)), 12.0) * exp(-r * 3.8);
          float core = exp(-r * r * 14.0);
          float ring = exp(-pow((r - (0.25 + 0.55 * uPhase)) * 10.0, 2.0)) * 0.7;
          float fade = smoothstep(0.0, 0.06, uPhase) * (1.0 - smoothstep(0.22, 0.92, uPhase));
          float val = (core * 1.3 + cross * 0.95 + star * 0.9 + ring) * fade;
          vec3 col = rampPalette(sat(core + star * 0.5), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uFlash, sat(val));
        }
      `});a.mesh("impact-flare",i,n,6);let r=Math.max(10,Math.round(24*e.lodFactor)),c=new e.T.SphereGeometry(1,r,Math.max(8,Math.round(r*.7))),s=oe(e,{uniforms:o,vertex:`
        uniform float uPhase, uSize;
        varying vec3 vNorm, vView;
        void main(){
          vNorm = normalize(normalMatrix * normal);
          float rad = uSize * (0.25 + 1.45 * (1.0 - pow(1.0 - sat(uPhase), 3.0)));
          vec3 wp = position * rad + vec3(0.0, 1.2, 0.0);
          vec4 mv = modelViewMatrix * vec4(wp, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uPhase, uFlash, uLook;
        varying vec3 vNorm, vView;
        ${_e}
        void main(){
          float fres = pow(1.0 - abs(dot(normalize(vNorm), normalize(vView))), 2.6);
          float fade = (1.0 - smoothstep(0.08, 0.7, uPhase)) * smoothstep(0.0, 0.04, uPhase);
          vec3 col = rampPalette(fres, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uFlash, sat(fres * fade * 0.85));
        }
      `});a.mesh("impact-shell",c,s,5);let l=Math.max(4,Math.round(t.sparkCount*e.lodFactor)),d=e.geo.seededArray(l,4,e.jumpRng(55)),u=e.geo.instancedPlane({count:l,attributes:{aSeed:[d,4]}}),m=oe(e,{uniforms:o,vertex:`
        uniform float uPhase, uSize;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vHeat;
        ${je}
        void main(){
          vUv = uv;
          float theta = aSeed.x * 6.2831853;
          float phi = acos(2.0 * aSeed.y - 1.0);
          vec3 dir = vec3(sin(phi) * cos(theta), cos(phi), sin(phi) * sin(theta));
          float speed = (1.6 + 2.6 * aSeed.z) * uSize;
          float t = sat(uPhase);
          vec3 p = vec3(0.0, 1.2, 0.0) + dir * speed * (1.0 - pow(1.0 - t, 2.2));
          vHeat = (1.0 - smoothstep(0.25, 0.95, t)) * smoothstep(0.0, 0.05, t);
          float sz = (0.04 + 0.05 * aSeed.w) * uSize;
          gl_Position = projectionMatrix * streakMV(p, dir, position.xy, sz * 0.6, sz * 4.5);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uFlash, uLook;
        varying vec2 vUv;
        varying float vHeat;
        ${_e}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.8);
          vec3 col = rampPalette(vHeat, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uFlash, sat(m * vHeat));
        }
      `});a.mesh("impact-sparks",u,m,7);let f="#"+new e.T.Color(e.palette[2]).getHexString();return{update(p){let v=Xe(p,e,t,"once");o.uTime.value=v.t,o.uPhase.value=v.p,o.uEnv.value=v.env;let g=ae(0,.06,v.p)*(1-ae(.12,.75,v.p));t.lightIntensity>0&&g>.005&&e.emitLight({color:f,position:[0,1.2,0],intensity:t.lightIntensity*g,distance:8*t.size})},dispose:()=>a.dispose()}}});function yr(e,t,a,o){let i=e.geo.instancedPlane({count:o,attributes:{aTail:[new Float32Array(o*3),3,!0],aHead:[new Float32Array(o*4),4,!0]}}),n=oe(e,{uniforms:a,vertex:`
      uniform float uRadius;
      attribute vec3 aTail;
      attribute vec4 aHead;
      varying vec2 vUv;
      varying float vVisible;
      void main(){
        vUv = uv;
        vVisible = aHead.w;
        vec4 a = modelViewMatrix * vec4(aTail, 1.0);
        vec4 b = modelViewMatrix * vec4(aHead.xyz, 1.0);
        vec2 axis = b.xy - a.xy;
        vec2 lateral = length(axis) < 0.0001 ? vec2(0.,1.) : normalize(vec2(-axis.y,axis.x));
        vec4 pos = mix(a,b,uv.x);
        pos.xy += lateral * (position.y * 3.2 * uRadius);
        gl_Position = projectionMatrix * pos;
      }
    `,fragment:`
      uniform vec3 uMid,uHigh;
      uniform float uIntensity;
      varying vec2 vUv;
      varying float vVisible;
      void main(){
        float x = vUv.x;
        float w = (0.10 + 0.90 * x) * sqrt(max(0.001,1.0-smoothstep(0.944,1.0,x)));
        float r = abs(2.0*vUv.y-1.0)/w;
        float core = 1.0-smoothstep(0.14,0.31,r);
        float halo = exp(-r*r*5.0);
        float wake = smoothstep(0.0,0.76,x);
        float nose = smoothstep(0.78,0.97,x);
        vec3 col = mix(uMid,uHigh,core*x) + nose*halo*vec3(0.46);
        gl_FragColor = vec4(col * uIntensity, sat(core+0.38*halo+nose*halo) * wake * vVisible);
      }
    `});return t.mesh("barrage-bolts",i,n,5),i.attributes}function xr(e,t,a,o){let i=Math.max(9,Math.round(32*e.lodFactor)),n=o*i,r=new e.T.InstancedBufferAttribute(new Float32Array(o*4),4,!1,i);r.setUsage(e.T.DynamicDrawUsage);let c=e.geo.instancedPlane({count:n,attributes:{aHit:r,aSeed:[e.geo.seededArray(n,4,e.jumpRng(418)),4]}}),s=oe(e,{uniforms:a,vertex:`
      uniform vec3 uRight,uUp,uNormal;
      uniform float uRadius;
      attribute vec4 aHit,aSeed;
      varying vec2 vUv;
      varying float vFlash,vAlpha;
      void main(){
        vUv = uv;
        float age = max(0.,aHit.w);
        float life = age / (0.18+0.28*aSeed.z);
        vAlpha = step(0.,aHit.w) * (1.-smoothstep(0.10,1.,life));
        vFlash = step(aSeed.w,0.09);
        float angle = aSeed.x * 6.2831853;
        vec3 lateral = uRight*cos(angle)+uUp*sin(angle);
        vec3 velocity = (lateral*(0.6+0.4*aSeed.w)+uNormal*(0.08+1.15*aSeed.y))*(2.5+4.1*aSeed.z);
        vec4 mv = modelViewMatrix*vec4(aHit.xyz+velocity*age*(1.-vFlash),1.);
        vec2 arrow = (modelViewMatrix * vec4(velocity,0.)).xy;
        vec2 dir = length(arrow)>0.0001 ? normalize(arrow) : vec2(0.,1.);
        float sz = max(0.025,uRadius);
        vec2 extent = mix(vec2(0.16+0.24*aSeed.w,1.3+1.85*aSeed.z),vec2(4.5),vFlash);
        mv.xy += (dir*position.y*extent.y+vec2(dir.y,-dir.x)*position.x*extent.x)*sz*(1.-sat(life));
        gl_Position = projectionMatrix * mv;
      }
    `,fragment:`
      uniform vec3 uMid,uHigh;
      uniform float uIntensity;
      varying vec2 vUv;
      varying float vAlpha,vFlash;
      void main(){
        vec2 q = 2.*vUv-1.;
        float m = mix(1.-smoothstep(0.24,1.,abs(q.x)+abs(q.y)),exp(-dot(q,q)*4.),vFlash);
        gl_FragColor = vec4(mix(uHigh,uMid,0.58*vFlash)*uIntensity,vAlpha*m);
      }
    `});return t.mesh("barrage-impact",c,s,6),r}function wr(e,t,a){let o={value:new e.T.Vector3},i={value:new e.T.Vector3},n={...a,uA:o,uB:i,uLead:{value:0}},r=`
    uniform vec3 uA,uB;
    uniform float uLead;
    vec3 sideAxis(){
      vec2 d = uB.xz - uA.xz;
      return length(d)>0.001 ? normalize(vec3(-d.y,0.,d.x)) : vec3(1.,0.,0.);
    }
  `,c=oe(e,{uniforms:n,blending:e.T.NormalBlending,vertex:`
      ${r}
      varying vec2 vUv;
      void main(){
        vUv = uv;
        vec3 p = mix(uA,uB,uv.x) + sideAxis()*position.y*0.68;
        gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,fragment:`
      uniform float uLead,uPhase,uSeed;
      varying vec2 vUv;
      void main(){
        float grit = fbm(vUv*vec2(180.,7.)+uSeed);
        float edge = abs(vUv.y*2.-1.)+grit*0.46;
        float fade = smoothstep(0.,0.04,uLead-vUv.x)*(1.-smoothstep(0.82,1.,uPhase));
        vec3 soil = mix(vec3(0.018,0.011,0.008),vec3(0.125,0.085,0.04),grit);
        gl_FragColor = vec4(soil,(1.-smoothstep(0.66,0.96,edge))*fade);
      }
    `});t.mesh("barrage-furrow",new e.T.PlaneGeometry(2,2),c,2);let s=Math.max(16,Math.round(148*e.lodFactor)),l=e.geo.instancedPlane({count:s,attributes:{aSeed:[e.geo.seededArray(s,4,e.jumpRng(493)),4]}}),d=oe(e,{uniforms:n,blending:e.T.NormalBlending,vertex:`
      ${r}
      attribute vec4 aSeed;
      varying vec2 vUv;
      varying float vLife,vDust;
      void main(){
        vUv = uv;
        vDust = step(0.64,aSeed.w);
        float age = (uLead-aSeed.x)*(2.0+1.6*aSeed.y);
        float t = sat(age);
        vLife = step(0.,age)*(1.-smoothstep(0.38,1.,t));
        vec3 p = mix(uA,uB,aSeed.x) + sideAxis()*(aSeed.z-0.5)*(0.66+t*2.35);
        p.y += t*(1.9+aSeed.y*1.6)*(1.-t)+0.05;
        vec4 mv = viewMatrix*vec4(p,1.);
        float a = t*6.28+aSeed.z*9.;
        vec2 s = mix(vec2(0.016,0.064),vec2(0.3+t*0.38),vDust);
        mv.xy += mat2(cos(a),sin(a),-sin(a),cos(a))*(s*position.xy);
        gl_Position = projectionMatrix*mv;
      }
    `,fragment:`
      varying vec2 vUv;
      varying float vLife,vDust;
      void main(){
        float r = length(vUv*2.-1.);
        float opacity = mix(1.-smoothstep(0.65,0.95,r),0.32*exp(-r*r*4.),vDust);
        gl_FragColor=vec4(mix(vec3(0.13,0.21,0.028),vec3(0.28,0.22,0.16),vDust),opacity*vLife);
      }
    `});return t.mesh("barrage-sod",l,d,3),(u,m,f)=>{o.value.set(u.x,.018,u.z),i.value.set(m.x,.018,m.z),n.uLead.value=f}}function Mr(e,t){let a=e.schedule,o=e.actor;if(a&&o){let[i,n]=o.at;return r=>a.displayToSim((i+(n-i)*r/Math.max(1e-5,o.speed??1))*a.duration)}return i=>(e.tScene??t.t)+(i-t.p)*t.dur}$e({...Oe("blk-zoltraak-barrage"),build(e,t){let a=e.T,o=He(e),i=Vo(a,t.yaw,t.pitch),n=new a.Vector3(1,0,0).applyQuaternion(i),r=new a.Vector3(0,1,0).applyQuaternion(i),c=new a.Vector3(0,0,1).applyQuaternion(i),s={...Ge(e),uRadius:{value:t.radius},uRight:{value:new a.Vector3},uUp:{value:new a.Vector3},uNormal:{value:new a.Vector3}};s.uIntensity.value=t.intensity;let l=Ha(t),{aTail:d,aHead:u}=yr(e,o,s,l.length),m=t.shieldSplash?xr(e,o,s,l.length):null,f=t.groundFurrow?wr(e,o,s):null,p=new a.Matrix4,v=new a.Vector3,g=new a.Vector3,x=new a.Vector3,M=c.clone().multiplyScalar(4).add(new a.Vector3(0,1.2,0)).toArray(),h=c.clone().multiplyScalar(-4).add(new a.Vector3(0,1.2,0)).toArray();return{update(b,w={}){let C=Xe(b,e,t),A=Mr(w,C);e.group.updateWorldMatrix(!0,!1),p.copy(e.group.matrixWorld).invert(),s.uRight.value.copy(n).transformDirection(p),s.uUp.value.copy(r).transformDirection(p),s.uNormal.value.copy(c).transformDirection(p),s.uTime.value=b,s.uPhase.value=C.p;for(let T=0;T<l.length;T++){let P=l[T],U=P.at-t.impactAt,I=(C.p-U)/t.impactAt,y=(C.p-P.at)*C.dur,S=Ae(e,t.from,A(U)),z=t.shieldSplash?Math.max(P.at,C.p):P.at,F=Ae(e,t.to,A(z));v.fromArray(S??M),g.fromArray(F??h),S||v.applyMatrix4(e.group.matrixWorld),F||g.applyMatrix4(e.group.matrixWorld),g.addScaledVector(n,P.x).addScaledVector(r,P.y),T===0&&f&&f(v,g,I);let k=t.trailLength/Math.max(.001,v.distanceTo(g)),_=ae(0,.03,I)*(1-ae(0,.09,y));if(w.mist&&I>0){if(y<0)w.mist.trail(v,g,.38+t.radius*2,.88*_,Qe(I-k,0,1),I);else if(y<.42){let W=ae(0,.42,y),V=k*(1-ae(0,.1,y))+.085*W;w.mist.trail(g,v,.38+t.radius*2+W,.88*(1-W),0,Math.min(1,V))}}v.applyMatrix4(p),g.applyMatrix4(p),m?.setXYZW(T,g.x,g.y,g.z,y),x.lerpVectors(v,g,Qe(I-k,0,1)),d.setXYZ(T,x.x,x.y,x.z),x.lerpVectors(v,g,Qe(I,0,1)),u.setXYZW(T,x.x,x.y,x.z,_)}d.needsUpdate=u.needsUpdate=!0,m&&(m.needsUpdate=!0)},dispose:()=>o.dispose()}}});function ko(e,t,a,{left:o,right:i,steam:n=!1}){let r=e.T,c={uLeft:o,uRight:i,uProgress:{value:0},uClock:{value:0},uOpacity:{value:0},uSteam:{value:Number(n)}},s=oe(e,{uniforms:c,side:r.FrontSide,blending:r.NormalBlending,vertex:`
      varying vec3 vEntry,vEye;
      void main(){
        vEntry=position;
        vEye=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragment:`
      varying vec3 vEntry,vEye;
      uniform mat4 modelViewMatrix,projectionMatrix;
      uniform vec3 uLeft,uRight;
      uniform float uClock,uProgress,uOpacity,uSteam;
      float unite(float a,float b,float k){
        float h=clamp(.5+.5*(b-a)/k,0.,1.);
        return mix(b,a,h)-k*h*(1.-h);
      }
      float field(vec3 p){
        float phase=uProgress;
        float lock=smoothstep(.04,.44,phase);
        float vent=smoothstep(.54,.97,phase);
        float ripple=dot(sin(5.3*p.yzx+uClock*vec3(3.,-4.,2.)),cos(4.4*p+uClock*2.7));
        vec3 q=p;
        q.x+=ripple*(.035+.035*lock);
        float shift=1.02-.84*lock;
        vec3 d=vec3(shift,.11*sin(uClock*6.),0.);
        float r=.29+.35*smoothstep(.0,.32,phase)-vent*.41;
        vec3 k=vec3(.76+.87*lock,1.,1.);
        float lobes=unite(length(k*(q+d))-r,length(k*(q-d))-r,.39);
        float roll=length(q.yz);
        float radius=.17+lock*(.57+.065*ripple)+.52*vent;
        float rim=length(vec2(q.x*1.35,roll-radius))-(.12+.11*lock-.16*vent);
        float sheet=length(q*vec3(2.4,1.,1.))-(.13+.69*lock-.9*vent);
        float skin=unite(unite(lobes*.66,sheet*.42,.16),rim*.73,.13);
        return skin+.026*ripple+.016*sin(19.*roll-uClock*10.)+.045*vent;
      }
      void main(){
        vec3 ray=normalize(vEntry-vEye);
        vec3 p=vEntry;
        float mist=0.,d=1.;
        for(int i=0;i<${e.lodFactor<.7?19:32};i++){
          d=field(p);
          mist+=max(.0,.13-d)*.27;
          if(d<.009)break;
          p+=ray*d*.88;
          if(any(greaterThan(abs(p),vec3(1.82))))break;
        }
        if(d>.018)discard;
        vec2 e=vec2(.014,-.014);
        vec3 n=normalize(e.xyy*field(p+e.xyy)+e.yyx*field(p+e.yyx)+e.yxy*field(p+e.yxy)+e.xxx*field(p+e.xxx));
        float fres=pow(1.-abs(dot(ray,n)),2.);
        float turb=fbm(vec2(p.y+p.z*.47,p.x-p.z*.44)*6.+vec2(-1.9,1.3)*uClock);
        float seam=p.x+.32*(turb-.5)+.055*sin(18.*p.y+uClock*8.);
        float heat=exp(-abs(seam)*14.);
        float smoke=uSteam*smoothstep(.38,.93,uProgress)*(.55+.43*turb);
        vec3 hue=mix(uLeft,uRight,smoothstep(-.2,.2,seam));
        vec3 plasma=hue*(.48+turb*1.12+fres*1.65)+vec3(1.,.88,.75)*heat*(.62+mist);
        vec3 steamColor=mix(vec3(.18,.29,.37),vec3(.97,.98,1.),sat(fres+turb*.7));
        vec3 col=mix(plasma,steamColor,smoke);
        vec4 clip=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_FragDepth=.5+.5*clip.z/clip.w;
        gl_FragColor=vec4(col,uOpacity*sat(.79+.16*turb+.15*fres-.32*smoke));
      }
    `}),l=t.mesh("contact-smooth-union",new r.BoxGeometry(3.6,3.6,3.6),s,15,a);return n&&(l.rotation.y=-Math.PI*.5),(d,u,m,f)=>(l.visible=u>0&&u<1&&f>0&&m>.001,l.visible&&(c.uProgress.value=u,c.uClock.value=d,c.uOpacity.value=f*ae(0,.1,u)*(1-ae(.82,1,u)),l.scale.setScalar(m)),l)}function jt(e,t,a){return a.copy(t),e&&e.worldToLocal(a),a}var yn=`
  uniform float uLength, uDashed, uSoot;
  float dashMask(float t, float z){
    float p = fract(z * uLength * 1.65 - t * 9.0);
    return mix(1.0, smoothstep(0.,0.035,p)*(1.-smoothstep(0.69,0.75,p)), uDashed);
  }
`;function br(e,t,a,o,i){let n=Math.max(42,Math.round(320*e.lodFactor)),r=e.geo.instancedPlane({count:n,attributes:{aSeed:[e.geo.seededArray(n,4,e.jumpRng(583)),4]}}),c=oe(e,{uniforms:o,blending:e.T.NormalBlending,vertex:`
      uniform float uTime,uPhase,uRadius,uLength;
      attribute vec4 aSeed;
      varying vec2 vUv;
      varying vec4 vSeed;
      ${je}
      void main(){
        vUv = uv;
        vSeed = aSeed;
        float angle = aSeed.x * 6.2831853 + uTime * 2.5;
        float offset = fract(aSeed.y + uTime * 1.2);
        float z = uLength * smoothstep(0.08,0.24,uPhase) * offset;
        float ring = uRadius * (0.6 + aSeed.w);
        vec3 p = vec3(vec2(cos(angle),sin(angle))*ring,z);
        vec2 size = vec2(0.4+0.65*aSeed.z,0.18+0.25*aSeed.w) * uRadius;
        gl_Position = projectionMatrix * streakMV(p,vec3(0.,0.,1.),position.xy,size.y,size.x);
      }
    `,fragment:`
      uniform float uEnv,uSoot,uPhase;
      uniform vec3 uShadow;
      varying vec2 vUv;
      varying vec4 vSeed;
      void main(){
        vec2 p = vUv*2.-1.;
        float noise = fbm(p*3.+vSeed.xy*9.);
        float ash = 1.-smoothstep(0.2,0.94,length(p)+noise*0.36);
        vec3 col = mix(vec3(0.005,0.,0.),uShadow,noise);
        gl_FragColor = vec4(col,ash*uSoot*uEnv*smoothstep(0.08,0.2,uPhase));
      }
    `});t.mesh("beam-cinders",r,c,3,a);let s=e.geo.instancedFrom(new e.T.TorusGeometry(1,.036,5,i),2,{aRing:[[0,1],1]}),l=oe(e,{uniforms:o,vertex:`
      uniform float uPhase,uLength,uRadius;
      attribute float aRing;
      void main(){
        float front = uLength*smoothstep(0.08,0.24,uPhase);
        vec3 p = position * (1.45 + aRing*0.6)*uRadius;
        p.z += max(0.,front-uRadius*(0.6+1.65*aRing));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
      }
    `,fragment:`
      uniform vec3 uMid;
      uniform float uEnv,uPhase,uSoot;
      void main(){
        gl_FragColor=vec4(uMid+vec3(0.20,0.09,0.03),uSoot*uEnv*smoothstep(0.10,0.22,uPhase)*0.63);
      }
    `});t.mesh("beam-compression",s,l,6,a)}$e({...Oe("blk-beam-tube"),build(e,t){let a=He(e),o=e.T,i=Math.max(10,Math.round(28*e.lodFactor)),n={...Ge(e),uRadius:{value:t.radius},uLength:{value:t.length},uDashed:{value:t.dashed},uSoot:{value:t.sootSheath},uCoreGlow:{value:t.coreGlow??1.4}};n.uIntensity.value=t.intensity*(e.pathMotion?.42:1);let r=new o.Group;a.add(r);let c=new o.CylinderGeometry(1,1,1,i,e.bendPath?64:1,!0).rotateX(Math.PI*.5).translate(0,0,.5),s=oe(e,{uniforms:n,side:o.FrontSide,vertex:`
        uniform float uPhase, uRadius, uLength;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          float charge = smoothstep(0.0, 0.14, uPhase);
          float pulse = 1.0 + 0.08 * sin(uv.y * 18.0 - uPhase * 32.0);
          float rad = uRadius * 0.42 * charge * pulse * (1.0 - smoothstep(0.84, 1.0, uPhase));
          ${e.pathMotion?"rad *= 0.46 + 0.36 * position.z;":""}
          float reach = uLength * smoothstep(0.08, 0.24, uPhase);
          vec3 p = vec3(position.x * rad, position.y * rad, position.z * reach);
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uEnv, uIntensity, uLook, uCoreGlow;
        ${yn}
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        ${_e}
        void main(){
          float fres = abs(dot(normalize(vNorm), normalize(vView)));
          float beam = pow(sat(fres), 0.72);
          float filament = exp(-pow(1.0 - sat(fres), 2.0) * 14.0) * uCoreGlow;
          float flow = fbm(vec2(vUv.x * 4.0, vUv.y * 12.0 - uTime * 11.0));
          vec3 col = mix(uMid, uHigh * 1.65 + vec3(0.3), sat(beam * 0.78 + flow * 0.22)) + vec3(1.0, 0.99, 0.96) * filament;
          col = mix(col, uMid + vec3(0.32,0.06,0.025)*filament, uSoot);
          gl_FragColor = vec4(col * uIntensity, sat((beam + filament * 0.65) * uEnv)*dashMask(uTime,vUv.y));
        }
      `});a.mesh("beam-core",c,s,4,r);let l=new o.CylinderGeometry(1,1,1,i,e.bendPath?64:12,!0).rotateX(Math.PI*.5).translate(0,0,.5),d=oe(e,{uniforms:n,side:o.FrontSide,vertex:`
        uniform float uTime, uPhase, uRadius, uLength;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          float fire = smoothstep(0.08, 0.22, uPhase) * (1.0 - smoothstep(0.8, 1.0, uPhase));
          float swell = 1.0 + 0.16 * sin(uv.y * 16.0 - uTime * 14.0);
          float rad = uRadius * 1.18 * swell * fire;
          ${e.pathMotion?"rad *= 0.54 + 0.32 * position.z;":""}
          vec3 p = vec3(position.x * rad, position.y * rad, position.z * uLength * smoothstep(0.08, 0.24, uPhase));
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uEnv, uIntensity, uLook, uSeed;
        ${yn}
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        ${_e}
        void main(){
          float rim = 1.0 - abs(dot(normalize(vNorm), normalize(vView)));
          float n = fbm(vec2(vUv.x * 5.0 + uTime * 1.4, vUv.y * 8.0 - uTime * 7.5 + uSeed));
          float shockRing = pow(0.5 + 0.5 * sin(vUv.y * 22.0 - uTime * 24.0), 3.0);
          float band = smoothstep(0.18, 0.9, n + (1.0 - rim) * 0.35 + shockRing * 0.45);
          vec3 col = rampPalette(1.0 - rim * 0.65 + n * 0.2 + shockRing * 0.35, uShadow, uMid, uHigh);
          col += uHigh * shockRing * 0.65;
          col = mix(col, uMid * (0.68-0.42*rim), uSoot);
          float fade = mix(1.,0.16,uDashed)*dashMask(uTime,vUv.y);
          ${e.pathMotion?"col = mix(uShadow, uMid, 0.4 + 0.48 * n) + uHigh * shockRing * 0.12; fade *= 0.57;":""}
          gl_FragColor = vec4(col * uIntensity, sat(band * (0.45 + 0.55 * rim + 0.35 * shockRing) * uEnv)*fade);
        }
      `});a.mesh("beam-sheath",l,d,5,r),t.sootSheath>0&&br(e,a,r,n,i);let u=Math.max(0,Math.min(4,Math.round(t.helixCount*(1-t.dashed)*(e.lod>=3?.5:1))));if(u>0){let I=Math.max(24,Math.round((e.bendPath?128:64)*e.lodFactor)),y=e.pathMotion?t.length:1;for(let S=0;S<u;S++){let z=S/u*Math.PI*2,F=[];for(let V=0;V<=I;V++){let L=V/I,q=z+L*Math.PI*6,Q=t.radius*(e.pathMotion?1.12:1.4);F.push(new o.Vector3(Math.cos(q)*Q,Math.sin(q)*Q,L*y))}let k=new o.CatmullRomCurve3(F),_=new o.TubeGeometry(k,I,t.radius*.11,Math.max(4,Math.round(6*e.lodFactor)),!1);e.pathMotion&&_.scale(1,1,1/y),a.trackGeo(_);let W=oe(e,{uniforms:n,vertex:`
            uniform float uTime, uPhase, uLength;
            varying vec2 vUv;
            void main(){
              vUv = uv;
              float spin = uTime * 6.5;
              float c = cos(spin), s = sin(spin);
              float reach = uLength * smoothstep(0.08, 0.24, uPhase);
              vec3 p = vec3(position.x * c - position.y * s, position.x * s + position.y * c, position.z * reach);
              gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
            }
          `,fragment:`
            uniform vec3 uShadow, uMid, uHigh;
            uniform float uTime, uPhase, uEnv, uIntensity, uLook;
            varying vec2 vUv;
            ${_e}
            void main(){
              float streak = smoothstep(0.15, 0.85, sin(vUv.x * 16.0 - uTime * 12.0) * 0.5 + 0.5);
              float fire = smoothstep(0.12, 0.26, uPhase) * (1.0 - smoothstep(0.8, 0.98, uPhase));
              vec3 col = rampPalette(0.4 + 0.6 * streak, uShadow, uMid, uHigh);
              gl_FragColor = vec4(col * uIntensity, sat((0.4 + 0.6 * streak) * fire * uEnv));
            }
          `});a.mesh("beam-helix-"+S,_,W,6,r)}}let m=new o.PlaneGeometry(2,2),f=oe(e,{uniforms:n,vertex:`
        uniform float uPhase, uRadius;
        varying vec2 vUv;
        void main(){
          vUv = uv;
          float r = uRadius * 3.8 * smoothstep(0.0, 0.16, uPhase);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy * r, 0.05, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uEnv, uIntensity, uLook, uCoreGlow;
        varying vec2 vUv;
        ${_e}
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float a = atan(p.y, p.x) + uTime * 2.6;
          float ring = exp(-pow((r - 0.78) * 16.0, 2.0)) + exp(-pow((r - 0.52) * 18.0, 2.0)) * 0.85 + exp(-pow((r - 0.30) * 20.0, 2.0)) * 0.6;
          float ticks = smoothstep(0.3, 0.9, cos(a * 12.0)) * smoothstep(0.55, 0.85, r) * (1.0 - smoothstep(0.84, 0.96, r));
          float spikes = pow(abs(cos(a * 3.0)), 14.0) * exp(-r * 3.4);
          float core = exp(-r * r * 10.0) * (0.95 + 0.35 * uCoreGlow);
          vec3 col = rampPalette(sat(core + ticks * 0.5 + spikes * 0.4), uShadow, uMid, uHigh) + vec3(1.0, 0.98, 0.92) * core * 0.5;
          gl_FragColor = vec4(col * uIntensity, sat((ring + ticks + spikes + core) * uEnv));
        }
      `});a.mesh("beam-muzzle",m,f,6,r);let p=new o.PlaneGeometry(2,2),v=oe(e,{uniforms:n,vertex:`
        uniform float uPhase, uRadius, uLength;
        varying vec2 vUv;
        ${je}
        void main(){
          vUv = uv;
          float reach = uLength * smoothstep(0.08, 0.24, uPhase);
          float act = smoothstep(0.16, 0.28, uPhase) * (1.0 - smoothstep(0.84, 1.0, uPhase));
          float sz = uRadius * 4.2 * act;
          gl_Position = projectionMatrix * billboardMV(vec3(0.0, 0.0, reach), position.xy * sz);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uEnv, uIntensity, uLook, uCoreGlow;
        varying vec2 vUv;
        ${_e}
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float a = atan(p.y, p.x) - uTime * 3.2;
          float rays = pow(abs(cos(a * 4.0)), 10.0) * exp(-r * 2.6) + pow(abs(cos(a * 2.0 + 0.78)), 16.0) * exp(-r * 2.1);
          float halo = exp(-pow((r - 0.56) * 10.0, 2.0)) * 0.7;
          float core = exp(-r * r * 7.5) * (1.0 + 0.3 * uCoreGlow);
          vec3 col = rampPalette(sat(core + rays * 0.45 + halo * 0.3), uShadow, uMid, uHigh) + vec3(1.0, 0.98, 0.94) * core * 0.55;
          gl_FragColor = vec4(col * uIntensity, sat((core + rays + halo) * uEnv));
        }
      `});a.mesh("beam-impact-flare",p,v,7,r);let g="#"+new o.Color(e.palette[2]).getHexString(),x=new o.Vector3,M=new o.Vector3,h=new o.Vector3,b=new o.Vector3,w=new o.Vector3,C=new o.Vector3(0,0,1),A=new o.Quaternion,T=new o.Group,P=new o.Vector3(0,0,1).applyQuaternion(Vo(o,t.normalYaw,t.normalPitch)),U=new o.Vector3;return t.reflectLength>0&&(a.add(T),a.mesh("beam-reflection-core",c,s,4,T),a.mesh("beam-reflection-sheath",l,d,5,T)),{update(I,y={}){let S=Xe(I,e,t,"once");n.uTime.value=S.t,n.uPhase.value=S.p,n.uEnv.value=S.env,n.uCoreGlow.value=(t.coreGlow??1.4)*(e.pathMotion?.5:1);let z=y.tScene??S.t,F=Ae(e,t.from,z,null),k=Ae(e,t.to,z,null);if(e.pathMotion&&!F&&!k){let V=t.length*ae(.08,.24,S.p);r.position.set(0,0,-V),r.quaternion.identity(),n.uLength.value=t.length,T.visible=!1,e.group.getWorldPosition(M),e.emitLight({color:g,position:M.toArray(),intensity:S.env*t.radius*4,distance:5});return}if(F&&k)x.set(F[0],F[1],F[2]),M.set(k[0],k[1],k[2]);else if(F&&!k){let V=t.yaw*qe,L=t.pitch*qe;w.set(Math.sin(V)*Math.cos(L),Math.sin(L),Math.cos(V)*Math.cos(L)).normalize(),x.set(F[0],F[1],F[2]),M.copy(x).addScaledVector(w,t.length)}else{let V=t.yaw*qe,L=t.pitch*qe;w.set(Math.sin(V)*Math.cos(L),Math.sin(L),Math.cos(V)*Math.cos(L)).normalize(),x.set(0,1.25,0).addScaledVector(w,-t.length*.45),M.copy(x).addScaledVector(w,t.length)}jt(e.group,x,h),jt(e.group,M,b),w.subVectors(b,h);let _=Math.max(1e-4,w.length());if(w.divideScalar(_),A.setFromUnitVectors(C,w),r.position.copy(h),r.quaternion.copy(A),n.uLength.value=_,t.reflectLength>0){let V=ae(.24,.36,S.p);T.visible=V>0,U.subVectors(M,x).normalize().reflect(P),U.multiplyScalar(t.reflectLength).add(M),y.mist?.trail(M,U,.39+t.radius,.75*S.env*V,0,V),jt(e.group,U,w).sub(b),T.position.copy(b),T.scale.z=V*w.length()/_,T.quaternion.setFromUnitVectors(C,w.normalize())}let W=ae(.05,.22,S.p)*(1-ae(.84,1,S.p));if(W>.01){let V=ae(.08,.24,S.p);w.lerpVectors(x,M,V),y.mist?.trail(x,w,.43+t.radius,.84*W*V);let L=Math.min(5.5,t.radius*t.radius*62)*W;e.emitLight({color:g,position:[w.x,w.y,w.z],intensity:L,distance:10})}},dispose:()=>a.dispose()}}});$e({...Oe("blk-beam-clash"),build(e,t){let a=He(e),o=e.T,i=Math.max(10,Math.round(24*e.lodFactor)),n=t.leftColor||"#ff9828",r=t.rightColor||"#2cc6ff",c={...Ge(e),uClashX:{value:0},uSpan:{value:t.span},uBeamR:{value:t.beamRadius},uSphereR:{value:t.sphereRadius},uLeftColor:{value:new o.Color(n)},uRightColor:{value:new o.Color(r)}};c.uIntensity.value=t.intensity;let s=new o.Group;s.position.set(0,1.2,0),a.add(s);let l=new o.CylinderGeometry(1,1,1,i,8,!0).rotateZ(Math.PI*.5),d=_=>oe(e,{uniforms:c,side:o.FrontSide,blending:o.NormalBlending,vertex:`
        uniform float uTime, uPhase, uClashX, uSpan, uBeamR;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          float startX = ${_<0?"-uSpan * 0.5":"uSpan * 0.5"};
          float len = abs(uClashX - startX);
          float midX = (startX + uClashX) * 0.5;
          float x = midX + position.x * len;
          // Grow both cylinders from the exact socket instead of an open rim.
          float nozzle = smoothstep(0.0, 0.24 * len, abs(x - startX));
          float r = uBeamR * nozzle * (1.0 + 0.16 * sin(uv.y * 16.0 - uTime * 14.0));
          vec3 p = vec3(x, position.y * r, position.z * r);
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh, uLeftColor, uRightColor;
        uniform float uTime, uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        ${_e}
        void main(){
          float fres = abs(dot(normalize(vNorm), normalize(vView)));
          float n = fbm(vec2(vUv.x * 4.0, vUv.y * 10.0 - uTime * 11.0 * ${_<0?"1.0":"-1.0"}));
          float shock = pow(0.5 + 0.5 * sin(vUv.y * 20.0 - uTime * 22.0 * ${_<0?"1.0":"-1.0"}), 3.0);
          float core = exp(-pow(1.0 - sat(fres), 2.0) * 10.0);
          vec3 sideCol = ${_<0?"uLeftColor":"uRightColor"};
          vec3 hotCore = ${_<0?"vec3(1.0, 0.92, 0.66)":"mix(vec3(0.68, 0.92, 1.0), vec3(0.72, 0.56, 1.0), 0.38)"};
          vec3 col = mix(sideCol, hotCore, sat(pow(sat(fres), 4.0) * 0.8 + n * 0.08 + shock * 0.12)) + vec3(1.0, 0.98, 0.94) * core * 0.12;
          gl_FragColor = vec4(col * uIntensity, sat((0.42 + 0.48 * fres + 0.22 * shock) * uEnv));
        }
      `});a.mesh("clash-beam-left",l,d(-1),4,s),a.mesh("clash-beam-right",l,d(1),4,s);let u=e.lod>=3||t.sphereRadius<.45?1:2,m=Math.max(18,Math.round(48*e.lodFactor)),f=Math.max(4,Math.round(6*e.lodFactor));for(let _ of[-1,1])for(let W=0;W<u;W++){let V=W/u*Math.PI*2+(_>0?Math.PI*.5:0),L=[];for(let G=0;G<=m;G++){let $=G/m,H=V+$*Math.PI*5*_;L.push(new o.Vector3($,Math.cos(H),Math.sin(H)))}let q=new o.CatmullRomCurve3(L),Q=new o.TubeGeometry(q,m,.03,f,!1);a.trackGeo(Q);let j=oe(e,{uniforms:c,vertex:`
            uniform float uTime, uClashX, uSpan, uBeamR;
            varying vec2 vUv;
            void main(){
              vUv = uv;
              float startX = ${_<0?"-uSpan * 0.5":"uSpan * 0.5"};
              float along = clamp(position.x, 0.0, 1.0);
              float xPos = mix(startX, uClashX, along);
              float spin = uTime * 7.5 * ${_<0?"1.0":"-1.0"};
              float c = cos(spin), s = sin(spin);
              float r = uBeamR * 1.65 * smoothstep(0.0, 0.24, along);
              vec2 yz = vec2(position.y * c - position.z * s, position.y * s + position.z * c) * r;
              vec3 p = vec3(xPos, yz.x, yz.y);
              gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
            }
          `,fragment:`
            uniform vec3 uLeftColor, uRightColor, uHigh;
            uniform float uTime, uEnv, uIntensity;
            varying vec2 vUv;
            void main(){
              float streak = smoothstep(0.15, 0.9, sin(vUv.x * 18.0 - uTime * 14.0) * 0.5 + 0.5);
              vec3 base = ${_<0?"uLeftColor":"uRightColor"};
              vec3 col = mix(base, vec3(1.0, 0.98, 0.95), streak * 0.65);
              gl_FragColor = vec4(col * uIntensity, sat((0.22 + 0.30 * streak) * uEnv));
            }
          `});a.mesh(`clash-helix-${_<0?"L":"R"}-${W}`,Q,j,5,s)}let p=ko(e,a,s,{left:c.uLeftColor,right:c.uRightColor}),v=new o.PlaneGeometry(2,2),g=oe(e,{uniforms:c,vertex:`
        uniform float uPhase, uClashX, uSphereR;
        varying vec2 vUv;
        ${je}
        void main(){
          vUv = uv;
          float climax = 1.0 + 1.45 * smoothstep(0.52, 0.84, uPhase);
          float r = uSphereR * 2.8 * climax;
          gl_Position = projectionMatrix * billboardMV(vec3(uClashX, 0.0, 0.0), position.xy * r);
        }
      `,fragment:`
        uniform vec3 uLeftColor, uRightColor, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity;
        varying vec2 vUv;
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float r = length(d);
          float a = atan(d.y, d.x) + uTime * 1.8;
          float rays = pow(abs(cos(a * 6.0)), 12.0) * exp(-r * 2.2) + pow(abs(cos(a * 3.0 + 0.5)), 18.0) * exp(-r * 1.7);
          float core = exp(-r * r * 9.0);
          vec3 sideTint = mix(uLeftColor, uRightColor, smoothstep(-0.35, 0.35, d.x));
          vec3 col = mix(sideTint, vec3(1.0, 0.99, 0.95), sat(core * 0.85 + rays * 0.45));
          float climaxBoost = 0.19 + 0.47 * smoothstep(0.64, 0.9, uPhase);
          gl_FragColor = vec4(col * uIntensity * climaxBoost, sat((rays * 0.58 + core*0.68) * uEnv)*(1.-smoothstep(0.72,1.,r)));
        }
      `});a.mesh("clash-supernova",v,g,7,s);let x=new o.PlaneGeometry(2,2).rotateY(Math.PI*.5),M=oe(e,{uniforms:c,vertex:`
        uniform float uPhase, uClashX, uSphereR;
        varying vec2 vUv;
        void main(){
          vUv = uv;
          float r = uSphereR * (1.9 + 1.6 * smoothstep(0.4, 0.9, uPhase));
          vec3 p = vec3(uClashX, 0.0, 0.0) + position * r;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uEnv, uIntensity, uLook;
        varying vec2 vUv;
        ${_e}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float r = length(d);
          float a = atan(d.y, d.x) + uTime * 4.5;
          float ring = exp(-pow((r - 0.68) * 9.0, 2.0)) * (0.7 + 0.3 * sin(a * 10.0));
          float ray = pow(abs(cos(a * 6.0)), 6.0) * exp(-r * 2.2);
          vec3 col = rampPalette(sat(ring + ray * 0.5), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat((ring + ray * 0.75) * uEnv));
        }
      `});a.mesh("clash-disc",x,M,6,s);let h=Math.max(8,Math.round(52*e.lodFactor)),b=e.geo.seededArray(h,4,e.jumpRng(71)),w=e.geo.instancedPlane({count:h,attributes:{aSeed:[b,4]}}),C=oe(e,{uniforms:c,vertex:`
        uniform float uTime, uClashX, uSphereR;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vFade;
        varying float vSide;
        ${je}
        void main(){
          vUv = uv;
          vSide = aSeed.w;
          float a = aSeed.x * 6.2831853;
          float life = fract(aSeed.y + uTime * (1.2 + aSeed.z));
          float r = uSphereR * (0.6 + life * 2.8);
          vec3 dir = vec3((aSeed.w - 0.5) * 0.9, cos(a), sin(a));
          vec3 p = vec3(uClashX, 0.0, 0.0) + dir * r;
          vFade = 1.0 - life;
          float sz = 0.05 + 0.06 * aSeed.z;
          gl_Position = projectionMatrix * streakMV(p, dir, position.xy, sz * 0.6, sz * 3.8);
        }
      `,fragment:`
        uniform vec3 uLeftColor, uRightColor, uHigh;
        uniform float uEnv, uIntensity;
        varying vec2 vUv;
        varying float vFade;
        varying float vSide;
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.6);
          vec3 col = mix(mix(uLeftColor, uRightColor, step(0.5, vSide)), vec3(1.0, 0.99, 0.95), vFade * 0.65);
          gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
        }
      `});a.mesh("clash-sparks",w,C,7,s);let A="#"+new o.Color(e.palette[2]).getHexString(),T=new o.Vector3,P=new o.Vector3,U=new o.Vector3,I=new o.Vector3,y=new o.Vector3,S=new o.Vector3,z=new o.Vector3,F=new o.Vector3(1,0,0),k=new o.Quaternion;return{update(_,W={}){let V=Xe(_,e,t,"once");c.uTime.value=V.t,c.uPhase.value=V.p,c.uEnv.value=V.env;let L=t.leftColor||n,q=t.rightColor||r;c.uLeftColor.value.set(L),c.uRightColor.value.set(q);let Q=W.tScene??V.t,j=Ae(e,t.from,Q,null),G=Ae(e,t.to,Q,null),$=t.span;j&&G?(T.set(j[0],j[1],j[2]),P.set(G[0],G[1],G[2]),jt(e.group,T,U),jt(e.group,P,I),S.subVectors(I,U),$=Math.max(1e-4,S.length()),S.divideScalar($),y.addVectors(U,I).multiplyScalar(.5),k.setFromUnitVectors(F,S),s.position.copy(y),s.quaternion.copy(k),c.uSpan.value=$):(s.position.set(0,1.2,0),s.quaternion.identity(),c.uSpan.value=t.span,T.set(-t.span*.5,1.2,0),P.set(t.span*.5,1.2,0));let H=Math.sin(V.p*Math.PI*6)*.06,E=Qe(t.clashRatio+H,.05,.95),X=(E-.5)*$;c.uClashX.value=X,p(V.t,V.p,Math.min($*.31,t.sphereRadius*1.12),V.env).position.x=X,z.lerpVectors(T,P,E);let D=ae(.55,.78,V.p)*(1-ae(.84,1,V.p)),Y=ae(.05,.2,V.p)*(1-ae(.86,1,V.p))*Math.min(1,t.sphereRadius**2);Y>.01&&(e.emitLight({color:L,position:[T.x,T.y,T.z],intensity:(3.2+2.4*D)*Y,distance:10}),e.emitLight({color:q,position:[P.x,P.y,P.z],intensity:(3.2+2.4*D)*Y,distance:10}),e.emitLight({color:A,position:[z.x,z.y,z.z],intensity:(5+6*D)*Y,distance:13})),D>.01&&e.emitPost({whiteout:t.whiteoutPeak*D,bloomSpike:t.bloomPeak*D,exposureBoost:1+.55*D})},dispose:()=>a.dispose()}}});$e({...Oe("blk-arc-lightning"),build(e,t){let a=He(e),o=e.T,i=Math.max(12,Math.round(36*e.lodFactor)),r=1+Math.max(0,Math.round(t.branches*e.lodFactor)),c=e.geo.seededArray(r,4,e.jumpRng(83)),s=e.geo.instancedPlane({width:1,height:1,segX:i,segY:1,count:r,attributes:{aSeed:[c,4]}}),l={...Ge(e),uFrom:{value:new o.Vector3(0,2.6,0)},uTo:{value:new o.Vector3(0,.1,0)},uJagged:{value:t.jaggedness},uWidth:{value:t.width},uStep:{value:0}};l.uIntensity.value=t.intensity;let d=oe(e,{uniforms:l,vertex:`
        uniform vec3 uFrom, uTo;
        uniform float uJagged, uWidth, uStep, uSeed;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vBranch;
        void main(){
          vUv = uv;
          // Bolt index 0 is main trunk; others branch off mid-way
          float trunkFlag = step(0.15, aSeed.w);
          vBranch = trunkFlag;
          float u = position.x + 0.5;
          vec3 baseFrom = mix(uFrom, mix(uFrom, uTo, 0.2 + 0.5 * aSeed.x), trunkFlag);
          vec3 branchEnd = mix(uFrom, uTo, 0.55 + 0.45 * aSeed.y) + vec3((aSeed.z - 0.5) * 2.4, -0.3, (aSeed.w - 0.5) * 2.4);
          vec3 baseTo = mix(uTo, branchEnd, trunkFlag);
          vec3 axis = baseTo - baseFrom;
          float len = max(0.1, length(axis));
          vec3 dir = axis / len;
          vec3 side = normalize(cross(dir, abs(dir.y) > 0.92 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0)));
          vec3 up = cross(side, dir);
          float pin = sin(u * 3.14159265);
          float jx = (hash(vec2(floor(u * 14.0), uStep + aSeed.x * 31.0 + uSeed)) - 0.5) * 2.0;
          float jy = (hash(vec2(floor(u * 14.0) + 19.0, uStep + aSeed.y * 27.0 + uSeed)) - 0.5) * 2.0;
          float amp = uJagged * pin * (trunkFlag > 0.5 ? 0.65 : 1.0);
          vec3 center = mix(baseFrom, baseTo, u) + side * (jx * amp) + up * (jy * amp);
          float w = uWidth * 1.25 * (trunkFlag > 0.5 ? 0.6 : 1.0) * (1.0 - 0.35 * u * trunkFlag);
          vec4 mv = modelViewMatrix * vec4(center, 1.0);
          vec3 vDir = (modelViewMatrix * vec4(dir, 0.0)).xyz;
          vec2 n2 = length(vDir.xy) > 1e-4 ? normalize(vec2(-vDir.y, vDir.x)) : vec2(1.0, 0.0);
          mv.xy += n2 * (position.y * w);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying float vBranch;
        ${_e}
        void main(){
          float d = abs(vUv.y - 0.5) * 2.0;
          float core = exp(-d * d * 13.0);
          float corona = exp(-d * 2.35) * 0.85;
          float dim = mix(1.0, 0.72, vBranch);
          vec3 col = mix(rampPalette(sat(core + 0.3), uShadow, uMid, uHigh), vec3(1.0, 0.99, 1.0) * 1.5, sat(core * 0.88));
          gl_FragColor = vec4(col * uIntensity * dim, sat((core * 1.15 + corona) * dim * uEnv));
        }
      `});a.mesh("arc-bolts",s,d,6);let u=new o.PlaneGeometry(2,2),m=oe(e,{uniforms:l,vertex:`
        uniform vec3 uTo;
        uniform float uWidth;
        varying vec2 vUv;
        ${je}
        void main(){
          vUv = uv;
          float sz = uWidth * 5.2;
          gl_Position = projectionMatrix * billboardMV(uTo, position.xy * sz);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        ${_e}
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float g = exp(-r * r * 5.5);
          vec3 col = mix(rampPalette(g, uShadow, uMid, uHigh), vec3(1.0, 0.99, 1.0) * 1.4, g * 0.7);
          gl_FragColor = vec4(col * uIntensity, sat(g * uEnv));
        }
      `});a.mesh("arc-corona",u,m,7);let f="#"+new o.Color(e.palette[2]).getHexString(),p=new o.Vector3,v=new o.Vector3,g=new o.Vector3;return{update(x,M={}){let h=Xe(x,e,t,"once");l.uTime.value=h.t,l.uPhase.value=h.p,l.uEnv.value=h.env,l.uStep.value=Math.floor(h.t*t.flickerHz);let b=M.tScene??h.t,w=Ae(e,t.from,b,null),C=Ae(e,t.to,b,null);if(w&&C)p.set(w[0],w[1],w[2]),v.set(C[0],C[1],C[2]);else if(w&&!C){let T=(t.yaw??0)*qe,P=(t.pitch??-25)*qe;g.set(Math.sin(T)*Math.cos(P),Math.sin(P),Math.cos(T)*Math.cos(P)).normalize(),p.set(w[0],w[1],w[2]),v.copy(p).addScaledVector(g,t.length)}else p.set(0,.4+t.length*.45,0),v.set(0,.1,0);jt(e.group,p,l.uFrom.value),jt(e.group,v,l.uTo.value);let A=.65+.35*Math.sin(l.uStep.value*13.7);h.env>.02&&e.emitLight({color:f,position:[v.x,v.y+.4,v.z],intensity:6*h.env*A,distance:10})},dispose:()=>a.dispose()}}});$e({...Oe("blk-charge-orb"),build(e,t){let a=He(e),o=e.T,i=Math.max(10,Math.round(26*e.lodFactor)),n={...Ge(e),uRadius:{value:t.radius},uPower:{value:t.condensePower}};n.uIntensity.value=t.intensity;let r=new o.SphereGeometry(1,i,Math.max(8,Math.round(i*.75))),c=oe(e,{uniforms:n,vertex:`
        uniform float uTime, uPhase, uRadius, uPower;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          float grow = pow(smoothstep(0.0, 0.88, uPhase), 1.12);
          float pulse = 1.0 + 0.08 * sin(uTime * 16.0);
          float rad = uRadius * (0.055 + 1.025 * grow) * pulse;
          vec3 p = position * rad + vec3(0.0, 1.3, 0.0);
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uEnv, uIntensity, uLook, uSeed;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        ${_e}
        void main(){
          float ndv = abs(dot(normalize(vNorm), normalize(vView)));
          float fres = 1.0 - ndv;
          float n = fbm(vUv * 5.0 + vec2(uTime * 2.5, -uTime * 1.9 + uSeed));
          vec3 col = rampPalette(sat(ndv * 0.75 + n * 0.3), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat((0.55 + 0.45 * fres + ndv * 0.3) * uEnv));
        }
      `});a.mesh("charge-core",r,c,5);let s=Math.max(4,Math.round(t.filamentCount*e.lodFactor)),l=e.geo.seededArray(s,4,e.jumpRng(97)),d=e.geo.instancedPlane({count:s,attributes:{aSeed:[l,4]}}),u=oe(e,{uniforms:n,vertex:`
        uniform float uTime, uPhase, uRadius;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vFade;
        ${je}
        void main(){
          vUv = uv;
          float life = fract(aSeed.x + uTime * (0.9 + 0.7 * aSeed.y));
          float r = mix(uRadius * 4.2, uRadius * 0.3, life);
          float a = aSeed.z * 6.2831853 + life * 4.5;
          float phi = (aSeed.w - 0.5) * 2.4;
          vec3 dir = vec3(cos(a) * cos(phi), sin(phi), sin(a) * cos(phi));
          vec3 p = vec3(0.0, 1.3, 0.0) + dir * r;
          vFade = sin(life * 3.14159265);
          float sz = (0.05 + 0.05 * aSeed.y) * uRadius;
          gl_Position = projectionMatrix * streakMV(p, -dir, position.xy, sz * 0.6, sz * 4.2);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying float vFade;
        ${_e}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.6);
          vec3 col = rampPalette(vFade, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
        }
      `});a.mesh("charge-filaments",d,u,6);let m=Math.max(1,Math.min(4,t.ringCount|0)),f=new o.PlaneGeometry(2,2);for(let v=0;v<m;v++){let g=oe(e,{uniforms:n,vertex:`
          uniform float uTime, uPhase, uRadius;
          varying vec2 vUv;
          void main(){
            vUv = uv;
            float s = uRadius * (1.5 + ${v.toFixed(1)} * 0.65) * (.21 + .82*smoothstep(.02,.58,uPhase) - .32*smoothstep(.7,1.,uPhase));
            float a = uTime * ${(v%2===0?1.3:-1.6).toFixed(2)} + ${(v*.9).toFixed(2)};
            float c = cos(a), si = sin(a);
            vec2 q = vec2(position.x * c - position.y * si, position.x * si + position.y * c) * s;
            vec3 p = vec3(q.x, 1.3 + q.y*.065 + uRadius*${(v*.36-.55).toFixed(2)}, q.y*.997);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }
        `,fragment:`
          uniform vec3 uShadow, uMid, uHigh;
          uniform float uEnv, uIntensity, uLook;
          varying vec2 vUv;
          ${_e}
          void main(){
            vec2 p = (vUv - 0.5) * 2.0;
            float r = length(p);
            float a = atan(p.y, p.x);
            float band = exp(-pow((r - 0.78) * 18.0, 2.0)) + exp(-pow((r - 0.64) * 22.0, 2.0)) * 0.5;
            float glyphs = smoothstep(0.25, 0.9, cos(a * ${(8+v*4).toFixed(1)})) * exp(-pow((r - 0.71) * 16.0, 2.0));
            vec3 col = rampPalette(sat(band + glyphs * 0.4), uShadow, uMid, uHigh);
            gl_FragColor = vec4(col * uIntensity, sat((band + glyphs) * uEnv));
          }
        `});a.mesh("charge-ring-"+v,f,g,4+v)}let p="#"+new o.Color(e.palette[2]).getHexString();return{update(v){let g=Xe(v,e,t,"once");n.uTime.value=g.t,n.uPhase.value=g.p,n.uEnv.value=g.env;let x=ae(.05,.88,g.p)*(1-ae(.9,1,g.p));x>.01&&t.lightIntensity>0&&e.emitLight({color:p,position:[0,1.3,0],intensity:t.lightIntensity*x,distance:8})},dispose:()=>a.dispose()}}});var xn=`
  uniform float uTime,uEnv,uReach,uWidth,uPressure,uCut,uSeed;
  uniform vec3 uWake,uRise;
  vec3 spine(float u){
    float fold=u*3.141593;
    vec3 travel=uWake*(4.*u*(1.-u));
    vec2 eddy=vec2(sin(5.2*u-uTime*4.1+uSeed),cos(7.7*u-uTime*5.2+uSeed));
    return vec3(eddy*(.22*uWidth*sin(fold)),u*uReach)+travel+
      uRise*(.17*uWidth*sin(fold));
  }
  float breadth(float u){
    float inlet=.095+.33*smoothstep(.0,.32,u);
    float billow=.48*smoothstep(.18,.85,u);
    return uWidth*(inlet+billow+uPressure*.39*smoothstep(.57,.98,u));
  }`,Tr=e=>`
  varying vec3 vEye,vExit;
  uniform mat4 modelViewMatrix,projectionMatrix;
  uniform vec3 uHalf,uMid,uHigh,uShadow;
  uniform vec4 uCoolant;
  uniform float uIntensity;
  uniform highp sampler3D uEddies;
  ${xn}
  vec3 flow(vec3 p){
    return texture(uEddies,p/32.).xyz-.5;
  }
  void main(){
    vec3 ray=normalize(vExit-vEye);
    vec3 inv=1./(ray+vec3(0.000001));
    vec3 nearT=min((-1.-vEye)*inv,(1.-vEye)*inv);
    float start=max(0.,max(nearT.x,max(nearT.y,nearT.z)));
    float span=max(.00001,length(vExit-vEye)-start);
    vec3 delta=ray*span/float(${e});
    float ds=length(delta*uHalf)/max(.04,uWidth);
    float jitter=fract(52.982*.999*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    vec3 q=vEye+ray*start+delta*(.35+.3*jitter);
    vec4 sum=vec4(0.);
    vec3 first=q;
    for(int i=0;i<${e};i++,q+=delta){
      vec3 p=q*uHalf+vec3(0.,0.,.5*uReach);
      float u=sat(p.z/uReach);
      vec3 rel=p-spine(u);
      float rad=breadth(u);
      float axial=abs(rel.z)/(p.z<0.?.52:.83);
      float d=length(vec3(rel.xy,axial))/rad;
      if(d>2.12||u<uCut-.17)continue;
      float time=uTime;
      vec3 w=vec3(rel.xy,p.z)*vec3(2.05,2.05,.96);
      w.z-=time*5.45;
      w+=uSeed;
      vec3 n=flow(w*.56+vec3(time*.21,0.,0.));
      vec3 m=flow(w*1.45+n*3.18+vec3(.0,time*.53,.0));
      vec3 f=flow(w*3.42+3.1*m+2.1*n);
      float turb=dot(n,vec3(.85,.76,.61))+dot(m,vec3(.57,.48,.41))+.4*f.r;
      float curl=length(rel.xy/rad+.88*n.xy+.38*m.yz);
      float ridge=length(vec2(curl,axial/rad));
      float ripple=.09*sin(p.z*4.3-9.2*time+5.*m.g);
      float fill=.94-ridge+.78*turb+ripple;
      float hot=fill+.12*(1.-u)+.29*f.b+.045*uPressure;
      float gate=smoothstep(uCut-.16,uCut+.06,u);
      float flame=smoothstep(-.035,.10,fill)*gate;
      float soot=smoothstep(-.36,-.10,fill+.45*n.g)*smoothstep(.16,.64,u)*gate;
      float density=flame*8.+soot*(2.15-1.97*uPressure);
      if(density<.003)continue;
      vec3 coal=mix(uShadow*.19,uMid*.25,smoothstep(-.08,.12,hot)) + uPressure*uMid*.31;
      vec3 ember=mix(uMid*.66,uMid*1.76+uHigh*.07,smoothstep(.14,.28,hot));
      vec3 fire=mix(ember,uHigh*1.77+vec3(.34,.09,.015),smoothstep(.42,.59,hot));
      float white=smoothstep(.78,1.17,hot)*(1.-u*.8);
      vec3 rgb=mix(coal,fire,smoothstep(.015,.14,hot)) + white*vec3(1.3,1.06,.43);
      float contact=length(p-uCoolant.xyz)/max(.01,uCoolant.w);
      float quenched=uPressure*(uCoolant.w>0.?1.-smoothstep(.55,1.52,contact+.38*n.r):smoothstep(.74,1.,u));
      float vapor=quenched*smoothstep(-.22,.13,fill+.54*n.b+.35*m.r)*smoothstep(.39,.91,u);
      rgb=mix(rgb,vec3(1.08,.96,.85)+n.g*.34,vapor);
      density*=1.-.89*quenched*smoothstep(.3,.86,1.-contact);
      density*=1.-.76*uPressure*smoothstep(.65,.97,u);
      density*=1.-.93*uPressure*(1.-smoothstep(-.22,.09,fill));
      float a=1.-exp(-density*ds);
      if(sum.a<.08)first=q;
      sum+=(1.-sum.a)*vec4(rgb*a,a);
      if(sum.a>.984)break;
    }
    if(sum.a<.009)discard;
    vec4 clip=projectionMatrix*modelViewMatrix*vec4(first,1.);
    gl_FragDepth=.5+.5*clip.z/clip.w;
    gl_FragColor=vec4(sum.rgb/max(.001,sum.a)*uIntensity,sum.a*uEnv);
  }`;function Sr(e,t,a,o,i){let n=e.geo.seededArray(i,4,e.jumpRng(618)),r=e.geo.instancedPlane({count:i,attributes:{aSeed:[n,4]}}),c=oe(e,{uniforms:o,vertex:`
      attribute vec4 aSeed;
      varying vec2 vUv;
      varying float vHeat;
      ${xn}
      ${je}
      void main(){
        float life=fract(uTime*(.59+.67*aSeed.y)+aSeed.x);
        float u=min(1.,life*(.83+.5*aSeed.y));
        float angle=aSeed.z*TAU+life*1.8;
        vec3 dir=vec3(cos(angle),sin(angle),0.);
        float fly=life*life;
        vec3 p=spine(u)+dir*breadth(u)*(.54+aSeed.w+.65*fly)+uRise*fly*uWidth*.72;
        vec3 vel=vec3(0.,0.,1.)+dir*(.2+.65*fly)+uRise*.5*fly;
        vHeat=sin(life*3.141593)*smoothstep(uCut-.1,uCut+.1,u);
        vUv=uv;
        float w=uWidth*(.002+.012*aSeed.w);
        gl_Position=projectionMatrix*streakMV(p,vel,position.xy,w,w*(2.+6.*aSeed.y));
      }`,fragment:`
      varying vec2 vUv;
      varying float vHeat;
      uniform float uEnv;
      uniform vec3 uHigh,uMid;
      void main(){
        float mask=1.-smoothstep(.14,1.,length((vUv-.5)*2.));
        gl_FragColor=vec4(mix(uMid,uHigh,vHeat)*3.,mask*uEnv*vHeat);
      }`});t.mesh("furnace-embers",r,c,9,a)}function zr(e,t,a,o,i,n,r,c,s){c.set(0,0,0,0);let{schedule:l,tDisplay:d,tScene:u}=a,m=t.quenchSource.split(".")[0],f=l?.actors.find(U=>U.as===m),p=f?.doc?.render?.params;if(!p||f.muted||!Number.isFinite(p.coilHeight)||!Number.isFinite(d))return 0;let[v,g]=f.at,x=(d/l.duration-v)/Math.max(1e-6,g-v)*f.speed;if(x<=0||x>=1)return 0;let M=Ae(e,f.anchor,u,f.position);if(!M)return 0;let{radius:h=2.4,coilHeight:b,turns:w=2.2,yaw:C=0}=p,A=ae(0,.56,x)*1.12,T=x*(f.doc.duration??2.5),P=0;for(let U=1;U<=28;U++){let I=U/28,y=ae(-.02,.16,A-I);if(y<=0)break;let S=ae(.64,1,I),z=I*w*Math.PI*2+Math.sin(7*I-T*2)*.18-C*qe,F=h*(.98-.48*I+.23*S)*f.scale,k=(.11+b*(Math.pow(I,.85)-.12*S))*f.scale,_=h*f.scale*(.34+.42*Math.sin(Math.PI*I))*y;s.set(M[0]+F*Math.cos(z),M[1]+k,M[2]+F*Math.sin(z)),e.group.worldToLocal(s).sub(o.position).applyQuaternion(i);let W=Qe(s.z,0,n),V=Math.hypot(s.x,s.y,s.z-W)-_-r*(.1+.77*W/n),L=y*ae(-.05,1.1,-V);c.x+=s.x*L,c.y+=s.y*L,c.z+=s.z*L,c.w+=_*L,P+=L}return P>0&&c.multiplyScalar(1/P),ae(0,3.8,P)*(1-ae(.85,1,x))}function wn(e,t){let{T:a}=e,o=He(e),i=o.add(new a.Group),n=Da(e),r={...Ge(e),uReach:{value:1},uWidth:{value:1},uCut:{value:0},uWake:{value:new a.Vector3},uRise:{value:new a.Vector3},uPressure:{value:0},uEddies:{value:n},uHalf:{value:new a.Vector3},uCoolant:{value:new a.Vector4}};r.uIntensity.value=t.intensity;let c=oe(e,{uniforms:r,side:a.BackSide,blending:a.NormalBlending,vertex:ja,fragment:Tr([56,40,28,18][e.lod])}),s=o.mesh("furnace-breath",new a.BoxGeometry(2,2,2),c,6,i);Sr(e,o,i,r,Math.max(20,Math.round(220*e.lodFactor)));let l=new a.Vector3(0,0,1),d=new a.Vector3,u=new a.Vector3,m=t.yaw*qe,f=t.pitch*qe,p=new a.Vector3(Math.sin(m)*Math.cos(f),Math.sin(f),Math.cos(m)*Math.cos(f)),v=new a.Quaternion,g=new a.Vector3;return{update(x,M={}){let h=Xe(x,e,t),b=h.p,w=M.tScene??x,C=Ae(e,t.from,w),A=Ae(e,t.to,w);C?e.group.worldToLocal(i.position.fromArray(C)):i.position.set(0,1.6,0).addScaledVector(p,-t.plumeReach*.38),A?e.group.worldToLocal(u.fromArray(A)):u.copy(i.position).addScaledVector(p,t.plumeReach),d.subVectors(u,i.position);let T=d.length();T>.001?d.normalize():d.copy(p),i.quaternion.setFromUnitVectors(l,d),v.copy(i.quaternion).invert();let P=ae(.06,.52,b),U=Math.max(.08,T*(.012+.988*P)),I=t.radius*(.04+.96*ae(.02,.4,b))*(1+.055*Math.sin(x*12)+.047*Math.sin(x*19.1))*Math.min(1,.54+U*.073),y=t.quenchSource?zr(e,t,M,i,v,U,I,r.uCoolant.value,g):t.quenchAt<1?ae(t.quenchAt,t.quenchAt+.13,b):0,S=U*(1-.22*y),z=r.uWake.value,F=C&&Ae(e,t.from,Math.max(0,w-.34));F?(e.group.worldToLocal(z.fromArray(F)).sub(i.position).applyQuaternion(v),z.z=0,z.clampLength(0,Math.min(I*.85,S*.38))):z.set(0,0,0),r.uRise.value.set(0,1,0).applyQuaternion(v),r.uReach.value=S,r.uWidth.value=I*(1-.31*y),r.uPressure.value=y,r.uTime.value=x,r.uCut.value=-.1+1.24*ae(.835,1,b),r.uEnv.value=h.env,s.scale.set(3.2*I,3.2*I,S*.5+2.2*I),s.position.z=S*.5,r.uHalf.value.copy(s.scale),h.env>.001&&(g.copy(i.position).addScaledVector(d,S*.63),e.group.localToWorld(g),e.emitLight({position:g.toArray(),color:e.palette[1],intensity:h.env*I*16,distance:11+I*2}))},dispose(){n.dispose(),o.dispose()}}}var Mn=`
  uniform float uTime,uPhase,uRadius,uCoilH,uTurns;
  vec3 waterAt(float u,float a,float launch){
    float front=smoothstep(.0,.56,uPhase)*1.12;
    float curl=smoothstep(.64,1.,u);
    float theta=u*uTurns+sin(7.*u-uTime*2.)*.18;
    float signWave=sin(a),side=cos(a);
    vec3 outwards=vec3(cos(theta),0.,sin(theta));
    float flow=u*37.-uTime*7.;
    float chop=sin(flow+1.3*sin(13.*u-uTime*2.7))*.58+
      .3*sin(2.4*flow+a*3.)+.12*sin(5.6*flow-2.*a);
    float wave=.9+.2*sin(12.*u-uTime*3.4)+.19*chop;
    float taper=.5+.5*sin(u*3.14159);
    float r=uRadius*(.98-.48*u+.23*curl+.047*chop);
    float strength=smoothstep(-.02,.16,front-u)*taper;
    float breadth=uRadius*strength*wave;
    r+=breadth*(.19*side+.16*signWave+.16*pow(max(signWave,0.),4.));
    float y=.11+uCoilH*(pow(max(0.,u),.85)-.12*curl);
    y+=breadth*(.4*signWave+.09*chop+.06*sin(3.*a+flow));
    vec3 p=outwards*r;
    p.y=max(.055,y)+launch;
    return p;
  }
`;function bn(e,t,a,o,i,n){let r=e.T;o.uTurns={value:n*Math.PI*2};let c=Math.max(9,Math.ceil(18*e.lodFactor)),s=new r.PlaneGeometry(1,1,i*2,c),l=oe(e,{uniforms:o,blending:r.NormalBlending,vertex:Mn+`
      varying vec3 vPoint;
      varying vec2 vUV;
      void main(){
        vUV=uv;
        vec3 p=waterAt(uv.x,uv.y*6.283185,0.);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vPoint=mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,fragment:`
      uniform float uTime,uPhase,uIntensity,uEnv,uSeed;
      uniform vec3 uShadow,uMid,uHigh;
      varying vec3 vPoint;
      varying vec2 vUV;
      void main(){
        float u=vUV.x,a=vUV.y*6.283185;
        float head=smoothstep(0.,.56,uPhase)*1.12;
        float mask=smoothstep(0.,.052,head-u)*smoothstep(-.08,.09,u-.8*smoothstep(.58,1.,uPhase));
        vec3 n=normalize(cross(dFdx(vPoint),dFdy(vPoint)));
        vec3 v=normalize(-vPoint);
        float crest=sin(a);
        vec2 st=vec2(23.*u-3.1*uTime,3.*cos(a)+.77*sin(19.*u-uTime));
        float folds=fbm(st+uSeed);
        float grain=fbm(st*vec2(3.4,6.1)+folds*3.+vec2(0.,uTime));
        float veins=pow(sat(1.-7.*abs(folds-grain)),2.);
        float foam=smoothstep(.79,1.05,crest+.72*(grain-.52)+.24*sin(55.*u-uTime*6.));
        float fres=pow(1.-sat(abs(dot(n,v))),2.1);
        vec3 normal=normalize(n+.17*vec3(grain-.5,folds-.5,veins));
        float glint=pow(sat(dot(normal,normalize(v+vec3(-.25,.78,.47)))),21.);
        float thin=sat(.26+crest*.17+.16*folds+.34*veins+.3*fres);
        vec3 body=mix(uShadow*.84,uMid,thin*thin);
        vec3 tint=mix(body,uHigh,sat(.77*foam+.49*fres+.16*veins));
        vec3 spec=uHigh*(glint*2.5+veins*foam*.83+fres*.43);
        gl_FragColor=vec4((tint+spec)*uIntensity,sat((.6+fres*.29+.28*foam)*mask*uEnv));
      }`});t.mesh("water-serpent-coil",s,l,5,a);let d=Math.max(100,Math.round(940*e.lodFactor)),u=e.geo.instancedPlane({count:d,attributes:{aSeed:[e.geo.seededArray(d,4,e.jumpRng(381)),4]}}),m=oe(e,{uniforms:o,vertex:Mn+je+`
      attribute vec4 aSeed;
      varying vec2 vUV;
      varying float vLight;
      void main(){
        vUV=uv;
        float t=fract(aSeed.y+uTime*(.8+1.25*aSeed.w));
        float u=fract(aSeed.x+uTime*.15);
        float a=1.57+(aSeed.z-.5)*1.8;
        vec3 p=waterAt(u,a,0.);
        vec3 flow=normalize(waterAt(u+.002,a,0.)-p);
        vec3 outward=normalize(vec3(p.x,.01,p.z));
        p+=uRadius*(outward*t*.34*aSeed.y+flow*t*.21);
        p.y+=uRadius*t*(.96*aSeed.w-1.09*t);
        vLight=sin(t*3.14159)*smoothstep(0.,.11,smoothstep(.0,.56,uPhase)*1.12-u);
        float size=uRadius*(.0028+.009*aSeed.z);
        gl_Position=projectionMatrix*streakMV(p,flow+vec3(0.,1.-t*3.,0.),position.xy,size,size*(1.9+2.*aSeed.w));
      }`,fragment:`
      uniform float uEnv,uIntensity;
      uniform vec3 uHigh;
      varying vec2 vUV;
      varying float vLight;
      void main(){
        vec2 q=vUV*2.-1.;
        float drop=1.-smoothstep(.15,.95,dot(q,q));
        gl_FragColor=vec4(uHigh*2.1*uIntensity,drop*vLight*uEnv);
      }`});t.mesh("water-serpent-whitecaps",u,m,7,a)}var oa=Math.PI*2;function fo(e,t,a,o,i,n,r){let c=e/t*oa+n[0]*.7,s=1.1+n[1]*.75,l=Math.sin(a*Math.PI),d=.45+.55*n[2],u=c+a*s*oa;return r[0]=Math.cos(u)*i*l*d,r[1]=1.35+Math.sin(u*1.15+n[3]*Math.PI)*i*.68*l+l*.55,r[2]=(a-.45)*o,r}$e({...Oe("blk-homing-ribbons"),build(e,t){let a=He(e),o=e.T,i=Math.max(2,Math.min(14,Math.round((t.strandCount??6)*e.lodFactor))),n=Math.max(18,Math.round(56*e.lodFactor)),r=t.span??8.5,c=t.loopAmp??2.2,s=(t.width??.14)*.5,l=e.jumpRng(351),d=Array.from({length:i},()=>[l(),l(),l(),l()]),u=[],m=[],f=[],p=[],v=[],g=0,x=[0,0,0],M=[0,0,0],h=[0,0,1],b=[0,1,0],w=[1,0,0],C=[0,1,0];for(let Z=0;Z<i;Z++){let O=d[Z],fe=Z/Math.max(1,i-1);for(let K=0;K<2;K++){for(let le=0;le<=n;le++){let te=le/n;fo(Z,i,te,r,c,O,x),fo(Z,i,Math.min(1,te+.015),r,c,O,M),h[0]=M[0]-x[0],h[1]=M[1]-x[1],h[2]=M[2]-x[2];let ee=Math.hypot(h[0],h[1],h[2])||1;h[0]/=ee,h[1]/=ee,h[2]/=ee;let ie=h[1]*b[2]-h[2]*b[1],me=h[2]*b[0]-h[0]*b[2],Ve=h[0]*b[1]-h[1]*b[0],he=Math.hypot(ie,me,Ve);he>1e-4?(ie/=he,me/=he,Ve/=he):(ie=1,me=0,Ve=0),C[0]=me*h[2]-Ve*h[1],C[1]=Ve*h[0]-ie*h[2],C[2]=ie*h[1]-me*h[0];let rt=K===0?ie:C[0],dt=K===0?me:C[1],st=K===0?Ve:C[2],xt=s*(.45+.85*Math.sin(te*Math.PI))*(1-.25*te);u.push(x[0]-rt*xt,x[1]-dt*xt,x[2]-st*xt,x[0]+rt*xt,x[1]+dt*xt,x[2]+st*xt),m.push(te,0,te,1),f.push(0,1),p.push(fe,fe)}v.push(...e.geo.stripIndices(n,g)),g+=(n+1)*2}}let A={...Ge(e),uHeadU:{value:0},uYaw:{value:(t.yaw??0)*qe}};A.uIntensity.value=t.intensity??2;let T=new o.Group;T.rotation.y=(t.yaw??0)*qe,a.add(T);let P=e.geo.buildGeometry({position:[u,3],uv:[m,2],aEdge:[f,1],aStrand:[p,1]},v),U=oe(e,{uniforms:A,vertex:`
        attribute float aEdge, aStrand;
        varying vec2 vUv;
        varying float vEdge, vStrand;
        void main(){
          vUv = uv;
          vEdge = aEdge;
          vStrand = aStrand;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook, uHeadU;
        varying vec2 vUv;
        varying float vEdge, vStrand;
        ${_e}
        void main(){
          float u = vUv.x;
          float head = clamp(uHeadU - vStrand * 0.08, 0.0, 1.06);
          if(u > head) discard;
          float trail = smoothstep(max(-0.1, head - 0.52), head, u);
          float headHot = exp(-pow((u - head) * 18.0, 2.0));
          float across = 1.0 - abs(vEdge - 0.5) * 2.0;
          float spine = pow(sat(across), 1.8);
          float core = exp(-pow((vEdge - 0.5) * 4.5, 2.0));
          float shimmer = 0.78 + 0.22 * sin(u * 30.0 - uTime * 16.0 + vStrand * 9.0);
          vec3 wakeCol = rampPalette(sat(trail * 0.65 + core * 0.35), uShadow, uMid, uHigh);
          vec3 col = mix(wakeCol, vec3(1.0, 0.98, 0.88) * 1.65, sat(headHot * 0.88 + core * 0.4));
          float alpha = sat((trail * spine * 0.85 + headHot * core * 1.1) * shimmer * uEnv);
          gl_FragColor = vec4(col * uIntensity, alpha);
        }
      `});a.mesh("homing-ribbons",P,U,5,T);let I=e.geo.dynamicAttribute(i,4),y=e.geo.seededArray(i,4,e.jumpRng(353)),S=e.geo.instancedPlane({count:i,attributes:{aHead:I,aSeed:[y,4]}}),z=oe(e,{uniforms:A,vertex:`
        uniform float uTime, uPhase;
        attribute vec4 aHead, aSeed;
        varying vec2 vUv;
        varying float vAct;
        ${je}
        void main(){
          vUv = uv;
          vAct = aHead.w;
          float sz = (0.34 + 0.14 * aSeed.x) * vAct;
          gl_Position = projectionMatrix * billboardMV(aHead.xyz, position.xy * sz);
        }
      `,fragment:`
        uniform vec3 uMid, uHigh;
        uniform float uTime, uEnv, uIntensity;
        varying vec2 vUv;
        varying float vAct;
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float r = length(d);
          float a = atan(d.y, d.x) + uTime * 4.0;
          float rays = pow(abs(cos(a * 2.0)), 10.0) * exp(-r * 3.0);
          float core = exp(-r * r * 7.5);
          vec3 col = mix(uHigh, vec3(1.0, 0.99, 0.92) * 1.8, sat(core * 0.85 + rays * 0.4));
          gl_FragColor = vec4(col * uIntensity, sat((core + rays * 0.7) * vAct * uEnv));
        }
      `});a.mesh("homing-heads",S,z,6,T);let F=Math.max(8,Math.round((t.sparkCount??96)*e.lodFactor)),k=e.jumpRng(359),_=new Float32Array(F*4),W=new Float32Array(F*3),V=new Float32Array(F*3),L=[0,0,0];for(let Z=0;Z<F;Z++){let O=Z%i,fe=.08+.84*k();fo(O,i,fe,r,c,d[O],L),W[Z*3]=L[0],W[Z*3+1]=L[1],W[Z*3+2]=L[2],V[Z*3]=(k()-.5)*2.4,V[Z*3+1]=.8+k()*2.2,V[Z*3+2]=(k()-.5)*2.4,_[Z*4]=fe,_[Z*4+1]=O/Math.max(1,i-1),_[Z*4+2]=.4+.6*k(),_[Z*4+3]=k()}let q=e.geo.instancedPlane({count:F,attributes:{aSeed:[_,4],aBase:[W,3],aVel:[V,3]}}),Q=oe(e,{uniforms:A,vertex:`
        uniform float uTime, uHeadU;
        attribute vec4 aSeed;
        attribute vec3 aBase, aVel;
        varying vec2 vUv;
        varying float vHeat, vTint;
        ${je}
        void main(){
          vUv = uv;
          vTint = aSeed.w;
          float birth = aSeed.x + aSeed.y * 0.08;
          float age = max(0.0, uHeadU - birth) * 2.2;
          float alive = step(birth, uHeadU);
          vec3 p = aBase + aVel * age + vec3(0.0, -4.4 * age * age, 0.0);
          vec3 vel = aVel + vec3(0.0, -8.8 * age, 0.0);
          if(p.y < 0.04){
            p.y = 0.04 + abs(0.04 - p.y) * 0.42;
            vel.y = abs(vel.y) * 0.48;
          }
          vHeat = alive * smoothstep(0.0, 0.06, age) * (1.0 - smoothstep(0.55, 1.35, age));
          float sz = (0.06 + 0.06 * aSeed.z) * alive;
          gl_Position = projectionMatrix * streakMV(p, vel, position.xy, sz * 0.55, sz * 3.8);
        }
      `,fragment:`
        uniform vec3 uMid, uHigh;
        uniform float uEnv, uIntensity;
        varying vec2 vUv;
        varying float vHeat, vTint;
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.8);
          vec3 goldCol = mix(uMid, vec3(1.0, 0.96, 0.72) * 1.4, vHeat);
          vec3 iceCol = vec3(0.52, 0.88, 1.0) * 1.35;
          vec3 col = mix(goldCol, iceCol, step(0.62, vTint));
          gl_FragColor = vec4(col * uIntensity, sat(m * vHeat * uEnv));
        }
      `});a.mesh("homing-sparks",q,Q,6,T);let j="#"+new o.Color(e.palette[2]).getHexString(),G=[0,0,0],$=new o.Vector3,H=new o.Vector3,E=new o.Vector3,X=new o.Vector3,D=new o.Vector3,Y=[0,0,0],B=new o.Vector3(0,0,1),N=new o.Vector3;return{update(Z,O={}){let fe=Ae(e,t.from,O.tScene??Z),K=Ae(e,t.to,O.tScene??Z);fe&&K&&(e.group.worldToLocal(H.fromArray(fe)),e.group.worldToLocal(E.fromArray(K)).sub(H),T.scale.z=E.length()/r,T.quaternion.setFromUnitVectors(B,E.normalize()),N.set(0,1.35,-.45*r).multiply(T.scale).applyQuaternion(T.quaternion),T.position.copy(H).sub(N));let le=Xe(Z,e,t,"once");A.uTime.value=le.t,A.uPhase.value=le.p,A.uEnv.value=le.env;let te=ae(0,.88,le.p);A.uHeadU.value=te,O.mist&&T.updateWorldMatrix(!0,!1);let ee=I.array,ie=0,me=0,Ve=0;for(let he=0;he<i;he++){let rt=he/Math.max(1,i-1)*.08,dt=ae(rt,.88+rt*.5,le.p);fo(he,i,dt,r,c,d[he],G);let st=ae(.02,.12,le.p)*(1-ae(.84,1,le.p));ee[he*4]=G[0],ee[he*4+1]=G[1],ee[he*4+2]=G[2],ee[he*4+3]=st,O.mist&&st>0&&(fo(he,i,Math.max(0,dt-.085),r,c,d[he],Y),X.fromArray(Y).applyMatrix4(T.matrixWorld),D.fromArray(G).applyMatrix4(T.matrixWorld),O.mist.trail(X,D,.49,.8*st)),ie+=G[0],me+=G[1],Ve+=G[2]}I.needsUpdate=!0,le.env>.02&&($.set(ie/i,me/i,Ve/i).multiply(T.scale).applyQuaternion(T.quaternion).add(T.position),e.group?.parent&&(e.group.updateWorldMatrix(!0,!1),e.group.localToWorld($)),e.emitLight({color:j,position:[$.x,$.y,$.z],intensity:6*le.env,distance:12}))},dispose:()=>a.dispose()}}});$e({...Oe("blk-inferno-plume"),build(e,t){if(t.breath)return wn(e,t);let a=He(e),o=e.T,i=t.plumeReach??6.5,n=t.radius??2.2,r=Math.max(3,Math.min(12,Math.round((t.flameSheets??7)*e.lodFactor))),c=Math.max(12,Math.round(28*e.lodFactor)),s=Math.max(8,Math.round(16*e.lodFactor)),l={...Ge(e),uReach:{value:i},uRadius:{value:n}};l.uIntensity.value=t.intensity??2.1;let d=new o.Group,u=(t.yaw??0)*qe,m=(t.pitch??-28)*qe,f=new o.Vector3(Math.sin(u)*Math.cos(m),Math.sin(m),Math.cos(u)*Math.cos(m)).normalize();d.position.set(0,1.6,0).addScaledVector(f,-i*.25),d.quaternion.setFromUnitVectors(new o.Vector3(0,0,1),f),a.add(d);let p=new o.CylinderGeometry(.82,.095,1,c,s,!0).rotateX(Math.PI*.5).translate(0,0,.5),v=oe(e,{uniforms:l,vertex:`
        uniform float uTime, uPhase, uReach, uRadius;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          float z = position.z;
          float surge = smoothstep(0.0, 0.24, uPhase) * (1.0 - smoothstep(0.84, 1.0, uPhase));
          float rScale = uRadius * 0.42 * (0.6 + 0.65 * z) * (1.0 + 0.14 * sin(z * 16.0 - uTime * 15.0)) * surge;
          vec3 p = vec3(position.x * rScale, position.y * rScale, z * uReach * smoothstep(0.0, 0.22, uPhase));
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uEnv, uIntensity, uSeed;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          float ndv = abs(dot(normalize(vNorm), normalize(vView)));
          float z = vUv.y;
          float n = fbm(vec2(vUv.x * 5.0, z * 7.0 - uTime * 9.5) + uSeed);
          float core = pow(sat(ndv), 0.7) * (1.0 - z * 0.45);
          float fade = 1.0 - smoothstep(0.90, 1.0, z);
          vec3 furnace = mix(uMid, vec3(1.0, 0.82, 0.42), sat(core * 0.68 + n * 0.18));
          gl_FragColor = vec4(furnace * uIntensity, sat((core * 0.62 + n * 0.22) * fade * uEnv));
        }
      `});a.mesh("inferno-furnace-core",p,v,5,d);let g=new o.CylinderGeometry(1,.22,1,c,s,!0).rotateX(Math.PI*.5).translate(0,0,.5);for(let y=0;y<r;y++){let z=.48+y/Math.max(1,r-1)*.62,F=y%2===0?1:-1,k=oe(e,{uniforms:l,side:o.FrontSide,vertex:`
          uniform float uTime, uPhase, uReach, uRadius, uSeed;
          varying vec2 vUv;
          varying vec3 vNorm, vView;
          void main(){
            vUv = uv;
            float z = position.z;
            float grow = smoothstep(0.0, 0.26, uPhase);
            float twist = z * ${(3.8*F).toFixed(2)} - uTime * ${(5.4*F).toFixed(2)} + ${(y*1.1).toFixed(2)};
            float c = cos(twist), s = sin(twist);
            float fringe = fbm(vec2(uv.x * 10.,z * 6. - uTime * 4.));
            float ripple = 0.7 + 0.68*fringe + 0.24 * sin(uv.x * 18.8495 + z * 8.0 - uTime * 11.0);
            float r = uRadius * ${z.toFixed(3)} * ripple * grow;
            vec2 xy = vec2(position.x * c - position.y * s, position.x * s + position.y * c) * r;
            vec3 p = vec3(xy.x, xy.y, z * uReach * grow);
            vNorm = normalize(normalMatrix * normal);
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            vView = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }
        `,fragment:`
          uniform vec3 uShadow, uMid, uHigh;
          uniform float uTime, uEnv, uIntensity, uLook, uSeed;
          varying vec2 vUv;
          varying vec3 vNorm, vView;
          ${_e}
          void main(){
            float z = vUv.y;
            float fres = 1.0 - abs(dot(normalize(vNorm), normalize(vView)));
            vec2 stream = vec2(vUv.x*6.0 + uTime*1.6, z*6.5-uTime*8.5) + uSeed + ${(y*2.3).toFixed(1)};
            float flow = fbm(stream);
            float n = fbm(stream*vec2(2.1,1.3)+vec2(flow*1.9,-flow*1.8))*.52+flow*.48;
            float tongue = smoothstep(0.48,0.75,n + (1.-z)*.19 + fres*.23);
            float fade = smoothstep(0.0, 0.08, z) * (1.0 - smoothstep(0.80, 1.0, z));
            float heat = sat((1.-z*.76)*.47 + n*.56 + .09*sin(28.*z-16.*uTime+n*8.));
            vec3 col = rampPalette(heat,uShadow,uMid,uHigh);
            col += uHigh * smoothstep(.66,.82,n)*1.5;
            gl_FragColor = vec4(col * uIntensity, sat(tongue * fade * ${(2.4/r).toFixed(4)} * uEnv));
          }
        `});a.mesh("inferno-shell-"+y,g,k,4+y,d)}let x=Math.max(6,Math.round((t.smokePuffs??28)*e.lodFactor)),M=e.geo.seededArray(x,4,e.jumpRng(367)),h=e.geo.instancedPlane({count:x,attributes:{aSeed:[M,4]}}),b=oe(e,{uniforms:l,blending:o.NormalBlending,vertex:`
        uniform float uTime, uPhase, uReach, uRadius;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vLife;
        varying vec4 vSeed;
        ${je}
        void main(){
          vUv = uv;
          vSeed = aSeed;
          float stagger = aSeed.x * 0.32;
          float life = sat((uPhase - stagger) / max(0.2, 1.0 - stagger));
          vLife = life;
          float z = (0.65 + 0.36 * aSeed.y) * uReach * smoothstep(0.0, 0.26, uPhase);
          float ang = aSeed.z * 6.2831853 + life * 1.4;
          float r = uRadius * (0.45 + 0.65 * aSeed.w) * (0.35 + 0.85 * life);
          vec3 p = vec3(cos(ang) * r, sin(ang) * r, z);
          float sz = uRadius * (0.42 + 0.46 * aSeed.w) * (0.42 + 0.9 * life);
          gl_Position = projectionMatrix * billboardMV(p, position.xy * sz);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uSeed;
        varying vec2 vUv;
        varying float vLife;
        varying vec4 vSeed;
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float r = length(d);
          if(r > 1.0) discard;
          float n = fbm(vUv * 4.5 + vSeed.xy * 9.0 + uSeed);
          float puff = 1.-smoothstep(0.2, 0.95, r + (n - 0.5) * 0.38);
          float rim = pow(sat(r), 1.7) * (1.0 - vLife * 0.5);
          vec3 soot = vec3(0.06, 0.055, 0.065) + vec3(0.14) * n;
          vec3 col = mix(soot, uMid * 0.76, rim * 0.28) + uHigh * pow(sat(1.0 - r), 2.5) * 0.2 * (1.0 - vLife);
          float alpha = puff * 0.76 * smoothstep(0.0, 0.14, vLife) * (1.0 - smoothstep(0.68, 1.0, vLife)) * uEnv;
          gl_FragColor = vec4(col, sat(alpha));
        }
      `});a.mesh("inferno-smoke-puffs",h,b,4+r,d);let w="#"+new o.Color(e.palette[1]).getHexString(),C=new o.Vector3,A=new o.Vector3(0,0,1),T=t.quenchAt<1?ko(e,a,d,{left:l.uMid,right:{value:new o.Color(t.quenchColor)},steam:!0}):null,P=d.position.clone(),U=f.clone(),I=new o.Vector3;return{update(y,S={}){let z=Xe(y,e,t,"once");l.uTime.value=z.t,l.uPhase.value=z.p,l.uEnv.value=z.env;let F=Ae(e,t.from,S.tScene??y),k=Ae(e,t.to,S.tScene??y);if(F?e.group.worldToLocal(d.position.fromArray(F)):d.position.copy(P),k?(e.group.worldToLocal(I.fromArray(k)),f.subVectors(I,d.position),l.uReach.value=f.length(),f.normalize()):(l.uReach.value=i,f.copy(U)),d.quaternion.setFromUnitVectors(A,f),T){let _=Qe((z.p-t.quenchAt)/(1-t.quenchAt),0,1),W=ae(.04,.79,_);l.uReach.value*=1-.14*W;let V=T(z.t,_,n*(.44+.36*W),z.env);V.position.z=l.uReach.value-.3*n}z.env>.02&&(C.copy(d.position).addScaledVector(f,l.uReach.value*.48*ae(0,.26,z.p)),e.group?.parent&&(e.group.updateWorldMatrix(!0,!1),e.group.localToWorld(C)),e.emitLight({color:w,position:[C.x,Math.max(.5,C.y),C.z],intensity:6.8*z.env,distance:13}))},dispose:()=>a.dispose()}}});$e({...Oe("blk-water-serpent"),build(e,t){let a=He(e),o=e.T,i=t.radius??2.4,n=t.coilHeight??3.2,r=t.turns??2.2,c=Math.max(24,Math.round(88*e.lodFactor)),s={...Ge(e),uRadius:{value:i},uCoilH:{value:n}};s.uIntensity.value=t.intensity??1.75;let l=new o.Group;l.rotation.y=(t.yaw??0)*qe,a.add(l);let d=new o.PlaneGeometry(2,2).rotateX(-Math.PI*.5),u=oe(e,{uniforms:s,vertex:`
        uniform float uPhase, uRadius;
        varying vec2 vUv;
        void main(){
          vUv = uv;
          float r = uRadius * (0.45 + 0.85 * smoothstep(0.0, 0.38, uPhase));
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * r, 0.04, position.z * r, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uEnv, uIntensity, uLook, uSeed;
        varying vec2 vUv;
        ${_e}
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if(r > 1.0) discard;
          float a = atan(p.y, p.x);
          float c1 = fbm(p * 4.0 + vec2(uTime * 1.4, -uTime * 1.1) + uSeed);
          float c2 = fbm(p * 4.5 - vec2(uTime * 1.2, uTime * 1.5));
          float caustic = pow(sat(1.0 - abs(c1 - c2) * 3.8), 2.4);
          float waveRing = exp(-pow((r - 0.82) * 10.0, 2.0)) + exp(-pow((r - 0.56) * 12.0, 2.0)) * 0.65;
          float foam = smoothstep(0.35, 0.9, waveRing + caustic * 0.5 + 0.15 * sin(a * 10.0 - uTime * 5.0));
          vec3 col = rampPalette(sat(caustic * 0.6 + foam * 0.55), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat((waveRing * 0.8 + caustic * 0.45) * (1.0 - smoothstep(0.86, 1.0, r)) * uEnv));
        }
      `});a.mesh("water-serpent-ring",d,u,3,l),bn(e,a,l,s,c,r);let m=Math.max(8,Math.round((t.dropletCount??84)*e.lodFactor)),f=e.geo.seededArray(m,4,e.jumpRng(373)),p=e.geo.instancedPlane({count:m,attributes:{aSeed:[f,4]}}),v=oe(e,{uniforms:s,vertex:`
        uniform float uTime, uPhase, uRadius, uCoilH;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vFade;
        ${je}
        void main(){
          vUv = uv;
          float u = fract(aSeed.x + uTime * (0.45 + 0.35 * aSeed.y));
          float a = u * ${(r*oa).toFixed(4)} + (aSeed.z - 0.5) * 1.1;
          float r = uRadius * (0.95 - 0.45 * u) * (0.85 + 0.35 * aSeed.w);
          float y = 0.12 + pow(u, 0.85) * uCoilH + (aSeed.w - 0.5) * 0.45;
          vec3 p = vec3(cos(a) * r, y, sin(a) * r);
          vec3 vel = vec3(-sin(a) * r, uCoilH * 0.5, cos(a) * r);
          vFade = sin(u * 3.14159265) * smoothstep(0.02, 0.18, uPhase);
          float sz = 0.055 + 0.06 * aSeed.y;
          gl_Position = projectionMatrix * streakMV(p, vel, position.xy, sz * 0.65, sz * 2.6);
        }
      `,fragment:`
        uniform vec3 uMid, uHigh;
        uniform float uEnv, uIntensity;
        varying vec2 vUv;
        varying float vFade;
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.8);
          vec3 col = mix(uMid, vec3(0.95, 0.99, 1.0) * 1.3, m * 0.7);
          gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
        }
      `});a.mesh("water-serpent-droplets",p,v,6,l);let g="#"+new o.Color(e.palette[1]).getHexString(),x=new o.Vector3;return{update(M){let h=Xe(M,e,t,"once");s.uTime.value=h.t,s.uPhase.value=h.p,s.uEnv.value=h.env,h.env>.02&&(x.set(0,n*.55,0),e.group?.parent&&(e.group.updateWorldMatrix(!0,!1),e.group.localToWorld(x)),e.emitLight({color:g,position:[x.x,x.y,x.z],intensity:5.2*h.env,distance:11}))},dispose:()=>a.dispose()}}});$e({...Oe("blk-twin-vortex"),build(e,t){let a=He(e),o=e.T,i=t.separation??3.6,n=t.vortexRadius??1.85,r=t.vortexDepth??3.4,c=t.leftColor||"#3888ff",s=t.rightColor||"#36f0b0",l=Math.max(12,Math.round(32*e.lodFactor)),d=Math.max(6,Math.round(14*e.lodFactor)),u={...Ge(e),uSep:{value:i},uVRad:{value:n},uVDepth:{value:r},uLeftColor:{value:new o.Color(c)},uRightColor:{value:new o.Color(s)}};u.uIntensity.value=t.intensity??1.9;let m=new o.Group;m.rotation.y=(t.yaw??0)*qe,a.add(m);let f=new o.CylinderGeometry(1,.22,1,l,d,!0).translate(0,.5,0),p=new o.CylinderGeometry(.56,.1,1,l,d,!0).translate(0,.5,0),v=new o.PlaneGeometry(2,2).rotateX(-Math.PI*.5);for(let A of[-1,1]){let T=A<0?1:-1,P=A*i*.5,U=A<0?"uLeftColor":"uRightColor",I=A<0?"left":"right",y=oe(e,{uniforms:u,vertex:`
          uniform float uTime, uPhase, uVRad, uVDepth;
          varying vec2 vUv;
          varying vec3 vNorm, vView;
          void main(){
            vUv = uv;
            float rise = smoothstep(0.0, 0.24, uPhase);
            float spin = uTime * ${(5.2*T).toFixed(2)} + uv.y * ${(5.5*T).toFixed(2)};
            float c = cos(spin), s = sin(spin);
            float rib = 1.0 + 0.14 * sin(uv.x * 37.699 + uv.y * 8.0 - uTime * 9.0);
            float r = uVRad * rib * (0.75 + 0.25 * rise);
            vec2 xz = vec2(position.x * c - position.z * s, position.x * s + position.z * c) * r;
            vec3 p = vec3(${P.toFixed(3)} + xz.x, position.y * uVDepth * rise, xz.y);
            vNorm = normalize(normalMatrix * normal);
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            vView = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }
        `,fragment:`
          uniform vec3 uLeftColor, uRightColor, uHigh;
          uniform float uTime, uEnv, uIntensity, uSeed;
          varying vec2 vUv;
          varying vec3 vNorm, vView;
          void main(){
            float fres = 1.0 - abs(dot(normalize(vNorm), normalize(vView)));
            float spiral = smoothstep(0.25, 0.92, sin(vUv.x * 25.1327 + vUv.y * 12.0 * ${T.toFixed(1)} - uTime * 11.0) * 0.5 + 0.5);
            float n = fbm(vec2(vUv.x * 6.0, vUv.y * 5.0 - uTime * 4.5) + uSeed);
            float vFade = smoothstep(0.0, 0.14, vUv.y) * (1.0 - smoothstep(0.76, 1.0, vUv.y));
            vec3 base = ${U};
            vec3 col = mix(base, vec3(0.95, 0.99, 1.0) * 1.45, sat(spiral * 0.6 + fres * 0.45));
            gl_FragColor = vec4(col * uIntensity, sat((spiral * 0.72 + n * 0.35 + fres * 0.4) * vFade * uEnv));
          }
        `});a.mesh(`twin-vortex-outer-${I}`,f,y,4,m);let S=oe(e,{uniforms:u,vertex:`
          uniform float uTime, uPhase, uVRad, uVDepth;
          varying vec2 vUv;
          void main(){
            vUv = uv;
            float rise = smoothstep(0.0, 0.2, uPhase);
            float spin = uTime * ${(8.4*T).toFixed(2)} + uv.y * ${(7.5*T).toFixed(2)};
            float c = cos(spin), s = sin(spin);
            float r = uVRad * (0.85 + 0.15 * sin(uv.y * 14.0 - uTime * 14.0));
            vec2 xz = vec2(position.x * c - position.z * s, position.x * s + position.z * c) * r;
            vec3 p = vec3(${P.toFixed(3)} + xz.x, position.y * uVDepth * 0.95 * rise, xz.y);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }
        `,fragment:`
          uniform vec3 uLeftColor, uRightColor;
          uniform float uTime, uEnv, uIntensity;
          varying vec2 vUv;
          void main(){
            float streak = pow(0.5 + 0.5 * sin(vUv.x * 18.8495 + vUv.y * 16.0 - uTime * 15.0), 2.5);
            float vFade = smoothstep(0.0, 0.15, vUv.y) * (1.0 - smoothstep(0.72, 1.0, vUv.y));
            vec3 col = mix(${U}, vec3(1.0, 0.99, 1.0) * 1.5, streak * 0.72);
            gl_FragColor = vec4(col * uIntensity, sat(streak * 0.78 * vFade * uEnv));
          }
        `});a.mesh(`twin-vortex-inner-${I}`,p,S,5,m);let z=oe(e,{uniforms:u,vertex:`
          uniform float uPhase, uVRad;
          varying vec2 vUv;
          void main(){
            vUv = uv;
            float r = uVRad * (0.65 + 0.55 * smoothstep(0.0, 0.3, uPhase));
            gl_Position = projectionMatrix * modelViewMatrix * vec4(${P.toFixed(3)} + position.x * r, 0.04, position.z * r, 1.0);
          }
        `,fragment:`
          uniform vec3 uLeftColor, uRightColor;
          uniform float uTime, uEnv, uIntensity;
          varying vec2 vUv;
          void main(){
            vec2 p = (vUv - 0.5) * 2.0;
            float r = length(p);
            if(r > 1.0) discard;
            float a = atan(p.y, p.x) + r * 6.0 * ${T.toFixed(1)} - uTime * 6.0 * ${T.toFixed(1)};
            float ring = exp(-pow((r - 0.65) * 8.0, 2.0)) * (0.6 + 0.4 * sin(a * 4.0));
            vec3 col = mix(${U}, vec3(1.0), ring * 0.45);
            gl_FragColor = vec4(col * uIntensity, sat(ring * uEnv));
          }
        `});a.mesh(`twin-vortex-base-${I}`,v,z,3,m)}let g=Math.max(8,Math.round(56*e.lodFactor)),x=e.geo.seededArray(g,4,e.jumpRng(389)),M=e.geo.instancedPlane({count:g,attributes:{aSeed:[x,4]}}),h=oe(e,{uniforms:u,vertex:`
        uniform float uTime, uPhase, uSep, uVRad, uVDepth;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vFade, vSide;
        ${je}
        void main(){
          vUv = uv;
          vSide = step(0.5, aSeed.w);
          float side = vSide > 0.5 ? 1.0 : -1.0;
          float spinSign = -side;
          float h = fract(aSeed.x + uTime * (0.45 + 0.45 * aSeed.y));
          float a = aSeed.z * 6.2831853 + uTime * 6.5 * spinSign + h * 7.0 * spinSign;
          float r = uVRad * mix(0.28, 1.15, h) * (0.75 + 0.35 * aSeed.y);
          vec3 p = vec3(side * uSep * 0.5 + cos(a) * r, 0.1 + h * uVDepth, sin(a) * r);
          vec3 vel = vec3(-sin(a) * spinSign, 0.45, cos(a) * spinSign);
          vFade = sin(h * 3.14159265) * smoothstep(0.02, 0.18, uPhase);
          float sz = 0.055 + 0.065 * aSeed.y;
          gl_Position = projectionMatrix * streakMV(p, vel, position.xy, sz * 0.55, sz * 4.2);
        }
      `,fragment:`
        uniform vec3 uLeftColor, uRightColor;
        uniform float uEnv, uIntensity;
        varying vec2 vUv;
        varying float vFade, vSide;
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.6);
          vec3 base = mix(uLeftColor, uRightColor, vSide);
          vec3 col = mix(base, vec3(0.98, 0.99, 1.0) * 1.4, m * 0.55);
          gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
        }
      `});a.mesh("twin-vortex-wisps",M,h,6,m);let b=new o.Vector3(0,1,0),w=new o.Vector3,C=new o.Vector3;return{update(A){let T=Xe(A,e,t,"once");u.uTime.value=T.t,u.uPhase.value=T.p,u.uEnv.value=T.env;let P=t.leftColor||c,U=t.rightColor||s;if(u.uLeftColor.value.set(P),u.uRightColor.value.set(U),T.env>.02){let I=(t.yaw??0)*qe;w.set(-i*.5,r*.48,0).applyAxisAngle(b,I),C.set(i*.5,r*.48,0).applyAxisAngle(b,I),e.group?.parent&&(e.group.updateWorldMatrix(!0,!1),e.group.localToWorld(w),e.group.localToWorld(C)),e.emitLight({color:P,position:[w.x,w.y,w.z],intensity:5*T.env,distance:10}),e.emitLight({color:U,position:[C.x,C.y,C.z],intensity:5*T.env,distance:10})}},dispose:()=>a.dispose()}}});var Po=Math.PI*2;function Tn(e,t,a,o,i,n){let r=1-i,c=r*r*r,s=3*r*r*i,l=3*r*i*i,d=i*i*i;return n[0]=e[0]*c+t[0]*s+a[0]*l+o[0]*d,n[1]=e[1]*c+t[1]*s+a[1]*l+o[1]*d,n[2]=e[2]*c+t[2]*s+a[2]*l+o[2]*d,n}function Vr(e){let t=e.T,a=48,o=new Uint8Array(a*a*a),i=e.jumpRng(71);for(let r=0;r<o.length;r++)o[r]=Math.floor(i()*256);let n=new t.Data3DTexture(o,a,a,a);return n.format=t.RedFormat,n.minFilter=n.magFilter=t.LinearFilter,n.wrapS=n.wrapT=n.wrapR=t.RepeatWrapping,n.unpackAlignment=1,n.needsUpdate=!0,n}var Lt=`
  uniform highp sampler3D uVolume;
  uniform float uTime,uEnv,uIntensity,uAir,uRadius,uLift,uHeat,uWake,uOpen;
  uniform float uCloudY,uCloudR,uWave,uSteam,uMist,uCore;
  uniform vec3 uShadow,uMid,uHigh;
  float field(vec3 p){return texture(uVolume,p*(1./48.)).r;}
  float vapour(vec3 p){
    return .55*field(p)+.275*field(2.17*p.yzx+7.13)
      +.125*field(4.41*p.zxy-2.6)+.05*field(p*9.3);
  }
  float bell(float v){return exp(-v*v);}
`,kr=Lt+`
  varying vec3 vSurface,vSight;
  void main(){
    vec3 n=position;
    vec3 d=n*3.9-vec3(.11,uTime*1.35,.2);
    float swell=vapour(d)-.5;
    float eddies=field(n*13.+swell*2.7-uTime*.66)-.5;
    float reach=1.+(.27*swell+.083*eddies)*(.62+.38*uAir);
    vec3 p=n*uRadius*reach;
    p.y=p.y*(.92+.08*uAir)+uLift;
    // Keep an unbroken rising column under the cap, even from a low camera.
    float stem=smoothstep(.12,.98,-n.y)*uAir;
    p.xz*=1.-.52*stem;
    p.y=mix(p.y,-.35,stem);
    vSurface=n*reach;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    vSight=vec3(dot(-mv.xyz,modelViewMatrix[0].xyz),dot(-mv.xyz,modelViewMatrix[1].xyz),dot(-mv.xyz,modelViewMatrix[2].xyz));
    gl_Position=projectionMatrix*mv;
  }
`;function Pr(e){return Lt+`
    varying vec3 vSurface,vSight;
    void main(){
      vec3 n=normalize(vSurface),eye=normalize(vSight);
      float mu=sat(dot(n,eye));
      float limb=1.-mu;
      vec3 flow=vec3(.17,-2.14,.28)*uTime;
      vec3 p=vSurface*vec3(4.4,6.1,4.4)+flow;
      float plume=vapour(p*.69);
      float curl=field(p*1.23+plume*2.8);
      vec3 shear=vec3(curl-plume,plume-.5,.49-curl);
      p+=shear*2.1;
      float grain=vapour(p*2.45-flow*1.2);
      float fissure=1.-smoothstep(.0,.075,abs(grain-.54));
      // Integrate an incandescent core behind several moving folds of soot.
      float transmittance=1.,light=0.;
      for(int i=0;i<${e};i++){
        float depth=(float(i)+.5)/${e}.;
        vec3 q=p-depth*eye*(.75+2.6*mu)+depth*shear;
        float density=.62*field(q)+.26*field(q*2.34)+.12*field(q*5.31);
        float extinction=smoothstep(.35,.68,density+limb*.09)*${(2.35/e).toFixed(4)};
        light+=transmittance*extinction*sat(.28+depth*.46+grain*.34);
        transmittance*=1.-extinction;
      }
      float source=light+transmittance;
      float roll=vapour(p*1.47+grain*1.7);
      float charred=smoothstep(.51,.76,roll*.53+curl*.24+grain*.23+.19*limb);
      float arc=bell((mu-.69+(plume-.5)*.49+(grain-.5)*.23)*8.);
      float intensity=.16+source*.68+mu*.17+(grain-.5)*.66+(plume-.5)*.49;
      intensity+=.1*fissure+.095*arc+.11*uHeat-.54*charred;
      intensity-=.036+.08*uAir+.17*limb-.066*mu;
      intensity-=uAir*smoothstep(.24,.91,-n.y)*(.21+.48*uWake);
      intensity+=.17*(1.-uAir)*(1.-smoothstep(.0,.34,n.y));
      vec3 soot=vec3(.055,.007,.004)+.19*uShadow;
      vec3 flame=mix(soot,vec3(.71,.055,.005),smoothstep(.13,.41,intensity));
      flame=mix(flame,mix(vec3(1.11,.29,.034),uMid,.21),smoothstep(.39,.64,intensity));
      flame=mix(flame,vec3(1.38,.83,.37),smoothstep(.55,.82,intensity));
      flame=mix(flame,vec3(1.96,1.6,1.26),smoothstep(.76,1.02,intensity));
      flame+=uHigh*.41*fissure*smoothstep(.52,.81,intensity);
      // Fine, intermittent discharges live only in the cooler outer rind.
      float charge=floor(uTime*12.)*.19;
      float strand=abs(field(p*.91+charge)+.18*grain-.603);
      float discharge=bell(strand*104.)*smoothstep(.22,.63,charred)*uAir;
      flame+=vec3(.39,.21,1.4)*discharge;
      float alpha=uEnv*uCore*(1.-smoothstep(.89,1.,limb)*.38);
      if(alpha<.012)discard;
      gl_FragColor=vec4(flame*clamp(uIntensity,.41,1.65),alpha);
    }
  `}var Cr=Lt+`
  varying vec2 vXZ;
  varying float vLift;
  void main(){
    vec2 xz=position.xz*uCloudR;
    float r=length(xz),k=length(position.xz);
    float rim=bell((r-uOpen-1.6)*.17);
    float n=vapour(vec3(xz*.084,uTime*.17));
    float billow=field(vec3(xz*.25,n*2.+uTime*.23));
    vLift=.64*n+.36*billow;
    float y=uCloudY-3.1*k*k+5.4*(vLift-.51)+rim*(1.9+3.1*n);
    vXZ=xz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(xz.x,y,xz.y,1.);
  }
`,Fr=Lt+`
  varying vec2 vXZ;
  varying float vLift;
  void main(){
    float r=length(vXZ);
    if(r>uCloudR)discard;
    vec2 direction=vXZ/max(.01,r);
    vec2 pushed=direction*(r-uOpen*.46);
    float ridge=bell((r-uOpen-2.)*.096);
    pushed+=vec2(-direction.y,direction.x)*ridge*(3.2+uTime*.54);
    vec3 coord=vec3(pushed*.105,uTime*.142);
    float bank=vapour(coord);
    vec3 rolling=vec3(pushed*.29,bank*2.91-uTime*.46);
    float lobe=vapour(rolling+bank*1.91);
    float fine=vapour(rolling*3.74+lobe*2.8);
    float texture0=.42*bank+.35*lobe+.23*fine;
    float cut=r-uOpen+(bank-.5)*11.+(lobe-.5)*6.8+(fine-.5)*3.1;
    float hole=mix(1.,smoothstep(-1.3,1.1,cut),smoothstep(.0,3.5,uOpen));
    float edge=1.-smoothstep(.74,1.,r/uCloudR);
    float alpha=uEnv*uMist*edge*hole;
    if(alpha<.015)discard;
    float shadow=field(rolling+vec3(direction*.59,.31)+bank*1.91);
    float shade=sat(.49+2.5*(texture0-.5)+.78*(vLift-.51)+.43*(lobe-shadow));
    vec3 sky=mix(vec3(.019,.011,.036)+.19*uShadow,vec3(.245,.19,.28),shade);
    vec3 soot=mix(vec3(.054,.012,.013),vec3(.43,.11,.041),shade);
    vec3 radiance=mix(vec3(.85,.16,.032),vec3(1.4,.74,.34),shade);
    float fire=bell(r/(uRadius+6.3))*(1.-smoothstep(.46,.69,uWake));
    float cliff=bell((cut-2.5)*.16)*smoothstep(.15,.55,uWake);
    float lining=exp(-abs(cut-.31)*.72)*smoothstep(.31,.77,texture0);
    float flame=bell((r-uWave)*.195)*uSteam;
    float rim=sat(fire+cliff*.87+flame*.65);
    vec3 col=mix(sky,soot,sat(rim*1.48+flame*.24));
    col+=radiance*(fire*(.07+.74*shade)+cliff*(.08+.61*shade)+flame*shade*.76);
    col+=uHigh*(1.07*lining+.23*bell((cut-4.)*.52)*fine)*smoothstep(.34,.61,uWake);
    col+=vec3(.16,.066,.028)*exp(-r*.027)*smoothstep(.46,.79,uWake);
    gl_FragColor=vec4(col,alpha*(.84+.16*shade));
  }
`,Ar=Lt+`
  varying vec2 vRadial;
  varying float vBand;
  void main(){
    float band=(length(position.xz)-1.)*3.;
    vec2 axis=normalize(position.xz);
    float curl=field(vec3(axis*7.,uTime*.79))-.5;
    float fold=field(vec3(axis*19.,band-uTime*.66))-.5;
    float radius=uWave*(1.+.06*curl+.028*fold)+band*min(8.,uWave*.39);
    vBand=band;
    vRadial=axis*radius;
    float crest=bell((band+.11)*2.)*(.92+1.17*curl+.72*fold);
    float height=mix(.14+.97*crest,uCloudY+1.24+2.55*crest+fold*1.2,uAir);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(vRadial.x,height,vRadial.y,1.);
  }
`,Ir=Lt+`
  varying vec2 vRadial;
  varying float vBand;
  void main(){
    vec3 sheet=vec3(vRadial*.48,vBand*2.7-uTime*1.8);
    float eddy=vapour(sheet);
    float lace=vapour(sheet*2.9+eddy*2.);
    float fold=vBand+(eddy-.5)*.51+(lace-.5)*.26;
    float pressure=bell(fold*8.)+.42*bell((fold+.27)*12.);
    float vapor=bell(fold*2.15)*smoothstep(.21,.76,.58*eddy+.42*lace);
    float alpha=uEnv*uSteam*(.86*vapor+.54*pressure*lace)*(1.-smoothstep(.68,.98,abs(vBand)));
    if(alpha<.012)discard;
    vec3 hot=mix(vec3(.44,.07,.015),vec3(1.48,.61,.23),lace);
    vec3 steam=mix(hot,vec3(1.32,.93,.58),sat(pressure*.65+vapor*.68));
    steam=mix(steam,vec3(.23,.084,.043),smoothstep(.13,.41,fold)*.84);
    gl_FragColor=vec4(steam*clamp(uIntensity,.52,1.43),alpha);
  }
`;function Ur(e,t,a){let o=e.T,i=Math.max(51,Math.round(270*e.lodFactor)),n=e.jumpRng(361),r=new Float32Array(16*i),c=new Float32Array(8*i),s=new Float32Array(12*i),l=new Uint16Array(6*i);for(let m=0;m<i;m++){let f=[m*.61803399%1,n(),n(),m%3===0?-n():n()];for(let v=0;v<4;v++)r.set(f,16*m+4*v);c.set([0,0,1,0,1,1,0,1],8*m);let p=4*m;l.set([p,p+1,p+2,p,p+2,p+3],6*m)}let d=e.geo.buildGeometry({position:[s,3],uv:[c,2],aSeed:[r,4]},l),u=oe(e,{uniforms:a,blending:o.NormalBlending,vertex:Lt+je+`
      attribute vec4 aSeed;
      varying vec2 vPosition;
      varying vec4 vState;
      void main(){
        float smoke=step(aSeed.w,0.);
        float age=fract(uTime*(.59+.47*aSeed.z)+abs(aSeed.w));
        float a=6.283185*aSeed.x+.086*age;
        float slope=mix(.03,1.42,aSeed.y*aSeed.y);
        vec3 axis=vec3(cos(a)*cos(slope),sin(slope),sin(a)*cos(slope));
        float size=uRadius*(.91+age*(.49+.41*aSeed.z));
        size=mix(size,uRadius*(1.015+.25*age),smoke);
        vec3 pos=axis*size+vec3(0.,uLift,0.);
        vec3 v=axis;
        pos.y+=age*(1.-age)*uRadius*.43;
        v.y+=.21-.48*age;
        float fade=smoothstep(.0,.13,age)*(1.-smoothstep(.52,1.,age));
        vec3 sight=normalize((modelViewMatrix*vec4(pos,1.)).xyz);
        vec3 radial=normalize((modelViewMatrix*vec4(axis,0.)).xyz);
        // Keep soft vapour on the silhouette. Near the core a billboard
        // cutting through a solid front would show an artificial straight seam.
        fade*=1.-smoke*.79*smoothstep(.49,.85,abs(dot(sight,radial)));
        float width=uRadius*mix(.0016,.0062,aSeed.z);
        float len=width*(2.+7.*aSeed.y);
        vec2 corner=uv*2.-1.;
        float scale=length(modelViewMatrix[0].xyz);
        vec4 mv=streakMV(pos,v,corner,width*scale,len*scale);
        vec4 haze=billboardMV(pos,corner*uRadius*scale*mix(.138,.38,age));
        vState=vec4(age,smoke,fade,aSeed.z);
        vPosition=corner;
        gl_Position=projectionMatrix*mix(mv,haze,smoke);
      }
    `,fragment:Lt+`
      varying vec2 vPosition;
      varying vec4 vState;
      void main(){
        float r=length(vPosition);
        if(r>1.)discard;
        float age=vState.x,alpha;
        vec3 color;
        if(vState.y>.5){
          vec3 plume=vec3(vPosition*2.,age*1.6)+vState.w*36.;
          float folds=vapour(plume);
          float detail=vapour(plume*3.4+folds*2.3);
          float density=.64*folds+.36*detail-r*.38;
          float hot=smoothstep(.26,.65,density+.07-.24*age);
          color=mix(vec3(.039,.007,.004),vec3(.84,.13,.017),hot);
          color+=uHigh*(hot*hot*.54+smoothstep(.61,.86,detail)*.1);
          alpha=smoothstep(.09,.36,density)*(1.-smoothstep(.24,1.,r))*.84;
        }else{
          float ember=smoothstep(.11,.41,vState.w);
          color=mix(vec3(.041,.009,.006),vec3(2.4,1.01,.26)+uHigh*(1.-r),ember);
          alpha=smoothstep(.0,.3,1.-r)*(.82+.18*ember);
        }
        alpha*=vState.z*uEnv*uCore;
        if(alpha<.009)discard;
        gl_FragColor=vec4(color,alpha);
      }
    `});return t.mesh("blast-ejecta",d,u,8)}$e({...Oe("blk-cloud-parting-blast"),build(e,t){let a=He(e),o=e.T,i=t.domeRadius??16,n=t.cloudRadius??95,r=t.cloudAltitude??20,c=t.partRadius??46,s=t.peakAt??.26,l=t.whiteoutPeak??.12,d=Math.max(16,Math.round(46*e.lodFactor)),u=e.lodFactor<=.2,m=Vr(e),f={...Ge(e),uVolume:{value:m},uCloudR:{value:n},uCloudY:{value:r},uAir:{value:0},uRadius:{value:0},uLift:{value:0},uHeat:{value:0},uWake:{value:0},uOpen:{value:0},uWave:{value:0},uSteam:{value:0},uMist:{value:0},uCore:{value:1}};f.uIntensity.value=t.intensity??1.35;let p=a.mesh("blast-ground-dome",new o.SphereGeometry(1,d,Math.round(d*.52),0,Po,0,Math.PI),oe(e,{uniforms:f,side:o.FrontSide,blending:o.NormalBlending,depthWrite:!0,vertex:kr,fragment:Pr(e.lodFactor>.6?4:2)}),6),v=Math.max(15,Math.round(d*.91)),g=a.mesh("blast-cloud-sea",new o.PlaneGeometry(2,2,v,v).rotateX(-Math.PI*.5),oe(e,{uniforms:f,blending:o.NormalBlending,depthWrite:!0,vertex:Cr,fragment:Fr}),5),x=u?null:a.mesh("blast-wilson-ring",new o.RingGeometry(2/3,4/3,Math.max(32,d*2),6).rotateX(-Math.PI*.5),oe(e,{uniforms:f,blending:o.NormalBlending,vertex:Ar,fragment:Ir}),7),M=u?null:Ur(e,a,f),h="#"+new o.Color(e.palette[2]).getHexString(),b=new o.Vector3;return{update(w){let{t:C,p:A,env:T}=Xe(w,e,t,"once"),P=Qe((A-s)/(1-s),0,1),U=ae(.014,.19,P),I=ae(.015,.39,P),y=Math.min(i,r*.87)*(.19+.86*Math.sqrt(ae(0,s*.84,A))),S=Math.min(13.9,i*.77)*(.34+.68*Math.sqrt(I)),z=Math.exp(-Math.pow((A-s)/.08,2));f.uTime.value=C,f.uPhase.value=A,f.uEnv.value=T,f.uAir.value=U,f.uWake.value=P,f.uHeat.value=Jt(.42+.55*z,.73+.24*I,U),f.uCore.value=1-ae(.452,.49,P),f.uRadius.value=Jt(y,S,U),f.uLift.value=U*(r+1.22+1.19*I),f.uMist.value=ae(.01,.08,P),f.uOpen.value=c*ae(.245,.88,P),f.uWave.value=Jt(y*1.12,S*.91+c*.91*ae(.046,.59,P),U),f.uSteam.value=Jt(1,ae(.046,.2,P)*(1-ae(.46,.79,P)),U),p.visible=T>.001&&f.uCore.value>.001,g.visible=T>.001&&f.uMist.value>.001&&(!u||!p.visible),x&&(x.visible=T>.001&&f.uSteam.value>.001),M&&(M.visible=p.visible),z>.03&&l>.01&&e.emitPost&&e.emitPost({whiteout:z*l,bloomSpike:z*1.4,exposureBoost:1+z*.35}),T>.02&&(b.set(0,Math.max(3,r*.65),0),e.group?.parent&&(e.group.updateWorldMatrix(!0,!1),e.group.localToWorld(b)),e.emitLight({color:h,position:[b.x,b.y,b.z],intensity:(3.2+9*z)*T,distance:Math.max(24,i*2.8)}))},dispose(){a.dispose(),m.dispose()}}}});$e({...Oe("blk-butterfly-flower"),build(e,t){let a=He(e),o=e.T,i=t.flowerScale??1,n=t.butterflyScale??1,r=t.approachHeight??.85,c=t.approachSpread??1.15,s=t.landAt??.48,l=t.flapHz??8.5,d={...Ge(e)};d.uIntensity.value=t.intensity??.95;let u=new o.Group;u.name="violet-wildflower",u.scale.setScalar(i),a.add(u);let m=oe(e,{uniforms:d,blending:o.NormalBlending,depthWrite:!0,vertex:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragment:`
        uniform float uEnv;
        varying vec2 vUv;
        void main(){
          float fold = pow(sat(1.-abs(vUv.x*2.-1.)),6.);
          vec3 col = mix(vec3(0.025,0.065,0.027),vec3(0.18,0.29,0.11),vUv.x*0.52+fold*0.42+vUv.y*0.2);
          gl_FragColor = vec4(col, sat(uEnv));
        }
      `}),f=new o.PlaneGeometry(.037,.135,4,8).translate(0,.0675,0),p=f.attributes.position;for(let E=0;E<p.count;E++){let X=p.getY(E),D=Qe(X/.135,0,1);p.setX(E,p.getX(E)*Math.sin(Math.PI*D)),p.setZ(E,.059*D*D+Math.abs(p.getX(E))*.47)}f.computeVertexNormals();for(let E=0;E<6;E++){let X=E/6*Po+.3,D=a.mesh("flower-grass-"+E,f,m,3,u);D.position.set(0,.005,0),D.rotation.set(.6+E%3*.22,X,0,"YXZ"),D.scale.setScalar(.73+E%3*.13)}let v=new o.PlaneGeometry(.048,.078,5,7),g=v.attributes.position;for(let E=0;E<g.count;E++){let X=g.getX(E),D=g.getY(E)+.039,Y=Qe(D/.078,0,1),B=Math.sin(Math.pow(Y,1.14)*Math.PI)**.65,N=.012*Math.sin(Y*Math.PI)-X*X*3.2;g.setXYZ(E,X*B*1.28,D,N)}v.computeVertexNormals();let x=oe(e,{uniforms:d,blending:o.NormalBlending,depthWrite:!0,vertex:`
        varying vec2 vUv;
        void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity;
        varying vec2 vUv;
        void main(){
          float tip = sat(vUv.y);
          float vein = pow(0.5 + 0.5 * cos((vUv.x - 0.5) * 32.0), 4.0) * 0.14;
          vec3 deepViolet = vec3(0.048, 0.012, 0.15);
          vec3 softViolet = vec3(0.30, 0.16, 0.67);
          vec3 rimLilac = vec3(0.62, 0.45, 0.89);
          vec3 col = mix(deepViolet, softViolet, sat(tip * 0.75 + vein));
          col = mix(col, rimLilac, pow(tip, 3.6) * 0.32);
          gl_FragColor = vec4(col * clamp(uIntensity, 0.55, 0.96), sat(uEnv));
        }
      `}),M=.009,h=.004,b=new o.SphereGeometry(M,14,10),w=oe(e,{uniforms:d,blending:o.NormalBlending,depthWrite:!0,vertex:"void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragment:"uniform float uEnv; void main(){ gl_FragColor = vec4(0.92, 0.78, 0.34, sat(uEnv)); }"}),C=new o.Vector3(-.027,.224,.021),A=new o.CubicBezierCurve3(new o.Vector3,new o.Vector3(.015,.093,.006),new o.Vector3(.022,.269,-.005),C);a.mesh("flower-stem",new o.TubeGeometry(A,22,.0037,8,!1),m,3,u);let T=new o.Group;T.position.copy(C),T.rotation.set(.88,-.62,.44),u.add(T);for(let E=0;E<5;E++)a.mesh("petal-"+E,v,x,4,T).rotation.set(-1.06+.09*Math.sin(E*7.2),E/5*Po+.25,0,"YXZ");let P=a.mesh("stamen",b,w,5,T);P.position.set(0,.006,0);let U=new o.Group;U.name="white-butterfly",U.scale.setScalar(n*.58),a.add(U);let I=new o.CapsuleGeometry(h,.068,4,8).rotateX(Math.PI*.5),y=oe(e,{uniforms:d,blending:o.NormalBlending,vertex:"void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragment:"uniform float uEnv; void main(){ gl_FragColor = vec4(0.77, 0.83, 0.95, sat(uEnv * 0.7)); }"});a.mesh("butterfly-body",I,y,6,U);let S=(E,X)=>{let D=new o.Shape;D.moveTo(0,.022),D.bezierCurveTo(E*.085,.095,E*.175,.068,E*.16,.002),D.bezierCurveTo(E*.145,-.028,E*.115,-.042,E*.125,-.072),D.bezierCurveTo(E*.105,-.12,E*.038,-.1,0,-.042),D.closePath();let Y=D.getPoints(10).map(Z=>new o.Vector3(Z.x,0,-Z.y)),B=new o.CatmullRomCurve3(Y);a.mesh("wing-contour",new o.TubeGeometry(B,38,.0016,4,!1),y,7,X);let N=new o.ShapeGeometry(D,12);return N.rotateX(-Math.PI*.5),N},z=oe(e,{uniforms:d,vertex:`
        varying vec2 vLocal;
        void main(){
          vLocal = position.xz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragment:`
        uniform float uEnv, uIntensity;
        varying vec2 vLocal;
        void main(){
          float rx = abs(vLocal.x) / 0.165;
          float ry = (vLocal.y + 0.045) / 0.145;
          float r = length(vec2(rx, ry * 0.82));
          float ang = atan(vLocal.y, abs(vLocal.x) + 0.004);
          float radialVein = pow(sat(0.5 + 0.5 * sin(ang * 16.0 + r * 4.2)), 17.0);
          float crossVein = pow(sat(0.5 + 0.5 * cos(r * 18.0 + sin(ang*8.))), 15.0) * 0.68;
          float filigree = sat((radialVein + crossVein) * smoothstep(0.02, 0.45, r));
          vec3 col = vec3(0.71, 0.76, 0.96) * uIntensity;
          float alpha = sat((0.14 + filigree * 0.64) * uEnv);
          if(alpha < 0.015) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `}),F=new o.Group;F.name="butterfly-wing-L",U.add(F);let k=new o.Group;k.name="butterfly-wing-R",U.add(k),a.mesh("wing-mesh-L",S(1,F),z,7,F),a.mesh("wing-mesh-R",S(-1,k),z,7,k);let _=new o.Vector3,W=new o.Vector3,V=new o.Quaternion,L=new o.Quaternion().setFromAxisAngle(new o.Vector3(0,1,0),1.33),q=[-c*.48,C.y*i+r*.38,.08],Q=[-c*.29,C.y*i+r*.074,-.07],j=[0,0,0],G=[0,0,0],$=[0,0,0],H=[0,0,0];return{update(E,X={}){let D=Xe(E,e,t,"once");d.uTime.value=D.t,d.uPhase.value=D.p,d.uEnv.value=X.actor?ae(0,.06,D.p):D.env;let Y=Math.max(0,D.p-s)*D.dur;u.rotation.z=Math.sin(D.t*1.6)*.028+.028*Math.sin(Y*12)*Math.exp(-5*Y),u.rotation.x=Math.cos(D.t*1.3)*.02,V.multiplyQuaternions(u.quaternion,T.quaternion),W.set(0,1,0).applyQuaternion(V),_.copy(P.position).applyQuaternion(T.quaternion).add(C).multiplyScalar(i).applyQuaternion(u.quaternion).addScaledVector(W,M*i+h*U.scale.y),_.toArray(G),j[0]=G[0]-c*.09,j[1]=G[1]+r*.17,j[2]=G[2]+c*.095;let B=ae(.06,s,D.p);Tn(q,Q,j,G,B,$);let N=ae(s*.72,s,D.p),Z=Math.sin(D.t*l*1.4)*.014*(1-N);U.position.set($[0],$[1]+Z,$[2]),Tn(q,Q,j,G,Math.min(1,B+.025),H),U.rotation.set(.22,Math.atan2(H[0]-$[0],H[2]-$[2]),Math.sin(D.p*10)*.15),U.quaternion.slerp(V.multiply(L),N);let O=.15+Math.sin(D.t*Po*l)*.92,fe=.96+.32*ae(0,.6,Y)+.055*Math.sin(Y*5.5)*Math.exp(-Y*.68),K=Jt(O,fe,N);F.rotation.z=K,k.rotation.z=-K},dispose:()=>a.dispose()}}});import*as Fe from"three";import*as Ke from"three";function Sn(e){for(let{i:t,defense:a}of e.enemies){if(!Qt(a))continue;let o=e.events.filter(n=>n.target===t&&!n.groupWard).sort((n,r)=>n.contact-r.contact||n.id-r.id),i=a==="fracture"?o.length:To(e.config.power)?1:2;for(let[n,r]of o.entries())n<i?(r.defense="ward",r.barrier={mode:a,damage:(n+1)/i,breaks:n+1===i}):(r.defense="hit",delete r.barrier)}return e}function Rr(e,t,a,o){let i=Me(t,174),n=[],r=12,c=Array.from({length:11},(u,m)=>({angle:(m+i()*.52)*Math.PI*2/11,x:0,y:0}));for(let u=0;u<r;u++)for(let m of c){let{x:f,y:p,angle:v}=m,g=v+(i()-.5)*.24,x=(u+1)/r*a,M=Math.cos(g)*x,h=Math.sin(g)*x,b=.014*(1-u/r*.86),w=Math.sin(v)*b,C=Math.cos(v)*b;n.push(f-w,p+C,0,f+w,p-C,0,M+w,h-C,0,f-w,p+C,0,M+w,h-C,0,M-w,h+C,0),m.x=M,m.y=h}let s=new Ke.BufferGeometry;s.setAttribute("position",new Ke.Float32BufferAttribute(n,3));let l=new Ke.MeshBasicMaterial({color:o,transparent:!0,side:Ke.DoubleSide,depthWrite:!1,blending:Ke.AdditiveBlending,forceSinglePass:!0}),d=new Ke.Mesh(s,l);return d.name="Barrier fissures",d.renderOrder=5,e.add(d),{update(u,m){let f=Math.floor(r*Math.sqrt(u))*c.length*6;s.setDrawRange(0,f),d.visible=f>0&&m>0,l.opacity=m},dispose(){d.removeFromParent(),s.dispose(),l.dispose()}}}var _r=new Ke.Vector3(0,0,1);function aa(e,t){let a=e[0],o=e.at(-1),i=Math.max(t,a.contact-.54),n=o.barrier.breaks?o.contact+o.hold:1/0,r=Math.min(.26,a.contact-i),c=a.barrier.mode==="shatter"?1.32:1.16;return{start:i,breach:n,radius:c,riseAt:s=>s>=a.contact?1:R((s-i)/Math.max(1e-4,r))}}function Er(e,t,a,o,i){let n=a[0],r=a.at(-1),c=n.barrier.mode==="shatter",{breach:s,radius:l,riseAt:d}=aa(a,o),u=new Ke.Group;u.name="Barrier "+n.barrier.mode+" "+(t.enemy.i+1),e.add(u);let m=c?["#6d3112","#ffad35","#fff2ab"]:["#122885","#159bed","#afffff"],f="blk-hex-barrier",p=.16,v=.44,g=Mo({group:u,duration:1,palette:m,seed:n.seed,lod:i.compact?2:0}),x=Ua(f)(g,{...Aa(f),radius:l,shape:c?"wall":"single",intensity:1.12,stress:1,breach:r.barrier.breaks,impactAt:p,breachAt:v,count:1,spread:0}),M=u.getObjectByName("hex-barrier"),h=M.material.uniforms;t.reactionPanel={root:u,panel:M,radius:l};let b=u.getObjectByName("hex-breach-shards");b?.geometry.scale(2.15,1.85,1);let w=i.type==="slash"?null:Rr(u,n.seed,l*.81,m[2]),C=new Ke.Color(m[1]),A=new Ke.Color(c?"#ff5429":"#bb69ff"),T=t.events.find(y=>y.defense==="hit"),P=Math.min(s+.097,T?.contact??1/0);function U(y){let S=y-s,z=d(y);u.visible=z>0&&S<.72,u.position.copy(S>=0?r.end:t.ward),u.quaternion.setFromUnitVectors(_r,S>=0?r.barrier.normal:t.front);let F=a.findLastIndex(q=>q.contact<=y),k=a[F],_=k?y-k.contact:0,W=a[F-1]?.barrier.damage??0,V=k?W+(k.barrier.damage-W)*R(_/Math.max(.115,k.hold)):0,L=k?p+.05*R(_/.16)+Math.max(0,_-k.hold)*.82:.1*z;x.update(L),h.uTime.value=y,h.uPhase.value=S>=0?Math.min(1,v+S*.78):k?p+(v-p-.022)*V:.1*z,h.uEnv.value=z*(1-R((S-.52)/.2)),h.uMid.value.copy(C).lerp(A,V*.82),M.visible=y<P,b&&(b.visible=S>=0&&S<.67),w?.update(S>=0?1:V,M.visible?(1-R(S/.09))*.94:0)}function I(){delete t.reactionPanel,w?.dispose(),x.dispose(),u.removeFromParent()}return{update:U,dispose:I}}function zn(e,t,a){let o=[];for(let{i:n,defense:r}of t.enemies){if(!Qt(r))continue;let c=a.opponents[n],s=c.events.filter(l=>l.barrier);s.length&&o.push(Er(e,c,s,t.groupWard?.breach??0,t.config))}let i=n=>{for(let r of o)r.update(n)};return i.dispose=()=>{for(let n of o)n.dispose();o.length=0},i}import*as ne from"three";var Lr={special:{angelic:68},slash:{chain:19,rise:26,plunge:35,drive:22},wave:{direct:24,sway:21,spiral:29,furrows:14},beam:{channel:36,pulse:42,vortex:54,sweep:24,pillar:62},meteor:{fall:70,comet:84,cataclysm:100},lightning:{arc:32,chain:28,thunder:43,cloud:38,urchin:34,tempest:46},orb:{direct:22,lob:29,spiral:33,detonate:51,supernova:78,orchard:37},volley:{crown:8,fan:7,rain:9},bow:{direct:15,lob:19,spiral:22},crossbow:{direct:18,pierce:32,burst:9}},Wr={quick:.75,normal:1,heavy:1.5,ultimate:2.4};function na(e,t={}){let a=Lr[e.type],o=t.variant??e.variant,i=a[o]??Object.values(a)[0],n=Wr[e.power]??1;if(e.type==="lightning"&&o==="chain"&&(n*=.84**(t.index??0)),t.secondary){let r=(t.flight??0)*12,c=Math.min(1,r/Math.max(.001,t.blastRadius??1));n*=.85*(1-.64*c)}return Math.max(1,Math.round(i*n))}function Vn(e){for(let t of e.events){let a=t.groupWard||t.barrier||t.defense==="guard"||t.defense==="ward";t.rawDamage=na(e.config,t),t.absorbed=a?t.rawDamage:0,t.damage=a||t.defense==="evade"?0:t.rawDamage}return e}var kn=(e,t)=>e.contact-t.contact||e.id-t.id;function Pn(e){let{protector:t,fortitude:a=12,type:o}=e.config;if(!e.enemies[t-1])return e;let i=e.enemies.map(v=>new ne.Vector3().fromArray(v.home)),n=new ne.Box3().setFromPoints(i).getCenter(new ne.Vector3),r=Math.max(...i.map(v=>v.distanceTo(n))),c=Math.hypot(r+.79,2.24),s=e.config.wardHp??240,l=e.config.durability==="hp",d=e.groupWard={center:n,radius:c,caster:t-1,start:0,breach:1/0,fortitude:a,hp:s},u=o==="meteor",m=e.events.filter(v=>!v.secondary&&(!u||!v.index)).sort(kn),f=0,p=new Set;for(let v of m){f+=l?na(e.config,v):1;let g=Math.min(1,f/(l?s:a)),x=g>=1;v.blastRadius&&p.add(v.beat),x&&(d.breach=v.contact+(o==="beam"?v.hold:0));let M=u?e.events.filter(h=>h.beat===v.beat):[v];for(let h of M)h.defense="ward",h.groupWard={primary:h===v,damage:g,breaks:x},delete h.barrier;if(x)break}return p.size&&(e.events=e.events.filter(v=>!v.secondary||!p.has(v.beat))),e}function ia(e,t,a){let{center:o,radius:i}=e.groupWard,{type:n,variant:r}=e.config,c=new ne.Vector3().fromArray(e.enemies[t.target].home);if(n==="meteor")return o.clone().add(new ne.Vector3(0,i,0));if(["thunder","pillar","cloud"].includes(r)||n==="volley"&&r==="rain")return c.y=o.y+Math.sqrt(i*i-c.distanceToSquared(o)),c;c.y+=1.13;let s=a.isVector3?a.clone():new ne.Vector3().fromArray(a);s.sub(c),s.lengthSq()<1e-8&&s.set(-1,0,0),s.normalize();let l=c.clone().sub(o),d=l.dot(s);return c.addScaledVector(s,Math.sqrt(d*d+i*i-l.lengthSq())-d),c.y<o.y+.08&&c.sub(o).setY(0).setLength(Math.sqrt(i*i-.08*.08)).setY(.08).add(o),c}function Br(e){let t=new ne.IcosahedronGeometry(e,6),a=t.attributes.position,o=new Map,i=[],n=[],r=new ne.Vector3,c=new ne.Vector3;for(let l=0;l<a.count;l+=3){let d=[0,1,2].map(m=>new ne.Vector3().fromBufferAttribute(a,l+m)),u=new ne.Vector3().add(d[0]).add(d[1]).add(d[2]).setLength(e);for(let m of d){let f=m.toArray().map(p=>Math.round(p*1e4)).join(",");o.has(f)||o.set(f,{point:m,neighbors:[]}),o.get(f).neighbors.push(u)}}t.dispose();for(let{point:l,neighbors:d}of o.values()){if(l.y<-.23*e)continue;r.crossVectors(l,d[0]).normalize(),c.crossVectors(l,r).normalize();let u=m=>Math.atan2(m.dot(c),m.dot(r));d.sort((m,f)=>u(m)-u(f));for(let[m,f]of d.entries())i.push(...l,...f,...d[(m+1)%d.length]),n.push(...l,...l,...l)}let s=new ne.BufferGeometry;return s.setAttribute("position",new ne.Float32BufferAttribute(i,3)),s.setAttribute("hub",new ne.Float32BufferAttribute(n,3)),s}var Cn=`
  uniform float fraction,radius;
  uniform vec3 hole,ports[${Kt}];
  float removal(vec3 p){
    if(fraction<0.)return 0.;
    float reach=.22+fraction*3.48;
    float gap=distance(p,hole)/radius-reach;
    for(int i=0;i<${Kt};i++)gap=min(gap,distance(p,ports[i])/radius-.16);
    return 1.-smoothstep(-.035,.035,gap);
  }
`;function qr(e,t,a,o,i){let n=["hex","glass","prism","tide"].indexOf(a),r;a==="hex"?r=Br(o):a==="prism"?r=new ne.IcosahedronGeometry(o,4):r=new ne.SphereGeometry(o,a==="tide"?96:64,a==="tide"?44:28,0,Math.PI*2,0,Math.PI/2);let c=oe(e,{uniforms:i,vertex:`
      uniform float clock;
      uniform vec4 strikes[4];
      varying vec3 local,normalView,toEye,bary;
      varying float stage,crest;
      ${n===0?"attribute vec3 hub;":""}
      void main(){
        vec3 p=position;
        int k=gl_VertexID%3;
        bary=k==0?vec3(1.,0.,0.):k==1?vec3(0.,1.,0.):vec3(0.,0.,1.);
        vec3 cell=${n===0?"hub":"position"};
        stage=0.;
        for(int i=0;i<4;i++){
          float d=distance(cell,strikes[i].xyz);
          float dt=strikes[i].w-floor(d*2.15)*.058;
          stage=max(stage,step(0.,dt)*exp(-dt*5.2-.17*d));
        }
        crest=0.;
        ${n===3?`
          crest=sin(p.y*8.-clock*4.+sin(p.x*3.+clock))*cos(p.z*3.+clock*2.);
          crest+=.46*sin(p.x*9.+clock*4.)*cos(p.z*7.-clock*3.);
          p+=normalize(p)*(.064*crest+.076*stage);
        `:""}
        ${n===0?"p+=normalize(p)*stage*.047;":""}
        local=p;
        normalView=normalMatrix*normalize(p);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        toEye=-mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,fragment:`
      uniform vec3 mid,high,low;
      uniform float clock,gain,damage;
      varying vec3 local,normalView,toEye,bary;
      varying float stage,crest;
      ${Cn}
      void main(){
        if(local.y<0.)discard;
        vec3 n=normalize(normalView),v=normalize(toEye);
        float fres=pow(1.-abs(dot(n,v)),2.65);
        float base=exp(-local.y*28.);
        float pulse=stage*stage;
        float e=min(bary.x,min(bary.y,bary.z));
        float seam=1.-smoothstep(.004,.012+fwidth(e),e);
        float light=0.;
        vec3 color=mix(mid,high,fres);
        #if ${n} == 0
          float edge=1.-smoothstep(.008,.015+fwidth(bary.x),bary.x);
          light=.018+edge*(.29+stage)+.16*fres+stage*.38;
          color+=high*(.21+stage*.74)+vec3(.39)*pulse;
        #elif ${n} == 1
          float reflection=abs(n.y+.24*n.x+.095*sin(clock*.46));
          float band=exp(-abs(reflection-.45)*32.)+.35*exp(-abs(reflection-.5)*68.);
          light=.031+.47*fres+.089*band+.16*pulse;
          color=mix(mid,high,.46+.38*band)+fres*.48;
        #elif ${n} == 2
          vec3 facet=normalize(cross(dFdx(toEye),dFdy(toEye)));
          float gleam=pow(abs(dot(facet,normalize(vec3(cos(clock),.6,sin(clock))))),16.);
          vec3 spectrum=.52+.48*cos(facet.y*18.+facet.x*12.+clock+vec3(2.,0.,-2.));
          color=mix(high,spectrum,.67)+gleam*.64;
          light=.068+seam*.39+gleam*.29+stage*.48;
        #else
          float foam=smoothstep(.72,1.26,crest+stage*.35);
          float caustic=fbm(local.xz*4.+vec2(local.y,clock*.85));
          color=mix(mid,high,foam+caustic*.33);
          light=.06+foam*.6+fres*.24+stage*.21+caustic*caustic*.24;
        #endif
        gl_FragColor=vec4(color,sat(light+base*.63)*gain*(1.-removal(local)));
      }`});return t.mesh("Ward "+a,r,c,4)}function Gr(e,t,a,o,i){let{center:n,radius:r}=a,c=new ne.IcosahedronGeometry(r,7),s=c.attributes.position,l=new Float32Array(s.count*4),d=new Float32Array(s.count),u=Me(e.seed,901),m=new ne.Vector3,f=new ne.Vector3;for(let v=0;v<s.count;v+=3){m.set(0,0,0);for(let M=0;M<3;M++)m.add(f.fromBufferAttribute(s,v+M));m.multiplyScalar(1/3);let g=u(),x=1e5;for(let M of o){let h=m.distanceTo(f.subVectors(M.end,n));if(!(h>r*(.21+M.groupWard.damage*.93)*(.54+g*.78))){x=M.contact+.085*h+.048*g;break}}for(let M=v;M<v+3;M++)m.toArray(l,M*4),l[M*4+3]=g,d[M]=x}c.setAttribute("tile",new ne.BufferAttribute(l,4)),c.setAttribute("crackAt",new ne.BufferAttribute(d,1));let p=oe(e,{uniforms:i,vertex:`
      uniform float clock,after,radius,fraction;
      uniform vec3 hole;
      attribute vec4 tile;
      attribute float crackAt;
      varying vec3 rim,local;
      varying float stress,seed,y,split;
      void main(){
        seed=tile.w;
        stress=smoothstep(crackAt,crackAt+.095,clock);
        local=position;
        int k=gl_VertexID%3;
        rim=k==0?vec3(1.,0.,0.):k==1?vec3(0.,1.,0.):vec3(0.,0.,1.);
        float delay=max(.0,distance(tile.xyz,hole)/radius-.22)*.28;
        split=fraction-delay-seed*.027;
        float u=max(0.,split)*1.15;
        vec3 axis=normalize(vec3(.4-seed,.64,sin(seed*52.)));
        float a=u*(5.+11.*seed);
        vec3 q=position-tile.xyz;
        q=q*cos(a)+cross(axis,q)*sin(a)+axis*dot(axis,q)*(1.-cos(a));
        float contract=smoothstep(.0,.44+seed*.28,u);
        vec3 p=tile.xyz+q*(1.-contract);
        p+=axis*dot(axis,q)*(.55-seed)*smoothstep(.0,.12,u)*(1.-contract);
        p+=normalize(tile.xyz)*u*(1.1+4.*seed);
        p.y+=u*(seed*1.4-5.8*u);
        y=p.y;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragment:`
      uniform vec4 strikes[4];
      uniform vec3 tap;
      uniform float clock,damage,after,gain;
      uniform vec3 mid,high;
      uniform float isGlass,isTide;
      varying float stress,seed,y,split;
      varying vec3 rim,local;
      void main(){
        if(y<0.||local.y<0.)discard;
        float nearEdge=min(rim.x,min(rim.y,rim.z));
        float edge=1.-smoothstep(.008,.015+fwidth(nearEdge),nearEdge);
        float vein=seed<.33?rim.x:seed<.66?rim.y:rim.z;
        float warp=.018*sin(local.x*33.+local.y*27.-local.z*19.);
        float cut=1.-smoothstep(.005,.023+fwidth(vein),abs(vein-.029+warp));
        float impulse=0.;
        for(int i=0;i<4;i++){
          float age=strikes[i].w;
          float d=distance(strikes[i].xyz,local);
          float arc=exp(-abs(d-age*4.4)*14.);
          impulse+=(arc+exp(-d*2.7)*1.5)*(1.-smoothstep(0.,.61,age));
        }
        float pulse=.55+.45*sin(clock*12.+seed*21.);
        float snap=smoothstep(-.012,.045,split);
        float scars=stress*(.5+.54*pulse)*(1.-snap)*(1.-isGlass-isTide);
        float beacon=exp(-4.3*distance(tap,local));
        float energy=cut*scars+impulse*(.49+.36*edge)+beacon*(1.+pulse)+snap*edge*(.23+seed*.45);
        float alpha=energy+.035*stress+snap*(.08+seed*.36+edge*.11);
        vec3 hue=mix(mix(mid,high,.46),vec3(1.,.26,.08),smoothstep(.54,1.,damage)*(1.-isGlass-isTide));
        if(isTide>.5){
          float bead=1.-smoothstep(.05,.46,length(rim-vec3(.333)));
          alpha=mix(alpha,bead*(.27+.54*seed),snap);
          energy=impulse+bead*.51*snap;
        }
        vec3 col=hue*(.57+.54*seed)+energy*.57+vec3(.2,.6,.4)*beacon;
        gl_FragColor=vec4(col,sat(alpha)*gain);
      }`});return t.mesh("Ward fractures",c,p,6)}function Hr(e,t,a,o,i){let{center:n,radius:r}=i,c=[],s=[],l=[],d=[],u=new ne.Vector3(0,1,0),m=new ne.Vector3;function f(M,h,b,w,C){if(!(M.y<0&&h.y<0)){m.crossVectors(M,h).setLength(C*1.72);for(let[A,T]of[[M,1],[M,-1],[h,1],[M,-1],[h,-1],[h,1]])c.push(A.x+T*m.x,A.y+T*m.y,A.z+T*m.z),s.push(A===M?b:w,T)}}for(let M of o){let y=function(S,z,F){let k=z.clone().addScaledVector(S,-z.dot(S)/(r*r)).normalize();return S.clone().multiplyScalar(Math.cos(F)).addScaledVector(k,r*Math.sin(F))},h=Me(M.seed,879),b=M.groupWard.damage,w=M.end.clone().sub(n),C=w.clone().normalize(),A=new ne.Vector3().crossVectors(C,Math.abs(C.y)>.96?new ne.Vector3(1,0,0):u).normalize(),T=new ne.Vector3().crossVectors(C,A),P=Math.max(4,Math.round((8+b*3)/Math.sqrt(1+o.length*.068))),U=h()*6.28,I=[];for(let S=0;S<P;S++){let z=U+(S+.32*h())*Math.PI*2/P,F=A.clone().multiplyScalar(Math.cos(z)).addScaledVector(T,Math.sin(z)),k=new ne.Vector3().crossVectors(C,F),_=(.46+b*1.1)*(.61+.49*h()),W=(.47+.63*h())*(.73+.33*b),V=[w],L=[M.contact];for(let q=1;q<=16;q++){let Q=q/16,j=(h()-.5)*(.53+.33*Q),G=y(V[q-1],F.clone().addScaledVector(k,j),_/16),$=M.contact+W*Q**1.25;if(f(V[q-1],G,L[q-1],$,r*(.0038-.0025*Q)),V.push(G),L.push($),q===4||q===9||q===13){let H=F.clone().addScaledVector(k,(h()>.5?1:-1)*(.56+h())),E=G;for(let X=1;X<=5;X++){let D=y(E,H.clone().addScaledVector(F,h()-.5),_*.043);f(E,D,$+(X-1)*.056,$+X*.056,r*.00172),E=D}}q%4===0&&G.y>0&&(l.push(...G),d.push($,h(),h()))}I.push({nodes:V,times:L})}for(let[S,z]of I.entries()){let F=I[(S+1)%P];for(let k of[2,5,8]){if(k>2&&h()>.58)continue;let _=z.nodes[k],W=F.nodes[k+(h()>.5?1:0)],V=Math.max(z.times[k],F.times[k]),L=_.clone().lerp(W,.37+.24*h()).lerp(w,.12).setLength(r);f(_,L,V,V+.08,r*.0024),f(L,W,V+.08,V+.16,r*.002)}}}let p=new ne.BufferGeometry;p.setAttribute("position",new ne.Float32BufferAttribute(c,3)),p.setAttribute("growth",new ne.Float32BufferAttribute(s,2));let v=oe(e,{uniforms:a,vertex:`
      attribute vec2 growth;
      varying vec2 mark;
      varying vec3 local;
      void main(){
        mark=growth;
        local=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragment:`
      varying vec2 mark;
      varying vec3 local;
      uniform float clock,gain,damage;
      uniform vec3 high,mid;
      ${Cn}
      void main(){
        float age=clock-mark.x;
        if(age<0.||local.y<0.)discard;
        float tip=exp(-age*8.);
        float glint=.5+.5*cos(age*4.+local.y*6.);
        float shine=.4+.26*glint+.35*tip+.12*damage;
        vec3 col=mix(high,mid,abs(mark.y)*.45)+.73*tip;
        gl_FragColor=vec4(col,shine*gain*(1.-removal(local)));
      }`});t.mesh("Glass fracture branches",p,v,7);let g=e.geo.instancedFrom(new ne.OctahedronGeometry(1),l.length/3,{anchor:[l,3],launch:[d,3]}),x=oe(e,{uniforms:a,vertex:`
      attribute vec3 anchor,launch;
      uniform float clock;
      varying float flash;
      void main(){
        float t=clamp(clock-launch.x,0.,.61);
        float spin=launch.y*6.28+t*(14.+launch.z*29.);
        flash=step(.001,t)*(1.-smoothstep(.15,.61,t));
        vec3 q=position*vec3(.024,.055+.086*launch.y,.02)*flash;
        q.xy=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*q.xy;
        vec3 p=anchor+normalize(anchor)*t*(.55+1.6*launch.z)+q;
        p.y+=t*(1.6*launch.y-4.9*t);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragment:`
      uniform vec3 high;
      uniform float gain;
      varying float flash;
      void main(){gl_FragColor=vec4(high+.34,flash*gain);}
    `});t.mesh("Glass chips",g,x,8)}function jr(e,t,a){let o=t.mesh("Ward focus",new ne.OctahedronGeometry(.15),new ne.MeshBasicMaterial({color:e.palette[2],transparent:!0,blending:ne.AdditiveBlending,depthWrite:!1}),8),i=oe(e,{uniforms:a,vertex:`
      uniform float clock,damage;
      uniform vec3 hand,tap;
      varying vec2 coord;
      void main(){
        coord=uv;
        float v=uv.y,spread=sin(v*3.141593);
        vec3 p=mix(hand,tap,v);
        vec2 jitter=vec2(hash(vec2(v,floor(clock*17.))),hash(vec2(v,floor(clock*17.)+8.)))-.5;
        p.xz+=spread*(jitter*(.14+.24*damage)+.13*vec2(sin(v*8.+clock*3.),cos(v*9.+clock*3.)));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec2 dir=normalize((mat3(modelViewMatrix)*(tap-hand)).xy+vec2(.0001));
        mv.xy+=vec2(dir.y,-dir.x)*position.x*.23;
        gl_Position=projectionMatrix*mv;
      }`,fragment:`
      uniform float clock,gain;
      uniform vec3 high;
      varying vec2 coord;
      void main(){
        float edge=abs(coord.x-.5)*2.;
        float core=exp(-edge*8.);
        float pulse=pow(.5+.5*cos(17.*coord.y-17.*clock),4.);
        float light=core+.3*(1.-edge)*(1.+pulse);
        gl_FragColor=vec4(high+core,light*gain);
      }`}),n=t.mesh("Ward feed",new ne.PlaneGeometry(1,1,1,38),i,7);return(r,c,s)=>{n.visible=o.visible=c<0,o.position.copy(a.hand.value),o.rotation.set(r*3,r*2,0),o.material.opacity=s}}var Co=(e,t)=>R((t-e.start)/.26);function Fn(e,t,a){let o=t.groupWard;if(!o){let b=()=>{};return b.dispose=()=>{},b}let{center:i,radius:n,caster:r,breach:c}=o,s=a.opponents[r],l=t.events.filter(b=>b.groupWard?.primary).sort(kn),d=new ne.Group;d.name="Formation ward",d.position.copy(i),e.add(d);let u=t.config.shell??"hex",m=(t.config.fractureMs??1600)/1e3,f=t.wardPalette?.length>=3?t.wardPalette:["#112875","#149aae","#87fff0"],p=Mo({group:d,duration:m,seed:t.config.seed,palette:f}),v=He(p),g=Array.from({length:Kt},()=>new ne.Vector3(0,-n*4,0));for(let b of t.events)!b.groupWard&&b.launch<c+m&&b.contact>c&&g[b.target].copy(ia(t,b,b.origin)).sub(i);let x={clock:{value:0},damage:{value:0},after:{value:0},gain:{value:0},fraction:{value:-1},radius:{value:n},ports:{value:g},hole:{value:l.at(-1)?.end.clone().sub(i)??new ne.Vector3},low:{value:new ne.Color(f[0])},mid:{value:new ne.Color(f[1])},high:{value:new ne.Color(f[2])},isGlass:{value:+(u==="glass")},isTide:{value:+(u==="tide")},hand:{value:new ne.Vector3},tap:{value:new ne.Vector3},strikes:{value:Array.from({length:4},()=>new ne.Vector4)}};qr(p,v,u,n,x),u==="glass"&&Hr(p,v,x,l,o),Gr(p,v,o,l,x);let M=jr(p,v,x);function h(b){let w=b-c,C=Co(o,b),A=l.findLastIndex(I=>I.contact<=b),T=l[A]?.groupWard.damage??0,P=C*(1-R((w/m-.64)/.36));d.visible=P>0,x.fraction.value=Math.max(-1,w/m),x.clock.value=b,x.damage.value=T,x.gain.value=P,x.after.value=Math.max(-1,w);let U=x.hand.value.copy(s.point("hand_R")).sub(i);x.tap.value.copy(U).multiplyScalar(.52).setY(n).setLength(n);for(let[I,y]of x.strikes.value.entries()){let S=l[A-I];if(!S){y.set(0,0,0,2);continue}let z=b-S.contact;y.set(S.end.x-i.x,S.end.y-i.y,S.end.z-i.z,Math.min(z,.14)+Math.max(0,z-Math.max(.14,S.hold)))}M(b,w,P)}return h.dispose=()=>{v.dispose(),d.removeFromParent()},h}import*as ue from"three";import*as kt from"three";/*! nixie-fx 0.1.25 | (c) 2026 Avetis Zakharyan | MIT, see nixie-fx.LICENSE.txt */function Ee(e,t,a){return{mode:"constant",value:e,min:e,max:e,curve:[{x:0,y:e},{x:1,y:e}],curveB:[{x:0,y:e},{x:1,y:e}],editorMin:t,editorMax:a}}function At(e,t,a,o){return{mode:"curve",value:e,min:Math.min(e,t),max:Math.max(e,t),curve:[{x:0,y:e},{x:1,y:t}],curveB:[{x:0,y:e},{x:1,y:t}],editorMin:a,editorMax:o}}function ra(e,t){return{mode:"blend",colorStops:[{position:0,color:[e[0],e[1],e[2]]},{position:1,color:[t[0],t[1],t[2]]}],alphaStops:[{position:0,alpha:e[3]},{position:1,alpha:t[3]}]}}var qn=["velocity","velocityOverLifetime","limitVelocityOverLifetime","inheritVelocity","color","size","rotation","lifetimeByEmitterSpeed","forceOverLifetime","colorBySpeed","sizeBySpeed","rotationBySpeed","externalForces","noise","collision","triggers","subEmitters","textureSheetAnimation","lights","trails","customData"],Dr={velocity:"full",velocityOverLifetime:"full",limitVelocityOverLifetime:"partial",inheritVelocity:"partial",color:"full",size:"full",rotation:"full",lifetimeByEmitterSpeed:"full",forceOverLifetime:"partial",colorBySpeed:"partial",sizeBySpeed:"partial",rotationBySpeed:"partial",externalForces:"partial",noise:"partial",collision:"partial",triggers:"partial",subEmitters:"partial",textureSheetAnimation:"partial",lights:"partial",trails:"partial",customData:"partial"},bc=qn.filter(e=>Dr[e]==="partial"),Or=new Set(["velocity","color","size","rotation"]);function Nr(){return Hn(e=>Or.has(e))}function $r(){return Hn(()=>!1)}function Gn(){return{velocityOverLifetime:{space:"local",linear:{x:Ee(0,-32,32),y:Ee(0,-32,32),z:Ee(0,-32,32)},orbital:{x:Ee(0,-32,32),y:Ee(0,-32,32),z:Ee(0,-32,32)},orbitalOffset:{x:Ee(0,-32,32),y:Ee(0,-32,32),z:Ee(0,-32,32)},radial:Ee(0,-32,32),speedModifier:Ee(1,0,4),axisRandom:"shared"},limitVelocityOverLifetime:{separateAxes:!1,speed:At(16,16,0,120),x:At(16,16,0,120),y:At(16,16,0,120),z:At(16,16,0,120),dampen:.5,drag:Ee(0,0,12),multiplyBySize:!1,space:"local"},inheritVelocity:{mode:"initial",multiplier:At(0,0,-4,4)},lifetimeByEmitterSpeed:{speedRange:{min:0,max:16},multiplier:At(1,1,0,3)},forceOverLifetime:{force:[0,0,0],randomized:[0,0,0],multiplier:Ee(1,-10,10)},colorBySpeed:{speedRange:{min:0,max:16},gradient:ra([1,1,1,1],[1,.65,.2,1]),blend:0},sizeBySpeed:{speedRange:{min:0,max:16},multiplier:At(1,1,0,4),blend:1},rotationBySpeed:{speedRange:{min:0,max:16},angularVelocity:At(0,0,-24,24),blend:1},externalForces:{wind:[0,0,0],gravityMultiplier:Ee(1,-4,4),drag:Ee(0,0,12),vortexStrength:0},noise:{mode:"sine",strength:Ee(0,0,8),frequency:1.5,speed:1,scroll:[1,0,0],octaves:2,damping:.5},collision:{mode:"none",planeY:0,radius:0,bounce:.35,dampen:.45,killBelow:20},triggers:{birthEvent:"",deathEvent:"",normalizedTime:1,oneShot:!0},subEmitters:{birth:sa(),collision:sa(),death:sa()},textureSheetAnimation:{tiles:[1,1],startFrame:0,endFrame:255,frameOverTime:At(0,0,0,64),cycles:1,randomStartFrame:!1},lights:{color:[1,.85,.55],intensity:Ee(0,0,5),radius:Ee(1,0,32),additive:!0},trails:{model:"nixie",material:null,depthTest:!0,depthWrite:!1,mode:"particleHistory",ratio:1,lifetime:Ee(.5,0,8),length:Ee(0,0,12),width:Ee(1,.01,4),widthOverTrail:Ee(1,0,1),color:null,colorOverLifetime:ra([1,1,1,1],[1,1,1,1]),colorOverTrail:ra([1,1,1,1],[1,1,1,1]),inheritColor:!0,textureMode:"stretch",texture:null,minVertexDistance:.02,worldSpace:!0,sizeAffectsWidth:!0,sizeAffectsLifetime:!1,dieWithParticles:!0},customData:{label:"",channels:Xr()}}}function Xr(){return[Ee(0,-1,1),Ee(0,-1,1),Ee(0,-1,1),Ee(0,-1,1)]}function Hn(e){return qn.reduce((t,a)=>(t[a]=e(a),t),{})}function sa(){return{effectFile:"",probability:1,inheritColor:!0,inheritSize:!0}}var oo=1e5,Tc=Number.POSITIVE_INFINITY,Fo=1/3,Bt=1e3,jn=1,Yr=8,An=new WeakMap;function Zr(e){let t=An.get(e);if(t)return t;let a=is(e)?e:pa(e,[{x:0,y:0},{x:1,y:0}]),o=rs(a),i=[];for(let r=0;r<a.length-1;r++){let c=a[r],s=a[r+1],l=Math.max(1e-6,s.x-c.x),d=ts(c),u=es(s),m=c.y+Jr(c,o[r])*l*d,f=s.y-Kr(s,o[r+1])*l*u;i.push({start:c.x,end:s.x,dx:l,x1:c.x+l*d,x2:s.x-l*u,y0:c.y,y1:m,y2:f,y3:s.y,linearX:d===Fo&&u===Fo,c1:3*(m-c.y),c2:3*(c.y-2*m+f),c3:-c.y+3*m-3*f+s.y})}let n={firstY:a[0].y,lastY:a[a.length-1].y,segments:i};return Object.isFrozen(e)&&e.every(r=>Object.isFrozen(r))&&An.set(e,n),n}function In(e,t){let a=vo((t-e.start)/e.dx,0,1),o=e.linearX?a:os(e.start,e.x1,e.x2,e.end,t,a);return to(e.y0,e.y1,e.y2,e.y3,o)}function Qr(e,t){if(t<=0)return e.firstY;if(t>=1)return e.lastY;let a=e.segments;if(a.length<=Yr){for(let r of a)if(t<=r.end)return In(r,t);return e.lastY}let o=0,i=a.length;for(;o<i;){let r=o+i>>>1;a[r].end<t?o=r+1:i=r}let n=a[o];return n?In(n,t):e.lastY}function Dn(e,t){return Qr(Zr(e),vo(t,0,1))}function Kr(e,t){return e.slopeIn??e.slope??t}function Jr(e,t){return e.slopeOut??e.slope??t}function es(e){return e.weightIn??Fo}function ts(e){return e.weightOut??Fo}function os(e,t,a,o,i,n){let r=vo(n,0,1);for(let p=0;p<6;p++){let v=to(e,t,a,o,r)-i,g=as(e,t,a,o,r);if(Math.abs(v)<1e-6)return r;if(Math.abs(g)<1e-6)break;let x=r-v/g;if(x<0||x>1)break;r=x}let c=0,s=1,l=1/0,d=0,u=to(e,t,a,o,d)-i;for(let p=1;p<=24;p++){let v=p/24,g=to(e,t,a,o,v)-i,x=Math.abs(g);if(x<l&&(l=x,c=d,s=v),u===0||g===0||u<0&&g>0||u>0&&g<0){c=d,s=v;break}d=v,u=g}let m=c,f=s;for(let p=0;p<24;p++){let v=(m+f)*.5,g=to(e,t,a,o,v)-i,x=to(e,t,a,o,m)-i;if(Math.abs(g)<1e-6)return v;x<=0&&g>=0||x>=0&&g<=0?f=v:m=v}return(m+f)*.5}function to(e,t,a,o,i){let n=1-i;return n*n*n*e+3*n*n*i*t+3*n*i*i*a+i*i*i*o}function as(e,t,a,o,i){let n=1-i;return 3*n*n*(t-e)+6*n*i*(a-t)+3*i*i*(o-a)}function Un(e,t,a=oo){return{...e,y:Ot(e.y*t,-a,a),...typeof e.slope=="number"?{slope:Ot(e.slope*t,-Bt,Bt)}:{},...typeof e.slopeIn=="number"?{slopeIn:Ot(e.slopeIn*t,-Bt,Bt)}:{},...typeof e.slopeOut=="number"?{slopeOut:Ot(e.slopeOut*t,-Bt,Bt)}:{}}}function ns(e,t=oo){if(!ls(e))return;let a={x:vo(Ln(e.x,0),0,1),y:Ot(Ln(e.y,0),-t,t)},o=la(e.slope),i=la(e.slopeIn),n=la(e.slopeOut),r=Rn(e.weightIn),c=Rn(e.weightOut);return o!==void 0&&(a.slope=o),i!==void 0&&(a.slopeIn=i),n!==void 0&&(a.slopeOut=n),r!==void 0&&(a.weightIn=r),c!==void 0&&(a.weightOut=c),a}function la(e){return typeof e=="number"&&Number.isFinite(e)?Ot(e,-Bt,Bt):void 0}function Rn(e){return typeof e=="number"&&Number.isFinite(e)?Ot(e,0,jn):void 0}function pa(e,t,a=oo){let o=(Array.isArray(e)&&e.length>0?e:t).map(i=>ns(i,a)).filter(i=>!!i).sort((i,n)=>i.x-n.x);if(o.length===0)return[{x:0,y:0},{x:1,y:0}];if(o.length===1){let i=o[0];return[{...i,x:0},{...i,x:1}]}return o[0].x=0,o[o.length-1].x=1,o}function is(e){if(e.length<2)return!1;let t=e[0],a=e[e.length-1];if(t.x!==0||a.x!==1)return!1;let o=-1/0;for(let i of e){if(!Number.isFinite(i.x)||!Number.isFinite(i.y)||!ca(i.slope)||!ca(i.slopeIn)||!ca(i.slopeOut)||!_n(i.weightIn)||!_n(i.weightOut)||i.x<o||i.x<0||i.x>1)return!1;o=i.x}return!0}function ca(e){return e===void 0||typeof e=="number"&&Number.isFinite(e)}function _n(e){return e===void 0||typeof e=="number"&&Number.isFinite(e)&&e>=0&&e<=jn}var En=new WeakMap;function rs(e){let t=En.get(e);return t||(t=ss(e),En.set(e,t)),t}function ss(e){let t=e.length;if(t===0)return[];if(t===1){let n=e[0];return[typeof n.slope=="number"&&Number.isFinite(n.slope)?n.slope:0]}let a=e.map(n=>typeof n.slope=="number"&&Number.isFinite(n.slope)),o=new Array(t-1);for(let n=0;n<t-1;n++){let r=e[n],c=e[n+1];o[n]=(c.y-r.y)/Math.max(1e-6,c.x-r.x)}let i=new Array(t);for(let n=0;n<t;n++){if(a[n]){i[n]=e[n].slope;continue}if(n===0)i[n]=o[0];else if(n===t-1)i[n]=o[t-2];else{let r=o[n-1],c=o[n];i[n]=r*c<=0?0:(r+c)*.5}}for(let n=0;n<t-1;n++){let r=o[n];if(r===0){a[n]||(i[n]=0),a[n+1]||(i[n+1]=0);continue}let c=i[n]/r,s=i[n+1]/r,l=c*c+s*s;if(l>9){let d=3/Math.sqrt(l);a[n]||(i[n]=d*c*r),a[n+1]||(i[n+1]=d*s*r)}}return i}function Ln(e,t){return typeof e=="number"&&Number.isFinite(e)?e:t}function Ot(e,t,a){return vo(Number.isFinite(e)?e:t,t,a)}function vo(e,t,a){return Math.min(a,Math.max(t,e))}function ls(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}var cs=50,Sc=2**cs,On=8,ot=Math.PI*2,us=Nr(),ds=$r(),fs={id:"emitter-1",name:"Emitter",enabled:!0,mode:"billboard",maxParticles:256,duration:1.2,loop:!0,timeline:{start:0,groupId:null,locked:!1},modules:{...us},spawn:{rate:80,rateValue:ve(80,0,3e3),rateOverDistance:0,rateOverDistanceValue:ve(0,0,1e3),bursts:[{time:0,count:18,cycles:1,interval:.1,probability:1}],shape:"circle",radius:.35,radiusValue:ve(.35,0,24),box:[.6,.2,.6],angle:25,radiusThickness:1,arc:360,arcMode:"random",arcSpread:0,arcSpeedValue:ve(0,-360,360),length:5,emitFrom:"base",meshAsset:null,meshEmitFrom:"surface",position:[0,0,0],rotation:[0,0,0],scale:[1,1,1],simulationSpace:"world",alignToDirection:!1,randomDirectionAmount:0,sphericalDirectionAmount:0,randomPositionAmount:0},initializeParticle:{lifetime:mo(.45,.85,.02,30),color:Nn(),size:ve(1,0,24),size3D:{x:ve(1,0,24),y:ve(1,0,24),z:ve(1,0,24)},startSizeSeparateAxes:!1,rotation:mo(0,ot,-ot,ot),rotation3D:{x:ve(0,-ot,ot),y:ve(0,-ot,ot),z:mo(0,ot,-ot,ot)},startRotationSeparateAxes:!1,angularVelocitySeparateAxes:!1,angularVelocity:mo(-9,9,-24,24),angularVelocity3D:{x:ve(0,-24,24),y:ve(0,-24,24),z:mo(-9,9,-24,24)},velocity:{mode:"shapeDirection",min:[-.7,2.2,-.7],max:[.7,3.4,.7],speed:ve(0,0,80)}},forces:{gravity:4.8,gravityValue:ve(4.8,-80,80),drag:.05,dragValue:ve(.05,0,12)},render:{softParticles:{enabled:!1,near:0,far:1},blend:"alpha",shading:"unlit",depthTest:!0,depthWrite:!1,depthInk:!0,orderInLayer:0,sortMode:"distanceFarFirst",alignment:"faceCamera",alignAxis:"screen",facing:"cameraPlane",alignmentVector:[0,1,0],opacitySource:"textureAlpha",opacityInvert:!1,drawParticles:!0,texture:null,material:null},billboard:{shape:"circle",sizeStart:.28,sizeEnd:.05,sizeValue:po(.28,.05,.001,24),separateAxes:!1,sizeStartY:.28,sizeEndY:.05,sizeValueY:po(.28,.05,.001,24),softness:.4,pivot:[0,0]},mesh:{renderMode:"pixiShard",template:"triangleShard",asset:null,sizeStart:.28,sizeEnd:.08,sizeValue:po(.28,.08,.001,24),separateAxes:!1,sizeValueY:po(.28,.08,.001,24),sizeValueZ:po(.28,.08,.001,24),thickness:.5,pivot:[0,0,0],flipWinding:!1,recomputeNormals:!1},color:{start:[.75,1,.48,.95],end:[.35,.75,.28,0],gradient:Ao([.75,1,.48,.95],[.35,.75,.28,0])},advanced:Gn()},zc={...fs,maxParticles:128,duration:1,modules:{...ds},spawn:{rate:24,rateValue:ve(24,0,3e3),rateOverDistance:0,rateOverDistanceValue:ve(0,0,1e3),bursts:[],shape:"point",radius:0,radiusValue:ve(0,0,24),box:[0,0,0],angle:25,radiusThickness:1,arc:360,arcMode:"random",arcSpread:0,arcSpeedValue:ve(0,-360,360),length:5,emitFrom:"base",meshAsset:null,meshEmitFrom:"surface",position:[0,0,0],rotation:[0,0,0],scale:[1,1,1],simulationSpace:"world",alignToDirection:!1,randomDirectionAmount:0,sphericalDirectionAmount:0,randomPositionAmount:0},initializeParticle:{lifetime:ve(1,.02,30),color:Nn(),size:ve(1,0,24),size3D:{x:ve(1,0,24),y:ve(1,0,24),z:ve(1,0,24)},startSizeSeparateAxes:!1,rotation:ve(0,-ot,ot),rotation3D:{x:ve(0,-ot,ot),y:ve(0,-ot,ot),z:ve(0,-ot,ot)},startRotationSeparateAxes:!1,angularVelocitySeparateAxes:!1,angularVelocity:ve(0,-24,24),angularVelocity3D:{x:ve(0,-24,24),y:ve(0,-24,24),z:ve(0,-24,24)},velocity:{mode:"shapeDirection",min:[0,0,0],max:[0,0,0],speed:ve(0,0,80)}},forces:{gravity:0,gravityValue:ve(0,-80,80),drag:0,dragValue:ve(0,0,12)},billboard:{shape:"circle",sizeStart:.28,sizeEnd:.28,sizeValue:ve(.28,.001,24),separateAxes:!1,sizeStartY:.28,sizeEndY:.28,sizeValueY:ve(.28,.001,24),softness:.4,pivot:[0,0]},mesh:{renderMode:"pixiShard",template:"triangleShard",asset:null,sizeStart:.28,sizeEnd:.28,sizeValue:ve(.28,.001,24),separateAxes:!1,sizeValueY:ve(.28,.001,24),sizeValueZ:ve(.28,.001,24),thickness:.5,pivot:[0,0,0],flipWinding:!1,recomputeNormals:!1},color:{start:[1,1,1,1],end:[1,1,1,1],gradient:Ao([1,1,1,1],[1,1,1,1])},advanced:Gn()};function ve(e,t,a){return va({mode:"constant",value:e},e,t,a)}function mo(e,t,a,o){return va({mode:"random",min:e,max:t,value:(e+t)*.5},(e+t)*.5,a,o)}function po(e,t,a,o){return va({mode:"curve",value:e,min:Math.min(e,t),max:Math.max(e,t),curve:[{x:0,y:e},{x:1,y:t}]},e,a,o)}function Ao(e,t){return ms({mode:"blend",colorStops:[{position:0,color:[e[0],e[1],e[2]]},{position:1,color:[t[0],t[1],t[2]]}],alphaStops:[{position:0,alpha:e[3]},{position:1,alpha:t[3]}]},e,t)}function Nn(){let e=[1,1,1,1];return{mode:"constant",color:[...e],colorB:[...e],gradient:Ao([...e],[...e]),gradientB:Ao([...e],[...e]),alpha:ve(1,0,1),intensity:ve(1,0,16)}}function va(e,t,a,o,i,n=oo){let r=Io(e)?e:{},c=Math.min(a,o),s=Math.max(a,o),l=c<0?0:c,d=Number.isFinite(n)&&n>0?n:oo,u=Dt(pt(r.editorMin,l),-d,d),m=Dt(pt(r.editorMax,s),-d,d),f=Math.max(u+1e-6,m),p=ps(r.mode),v=Dt(pt(e,pt(r.value,t)),-d,d),g=Dt(pt(r.min,v),-d,d),x=Dt(pt(r.max,v),-d,d),M=pa(r.curve,i??[{x:0,y:v},{x:1,y:v}],d),h=pa(r.curveB,i??[{x:0,y:g},{x:1,y:x}],d),b=Dt(pt(r.multiplier,1),-d,d),w=r.multiplier===1,C=(p==="curve"||p==="randomCurve")&&!w&&m!==1?hs(M,h,p,b,u,d):{curve:M,curveB:h,multiplier:b,editorMin:u,editorMax:f},A=vs(r.xAxis);return{mode:p,value:v,min:Math.min(g,x),max:Math.max(g,x),curve:C.curve,curveB:C.curveB,editorMin:C.editorMin,editorMax:C.editorMax,...C.multiplier!==1?{multiplier:C.multiplier}:{},...A!=="lifetime"?{xAxis:A}:{}}}function ms(e,t,a){let o=Io(e)?e:{},i=o.mode==="fixed"?"fixed":"blend",n=gs(o.colorStops,t,a),r=ys(o.alphaStops,t,a);return{mode:i,colorStops:n,alphaStops:r}}function ps(e){return e==="random"||e==="curve"||e==="randomCurve"?e:"constant"}function vs(e){return e==="loopAge"?"loopAge":"lifetime"}function hs(e,t,a,o,i,n=oo){let r=a==="randomCurve"?[...e,...t]:e,c=1/0,s=-1/0;for(let p of r)c=Math.min(c,p.y),s=Math.max(s,p.y);if(!Number.isFinite(c)||!Number.isFinite(s))return{curve:e,curveB:t,multiplier:o,editorMin:0,editorMax:1};let l=1,d=0,u=1;c>=0?l=Math.max(1,s):s<=0?l=-Math.max(1,Math.abs(c)):(l=Math.max(1,Math.abs(c),Math.abs(s)),d=-1),d=Math.min(d,i/Math.abs(l||1));let m=Dt(o*l,-n,n),f=Math.abs(l)>1e-6&&l!==1;return{curve:f?e.map(p=>Un(p,1/l,n)):e,curveB:f&&a==="randomCurve"?t.map(p=>Un(p,1/l,n)):t,multiplier:m,editorMin:d,editorMax:u}}function gs(e,t,a){let o=[{position:0,color:[t[0],t[1],t[2]]},{position:1,color:[a[0],a[1],a[2]]}],i=(Array.isArray(e)&&e.length>0?e:o).map(n=>{if(Io(n))return{position:Nt(pt(n.position,0),0,1),color:xs(n.color,o[0].color,0,1)}}).filter(n=>!!n).sort((n,r)=>n.position-r.position).slice(0,On);return i.length===0?o:i}function ys(e,t,a){let o=[{position:0,alpha:t[3]},{position:1,alpha:a[3]}],i=(Array.isArray(e)&&e.length>0?e:o).map(n=>{if(Io(n))return{position:Nt(pt(n.position,0),0,1),alpha:Nt(pt(n.alpha,1),0,1)}}).filter(n=>!!n).sort((n,r)=>n.position-r.position).slice(0,On);return i.length===0?o:i}function xs(e,t,a,o){return Array.isArray(e)?[Nt(pt(e[0],t[0]),a,o),Nt(pt(e[1],t[1]),a,o),Nt(pt(e[2],t[2]),a,o)]:[...t]}function pt(e,t){return typeof e=="number"&&Number.isFinite(e)?e:t}function Dt(e,t,a){return Nt(Number.isFinite(e)?e:t,t,a)}function Nt(e,t,a){return Math.min(a,Math.max(t,e))}function Io(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}var ws=["param","constant","time","textureSample","particleSubUV","uv","tilingOffset","polarCoordinates","rotateUV","panner","multiply","add","subtract","divide","lerp","oneMinus","clamp","step","smoothstep","power","min","max","remap","split","combine","swizzle","desaturate","fresnel","fresnelTrue","sphereMask","twoSidedSign","abs","frac","floor","ceil","round","sign","sqrt","length","normalize","dot","sine","cosine","if","noise","vectorNoise","particleMacroUV","antialiasedTextureMask","sphericalParticleOpacity","gradientRamp","dynamicParameter","particleColor","particleRelativeTime","particleSpeed","particleRandom","particleSize","particleDirection","particlePosition","sceneWorldNormal","sceneWorldPosition","sceneViewDirection","mainLightDirection","mainLightColor","sceneAmbientColor","sceneDiffuseLighting","unpackNormal","subgraph","output"],Vc=new Set(ws);function Ms(e){let t=e|0;return t=Math.imul(t^t>>>16,73244475),t=Math.imul(t^t>>>16,73244475),(t^t>>>16)>>>0}function ua(e){return e*e*e*(e*(e*6-15)+10)}function Pe(e,t,a){return e+(t-e)*a}function Wn(e,t,a,o){let i=Math.imul(e|0,522133279)^Math.imul(t|0,2246822507)^Math.imul(a|0,668265263)^Math.imul(o|0,3266489909)|0;return Ms(i)/4294967296}var da=.4;function fa(e){let t=e*(e-1);return 30*t*t}var bs=[0,0,0];function Wt(e,t,a,o,i){let n=Wn(e,t,a,o)*Math.PI*2,r=Wn(e,t,a,o^2654435769|0)*2-1,c=Math.sqrt(Math.max(0,1-r*r));i[0]=Math.cos(n)*c,i[1]=Math.sin(n)*c,i[2]=r}function ma(e,t,a,o,i){let n=Math.floor(e),r=Math.floor(t),c=Math.floor(a),s=e-n,l=t-r,d=a-c,u=ua(s),m=ua(l),f=ua(d),p=bs;Wt(n,r,c,o,p);let v=p[0],g=p[1],x=p[2],M=v*s+g*l+x*d;Wt(n+1,r,c,o,p);let h=p[0],b=p[1],w=p[2],C=h*(s-1)+b*l+w*d;Wt(n,r+1,c,o,p);let A=p[0],T=p[1],P=p[2],U=A*s+T*(l-1)+P*d;Wt(n+1,r+1,c,o,p);let I=p[0],y=p[1],S=p[2],z=I*(s-1)+y*(l-1)+S*d;Wt(n,r,c+1,o,p);let F=p[0],k=p[1],_=p[2],W=F*s+k*l+_*(d-1);Wt(n+1,r,c+1,o,p);let V=p[0],L=p[1],q=p[2],Q=V*(s-1)+L*l+q*(d-1);Wt(n,r+1,c+1,o,p);let j=p[0],G=p[1],$=p[2],H=j*s+G*(l-1)+$*(d-1);Wt(n+1,r+1,c+1,o,p);let E=p[0],X=p[1],D=p[2],Y=E*(s-1)+X*(l-1)+D*(d-1),B=Pe(Pe(Pe(v,h,u),Pe(A,I,u),m),Pe(Pe(F,V,u),Pe(j,E,u),m),f),N=Pe(Pe(Pe(g,b,u),Pe(T,y,u),m),Pe(Pe(k,L,u),Pe(G,X,u),m),f),Z=Pe(Pe(Pe(x,w,u),Pe(P,S,u),m),Pe(Pe(_,q,u),Pe($,D,u),m),f),O=Pe(Pe(C-M,z-U,m),Pe(Q-W,Y-H,m),f),fe=Pe(Pe(U-M,z-C,u),Pe(H-W,Y-Q,u),f),K=Pe(Pe(W-M,Q-C,u),Pe(H-U,Y-z,u),m);i[0]=(B+fa(s)*O)*1.155,i[1]=(N+fa(l)*fe)*1.155,i[2]=(Z+fa(d)*K)*1.155}var Ts=[0,0,0];function $n(e,t,a,o,i){let n=o|0,r=o^1374496523|0,c=o^625341585|0,s=Ts;ma(e,t,a,n,s);let l=s[1],d=s[2];ma(e,t,a,r,s);let u=s[0],m=s[2];ma(e,t,a,c,s);let f=s[0],p=s[1];i[0]=(p-m)*da,i[1]=(d-f)*da,i[2]=(u-l)*da}var kc=1/120,Bn={position:[0,0,0],velocity:[0,0,0],scratchA:[0,0,0],scratchB:[0,0,0]},Pc={seed:0,normalizedAge:0,loopAge:0,ageSeconds:0,timeSeconds:0,world:Bn.position,velocity:Bn.velocity};function Xn(e,t){return Ss(e,t)*2-1}function Ss(e,t){let a=Math.sin(e*127.1+t*311.7)*43758.5453123;return a-Math.floor(a)}var zs=new kt.Vector3(0,0,1),Vs=[{x:0,y:0,slope:0},{x:.36,y:.32},{x:.74,y:.58},{x:.93,y:1},{x:1,y:.89,slope:0}],Ro=e=>Dn(Vs,e),Uo=[0,0,0];function It(e,t,a,o){o<=0||($n(e.x*.86,e.y*.86-t*1.35,e.z*.86,a,Uo),e.x+=Uo[0]*o,e.y+=Uo[1]*o,e.z+=Uo[2]*o)}var ks=`
 varying vec3 eye,entry;
 void main(){
   eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
   entry=position;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,Ps=`
 varying vec3 eye,entry;
 uniform mat4 projectionMatrix,modelViewMatrix;
 uniform float stamp,opacity,form,phase,element,variation;
 uniform vec3 low,body,edge,core;
 float joinField(float a,float b,float k){
   float h=clamp(.5+.5*(b-a)/k,0.,1.);
   return mix(b,a,h)-k*h*(1.-h);
 }
 float field(vec3 p,float w){
   // Local Z follows the physical emission vector. Form zero is also the
   // molten seed at the center of the other shapes.
   float a=stamp*4.+variation;
   float d;
   if(form<.5){
     float q=1.-phase;
     d=length(p)-(.27+.2*phase);
     for(int i=0;i<3;i++){
       float phi=a+float(i)*2.0944;
       vec3 l=vec3(cos(phi),sin(phi),.54*sin(2.*phi+a))*(.29+q*.36);
       d=joinField(d,length(p-l)-(.135+.06*sin(phi+a)),.24);
     }
   }else if(form<1.5){
     float x=p.x;
     float f=max(0.,1.-1.21*x*x);
     float cut=p.z-.56+1.05*x*x;
     d=length(vec2(p.y*.82,cut))-.37*f;
     d=max(d,abs(x)-.93);
     d=joinField(d,length(p-vec3(0.,0.,.5))-.31,.14);
   }else if(form<2.5){
     float u=p.z*8.-stamp*15.;
     vec2 spin=vec2(cos(u),sin(u))*(.22+.1*sin(u*.4));
     d=length(p.xy)-.27-.057*cos(u+stamp);
     d=joinField(d,length(p.xy-spin)-.115,.15);
     d=joinField(d,length(p.xy+spin)-.115,.15);
   }else if(form<3.5){
     vec3 q=p;
     q.z-=.12*phase;
     float radius=length(q);
     d=abs(radius-(.29+.33*phase))-.19*(1.-phase*.82);
     d=joinField(d,radius-.42*(1.-phase),.22);
     d=joinField(d,length(vec2(length(p.xy)-.69,p.z))-.042,.12);
   }else{
     float tip=max(0.,1.-abs(p.z));
     d=length(p.xy)-.28*tip;
     d=joinField(d,length(p-vec3(0.,0.,-.18))-.28,.12);
   }
   return d+w;
 }
 void main(){
   vec3 dir=normalize(entry-eye);
   vec3 side=(sign(dir)-entry)/(dir+vec3(.000001));
   float span=min(side.x,min(side.y,side.z));
   if(span<=0.)discard;
   const int N=VOLUME_STEPS;
   float stepSize=span/float(N);
   vec3 delta=dir*stepSize;
   vec3 p=entry+.5*delta;
   float clock=stamp*2.35+variation;
   vec3 acc=vec3(0.);
   float alpha=0.;
   float depth=-1.;
   for(int i=0;i<N;i++){
     vec3 q=p*6.+vec3(.21,-1.,-.7)*clock;
     float turbulence=dot(sin(q),cos(q.zxy+sin(q.yzx*1.9)))*.052;
     float thread=dot(sin(q*3.13),cos(q.yzx*2.75))*.034;
     float d=field(p,turbulence+thread);
     float hot=clamp(.42-d*2.18+turbulence*2.6,.0,1.);
     float mass=1.-smoothstep(-.06,.22,d);
     float filament=exp(-abs(d-.026)*44.);
     if(element>2.5&&element<3.5)hot=floor(hot*5.+.5)/5.;
     if(element>.5&&element<1.5)mass*=.32;
     float bound=max(abs(p.x),abs(p.y));
     if(form<1.5||form>2.5)bound=max(bound,abs(p.z));
     float feather=1.-smoothstep(.77,1.,bound);
     float a=feather*clamp(stepSize*(mass*2.35+filament*3.),0.,1.);
     if(a>.045&&depth<0.)depth=float(i);
     vec3 col=mix(low,body,smoothstep(.03,.61,hot));
     col=mix(col,edge,smoothstep(.52,.92,hot)*.92);
     col+=core*(filament*.76+pow(hot,6.)*.87);
     if(element>3.5&&element<4.5)col=mix(low,edge,filament*.89)+body*hot*.44;
     acc+=(1.-alpha)*a*col;
     alpha+=(1.-alpha)*a;
     if(alpha>.986)break;
     p+=delta;
   }
   if(alpha<.014)discard;
   vec4 clip=projectionMatrix*modelViewMatrix*vec4(entry+delta*(.5+max(0.,depth)),1.);
   gl_FragDepth=.5+.5*clip.z/clip.w;
   gl_FragColor=vec4(acc/max(.001,alpha),alpha*opacity);
 }`;function mt(e,t,a,o=!1){let i={stamp:{value:0},opacity:{value:0},form:{value:0},phase:{value:0},element:{value:a},variation:{value:0},low:{value:t[0]},body:{value:t[1]},edge:{value:t[2]},core:{value:t[3]}},n=we({vertex:ks,fragment:Ps,defines:{VOLUME_STEPS:o?13:24},uniforms:i,transparent:!0,depthWrite:!1}),r=new kt.Mesh(new kt.BoxGeometry(2,2,2),n);r.visible=!1,r.name="Energy volume",r.renderOrder=3,e.add(r);let c=new kt.Matrix4,s=new kt.Vector3,l=new kt.Vector3;return(d,u,m,f,p,v,g,x,M,h,b)=>{r.visible=!!d&&g>.005&&Math.min(m,f,p)>5e-4,r.visible&&(r.position.copy(d),b?(l.crossVectors(u,b).normalize(),s.crossVectors(l,u).normalize(),r.quaternion.setFromRotationMatrix(c.makeBasis(s,l,u))):r.quaternion.setFromUnitVectors(zs,u),r.scale.set(m,f,p),i.stamp.value=v,i.opacity.value=g,i.form.value=x,i.phase.value=M,i.variation.value=Xn(h,315)*3.14)}}var $t=new ue.Vector3(0,1,0),Yn=new ue.Vector3(0,0,1),Cs=2*Math.PI,at=e=>({value:e}),ao=e=>e.variant==="cataclysm"?1.85:1.15;function Ut(e,t,a){let o=se((t-e.launch)/Math.max(1e-4,e.strike-e.launch)),i=o*(.16+.84*o);return a.lerpVectors(e.origin,e.landing,i),e.groupWard&&(a.y+=ao(e)*1.24*i),a}function Fs(e,t,a,o){let i=()=>at(Array.from({length:9},()=>new ue.Vector4)),n={heads:i(),roots:i(),tails:i(),clock:at(0),seed:at(0),heat:at(0),ink:at(t[1]),gold:at(t[2]),white:at(t[3]),wind:at(new ue.Vector2)},r=`
    uniform vec4 heads[9],roots[9],tails[9];
    uniform vec3 ink,gold,white;
    uniform vec2 wind;
    uniform float clock,seed,heat;
    const float kind=0.,TAU=6.28318530718,PI=3.14159265359;
    float noise2(vec2 p){return noise(p);}
    float cloud(vec2 p){return fbm(p);}
    vec3 grade(vec3 col){return col;}
  `,c=(m,f)=>we({uniforms:n,chunks:["sat","rot","hash21_a","noise2d","fbm3"],vertex:r+m[0],fragment:r+m[1].replace("FINAL",""),transparent:f,depthWrite:!f,forceSinglePass:!0,side:f?ue.DoubleSide:ue.FrontSide,blending:f?ue.AdditiveBlending:ue.NormalBlending}),s=Array.from({length:a},(m,f)=>f),l=[];for(let m of s){for(let f=0;f<(m?2:4);f++)l.push(m,f);for(let f=0;f<(m?3:14);f++)l.push(m,8+f)}let d=new ue.Mesh(Zo(new ue.IcosahedronGeometry(1,o?7:14),a,{body:[s,1]}),c(Oa,!1)),u=new ue.Mesh(Zo(new ue.PlaneGeometry(1,1,o?24:40,o?6:12),l.length/2,{form:[l,2]}),c(Na,!0));return d.frustumCulled=u.frustumCulled=!1,d.name="Meteor mantle",u.name="Ablation filaments",u.renderOrder=4,e.add(d,u),n}function As(e,t){let a={body:at(t[1]),edge:at(t[2]),core:at(t[3]),stamp:at(0),strength:at(0)},o=we({uniforms:a,transparent:!0,side:ue.BackSide,depthWrite:!1,vertex:`
      varying vec3 eye,exitPoint;
      void main(){
        eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
        exitPoint=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragment:`
      varying vec3 eye,exitPoint;
      uniform mat4 projectionMatrix,modelViewMatrix;
      uniform vec3 body,edge,core;
      uniform float stamp,strength;
      void main(){
        vec3 ray=normalize(exitPoint-eye);
        vec3 distanceToSide=(exitPoint+sign(ray))/(ray+vec3(.000001));
        float span=min(length(exitPoint-eye),min(distanceToSide.x,min(distanceToSide.y,distanceToSide.z)));
        if(span<=.00001)discard;
        const int steps=26;
        vec3 delta=ray*(span/float(steps));
        vec3 p=exitPoint-ray*span+delta*.5;
        vec3 depthPos=p,acc=vec3(0.);
        float alpha=0.;
        for(int i=0;i<steps;i++){
          float h=.5+.5*p.z;
          vec3 q=p*vec3(6.,6.,14.)-vec3(0.,0.,stamp*12.);
          float turbulent=dot(sin(q+sin(q.zxy*1.6)),cos(q.yzx))*.058;
          turbulent+=dot(cos(q*2.7),sin(q.zxy*2.1))*.026;
          vec2 offset=vec2(sin(h*12.-stamp*3.),cos(h*17.-stamp*2.))*.12*h;
          float width=.49-.36*h+.11*sin(h*4.);
          float r=length(p.xy-offset);
          float d=width-r+turbulent;
          float mass=smoothstep(-.085,.14,d)*smoothstep(.03,.19,h)*(1.-smoothstep(.32,.99,h));
          float lum=clamp(1.34*d+.43-.92*h+turbulent*1.36,0.,1.);
          vec3 rgb=mix(vec3(.051,.035,.043),body,smoothstep(.03,.54,lum));
          rgb=mix(rgb,edge,smoothstep(.42,.88,lum));
          rgb+=core*pow(lum,6.)*1.43;
          float a=clamp(mass*span*.133,0.,1.);
          if(alpha<.04)depthPos=p;
          acc+=(1.-alpha)*rgb*a;
          alpha+=(1.-alpha)*a;
          if(alpha>.986)break;
          p+=delta;
        }
        if(alpha<.009)discard;
        vec4 clip=projectionMatrix*modelViewMatrix*vec4(depthPos,1.);
        gl_FragDepth=.5+.5*clip.z/clip.w;
        gl_FragColor=vec4(acc/max(alpha,.001),alpha*strength);
      }`}),i=new ue.Mesh(new ue.BoxGeometry(2,2,2),o);return i.name="Meteor wake",i.renderOrder=3,e.add(i),(n,r,c,s,l,d)=>{i.visible=d>.001,i.visible&&(i.position.copy(n).addScaledVector(r,s*.5-c*.45),i.scale.set(2.35*c,2.35*c,s*.5),i.quaternion.setFromUnitVectors(Yn,r),a.stamp.value=l,a.strength.value=d)}}function Is(e,t){let a={stamp:at(0),glow:at(0),edge:at(t[2]),core:at(t[3]),ink:at(t[1])},o=we({uniforms:a,transparent:!0,side:ue.DoubleSide,depthWrite:!1,blending:ue.AdditiveBlending,forceSinglePass:!0,vertex:`varying vec2 p;
      void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragment:`
      varying vec2 p;
      uniform float stamp,glow;
      uniform vec3 edge,core,ink;
      float line(float d,float w){return 1.-smoothstep(w,w+max(.001,fwidth(d)),abs(d));}
      float sector(float a,float n){return (fract(a*n/6.2831853+.5)-.5)*6.2831853/n;}
      void main(){
        float r=length(p);
        if(r>.995)discard;
        float a=atan(p.y,p.x)+stamp;
        float v=sector(a,6.);
        float d=r*cos(v);
        float sparks=line(d-.526,.004)+line(r*cos(sector(a+.5236,6.))-.526,.003);
        float ring=line(r-.95,.005)+line(r-.906,.002)+line(r-.683,.006)+line(r-.61,.002);
        float ticks=line(sector(a,72.),.007)*step(.828,r)*step(r,.89);
        vec2 local=vec2(sector(a-stamp*1.6,18.)*r,r-.758);
        float marks=line(abs(local.x)+abs(local.y)*.65-.042,.004)+line(length(local)-.019,.003);
        float spokes=line(v,.006)*smoothstep(.05,.42,r)*(1.-smoothstep(.53,.69,r));
        float hot=min(1.,marks+ring+ticks+sparks*.75+spokes*.66);
        float halo=exp(-19.*abs(r-.685))+.72*exp(-31.*abs(r-.914));
        gl_FragColor=vec4(mix(ink,edge,hot)+core*hot*.72,glow*min(1.,hot+.28*halo));
      }`}),i=new ue.Mesh(new ue.PlaneGeometry(2,2),o);return i.name="Meteor inscription",e.add(i),i.renderOrder=5,(n,r,c,s,l)=>{i.visible=l>.002&&c>.001,i.visible&&(i.position.copy(n),i.scale.setScalar(c),i.quaternion.setFromUnitVectors(Yn,r),a.stamp.value=s,a.glow.value=l)}}function Zn(e,t,a,o,i){let n=new ue.Group,r=new ue.Group;n.name="Meteor invocation",n.add(r),e.add(n);let c=t.config.variant==="cataclysm"?7:1,{compact:s,shore:l}=t.config,d=Fs(r,o,c,s),u=As(n,o),m=mt(n,o,0),[f,p,v,g,x,M]=Array.from({length:6},()=>Is(n,o)),h=new ue.InstancedMesh(new ue.DodecahedronGeometry(1),new ue.MeshStandardMaterial({roughness:1,color:4338747,emissive:o[1],emissiveIntensity:.064,flatShading:!0}),s?32:96);h.name="Meteor fragments",h.frustumCulled=!1,h.instanceMatrix.setUsage(ue.DynamicDrawUsage),n.add(h);let b=new ue.Vector3,w=new ue.Vector3,C=new ue.Vector3,A=new ue.Vector3,T=new ue.Vector3,P=new ue.Vector3,U=new ue.Object3D,I=(y,S)=>y.copy(C).multiplyScalar(Math.cos(S)).addScaledVector(A,Math.sin(S));return function(S,z,F,k){let _=k[0],W=S-_.strike,V=S-_.launch;if(n.visible=S>=z.ready&&W<1.78,!n.visible)return;let L=ao(_),q=_.groupWard,Q=!q&&_.variant==="comet"&&Number.isFinite(l),j=se((S-z.ready)/(z.release-z.ready)),G=se(V/(_.strike-_.launch)),$=R(j*1.65)*(1-R(V/.63)),H=R((V+.5)/.61)*(1-R((V-.56)/.93)),E=R((V+.05)/.87),X=1-R(W/(q?.29:.19)),D=R((V+.16)/.38),Y=L*D*X,B=Me(_.seed,531),N=B()*Cs;if(Ut(_,S,b),w.subVectors(_.origin,_.landing),q&&(w.y-=1.24*L),w.normalize(),C.set(w.y,-w.x,0).normalize(),A.crossVectors(w,C),f(F,$t,(.36+j*.96)*$,S*1.55,$*.93),T.copy(F).addScaledVector($t,.17+j*.84),p(T,$t,.24+j*.61,-S*1.88,$*.72),$>0)for(let te=0;te<80;te++){let ee=(S*.78+te*.381966)%1,ie=N+te*2.4+S*4+ee*5,me=(.15+.73*ee)*(1.3-.52*j);T.copy(F),T.x+=me*Math.cos(ie),T.z+=me*Math.sin(ie),T.y+=ee*(.38+1.67*j),P.set(-Math.sin(ie),.73,Math.cos(ie)),i(T,P,.009,.035+ee*.098,o[te%4?2:3],$*(1-ee)*2)}if(v(_.origin,w,(3.4+3.1*H)*L,S*.41,H*.79),H>.01)for(let te=0;te<120;te++){let ee=te*2.39996+S*.61,ie=(S*1.42+te*.381966)%1,me=L*(3.4+3.1*H)*(.94-.49*ie);I(P,ee),T.copy(_.origin).addScaledVector(P,me).addScaledVector(w,-ie*L*1.53),P.multiplyScalar(-1).addScaledVector(w,-.58),i(T,P,.014*L,(.13+ie*.44)*L,o[te%3?2:3],Math.sin(Math.PI*ie)*H)}T.copy(_.origin).addScaledVector(w,-1.34*L),g(T,w,(2.3+H)*L,-S*.86,H*.79);let Z=R((V+.36)/.8)*(1-R((W+.12)/.15));T.copy(_.landing).y+=.044,x(T,$t,(2.72-.93*G)*L,S*.93,Z*(q?.36:.74)),r.visible=Y>.003,d.seed.value=_.seed%811*.037,d.clock.value=S,d.heat.value=.23+.77*E;for(let te=0;te<c;te++){let ee=te*2.39996+N+S*.84;I(P,ee);let ie=te?.105+B()*.21:1;T.copy(b),te&&T.addScaledVector(P,L*(1.39+B()*.74)).addScaledVector(w,L*(.65+B()*2.75)),d.heads.value[te].set(T.x,T.y,T.z,X),d.roots.value[te].set(0,0,W,Y*ie),d.tails.value[te].set(-w.x,-w.y,-w.z,1)}if(u(b,w,L,L*(2+E*8.6),S,D*(.2+.8*E)*(1-R(W/.56))),Y>.003)for(let te=0;te<208;te++){let ee=(B()+S*(.33+.31*B()))%1;I(P,te*2.4+N+ee*2.1+S*.67);let ie=Y*(.86+B()*.48+ee*.91);T.copy(b).addScaledVector(P,ie).addScaledVector(w,Y*(ee*(1.26+E*9.4)-.45)),P.multiplyScalar(.23).add(w),i(T,P,.008+B()*.021,.053+B()*.42*E,o[te%4?2:3],(1-ee)*X*1.63)}let O=W>=0?1-R(W/(q?.46:1.04)):0,fe=R(W/.62),K=L*(.54+2.42*fe);T.copy(_.landing).addScaledVector($t,q?L*.97:.19+fe*L*.96),m(T,$t,K*1.4,K*1.4,q?L*.89:K*1.42,S,O*O,3,fe,_.seed),T.copy(_.landing).y+=.083,M(T,$t,L*(.41+4.15*(1-(1-se(W/.84))**3)),N-S,O*.83);let le=Me(_.seed,900);if(O>0)for(let te=0;te<132;te++){let ee=te*2.39996+N;if(Q&&Ht(.77*Math.cos(ee),.77*Math.sin(ee),l)>.5)continue;let ie=se((W-te*.618%1*.056)/.64),me=L*(.37+(4.2+Math.cos(te*13.4))*(1-(1-ie)**3));P.set(Math.cos(ee),.27+Math.sin(te*17.4)*.21,Math.sin(ee)),T.copy(_.landing).addScaledVector(P,me),T.y+=.04+Math.sin(ie*Math.PI)*L*.42,i(T,P,.01+O*.027,L*(.17+.63*(1-ie)),o[te%3?4:5],O*(1-ie)*2.1)}h.count=0;for(let te=0;te<h.instanceMatrix.count;te++){let ee=le(),ie=te*2.39996+N,me=.62+le()*.92,Ve=L*(.046+ee*ee*.15);if(W<0){if(!r.visible||te>=32)break;I(P,ie+S*.94),U.position.copy(b).addScaledVector(P,L*(1.16+.86*ee)).addScaledVector(w,L*me*ee*3.1),U.scale.setScalar(Ve*.64*D)}else{let he=W-ee*.078;if(he<0)continue;let rt=(4.5+7.82*ee)*he-9.81*he*he;if(rt<0)continue;P.set(Math.cos(ie),0,Math.sin(ie)),U.position.copy(_.landing).addScaledVector(P,L*(.48+me*(1-Math.exp(-he*2.4))*3.44)),U.position.y+=Ve+rt;let dt=Q?1-Ht(.77*P.x,.77*P.z,l):1;if(dt<.01)continue;U.scale.setScalar(Ve*(1-R(W/1.76))*dt),P.y=1.65-3.1*he,i(U.position,P,.018,.35*me,o[te%3?2:3],O*1.65)}U.scale.x*=.67,U.scale.z*=1.24,U.rotation.set(ie+S*ee*6,S*me*4,ie),U.updateMatrix(),h.setMatrixAt(h.count++,U.matrix)}h.visible=h.count>0,h.visible&&(h.instanceMatrix.needsUpdate=!0)}}var Us=new Set(["classic:orbiting-boulders","classic:ice-prison","classic:ice-counterstrike","classic:barrier-shatter","classic:fade-in","classic:forest-camouflage","classic:repulsion-wave","classic:shared-damage","classic:thorn-counter","classic:smoke-cloak","classic:death-ward","spirit:mist-blade","spirit:last-window","spirit:midnight-fold","frontier:shield-heel","umbra:bastion-of-seals","babylon:command-of-fetters","babylon:chasm-jaws","babylon:temple-trap","babylon:wheel-of-penitence","babylon:iron-day","babylon:tesla-bloom","siege:golden-umbrella"]),Rs=new Set(["grimoire:beyond-the-water-wall","curse:wall-piercer","curse:thunder-wall","pyre:gale-wall","prism:tidal-wall","psyche:protection-sphere","ritual:the-last-wall","siege:pike-wall"]),Qn={bastion:"Bastion",aureole:"Aureole",shield:"Classic shields",wall:"Classic walls"},_s=["hex","prism","tide","prism","glass","prism"];function Es(e,t){return t==="bastion"?_s[e.finish]??"hex":e.hexShield||t==="empower"||t==="grimoire"?"hex":/water|tide|tidal|rain|gale|wind|flood|wave|sand|swell/i.test(e.short+" "+e.element)?"tide":/crystal|prism|ice|frost|mirror|frozen|glass|diamond/i.test(e.short+" "+e.element)?"prism":e.domeShield||e.discShield||t==="aureole"||e.aureoleWard?"glass":"hex"}function Ls(e){let t=Yo(e).ward;if(t)return!!t(e);let a=Ya(e.id);if(Qn[e.kind]||Rs.has(a))return!0;if(Us.has(a))return!1;let o=Qa(e).action;return o==="ward"||o!=="guard"&&Za(e).type==="barrier"}function Ws(e){let t=e.kind,a=Qn[t]??t[0].toUpperCase()+t.slice(1),o=Yo(e).ward?.(e)?"atlas":t==="bastion"?"bastion":t==="aureole"?"aureole":e.aureoleWard?"legacy":null;return{id:e.id,name:e.short,family:a,colors:e.colors.slice(),profile:Es(e,t),native:!!o,renderer:o}}var Bs=$a.filter(Ls).map(Ws).sort((e,t)=>e.family.localeCompare(t.family)||e.id-t.id),qs=new Map(Bs.map(e=>[e.id,e]));function _o(e){return qs.get(Number(e))??null}import*as Je from"three";import*as ho from"three";var Gs={tempest:{draw:Ka.funnel,study:{burn:!0,storm:!0}},orchard:{draw:ea.orchard,study:{hit:.34}},urchin:{draw:ea.urchin,study:{hit:.13}}};function Kn(e,t,a){let o=t.config,i=Gs[o.variant];if(!i)return null;let n=new ho.Group;e.add(n),n.name="Atlas contact";let r=co(n,{colors:a.slice(0,3),seed:o.seed,lod:o.compact?2:0});return c=>{let s=t.events.findLast(u=>u.contact<=c&&u.damage>0&&u.defense==="hit"&&!u.groupWard),l=s?c-s.contact:-1;if(n.visible=l>=0&&l<.93,!n.visible)return;n.position.copy(s.end),n.position.y=.025,n.scale.setScalar(.68+.22*s.radius);let d=l/.93;r.begin(d,0,0),i.draw(r,d,i.study),r.end()}}var Hs={vault:[Ja,.93,1.67,1.87],mantle:[en,1.64,1.62,1.62],rampart:[on,1.54,0,1.63],parry:[(e,t)=>tn(e,t,.65,0,!0),1.54,0,1.05],buckler:[an,1.51,0,1.52]};function Jn(e,t){let[a,o,i,n]=Hs[Ca[t.variant].paint],r=co(e,t),c={value:new ho.Vector3},s={value:-1},l=e.getObjectByName("Medium");return Object.assign(l.material.uniforms,{contact:c,age:s}),{anchor:new ho.Vector3(0,o,i),span:n,tick(d,u,m,f){c.value.copy(u),s.value=m;let p=.49+.11*Math.sin(3*d);if(r.begin(p,0,0,f),a(r,p),r.fog(0,o,i,n,n,.24,1,.15),s.value>=0){let{x:v,y:g,z:x}=c.value,M=Math.exp(-6*m);r.fog(v,g,x,.61,.61,.52,2,1.6*M),r.ring(v,g,x,.11+m*2.7,.032,2,M,Math.PI*.5)}r.end()}}}var js=new Je.Vector3(0,0,1),Ds=[[0,2.1,3.02,3.62],[0,2.98,2.63,2.63],[0,2.8,2.42,3.04],[0,2.4,3,3.4],[0,2.15,2.91,2.91],[0,2.93,.58,2.74]];function Os(e,t){let a={...Xa.get(t.id),lod:2,density:.12,shieldMode:"powered",damage:0};if(t.renderer==="atlas")return Jn(e,a);if(t.renderer==="bastion"){let d=nn(e,a),u=e.children.find(x=>x.userData.pickShield);for(let x of e.children)x.visible=x===u;let m=u.material.uniforms;u.geometry.computeBoundingBox();let f=u.geometry.boundingBox,p=f.getSize(new Je.Vector3),v={...a,shieldMode:"impact"},{p:g}=ta(u.geometry,v);return(g.z<0||g.y<1)&&(g=ta(u.geometry,{...v,impactZ:f.max.z}).p),{anchor:g,span:Math.max(p.x,p.y,2)*.5,tick(x,M,h,b){d(x),e.userData.setGuarded(),m.site.value.copy(M),m.shine.value=b,m.hit.value=h,m.force.value=a.force??1}}}let o=(t.renderer==="legacy"?rn:sn)(e,a),i=e.getObjectByName("Aureole / Laminated light");for(let d of e.children)d.visible=d===i;let n=i.material.uniforms,[r,c,s,l]=Ds[n.hand.value];return{anchor:new Je.Vector3(r,c,s),span:l,tick(d,u,m,f){o(.47*a.duration),n.zt.value=d,n.hitA.value.copy(u),n.phaseA.value=m,n.forceA.value=m<0?0:Math.exp(-5.3*m),n.afterglow.value=f,n.restore.value=f}}}function Ns(e,t){let[a,o,i]=t.colors.map(c=>new Je.Color(c)),n={low:{value:a},mid:{value:o},high:{value:i},clock:{value:0},mode:{value:["hex","prism","tide","glass"].indexOf(t.profile)},contact:{value:new Je.Vector3},age:{value:-1},gain:{value:1}},r=new Je.Mesh(new Je.CircleGeometry(1,80),we({uniforms:n,transparent:!0,side:Je.DoubleSide,depthWrite:!1,forceSinglePass:!0,vertexShader:`
      varying vec2 p;
      void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
      uniform vec3 low,mid,high,contact;
      uniform float clock,mode,age,gain;
      varying vec2 p;
      void main(){
        float r=length(p);
        vec2 q=5.*p;
        vec2 period=vec2(1.,1.73205);
        vec2 a=mod(q+.5*period,period)-.5*period,b=mod(q,period)-.5*period;
        vec2 delta=dot(a,a)<dot(b,b)?a:b;
        vec2 d=abs(delta);
        float edge=.5-max(d.x,dot(d,vec2(.5,.866025)));
        float detail=1.-smoothstep(.0,.038+fwidth(edge),edge);
        if(mode==1.)detail=1.-smoothstep(.0,.07,abs(fract(q.x+q.y)-.5));
        if(mode==2.)detail=pow(.5+.5*cos(r*43.+2.*sin(p.x*8.)-clock*4.),6.);
        if(mode==3.)detail=pow(r,6.);
        float dist=length(p-contact.xy);
        float cellDist=length(p-delta/5.-contact.xy);
        float delay=max(.0,cellDist-.12)*.17;
        float hit=step(delay,age)*exp(-9.*max(0.,age-delay)-2.*cellDist);
        float wave=step(0.,age)*exp(-32.*abs(dist-4.*age)-4.*max(age,0.));
        float rim=smoothstep(.949,.99,r);
        float line=detail*.41+rim*.88+hit+wave;
        vec3 c=mix(low,mid,.39+.41*r)+high*(.76*line+hit*.3);
        gl_FragColor=vec4(c,gain*min(.92,.17+.72*line));
        #include <colorspace_fragment>
      }
    `}));return r.name="Projected barrier",r.renderOrder=4,e.add(r),{anchor:new Je.Vector3,span:1,tick(c,s,l,d){n.clock.value=c,n.contact.value.copy(s),n.age.value=l,n.gain.value=d}}}function ei(e,t){let a=_o(t);if(!a)return null;let o=new Je.Group;o.name=a.name,o.visible=!1;let i=a.native?Os(o,a):Ns(o,a),n=new Je.Vector3,r=new Je.Quaternion;e.add(o);function c(s,l,d,u,m=null,f=-1,p=1){o.visible=p>0&&u>0,o.visible&&(o.quaternion.setFromUnitVectors(js,n.copy(d).normalize()),o.scale.setScalar(u/i.span),o.position.copy(l).sub(n.copy(i.anchor).multiplyScalar(o.scale.x).applyQuaternion(o.quaternion)),r.copy(o.quaternion).invert(),n.copy(m??l).sub(o.position).applyQuaternion(r).divideScalar(o.scale.x),i.tick(s,n,m?f:-1,Math.min(1,p)))}return{update:c,dispose:()=>eo(o)}}import*as go from"three";import*as Te from"three";var ti=new Te.Vector3(0,0,1),$s=`
  varying vec2 p;
  void main(){
    p=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`;function oi(e,t,a=0,o=!1){return we({uniforms:{low:{value:e[0]},body:{value:e[1]},edge:{value:e[2]},core:{value:e[3]},stamp:{value:0},gain:{value:1},flavor:{value:a}},vertex:$s,fragment:`
      uniform vec3 low,body,edge,core;
      uniform float stamp,gain,flavor;
      varying vec2 p;
      float ridge(float x,float k){return exp(-abs(x)*k);}
      `+t,fragmentChunks:["hash21_a","noise2d","fbm3"],transparent:!0,depthWrite:!1,side:Te.DoubleSide,forceSinglePass:!0,blending:o?Te.NormalBlending:Te.AdditiveBlending})}var Xs=`
 void main(){
   float u=p.x,v=p.y;
   float n=fbm(vec2(u*6.-stamp*2.7,v*3.+stamp*.57));
   float filament=sin(27.*v+7.*n+4.*u);
   float erosion=n*.49+.16*filament;
   float bodyMask=smoothstep(.02,.66,v+erosion-.24);
   float hot=ridge(v-.953,74.);
   float thin=ridge(v-.81-.05*n,110.);
   float curl=0.;
   if(flavor<.5){
     bodyMask*=smoothstep(.05,.4,n+v*.53);
     curl=.3*ridge(v-.34-.23*n,14.);
   }else if(flavor<1.5){
     bodyMask*=.18;
     curl=ridge(filament-.94,8.)*.68+ridge(v-.55-.3*sin(u*5.+stamp),52.)*.75;
   }else if(flavor<2.5){
     bodyMask*=.38;
     curl=.52*ridge(v-.5,34.)+.5*ridge(v-.23,60.);
   }else if(flavor<3.5){
     bodyMask*=.55+.45*step(.45,fract(u*19.+v*4.));
     curl=.38*ridge(fract(17.*u+v*5.)-.49,32.);
   }else if(flavor<4.5){
     bodyMask=.74*smoothstep(.18,.32,v+.14*filament);
     curl=ridge(v-.29-.12*n,68.);
   }else{
     bodyMask*=.42;
     curl=.72*ridge(v-.42-.21*sin(u*9.+stamp),58.);
   }
   float fade=smoothstep(0.,.09,u)*(1.-smoothstep(.952,1.,u));
   vec3 col=mix(low,body,smoothstep(.18,.89,v));
   col=mix(col,edge,smoothstep(.78,.97,v));
   col+=hot*core*2.+thin*edge*.73+curl*edge;
   float alpha=clamp(bodyMask+hot+.66*thin+curl,0.,1.);
   gl_FragColor=vec4(col,alpha*fade*gain*(1.-smoothstep(.97,1.,v)));
 }`;function Eo(e,t,a,o=40){let i=new Te.BufferAttribute(new Float32Array(6*(o+1)),3).setUsage(Te.DynamicDrawUsage),n=new Te.BufferAttribute(new Float32Array(4*(o+1)),2),r=[];for(let f=0;f<=o;f++){let p=2*f;n.setXY(p,f/o,0),n.setXY(p+1,f/o,1),f<o&&r.push(p,p+2,p+1,p+1,p+2,p+3)}let c=new Te.BufferGeometry().setAttribute("position",i).setAttribute("uv",n).setIndex(r),s=oi(t,Xs,a,a===4),l=new Te.Mesh(c,s);l.frustumCulled=!1,l.renderOrder=5,l.visible=!1,e.add(l);let d=new Te.Vector3,u=new Te.Vector3;function m(f,p,v){if(l.visible=p>.001,!!l.visible){s.uniforms.stamp.value=f,s.uniforms.gain.value=p;for(let g=0;g<=o;g++)v(g/o,d,u),d.toArray(i.array,g*6),u.toArray(i.array,g*6+3);i.needsUpdate=!0}}return{mesh:l,draw:m}}var Ys=`
  void main(){
    vec2 v=(p-.5)*2.;
    float d=length(v);
    if(d>1.) discard;
    float a=atan(v.y,v.x)+stamp;
    float s=6.2831853/6.;
    float hex=cos(floor(.5+a/s)*s-a)*d;
    float notches=step(.73,cos(a*42.))*smoothstep(.72,.74,d)*(1.-smoothstep(.85,.87,d));
    float inner=ridge(d-.53,98.)*.65+ridge(hex-.51,92.)*.83;
    float outer=ridge(d-.92,120.)+ridge(d-.89,105.)*.52+notches*.67;
    float flare=ridge(d-.9,14.)*.28+ridge(hex-.52,10.)*.24;
    if(flavor==1.){
      inner=0.;outer=ridge(d-.86,76.)+.47*ridge(d-.68,48.);
      flare=.32*ridge(d-.87,12.);
    }
    if(flavor==2.){
      vec2 cell=v*4.;
      vec2 r=vec2(1.,1.732);
      vec2 x=mod(cell,r)-r*.5,y=mod(cell+r*.5,r)-r*.5;
      vec2 h=abs(dot(x,x)<dot(y,y)?x:y);
      float dist=max(h.x,dot(h,vec2(.5,.866)));
      inner=ridge(dist-.5,57.)*.36;
      float wave=fract(stamp*1.65);
      flare=.22+.22*ridge(d-wave,20.);
      outer+=ridge(d-.96,75.);
    }
    float light=inner+outer;
    vec3 col=mix(body,edge,clamp(light,0.,1.))+core*pow(min(1.,light),3.)*.8;
    gl_FragColor=vec4(col,clamp(light+flare,0.,1.)*gain);
  }`;function nt(e,t,a=0,o){let i=oi(t,Ys,a),n=new Te.Mesh(new Te.PlaneGeometry(2,2),i);return o&&(n.userData.renderPart=o),n.visible=!1,n.renderOrder=4,e.add(n),(r,c,s,l,d,u=1)=>{if(n.visible=l>.001&&s>.001,!n.visible){i.uniforms.gain.value!==0&&(n.position.set(0,0,0),n.scale.setScalar(1),n.quaternion.identity(),i.uniforms.gain.value=i.uniforms.stamp.value=0);return}n.position.copy(r),n.scale.set(s*u,s,1),n.quaternion.setFromUnitVectors(ti,c),i.uniforms.gain.value=se(l),i.uniforms.stamp.value=d}}function Lo(e,t){let a=new Te.MeshBasicMaterial({transparent:!0,blending:Te.AdditiveBlending,depthWrite:!1}),o=new Te.InstancedMesh(new Te.OctahedronGeometry(1),a,t);o.instanceMatrix.setUsage(Te.DynamicDrawUsage),o.frustumCulled=!1,o.renderOrder=8,o.count=0,e.add(o);let i=new Te.Object3D,n=new Te.Color,r=new Te.Vector3;function c(s,l,d,u,m,f=1){f<.005||d<1e-4||o.count>=t||(i.position.copy(s),i.quaternion.setFromUnitVectors(ti,r.copy(l).normalize()),i.scale.set(d,d,u),i.updateMatrix(),o.setMatrixAt(o.count,i.matrix),o.setColorAt(o.count++,n.copy(m).multiplyScalar(f)))}return{emit:c,clear(){o.count=0},flush(){o.visible=o.count>0,o.count&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0)}}}function ai(e,t,a,o){let i=t.variant==="cloud",n=new go.Vector3(0,1,0),r=n.clone(),c=r.clone(),s=new go.Vector3(0,-1,0),l=nt(e,a,1),d=i?null:nt(e,a),u=i?null:nt(e,a,1),m=["#071323","#172338","#435476","#a2d0ff"].map(v=>new go.Color(v)),f=i?Array.from({length:9},()=>mt(e,m,0)):[],p=mt(e,a,1);return(v,g,x)=>{let M=x[0],h=R((v-g.ready+.09)/(M.launch-g.ready+.09)),b=v-M.contact-M.hold,w=h*(1-R(b/.57)),C=v-M.launch,A=i?Math.max(0,Math.sin(C*39))**6:0,T=R((C+.125)/.14)*(1-R(b/.28)),P=.66+.31*g.power;r.copy(M.end),r.y=.018,l(r,n,(.49+1.41*h)*P,w*(M.groupWard?0:.57),-v*1.35);let U=M.origin;if(d?.(U,s,(1+1.61*h)*P,w,v*.69),u?.(U,s,(.84+.89*h)*P,w,-v*.47),p(U,s,P*1.34,P*1.34,P*.88,v,w*(.45+.47*T),0,h,M.seed),w<.002)return;if(i){m[2].set("#435476").lerp(a[1],T*.68),m[3].set("#acc5df").lerp(a[3],A*.7);let y=Me(M.seed,23);for(let[S,z]of f.entries()){let F=S*2.39996+v*.26,k=Math.sqrt(S/8)*2.65*(1+.66*(1-h)),_=(1.68+y()*.84)*(.63+.37*w);r.copy(U),r.x+=Math.cos(F)*k,r.y+=.36+y()*.52+.2*Math.cos(F*2.3),r.z+=Math.sin(F)*k*.8,z(r,n,_*1.42,_,_*.87,v*.46,w*.94,0,.61+.3*A,M.seed+S)}}let I=Me(M.seed,39);for(let y=0;y<97;y++){let S=y*2.39996+v*.83,z=(I()+v*(i?1.63:.92))%1,F=(i?2.54:1.55)*Math.sqrt(I())*P;r.set(U.x+F*Math.cos(S),U.y,U.z+F*Math.sin(S)),i?(r.y-=z*2.43,c.set(.08,-1,.014),o(r,c,.007,.13,a[2],w*(1-z)*.94)):(r.y-=z*Math.min(U.y-M.end.y,Math.max(0,C)*25+.38),c.set(-Math.sin(S),.34,Math.cos(S)),o(r,c,.014,.074,a[y%3?2:3],w*(1-z)*1.5))}}}import*as et from"three";var Zs=new et.Vector3(0,1,0),Pt=e=>({value:e});function Qs(e,t){let a=we({uniforms:t,transparent:!0,side:et.BackSide,depthWrite:!1,fragmentChunks:["hash21_a"],vertex:`
      varying vec3 eye,exitPoint;
      void main(){
        eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
        exitPoint=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragment:`
      varying vec3 eye,exitPoint;
      uniform mat4 projectionMatrix,modelViewMatrix;
      uniform float age,seed,nova,energy;
      uniform vec3 ash,body,edge,core;
      void main(){
        vec3 ray=normalize(exitPoint-eye);
        vec3 side=(exitPoint+sign(ray))/(ray+vec3(.000001));
        float span=min(length(exitPoint-eye),min(side.x,min(side.y,side.z)));
        if(span<=0.)discard;
        const int steps=36;
        vec3 stepRay=ray*(span/float(steps));
        vec3 p=exitPoint-ray*span+stepRay*(.21+.58*hash(gl_FragCoord.xy));
        vec3 color=vec3(0.),depthPos=p;
        float alpha=0.;
        float open=smoothstep(.04,.47,age);
        float cool=smoothstep(.31,1.16,age);
        float time=age*4.7+seed;
        for(int i=0;i<steps;i++){
          float r=length(p.xz);
          float cap=.075+.28*open+.12*cool;
          vec3 q=p*5.7+vec3(seed,-time*1.35,time*.43);
          q+=sin(q.zxy*1.28+time)*.66;
          float lobes=dot(sin(q),cos(q.zxy+sin(q.yzx*1.43)));
          float curl=dot(sin(q*2.85),cos(q.yzx*2.1));
          float grain=dot(sin(q*6.37),cos(q.zxy*5.6));
          float fold=.099*lobes+.057*curl+.031*grain;
          float ring=length(vec2(r-.38*open,(p.y-cap)*1.17))-(.54-.25*open-.11*cool);
          float stem=length(vec2(r*1.21,(p.y+.13)*.56))-(.39-.2*open+.06*nova);
          float skirt=length(vec2(r-.61*open,(p.y+.26)*1.37))-.185*(1.-cool);
          float d=min(ring,min(stem,skirt))+fold+.095*cool;
          float bounds=1.-smoothstep(.76,1.,max(r,abs(p.y)));
          float mass=(1.-smoothstep(-.085,.14,d))*bounds;
          if(mass>.001){
            float heat=clamp(.58-d*1.34+curl*.154+grain*.061-.27*p.y-.69*cool,0.,1.);
            float lace=exp(-abs(d-.014)*18.)*(1.-cool)*smoothstep(.32,.68,heat);
            vec3 soot=mix(ash*.37,vec3(.052,.04,.05),cool);
            vec3 c=mix(soot,body,smoothstep(.12,.59,heat));
            c=mix(c,edge,smoothstep(.48,.92,heat));
            c+=core*(pow(heat,6.)*(1.36+.56*nova)+lace*.33);
            float a=clamp(mass*(.2+.22*lace)*span,0.,1.);
            if(alpha<.04)depthPos=p;
            color+=(1.-alpha)*a*c;
            alpha+=(1.-alpha)*a;
            if(alpha>.99)break;
          }
          p+=stepRay;
        }
        if(alpha<.012)discard;
        vec4 clip=projectionMatrix*modelViewMatrix*vec4(depthPos,1.);
        gl_FragDepth=.5+.5*clip.z/clip.w;
        gl_FragColor=vec4(color/max(alpha,.001),alpha*energy);
      }`}),o=new et.Mesh(new et.BoxGeometry(2,2,2),a);return o.name="Rolling fire cloud",o.renderOrder=3,e.add(o),o}function ni(e,t,a){let o=Pt(0),i=we({uniforms:{...t,rapid:o,tilted:Pt(Number(a))},transparent:!0,blending:et.AdditiveBlending,depthWrite:!1,forceSinglePass:!0,side:et.DoubleSide,chunks:["hash21_a","noise2d","fbm3"],vertex:`
      varying vec2 plane;
      void main(){
        plane=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragment:`
      varying vec2 plane;
      uniform float age,rapid,seed,nova,tilted;
      uniform vec3 body,edge,core;
      void main(){
        float r=length(plane);
        if(r>1.17)discard;
        vec2 dir=plane/max(.001,r);
        float f=fbm(plane*7.-dir*age*6.+seed);
        float rush=fbm(dir*22.+r*5.+age);
        float wave=exp(-abs(r-1.)*83.);
        float inner=exp(-abs(r-.82-.076*f)*112.);
        float flame=exp(-abs(r-.71-.29*f)*12.)*rush;
        float spokes=pow(rush,4.)*smoothstep(.31,.77,r)*(1.-smoothstep(.83,1.12,r));
        float power=wave*(.75+f)+inner*.43+flame*.87+spokes*(1.+nova*1.56);
        vec3 col=mix(body,edge,clamp(f+.47*tilted,0.,1.))+core*(wave+inner*.69+spokes*2.);
        gl_FragColor=vec4(col,rapid*min(1.,power));
      }`}),n=new et.Mesh(new et.PlaneGeometry(2.4,2.4),i);return n.name=a?"Stellar corona":"Blast wave",n.renderOrder=5,e.add(n),(r,c,s,l,d)=>{n.visible=d>.002&&r>.001,n.scale.setScalar(r),n.position.y=l,n.rotation.set(-Math.PI/2+s,c,0,"YXZ"),o.value=d}}function ii(e,t,a){let o=new et.Group;o.name="Orb detonation",o.visible=!1,e.add(o);let i={age:Pt(0),nova:Pt(0),seed:Pt(0),energy:Pt(0),ash:Pt(t[0]),body:Pt(t[1]),edge:Pt(t[2]),core:Pt(t[3])},n=Qs(o,i),r=ni(o,i,!1),c=ni(o,i,!0),s=mt(o,t,0),l=new et.Vector3,d=new et.Vector3;return function(m,f,p){let v=p[0];if(o.visible=!!v&&v.blastRadius>0&&v.defense!=="evade"&&!v.groupWard&&m>=v.contact&&m<v.contact+1.2,!o.visible)return;o.position.copy(v.end);let g=m-v.contact,x=v.variant==="supernova",M=v.blastRadius,h=Math.min(M,g*12),b=h/M,w=v.seed%541*.067,C=1-R((g-.37)/.83),A=1-R((g-M/12)/.35),T=1-R(g/.23);i.age.value=g,i.energy.value=C*.97,i.seed.value=w,i.nova.value=Number(x);let P=.29+h*(x?.79:.86);n.scale.set(P,P*(x?1.1:.88),P),n.position.y=P*(.12+g*.37),r(h,w,0,.041-v.end.y,A),c(h*.92,w+g*.86,.28+g*.46,.23*P,x?A*.76:0),l.set(0,.1*P,0),s(l,Zs,P,P,P*(x?1.6:.93),g,T,3,b,v.seed);let U=Me(v.seed,173);for(let I=0;I<(x?310:182);I++){let y=I*2.399963+w,S=U()*.105,z=.4+U()*.83,F=U(),k=U(),_=g-S;if(_<=0)continue;let W=x&&I%5===0,V=Math.min(g*12,M*z*(1-Math.exp(-_*3.1)));d.set(Math.cos(y),F*.97-.28,Math.sin(y)),W&&d.set(.16*Math.sin(y),1.2+.29*F,.16*Math.cos(y)),l.copy(v.end).addScaledVector(d,V),l.y+=_*(2.5-5.7*_),It(l,g,v.seed,.13*se(_*5)),!(l.y<0)&&(d.y-=_*.79,a(l,d,.009+.019*k,(.052+.41*k)*(1-.73*se(g)),t[I%4?2:3],C*(1.15+k)))}if(T>.001)for(let I=0;I<19;I++){let y=w+I*2.39996;d.set(Math.cos(y),Math.sin(y),Math.sin(y*5)),a(v.end,d,.043*(.42+.58*T),M*(x?.63:.54)*(.36+.64*T),t[3],T*2.3)}}}import*as Le from"three";function Ks(e,t){let o=g=>new Le.BufferAttribute(new Float32Array(6144*g),g).setUsage(Le.DynamicDrawUsage),i=o(3),n=o(3),r=o(4),c=new Le.BufferAttribute(new Uint16Array(3072*6),1).setUsage(Le.DynamicDrawUsage),s=new Le.BufferGeometry().setIndex(c).setAttribute("position",i).setAttribute("flow",n).setAttribute("profile",r),l=we({uniforms:{body:{value:t[1]},edge:{value:t[2]},core:{value:t[3]}},transparent:!0,blending:Le.AdditiveBlending,depthWrite:!1,side:Le.DoubleSide,forceSinglePass:!0,vertex:`
      attribute vec3 flow;
      attribute vec4 profile;
      varying vec3 bolt;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        vec3 axis=mat3(modelViewMatrix)*flow;
        vec2 tangent=axis.xy-eye.xy*axis.z/min(-.0001,eye.z);
        vec2 lateral=normalize(vec2(-tangent.y,tangent.x)+vec2(.00001));
        eye.xy+=lateral*profile.x*profile.y;
        gl_Position=projectionMatrix*eye;
        bolt=vec3(profile.x,profile.zw);
      }`,fragment:`
      varying vec3 bolt;
      uniform vec3 body,edge,core;
      void main(){
        float x=abs(bolt.x);
        float aa=clamp(.51*fwidth(bolt.x),.008,.49);
        float hot=1.-smoothstep(.028,.081+aa,x);
        float skin=exp(-x*10.4);
        float halo=exp(-x*3.65)*(1.-smoothstep(.56,1.,x));
        float surge=bolt.z;
        vec3 rgb=body*(.86+.25*surge)+edge*skin*1.35+core*hot*(1.9+surge);
        float light=hot+skin*.63+halo*(.48+.38*surge);
        gl_FragColor=vec4(rgb,clamp(light*bolt.y,0.,1.));
      }`}),d=new Le.Mesh(s,l);d.name="Forked lightning",d.frustumCulled=!1,d.visible=!1,d.renderOrder=7,e.add(d);let u=0,m=0,f=new Le.Vector3,p=new Le.Vector3;function v(g,x,M,h,b,w=0,C=-1){let A=x*se(M),T=Math.ceil(A);if(!(!T||b<.006||u+2*(T+1)>3072*2)){p.lerpVectors(g[T-1],g[T],A-T+1);for(let P=0;P<=T;P++){let U=P===T?p:g[P];f.subVectors(P>=T-1?p:g[P+1],g[Math.max(0,P-1)]);let I=Math.min(P,A)/x,y=Math.exp(-Math.abs(I-C)*11),S=h*(1-w*I)*(.9+.12*Math.sin(P*8.46)+.41*y),z=b*(1-w*I*I)*(.93+.56*y);for(let _=0;_<2;_++)i.setXYZ(u,U.x,U.y,U.z),n.setXYZ(u,f.x,f.y,f.z),r.setXYZW(u,_?1:-1,S,z,y),u++;if(!P)continue;let F=u-4,k=c.array;k[m++]=F,k[m++]=F+2,k[m++]=F+1,k[m++]=F+1,k[m++]=F+2,k[m++]=F+3}}}return{draw:v,reset(){u=m=0},flush(){if(d.visible=m>0,s.setDrawRange(0,m),!!m)for(let g of[i,n,r,c])g.clearUpdateRanges(),g.addUpdateRange(0,g===c?m:u*g.itemSize),g.needsUpdate=!0}}}var Wo=e=>Array.from({length:e+1},()=>new Le.Vector3),Js=new Le.Vector3(0,1,0),el=new Le.Vector3(1,0,0),wu=2*Math.PI;function ri(e,t,a,o=!1){let i=Ks(e,t),n=Wo(64),r=Wo(32),c=Wo(16),s=Wo(8),l=new Le.Vector3,d=new Le.Vector3,u=new Le.Vector3,m=new Le.Vector3,f=new Le.Vector3,p=new Le.Vector3,v=0,g=0;function x(b,w,C,A,T,P){let U=b.length-1;b[0].copy(w),b[U].copy(C);let I=Me(T,P),y=Me(T,P+1e3+v),S=Me(T,P+1001+v),z=.18;for(let F=U/2;F>=1;F/=2){for(let k=F;k<U;k+=2*F){let _=I()-.5,W=I()-.5,V=(y()*(1-g)+S()*g-.5)*z+_*(1-z*.53),L=(y()*(1-g)+S()*g-.5)*z+W*(1-z*.53);b[k].lerpVectors(b[k-F],b[k+F],.5).addScaledVector(d,V*A).addScaledVector(u,L*A)}z=Math.min(1,z+.23),A*=.655}}function M(b,w,C,A,T,P){if(C<.015)return;let U=Me(A,730);for(let I=0;I<(o?3:P);I++){let y=I*2.39996+T*3;f.set(Math.cos(y),U()*2-1,Math.sin(y)).normalize(),m.copy(b).addScaledVector(f,w*(.5+.62*U())),m.y=Math.max(.035,m.y),x(s,b,m,w*.53,A,800+I),i.draw(s,8,1,.13*w+.043,C*(.78+.22*Math.sin(T*44+I)),.87),a(m,f,.013,.064,t[2],C*.87)}}function h(b,w,C,A){let T=w-b.contact,P=b.hold??.23,U=b.defense==="evade",I=b.variant==="thunder"||b.variant==="cloud",y=A&&!I?C:b.origin,S=ft(b,w);if(w<b.launch||T>P+.105)return;let z=y.distanceTo(b.end);if(z<1e-4)return;l.subVectors(b.end,y).normalize(),d.crossVectors(l,Math.abs(l.y)>.94?el:Js).normalize(),u.crossVectors(d,l).normalize();let F=b.radius??1,k=b.seed,_=Math.min(1.34,z*.16)*(I?1.26:1),W=(.84+.16*Math.cos(w*86+k))*(1-R((T-P*.5)/(P*.5+.105))),V=(I?.54:.38)*Math.sqrt(F),L=T<0?S:1-T*8;if(x(n,y,b.end,_,k,1),i.draw(n,64,S,V,W,0,L),!o)for(let j=0;j<=32;j++){let G=Math.sin(Math.PI*j/32)*_*.15,$=j*.51+w*14;r[j].copy(n[2*j]).addScaledVector(u,G*Math.sin($)).addScaledVector(d,G*Math.cos($))}o||i.draw(r,32,S,V*.28,W*.66,0,L);let q=Me(k,402),Q=Math.min(o?2:10,Math.ceil(z*1.35));for(let j=0;j<Q;j++){let G=Math.floor(4+52*(j+.58*q())/Q),$=se((S-G/64)*6);if(!$)break;let H=j*2.39996+q()*1.34,E=_*(.43+.94*q());f.copy(l).multiplyScalar(.48+q()*.49).addScaledVector(d,Math.cos(H)).addScaledVector(u,Math.sin(H)),m.copy(n[G]).addScaledVector(f,E),m.y=Math.max(.04,m.y),x(c,n[G],m,.47*E,k,31+j),i.draw(c,16,$,V*.41,W*(.65+.25*q()),.83),j%2===0&&$>.5&&(m.copy(c[8]).addScaledVector(f,E*.24).addScaledVector(u,-E*.42),x(s,c[8],m,.21*E,k,61+j),i.draw(s,8,$*2-1,V*.14,W*.58,.9));let X=Math.floor(16*$);p.copy(c[X]).addScaledVector(f,w*7%1*.095),a(p,f,.011,.078,t[4],W*.89)}if(!U&&S>.74){let j=(.19+.83*R((T+.015)/.14))*F;M(b.end,j,W*R((S-.74)/.26),k+109,w,8)}}return function(w,C,A,T){if(i.reset(),v=Math.floor(w*22),g=R((w*22-v-.53)/.47),T.length&&w>=C.ready){let P=se((w-C.ready)/Math.max(.001,C.release-C.ready)),U=R(P)*(1-R((w-C.release)/.18));d.set(1,0,0),u.set(0,1,0),M(A,(.22+.78*P)*(C.power??1),U,T[0].seed+718,w,9);for(let I=0;I<T.length;I++)h(T[I],w,A,I===0)}i.flush()}}import*as Rt from"three";import*as Ce from"three";import*as si from"three";var li=e=>Math.hypot(e.end.x-e.origin.x,e.end.z-e.origin.z),ci=(e,t)=>(.87+.28*e.radius)*(.55+.45*R(t/.19));function ha(e,t,a,o){let i=ft(e,t),n=ci(e,i),r=li(e),c=Math.max(0,t-e.contact)*12*Math.hypot(e.heading.x,e.heading.z),s=Math.atan2(e.fan*1.35*Math.PI*Math.cos(Math.PI*i),r+c),l=Math.max(-1,Math.min(1,(a-.045)/n-1)),d=n*(Math.sqrt(1-l*l)-.56),u=.28*n*l*e.fan*.58,m=i*(r+c)+d*Math.cos(s)-u*Math.sin(s),f=1.35*e.fan*Math.sin(Math.PI*i)+d*Math.sin(s)+u*Math.cos(s);return o.set(e.origin.x+m*e.side.z+f*e.side.x,a,e.origin.z-m*e.side.x+f*e.side.z)}function ui(e,t,a,o){let i=new si.Group;i.name="Crescent Furrows",e.add(i);let n=co(i,{colors:a.slice(0,3),seed:t.seed,lod:t.compact?2:0,density:Math.min(1,5/t.shots)},"line rock box"),r=()=>{i.visible=!1};function c(s,l){let d=s-l.launch,u=s-l.contact,m=l.defense==="evade",f=m?o:.13;if(d<0||u>f+.42){r();return}let p=ft(l,s),v=li(l),g=m?Math.max(u,0)*12*Math.hypot(l.heading.x,l.heading.z):0,x=R(d/.055)*(1-R(u/f)),M=1-R((u-f)/.42);i.visible=!0,i.position.copy(l.origin).setY(0),i.rotation.y=-Math.atan2(l.heading.z,l.heading.x);let h=ci(l,p);n.begin(.1+.8*p,0,0),ln(n,0,0,v+g,0,l.fan*1.35,p,h,l.fan*.58,p*Math.max(1,Math.round(l.flight/.65))%1,d,x,M,l.seed&2047),n.end()}return{update:c,hide:r}}import*as ce from"three";var di=new ce.Vector3(0,1,0),tl=new ce.Vector3,Xt=e=>new ce.MeshStandardMaterial({color:e,metalness:.48,roughness:.36});function Ct(e,t,a,o,i=0,n=0,r=0){let c=new ce.Mesh(a,o);return c.name=t,c.position.set(i,n,r),e.add(c),c}function ga(e,t,a,o,i,n){let r=Ct(e,t,new ce.CylinderGeometry(o,o,n-i,8),a,0,0,(i+n)/2);return r.rotation.x=Math.PI/2,r}var fi=e=>e==="crossbow"?.56:.78;function ya(e,t,a=[]){let o=t==="crossbow",i=fi(t),n=new ce.Group;n.name=o?"bolt":"arrow",e.add(n);let r=Xt(16760677),c=new ce.MeshBasicMaterial({color:a[2]??7987199,side:ce.DoubleSide}),s=Xt(15003647);s.emissive.set(a[1]??5275792).multiplyScalar(.48);let l=o?.091:.116;ga(n,"shaft",Xt(5320996),o?.013:.011,-i,-l*.65),ga(n,"ferrule",r,.023,-l-.045,-l*.71),ga(n,"nock",r,.021,-i,-i+.04);let d=Ct(n,"broadhead",new ce.ConeGeometry(o?.034:.047,l,4),s,0,0,-l*.5);d.rotation.x=Math.PI/2,o||(d.scale.z=.38);let u=new ce.Shape;u.moveTo(0,.01),u.lineTo(.048,.019),u.lineTo(.17,.064),u.lineTo(.145,.013),u.closePath();let m=new ce.ShapeGeometry(u).rotateY(-Math.PI/2);for(let f=0;f<3;f++){let p=Ct(n,"fletching",m,c,0,0,-i+.026);p.rotation.z=f*Math.PI*2/3,p.scale.set(1,o?.61:.74,o?.63:.81)}return n}function ol(e,t,a,o,i,n,r,c){let s=new ce.Group,l=new ce.Group,{bright:d,dark:u,bronze:m,string:f}=c;e.add(s),s.rotation.z=a?-t*Math.PI/2:t<0?Math.PI:0,s.add(l),l.position.set(0,r,n);let p=[[0,0],[.23,.16],[.52,-.08],[.78,-.91],[.91,-1.18],[1,-1]].map(([w,C])=>new ce.Vector3(0,o*w,i*C)),v=new ce.CatmullRomCurve3(p),g=Ct(l,"limb",new ce.TubeGeometry(v,20,.034,7),d);g.scale.x=a?1.12:.84;let x=Ct(l,"inlay",new ce.TubeGeometry(v,18,.013,6),u,0,0,.026);x.scale.x=1.44;let M=Ct(l,"limb_nock",new ce.OctahedronGeometry(.048),m,0,o,-i);M.scale.y=1.52,Ct(l,"pivot",new ce.CylinderGeometry(.053,.047,.095,8),m).rotation.z=Math.PI/2;let h=Ct(s,"bowstring",new ce.CylinderGeometry(.006,.006,1,5),f),b=new ce.Vector3;return(w,C)=>{l.rotation.x=-w,b.copy(M.position).applyQuaternion(l.quaternion).add(l.position),b.z-=C,h.position.copy(b).multiplyScalar(.5),h.position.z+=C,h.scale.y=b.length(),h.quaternion.setFromUnitVectors(di,b.normalize())}}function mi(e,t,a=[]){let o=t==="crossbow",{group:i,sockets:n}=e.rig,{weapon_hilt:r,weapon_tip:c,weapon_base:s,weapon_mid:l}=n;r.getObjectByName("weapon_bow").visible=!1;let d=new ce.Group;d.name=o?"combat_crossbow":"combat_bow",r.add(d);let u=Xt(3159362),m=Xt(13228531),f=Xt(16167252),p=Xt(6895398),v={dark:u,bright:m,bronze:f,string:new ce.MeshBasicMaterial({color:16770732})},g=o?.24:0,x=o?.062:.19,M=o?.5:.605,h=o?.155:.195,b=g-h,w=o?.388:.422,C=[-1,1].map(j=>ol(d,j,o,M,h,g,x,v)),A=(j,G,$,H,E,X,D,Y)=>Ct(d,j,new ce.BoxGeometry(X,D,Y),G,$,H,E);if(o){A("stock",p,0,-.091,-.205,.108,.103,.915),A("butt",u,0,-.145,-.613,.126,.184,.142).rotation.x=.22,A("trigger_grip",u,0,-.202,-.366,.089,.224,.098).rotation.x=.26,A("trigger",f,0,-.157,-.281,.026,.076,.027).rotation.x=.27,A("latch",f,0,-.036,-.33,.094,.069,.047),A("front_mount",f,0,-.1,g,.174,.078,.074);for(let j of[-1,1])A("mount_cheek",f,j*.072,-.046,g,.038,.108,.075),A("rail",m,j*.043,-.035,-.078,.023,.032,.653)}else{A("riser",u,-.043,0,0,.042,.385,.074),Ct(d,"grip",new ce.CylinderGeometry(.039,.039,.19,9),p,0,-.119,0);for(let j of[-1,1])A("fitting",f,0,j*x,0,.095,.037,.092);A("arrow_rest",f,0,-.033,0,.104,.022,.038)}let T=ya(d,t,a);T.name="loaded_"+T.name;let P=new ce.Vector3,U=new ce.Vector3,I=new ce.Vector3,y=new ce.Quaternion,S=new ce.Quaternion,z=new ce.Matrix4,F=new ce.Vector3(0,o?-.175:-.119,o?-.357:0);d.position.copy(F).negate();function k(j){let G=n["hand_"+j],$=i.getObjectByName("dummy_hand_"+j),H=i.getObjectByName("dummy_shadow_hand"+j);return E=>{I.copy(E).applyQuaternion(y).add(P),$.position.copy(I),H.position.x=I.x-.08,H.position.z=I.z-.06,H.scale.setScalar(.34+I.y*.08),G.position.copy(G.parent.worldToLocal(i.localToWorld(I))),G.updateWorldMatrix(!1,!1)}}let _=k("R"),W=k("L"),V=new ce.Vector3,L=Math.hypot(M,h),q=M+x;function Q(j,G,$,H,E){let X=R(H*1.52)*(1-R(E)),D=G.launches?.findIndex(te=>te>j)??(j<G.release?0:-1),Y=D>0?G.launches[D]:G.release,B=D>0?(j-G.launches[D-1])/(Y-G.launches[D-1]):H,N=R(B/(D>0?.55:o?.65:.89)),Z=R((j-Y+.045)/.045),O=b-w*N*(1-Z),fe=Math.hypot(x,g-O),K=(q*q-L*L-fe*fe)/(2*L*fe),le=Math.acos(ce.MathUtils.clamp(K,-1,1))-Math.atan2(g-O,x)-Math.atan2(h,M);for(let te of C)te(le,O);T.position.z=O+fi(t),T.visible=D===0||D>0&&B>.26,s.position.copy(d.position),s.position.z+=O,c.position.copy(d.position),c.position.z+=T.position.z,l.position.lerpVectors(s.position,c.position,.5),P.set(-.345,1.08+X*.28,(o?.591:.714)-.09*E),$?i.worldToLocal(U.fromArray($)).sub(P).normalize():U.set(0,0,1),U.y-=.26*(1-X),U.normalize(),y.setFromRotationMatrix(z.lookAt(U,tl,di)),o?V.set(0,-.155,.054):V.set(.1*R(E),-.024,b-w*N-.065*Z+.26*R(E)),_(F),W(V),r.quaternion.copy(i.quaternion).multiply(y).premultiply(r.parent.getWorldQuaternion(S).invert()),r.updateMatrixWorld(!0)}return Q}var ht=new Ce.Vector3(0,1,0),pi=new Ce.Vector3(0,0,1),qt=.34;function gt(e,t,a,o){let i=ft(e,a),n=t==="volley"?1.2:t==="orb"?.52:0;o.lerpVectors(e.origin,e.end,i),o.y+=Math.sin(Math.PI*i)*n*(.47+e.curve),o.addScaledVector(e.side,n*e.curve*Math.sin(Math.PI*2*i));let r=Math.sin(Math.PI*i);if(e.variant==="furrows"&&o.addScaledVector(e.side,e.fan*1.35*r),e.variant==="lob"&&(o.y+=3.07*4*i*(1-i)),e.variant==="spiral"){let c=3.75*Math.PI*i+e.roll;o.addScaledVector(e.side,Math.cos(c)*r*1.14),o.y+=Math.sin(c)*r*.8+.38*r}return e.variant==="sway"&&o.addScaledVector(e.side,1.35*Math.sin(i*2*Math.PI)),e.defense==="evade"&&a>e.contact&&o.addScaledVector(e.heading,(a-e.contact)*12),o}function al(e,t){let a=new Ce.Vector3,o=new Ce.Vector3;return(i,n)=>{let r=n.cutEnd-n.cutStart,c=n.path;if(i<n.cutStart||i>n.cutEnd+.32)return;let s=r/(c.length-1);for(let l=1;l<c.length;l++){let d=i-(n.cutStart+l*s);if(d<=0||d>=.32)continue;let u=c[l-1],m=c[l];o.subVectors(m.tip,u.tip).divideScalar(s);let f=Ce.MathUtils.smoothstep(o.length(),2,14);if(f===0)continue;let p=l*2.399963+n.i,v=.22+.095*Math.sin(p);if(d>=v)continue;let g=f*R(d/.025)*(1-R(d/v));a.lerpVectors(m.tip,m.base,.18+.15*Math.cos(p)),o.multiplyScalar(.13+.055*Math.cos(p)),o.x+=Math.cos(p)*.68,o.y+=.74+.86*Math.sin(p),o.z+=Math.sin(p)*.62,a.addScaledVector(o,d),a.y-=4.905*d*d,o.y-=9.81*d,a.y>0&&e(a,o,.009*g,.017+.024*o.length(),t[l%3?2:3],1.7*g)}}}function vi(e,t,a,o,i=!1){let n=[Eo(e,t,a,i?24:48)];i||n.push(Eo(e,t,a,36));let r=al(o,t),c=new Ce.Vector3,s=new Ce.Vector3;return(l,d,u)=>{r(l,d);let m=d.cutEnd-d.cutStart,f=l-d.cutStart,p=R(f/.046)*(1-R((f-m)/(.22*d.power))),v=se(f/m),g=se((f-.175*d.power)/m);for(let[x,M]of n.entries())M.draw(l,p*(x?.52:1),(h,b,w)=>{let C=Math.max(0,g+(v-g)*h-.045*x)*(d.path.length-1),A=Math.min(Math.floor(C),d.path.length-2),T=d.path[A],P=d.path[A+1];c.lerpVectors(T.base,P.base,C-A),s.lerpVectors(T.tip,P.tip,C-A),h===1&&!x&&v<1&&(c.setFromMatrixPosition(u.rig.sockets.weapon_base.matrixWorld),s.setFromMatrixPosition(u.rig.sockets.weapon_tip.matrixWorld));let U=T.tip.distanceTo(P.tip)*(d.path.length-1)/m,I=Math.sin(h*Math.PI)**.45*(.3+.7*Ce.MathUtils.smoothstep(U,1,11)),y=x?1.08+.05*I:1;w.lerpVectors(c,s,y),b.lerpVectors(c,s,y-I*(x?.077:.82))})}}function nl(e,t){return we({uniforms:{uTime:{value:0},uSeed:{value:t},base:{value:e[0]},mid:{value:e[1]},rim:{value:e[2]},hot:{value:e[3]}},fragmentChunks:["hash21_a","noise2d","fbm3"],vertex:`
      uniform float uTime,uSeed;
      varying vec3 local;
      varying float facing;
      void main(){
        local=normal;
        float a=uTime*7.+uSeed;
        vec3 q=position*(1.+.055*sin(a+normal.y*7.)*sin(normal.z*9.+a*.65)+.037*cos(normal.x*13.-a));
        vec4 mv=modelViewMatrix*vec4(q,1.);
        facing=max(0.,dot(normalMatrix*normal,normalize(-mv.xyz)));
        gl_Position=projectionMatrix*mv;
      }`,fragment:`
      uniform float uTime,uSeed;
      uniform vec3 base,mid,rim,hot;
      varying vec3 local;
      varying float facing;
      void main(){
        vec2 q=vec2(local.x+.28*local.z,local.y+.58*local.z);
        float heat=fbm(q*2.7+vec2(uSeed,uTime*1.55));
        float lava=fbm(q*4.8+vec2(heat*2.7-uTime,heat*2.-uTime*.43));
        float vein=pow(max(0.,1.-abs(lava-.46)*7.),2.);
        vec3 col=mix(base,mid,smoothstep(.15,.55,lava));
        col=mix(col,rim,smoothstep(.39,.8,lava)+.18*vein);
        col+=hot*(.7*vein+.67*pow(1.-clamp(facing,0.,1.),2.));
        gl_FragColor=vec4(col,1.);
      }`})}function il(e,t,a,o){let i=a[2],n=t?new Ce.IcosahedronGeometry(1,4):new Ce.OctahedronGeometry(1),r=new Ce.Mesh(n,t?nl(a,o):new Ce.MeshStandardMaterial({color:i,emissive:i,emissiveIntensity:1.75,roughness:.18,metalness:.18,flatShading:!0}));return t||(r.material.color=i,r.material.emissive=i),e.add(r),r}function hi(e,t,a,o,i){if(t.variant==="furrows")return ui(e,t,a,qt);let n=t.type,r=n==="beam",c=n==="wave",s=n==="orb",l=Vt(n),d=n==="crossbow",u=l?ya(e,n,a):s||n==="volley"?il(e,s,a,t.seed%149):null,m=nt(e,a,s?1:0),f=Array.from({length:c&&t.wave==="cross"?4:2},()=>Eo(e,a,o,t.compact?16:36)),p=mt(e,a,o,t.compact),v=c&&t.wave==="cross"?mt(e,a,o,t.compact):null,g=new Ce.Vector3,x=new Ce.Vector3,M=new Ce.Vector3,h=new Ce.Vector3,b=new Ce.Vector3,w=new Ce.Vector3,C=new Ce.Vector3,A=new Ce.Vector3,T=new Ce.Vector3,P=new Ce.Vector3,U=new Ce.Vector3,I=new Ce.Vector3;function y(){p(),v?.(),u&&(u.visible=!1),m(null,null,0,0,0);for(let F of f)F.mesh.visible=!1}function S(F,k,_,W){let V=F-k.launch,L=F-k.contact,q=k.defense==="evade",Q=n==="volley"?k.launch-_.release+Math.min(.53,_.release-_.ready)-.19*k.index/t.shots:s?.46:.012,j=q?qt:r?k.hold:l?.16:.12;if(V<-Q||L>=j){y();return}let G=t.variant==="pulse",$=t.variant==="vortex",H=k.radius*(k.variant==="pillar"?2.08:G?.65+.64*(.5+.5*Math.cos(Math.max(0,V)*Math.PI*6))**3:$?1.31:1),E=R((V+Q)/(n==="volley"?.38:Q))*(1-R(L/j)),X=ft(k,F);if(gt(k,n,F,g),h.copy(k.heading),s&&V<0&&g.copy(W),n==="volley"&&V<0){let B=R((V+Q)/.39);if(g.lerpVectors(W,k.origin,B),g.y+=.32*Math.sin(B*Math.PI),B<1)for(let N=0;N<10;N++){let Z=N*.1,O=B*(1-.64*Z);M.lerpVectors(W,k.origin,O),M.y+=.32*Math.sin(O*Math.PI),It(M,F,k.seed,.07*Z),i(M,h,.018,.062,a[2],(1-Z)*Math.sin(Math.PI*B))}}let D=k.variant==="pillar";x.copy(r&&!D?W:k.origin),P.copy(k.end),q&&r&&L>0&&P.addScaledVector(k.heading,3.8*R(L/.13)),r&&g.lerpVectors(x,P,X),(!c||k.variant==="sway"||k.variant==="spiral")&&!r&&V>=0&&(gt(k,n,F+.005,M).sub(g),M.lengthSq()>1e-8&&h.copy(M).normalize());let Y=se((V+Q)/(n==="volley"?.38:Q));if(l){if(V<0){y();return}return h.lerp(k.heading,1-R(V/.08)).normalize(),z(F,k,L,E,H)}if(u){u.visible=!0,u.position.copy(g),u.quaternion.setFromUnitVectors(pi,h),u.rotateZ(F*(s?4:1.6)+k.roll),s&&(u.material.uniforms.uTime.value=F);let B=(s?.32:.074)*H*(.07+.93*Y)*E;if(u.scale.set(B,B,B*(s?1.1:4.7)),m(s?g:k.origin,k.heading,(s?.76:.38)*H,E*(s?.6:1-R(V/.15)),F*1.35+k.roll),s)for(let N=0;N<32;N++){let Z=F*7+N*2.39996,O=(F*1.15+N*.618)%1;M.copy(g).addScaledVector(k.side,Math.cos(Z)*B*(.8+O)).addScaledVector(ht,Math.sin(Z)*B*(.74+O)),M.addScaledVector(h,-O*B*2),i(M,h,B*.045,B*(.28+O*.23),a[N%2?1:3],(1-O)*2.1)}}else c?m(k.origin,h,H*(.52+V*2.7),E*(1-R(V/.29)),F):m(x,h,(D?1.24:.44)*H,E*.83,F*2);if(c){let B=t.wave,N=B==="rift",Z=H*(N?1.86:1.55)*(.42+.58*R(X/.25));for(let[O,fe]of f.entries()){let K=(k.variant==="spiral"?X*Math.PI*2:0)+(N?Math.PI*.5:B==="cross"?O<2?.83:-.83:_.tilt)+k.roll*.7;w.copy(k.side).multiplyScalar(Math.cos(K)).addScaledVector(ht,Math.sin(K)).normalize(),C.crossVectors(w,k.heading).normalize();let le=O%2;if(!le){let te=O===0?p:v;if(M.copy(g).addScaledVector(h,-.48*Z),te(M,h,Z*1.08,Z*(N?.59:.43),Z*.81,F,E*.87,1,X,k.seed,w),Math.abs(w.y)*Z>g.y&&V>0&&L<0){let ee=-g.y/(Z*w.y),ie=N?.48:.73;ee+=h.y*ie*ee*ee/w.y,U.copy(g).addScaledVector(w,ee*Z).addScaledVector(h,-Z*ie*ee*ee),U.y=.035;let me=Me(k.seed,71+O);for(let Ve=0;Ve<(t.compact?16:52);Ve++){let he=(F*4.3+me())%1;I.copy(h).multiplyScalar(-.5-me()).addScaledVector(k.side,(me()-.5)*.88),I.y=.15+me()*.78,M.copy(U).addScaledVector(I,he*H),M.y=Math.max(.034,M.y-.72*he*he),I.y-=he,i(M,I,.012*H,.086*H*(1-he),a[Ve%2?2:4],2*E*(1-he))}}}fe.draw(F+k.roll,E*(le?.66:1),(te,ee,ie)=>{let me=te*2-1,Ve=Math.max(0,1-me*me)**.63,he=Z*((N?.48:.73)*me*me+le*.18);A.copy(g).addScaledVector(w,me*Z).addScaledVector(h,-he),A.addScaledVector(C,Z*(.09*Math.sin(me*4+F*8)*Ve+le*.12)),ie.copy(A),ee.copy(A).addScaledVector(h,-Z*Ve*(le?.13:N?1.02:.68))})}}else{if(r){M.lerpVectors(x,g,.5),h.subVectors(g,x);let B=h.length()*.5;p(M,h.normalize(),H*.57,H*.57,B,F,E,2,X,k.seed)}else if(s){let B=H*E*(.56+.47*Y);M.copy(g).addScaledVector(h,-.25*B),p(M,h,B,B,1.42*B,F,.79*E,0,Y,k.seed)}else{let B=.39*H*E;p(g,h,B,B,.79*H*E,F,E*.85,4,X,k.seed)}D?T.set(1,0,0):T.crossVectors(h,ht).normalize();for(let[B,N]of f.entries()){let Z=(r?.224:s?.31:.087)*H*(B?.77:1);N.draw(F,E*(B?.77:1),(O,fe,K)=>{if(r){A.lerpVectors(x,g,O);let te=$?F*17+O*27+B*Math.PI:F*13+O*16+k.roll,ee=Z*($?1.83:.48)*Math.sin(O*Math.PI);A.addScaledVector(ht,Math.sin(te)*ee).addScaledVector(T,Math.cos(te)*ee)}else gt(k,n,Math.max(k.launch,F-(1-O)*(s?.31:.18)),A);let le=Z*(r?.73+.25*Math.sin(O*13+F*21):O**.58);b.copy(B?T:ht).multiplyScalar(le),K.copy(A).add(b),fe.copy(A).addScaledVector(b,-1)})}}if(r&&(G||$))for(let B=0;B<90;B++){let N=B/90,Z=N*28-F*15,O=H*($?.48:.32)*Math.sin(N*Math.PI);M.lerpVectors(x,g,N).addScaledVector(T,Math.cos(Z)*O).addScaledVector(ht,Math.sin(Z)*O),i(M,h,.014*H,.084,a[2],E*1.7)}if(V>=0){let B=Me(k.seed,14);for(let N=0;N<(t.compact?r?12:5:r?36:14);N++){let Z=(F*1.8+B())%1,O=(B()-.5)*H;r?M.lerpVectors(x,g,Z).addScaledVector(ht,O*.73):M.copy(g).addScaledVector(h,-Z*1.65).addScaledVector(c?w:ht,O*(c?2.45:.61)),M.addScaledVector(k.side,(B()-.5)*.49),It(M,F,k.seed,.13*H),i(M,h,.006+.011*B(),.035+B()*.16,a[N%2?2:4],E*1.9*(1-Z))}}}function z(F,k,_,W,V){let L=F-k.launch,q=t.variant==="pierce",Q=k.defense==="evade"||_<=0;u.visible=Q,u.position.copy(g),u.quaternion.setFromUnitVectors(pi,h),u.scale.set(1+.36*(V-1),1+.36*(V-1),1),T.crossVectors(h,ht).normalize();let j=W*(Q?1:1-R(_/.14));m(k.origin,k.heading,(.23+L*2.7)*V,(1-R(L/.23))*W,F*3);let G=d?q?.22:.083:.32;for(let[H,E]of f.entries())E.draw(F,j*(H?.72:1),(X,D,Y)=>{gt(k,n,Math.max(k.launch,F-(1-X)*G),A);let B=X*11+k.roll+F*6+H*Math.PI,N=d?0:Math.sin(Math.PI*X)*.18*V;A.addScaledVector(ht,Math.cos(B)*N).addScaledVector(T,Math.sin(B)*N);let Z=(d?q?.095:.041:.072)*Math.sin(X*Math.PI)**.62*V;b.copy(H?T:ht).multiplyScalar(Z),D.copy(A).sub(b),Y.copy(A).add(b)});q&&Q?p(M.lerpVectors(k.origin,g,.5),h,.23,.23,k.origin.distanceTo(g)*.5,F,W*.8,2,1,k.seed):p();let $=Me(k.seed,71);for(let H=0;H<38;H++){let E=$(),X=H*2.39996;I.copy(ht).multiplyScalar(Math.sin(X)).addScaledVector(k.side,Math.cos(X)),d?(M.copy(k.origin).addScaledVector(I,(.11+.42*E)*se(L*7)).addScaledVector(k.heading,E*L*6),i(M,k.heading,.009,.13*V,a[3],W*(1-R(L/.18))*2)):(gt(k,n,Math.max(k.launch,F-G*E),M),M.addScaledVector(I,.28*E),It(M,F,k.seed,.13*E),i(M,I,.012,.06*V,a[2],j*(1-E)))}}return{update:S,hide:y}}function xa(e,t){let a=t.strike??t.contact;return{follow:e.release-.13,landing:t.launch+.84*(a-t.launch),impact:a}}function rl(e,t,a,o,i,n){let r=Math.max(.56,Math.min(i.height*1.23,n*i.width*.87)),c=o.hero.point("head").toArray(),s=o.hero.point("staff_orb").toArray(),l=(m,f,p,v=0)=>({eye:m.map((g,x)=>g+f[x]/r),aim:m,fov:p,roll:v}),d=xa(t,a);if(e<d.follow){let m=R((e-t.start)/(t.release-t.start)),f=so(c,s,.4+.14*m);return l(f,[4.33-1.8*m,.74-1.19*m,5.25-.82*m],39,-2.8*m)}let u=se((e-a.launch)/(a.strike-a.launch));if(e<d.landing){let m=Ut(a,e,new Rt.Vector3).toArray(),f=ao(a),p=1.04-1.75*u,v=(6.1+f*2.7)*(1-.18*Math.sin(Math.PI*u));return m[1]+=f*(.15+.42*u),l(m,[Math.sin(p)*v,v*(-.58+1.54*R((u-.17)/.62)),Math.cos(p)*v],44+u*6,7-13*u)}return gi(e,a,i,n)}function Bo(e,t,a,o,i){let n=Math.cos(a),r=Math.sin(a),c=Math.cos(o),s=Math.sin(o),l=Math.tan(i*Math.PI/360)*.94,d=l*t*e.width,u=l*e.height,m=Math.hypot(d,1),f=Math.hypot(u,1),p=-1/0,v=-1/0,g=-1/0,x=-1/0,M=-1/0,h=1/0;function b(C,A,T,P){let U=n*C+r*T,I=-r*C+n*T,y=c*A-s*I,S=s*A+c*I;M=Math.max(M,S),h=Math.min(h,S),p=Math.max(p,S*d-U+P*m),v=Math.max(v,S*d+U+P*m),g=Math.max(g,S*u-y+P*f),x=Math.max(x,S*u+y+P*f)}function w(){let C=(v-p)/2,A=(x-g)/2,T=Math.max((v+p)/(2*d),(x+g)/(2*u)),P=(M+h)/2,U=I=>[C*n+A*r*s-r*c*I,A*c+s*I,C*r-A*n*s+n*c*I];return{aim:U(P),eye:U(T),fov:i,roll:0}}return{include:b,finish:w}}function sl(e,t,a,o,i,n,r){let c=a[0],s=o.enemies.length>3,l=c.landing?.17:s?.43:.26,{include:d,finish:u}=Bo(n,r,s?.64:.32,l,r<.85?57:38),[m,,f]=o.start;d(m,1.35,f,2.1);for(let p of o.enemies)d(p.home[0],1.3,p.home[2],2.65);for(let p of[i.hero,...i.opponents]){let v=p.rig.group.position;d(v.x,v.y+1.05,v.z,1.38)}if(o.groupWard){let{center:p,radius:v}=o.groupWard;d(p.x,p.y,p.z,v+.35)}if(t.angel){let[p,v,g]=t.angel.apex;d(p,v+1.5,g,4.8),d(c.end.x,8,c.end.z,3.8)}for(let p of a){let{origin:v,end:g}=p;d(g.x,g.y,g.z,p.blastRadius??1.6),p.landing||(d(v.x,v.y,v.z,1.55),p.variant==="lob"&&d((v.x+g.x)/2,5,(v.z+g.z)/2,1.5))}if(c.landing){let p=Ut(c,e,new Rt.Vector3),v=R((e-c.launch+.85)/.85);d(p.x,p.y*v,p.z,ao(c)*1.5)}return u()}function ll(e,t,a,o,i){let n=gt(t,a.type,e,new Rt.Vector3),r=se((e-t.launch)/(t.contact-t.launch)),c=a.type==="beam"||a.type==="lightning",s=c?1.03:.78-.53*R(r),l=c?.24:.12+.17*r,{include:d,finish:u}=Bo(o,i,s,l,45);if(c)d(t.origin.x,t.origin.y,t.origin.z,2.25),d(t.end.x,t.end.y,t.end.z,2.6);else{let m=a.type==="volley"||a.variant==="furrows"?3.76:2.52;d(n.x,n.y,n.z,m),n.addScaledVector(t.heading,2.4),d(n.x,n.y,n.z,m*.84)}return u()}function cl(e,t,a,o,i,n,r){let c=a[0],s=e-c.contact,l=R((s+.05)/.93),{include:d,finish:u}=Bo(n,r,.61-.23*l,.18+.21*l,44),m=c.end;d(m.x,m.y,m.z,2.55+l*.78),c.blastRadius&&d(m.x,m.y,m.z,c.blastRadius),o.config.type==="slash"&&d(t.stance[0],1.12,t.stance[2],1.77);for(let v of a){let g=i.opponents[v.target].rig.group.position;v.groupWard||d(g.x,g.y+1,g.z,1.65),d(v.end.x,v.end.y,v.end.z,1.65)}let f=xa(t,c).landing,p=gt(c,o.config.type,f,new Rt.Vector3);return p.lerp(m,R(s/.56)),d(p.x,p.y,p.z,1.52),u()}function gi(e,t,a,o){let i=e-t.strike,n=R(i/1.76),{include:r,finish:c}=Bo(a,o,.58-.32*n,.1+.26*n,45+n*3),s=Ut(t,e,new Rt.Vector3),l=t.landing;r(s.x,s.y,s.z,ao(t)*1.48),r(l.x,1.58,l.z,4.35+n*2.35),l.y>2&&r(l.x,l.y,l.z,3.8);let d=c(),u=i<0?0:Math.exp(-i*5.15)*Math.sin(i*68);return d.eye[1]+=.23*u,d.roll=1.15*u,d}function yi(e,t,a,o,i,n,r,c){if(n.mode!=="cinema")return sl(e,t,a,o,i,n,r);let s=a[0];if(c){let d=c.camera(e,n,r);if(e>t.release&&e<s.contact){let u=i.hero.rig.group.position,m=new Rt.Vector3().fromArray(d.aim).sub(u);m.y-=1.24,m.multiplyScalar(1-1.46/Math.max(1.46,m.length())),d.aim=new Rt.Vector3().fromArray(d.aim).sub(m).toArray(),d.eye=new Rt.Vector3().fromArray(d.eye).sub(m).toArray()}return d}let l=xa(t,s);return s.landing&&e>=l.landing?gi(e,s,n,r):s.landing||e<l.follow?rl(e,t,s,i,n,r):e<l.landing&&o.config.type!=="slash"?ll(e,s,o.config,n,r):cl(e,t,a,o,i,n,r)}import*as it from"three";import*as bt from"three";var Mt=(e,t,a)=>se((e-t)/(a-t)),yt=e=>Math.sin(Math.PI*e)**2,xi=e=>e**1.72,wi=(e,t)=>Math.min(0,e.impactY??0)*R((t-.82)/.18);function wa(e,t,a){let o=e.angel,i=ft(o,t),n=xi(i),r=o.apex,c=e.stance;return a.set(r[0]+(c[0]-r[0])*n,r[1]+(c[1]-r[1])*n+wi(o,i),r[2]+(c[2]-r[2])*n)}function Ma(e,t){let a=e.angel,o=uo(e.clip),{p:i,u:n,visibility:r}=zo(e,t),c=R(n),s=Mt(t,e.ready,a.lift),l=Mt(t,a.lift,a.hover),d=Mt(t,a.hover,e.release),u=ft(a,t),m=Mt(t,e.ready,e.release),f=Mt(t,a.contact,e.end),p=Mt(t,a.contact,a.recover),v=Mt(t,a.recover,e.end),g=R((s-.46)/.54)*(1-R(l/.19)),x=R(u/.37)*(1-R((u-.72)/.28)),M=R(p)*(1-R(v)),h=so(i,a.apex,R(l)),b=(1-(1-l)**2.55)*(1-(1-l)**18),w=yt(Mt(d,.13,.51))+yt(Mt(d,.58,.96)),C=yt(Mt(d,0,.24))+yt(Mt(d,.45,.69));h[1]=i[1]+a.height*b-.16*g+.25*w-.12*C;let A=so(h,e.stance,xi(u));A[1]+=wi(a,u)*(1-R(v/.54))-.075*M;let T=(.31+.14*yt(l))*R((s-.42)/.58)*(1-R(u/.32)),P=.13*yt(n)+.13*g+T+.14*yt(l)+.14*R(d)*(1-R(u/.37))+2.28*x+.09*M,U=e.lane*(.08*yt(n)-.16*yt(l)+.06*yt(d)+.19*yt(u)-.06*M),I=.085*c+.1*R(s)+.075*R(l)+.04*R(d)+.055*R(u/.67)+(o-.355)*R((u-.68)/.32)+.024*R(p)+(1-o-.024)*R(v),y=R((l-.57)/.43)*(1-R(v)),S=R((A[1]-.025)/.38)*R(l/.04),z=yt(n)*Math.sin(n*Math.PI*2),F=(.34+.1*R(p))*R((d-.23)/.77)*(1-R((I-.74)/.17)),k=.38*R((u-.68)/.32)*(1-R((I-.55)/.18)),_=Math.max(0,a.impactY??0)*R((u-.82)/.18)*(1-R(v/.54));return{p:A,yaw:e.yaw,pitch:P,roll:U,gaze:y,phase:I,wind:m,finish:f,u:n,visibility:r,air:S,stride:z,grip:F,extend:k,wristY:_}}function ul(e){let t=new bt.Vector3,a=new bt.Vector3,o=new bt.Vector3,i=new bt.Quaternion,n={left:t,right:a,center:o,quaternion:i};return()=>{e.getWorldQuaternion(i);let r=e.matrixWorld;return t.set(.108,.79,-.138).applyMatrix4(r),a.set(-.108,.79,-.138).applyMatrix4(r),o.set(0,.79,-.175).applyMatrix4(r),n}}function Mi(e){let t=e.rig.group,a=new bt.Vector3,o=new bt.Quaternion,i=e.rig.sockets.weapon_hilt,n=new bt.Quaternion,r=e.rig.sockets.hand_R,c=t.getObjectByName("dummy_hand_R"),s=e.rig.sockets.head.parent,l=new bt.Vector3,d=new bt.Quaternion;return e.backFrame=ul(e.torso),(u,m)=>{let f=Ma(u,m);e.pose(u.clip,f.phase,f.p,f.yaw),t.visible=f.visibility>0,f.grip>0&&(c.position.x-=f.grip,c.position.y+=f.wristY,c.position.z+=f.extend,t.localToWorld(a.copy(c.position)),r.position.copy(r.parent.worldToLocal(a))),t.rotateX(f.pitch),t.rotateZ(f.roll),a.set(0,1.1,0).applyQuaternion(t.quaternion),t.position.fromArray(f.p).sub(a),t.position.y+=1.1,u.target&&f.gaze>0&&(s.parent.worldToLocal(l.fromArray(u.target)).sub(s.position).normalize(),a.set(0,0,1).applyQuaternion(s.quaternion),d.setFromUnitVectors(a,l).multiply(s.quaternion),s.quaternion.slerp(d,f.gaze));let p=R((f.phase-uo(u.clip))/.09)*(1-R((f.phase-.73)/.12));return p>0&&(i.parent.getWorldQuaternion(o).invert(),a.set(Math.cos(u.yaw),0,-Math.sin(u.yaw)).applyQuaternion(o),i.quaternion.premultiply(n.setFromAxisAngle(a,-1.24*p))),t.updateMatrixWorld(!0),f}}var io=e=>new it.Vector3().fromArray(e),bi=new it.Vector3,no=new it.Vector3,Ti=new it.Quaternion,dl=new it.Quaternion,Si=(e,t,a)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*a;function yo(e,t){return e.beats.find(a=>t<a.end)??e.beats.at(-1)}function zi(e,t,a,o){let i={clip:"idle_ready",at:[0,1]},n=cn({as:t,rig:{style:a,weapon:o,cloak:a==="mage",motions:[i]}},{duration:1}),r=n.group.getObjectByName("dummy_torso");a==="archmage_dusk"&&r.material.color.set("#8598bc"),e.add(n.group);let s={rig:n,point:d=>io(n.getSocket(d)),pose:l,torso:r};function l(d,u,m,f,p={}){i.clip=d,i.from=m,i.yaw=f,i.aimAt=p.aim,i.reverse=p.reverse,n.update(se(u),1),n.group.visible=!0,n.group.updateMatrixWorld(!0)}return s}function Vi(e,t,a){let o=e.config,i=So(o.type),n=o.type==="slash",r=Vt(o.type),c=o.variant==="sweep",s=o.type==="meteor",l=s||["thunder","cloud","pillar"].includes(o.variant),d=o.type==="special",u=i||d,m=zi(t,"Attacker",u||r?"knight":"mage",r?"bow":u?"katana":"crystal_staff"),f=d?Mi(m):null,p=r?mi(m,o.type,a):null,v=e.enemies.map(y=>{let S=zi(t,"Opponent "+(y.i+1),"archmage_dusk",y.defense==="guard"?"shield":"none"),z=e.events.filter(F=>F.target===y.i).sort((F,k)=>F.contact-k.contact);return{...S,events:z,center:new it.Vector3,enemy:y,front:new it.Vector3,ward:new it.Vector3}}),g=e.beats.map(y=>e.events.filter(S=>S.beat===y.i)),x=new it.Vector3,M=new it.Vector3;function h(y,S,z){let{enemy:F,events:k}=y,_=k.filter(K=>K.beat===z.i);if(z.i&&(!_.length||_[0].contact>S+.62)){let K=k.filter(le=>le.beat===z.i-1);K.length&&K.at(-1).contact+K.at(-1).hold+.74>S&&(_=K)}let W=_[0],V=_.at(-1),L=_.find(K=>K.contact+K.hold>=S-1e-8)??V,q=e.groupWard&&S<=e.groupWard.breach;y.covered=!!q,y.screen=L?.groupWard?L:null,y.defense=L?.defense??F.defense;let Q=K=>n||d?K.yaw+Math.PI:lo(F.home,K.stance),j=Q(z),G=z.i?Si(Q(e.beats[z.i-1]),j,R((S-z.start)/(z.ready-z.start))):j,$=W?S-W.contact:-10,H=V?S-V.contact-V.hold:-10,E=k.findLast(K=>K.contact+K.hold<=S),X=E?S-E.contact-E.hold:-1,D=E?e.beats[E.beat]:z,Y=1-R(($+.56)/.44)*(1-R((H-.18)/.56)),B=Ft(F.home,G,.24*Math.sin(S*2.35+F.phase)*Y,.32*Math.sin(S*1.7+F.phase)*Y);_a(y,S,z,B,Y,G);let N=0,Z="idle_ready",O=(S*.51+F.phase)%1,fe=!q&&!y.screen&&W&&$>-.62&&H<.58;if(y.defending=fe&&y.defense==="ward",y.evading=fe&&y.defense==="evade",y.guardWeight=fe?R(($+.62)/.28)*(1-R((H-.08)/.38)):0,fe&&(y.defense==="guard"||y.defense==="ward")&&(Z="guard_raise",O=.37*R(($+.62)/.33)+.63*R((H-.1)/.48)),q&&F.i===e.groupWard.caster&&(Z="guard_raise",O=.37*R(S/.32)),y.evading){let K=R(($+.34)/.31)*(1-R((H-.15)/.41));B=Ft(B,G,n?-.88*K:-.2*K,(F.brain?.evadeSide??(F.i%2?1:-1))*1.62*K),B[1]=.29*Math.sin(Math.PI*K),Z="beam_duck_evade",O=.43*R(($+.38)/.36)+.57*R((H-.06)/.51)}else if(s&&E?.defense==="hit"&&X>=0&&E.beat===z.i){let K=o.force/100*D.power,le=F.home[0]-E.center[0],te=F.home[2]-E.center[2],ee=Math.atan2(le,te)+.11*Math.sin(F.phase),ie=(o.variant==="cataclysm"?4.45:3.06)+.62*K,me=Math.max(1.05,ie-Math.hypot(le,te)),Ve=.82+Math.min(.36,K*.17)+.045*Math.sin(F.phase),he=se(X/Ve),rt=se((X-Ve)/.31),dt=(1-(1-he)**1.62)*.93+.07*R(rt),st=o.impact==="launch"?1.64:o.impact==="push"?.91:.58;B=Ft(B,ee,me*dt),B[1]=(1.03+st*K*.53)*4*he*(1-he)+.24*4*rt*(1-rt),N=(F.i%2?1:-1)*Math.PI*2*R(he),Z="stagger_knockback",O=se(X/(Ve+.42))}else if(!E?.groupWard&&X>=0&&X<.83&&E.defense!=="evade"){let K=E.defense==="hit",le=K?o.force/100*D.power:.095,ee=!k.some(Ve=>Ve.beat===E.beat&&Ve.contact>E.contact)?le:le*.16,ie=(1-R((X-.33)/.5))*R(X/.19),me=s||E.secondary?lo(E.center,F.home):n?D.yaw:lo(D.stance,F.home);B=Ft(B,me,ee*ie*{recoil:.19,push:1.04,launch:.63}[o.impact]),o.impact==="launch"&&K&&(B[1]+=ee*1.24*4*se(X/.68)*(1-se(X/.68))),K&&(Z="stagger_knockback",O=se(X/.8))}if(y.pose(Z,O,B,G),y.rig.group.position.copy(io(B)),N){let K=io([0,1.08,0]),le=K.clone().applyQuaternion(y.rig.group.quaternion);y.rig.group.rotateZ(N),y.rig.group.position.add(le.sub(K.applyQuaternion(y.rig.group.quaternion)))}y.rig.group.updateMatrixWorld(!0),y.center.copy(y.rig.group.position),y.center.y+=1.13,y.front.set(Math.sin(G),0,Math.cos(G)),y.ward.copy(y.center).addScaledVector(y.front,.85),(o.type==="volley"||l)&&(y.front.y=l?4:o.variant==="rain"?2.85:.33,y.front.normalize(),y.ward.copy(y.center).addScaledVector(y.front,.92))}function b(y){if(y.screen){let S=e.beats[y.screen.beat],z=n||d?Ft(y.enemy.home,S.yaw,-9):S.stance.slice();return z[1]=1.25,ia(e,y.screen,z)}return y.defense==="guard"?y.point("weapon_mid").addScaledVector(y.front,.035):y.defense==="ward"?y.ward.clone():y.defense==="evade"?io(y.enemy.home).add(new it.Vector3(0,1.13,0)):y.torso.localToWorld(new it.Vector3(0,.63,0))}function w(y){return n||d?g[y.i][0].contact:y.release}function C(y,S){if(f)return f(S,y);let z=w(S),F=uo(S.clip),{p:k,u:_,visibility:W}=zo(S,y,o.motion),V=S.i?e.beats[S.i-1].yaw:S.yaw,L=Si(V,S.yaw,R(_)),q=se((y-S.ready)/(z-S.ready)),Q=S.target;if(S.aims?.length>1){let E=0;for(;E+1<S.aims.length&&y>=g[S.i][E+1].launch;)E++;if(Q=S.aims[E],E+1<S.aims.length){let X=g[S.i][E+1].launch-g[S.i][E].launch,D=c?.34:0,Y=R((y-g[S.i][E].launch-D)/Math.max(.001,X-D));Q=Q.map((B,N)=>B+(S.aims[E+1][N]-B)*Y)}}let j=c?g[S.i].at(-1).contact+.32-S.release:o.type==="lightning"?.38:o.type==="beam"?g[S.i][0].hold+g[S.i][0].contact-S.release:o.type==="volley"||r?g[S.i].at(-1).launch-S.release:0,G=se((y-z-j)/Math.max(.15,Math.min(i?.41:.48,S.end-z-j))),$=y<=z?F*q:F+(1-F)*G,H=Math.sin(q*Math.PI);if(k[0]+=Math.sin(L)*(-.22*H+(_<1?0:.14*Math.sin(Math.PI*G)))*S.power,k[1]+=.04*Math.sin(7*y)+.06*H,o.variant==="plunge"){let E=Math.sin(Math.PI*q**1.53);k[1]+=E*1.94*S.power,k[0]-=E*.83*Math.sin(L),k[2]-=E*.83*Math.cos(L)}if(o.variant==="drive"||o.variant==="rise"){let E=Math.sin(Math.PI*q);k[1]-=.22*E,k[0]-=E*(o.variant==="drive"?.92:.27)*Math.sin(L)}if(o.motion==="dash"&&(k[1]-=.13*Math.sin(_*Math.PI)),i||(k[2]+=.08*H*S.lane),c&&M.fromArray(Q),m.pose(S.clip,$,k,L,{aim:i?void 0:Q,reverse:S.reverse}),r)p(y,S,Q,q,G);else if(!i){let{hand_R:E,staff_orb:X,weapon_hilt:D}=m.rig.sockets;E.getWorldQuaternion(Ti).invert(),no.fromArray(Q).sub(m.point("hand_R")).normalize();let Y=Math.sin(Math.PI*q)*.7*S.lane,B=(.32+.54*H)*(1-R((q-.67)/.33))+.31*G;no.x+=Math.cos(L)*Y*.64,no.z-=Math.sin(L)*Y*.64,no.y+=B,no.normalize().applyQuaternion(Ti),bi.copy(X.position).normalize().applyQuaternion(D.quaternion),D.quaternion.premultiply(dl.setFromUnitVectors(bi,no))}return m.rig.group.visible=W>0,m.rig.group.updateMatrixWorld(!0),{p:k,u:_,visibility:W,phase:$,wind:q,finish:G}}for(let y of e.beats){y.i&&(y.from=e.beats[y.i-1].stance.slice());let S=v[y.main];if(!n&&!d&&!l&&g[y.i][0].groupWard){let{center:z,radius:F}=e.groupWard,k=z.x-F-2;y.stance[0]>k&&(y.stance[0]=k,y.yaw=lo(y.stance,S.enemy.home))}if(h(S,g[y.i][0].contact,y),y.target=b(S).toArray(),(o.type==="volley"||l)&&(y.target=Ft(y.stance,y.yaw,.9).map((z,F)=>F===1?4.1:z)),r&&(y.launches=g[y.i].map(z=>z.launch)),(r||c)&&(y.aims=g[y.i].map(z=>{let F=v[z.target];return h(F,z.contact,y),b(F).toArray()})),n||d){d&&(y.angel.impactY=0),C(w(y),y);let z=m.point("weapon_base").lerp(m.point("weapon_tip"),.85);x.fromArray(y.target).sub(z),y.stance=y.stance.map((F,k)=>F+x.getComponent(k)),d&&(y.angel.impactY=y.stance[1],y.stance[1]=0,Wa(y))}C(y.release,y),y.source=m.point(u||r?"weapon_tip":"staff_orb");for(let z of g[y.i]){let F=v[z.target];if(h(F,z.contact,y),z.end=b(F),z.barrier?.breaks&&(z.barrier.normal=F.front.clone()),z.origin=y.source.clone(),(r||c)&&z.index>0&&(C(z.launch,y),z.origin=m.point(r?"weapon_tip":"staff_orb")),o.type==="volley"){let k=Math.min(8,o.shots),_=Math.min(k,o.shots-Math.floor(z.index/k)*k),W=z.index%k-(_-1)*.5,V=3.12+Math.floor(z.index/k)*.77+.34*Math.cos(W*.88)+.34*z.curve;z.origin.fromArray(Ft(y.stance,y.yaw,-.45-.18*Math.abs(W),W*.83+z.roll)),z.origin.y=V,o.variant==="rain"?(z.origin.copy(z.end).addScaledVector(io(y.stance).sub(z.end).setY(0).normalize(),1.1+Math.abs(z.curve)),z.origin.y=5.1+1.23*Math.abs(z.roll)+z.index%3*.38,z.origin.z+=.34*W):o.variant==="fan"&&(z.origin.fromArray(Ft(y.stance,y.yaw,-.67+W*W*.085,W*1.12)),z.origin.y=2.06+Math.abs(W)*.41+.34*Math.floor(z.index/k))}z.secondary&&z.origin.copy(g[y.i][0].end),["thunder","cloud","pillar"].includes(o.variant)&&(z.origin.copy(z.end),z.origin.y=Math.max(z.end.y+3.4,o.variant==="pillar"?8.1:7.55),o.variant!=="pillar"&&z.origin.add(new it.Vector3(z.roll,0,z.curve))),o.variant==="chain"&&z.index&&z.origin.copy(g[y.i][z.index-1].end),s&&(z.landing=z.groupWard?z.end.clone():io(z.center),z.origin.copy(z.landing).add(new it.Vector3(o.variant==="comet"?-19:0,54,y.lane*(o.variant==="comet"?10:2)))),n&&z.origin.copy(z.end),z.heading=z.end.clone().sub(z.origin),z.heading.lengthSq()<1e-8&&z.heading.set(Math.sin(y.yaw),0,Math.cos(y.yaw)),z.heading.normalize(),z.side=new it.Vector3().crossVectors(z.heading,new it.Vector3(0,1,0)).normalize()}}function A(y,S){return C(S,y),{base:m.point("weapon_base"),tip:m.point("weapon_tip")}}if(i)for(let y of e.beats){let S=w(y),z=S-y.ready;y.cutStart=S-z*.31,y.cutEnd=S+.115,y.path=Array.from({length:37},(W,V)=>A(y,y.cutStart+(y.cutEnd-y.cutStart)*V/36));let F=y.path[14].tip,k=y.path[20].tip.clone().sub(F),_=e.events.find(W=>W.beat===y.i).side;y.tilt=Math.atan2(k.y,k.dot(_))}function T(y,S){for(let z of v)h(z,y,S);return C(y,S)}let P=e.beats.map((y,S)=>{if(!S)return null;T(y.start,e.beats[S-1]);let z=[m,...v].map(F=>F.rig.captureRecovery());T(y.start,y);for(let F of z)F.bind();return z});function U(y){let S=yo(e,y),z=T(y,S);if(S.i&&y<S.ready&&z.visibility>.02){let F=1-R(z.u);for(let k of P[S.i])k.apply(F);for(let k of v)x.subVectors(k.rig.group.position,k.center),x.y+=1.13,k.center.add(x),k.ward.add(x)}return{b:S,...z}}function I(){for(let{rig:y}of[m,...v])y.group.removeFromParent(),y.dispose()}return{hero:m,opponents:v,update:U,poseHero:C,dispose:I,destination:b,sweepAim:M}}import*as Se from"three";import*as xo from"three";var Yt=-.018;var qo=2*Math.PI,Tt=43,fl=.9,Go=11.4,ki=1.53;function Pi(e,t,a,o){let i=new Se.Mesh(a,o);return i.name=t,i.frustumCulled=!1,e.add(i),i}function ml(e,t,a,o){let i=[],n=[],r=[],c=a()*qo,s=[0,.21,.43,.61,.754,.97,1.09,1.29],l=[-.39,-.36,-.31,-.178,.033,.125,.043,-.092],d=[0,.045,.086,.173,.051,.172,.07,.07],u=Array.from({length:Tt},(f,p)=>{let v=c+qo*p/Tt;return 1+.067*Math.sin(5*v)+.035*Math.cos(8*v)+(a()-.5)*.117});for(let f=0;f<s.length;f++){let p=[];for(let v=0;v<Tt;v++){let g=c+qo*(v+(a()-.5)*.49)/Tt,x=s[f]*u[v],M=l[f]+(a()-.5)*d[f],h=new Se.Vector3(x*Math.cos(g),M,x*Math.sin(g));if(h.y>0&&Number.isFinite(o)&&(h.y*=1-Ht(h.x,h.z,o)),p.push(h),h.toArray(n,n.length),f){let b=(f-1)*Tt+v,w=(f-1)*Tt+(v+1)%Tt,C=b+Tt,A=w+Tt;f>1&&r.push(b,w,C),r.push(C,w,A)}}i.push(p)}let m=new Se.BufferGeometry;return m.setAttribute("position",new Se.Float32BufferAttribute(n,3)),m.setIndex(r),Pi(e,"Fractured basin",m,we({uniforms:t,fragmentChunks:["hash21_a","noise2d"],vertex:`
      varying vec3 local;
      void main(){
        local=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragment:`
      varying vec3 local;
      uniform float heat;
      uniform vec3 tint,hot;
      void main(){
        vec3 n=normalize(cross(dFdx(local),dFdy(local)));
        float light=max(0.,dot(n,normalize(vec3(-.44,.86,.27))));
        float stone=noise(local.xz*17.)*.35+noise(local.xz*49.)*.24;
        float rim=smoothstep(-.36,.1,local.y);
        float pit=1.-smoothstep(.0,.85,length(local.xz));
        vec3 col=mix(vec3(.001,.002,.003),vec3(.108,.118,.138),rim*rim);
        col*=.14+light*.76+stone*.71;
        col+=heat*tint*(.15*rim+.25*stone+.34*pit);
        col+=hot*heat*heat*.17*pit;
        gl_FragColor=vec4(col,1.);
      }
    `})),i}function pl(e,t,a,o){let i=[],n=[],r=[];function c(u,m){for(let f=0;f<u.length;f++){let p=u[f],v=u[Math.max(0,f-1)],g=u[Math.min(u.length-1,f+1)],M=m*(.25+.75*(1-f/(u.length-1))**.61)*(.77+.48*o())/Math.max(.001,Math.hypot(g.x-v.x,g.z-v.z)),h=(g.z-v.z)*M,b=(v.x-g.x)*M,w=Math.hypot(p.x,p.z),C=p.y+.017,A=i.length/3;i.push(p.x-h,C,p.z-b,p.x+h,C,p.z+b),n.push(-1,w,1,w),f&&r.push(A-2,A-1,A,A,A-1,A+1)}}function s(u,m,f,p,v){let g=[u];for(let x=0;x<f;x++){let M=g.at(-1),h=m+(o()-.5)*1.3,b=p*(.6+.7*o())/f;g.push(new Se.Vector3(M.x+Math.cos(h)*b,0,M.z+Math.sin(h)*b))}return c(g,v),g}for(let u=0;u<13;u++){let m=Math.floor((u+o()*.72)*Tt/13),f=a.slice(u%3,-1).map(M=>M[(m+(o()<.35?1:0))%Tt]);c(f,.033+.028*o());let p=f.at(-1),v=Math.atan2(p.z,p.x),g=.034+.036*o(),x=s(p,v,8,.74+1.04*o(),g);for(let M of[2,4])s(x[M],v+(o()-.5)*2.1,4,.28+.36*o(),g*.51)}let l=new Se.BufferGeometry;l.setAttribute("position",new Se.Float32BufferAttribute(i,3)),l.setAttribute("uv",new Se.Float32BufferAttribute(n,2)),l.setIndex(r);let d=Pi(e,"Radiating fractures",l,we({uniforms:t,side:Se.DoubleSide,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertex:`
      varying vec2 coord;
      void main(){
        coord=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragment:`
      uniform vec3 tint,edge,hot;
      uniform float heat,reach,wave;
      varying vec2 coord;
      void main(){
        float x=abs(coord.x),r=coord.y;
        float alpha=(1.-smoothstep(.68,1.,x))*(1.-smoothstep(reach-.2,reach,r));
        if(alpha<.012)discard;
        float beam=exp(-abs(wave-r)*4.1);
        float strength=(.147+heat*.91+.56*beam)*(1.-smoothstep(1.13,2.59,r));
        float seam=1.-smoothstep(.08,.38+min(.51,fwidth(coord.x)),x);
        vec3 col=vec3(.001,.002,.003)+strength*(tint*.31+edge*seam+hot*exp(-x*5.)*heat*1.85);
        gl_FragColor=vec4(col,alpha);
      }
    `}));d.renderOrder=2}function vl(e,t,a){let o=new Se.Group;o.name="Crater "+t.id,o.position.set(t.x,Yt,t.z),e.add(o);let i={tint:{value:a[1]},edge:{value:a[2]},hot:{value:a[3]},heat:{value:0},reach:{value:0},wave:{value:0}},n=Me(t.seed,38),r=ml(o,i,n,t.shore);pl(o,i,r,n);let c=r[5].map((l,d)=>{let u=Math.atan2(l.z,l.x);return{p:l,a:u,size:.065+.152*n()**1.5,tip:.11+n()*1.28,heat:.05+.62*n()**2,skip:d%3===0}}).filter(l=>!l.skip),s=new Se.Vector3(t.x,t.z,0);return{...t,root:o,lip:c,cut:s,uniforms:i}}function hl(e,t){let a=Me(e.seed,172);return Array.from({length:t},()=>{let o=a()*qo,i=.17+.47*a(),n=(t===9?.038:.056)+.127*a()**2,r=1.7+3.38*a(),c=Math.sqrt(r*r+2*Go*.082);return{angle:o,dx:Math.cos(o),dz:Math.sin(o),radius:i,size:n,velocity:r,land:(r+c)/Go,bounce:.23*c,speed:1.75+2.99*a(),spin:(a()-.5)*15,lag:.042*a()}})}function gl(e,t,a){let o=new Se.DodecahedronGeometry(1,0),i=o.attributes.position;for(let f=0;f<i.count;f++){let p=i.getX(f),v=i.getY(f),g=i.getZ(f),x=.88+.16*Math.sin(p*5.7+v*13.4-g*3.7);i.setXYZ(f,x*(p+v*.22),x*v*.73,x*g*.77)}o.computeVertexNormals();let n=new Se.InstancedBufferAttribute(new Float32Array(t),1);n.setUsage(Se.DynamicDrawUsage),o.setAttribute("aHeat",n);let r=we({uniforms:{debris:{value:a[4]??a[2]},impact:{value:a[5]??a[1]}},vertex:`
      attribute float aHeat;
      varying float flash;
      varying vec3 face;
      void main(){
        flash=aHeat;
        face=normalize(mat3(instanceMatrix)*normal);
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragment:`
      uniform vec3 debris,impact;
      varying float flash;
      varying vec3 face;
      void main(){
        float key=max(0.,dot(face,normalize(vec3(-.46,.86,.17))));
        float rim=max(0.,dot(face,normalize(vec3(.43,.11,-.81))));
        vec3 col=vec3(.15,.16,.17)*(.092+.77*key+.12*rim);
        col+=debris*flash*(.42+.47*key)+impact*pow(rim,4.)*flash*1.48;
        gl_FragColor=vec4(col,1.);
      }`}),c=new Se.InstancedMesh(o,r,t);c.name="Ejected basalt",c.frustumCulled=!1,c.instanceMatrix.setUsage(Se.DynamicDrawUsage);let s=new Se.InstancedMesh(new Se.PlaneGeometry(1,1).rotateX(-Math.PI/2),we({transparent:!0,depthWrite:!1,vertex:`
      varying vec2 p;
      void main(){
        p=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragment:`
      varying vec2 p;
      void main(){gl_FragColor=vec4(.001,.002,.004,.71*pow(max(0.,1.-dot(p,p)),2.));}`}),t);s.name="Basalt contact shadows",s.frustumCulled=!1,s.instanceMatrix.setUsage(Se.DynamicDrawUsage),e.add(c,s);let l=new Se.Object3D,d=new Se.Matrix4,u=0;function m(f,p,v,g,x,M,h){if(M<.002)return;l.position.set(f,p,v),l.rotation.set(x,g,x*.52,"YXZ"),l.scale.set(M,M*.96,M*1.37),l.updateMatrix(),c.setMatrixAt(u,l.matrix),n.setX(u,h);let b=4.7*M/(1+Math.max(0,p)*.42);d.makeScale(b,1,b).setPosition(f+.08*p,Yt+.006,v+.04*p),s.setMatrixAt(u++,d)}return{add:m,begin(){u=0},end(){s.count=c.count=u,s.visible=c.visible=u>0,u&&(c.instanceMatrix.needsUpdate=s.instanceMatrix.needsUpdate=n.needsUpdate=!0)}}}function Ci(e,t,a){let o=t.config.type==="meteor",{shore:i,compact:n}=t.config,r=o&&t.config.variant==="comet"&&Number.isFinite(i);if(r&&i>=1)return()=>{};let c=o?t.events.filter(h=>!h.index&&!h.groupWard).map(h=>({...h,end:h.landing,target:0})):t.events.filter(h=>h.defense==="hit"&&h.end&&!h.secondary).sort((h,b)=>h.contact-b.contact);if(!c.length||!o&&!To(t.config.power)&&!bo(t.config.variant))return()=>{};let s=new Se.Group;s.name="Impact terrain",e.add(s);let l=new Map,d=t.config.type==="volley",u=o?n?18:58:d?9:24;for(let h of c){let b=l.get(h.target);b||(b=vl(s,{id:h.target,x:h.end.x,z:h.end.z,seed:h.seed,hits:[],shore:r?i:void 0},a),l.set(h.target,b));let w=hl(h,u);if(r)for(let C of w)C.size*=1-Ht(.77*C.dx,.77*C.dz,i),C.lag+=.048;b.hits.push({event:h,stones:w})}let m=[...l.values()],f=t.config.force/100;for(let h of m){h.radius=(o?t.config.variant==="cataclysm"?3.76:2.44:d?1.12:t.config.power==="ultimate"?2.17:1.55)*(.81+.19*f);for(let b of m)b!==h&&(h.radius=Math.min(h.radius,.48*Math.hypot(h.x-b.x,h.z-b.z)))}let p=e.userData.craterCuts=m.map(h=>h.cut),v=0,g=0;for(let h=0;h<c.length;h++){for(;c[h].contact-c[v].contact>ki;)v++;g=Math.max(g,h-v+1)}let x=gl(s,m.reduce((h,b)=>h+b.lip.length,0)+g*u,a);function M(h){s.visible=h>=c[0].contact,x.begin();for(let[b,w]of m.entries()){let{uniforms:C,hits:A}=w,T=h-A[0].event.contact,P=R(T/.128);if(w.root.visible=P>.002,p[b].z=0,!w.root.visible){w.root.scale.setScalar(0),C.heat.value=C.reach.value=C.wave.value=0;continue}let U=0,I=0,y=0;for(let{event:F,stones:k}of A){let _=h-F.contact;if(_<0)break;if(U+=R(_/.24),y=_,I=Math.max(I,1-R((_-F.hold)/1.8)),!(_>ki))for(let W of k){let V=_-W.lag;if(V<0)continue;let L=Math.min(V,W.land),q=Math.max(0,V-L),Q=Math.max(0,W.bounce*q-.5*Go*q*q),j=.082+L*(W.velocity-.5*Go*L)+Q,G=W.size*(1-R((V-1.08)/.37)),$=W.radius*w.radius+W.speed*(L+.15*(1-Math.exp(-q*3.2))),H=F.end.x+W.dx*$,E=F.end.z+W.dz*$;x.add(H,Yt+j+G*.46,E,W.angle,W.spin*(L+.3*q),G,1-se(V/.72))}}let S=1-Math.exp(-.32*U),z=w.radius*P*(.76+.24*S);w.root.scale.set(z,z*(.87+.34*S),z),p[b].z=(fl*z)**2,C.heat.value=I,C.reach.value=2.93*R(T/.41),C.wave.value=Math.min(4,y*7.7);for(let F of w.lip){let k=F.p,_=.7+.38*S+.29*Math.sin(Math.min(1,y/.32)*Math.PI),W=r?1-Ht(k.x,k.z,i):1;x.add(w.x+k.x*z,Yt+k.y*z*_,w.z+k.z*z,-F.a,F.tip,F.size*z*W,F.heat*I)}}x.end()}return M(0),M}function Fi(e,t,a,o,i,n){let c=t.motion==="teleport"||t.motion==="blink"?un(e,a,o,i,n):null,s={slash:mn,wave:t.skin==="ice"&&fn,lightning:t.variant==="chain"&&dn,meteor:t.variant==="comet"&&pn,beam:t.variant==="channel"&&vn,volley:t.variant==="rain"&&hn}[t.type],l=s?s(e,a,o,i):Kn(e,a,i);return{update(d,u){l?.(d),c?.(d,u)},dispose(){l?.dispose?.(),c?.dispose?.()}}}import*as ge from"three";import{Vector3 as Zt}from"three";var yl={special:[1.1,3.8,4.35,5.6,1.32],slash:[.54,2.4,1.28,1.6,1.35],wave:[.81,2.8,1.58,2.1,1.12],beam:[.56,1.05,1.5,1.35,.17],lightning:[.37,.73,1.77,2.6,-.82],orb:[.74,2.1,2.1,2.85,.71],volley:[.29,.89,.76,.93,-.33],bow:[.23,1.31,.84,1.21,.11],crossbow:[.28,1.62,1.01,1.48,-.17],meteor:[1.62,3.8,4.7,5.3,.52]},xl={special:{angelic:1.55},slash:{chain:1,rise:.87,plunge:1.55,drive:1.19},wave:{direct:1,sway:.9,spiral:1.27,furrows:.82},beam:{channel:1,pulse:1.29,vortex:1.17,sweep:.79,pillar:1.65},lightning:{arc:1,chain:.73,thunder:1.55,cloud:1.23,urchin:1.09,tempest:1.41},orb:{direct:1,lob:1.25,spiral:1.12,detonate:1.52,supernova:1.94,orchard:1.32},volley:{crown:1,fan:.76,rain:1.34},bow:{direct:1,lob:1.18,spiral:1.08},crossbow:{direct:1,pierce:1.48,burst:.67},meteor:{fall:1,comet:1.24,cataclysm:1.73}},ba=.4,wl=12,Ho=Array.from({length:7},(e,t)=>{let a=t*ba;return{drop:a,delay:a/wl,attenuation:Math.exp(-1.35*a)}});function Ai(e,t,a){let o=e.config,[i,n,r,c,s]=yl[o.type],l=Vt(o.type),d=o.type==="slash"||o.type==="wave"||o.type==="special",u=o.type==="beam"||o.type==="lightning",m=o.type==="meteor",f=t.hero.rig.sockets[d||l?"weapon_tip":"staff_orb"],p=m||o.type==="special"||["thunder","cloud","pillar"].includes(o.variant),v=o.variant==="vortex"?2.8:o.variant==="spiral"?1.9:s,g=[t.hero,...t.opponents],x=g.map(()=>new Zt),M=new Zt,h=new Zt,b=new Zt,w=new Zt,C=(V,L,q)=>m?Ut(V,L,q):gt(V,o.type,L,q),A=Math.sqrt(o.force/100)*xl[o.type][o.variant],T=new Zt,P=new Zt;function U(V,L,q,Q,j,G,$,H){let E=.35+.072*Q;if(q<0||q>=E)return;let X=q/E,D=.34+Q*(1-(1-X)**1.54),Y=Math.sqrt(j)*(1-X*X),B=.36+Math.min(.49,Q*.085)+.21*X;T.copy(L).setY(0).normalize().multiplyScalar(2.4*G*Y),a(V,V,D,T,4.2*Y,$*Y,.86*Y,.94*Y,4.8,{band:B,bias:G,seed:H,age:q})}function I(V,L,q,Q){if(o.variant==="furrows"&&V.index||V.secondary||o.type==="special")return;let j=q-V.launch;if(j>.82)return;P.copy(V.origin),(p||o.type==="volley"||o.type==="slash")&&P.fromArray(L.stance),w.set(Math.sin(L.yaw),0,Math.cos(L.yaw)),!p&&o.type!=="slash"&&w.copy(V.heading),w.negate();let G=o.type==="volley"||o.variant==="burst"?.48:1;U(P,w,j,Math.min(5.5,(2.3+i)*Math.sqrt(Q))*G,Q*.61*G,.8,-v*L.lane,V.id+2.34)}function y(){g.forEach((V,L)=>x[L].copy(V.rig.group.position)),M.setFromMatrixPosition(t.hero.rig.sockets.weapon_tip.matrixWorld)}function S(V,L,q){let Q=V.rig.group;if(!Q.visible||Q.scale.x<.3)return;let j=x[L],G=Q.position;j.distanceToSquared(G)>4&&j.copy(G),w.subVectors(G,j);let $=w.length()/q,H=Math.max(0,-w.y/q),E=se($/8);w.setY(0).normalize().multiplyScalar(Math.min(5.7,$*.55)),a(j,G,.66+.8*E,w,.54+1.35*E+Math.min(2,H*.29),0,.92,.19*E,1.38)}function z(V,L,q,Q,j,G){let $=V.contact+(G?qt:0);if(!(L>$+Ho.at(-1).delay+q))for(let H of Ho){let E=L-H.delay;if(E<=V.launch)break;if(E-q>=$||(C(V,Math.max(V.launch,E-q),h),C(V,Math.min(E,$),b),Math.max(h.y,b.y)+ba<H.drop))continue;w.subVectors(b,h).setY(0);let X=w.length()/q,D=G?1-R((E-V.contact)/qt):1,Y=j*D*H.attenuation*Math.min(1.35,X/11),B=i*2.35*Math.sqrt(Q.power)+.1*H.drop;w.normalize().multiplyScalar(n*Y),a(h,b,B,w,n*3.1*Y,v*Y,.69*Y,.84*Y,ba,H)}}let F={drop:0},k=[.105,.64,1.24];function _(V,L,q,Q,j){let G=V.contact+(j?qt:0);if(L<=V.launch||L-q>=G)return;let $=Q*(j?1-R((L-V.contact)/qt):1);for(let H=0;H<k.length;H++){ha(V,Math.max(V.launch,L-q),k[H],h),ha(V,Math.min(L,G),k[H],b);let E=$*(1-.18*H);w.subVectors(b,h).setY(0).normalize().multiplyScalar(1.7*E),a(h,b,(.54+.05*H)*Math.sqrt(V.radius),w,8.2*E,0,1.64*E,.49*E,.61,F)}}function W(V,L,q){if(L<V.launch||L>V.contact+V.hold+1.17||V.groupWard?.primary===!1||m&&!V.groupWard&&V.index!==0)return;let Q=e.beats[V.beat],j=Q.power*A,G=L-V.contact;I(V,Q,L,j);let $=V.defense==="evade"&&!m,H=$?qt:V.hold;if(o.variant==="furrows")_(V,L,q,j,$);else if(l&&!V.secondary)z(V,L,q,Q,j,$);else if(o.type!=="slash"&&o.type!=="special"&&!V.secondary&&G<=Math.max(H,q)){u?(h.copy(V.origin),o.type==="beam"&&!p&&h.setFromMatrixPosition(f.matrixWorld),o.variant==="sweep"?b.copy(t.sweepAim):b.lerpVectors(h,V.end,ft(V,L)),$&&o.type==="beam"&&G>0&&b.addScaledVector(V.heading,3.8*R(G/.13))):(C(V,Math.max(V.launch,L-q),h),C(V,$?L:Math.min(V.contact,L),b));let ee=$?j*(1-R(G/H)):j;w.subVectors(b,h).setY(0).normalize().multiplyScalar(n*ee);let ie=(m?1.35:.31+i*.29)*Math.sqrt(Q.power);a(h,b,i*1.52*Math.sqrt(Q.power),w,n*1.15*ee,v*ee,.86*ee,.5*ee,ie)}if(G<0||!m&&V.defense==="evade")return;let E=V.barrier?.breaks||V.groupWard?.breaks,X=!E&&(V.defense==="ward"||V.defense==="guard"||!!V.groupWard),D=E?1.38:X?.58:V.secondary?.45:1,Y=o.variant==="pulse"?.72+.28*Math.cos(G*26):1,B=(1-se(G/(.44+V.hold)))**2*j*D*Y,N=(V.blastRadius??r)*Math.sqrt(V.radius*A)*(.41+.76*se(G/.29)),Z=m?V.landing:V.end;w.copy(V.heading),!p&&!u&&o.type!=="slash"&&!V.secondary&&(C(V,Math.max(V.launch,V.contact-q),h),w.subVectors(Z,h).normalize());let O=o.variant==="comet"?1.32:p?.18:o.impact==="push"?1.18:.88;w.setY(0),X&&w.negate();let fe=Math.min(10,(2.1+1.91*(V.blastRadius??r))*Math.sqrt(j*D)),K=p&&o.variant!=="comet"?0:X?.68:.92,le=j*D*Math.sqrt(c);if(U(Z,w,G,fe,le,K,v*Q.lane,V.id),u&&V.hold>.24&&U(Z,w,G-.23,fe*.81,le*.57,K,-v,V.id+4),B<=0)return;w.multiplyScalar((X?.61:1)*B*c*O);let te=c*B*(p?1.42:.86);a(Z,Z,N,w,te,v*B*Q.lane,.74*B,.32*B,p?3.3:2.1)}return{reset(V){t.update(V),y()},step(V,L){let{b:q,visibility:Q,wind:j}=t.update(V);if(g.forEach((G,$)=>S(G,$,L)),q.angel&&V>=q.angel.lift-.065&&V<q.angel.lift+.85){let G=V-q.angel.lift+.065;P.fromArray(q.angel.takeoff),w.set(-Math.sin(q.yaw),0,-Math.cos(q.yaw)),U(P,w,G,3.8*Math.sqrt(q.power),q.power*A*.65,.22,-v*q.lane,q.i+1.8)}if(V>=q.ready&&V<q.release&&Q>.5){let G=Ro(j)*q.power*A;b.setFromMatrixPosition(f.matrixWorld),w.set(0,0,0),a(b,b,i*.78+.32,w,-.29*G,.38*q.lane*G,.095*G,.043*G,.69)}d&&V>=q.cutStart&&V<=q.cutEnd+L&&Q>.5&&(b.setFromMatrixPosition(t.hero.rig.sockets.weapon_tip.matrixWorld),w.subVectors(b,M).setY(0).normalize().multiplyScalar(n*q.power),a(M,b,i*1.92*q.power,w,2.4*q.power,s*q.lane,.82,.59*q.power,2.65));for(let G of e.events)W(G,V,L);y()}}}import{Vector4 as Ml}from"three";var Ta=2+2*Kt,Ii=()=>Array.from({length:Ta},()=>new Ml);function Ui(e,t){let a=Ii(),o=Ii(),i={value:0},n=e.groupWard,r=[t.hero,...t.opponents],c=t.opponents.map(u=>{let m=u.events.filter(f=>f.barrier);return m.length?aa(m,n?.breach??0):null});function s(u,m,f,p,v=0){if(m<.02)return;let g=i.value++;a[g].set(u.x,u.y+v,u.z,m),o[g].set(p?.x??0,p?.y??0,p?.z??0,f)}let l={value:0};function d(u,m){if(l.value=0,i.value=0,n&&u<n.breach){let f=Co(n,u);l.value=n.radius*(f-Co(n,u-m)),s(n.center,n.radius*f,2)}for(let f of r){let p=f.rig.group;p.visible&&p.scale.x>.3&&s(p.position,.39*p.scale.x,0,null,.99*p.scale.x)}for(let[f,p]of t.opponents.entries()){let v=c[f];v?u<v.breach&&s(p.ward,v.radius*v.riseAt(u),1,p.front):p.defending?s(p.ward,1.2*p.guardWeight,1,p.front):p.defense==="guard"&&s(p.point("weapon_mid"),.61,1,p.front)}}return{update:d,uniforms:{solids:{value:a},normals:{value:o},solidCount:i,expansion:l}}}var Ri=`
  uniform vec4 solids[${Ta}],normals[${Ta}];
  uniform int solidCount;
  // Horizontal radius of a sphere or a vertical body capsule.
  float radiusAt(vec4 body,float kind,float y){
    float h=max(0.,abs(y-body.y)-(kind<.5?1.67*body.w:0.));
    return sqrt(max(0.,body.w*body.w-h*h));
  }
`,_i=Ri+`
  float passage(vec2 a,vec2 b,float height,float sourceHeight){
    vec2 path=b-a;
    float visible=1.;
    for(int i=0;i<solidCount;i++){
      vec4 body=solids[i],axis=normals[i];
      vec2 offset=body.xz-a;
      if(axis.w==1.){
        float denom=dot(path,axis.xz);
        if(abs(denom)<.0001)continue;
        float hit=(dot(offset,axis.xz)+(body.y-height)*axis.y)/denom;
        // A front originating on a shield can travel back toward its caster.
        if(hit<-.01||hit>1.||hit<=.01&&denom>0.)continue;
        float d=length(vec3(path*hit-offset,height-body.y));
        visible*=smoothstep(body.w-.09,body.w+.09,d);
      }else{
        float r=radiusAt(body,axis.w,height);
        if(r<=.001)continue;
        if(dot(offset,offset)<r*r){
          // A hit on the curved surface may project inside a wider
          // lower slice. Let it kick the outside air on the near side.
          if(axis.w>1.5){
            float distance3=length(vec3(offset,body.y-sourceHeight));
            if(distance3<body.w-.04||dot(offset,path)>.001)return 0.;
          }
          continue;
        }
        float hit=clamp(dot(offset,path)/max(.0001,dot(path,path)),0.,1.);
        visible*=smoothstep(r-.08,r+.07,length(path*hit-offset));
      }
    }
    return visible;
  }
`,Ei=Ri+`
  uniform float heights[8];
  void main(){
    vec2 p=worldAt(cell());
    float h=heights[int(layerId())];
    vec4 nearest=vec4(0.,0.,99.,0.);
    for(int i=0;i<solidCount;i++){
      vec4 body=solids[i],axis=normals[i];
      vec2 v=p-body.xz;
      float d;
      if(axis.w==1.){
        vec3 q=vec3(v.x,h-body.y,v.y);
        float plane=dot(q,axis.xyz);
        vec3 radial=q-axis.xyz*plane;
        float along=length(radial)-body.w;
        d=max(abs(plane)-max(.14,.66*span/cells),along);
        v=d==along?radial.xz:axis.xz*sign(plane);
      }else{
        float radius=radiusAt(body,axis.w,h);
        if(radius<=.001)continue;
        d=length(v)-radius;
      }
      if(d<nearest.z)nearest=vec4(v/max(.0001,length(v)),d,axis.w);
    }
    gl_FragColor=nearest;
  }
`;import*as De from"three";var wo=`
  void main(){gl_Position=vec4(position.xy,0.,1.);}
`,Li=`
  void main(){
    vec2 p=floor(gl_FragCoord.xy);
    gl_FragColor=vec4(hash(p),hash(mod(p+vec2(37.,17.),256.)),0.,1.);
  }
`,Wi=`
  uniform sampler2D frame,depthMap,banks,grain;
  uniform mat4 worldFromClip;
  uniform vec3 eye,glow,mistLook,mistLow,mistHigh;
  uniform vec2 inverseSize;
  uniform float span,width,layers,clock,resolution;
  uniform vec4 vertical;
  float noise3(vec3 p){
    vec3 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    vec2 uv=i.xy+vec2(37.,17.)*i.z+f.xy;
    vec2 pair=texture2D(grain,(uv+.5)/256.).rg;
    return mix(pair.x,pair.y,f.z);
  }
  vec4 bank(vec2 uv,float layer){
    return texture2D(banks,vec2(uv.x,(uv.y+clamp(layer,0.,layers-1.))/layers));
  }
  vec2 sampleMist(vec2 st,float y){
    float h=y/mistLook.y;
    #ifdef SINGLE_BANK
    vec4 air=texture2D(banks,st);
    #else
    float d=h-vertical.z;
    float stepY=vertical.x;
    float index=2.+2.*d/(stepY+sqrt(stepY*stepY+4.*vertical.y*max(0.,d)));
    float k=floor(index),f=index-k,g=1.-f;
    // Reconstruct the air before evaluating a single continuous density
    // envelope. Per-slice SDFs left horizontal gaps at grazing angles.
    vec4 air=(bank(st,k-1.)*(g*g*g)+bank(st,k)*(4.-6.*f*f+3.*f*f*f)+
              bank(st,k+1.)*(4.-6.*g*g+3.*g*g*g)+bank(st,k+2.)*(f*f*f))/6.;
    #endif
    float sdf=h-(.54+air.x);
    float cover=1.-smoothstep(-.49,.51,sdf);
    cover+=air.y*(.46-.31*smoothstep(.46,2.15,h));
    float density=mistLook.x*air.z*cover*(1.-smoothstep(vertical.w-.69,vertical.w+.32,h));
    return vec2(density,density*air.w);
  }
  void main(){
    vec2 uv=gl_FragCoord.xy*inverseSize;
    vec4 base=texture2D(frame,uv);
    float depth=texture2D(depthMap,uv).r;
    vec4 hit=worldFromClip*vec4(vec3(uv,depth)*2.-1.,1.);
    vec3 ray=hit.xyz/hit.w-eye;
    float range=length(ray);
    ray/=max(.00001,range);
    vec3 inv=1./mix(ray,vec3(.00001),lessThan(abs(ray),vec3(.00001)));
    vec3 a=(vec3(-width*.5,.0,-span*.5)-eye)*inv;
    vec3 b=(vec3(width*.5,(vertical.w+.32)*mistLook.y+.26,span*.5)-eye)*inv;
    vec3 lo=min(a,b),hi=max(a,b);
    float nearT=max(0.,max(lo.x,max(lo.y,lo.z)));
    float farT=min(range,min(hi.x,min(hi.y,hi.z)));
    if(farT>nearT){
      // Keep neighbouring grazing rays from marching in parallel bands.
      float count=float(STEPS)*(1.+smoothstep(6.,22.,farT-nearT));
      float stride=(farT-nearT)/count;
      float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
      float transmittance=1.;
      vec3 haze=vec3(0.);
      float radiance=0.;
      for(int i=0;i<2*STEPS;i++){
        float fraction=clamp(count-float(i),0.,1.);
        if(fraction<=0.)break;
        float ds=stride*fraction;
        vec3 p=eye+ray*(nearT+stride*float(i)+ds*fract(jitter+.618034*float(i)));
        vec3 q=(p-vec3(.19,.035,.064)*clock)*vec3(1.33,2.1,1.33);
        float body=noise3(q);
        float fine=noise3(q*3.4+body*1.7);
        float warp=.31*(body-.5)+.115*(fine-.5);
        vec2 st=(p.xz+vec2(warp,-.6*warp))/vec2(width,span)+.5;
        st.y=clamp(st.y,.5/resolution,1.-.5/resolution);
        vec2 state=sampleMist(st,p.y+warp)*smoothstep(.05,.81,body*.66+fine*.34);
        float alpha=1.-exp(-state.x*ds*.41);
        vec3 tint=mix(mistLow,mistHigh,clamp(.19+p.y*.83,0.,1.));
        haze+=transmittance*tint*alpha;
        radiance+=transmittance*state.y*ds;
        transmittance*=1.-alpha;
      }
      float bright=max(base.r,max(base.g,base.b));
      // Keep intense overlapping bursts readable around the opponent.
      haze+=glow*(.59*mistLook.z)*(1.-exp(-.43*radiance));
      base.rgb=haze+base.rgb*mix(transmittance,1.,smoothstep(.3,1.7,bright));
    }
    gl_FragColor=base;
  }
`;function Bi(e,t,a,o,i,n){let r=T=>({value:T}),c=Math.floor(e.capabilities.maxTextureSize/o.layers.value),s=Math.min(c,o.cells.value*1.5),l=o.width??o.span,d=r(s),u=new De.WebGLRenderTarget(s,s*o.layers.value,{type:De.HalfFloatType,depthBuffer:!1}),m=new De.WebGLRenderTarget(256,256,{wrapS:De.RepeatWrapping,wrapT:De.RepeatWrapping,depthBuffer:!1}),f=new De.WebGLRenderTarget(1,1,{type:De.HalfFloatType,depthBuffer:!1}),p=new De.OrthographicCamera(-1,1,1,-1,0,1),v={mistLow:r(new De.Vector3(.082,.15,.195)),mistHigh:r(new De.Vector3(.39,.55,.65)),...o,width:l,glow:r(i),resolution:r(s),frame:r(null),depthMap:r(null),banks:r(u.texture),grain:r(m.texture),worldFromClip:r(new De.Matrix4),eye:r(new De.Vector3),inverseSize:r(new De.Vector2)},g={vertex:wo,depthTest:!1,depthWrite:!1,blending:De.NoBlending},x=we({...g,fragment:Li,fragmentChunks:["hash21_a"],colorspace:!1}),M=we({...g,uniforms:{...o,columns:d,resolution:v.resolution},fragment:n,fragmentChunks:["hash21_a","noise2d","fbm3"],colorspace:!1}),h=we({...g,uniforms:v,fragment:Wi,defines:{STEPS:t==="eco"?9:t==="ultra"?24:16,SINGLE_BANK:o.layers.value===1}}),b=new De.Mesh(a,M);b.frustumCulled=!1;let w=!1;function C(T,P){return w||(b.material=x,e.setRenderTarget(m),e.render(b,p),w=!0),f.setSize(T.width,T.height),d.value=Math.round(s*l.value/o.span.value),u.setSize(d.value,s*o.layers.value),v.frame.value=T.texture,v.depthMap.value=T.depthTexture,v.worldFromClip.value.multiplyMatrices(P.matrixWorld,P.projectionMatrixInverse),v.eye.value.setFromMatrixPosition(P.matrixWorld),v.inverseSize.value.set(1/T.width,1/T.height),b.material=M,e.setRenderTarget(u),e.render(b,p),b.material=h,e.setRenderTarget(f),e.render(b,p),f}function A(){for(let T of[u,f,M,h,x,m])T.dispose()}return{apply:C,dispose:A}}var qi=`
  uniform float cells,span,width,clock,dt,layers;
  uniform sampler2D field,boundaries;
  vec2 sizeXZ(){return vec2(cells*width/span,cells);}
  vec2 worldAt(vec2 p){return (p/sizeXZ()-.5)*vec2(width,span);}
  vec2 atlas(vec2 p,float layer){
    vec2 size=sizeXZ();
    vec2 uv=clamp(p,vec2(.5),size-.5)/size;
    return vec2(uv.x,(uv.y+layer)/layers);
  }
  float layerId(){return floor(gl_FragCoord.y/cells);}
  vec2 cell(){return vec2(gl_FragCoord.x,mod(gl_FragCoord.y,cells));}
  vec4 readCell(vec2 p){return texture2D(field,atlas(p,layerId()));}
  vec4 boundary(vec2 p){return texture2D(boundaries,atlas(p,layerId()));}
  const vec2 dx=vec2(1.,0.),dy=vec2(0.,1.);
`,Gi=`
  uniform float span,width,layers,strength;
  attribute vec4 endpoints,motion,shape,limits,crest;
  varying vec2 world;
  varying vec4 segment,wind,profile,altitude,front;
  void main(){
    vec2 a=endpoints.xy,b=endpoints.zw;
    segment=endpoints;wind=motion;profile=shape;altitude=limits;front=crest;
    float high=smoothstep(.08,2.55,limits.w);
    if(crest.x>0.){
      // Shear the front from the upper air down to the ground.
      float age=crest.w-.045*(1.-high);
      float progress=max(0.,age)/max(.001,crest.w);
      profile.x=.34+(shape.x-.34)*mix(.95,1.14,high)*progress;
      front.w=smoothstep(-.008,.029,age);
    }
    wind.xy*=mix(.9,1.16,high);
    // Standing bodies retain their footprint even with spell gusts off.
    if(crest.x>0.||shape.z>0.){
      wind*=strength;
      profile.yz*=strength;
      if(crest.x>0.)profile.x*=sqrt(strength);
    }
    float pad=max(.01,profile.x)*1.6+crest.x;
    world=mix(min(a,b)-pad,max(a,b)+pad,uv);
    float row=(world.y/span+.5+limits.z)/layers;
    gl_Position=vec4(2.*world.x/width,2.*row-1.,0.,1.);
  }
`,Hi=`
  uniform float cells;
  varying vec2 world;
  varying vec4 segment,wind,profile,altitude,front;
  void main(){
    if(floor(gl_FragCoord.y/cells)!=altitude.z||profile.x<.001)discard;
    vec2 axis=segment.zw-segment.xy;
    if(front.x==0.&&front.y>0.){
      // A shaft splits the air sideways along its whole swept path. Weight
      // the descending wave at the local flight height, including steep arcs.
      float u=clamp(dot(world-segment.xy,axis)/max(.00001,dot(axis,axis)),0.,1.);
      float y=mix(altitude.x,altitude.y,u);
      float weight=1.-smoothstep(0.,profile.w,abs(y-altitude.w-front.z));
      weight*=1.-smoothstep(front.w,front.w+.16,y);
      vec2 origin=segment.xy+axis*u;
      vec2 offset=(world-origin)/profile.x;
      float d=length(offset);
      if(weight<=0.||d>=1.5)discard;
      vec2 across=vec2(-axis.y,axis.x)/max(.001,length(axis));
      float side=clamp(dot(offset,across)*2.3,-1.,1.);
      float core=1.-smoothstep(.2,1.,d);
      float lip=1.-smoothstep(0.,.54,abs(d-.96));
      float spread=1.-smoothstep(.56,1.42,d);
      vec2 push=wind.xy*core+across*(wind.z*side+wind.w)*spread;
      weight*=passage(origin,world,altitude.w,y);
      gl_FragColor=vec4(push,profile.y*(core-.64*lip),profile.z*(.44*core+lip))*weight;
      return;
    }
    vec3 shaft=vec3(axis/profile.x,(altitude.y-altitude.x)/profile.w);
    vec3 point=vec3((world-segment.xy)/profile.x,(altitude.w-altitude.x)/profile.w);
    float t=clamp(dot(point,shaft)/max(.00001,dot(shaft,shaft)),0.,1.);
    vec2 v=world-mix(segment.xy,segment.zw,t);
    float h=(mix(altitude.x,altitude.y,t)-altitude.w)/profile.w;
    float dist=length(v)/profile.x;
    float folds=noise(world*.93+segment.xy*.14+altitude.w*.4)-.5;
    float sdf=length(vec2(dist,h))-1.+folds*.16;
    float core=1.-smoothstep(-.76,.25,sdf);
    float rim=1.-smoothstep(0.,.54,abs(sdf));
    vec2 n=v/max(.06,length(v));
    vec2 side=vec2(-n.y,n.x);
    if(front.x>0.){
      // A smooth pressure front gathers mist on its leading edge and
      // leaves a thinner channel immediately behind it.
      float facing=dot(n,wind.xy/max(.01,length(wind.xy)));
      vec2 q=n*1.42+front.z+vec2(.14,-.12)*altitude.w+world*.07;
      float roll=2.*fbm(q)-1.;
      float bend=2.*noise(world*1.21+roll*.65+front.z)-1.;
      float lobe=1.+front.y*facing*.23;
      float radius=profile.x*(lobe+.105*roll+.019*bend);
      float z=(length(v)-radius)/front.x;
      float lip=1.-smoothstep(.0,.95,abs(z));
      float back=1.-smoothstep(.0,.94,abs(z+.94));
      float variation=.69+.43*smoothstep(-.7,.6,bend+.54*roll);
      float gain=front.w*variation*(1.+.48*front.y*facing)*max(.16,1.-altitude.w*.32);
      vec2 gust=wind.xy+wind.z*n+side*(wind.w+1.14*bend+.94*roll);
      if(lip+back<=0.)discard;
      gain*=passage(segment.xy,world,altitude.w,altitude.x);
      gl_FragColor=vec4(gust*(lip-.24*back),profile.y*(back-1.23*lip),profile.z*lip)*gain;
      return;
    }
    float eddy=clamp(dot(wind.xy,side),-2.7,2.7);
    vec2 push=wind.xy*core+(wind.z*n+wind.w*side)*(rim*.66+core*.48)-side*eddy*rim*.83;
    if(core+rim<=0.)discard;
    float gain=passage(mix(segment.xy,segment.zw,t),world,altitude.w,mix(altitude.x,altitude.y,t));
    gl_FragColor=vec4(push,profile.y*(core-.64*rim),profile.z*(.7*core+.69*rim))*gain;
  }
`,ji=`
  void main(){
    vec2 p=worldAt(cell())+layerId()*3.05;
    float n=fbm(p*.67)+.45*noise(p*2.7);
    gl_FragColor=vec4(.15+.09*sin(p.y),.08*cos(p.x),.16+1.12*n,0.);
  }
`,Di=`
  uniform sampler2D forces;
  uniform float heightScale,expansion;
  void main(){
    float layer=layerId();
    vec2 p=cell(),world=worldAt(p);
    vec4 wall=boundary(p);
    if(wall.z<=0.){gl_FragColor=vec4(0.);return;}
    vec4 push=texture2D(forces,atlas(p,layer));
    vec2 wind=vec2(.21+.11*sin(world.y*.94+clock*.61+layer),.14*cos(world.x*.95-clock*.46));
    vec2 back=p-readCell(p).xy*dt*cells/span;
    vec4 old=readCell(boundary(back).z<=0.?p:back);
    // Source amplitudes are calibrated per 1/30 s. Convert them to the
    // selected tick length and keep decay exponential across quality modes.
    float stepScale=dt*30.;
    float inertia=mix(.927,.969,smoothstep(0.,layers-1.,layer));
    // Sample the previous tick, never the current force. Each lower
    // slice receives only a fraction of the disturbed air above it.
    vec4 above=texture2D(field,atlas(p,min(layer+1.,layers-1.)));
    float coupling=smoothstep(.03,.46,above.w)*(1.-exp(-dt*5.4/heightScale));
    old.xy=mix(old.xy,above.xy,coupling);
    old.z=mix(old.z,above.z,coupling*.48);
    old.w+=max(0.,above.w-old.w)*coupling*.47;
    vec2 v=mix(wind,old.xy,pow(inertia,stepScale))+push.xy*stepScale;
    // Reflect the inward component and preserve tangential slip. Sweep
    // displaced fog into a travelling rim while the dome is growing.
    float nearWall=1.-smoothstep(.0,.48,wall.z);
    v-=1.46*wall.xy*min(0.,dot(v,wall.xy))*nearWall;
    float sweep=wall.w>1.5?expansion*(1.-smoothstep(.0,.76,wall.z)):0.;
    v+=wall.xy*sweep*7.;
    v*=min(1.,8.5/max(.001,length(v)));
    float rest=.18+1.52*fbm((world-vec2(clock*.19,0.))*.63+layer*2.76);
    float mist=mix(rest,old.z,pow(.962,stepScale))-push.z*stepScale+sweep*1.35;
    // Keep an illuminated, denser lip around the evacuated channel.
    float flash=old.w*pow(.9,stepScale)+push.w*stepScale;
    gl_FragColor=vec4(v,clamp(mist,.015,2.5),min(flash,2.4));
  }
`,Oi=`
  void main(){
    if(boundary(cell()).z<=0.){gl_FragColor=vec4(0.,0.,0.,1.);return;}
    vec2 x=readCell(cell()+dx).xy-readCell(cell()-dx).xy;
    vec2 y=readCell(cell()+dy).xy-readCell(cell()-dy).xy;
    float d=.5*(x.x+y.y);
    gl_FragColor=vec4(-d*.25,d,.5*(x.y-y.x),0.);
  }
`,Ni=`
  float face(vec4 neighbor,float center){return neighbor.w>.5?center:neighbor.x;}
`,$i=Ni+`
  void main(){
    vec2 p=cell();
    vec4 c=readCell(p);
    if(c.w<.5)c.x=.25*(face(readCell(p+dx),c.x)+face(readCell(p-dx),c.x)
                        +face(readCell(p+dy),c.x)+face(readCell(p-dy),c.x)-c.y);
    gl_FragColor=c;
  }
`,Xi=Ni+`
  uniform sampler2D unprojected;
  void main(){
    vec2 p=cell();
    vec4 l=readCell(p-dx),r=readCell(p+dx),u=readCell(p+dy),d=readCell(p-dy);
    vec4 c=readCell(p),air=texture2D(unprojected,atlas(p,layerId()));
    if(c.w>.5){gl_FragColor=vec4(0.);return;}
    vec2 g=vec2(abs(r.z)-abs(l.z),abs(u.z)-abs(d.z));
    vec2 curl=vec2(g.y,-g.x)*c.z/max(.001,length(g));
    air.xy+=4.2*dt*curl-.5*vec2(face(r,c.x)-face(l,c.x),face(u,c.x)-face(d,c.x));
    vec4 wall=boundary(p);
    air.xy-=wall.xy*min(0.,dot(air.xy,wall.xy))*(1.-smoothstep(.5,1.5,wall.z*cells/span));
    air.z=clamp(air.z-3.9*dt*c.y,.015,2.5);
    gl_FragColor=air;
  }
`,Yi=`
  uniform sampler2D older,newer;
  uniform float phase,span,width,clock,resolution,columns,layers,cells;
  void main(){
    float layer=floor(gl_FragCoord.y/resolution);
    vec2 uv=vec2(gl_FragCoord.x/columns,mod(gl_FragCoord.y,resolution)/resolution);
    vec2 p=(uv-.5)*vec2(width,span);
    vec2 st=vec2(uv.x,(clamp(uv.y,.5/cells,1.-.5/cells)+layer)/layers);
    vec4 air=mix(texture2D(older,st),texture2D(newer,st),phase);
    vec2 q=p-vec2(clock*.21,clock*.033)-.091*air.xy+layer*vec2(.43,-.35);
    float folds=fbm(q*.92+vec2(.22*sin(p.y+clock),.33*cos(p.x-clock*.42)));
    float wisps=noise(q*vec2(2.44,4.7)+folds*3.);
    float activity=smoothstep(.48,4.7,length(air.xy)+air.w*1.4);
    float lift=.31*(folds-.5)+.115*(air.z-1.)+(.15+.28*(wisps-.5))*activity;
    float mass=smoothstep(.4,1.2,air.z+1.08*(folds-.5)+.36*(wisps-.5))*min(air.z,1.64);
    // Feather only outside the formation, including its outermost lanes.
    vec2 margin=.5*vec2(width,span)-abs(p);
    mass*=smoothstep(1.,8.,min(margin.x,margin.y));
    gl_FragColor=vec4(lift,activity,mass,air.w);
  }
`;var Zi=40,Qi=80,_t=8,Ji=.27,er=.02,Sa=e=>(e+.5)*Ji+er*Math.max(0,e-2)**2,za=["hash21_a","noise2d","fbm3"],tt=e=>({value:e});function Ki(){let e=new ge.PlaneGeometry,t=new ge.InstancedBufferGeometry;return t.setIndex(e.index),t.setAttribute("position",e.attributes.position),t.setAttribute("uv",e.attributes.uv),t}function Tl(e){let t=Ki(),a,o=["endpoints","motion","shape","limits","crest"];function i(u){if(!(t.attributes.motion?.count>=u)){t.attributes.motion&&(t.dispose(),t=Ki(),r.geometry=t);for(let m of o){let f=new ge.InstancedBufferAttribute(new Float32Array(u*4),4);t.setAttribute(m,f.setUsage(ge.DynamicDrawUsage))}}}let n=we({uniforms:e,vertex:Gi,fragment:_i+Hi,fragmentChunks:za,colorspace:!1,depthTest:!1,depthWrite:!1,transparent:!0,blending:ge.CustomBlending,blendSrc:ge.OneFactor,blendDst:ge.OneFactor,blendEquation:ge.AddEquation}),r=new ge.Mesh(t,n);r.frustumCulled=!1;let c=e.heights.value;function s(u,m,f,p,v,g,x,M,h,b){let{endpoints:w,motion:C,shape:A,limits:T,crest:P}=t.attributes,U=b?.drop!==void 0,I=c[_t-1],y=Math.min(u.y,m.y),S=Math.max(u.y,m.y);if(U&&y>=I+.16)return;let z=h*(U?1:1.6);for(let F=0;F<_t;F++){let k=c[F],_=k+(b?.drop??0);if(!b?.band&&(y>_+z||S<_-z))continue;let W=t.instanceCount++;w.setXYZW(W,u.x,u.z,m.x,m.z),T.setXYZW(W,u.y,m.y,F,k),C.setXYZW(W,p.x,p.z,v,g),A.setXYZW(W,f,x,M,h),U?P.setXYZW(W,0,1,b.drop,I):b?P.setXYZW(W,b.band,b.bias,b.seed,b.age):P.setXYZW(W,0,0,0,0)}}function l(u,m){let f=u.config.variant==="furrows"?7:Vt(u.config.type)?Ho.length+3:5;i((m.opponents.length+3+f*u.events.length)*_t),a=Ai(u,m,s)}function d(u){t.instanceCount=0,a.step(u,e.dt.value);for(let m of o){let f=t.attributes[m];f.clearUpdateRanges(),t.instanceCount&&f.addUpdateRange(0,t.instanceCount*4),f.needsUpdate=!0}}return{mesh:r,bind:l,step:d,reset:u=>a.reset(u)}}function tr(e,t){let a=t==="eco"?30:60,o=Math.floor(e.capabilities.maxTextureSize/_t),i=Math.min(o,t==="eco"?144:t==="ultra"?320:240),n=[],r=i*Qi/Zi;function c(){let Y=new ge.WebGLRenderTarget(r,i*_t,{type:ge.HalfFloatType,depthBuffer:!1,stencilBuffer:!1,minFilter:ge.LinearFilter,magFilter:ge.LinearFilter,generateMipmaps:!1});return n.push(Y),Y}let s=c(),l=c(),d=[c(),c()],u=c(),m=c(),f=c(),p=new Float32Array(_t),v={heights:tt(p),boundaries:tt(f.texture),span:tt(Zi),width:tt(Qi),layers:tt(_t),cells:tt(i),dt:tt(1/a),clock:tt(0),field:tt(null),forces:tt(s.texture),unprojected:tt(l.texture),strength:tt(1),heightScale:tt(1)},g=new ge.OrthographicCamera(-1,1,1,-1,0,1),x=new ge.BufferGeometry;x.setAttribute("position",new ge.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));let M=[];function h(Y,B){let N=we({uniforms:v,vertex:wo,fragment:qi+Y,fragmentChunks:B,colorspace:!1,depthTest:!1,depthWrite:!1,blending:ge.NoBlending});return M.push(N),N}let b=h(ji,za),w=h(Ei),C=h(Di,za),A=h(Oi),T=h($i),P=h(Xi),U=h("void main(){gl_FragColor=readCell(cell());}"),I=new ge.Mesh(x,b);I.frustumCulled=!1;let y=Tl(v),S={span:v.span,width:v.width,cells:v.cells,layers:v.layers,vertical:tt(new ge.Vector4(Ji,er,Sa(2),Sa(_t-1))),older:tt(null),newer:tt(null),phase:tt(0),clock:tt(0),mistLook:tt(new ge.Vector3(1,1,1))},z=new ge.Color,F=Bi(e,t,x,S,z,Yi);function k(Y,B,N){v.field.value=N?.texture??null,I.material=Y,e.setRenderTarget(B),e.render(I,g)}let _=new Map,W=[],V=-1,L,q,Q;function j(){W.push(..._.values()),_.clear(),V=-1}function G(Y,B,N){j(),Q=N,L=a*Math.max(1,Math.ceil(Y.duration/9)),q=Ui(Y,B),Object.assign(v,q.uniforms),y.bind(Y,B)}function $(Y){S.mistLook.value.set(Y.mistDensity/100,Y.mistHeight/100,Y.mistGlow/100);let B=Y.mistGust/100,N=Y.mistHeight/100;for(let Z=0;Z<_t;Z++)p[Z]=Sa(Z)*N;B===v.strength.value&&N===v.heightScale.value||(v.strength.value=B,v.heightScale.value=N,j())}function H(Y){let B=Math.floor((Y-1)/L)*L;for((V<0||Y<V||V<B&&_.has(B))&&(V=_.has(B)?B:0,V===0?k(b,m):k(U,m,_.get(V)),y.reset(V/a));V<Y;){V++;let N=V/a;v.clock.value=N,y.step(N),q.update(N,v.dt.value),k(w,f),e.setRenderTarget(s),e.clear(!0,!1,!1),e.render(y.mesh,g),k(C,l,m),k(A,d[0],l);for(let O=0;O<3;O++)k(T,d[1-O%2],d[O%2]);k(P,u,d[1]);let Z=m;if(m=u,u=Z,V%L===0&&!_.has(V)){let O=W.pop()??c();k(U,O,m),_.set(V,O)}}}let E=new ge.Color;function X(Y){z.copy(Q[2]);let B=Y*a,N=Math.max(1,Math.ceil(B));if(N!==V){let Z=e.getRenderTarget(),O=e.autoClear,fe=e.getClearAlpha(),K=e.shadowMap.needsUpdate;e.getClearColor(E);try{e.autoClear=!1,e.setClearColor(0,0),H(N)}finally{e.setRenderTarget(Z),e.setClearColor(E,fe),e.autoClear=O,e.shadowMap.needsUpdate=K}}S.older.value=u.texture,S.newer.value=m.texture,S.phase.value=B-N+1,S.clock.value=Y}function D(){F.dispose();for(let Y of[...n,...M,x,y.mesh.geometry,y.mesh.material])Y.dispose();_.clear()}return{bind:G,update:X,volume:F,configure:$,dispose:D}}import*as zt from"three";import*as We from"three";import*as Ie from"three";var or=Math.PI*2;function Sl(e,t,a){let o=[],i=[],n=[],r=Me(3621,11);function c(m,f,p,v,g){let x=[m];for(let M=1;M<=g;M++){let h=f+(r()-.5)*1.5,b=p/g*(.55+r()*.9),[w,C]=x.at(-1);x.push([w+b*Math.cos(h),C+b*Math.sin(h)])}for(let M=0;M<x.length;M++){let[h,b]=x[M],w=x[Math.max(0,M-1)],C=x[Math.min(g,M+1)],A=C[0]-w[0],T=C[1]-w[1],P=v*(.72+r()*.5)*(1-.94*M/g)/Math.max(1e-4,Math.hypot(A,T)),U=o.length/3,I=Math.hypot(h,b);o.push(h-T*P,0,b+A*P,h+T*P,0,b-A*P),i.push(-1,I,1,I),M&&n.push(U-2,U-1,U,U-1,U+1,U)}return x}let s=a?10:17;for(let m=0;m<s;m++){let f=or*(m+.58*r())/s,p=c([.21*Math.cos(f),.21*Math.sin(f)],f,.38+.39*r(),.013,11);for(let v of[3,6])c(p[v],f+(v===3?-.79:.68),.14+r()*.1,.0065,5)}let l=new Ie.BufferGeometry().setIndex(n);l.setAttribute("position",new Ie.Float32BufferAttribute(o,3)),l.setAttribute("uv",new Ie.Float32BufferAttribute(i,2));let d=we({uniforms:t,transparent:!0,side:Ie.DoubleSide,depthWrite:!1,forceSinglePass:!0,vertex:`varying vec2 v;
      void main(){
        v=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragment:`uniform float phase,front;
      uniform vec3 amber,hot;
      varying vec2 v;
      void main(){
        float exposed=1.-smoothstep(front-.07,front+.02,v.y);
        float heat=1.-smoothstep(.26,.87,phase);
        float glow=exp(-abs(v.x)*4.3)*(1.12-.63*v.y)*heat;
        float burst=exp(-abs(v.y-front+.085)*14.);
        vec3 col=vec3(.023,.013,.008)+amber*glow*1.7+hot*glow*burst*1.8;
        float fade=(1.-smoothstep(.71,1.,phase))*exposed;
        gl_FragColor=vec4(col,fade*(1.-smoothstep(.69,1.,abs(v.x))));
      }`}),u=new Ie.Mesh(l,d);return u.name="Forked ground fissures",u.renderOrder=2,u.position.y=.006,e.add(u),u}function zl(e,t,a){let o=Me(3621,12),i=new Float32Array(a*4);for(let s=0;s<a;s++)i.set([s*2.39996,o(),o(),o()],s*4);let n=new Ie.InstancedBufferGeometry;n.setAttribute("position",new Ie.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),n.setAttribute("seed",new Ie.InstancedBufferAttribute(i,4)),n.setIndex([0,1,2,2,1,3]);let r=we({uniforms:t,transparent:!0,depthWrite:!1,fragmentChunks:["hash21_a","noise2d"],vertex:`attribute vec4 seed;
      uniform float phase,reach;
      varying vec2 cloudUv;
      varying vec2 life;
      void main(){
        float t=clamp((phase-.026-.17*seed.y)/(.66+.19*seed.w),0.,1.);
        float wave=1.-pow(1.-t,4.);
        float r=reach*(.16+wave*(.31+.46*seed.z));
        float a=seed.x+.11*t;
        float size=reach*(.11+.18*seed.y)*(.24+1.12*sqrt(t));
        vec3 p=vec3(cos(a)*r,.06+size*(.07+.45*t*seed.w),sin(a)*r);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        mv.xy+=position.xy*vec2(1.39,.86)*size;
        gl_Position=projectionMatrix*mv;
        cloudUv=position.xy*2.;
        life=vec2(t,seed.z);
      }`,fragment:`varying vec2 cloudUv;
      varying vec2 life;
      uniform vec3 amber;
      void main(){
        float t=life.x;
        vec2 q=cloudUv;
        float n=noise(q*3.1+life.y*39.-vec2(0.,2.8*t));
        n+=.46*noise(q*7.+life.y*21.+t);
        n+=.23*noise(q*14.+life.y*45.-t*2.);
        float density=1.-smoothstep(.18,.95,dot(q,q)+.55-.61*n);
        float alpha=density*smoothstep(.0,.11,t)*(1.-smoothstep(.27,1.,t));
        vec3 warm=mix(vec3(.092,.063,.048),vec3(.51,.37,.22),clamp(n*.7+.11*q.y,0.,1.));
        warm+=amber*exp(-7.*t)*(.35+n);
        gl_FragColor=vec4(warm,.49*alpha);
      }`}),c=new Ie.Mesh(n,r);return c.name="Expanding dust bank",c.renderOrder=4,c.frustumCulled=!1,e.add(c),c}function Vl(e,t,a){let o=Me(3621,13),i=Array.from({length:a},(d,u)=>{let m=u*2.39996+o()*.43;return{x:Math.cos(m),z:Math.sin(m),radius:.15+.21*o(),range:.21+.64*o(),height:.41+.59*o(),width:.55+.83*o(),tilt:o()*or,spin:(o()-.5)*16,size:u%5===0?.033+.018*o():.008+.017*o()}}),n=new Ie.IcosahedronGeometry(1,0),r=new Ie.MeshStandardMaterial({roughness:.97,flatShading:!0}),c=new Ie.InstancedMesh(n,r,a);c.name="Ejected basalt",c.instanceMatrix.setUsage(Ie.DynamicDrawUsage),c.frustumCulled=!1;let s=new Ie.Object3D,l=new Ie.Color;return i.forEach((d,u)=>c.setColorAt(u,l.setRGB(.19,.132,.093).multiplyScalar(.64+.36*d.width))),e.add(c),function(u,m,f,p){if(c.visible=u>0&&u<.97,!!c.visible){c.count=Math.ceil(a*p),r.emissive.copy(t.amber.value).multiplyScalar(.28*Math.exp(-u*8));for(let v=0;v<c.count;v++){let g=i[v],x=Math.max(0,(u-.26*g.radius)*f),M=f*.72*g.height,h=Math.min(x,M),b=x-h,w=Math.max(0,b*(M*.16-b)),C=7.6*(h*(M-h)+w),A=m*(g.radius+g.range*(h+.1*(1-Math.exp(-b*8)))),T=m*g.size*R(x/.032)*(1-R((u-.72)/.25));s.position.set(g.x*A,C+T*.28,g.z*A),s.rotation.set(g.tilt+g.spin*h,g.tilt*.34+h*4,1.3*g.tilt-g.spin*(h+.13*b)),s.scale.set(T*g.width,T*.44,T*1.22),s.updateMatrix(),c.setMatrixAt(v,s.matrix)}c.instanceMatrix.needsUpdate=!0}}}function ar(e,t,a){let o=Sl(e,t,a),i=a?23:51,n=zl(e,t,i),r=Vl(e,t,a?37:94);return(c,s,l,d)=>{o.visible=c>0,o.scale.set(s,1,s),n.visible=c>.026,n.geometry.instanceCount=Math.ceil(i*d),r(c,s,l,d)}}var nr={quick:{reach:2.35,height:2.05,duration:.78,budget:.32,light:.68},normal:{reach:3.37,height:3.58,duration:.96,budget:.51,light:.83},heavy:{reach:4.96,height:5.72,duration:1.15,budget:.74,light:1.03},ultimate:{reach:6.74,height:8.38,duration:1.32,budget:1,light:1.22}},ir=`
  uniform float phase,warning,front,gain;
  uniform vec3 amber,gold,hot;
  varying vec2 surface;
  void main(){
    float r=length(surface);
    vec2 dir=surface/max(.01,r);
    float a=atan(dir.y,dir.x);
    float ray=pow(max(0.,cos(12.*a)),19.);
    float filigree=cos(6.*a+warning*.7);
    float grain=sin(23.*a+9.*phase)*.5+sin(43.*a-18.*phase)*.3+sin(79.*a+23.*phase)*.2;
    float width=max(.004,fwidth(r)*1.32);
    float ring=exp(-abs(r-.966-.012*grain)/(width+.009));
    float echo=exp(-abs(r-.877-.014*filigree)/(width+.005));
    float petal=exp(-abs(r-.76-.061*filigree)/(width+.005));
    float plume=smoothstep(.55,.88,r)*(1.-smoothstep(.88,.96,r));
    float spokes=ray*plume*(.8+.32*grain);
    float crest=plume*(.36+.32*grain)*front;
    float light=ring+.49*echo+(.17+.62*warning)*petal+spokes+.57*crest;
    vec3 col=mix(amber,gold,clamp(light,0.,1.))+hot*1.12*ring;
    gl_FragColor=vec4(col,min(1.,light)*gain);
  }`,kl=`
  uniform vec3 amber,gold,hot;
  uniform float phase,pillar;
  varying vec2 surface;
  void main(){
    float a=surface.x*6.2831853;
    float y=surface.y;
    float stroke=pow(max(0.,cos(a*13.+y*1.8-4.*phase)),19.);
    float fold=.52+.22*sin(8.*a+y*6.)+.21*cos(19.*a+phase*14.);
    float cut=1.-smoothstep(.21+.26*fold,.70+.28*fold,y);
    float fall=exp(-y*4.5);
    float lobe=(.29*fold+.68*stroke+1.23*fall)*cut;
    vec3 col=mix(amber,hot,min(1.,.13+fall+stroke*.37));
    gl_FragColor=vec4(col*(1.+1.3*fall),clamp(lobe*pillar,0.,1.));
  }`,Pl=`
  uniform float flash;
  uniform vec3 amber,hot;
  varying vec2 surface;
  void main(){
    vec2 q=abs(surface);
    float r=length(q);
    float center=exp(-r*r*35.);
    float beam=exp(-q.y*115.)*exp(-q.x*3.1)+exp(-q.x*97.)*exp(-q.y*4.7);
    float diffraction=exp(-abs(q.x-q.y)*74.)*exp(-r*6.);
    float core=2.2*center+.73*beam+.62*diffraction;
    vec3 col=mix(amber,hot,min(1.,1.36*core));
    gl_FragColor=vec4(col*(1.+core),min(1.,flash*(core+.46*exp(-r*4.9))));
  }`;function jo(e,t,a,o,i,n,r=!1){let c=we({uniforms:t,fragment:i,transparent:!0,side:We.DoubleSide,blending:We.AdditiveBlending,depthWrite:!1,forceSinglePass:!0,vertex:`varying vec2 surface;
      void main(){
        surface=${n};
        ${r?`
        vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.);
        mv.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));
        gl_Position=projectionMatrix*mv;`:"gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);"}
      }`}),s=new We.Mesh(o,c);return s.name=a,s.renderOrder=r?8:6,e.add(s),s}function Cl(e,t,a){let o=jo(e,t,"Gilded pressure front",new We.RingGeometry(.54,1.07,a?64:112),ir,"position.xy");o.rotation.x=-Math.PI*.5;let i={value:0},n=jo(e,{...t,gain:i},"Ascending coronet",new We.RingGeometry(.54,1.07,a?40:76),ir,"position.xy"),r=jo(e,t,"Solar column",new We.CylinderGeometry(.28,.92,1,a?20:36,1,!0).translate(0,.5,0),kl,"uv");r.material.side=We.FrontSide;let c=jo(e,t,"White contact",new We.PlaneGeometry(2,2),Pl,"position.xy",!0);return function(l,d,u,m,f,p){let v=l<0,g=v?R(1+l/.42):0,x=Math.max(0,l),M=1-(1-Math.min(1,x/.68))**3;t.front.value=M,t.warning.value=g,t.gain.value=m*(v?.69*g:1-R((x-.18)/.5)),o.visible=t.gain.value>.003,o.scale.setScalar(d*(v?.26-.1*g:.12+.88*M)),o.position.y=.045+.072*M;let h=R((x-.035)/.43);i.value=m*(v?.34*g:.49*R(x/.042)*(1-R((x-.045)/.12))),n.visible=i.value>.003,n.scale.setScalar(d*(v?.087+.03*g:.12+.29*h)),n.position.y=v?.3+g*.21:f+.43*u*h,n.rotation.set(-1.32+.17*h,0,.17+x*.62),t.pillar.value=p||v?0:m*(.15+.93*Math.exp(-x*13))*(1-R((x-.13)/.31)),r.visible=t.pillar.value>.003;let b=d*(.038+.037*R(x/.063))*(1-R((x-.115)/.34));r.scale.set(b,u*Math.max(.003,R(x/.38))*(1-.18*R(x/.47)),b),t.flash.value=v?0:m*Math.exp(-17*x)*(1-R((x-.055)/.17)),c.visible=t.flash.value>.003,c.position.y=f;let w=d*(.36+.09*R(x/.09));c.scale.set(w,w*.79,1)}}function Fl(e,t,a){let o=a?75:183,i=Lo(e,o),n=Me(3621,14),r=new We.Vector3,c=new We.Vector3,s=Array.from({length:o},(l,d)=>{let u=2.39996*(d%7===0?d/7:d)+n()*.24;return{x:Math.cos(u),z:Math.sin(u),delay:n()*.097,r:n(),h:n(),size:n()}});return(l,d,u,m,f,p,v)=>{i.clear();let g=Math.floor(f*o);for(let x=0;x<g;x++){let M=s[x],h=x%7===0&&!v,w=(l-(h?.022+.075*M.r+.52*M.delay:M.delay))/(h?.46:.39+.38*M.h);if(w<=0||w>=1)continue;let C=4*w*(1-w),A=R(w/.15)*(1-R((w-.43)/.57)),T=d*(h?.13+.28*M.r:.09+(.29+.78*M.r)*(1-(1-w)**2)),P=h?u*(.11+.28*M.h)*C:p*(1-w)+u*(.046+.19*M.h)*C;r.set(M.x*T,P,M.z*T),c.set(M.x*(h?.18:1),h?1:(.26+M.h)*(1-2*w),M.z*(h?.18:1));let U=h?u*(.044+.124*M.size)*A:(.037+.036*M.r)*d*(1-w)**2+.013,I=(h?.032:.011)*(.6+M.size)*A,y=h?t.amber.value:x%3===0?t.hot.value:t.gold.value;i.emit(r,c,I,U,y,m*(h?1.64:2.1)*A)}i.flush()}}function rr(e,t,a=!1){let o=new We.Group,i=new We.Group;o.name="Angelic Strike impact",i.name="Ground breakup",o.visible=!1,e.add(o),o.add(i);let n={phase:{value:0},front:{value:0},warning:{value:0},reach:{value:0},gain:{value:0},pillar:{value:0},flash:{value:0},amber:{value:new We.Color},gold:{value:new We.Color},hot:{value:new We.Color}},r=Cl(o,n,a),c=ar(i,n,a),s=Fl(o,n,a),l=!1;function d(u,m,f,p=!1,v=!1){let g=nr[f]??nr.normal,x=p||v,M=u/g.duration;if(o.visible=!!m&&M>-.42&&M<(x?.55:1),!o.visible){if(l)return;l=!0,o.position.set(0,0,0),n.phase.value=n.reach.value=0,n.amber.value.set(0),n.gold.value.set(0),n.hot.value.set(0),i.visible=!1,r(0,0,0,0,0,!0),c(0,0,g.duration,0),s(0,0,0,0,0,0,!0);return}l=!1,o.position.set(m.x,Yt+.033,m.z);let h=g.reach*(v?.22:p?.46:1),b=g.light*(v?.17:p?.45:1)*(x?1-R((M-.38)/.17):1),w=Math.max(.24,m.y-o.position.y),C=x?Math.min(1.7,g.height*.41):g.height,A=g.budget*(v?.13:p?.33:1);n.amber.value.setHex(16751143).lerp(t[1],.46),n.gold.value.setHex(16767603).lerp(t[2],.42),n.hot.value.setHex(16776166).lerp(t[3],.22),n.phase.value=M,n.reach.value=h,r(M,h,C,b,w,x),i.visible=!x&&M>0,c(i.visible?M:0,h,g.duration,A),s(M,h,C,b,A,w,x)}return{update:d,dispose:()=>eo(o)}}import*as ut from"three";var Do=[3,4,5,10],Al=[1.06,1.53,2.1,3.35];function sr(e,t,a){let o=we({transparent:!0,blending:ut.AdditiveBlending,depthWrite:!1,forceSinglePass:!0,side:ut.DoubleSide,uniforms:{gold:{value:t[1]},pearl:{value:t[3]},clock:{value:0}},vertex:`varying vec2 xy;
      varying vec3 info;
      void main(){
        xy=position.xy;info=instanceColor;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragment:`uniform float clock;
      uniform vec3 gold,pearl;
      varying vec2 xy;
      varying vec3 info;
      void main(){
        float r=length(xy),theta=atan(xy.y,xy.x);
        float rate=clock*info.y;
        float a=theta+rate,b=theta-rate*.75;
        float aa=clamp(fwidth(r),.0015,.067);
        float outer=exp(-abs(r-.962)/(aa+.005));
        float inner=exp(-abs(r-.747)/(aa+.003));
        float line=exp(-abs(r-.894)/(aa+.002));
        float teeth=pow(max(0.,cos(b*64.)),8.)*smoothstep(.796,.83,r)*(1.-smoothstep(.866,.91,r));
        float glyph=abs(sin(a*6.))*.28+abs(r-.851);
        float diamond=exp(-abs(glyph-.093)/(aa+.007));
        float knot=pow(max(0.,cos(a*12.)),15.)*exp(-abs(r-.852)/.078);
        float light=outer+.47*inner+.39*line+.54*teeth+.92*diamond+.51*knot;
        float sheen=.12+pow(max(0.,cos(3.*b)),8.)*.9+info.z;
        vec3 tint=mix(gold,pearl,min(1.,.22+.51*outer+.46*diamond+.33*sheen));
        gl_FragColor=vec4(tint*(1.+sheen),clamp(info.x*light,0.,1.));
      }`}),i=new ut.InstancedMesh(new ut.RingGeometry(.69,1,a?72:128),o,Do.length);i.name="Angelic target halos",i.frustumCulled=!1,i.renderOrder=5;for(let c=0;c<Do.length;c++)i.setColorAt(c,new ut.Color(0,0,0));i.instanceColor.setUsage(ut.DynamicDrawUsage),i.instanceMatrix.setUsage(ut.DynamicDrawUsage);let n=new ut.Object3D,r=new ut.Color;return n.rotation.x=-Math.PI*.5,e.add(i),(c,s,l,d,u)=>{i.count=0;let m=(c-s.contact)/s.flight,f=Math.max(0,m*9.8);o.uniforms.clock.value=c;for(let p=0;u&&p<Do.length;p++){let v=Do[p],g=v/9.8,x=R((m-g+.24)/.28),M=R((m-1.1-p*.1)/.58);if(x<=.001||M>=.999)continue;let h=Math.exp(-Math.abs(m-g)*11),b=Al[p]*(.73+.24*d)*(.22+.78*x)*(1+.17*h+.23*M);n.position.set(l.x,Math.min(v,f),l.z),n.scale.setScalar(b),n.updateMatrix(),i.setMatrixAt(i.count,n.matrix),i.setColorAt(i.count++,r.setRGB(x*(1-M)*.84,(p%2?1:-1)*(.46+p*.115),h+1-x))}i.visible=i.count>0,i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0}}import*as Ue from"three";import{Bone as Il,Matrix4 as Va,Vector3 as lr}from"three";var Ul=Math.PI;function Rl({open:e,rise:t,hang:a},o,i=0){let n=o==="butterfly",r=o==="flutter",c=i*.008,s=e-1+t,l=(M,h,b)=>Math.sin(Ul*se((M-h)/b))**2,d=M=>{let h=s-M-c;return R((h+.135)/.37)*(1-R((h-.235)/.51))},u=M=>{let h=a-M-c,b=r?.38:n?.43:.44;return l(h,0,b)+l(h,.45,b)},f=(.67*R((e-.25)/.54)-.32*R(t/.65))*(1-R((a-.87)/.13)),p=r?1.22:n?.96:1.37,v=(M,h)=>f-1.66*d(M)-p*u(h),g=.66*d(.135)+.54*u(.105),x=n?R(e/.9)*(1-d(.06))*(1-u(.05))*(1-R((a-.8)/.2)):0;return{top:v(0,0),fore:v(.075,.036),tip:v(.156,.077),recover:g,clap:x}}function cr(e,t){let a=[];function o(f,p,v,g){let x=new Il;x.name="wing-"+t+"-"+f;let M=a.at(-1),h=new lr(p,v,g);return x.position.copy(h),M&&x.position.sub(M.origin),(M?.bone??e).add(x),a.push({bone:x,origin:h,bind:new Va().makeTranslation(-p,-v,-g),pose:new Va,delta:new Va}),x}let i=o("scapula",0,0,0),n=o("humerus",.16,.09,-.08),r=o("radius-ulna",.67,.62,-.25),c=o("carpus",1.14,1.02,-.39),s=o("metacarpus",1.55,1.24,-.52),l=o("primaries",2.03,1.35,-.67),d=new lr;function u(f,p,v){let{open:g,fold:x,burst:M,land:h,incidence:b}=f,w=p==="butterfly",C=p==="flutter",T=(1-R(g/.74))*.53+.47*R((h-.32)/.68),P=x*(w?.79:C?.92:1),U=Rl(f,p,v),{top:I,fore:y,tip:S,recover:z,clap:F}=U;i.rotation.set(b+.13*y,.12*z+.18*T,.095*I-.07*P),n.rotation.set(.1*I-.34*P,.24*z+.33*P+.42*T,.16+.36*I-.25*z-.4*P-.16*T+.23*M,"ZXY"),r.rotation.set(-.22*y+.41*P,-.56*z-.54*P,-.23-.66*z+.23*y-.42*P-.38*T,"ZXY"),c.rotation.set(.19*S-.38*P,.56*z+.46*P,.17+.76*z+.34*(y-I)-.76*P+.2*M,"ZXY"),s.rotation.set(.23*S+.19*P,.31*z+.23*P,-.16+.34*S-.38*z-.26*P-.35*M),l.rotation.set(.23*S,.17*z,.2*(S-y)-.18*z),w&&(n.rotation.y+=.37*F,n.rotation.z+=.13*F,r.rotation.x+=.39*(y-S),c.rotation.y+=.24*F);let k=null;for(let _ of a)_.bone.updateMatrix(),k?_.pose.multiplyMatrices(k,_.bone.matrix):_.pose.copy(_.bone.matrix),k=_.pose,_.delta.multiplyMatrices(_.pose,_.bind);return S-y}function m(f,p,v=!1){let g=se(p)*5,x=Math.min(4,Math.floor(g)),M=a[x].delta,h=a[x+1].delta;return d.copy(f),v?(f.transformDirection(M),d.transformDirection(h)):(f.applyMatrix4(M),d.applyMatrix4(h)),f.lerp(d,g-x)}return{pose:u,skin:m}}function _l(e){let t=e?10:17,a=[],o=[],i=[],n=[-1,-.51,0,.47,1];for(let c=0;c<=t;c++){let s=c/t,l=Math.pow(Math.sin(Math.PI*Math.pow(s,.82)),.68)*(.93+.19*s);for(let[d,u]of n.entries()){let m=u*l*(u<0?.85:1.04)+.35*s*s;if(a.push(m,s,.06*s*s-.033*Math.abs(u)*l-.056*s*u*l),o.push((u+1)*.5,s),c&&d){let f=a.length/3-1;i.push(f-6,f-5,f,f-6,f,f-1)}}}let r=new Ue.BufferGeometry;return r.setAttribute("position",new Ue.Float32BufferAttribute(a,3)),r.setAttribute("uv",new Ue.Float32BufferAttribute(o,2)),r.setIndex(i),r.computeVertexNormals(),r}function El(e){return we({side:Ue.DoubleSide,depthWrite:!0,transparent:!1,uniforms:{uGold:{value:e[1]},uIvory:{value:e[3]},uFlash:{value:0},uT:{value:0},uBend:{value:0}},vertex:`
      uniform float uBend;
      varying vec2 vUv;
      varying vec3 vInfo;
      varying float vLight;
      void main(){
        vUv=uv;
        vInfo=instanceColor;
        float flex=uBend*(.35+.65*instanceColor.r)*(1.-.6*instanceColor.g);
        vec3 vane=position;
        vane.z+=flex*uv.y*uv.y;
        vec4 mv=modelViewMatrix*instanceMatrix*vec4(vane,1.);
        vec3 N=normalize(normalMatrix*mat3(instanceMatrix)*(normal-vec3(0.,2.*uv.y*flex*normal.z,0.)));
        vLight=abs(dot(N,normalize(vec3(.29,.72,1.))));
        gl_Position=projectionMatrix*mv;
      }`,fragment:`
      uniform vec3 uGold,uIvory;
      uniform float uFlash,uT;
      varying vec2 vUv;
      varying vec3 vInfo;
      varying float vLight;
      void main(){
        float y=vUv.y,x=abs(vUv.x*2.-1.);
        float arc=y-x*(.17+.04*y)-x*x*.026;
        float phase=arc*(25.+14.*vInfo.b);
        float barb=sin(phase*6.28318);
        float cut=fract(phase*.37+vInfo.b);
        float notch=smoothstep(.88,.96,cut)*(1.-smoothstep(.96,1.,cut));
        if(x>.985-.18*notch*smoothstep(.15,.55,y))discard;
        float groove=1.-smoothstep(.01,.055+.04*(1.-y),x);
        float light=.55+.28*vLight+.15*barb*(1.-smoothstep(.15,.75,fwidth(phase)));
        float base=smoothstep(.02,.74,y);
        vec3 warm=mix(vec3(.33,.145,.045),uGold,.42);
        vec3 pearl=mix(vec3(.75,.85,1.),uIvory,.6);
        vec3 tint=mix(warm,pearl,clamp(.12+.88*base+.18*vInfo.g,0.,1.));
        float shade=mix(.41,1.,smoothstep(.09,.89,y));
        vec3 c=tint*light*(.58+.51*vInfo.b+.13*vInfo.g)*shade;
        float trim=smoothstep(.84,.99,x)+smoothstep(.83,1.,y);
        c+=uGold*(.17+.24*vInfo.b)*trim+vec3(1.,.84,.53)*groove*.35;
        float pulse=exp(-19.*abs(y+.84*vInfo.r-fract(uT*.85)*2.1));
        c+=mix(uGold,uIvory,.65)*(uFlash*(.14+.68*base)+pulse*.27);
        gl_FragColor=vec4(c,1.);
      }`})}var Oo=(e,t,a)=>se((e-t)/Math.max(1e-5,a-t)),No=e=>Math.sin(Math.PI*e),Ll={quick:.78,normal:.93,heavy:1.09,ultimate:1.27};function ur(e,t,a){let o=_l(a),i=El(t),n=[],r=a?[15,13,10]:[21,21,17,14];for(let[h,b]of r.entries())for(let w=0;w<b;w++){let C=(w+h*.16)/(b-1+h*.32);n.push({s:C,row:h,rank:h/(r.length-1),seed:(w*.618034+h*.297)%1})}let c=["left","right"].map((h,b)=>{let w=new Ue.Group;w.name="angel-wing-"+h;let C=new Ue.InstancedMesh(o,i,n.length);return C.instanceMatrix.setUsage(Ue.DynamicDrawUsage),C.name="angel-flight-feathers-"+h,C.frustumCulled=!1,C.scale.x=b?-1:1,n.forEach(({s:A,rank:T,seed:P},U)=>C.setColorAt(U,new Ue.Color(A,T,P))),w.add(C),e.add(w),w}),s=c.map(h=>cr(h.children[0],h.name.slice(11))),l=new Ue.Vector3,d=new Ue.Vector3,u=new Ue.Vector3,m=new Ue.Vector3,f=new Ue.Vector3,p=new Ue.Vector3,v=new Ue.Matrix4,g=new Ue.Quaternion,x=new Ue.Matrix4;function M(h,b,w,C,A=1,T="falcon",P=29){let U=b.angel,I=Oo(h,b.start+(b.ready-b.start)*.62,U.lift),y=Oo(h,U.lift,U.hover),S=Oo(h,U.hover,b.release),z=ft(U,h),F=Oo(h,U.contact,b.end),k=R((S-.91)*2.7+z*3.35)*(1-R((z-.77)/.23)),_=No(R(F/.32)),W=1-R((F-.45)/.55),V=No(R((I-.27)/.7))*.36+No(y)*.19+_*.42;i.uniforms.uFlash.value=V,i.uniforms.uT.value=h,e.updateWorldMatrix(!0,!1),x.copy(e.matrixWorld).invert(),e.getWorldQuaternion(g).invert().multiply(w.quaternion);let L=P*Math.PI/180*R((I-.5)/.5)*(1-R(z/.25)),q={open:I,rise:y,hang:S,dive:z,land:F,fold:k,burst:_,fade:W,incidence:L},Q=No(R(y/.57));for(let j=0;j<2;j++){let G=c[j],$=G.children[0];if(G.position.copy(j?w.right:w.left).applyMatrix4(x),G.quaternion.copy(g),G.visible=I>.001&&W>.001,!G.visible)continue;let H=Ll[C]*A,E=s[j],X=E.pose(q,T,j);j||(i.uniforms.uBend.value=.32*X+.11*_);for(let[D,Y]of n.entries()){let{row:B,s:N,rank:Z,seed:O}=Y,fe=.09*N+.03*Z,K=R((I-fe)/.71),le=R((I-fe)/.38)*W,te=.07*Math.sin(7*h-N*3+O*.5)*K+.05*Math.sin(12*h-4*N)*Q,ee=.14+1.53*N,ie=.06+1.09*Math.sin(N*1.45)+.11*N,me=[1,.72,.44,.25][B],Ve=[.158,.17,.159,.147][B]*(a?1.34:1),he=.65+3.06*Math.sin(N*1.48)-.25*Math.pow(N,5),rt=-.55+1.39*N+.25*N*N+1.5*Math.pow(N,4),dt=B*.071;l.set(ee,ie+dt,-.12-.43*N-.055*B),d.set(ee+(he-ee)*me,ie+(rt-ie)*me+dt+(B?.035:0)+te*(1.12-Z*.43),l.z-(.13+.5*N)*me-.095*O+.14*Q);let st=.13+.63*N,xt=st+.24*me*R(N);E.skin(l,st).multiplyScalar(H*le),E.skin(d,xt).multiplyScalar(H*le),m.subVectors(d,l);let re=Math.max(2e-4,m.length());m.normalize(),E.skin(p.set(0,.12*O,1),xt,!0),u.crossVectors(m,p).normalize(),f.crossVectors(u,m);let J=Math.max(1e-4,Ve*(1-.23*N)*H*le);v.makeBasis(u.multiplyScalar(J),m.multiplyScalar(re),f.multiplyScalar(re*.75)).setPosition(l),$.setMatrixAt(D,v)}$.instanceMatrix.needsUpdate=!0}return q}return{roots:c,update:M}}var Wl=new zt.Vector3(0,1,0),$o=Math.PI,St=(e,t,a)=>R((e-t)/Math.max(1e-5,a-t)),Bl={quick:.62,normal:.81,heavy:1,ultimate:1.28};function dr(e,t,a,o,i,n,r){let c=ur(e,t,a.compact),s=rr(e,t,a.compact),l=sr(e,t,a.compact),d=nt(e,t,1,"takeoff-seal"),u=nt(e,t,0,"head-halo"),m=Bl[a.power],f=new zt.Vector3,p=new zt.Vector3,v=new zt.Vector3,g={wings:!0,wingSpan:1,wingMotion:a.wingMotion,wingPitch:a.wingPitch,impactFx:!0,hostVisible:!0,halos:!0},x={};function M(b,w,C,A){let T=w.angel,P=i.hero.backFrame(),U=b-C.contact,I=!!(C.groupWard||C.barrier||C.defense==="guard"||C.defense==="ward"),y=C.defense==="evade",S=c.update(b,w,P,a.power,g.wingSpan,g.wingMotion,g.wingPitch);for(let X of c.roots)X.visible&&=A&&g.wings;g.hostVisible||(i.hero.rig.group.visible=!1);let z=A&&g.impactFx?m*(I?.51:y?.16:1):0;if(s.update(z?U:-20,C.end,a.power,I,y),l(b,T,C.end,m,A&&g.impactFx&&g.halos&&!y&&!I),A&&g.impactFx&&g.halos&&!y&&!I&&U>0&&U<T.flight*1.6){let X=U/T.flight*9.8;for(let D=0;D<(a.compact?16:37);D++){let Y=D*.618034%1,B=X-Y*5.2;if(B<=0||B>=10.8)continue;let N=D*2.4+B*.38,Z=(.17+.11*B)*(.75+.31*Math.sin(D*9.7));f.set(C.end.x+Z*Math.cos(N),B,C.end.z+Z*Math.sin(N)),p.set(-.38*Z*Math.sin(N),1,.38*Z*Math.cos(N)).normalize(),n(f,p,.016+.018*Y,.41+.64*Y,t[D%3===0?3:2],1.3*(1-Y)*m)}}let{open:F,rise:k,hang:_,dive:W,fold:V,fade:L}=S,q=A?R(F*1.9)*L:0,Q=Math.sin(Math.PI*k),j=q*(1-V*.74),G=R(F)*(1-St(b,T.lift,T.lift+.38));f.fromArray(T.takeoff),f.y=.042,d(f,Wl,1.3*(.5+.66*F+k)*m,A?G*.68:0,b*.32);let $=i.hero.point("head");v.set(0,.95,.32).applyQuaternion(P.quaternion).normalize(),f.copy($).addScaledVector(v,.42),u(f,v,.47*m,j*.67,b*.47),f.copy(P.center).addScaledVector(v,.96),r(f,.12*j+.26*Q,a.colors[2],2.8),!y&&U>=0&&U<.75&&r(C.end,z*12*Math.exp(-U*8),a.colors[2],8);let H=Me(a.seed,w.i+722);for(let X=0;X<(a.compact?36:96);X++){let D=.5+H()*1.23,Y=X*2.39996+H()*.23,B=se((b-w.ready-.58*H())/(1.1+H()*.78));if(!A||B<=0||B>=1)continue;let N=Y+B*1.9;f.set(T.takeoff[0]+D*Math.cos(N),.1+B*B*4.7,T.takeoff[2]+D*Math.sin(N)),p.set(-.32*Math.sin(N),1,.32*Math.cos(N)),n(f,p,.009,.038+B*.14,t[X%5===0?3:2],Math.sin(B*$o)*m)}if(A&&b>w.release&&U<.24)for(let X=0;X<(a.compact?16:36);X++){let D=b-X*.0068;D<w.release||D>C.contact||(wa(w,D,f),wa(w,D+.005,p).sub(f).normalize(),f.y+=1.02,n(f,p,.042*(1-X/40),.28,t[2],1.3*(1-X/40)*m))}let E=U<0?0:Math.exp(-U*13)*z;x={whiteout:E*.23,bloomSpike:E*.42,impact:E*.54,rush:E*.53+.16*V*W,blur:E*.33,contact:C.end.toArray()}}function h(b,w,C){let A=yo(o,b),T=A.angel,P=Ma(A,b).p,U=b-T.contact,I=St(b,A.release,T.contact),y=St(b,T.lift,T.hover),S=St(b,A.start,A.ready+.17),z=St(b,T.lift-.05,A.release+.03),F=St(b,A.release-.035,T.contact+.04),k=St(b,T.contact+.03,A.end),_=1/Math.max(.38,Math.min(w.height*1.24,C*w.width*.76,1));if(w.mode!=="cinema"){let B=new zt.Vector3().fromArray(T.takeoff).lerp(new zt.Vector3().fromArray(A.target),.48);return B.y=T.height*.45+1,{eye:[B.x-5*_,B.y+3*_,B.z+(T.height+9)*_],aim:B.toArray(),fov:48,roll:0}}let W=o.events[A.i],L=g.impactFx&&g.halos&&!W?.groupWard&&!W?.barrier&&!["guard","evade","ward"].includes(W?.defense)?St(U,0,T.flight*1.05)*(1-St(U,T.flight*1.52,T.flight*2.72)):0,q=A.yaw+$o-.085-z*.48-1.81*F-.18*k,Q=Math.sin($o*y),j=St(b,T.lift,T.hover)*(1-I),G=Math.max(0,g.wingSpan-1)*7*S,$=_*(7.2+S*(1.7+1.7*m)+G+j*2.15+Q*1.1+3.4*Math.sin($o*F)-.23*I+3.3*k+L*(6.4-m)),H=new zt.Vector3().fromArray(P);H.y+=1.24+.42*S+.23*y-.44*Q;let E=new zt.Vector3().fromArray(A.target),X=St(b,A.release-.14,A.release+.14);H.lerp(E,.13*X+.34*I),H.lerp(new zt.Vector3(E.x,5.04,E.z),L),H.y+=.32*k;let D=H.clone().add(new zt.Vector3(Math.sin(q)*$,$*(.15-.22*z+.37*F+.075*k+.12*L),Math.cos(q)*$)),Y=U>=0?Math.exp(-U*5.2)*m:0;return D.y+=.19*Y*Math.cos(U*70),D.z+=.14*Y*Math.sin(U*87),{eye:D.toArray(),aim:H.toArray(),fov:44+4*S+4*Q-6*Y+1.8*k,roll:2*z-3*F+k+3*Y*Math.sin(U*39)}}return{roots:c.roots,update:M,camera:h,post:()=>x,setOptions(b){Object.assign(g,b)},dispose(){s.dispose()}}}var Gt=new Fe.Vector3(0,1,0),ka=2*Math.PI,Xo=e=>Array.from({length:6},(t,a)=>new Fe.Color(e[a]??e[a===4?2:1])),Pa=Xo(["#0b245c","#155aac","#4edafa","#d8ffff"]),fr=Xo(["#311365","#7434de","#b686ff","#fff3ff"]);function mr(e,t=null){let a=La(e),o=Vn(Sn(Pn(Ba(a,t?.position)))),i=So(a.type),n=Vt(a.type),r=a.type==="slash",c=a.type==="volley",s=new Fe.Group;s.name="Combat";let l=Xo(a.colors),d=_o(a.barrierId);d&&(o.wardPalette=d.colors);let u=Vi(o,s,l),m,f,p;function v(re,J=a){Object.assign(a,Ra(J),{mist:re}),re?f&&(m||(m=tr(f,p),m.bind(o,u,l)),m.configure(a)):(m?.dispose(),m=null)}function g(re,J){if(f!==re||p!==J)return null;let ze=m;return m=null,ze}function x(re,J,ze){let ke=re.extensions;!ke?.has("EXT_color_buffer_float")&&!ke?.has("EXT_color_buffer_half_float")||(f=re,p=J,a.mist&&ze&&(m=ze.releaseMist?.(re,J),m?.bind(o,u,l)),v(a.mist))}let M=u.opponents.map(re=>d&&!Qt(re.enemy.defense)&&re.events.some(J=>J.defense==="ward"&&!J.groupWard)?ei(s,d.id):null),h=zn(s,o,u),b=Fn(s,o,u),w=new Fe.CircleGeometry(1,28),C=new Float32Array(w.attributes.position.count*4);C[3]=.81,w.setAttribute("color",new Fe.BufferAttribute(C,4));let A=[u.hero,...u.opponents].map(re=>{let J=new Fe.Mesh(w,new Fe.MeshBasicMaterial({transparent:!0,vertexColors:!0,depthWrite:!1}));return J.rotation.x=-Math.PI*.5,s.add(J),{mesh:J,actor:re.rig.group}}),T=Object.keys(Ea).indexOf(a.skin),P=Ci(s,o,l),U=Lo(s,a.compact?1050:2600),I=U.emit,y=nt(s,l),S=mt(s,l,T,a.compact),z=u.opponents.map(re=>re.enemy.defense==="ward"?mt(s,Pa,2,a.compact):mt(s,l,T,a.compact)),F=nt(s,l,1),_=(i?u.hero.rig.group.getObjectByName("weapon_katana"):null)?.children.find(re=>re.material?.emissiveIntensity>1)?.material;_&&(_.color.copy(l[2]),_.emissive.copy(l[1]));let W=i?new Fe.Mesh(new Fe.CylinderGeometry(.011,.019,1,7),new Fe.MeshBasicMaterial({color:l[2],transparent:!0,opacity:.8,depthWrite:!1,blending:Fe.AdditiveBlending})):null;W&&s.add(W);let V=a.type==="special",L=i||n||V?null:new Fe.Mesh(new Fe.CylinderGeometry(.025,.013,1,7),new Fe.MeshStandardMaterial({color:"#f9edcf",emissive:l[2],emissiveIntensity:.31,metalness:.5}));L&&s.add(L);let q=i?vi(s,l,T,I,a.compact):null,Q=u.opponents.map(()=>[nt(s,l,1),nt(s,Pa,2),nt(s,fr),nt(s,l,1)]),j=[nt(s,l),nt(s,l)],G=["cloud","pillar"].includes(a.variant)?ai(s,a,l,I):null,$=a.type==="meteor"?Zn(s,o,u,l,I):null,H=a.type==="lightning"?ri(s,l,I,a.compact):null,E=Fi(s,a,o,u,l,[L,W].filter(Boolean)),X=a.variant==="sweep",D=bo(a.variant)?ii(s,l,I):null,Y=Array.from({length:r||$||H||V?0:X||D?1:o.events.length/a.count},()=>hi(s,a,l,T,I)),B=V?dr(s,l,a,o,u,I,ie):null,N=[],Z=o.beats.map(re=>o.events.filter(J=>J.beat===re.i)),O=new Fe.Vector3,fe=new Fe.Vector3,K=new Fe.Vector3,le=new Fe.Vector3,te=new Fe.Vector3,ee=new Fe.Vector3;function ie(re,J,ze,ke=4){J>.01&&N.length<6&&N.push({position:re.toArray(),color:ze,intensity:J,distance:ke})}function me(re,J,ze){let ke=J.u,be=Math.sin(Math.PI*ke),Be=a.motion==="teleport",pe=a.motion==="blink";ee.set(Math.sin(re.yaw),0,Math.cos(re.yaw));for(let[xe,Ze]of j.entries())O.fromArray(xe?re.stance:re.from),O.y=1,Ze(O,ee,1.34*be,Be?be:0,ze*(xe?3:-3),.65);if(ke>=1||Be||pe)return;let de=Me(a.seed,re.i+391);for(let xe=0;xe<(a.compact?24:72);xe++){let Ze=xe*2.39996,Ne=de();O.fromArray(re.from).lerp(fe.fromArray(re.stance),se(ke-(.16+.42*Ne)*de())),K.fromArray(re.stance).sub(fe.fromArray(re.from)),O.y+=a.motion==="dash"?.25+de()*1.04:.06,O.z+=Math.cos(Ze)*.25,a.motion==="dash"&&O.fromArray(re.from).lerp(fe.fromArray(re.stance),qa(se(ke-Ne*.23))).addScaledVector(Gt,.17+Ne*1.25),I(O,K,.006+.009*Ne,a.motion==="dash"?.16+.37*Ne:.046,l[4],be*(a.motion==="dash"?1.17:.51))}}function Ve(re,J,ze,ke){let{wind:be}=ze,Be=ze.u>=1,pe=r?Z[J.i][0].contact:J.release,de=Be?Ro(be)*(1-R((re-pe)/.19)):0,xe=(i?.42:n?.25:.74)*J.power;ee.copy(ke).sub(u.hero.point("hand_R")).normalize(),le.copy(ke);let Ze=re+(t?.sustain??0),Ne=xe*(.53+.67*be)*(1+.045*Math.sin(Ze*13));if(i){let ye=u.hero.point("weapon_base");ee.subVectors(ke,ye).normalize(),le.lerp(ye,.56*(1-be))}if(S(le,ee,Ne,Ne,i?Ne*1.52:Ne,Ze,de*.91,0,be,a.seed+J.i),y(le,ee,xe*(.32+.71*be),de*(i?.55:1),Ze*1.62),O.fromArray(J.stance),O.y=.025,F(O,Gt,xe*(1.3+be),n?0:de*.48,re),!de)return;if(a.power==="ultimate")for(let ye=0;ye<68;ye++){let Ye=ye*ka/68+Ze*3.4,lt=(1.34+.42*Math.cos(4*Ye))*(1-.56*be);O.copy(le),O.x+=Math.cos(Ye)*lt,O.y+=Math.sin(Ye*2+Ze)*xe*.77,O.z+=Math.sin(Ye)*lt,K.set(-Math.sin(Ye),Math.cos(2*Ye+Ze)*.5,Math.cos(Ye)),I(O,K,.013,.147,l[2],de*1.72)}if(n){let ye=a.type==="crossbow";for(let Ye=0;Ye<28;Ye++){let lt=Ye*ka/28+Ze*3;fe.set(-ee.z,0,ee.x),K.copy(fe).multiplyScalar(Math.cos(lt)).addScaledVector(Gt,Math.sin(lt)),O.copy(ke).addScaledVector(K,xe*(ye?.82:1.04)).addScaledVector(ee,-(1-be)*.42),I(O,ye?ee:K,.008,ye?.14:.042,l[2],de)}return}let vt=Me(a.seed,J.i+722);for(let ye=0;ye<(a.compact?24:68);ye++){let Ye=ye*2.39996+be*3.1,lt=vt(),ct=(Ze*.93+lt)%1,Re=xe*(.08+(1-ct)**1.37);K.set(Math.sin(Ye),Math.cos(Ye)*1.14,Math.sin(7*Ye)*.69),O.copy(le).addScaledVector(K,Re),It(O,re,a.seed,.18*(1-ct)),I(O,K,.008+.01*lt,.024+Re*.09,l[ye%2?2:3],de*(1.2+ct))}ie(le,de*2.35,a.colors[1])}function he(re,J,ze,ke){let be=re-J.contact;if(J.defense==="evade"||be<0||be>J.hold+.69)return;let Be=J.defense==="guard"||J.defense==="ward",pe=Be&&r,de=pe?0:a.compact?Be?9:15:Be?26:44,xe=Me(J.seed,23),Ze=se(be/.62),Ne=J.radius*(Be?.68:a.force/100),vt=1-R(Math.max(0,be-J.hold)/.52),ye=J.defense==="ward"?Pa:l,Ye=Ne*(.22+1.09*(1-(1-Ze)**3));ze&&(ze(J.end,J.heading,Ye,vt*.85,re),le.copy(J.end),le.y=.027,ke(le,Gt,Ye*(a.impact==="push"?1.65:1),Be?0:vt*.49,re));for(let ct=0;ct<de;ct++){let Re=ct*2.39996,wt=xe(),ro=1.5+3.1*wt,Et=be-xe()*.042,pr=xe();Et<0||Et>.26+.38*wt||(K.copy(J.heading).multiplyScalar((Be?-1:1)*(.18+pr*.63)),K.addScaledVector(J.side,Math.cos(Re)*.9),K.y+=Math.sin(Re)*.83+(a.impact==="launch"&&!Be?.98:.31),O.copy(J.end).addScaledVector(K,Ne*ro*Et*(1-.64*Et)),O.y=Math.max(.035,O.y-4.9*Et*Et),It(O,re,J.seed,.13*se(Et*5)),K.y-=Et*1.7,I(O,K,(.011+wt*.016)*Ne,(.043+wt*.15)*(1-Ze)*Ne,ye[ct%3===0?4:3],2*vt))}let lt=pe?a.compact?0:3:a.compact?4:9;for(let ct=0;ct<lt;ct++)K.set(Math.sin(ct*2.4),Math.cos(ct*2.4),.35*Math.cos(ct*4.6)),I(J.end,K,.028*Ne,.74*Ne,ye[5],4*(1-R(be/.19)));ie(J.end,2.95*vt*Ne,a.colors[5]??a.colors[1],5)}function rt(re){let J=Math.max(0,Math.min(re,o.duration));m?.update(J);let ze=u.update(J),ke=ze.b;if(h(J),b(J),t&&!t.active){let[pe,,de]=t.position,xe=t.stride;u.hero.pose("idle_ready",t.clock*.55%1,[pe,.07*t.speed*Math.sin(xe*2),de],t.heading+t.speed*.062*Math.sin(xe)),u.hero.rig.group.scale.setScalar(1),u.hero.rig.group.updateMatrixWorld(!0)}for(let{actor:pe,mesh:de}of A){let xe=Math.max(0,pe.position.y);de.visible=pe.visible,de.position.set(pe.position.x-.12,-.008,pe.position.z+.04),de.scale.set(.85+.11*xe,.52+.1*xe,1),de.material.opacity=(pe===u.hero.rig.group&&(!t||t.active)?ze.visibility:pe.scale.x)/(1+xe)}N.length=0,U.clear(),P(J);let be=u.hero.point(i||n||V?"weapon_tip":"staff_orb");if(B?B.update(J,ke,Z[ke.i][0],!t||t.active):(me(ke,ze,J),Ve(J,ke,ze,be)),L){let pe=u.hero.point("hand_R");L.position.lerpVectors(pe,be,.5),K.subVectors(be,pe),L.scale.y=K.length(),L.quaternion.setFromUnitVectors(Gt,K.normalize()),L.material.emissiveIntensity=.31+.55*ze.wind*(1-ze.finish),L.visible=ze.visibility>.1}if(W){let pe=u.hero.point("weapon_base");W.visible=ze.visibility>.1,W.position.lerpVectors(pe,be,.5),K.subVectors(be,pe),W.scale.y=K.length(),W.quaternion.setFromUnitVectors(Gt,K.normalize()),W.material.opacity=.44+.5*ze.wind*(1-ze.finish),_&&(_.emissiveIntensity=.9+2.6*ze.wind*(1-ze.finish))}q?.(J,ke,u.hero);let Be=Z[ke.i];if(G?.(J,ke,Be),H?.(J,ke,be,Be),D){D(J,ke,Be);let pe=Be[0],de=J-pe.contact;!pe.groupWard&&pe.defense!=="evade"&&de>=0&&de<.56&&ie(pe.end,16*(1-R(de/.56)),a.colors[1],9)}if($){$(J,ke,be,Be);let pe=Be[0];J>=pe.launch&&J<pe.strike&&ie(Ut(pe,J,te),32,a.colors[1],11)}for(let[pe,de]of Y.entries()){let xe=Be[pe];if(X){let Ze=Be.at(-1),Ne=u.hero.point("hand_R"),vt=fe.subVectors(be,Ne).normalize(),ye=u.sweepAim.distanceTo(be);xe={...xe,end:te.copy(be).addScaledVector(vt,ye),defense:"hit",hold:Ze.contact+Ze.hold-xe.contact,heading:vt.clone()}}de.update(J,xe,ke,be),J>=xe.launch&&J<xe.contact&&(gt(xe,a.type,J,te),(!c||pe%4===0)&&ie(te,c?1.4:3.2,a.colors[2]))}for(let[pe,de]of u.opponents.entries()){let[xe,Ze,Ne,vt]=Q[pe],ye=de.events.findLast(Re=>Re.contact<=J),Ye=z[pe],lt=ye?J-ye.contact:-1;if(!V&&ye&&ye.groupWard?.primary!==!1&&ye.defense!=="evade"&&lt>=0&&lt<.67+ye.hold){let Re=ye.defense!=="hit",wt=se(Math.max(0,lt-ye.hold)/.67),ro=(.25+1.33*(1-(1-se(lt/.43))**3))*ye.radius*(Re?.73:.67+.33*a.force/100)*(c?.64:1);O.copy(ye.end),Re||(O.y+=wt*(a.impact==="launch"?1.32:.51)),Ye(O,ye.heading,ro,ro,ro*(Re?.28:a.impact==="push"?1.18:.82),J,(1-R((wt-.07)/.91))*(Re?.6:.92),3,wt,ye.seed)}else Ye();let ct=ye?1-R((J-ye.contact)/.21):0;if(M[pe]){let Re=ye?.defense==="ward"&&!ye.groupWard&&lt<.8?ye.end:null;M[pe].update(J,de.ward,de.front,1.21,Re,lt,de.defending?de.guardWeight:0)}else Qt(de.enemy.defense)||Ze(de.ward,de.front,1.2+.22*ct,de.defending?de.guardWeight*(.75+.25*ct):0,J);if(O.fromArray(de.enemy.home),O.y=.036,Ne(O,Gt,1.43,de.evading?de.guardWeight:0,-J*.47),de.evading)for(let Re=0;Re<24;Re++){let wt=Re*ka/24+J*.4;K.set(Math.cos(wt),0,Math.sin(wt)),fe.copy(O).addScaledVector(K,1.28),I(fe,Gt,.016,Re%6?.09:.27,fr[2],de.guardWeight*1.4)}xe(null,null,0,0,J),vt(null,null,0,0,J);for(let Re of de.events)!V&&Re.groupWard?.primary!==!1&&J>=Re.contact&&J<=Re.contact+Re.hold+.69&&he(J,Re,Re===ye?xe:null,vt)}E.update(J,t&&!t.active?null:ze),U.flush()}function dt(re){a.colors=re.slice(),Xo(re).forEach((J,ze)=>l[ze].copy(J)),_&&(_.color.copy(l[2]),_.emissive.copy(l[1])),W?.material.color.copy(l[2]),L?.material.emissive.copy(l[2])}let st={width:1,height:1,mode:a.camera};function xt(re,J=1.65){if(t&&!t.review){let{x:ke,z:be}=u.hero.rig.group.position,Be=t.heading,pe=(c?7.2:5.7)/Math.max(.5,Math.min(st.height,J*st.width)),de=Math.sin(Be),xe=Math.cos(Be);return{eye:[ke-pe*de,2.1+pe*.29,be-pe*xe],aim:[ke+3.4*de,c?2.16:1.17,be+3.4*xe],fov:51,roll:0}}let ze=yo(o,re);return yi(re,ze,Z[ze.i],o,u,st,J,B)}return rt(0),{group:s,plan:o,cast:u,angel:B,framing:st,recolor:dt,update:rt,getLights:()=>N,getCamera:xt,getPostFx:B?.post,duration:o.duration,get previewKey(){return t?null:JSON.stringify({...a,camera:st.mode})},attachRenderer:x,releaseMist:g,setMist:v,get mistSupported(){return!!f},get atmosphere(){return m?.volume},dispose(){B?.dispose(),m?.dispose(),E.dispose();for(let re of M)re?.dispose();b.dispose(),h.dispose(),u.dispose(),eo(s),s.removeFromParent()}}}$e({...Oe("blk-angelic-strike"),build(e,t){let{T:a,group:o}=e,i=Ga({...t,seed:e.seed,colors:e.palette,lod:e.lod}),n=mr(i);n.angel.setOptions({wingSpan:t.wingSpan,wingMotion:t.wingMotion,wings:t.wings,halos:t.halos,impactFx:t.impactFx,hostVisible:t.hostVisible});let r=new a.Group;r.name="Angelic Strike",r.scale.setScalar(t.sceneScale),o.add(r),r.add(n.group);for(let f of n.group.children){let p=f.name,v=p==="Attacker"?"attacker":p.startsWith("Opponent")?"target":p.startsWith("angel-wing")?"wings":p==="Angelic target halos"?"target-halos":p==="Impact terrain"?"crater":p==="Angelic Strike impact"?"impact":f.isInstancedMesh?"sparks":f.material?.isMeshBasicMaterial?"shadows":"details";f.traverse(g=>{!g.geometry||g.userData.renderPart||(g.userData.renderPart=v==="impact"&&["Forked ground fissures","Expanding dust bank","Ejected basalt"].includes(g.name)?g.name:v)})}let c=[n.cast.hero,...n.cast.opponents].map(f=>{let p=f.rig.group,v=[];return p.traverse(g=>{g.name.startsWith("dummy_shadow_")&&v.push(g)}),{actor:p,shadows:v,baseScale:p.scale.clone()}}),s=0,l=new a.Vector3,d=f=>l.fromArray(f).applyMatrix4(r.matrixWorld).toArray(),u=f=>{let p=n.getCamera(s,f);return r.updateWorldMatrix(!0,!1),{...p,eye:d(p.eye),aim:d(p.aim)}};o.userData.blockCamera=u,o.userData.attachMist=(f,p)=>{if(!i.mist||(n.attachRenderer(f,p),!n.atmosphere))return;let v={matrixWorld:new a.Matrix4,projectionMatrixInverse:null};return{apply(g,x){for(let M=r;M;M=M.parent)if(!M.visible)return g;return v.matrixWorld.copy(r.matrixWorld).invert().multiply(x.matrixWorld),v.projectionMatrixInverse=x.projectionMatrixInverse,n.atmosphere.apply(g,v)}}};function m(f){s=Qe(f/e.duration,0,1)*n.duration,r.matrixWorldAutoUpdate=!1,r.matrixWorld.identity();try{for(let{actor:p,baseScale:v}of c)p.scale.copy(v);n.update(s);for(let{actor:p,baseScale:v,shadows:g}of c){v.copy(p.scale),p.scale.multiplyScalar(t.bodyScale);for(let x of g)x.visible||(x.position.set(0,0,0),x.rotation.set(0,0,0),x.scale.setScalar(1))}if(t.bodyScale!==1)for(let p of n.angel.roots){let v=c[0].actor.position;p.position.sub(v).multiplyScalar(t.bodyScale).add(v)}}finally{r.matrixWorldAutoUpdate=!0,r.matrixWorldNeedsUpdate=!0}for(let p of n.getLights())e.emitLight({...p,position:p.position.map(v=>v*t.sceneScale),distance:p.distance*t.sceneScale});t.impactFx&&e.emitPost(n.getPostFx())}return m(0),{take:n,update:m,dispose(){o.userData.blockCamera===u&&delete o.userData.blockCamera,delete o.userData.attachMist,n.dispose(),r.removeFromParent()}}}});Fa(Ia());export{vr as BLOCK_CATALOG,hr as BLOCK_IDS,Ia as allBlocks,Fa as registerBlockRuntime};
