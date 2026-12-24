/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as it,b as nt}from"./chunk-2ITEJF5K.js";import{T as at,a as G}from"./chunk-GFIE3HWI.js";import{n as Ie}from"./chunk-WCF6RCN4.js";var re=(e,t,o)=>Math.max(t,Math.min(o,e)),fe=(e,t,o)=>e+(t-e)*o,_=(e,t,o)=>{let a=re((o-e)/Math.max(1e-6,t-e),0,1);return a*a*(3-2*a)},le=Math.PI/180;function U(e){let t=e.T;return{uShadow:{value:new t.Color(e.palette[0])},uMid:{value:new t.Color(e.palette[1])},uHigh:{value:new t.Color(e.palette[2])},uTime:{value:0},uPhase:{value:0},uEnv:{value:1},uSeed:{value:e.seed%997*.137+1},uIntensity:{value:1}}}function F(e,t,o,a="once"){let i=Math.max(.05,t.duration||2.5),u=o.shieldMode==="still"||a==="still",s=u?i*.42:Math.max(0,e),n=u?.42:a==="loop"?s/i%1:re(s/i,0,1),v=a==="loop"?1:_(0,.06,n)*(1-_(.84,1,n));return{p:n,env:v,t:s,dur:i,still:u}}function C(e){let t=new Set,o=new Set,a=[];return{add(i){return i&&(e.group.add(i),a.push(i),i)},trackGeo(i){return i&&t.add(i),i},trackMat(i){return i&&o.add(i),i},mesh(i,u,s,n=1,v=e.group){t.add(u),o.add(s);let c=new e.T.Mesh(u,s);return c.name=i,c.renderOrder=n,c.frustumCulled=!1,v.add(c),v===e.group&&a.push(c),c},dispose(){for(let i of t)i.dispose();for(let i of o)i.dispose();for(let i of a)i.removeFromParent();t.clear(),o.clear(),a.length=0}}}function Oe(e,t,o,a=null){if(Array.isArray(t)&&t.length>=3)return[t[0],t[1],t[2]];if(typeof t=="string"&&t.length){let i=e.anchors?.sample?.(t,o);if(Array.isArray(i)&&i.length>=3)return i;let u=e.anchors?.get?.(t);if(Array.isArray(u)&&u.length>=3)return u}return a}function st(e){let t=new e.T.Matrix4,o=new e.T.Vector3;return{refresh(){e.group.updateWorldMatrix(!0,!1),t.copy(e.group.matrixWorld).invert(),t.elements[15]===0&&t.identity()},write(a,i,u=0,s=0){o.set(i[0]+u,i[1]+s,i[2]).applyMatrix4(t).toArray(a)}}}function rt(e,t){let o=(t+1)*2,a=e.geo.dynamicAttribute(o,3),i=new Float32Array(o*2),u=new Float32Array(o);for(let n=0;n<=t;n++){let v=n/t,c=n*2;i[c*2]=v,i[c*2+1]=0,u[c]=0,i[(c+1)*2]=v,i[(c+1)*2+1]=1,u[c+1]=1}return{geometry:e.geo.buildGeometry({position:a,uv:[i,2],aEdge:[u,1]},e.geo.stripIndices(t)),posAttr:a,steps:t}}function ut(e,t,o){let a=e.posAttr.array;for(let i=0;i<=e.steps;i++){let u=t[i],s=o[i],n=i*6;a[n]=u[0],a[n+1]=u[1],a[n+2]=u[2],a[n+3]=s[0],a[n+4]=s[1],a[n+5]=s[2]}e.posAttr.needsUpdate=!0}function ze(e,t=1.8,o=17){let a=e.jumpRng(o),i=new e.T.OctahedronGeometry(1,0),u=i.attributes.position;for(let s=0;s<u.count;s++){let n=u.getX(s),v=u.getY(s),c=u.getZ(s),r=.75+.45*a();u.setXYZ(s,n*r,v*t*(.8+.35*a()),c*r)}return i.computeVertexNormals(),i}function y(e,{uniforms:t,vertex:o,fragment:a,chunks:i=[],blending:u=e.T.AdditiveBlending,depthWrite:s=!1,side:n=e.T.DoubleSide}){return e.material({uniforms:t,chunks:["sat","tau","hash21_a","noise2d","fbm3","styleHelpers",...i],look:e.style,transparent:!0,depthWrite:s,side:n,forceSinglePass:!0,blending:u,vertex:o,fragment:a})}var D=e=>at[e],ve=`
  vec4 billboardMV(vec3 worldPos, vec2 offset){
    vec4 mv = modelViewMatrix * vec4(worldPos, 1.0);
    mv.xy += offset;
    return mv;
  }
  vec4 streakMV(vec3 worldPos, vec3 worldVel, vec2 localXY, float width, float lengthScale){
    vec4 mv = modelViewMatrix * vec4(worldPos, 1.0);
    vec3 vd = (modelViewMatrix * vec4(worldVel, 0.0)).xyz;
    vec2 dir = length(vd.xy) > 1e-4 ? normalize(vd.xy) : vec2(0.0, 1.0);
    vec2 side = vec2(-dir.y, dir.x);
    mv.xy += side * (localXY.x * width) + dir * (localXY.y * lengthScale);
    return mv;
  }
`,M=`
  vec3 rampPalette(float t, vec3 c0, vec3 c1, vec3 c2){
    float s = sat(t);
    vec3 col = s < 0.5 ? mix(c0, c1, s * 2.0) : mix(c1, c2, (s - 0.5) * 2.0);
    return isToon(uLook) ? floor(col * 4.0 + 0.35) / 4.0 : col;
  }
`;function lt(e,t,o){return new e.Quaternion().setFromEuler(new e.Euler(-o*le,t*le,0,"YXZ"))}function vt({count:e,spread:t,impactAt:o,lastImpactAt:a}){let i=re(Math.round(e),1,16);return Array.from({length:i},(u,s)=>{let n=(s-1)*Math.PI*2/6+(s>6?Math.PI/6:0),v=s===0?0:t*(s>6?1:.76),c=o+Math.max(0,a-o)*s/Math.max(1,i-1);return{x:Math.cos(n)*v,y:Math.sin(n)*v,at:c}})}var yt=`
  float hexDist(vec2 p){
    p = abs(p);
    return max(dot(p, normalize(vec2(1.0, 1.7320508))), p.x);
  }
  vec3 hexCell(vec2 uv){
    vec2 r = vec2(1.0, 1.7320508);
    vec2 h = r * 0.5;
    vec2 a = mod(uv, r) - h;
    vec2 b = mod(uv - h, r) - h;
    vec2 gv = dot(a, a) < dot(b, b) ? a : b;
    float d = 0.5 - hexDist(gv);
    vec2 id = uv - gv;
    return vec3(d, id);
  }
`;function Mt(e,t){let o=e.T,a=t.shape==="single"?1:13,i=t.radius*(a===1?1:.25),u=new o.Shape;for(let d=0;d<6;d++){let h=Math.PI/6+d*Math.PI/3,m=.953*Math.cos(h),f=.953*Math.sin(h);d===0?u.moveTo(m,f):u.lineTo(m,f)}u.closePath();let s=new o.ExtrudeGeometry(u,{depth:.02,bevelThickness:.015,bevelSize:.025,bevelSegments:1});s.translate(0,0,-.01);let n=new Float32Array(a*2);for(let d=1;d<a;d++){let h=(d-1)*Math.PI/3+(d>6?Math.PI/6:0),m=i*(d>6?3:Math.sqrt(3));n[d*2]=Math.cos(h)*m,n[d*2+1]=Math.sin(h)*m}let v=e.geo.instancedFrom(s,a,{aCentre:[n,2],aContact:[new Float32Array(a*3),3,!0]});s.dispose();let c=vt(t),r=v.attributes.aContact;function l(d){for(let h=0;h<a;h++){let m=0,f=0,p=0;for(let g of c){let x=(g.x-n[h*2])/i,B=(g.y-n[h*2+1])/i,T=Math.hypot(x,B),R=d-g.at-Math.max(0,T-.98)*.018;if(R<0)continue;let O=Math.exp(-18*R-1.6*Math.max(0,T-.7));O>m&&(m=O,f=x,p=B)}r.setXYZ(h,f,p,m)}r.needsUpdate=!0}return{geo:v,cell:i,update:l}}G({...D("blk-hex-barrier"),build(e,t){let o=C(e),a=e.T,i=Math.max(12,Math.round(32*e.lodFactor)),u=Math.max(6,Math.round(16*e.lodFactor)),s=t.shape||"dome",n=s==="single",v=n||s==="wall"?Mt(e,t):null,c;v?c=v.geo:s==="prism"?c=new a.CylinderGeometry(1,1,1.55,6,4,!1).translate(0,.775,0):c=new a.SphereGeometry(1,i,u,0,Math.PI*2,0,Math.PI*.58);let r={...U(e),uRadius:{value:t.radius},uStress:{value:t.stress},uBreach:{value:t.breach?1:0},uBreachAt:{value:t.breachAt},uHex:{value:t.hexScale},uCell:{value:v?.cell??0},uImpactAt:{value:t.impactAt},uSingle:{value:n?1:0}};r.uIntensity.value=t.intensity;let l=new a.Group;l.quaternion.copy(lt(a,t.yaw,t.pitch)),o.add(l);let d=y(e,{uniforms:r,vertex:`
        uniform float uTime, uPhase, uRadius, uStress, uBreach, uBreachAt, uCell;
        ${v?"attribute vec2 aCentre; attribute vec3 aContact;":""}
        varying vec2 vUv;
        varying vec3 vNorm, vView, vLocal, vContact;
        void main(){
          vUv = uv;
          vLocal = position;
          vContact = vec3(0.);
          float raise = smoothstep(0.0, 0.10, uPhase);
          float postBreach = uBreach > 0.5 ? smoothstep(uBreachAt, uBreachAt + 0.22, uPhase) : 0.0;
          vec3 p;
          ${v?`
            vContact = aContact;
            p = position * uCell * (0.6 + 0.4*raise);
            p.xy += aCentre;
            p.z -= uCell * 0.065 * uStress * aContact.z;
          `:`
            float ripple = sin(length(position - vec3(0.0, 0.6, 0.7)) * 12.0 - uTime * 16.0) * 0.04 * uStress;
            p = position * uRadius * (0.85 + 0.15 * raise + ripple);
            p += normal * (postBreach * 0.9 * (0.4 + hash(uv * 17.0)));
            p.y *= raise;
          `}
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook, uStress, uBreach, uBreachAt, uHex, uSeed, uSingle, uCell, uImpactAt;
        varying vec2 vUv;
        varying vec3 vNorm, vView, vLocal, vContact;
        ${yt}
        ${M}
        void main(){
          if(uCell > 0.0){
            vec2 p = vLocal.xy;
            float r = length(p-vContact.xy);
            float hexR = hexDist(p);
            float rimLine = smoothstep(0.793, 0.84, hexR);
            float innerRim = smoothstep(0.73, 0.76, hexR) * (1.0 - smoothstep(0.76, 0.79, hexR)) * 0.45;
            float crackGrow = smoothstep(uImpactAt, max(uImpactAt + 0.02, uBreachAt), uPhase);
            float ang = atan(p.y, p.x);
            float ray1 = exp(-abs(sin(ang * 5.0 + 0.25 * sin(r * 16.0))) * (18.0 + 26.0 * r));
            float ray2 = exp(-abs(sin(ang * 8.0 + 1.1 - 0.3 * cos(r * 22.0))) * (24.0 + 30.0 * r));
            float webRing1 = exp(-pow((hexR - 0.26) * 42.0, 2.0)) * step(0.35, crackGrow);
            float webRing2 = exp(-pow((hexR - 0.52) * 38.0, 2.0)) * step(0.6, crackGrow);
            float cracks = (ray1 + 0.75 * ray2 + 0.65 * (webRing1 + webRing2)) * (1.0-smoothstep(0.,max(0.001,crackGrow),r)) * uStress * uSingle;
            float centerHit = (exp(-r*r*14.) + 0.15) * vContact.z;
            float breachFade = uBreach > 0.5 ? 1.0 - smoothstep(uBreachAt - 0.02, uBreachAt + 0.08, uPhase) : 1.0;
            vec3 baseCol = rampPalette(sat(0.45 + rimLine * 0.4 + cracks * 0.4), uShadow, uMid, uHigh);
            vec3 col = baseCol * clamp(uIntensity, 0.5, 1.45) + vec3(1.0, 0.96, 0.86) * (centerHit * 1.4 + cracks * 0.85 + rimLine * 0.55);
            float sheen = pow(1.0-sat(abs(dot(vNorm,vView))),2.0);
            float alpha = sat((0.068 + 0.12*sheen + rimLine * 0.63 + innerRim*0.48 + cracks * 0.85 + centerHit * 0.95 + vContact.z*0.24) * breachFade * uEnv);
            if(alpha < 0.01) discard;
            gl_FragColor = vec4(col, alpha);
          }else{
          float fres = pow(1.0 - abs(dot(normalize(vNorm), normalize(vView))), 2.1);
          vec3 hc = hexCell(vUv * vec2(uHex * 2.0, uHex));
          float hexLine = 1.0 - smoothstep(0.010, 0.042, hc.x);
          float innerBevel = exp(-pow((hc.x - 0.06) * 30.0, 2.0)) * 0.35;
          float facetSeed = hash(hc.yz + uSeed);
          float shimmer = pow(0.5 + 0.5 * sin(uTime * 3.8 + facetSeed * 18.0 + fres * 4.0), 3.0) * 0.24;
          float impactDist = length(vLocal - vec3(0.0, 0.55, 0.78));
          float wave = exp(-pow((impactDist - fract(uTime * 1.4) * 1.8) * 7.5, 2.0)) * uStress;
          float crackNoise = fbm(vUv * 14.0 + uSeed);
          float crackEdge = smoothstep(0.66 - 0.28 * uStress, 0.72 - 0.28 * uStress, crackNoise) * uStress;
          float crackCore = smoothstep(0.72 - 0.28 * uStress, 0.76 - 0.28 * uStress, crackNoise) * uStress;
          float breachFade = uBreach > 0.5 ? 1.0 - smoothstep(uBreachAt, uBreachAt + 0.24, uPhase) : 1.0;
          float lattice = hexLine * 0.88 + innerBevel * 0.28;
          // Crisp translucent anime hex panels so the caster behind remains clearly legible!
          float shell = 0.03 + 0.22 * fres + lattice * 0.78 + shimmer * 0.12 + 0.28 * wave + 0.45 * crackEdge;
          vec3 col = rampPalette(sat(fres * 0.38 + lattice * 0.52 + wave * 0.35 + crackEdge * 0.38), uShadow, uMid, uHigh);
          col += vec3(1.0, 0.97, 0.90) * (hexLine * 0.24 + crackCore * 0.32);
          gl_FragColor = vec4(col * clamp(uIntensity, 0.4, 1.45), sat(shell * breachFade * uEnv));
          }
        }
      `}),h=o.mesh("hex-barrier",c,d,4,l);if(s==="prism"&&(h.rotation.z=.06),t.breach){let m=Math.max(16,Math.round((n?42:64)*e.lodFactor)),f=e.geo.seededArray(m,4,e.jumpRng(307)),p=e.geo.instancedPlane({count:m,attributes:{aSeed:[f,4]}}),g=y(e,{uniforms:r,vertex:`
          uniform float uTime, uPhase, uRadius, uBreachAt, uSingle, uCell;
          attribute vec4 aSeed;
          varying vec2 vUv;
          varying float vAlpha;
          ${ve}
          void main(){
            vUv = uv;
            float dt = max(0.0, uPhase - uBreachAt);
            vAlpha = step(uBreachAt, uPhase) * (1.0 - smoothstep(0.0, uSingle > 0.5 ? 0.52 : 0.45, dt));
            float ang = aSeed.x * 6.283185;
            float rad0 = (0.12 + 0.72 * sqrt(aSeed.y)) * uRadius;
            vec3 pos;
            if(uCell > 0.0){
              vec2 dir = vec2(cos(ang), sin(ang));
              pos = vec3(dir * (rad0 + dt * (2.6 + 3.8 * aSeed.z)), dt * (3.2 + 4.8 * aSeed.w) - 0.8 * dt * dt);
            }else{
              pos = vec3(cos(ang) * (rad0 + dt * 2.2), (0.3 + 1.1 * aSeed.z) * uRadius - dt * dt * 3.4, sin(ang) * (rad0 + dt * 2.2));
            }
            float spin = aSeed.w * 6.28 + dt * (12.0 + 14.0 * aSeed.x);
            float cs = cos(spin), sn = sin(spin);
            vec2 shape = position.xy * vec2(0.18 + 0.57 * aSeed.x, 0.6 + aSeed.w);
            vec2 rotP = vec2(shape.x * cs - shape.y * sn, shape.x * sn + shape.y * cs);
            float sz = 0.085 * (0.55 + 0.85 * aSeed.z) * max(0.5, uRadius * 0.65);
            gl_Position = projectionMatrix * billboardMV(pos, rotP * sz);
          }
        `,fragment:`
          uniform vec3 uMid, uHigh;
          uniform float uEnv, uIntensity;
          varying vec2 vUv;
          varying float vAlpha;
          void main(){
            if(vAlpha < 0.01) discard;
            vec2 p = (vUv - 0.5) * 2.0;
            float tri = max(abs(p.x) * 0.866 + p.y * 0.5, -p.y);
            if(tri > 0.58) discard;
            float edge = smoothstep(0.36, 0.56, tri);
            vec3 col = mix(uMid, uHigh, 0.55 + 0.45 * edge) * clamp(uIntensity, 0.6, 1.55) + vec3(0.35) * edge;
            gl_FragColor = vec4(col, sat((0.32 + 0.51 * edge) * vAlpha * uEnv));
          }
        `});o.mesh("hex-breach-shards",p,g,6,l)}if(!v){let m=new a.PlaneGeometry(2,2).rotateX(-Math.PI*.5),f=y(e,{uniforms:r,vertex:`
        uniform float uPhase, uRadius;
        varying vec2 vUv;
        void main(){
          vUv = uv;
          float r = uRadius * 1.12 * smoothstep(0.0, 0.15, uPhase);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * r, 0.04, position.z * r, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uPhase, uEnv, uIntensity, uLook, uBreach, uBreachAt;
        varying vec2 vUv;
        ${M}
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float ring = exp(-pow((r - 0.88) * 16.0, 2.0));
          float breachFade = uBreach > 0.5 ? 1.0 - smoothstep(uBreachAt, uBreachAt + 0.22, uPhase) : 1.0;
          vec3 col = rampPalette(ring, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(ring * breachFade * uEnv));
        }
      `});o.mesh("hex-barrier-ring",m,f,3,l)}return{update(m,f={}){let p=F(m,e,t,"once");if(v?.update(p.p),f.mist){let g=_(0,.1,p.p)*(1-_(.86,1,p.p)),x=t.breach?_(t.breachAt,t.breachAt+.08,p.p):0;f.mist.shield(l,t.radius,!!v,g*(1-x))}r.uTime.value=p.t,r.uPhase.value=p.p,r.uEnv.value=p.env},dispose:()=>o.dispose()}}});G({...D("blk-runic-ring"),build(e,t){let o=C(e),a=e.T,i=Math.max(1,Math.min(6,t.stackCount|0)),u={...U(e),uRadius:{value:t.radius},uGlyphs:{value:t.glyphDensity},uSpin:{value:t.spinSpeed}};u.uIntensity.value=t.intensity;let s=new a.Group;s.rotation.set((t.tiltX??0)*le,(t.tiltY??0)*le,(t.tiltZ??0)*le,"YXZ"),o.add(s);let n=new a.PlaneGeometry(2,2).rotateX(-Math.PI*.5);for(let v=0;v<i;v++){let r=(v%2===0?1:-1)*(1+.28*v),l=1-v*.14,d=.05+v*t.stackSpacing,h=Math.max(4,Math.min(8,4+v)),m=y(e,{uniforms:u,vertex:`
          uniform float uTime, uRadius, uSpin;
          varying vec2 vUv;
          void main(){
            vUv = uv;
            float a = uTime * uSpin * ${r.toFixed(3)};
            float c = cos(a), s = sin(a);
            float r = uRadius * ${l.toFixed(3)};
            vec2 xz = vec2(position.x * c - position.z * s, position.x * s + position.z * c) * r;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(xz.x, ${d.toFixed(3)}, xz.y, 1.0);
          }
        `,fragment:`
          uniform vec3 uShadow, uMid, uHigh;
          uniform float uTime, uEnv, uIntensity, uLook, uGlyphs;
          varying vec2 vUv;
          ${M}
          void main(){
            vec2 p = (vUv - 0.5) * 2.0;
            float r = length(p);
            if(r > 1.0) discard;
            float a = atan(p.y, p.x);
            float outerBorder = exp(-pow((r - 0.95) * 32.0, 2.0)) + exp(-pow((r - 0.90) * 34.0, 2.0)) * 0.9;
            float outerRing = outerBorder + exp(-pow((r - 0.79) * 26.0, 2.0)) * 0.85;
            float innerRing = exp(-pow((r - 0.58) * 26.0, 2.0)) + exp(-pow((r - 0.44) * 28.0, 2.0)) * 0.75 + exp(-pow((r - 0.30) * 28.0, 2.0)) * 0.65;
            float fineTicks = smoothstep(0.55, 0.95, cos(a * uGlyphs * 4.0)) * smoothstep(0.89, 0.91, r) * (1.0 - smoothstep(0.94, 0.96, r));
            float ticks = smoothstep(0.45, 0.92, cos(a * uGlyphs * 2.0)) * smoothstep(0.79, 0.83, r) * (1.0 - smoothstep(0.87, 0.90, r));
            float glyphBand = smoothstep(0.15, 0.85, sin(a * uGlyphs) * cos(r * 46.0)) * smoothstep(0.60, 0.65, r) * (1.0 - smoothstep(0.75, 0.79, r));
            float calligraphy = smoothstep(0.35, 0.9, sin(a * uGlyphs * 1.5 + sin(r * 30.0))) * smoothstep(0.45, 0.49, r) * (1.0 - smoothstep(0.55, 0.58, r));
            float polyR = 0.56 / max(0.35, cos(mod(a, 6.2831853 / ${h.toFixed(1)}) - 3.14159265 / ${h.toFixed(1)}));
            float poly = exp(-abs(r - polyR * 0.82) * 34.0) * step(r, 0.60);
            float glow = exp(-pow((r - 0.86) * 8.0, 2.0)) * 0.07;
            float alpha = sat((outerRing * 0.82 + innerRing * 0.72 + fineTicks * 0.82 + ticks * 0.78 + glyphBand * 0.68 + calligraphy * 0.68 + poly * 0.82 + glow) * uEnv);
            vec3 col = rampPalette(sat(outerRing * 0.62 + glyphBand * 0.4 + calligraphy * 0.48 + poly * 0.5), uShadow, uMid, uHigh);
            gl_FragColor = vec4(col * uIntensity, alpha);
          }
        `});o.mesh("runic-ring-"+v,n,m,3+v,s)}return{update(v){let c=F(v,e,t,"loop");u.uTime.value=c.t,u.uPhase.value=c.p,u.uEnv.value=c.env},dispose:()=>o.dispose()}}});G({...D("blk-water-barrier"),build(e,t){let o=C(e),a=e.T,i=Math.max(14,Math.round(32*e.lodFactor)),u=Math.max(8,Math.round(18*e.lodFactor)),s=new a.SphereGeometry(1,i,u,0,Math.PI*2,0,Math.PI*.58),n={...U(e),uRadius:{value:t.radius},uFlow:{value:t.flowSpeed},uCaustic:{value:t.causticScale}};n.uIntensity.value=t.intensity;let v=y(e,{uniforms:n,vertex:`
        uniform float uTime, uRadius, uFlow;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          float wave = sin(uv.x * 18.0 + uTime * uFlow * 2.5) * cos(uv.y * 12.0 - uTime * uFlow * 2.0) * 0.04;
          vec3 p = position * uRadius * (1.0 + wave);
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uEnv, uIntensity, uLook, uFlow, uCaustic, uSeed;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        ${M}
        void main(){
          float fres = pow(1.0 - abs(dot(normalize(vNorm), normalize(vView))), 2.2);
          float c1 = fbm(vUv * vec2(uCaustic * 2.0, uCaustic) + vec2(uTime * uFlow * 0.45, -uTime * uFlow * 0.3));
          float c2 = fbm(vUv * vec2(uCaustic * 2.2, uCaustic * 1.1) - vec2(uTime * uFlow * 0.35, uTime * uFlow * 0.5) + uSeed);
          float caustic = pow(sat(1.0 - abs(c1 - c2) * 3.8), 2.5);
          float runeBand = exp(-pow((vUv.y - 0.35) * 18.0, 2.0)) * (0.4 + 0.6 * sin(vUv.x * 48.0 - uTime * 3.5));
          float alpha = sat((0.18 + 0.72 * fres + 0.65 * caustic + 0.5 * runeBand) * uEnv);
          vec3 col = rampPalette(sat(fres * 0.5 + caustic * 0.7), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, alpha);
        }
      `});o.mesh("water-barrier-dome",s,v,4);let c=Math.max(4,Math.round(t.dropletCount*e.lodFactor)),r=e.geo.seededArray(c,4,e.jumpRng(121)),l=e.geo.instancedPlane({count:c,attributes:{aSeed:[r,4]}}),d=y(e,{uniforms:n,vertex:`
        uniform float uTime, uRadius, uFlow;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vSheen;
        ${ve}
        void main(){
          vUv = uv;
          float a = aSeed.x * 6.2831853 + uTime * uFlow * (0.6 + 0.6 * aSeed.y);
          float el = 0.15 + 0.95 * aSeed.z;
          float r = uRadius * (1.03 + 0.12 * sin(uTime * 3.0 + aSeed.w * 6.28));
          vec3 p = vec3(cos(a) * cos(el) * r, sin(el) * r, sin(a) * cos(el) * r);
          vSheen = 0.5 + 0.5 * sin(uTime * 5.0 + aSeed.w * 12.0);
          float sz = 0.05 + 0.06 * aSeed.w;
          gl_Position = projectionMatrix * billboardMV(p, position.xy * sz);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying float vSheen;
        ${M}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 4.0);
          vec3 col = rampPalette(0.55 + 0.45 * vSheen, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(m * (0.5 + 0.5 * vSheen) * uEnv));
        }
      `});return o.mesh("water-barrier-droplets",l,d,5),{update(h){let m=F(h,e,t,"loop");n.uTime.value=m.t,n.uPhase.value=m.p,n.uEnv.value=m.env},dispose:()=>o.dispose()}}});G({...D("blk-portal-gate"),build(e,t){let o=C(e),a=e.T,i={...U(e),uRadius:{value:t.radius},uSwirl:{value:t.swirlSpeed},uAperture:{value:t.aperture}};i.uIntensity.value=t.intensity;let u=new a.PlaneGeometry(2,2),s=y(e,{uniforms:i,blending:a.NormalBlending,vertex:`
        uniform float uRadius, uAperture;
        varying vec2 vUv;
        void main(){
          vUv = uv;
          float r = uRadius * uAperture;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * r, 1.6 + position.y * r, 0.0, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uEnv, uIntensity, uLook, uSwirl, uSeed;
        varying vec2 vUv;
        ${M}
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if(r > 1.0) discard;
          float a = atan(p.y, p.x);
          float swirlA = a + 3.8 / max(0.18, r + 0.12) - uTime * uSwirl * 2.4;
          float n = fbm(vec2(cos(swirlA) * r * 2.5, sin(swirlA) * r * 2.5) + uSeed);
          float rim = exp(-pow((r - 0.84) * 7.0, 2.0));
          float spiral = smoothstep(0.2, 0.9, sin(swirlA * 3.0) * 0.5 + 0.5) * smoothstep(0.18, 0.85, r);
          float voidCore = smoothstep(0.12, 0.52, r);
          vec3 col = mix(vec3(0.01, 0.005, 0.025), rampPalette(sat(rim + spiral * 0.55 + n * 0.2), uShadow, uMid, uHigh) * uIntensity, sat(voidCore * (0.45 + 0.75 * spiral) + rim));
          float alpha = sat((1.0 - smoothstep(0.88, 1.0, r)) * (0.85 * (1.0 - voidCore * 0.25) + rim)) * uEnv;
          gl_FragColor = vec4(col, alpha);
        }
      `});o.mesh("portal-disc",u,s,3);let n=Math.max(16,Math.round(48*e.lodFactor)),v=Math.max(8,Math.round(14*e.lodFactor)),c=new a.TorusGeometry(t.radius,t.ringThickness,v,n).translate(0,1.6,0),r=y(e,{uniforms:i,vertex:`
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uEnv, uIntensity, uLook, uSwirl;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        ${M}
        void main(){
          float fres = pow(1.0 - abs(dot(normalize(vNorm), normalize(vView))), 1.8);
          float rune = smoothstep(0.25, 0.85, sin(vUv.x * 62.83185 - uTime * uSwirl * 2.0) * cos(vUv.y * 12.566));
          vec3 col = rampPalette(sat(fres * 0.5 + rune * 0.6), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat((0.35 + 0.65 * fres + 0.7 * rune) * uEnv));
        }
      `});o.mesh("portal-torus",c,r,4);let l=Math.max(6,Math.round(32*e.lodFactor)),d=e.geo.seededArray(l,4,e.jumpRng(141)),h=e.geo.instancedPlane({count:l,attributes:{aSeed:[d,4]}}),m=y(e,{uniforms:i,vertex:`
        uniform float uTime, uRadius, uSwirl;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vFade;
        ${ve}
        void main(){
          vUv = uv;
          float a = aSeed.x * 6.2831853 + uTime * uSwirl * (0.8 + 0.7 * aSeed.y);
          float r = uRadius * (0.88 + 0.24 * aSeed.z);
          vec3 p = vec3(cos(a) * r, 1.6 + sin(a) * r, (aSeed.w - 0.5) * 0.35);
          vec3 tanDir = vec3(-sin(a), cos(a), 0.0);
          vFade = 0.55 + 0.45 * sin(uTime * 4.0 + aSeed.x * 12.0);
          float sz = 0.05 + 0.05 * aSeed.y;
          gl_Position = projectionMatrix * streakMV(p, tanDir, position.xy, sz * 0.6, sz * 3.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying float vFade;
        ${M}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.6);
          vec3 col = rampPalette(vFade, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
        }
      `});return o.mesh("portal-sparks",h,m,5),{update(f){let p=F(f,e,t,"loop");i.uTime.value=p.t,i.uPhase.value=p.p,i.uEnv.value=p.env},dispose:()=>o.dispose()}}});var Me;function wt(e){if(!Me){let t=new Uint8Array(131072),o=1554085929;for(let a=0;a<t.length;a++)o^=o<<13,o^=o>>>17,o^=o<<5,t[a]=o>>>24;Me=new e.Data3DTexture(t,32,32,32),Me.format=e.RGBAFormat,Me.minFilter=Me.magFilter=e.LinearFilter,Me.wrapS=Me.wrapT=Me.wrapR=e.RepeatWrapping,Me.unpackAlignment=1}return Me.clone()}var bt=`
  varying vec3 vEye,vBack;
  void main(){
    vEye=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
    vBack=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,xt=(e,t)=>it+`
  uniform highp sampler3D uCloud;
  uniform mat4 modelViewMatrix,projectionMatrix;
  uniform vec3 uShadow,uMid,uHigh;
  uniform vec2 uDrift;
  uniform float uTime,uPhase,uSeed,uEnv,uDensity,uRim,uTurbulence,uFrequency,uMedium;
  varying vec3 vEye,vBack;
  vec4 field(vec3 p){return texture(uCloud,p*(1./32.));}

  // The head rolls around a thin rising feeder. Coarse velocity displaces
  // both the silhouette and the coordinates of the smaller turbulent folds.
  vec4 sampleCloud(vec3 p,vec3 sun){
    float h=p.y*.5+.5;
    float edge=max(abs(p.y),max(abs(p.x),abs(p.z)));
    p.xz-=uDrift*h*h;
    vec3 advect=vec3(.39,-2.86,.33)*uTime;
    vec3 q=p*uFrequency+advect+uSeed;
    vec4 curl=field(q*.64)-.5;
    vec3 folded=q+curl.xyz*(1.68*uTurbulence);
    vec4 billow=field(folded);
    vec3 v=p+curl.xyz*(.32*uTurbulence);
    float column=.247+.21*h+.052*sin(q.y*2.7)-length(v.xz);
    float cap=.62-length(vec3(v.x,(v.y-.29)*1.08,v.z));
    float fold=.36-length(vec3(length(v.xz)-.37,v.y-.16-.19*curl.r,0.));
    cap=max(cap,fold);
    float stem=min(column,.39-v.y);
    float d=max(stem,cap);
    if(d<-.34)return vec4(0.);
    vec4 flecks=${t?"field(folded*2.71+billow.xyz*1.82-advect*.73)":"billow.gbar"};
    float turbulence=(billow.r-.5)*.48+(flecks.r-.5)*.34+curl.w*.36;
    d+=turbulence*(.61+.46*uTurbulence);
    float weight=smoothstep(-.07,.15,d)*(1.-smoothstep(.832,.998,edge));
    if(weight<.003)return vec4(0.);

    // Probe optical density a short distance towards the incident light.
    float lit=field(folded+sun*.49).r;
    float sunlight=clamp(.39+1.83*(billow.r-lit)+.62*dot(v,sun)-d*.76,.0,1.);
    float air=1.-smoothstep(-.03,.22,d);
    float scatter=clamp(.71*sunlight+.49*(flecks.g-.43)+.42*curl.g,.0,1.);
    float rim=(.095+.905*scatter)*air*uRim;
    vec3 shadow=mix(uShadow,vec3(.016,.022,.035),.33);
    vec3 soot=mix(shadow*.55,uMid,.018+.17*scatter);
    vec3 color=soot*(.21+.84*scatter)+uHigh*(rim*.31+scatter*scatter*.36);
    if(uMedium<.5){
      float fire=h+.42*turbulence+.29*length(v.xz)+.16*flecks.b;
      float heat=(1.-smoothstep(.25,.68,fire))*(1.-smoothstep(.37,.88,uPhase));
      color+=uMid*(1.49*heat*heat+.17*heat)+uHigh*(.42*pow(heat,5.));
      color+=uMid*.31*rim*(1.-h);
    }
    else if(uMedium<1.5)color=mix(color,uHigh,.32+.33*scatter);
    else if(uMedium<2.5)color=mix(color,uMid,.18+.14*air);
    else color=mix(soot,uHigh,.21+.35*sunlight);
    return vec4(color,weight);
  }

  void main(){
    vec3 ray=normalize(vBack-vEye);
    vec3 inv=1./(ray+vec3(.000001));
    vec3 nearFace=min((-1.-vEye)*inv,(1.-vEye)*inv);
    float start=max(0.,max(nearFace.x,max(nearFace.y,nearFace.z)));
    float finish=length(vBack-vEye);
    float viewRate=max(.00001,-(modelViewMatrix*vec4(ray,0.)).z);
    float occluder=finish+1.;
    if(uSoftDistance>0.){
      float z=texelFetch(uParticleDepth,ivec2(gl_FragCoord.xy),0).r;
      occluder=particleDistance(z)/viewRate;
      finish=min(finish,occluder);
    }
    if(finish<=start)discard;
    float stride=(finish-start)/${e}.;
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    float t=start+stride*(.28+.44*jitter);
    float extinction=stride*6.4*uDensity*uEnv;
    vec3 sun=normalize(vec3(-.69,.84,.38));
    vec4 volume=vec4(0.);
    float surface=finish;
    for(int i=0;i<${e};i++,t+=stride){
      vec4 cloud=sampleCloud(vEye+ray*t,sun);
      if(cloud.a<=0.)continue;
      float contact=smoothstep(.0,max(.0001,uSoftDistance),(occluder-t)*viewRate);
      float absorb=1.-exp(-cloud.a*extinction*contact);
      if(absorb>.001)surface=min(surface,t);
      volume+=(1.-volume.a)*absorb*vec4(cloud.rgb,1.);
      if(volume.a>.986)break;
    }
    if(volume.a<.004)discard;
    vec4 clip=projectionMatrix*modelViewMatrix*vec4(vEye+ray*surface,1.);
    #ifdef USE_REVERSED_DEPTH_BUFFER
      gl_FragDepth=clip.z/clip.w;
    #else
      gl_FragDepth=.5+.5*clip.z/clip.w;
    #endif
    gl_FragColor=vec4(volume.rgb/volume.a,volume.a);
  }`;function Ze(e,t){let{T:o,lod:a}=e,i=C(e),u=wt(o),s={steam:1,dust:2,haze:3}[t.medium]??0,n=[22,15,10,6][a],v=Math.max(.1,t.height||t.rise),c={...U(e),uCloud:{value:u},uRim:{value:t.rimGlow},uTurbulence:{value:t.turbulence},uDrift:{value:new o.Vector2},uDensity:{value:t.density*[1,.68,.85,.39][s]},uMedium:{value:s},uFrequency:{value:2.41+.082*t.puffCount},uParticleDepth:{value:null},uParticleProjection:{value:new o.Vector4},uSoftDistance:{value:0}},r=e.material({vertex:bt,fragment:xt(n,a<2),uniforms:c,side:o.BackSide,transparent:!0,depthWrite:!1,forceSinglePass:!0,blending:o.NormalBlending});r.userData.volumeSamples=n,r.onBeforeRender=(f,p,g)=>{let x=nt(f,g,c.uParticleDepth,c.uParticleProjection);c.uSoftDistance.value=x?.16:0},r.addEventListener("dispose",()=>u.dispose());let l=new o.BoxGeometry(2,2,2);l.computeBoundingBox(),l.computeBoundingSphere();let d=i.mesh("volume-plume",l,r,3);d.frustumCulled=!0;let h={position:[0,0,0],color:e.palette[1],distance:t.radius*2.7,intensity:0};function m(f,{wx:p=0,wz:g=0}={}){let{p:x,t:B,env:T}=F(f,e,t);d.visible=T>1e-4;let R=1-Math.pow(1-x,t.speed),O=.27+.73*_(0,.61,R),Q=_(0,.77,R),W=t.radius*O,A=v*(.13+.37*Q),Y=_(.45,1,R);d.scale.set(W,A,W),d.position.y=A+Y*v*.22,c.uDrift.value.set(p,g).multiplyScalar(.121*Q).clampLength(0,.32),c.uTime.value=B*t.speed,c.uPhase.value=R,c.uEnv.value=T*(1-.83*Y),!s&&T>0&&(h.position[1]=d.position.y-.57*A,h.intensity=2.3*t.density*T*(1-_(.33,.86,R)),e.emitLight(h))}return m(0),{update:m,dispose:()=>i.dispose()}}Ze.handlesMedium=!0;G({...D("blk-spark-burst"),build(e,t){let o=C(e),a=e.T,i=Math.max(8,Math.round(t.count*e.lodFactor)),u=e.geo.seededArray(i,4,e.jumpRng(151)),s=e.geo.instancedPlane({count:i,attributes:{aSeed:[u,4]}}),n={...U(e),uSpeed:{value:t.speed},uSpread:{value:t.spread},uGravity:{value:t.gravity},uDrag:{value:t.drag},uSize:{value:t.sparkSize},uWind:{value:new a.Vector2}};n.uIntensity.value=t.intensity;let v=y(e,{uniforms:n,vertex:`
        uniform float uTime, uPhase, uSpeed, uSpread, uGravity, uDrag, uSize;
        uniform vec2 uWind;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vHeat;
        ${ve}
        void main(){
          vUv = uv;
          float az = aSeed.x * 6.2831853;
          float polar = aSeed.y * uSpread;
          vec3 dir = vec3(sin(polar) * cos(az), cos(polar) * 0.85 + 0.25, sin(polar) * sin(az));
          dir = normalize(dir);
          float spd = uSpeed * (0.45 + 0.8 * aSeed.z);
          float age = uTime;
          float teff = uDrag > 0.01 ? (1.0 - exp(-uDrag * age)) / uDrag : age;
          vec3 vel = dir * spd * exp(-uDrag * age) + vec3(uWind.x, -uGravity * teff, uWind.y);
          vec3 p = vec3(0.0, 1.2, 0.0) + dir * spd * teff + vec3(0.5 * uWind.x * teff * teff, -0.5 * uGravity * teff * teff, 0.5 * uWind.y * teff * teff);
          if(p.y < 0.03){
            p.y = 0.03 + abs(0.03 - p.y) * 0.35;
            vel.y = abs(vel.y) * 0.4;
          }
          vHeat = (1.0 - smoothstep(0.25, 0.96, uPhase + aSeed.w * 0.2)) * smoothstep(0.0, 0.04, uPhase);
          float sz = uSize * (0.55 + 0.7 * aSeed.w);
          gl_Position = projectionMatrix * streakMV(p, vel, position.xy, sz * 0.22, sz * (0.8 + 0.18 * length(vel)));
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uIntensity, uLook;
        varying vec2 vUv;
        varying float vHeat;
        ${M}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.8);
          vec3 col = rampPalette(vHeat, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(m * vHeat));
        }
      `});return o.mesh("spark-burst",s,v,6),{update(c,r={}){let l=F(c,e,t,"once");n.uTime.value=l.t,n.uPhase.value=l.p,n.uEnv.value=l.env;let d=e.fields([0,1.2,0]);n.uWind.value.set((d.wind?.[0]??0)+(r.wx??0),(d.wind?.[1]??0)+(r.wz??0))},dispose:()=>o.dispose()}}});G({...D("blk-ember-stream"),build(e,t){let o=C(e),a=e.T,i=Math.max(8,Math.round(t.count*e.lodFactor)),u=e.geo.seededArray(i,4,e.jumpRng(161)),s=e.geo.instancedPlane({count:i,attributes:{aSeed:[u,4]}}),n={...U(e),uRise:{value:t.riseSpeed},uRadius:{value:t.radius},uHeight:{value:t.height},uSwirl:{value:t.swirl},uSize:{value:t.emberSize},uWind:{value:new a.Vector2}};n.uIntensity.value=t.intensity;let v=y(e,{uniforms:n,vertex:`
        uniform float uTime, uRise, uRadius, uHeight, uSwirl, uSize;
        uniform vec2 uWind;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vHeat;
        ${ve}
        void main(){
          vUv = uv;
          float h = fract(aSeed.x + uTime * (uRise / max(0.5, uHeight)) * (0.75 + 0.5 * aSeed.y));
          float ang = aSeed.z * 6.2831853 + h * uSwirl * 4.5 + uTime * 0.9;
          float r = uRadius * (0.25 + 0.85 * aSeed.w) * (0.65 + 0.65 * h);
          vec3 p = vec3(
            cos(ang) * r + uWind.x * h * 0.75,
            0.08 + h * uHeight,
            sin(ang) * r + uWind.y * h * 0.75
          );
          vec3 vel = vec3(-sin(ang) * uSwirl + uWind.x, uRise, cos(ang) * uSwirl + uWind.y);
          vHeat = sin(h * 3.14159265) * (0.65 + 0.35 * sin(uTime * 8.0 + aSeed.z * 20.0));
          float sz = uSize * (0.6 + 0.8 * aSeed.y);
          gl_Position = projectionMatrix * streakMV(p, vel, position.xy, sz * 0.55, sz * 1.45);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying float vHeat;
        ${M}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.5);
          vec3 col = rampPalette(vHeat, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(m * vHeat * uEnv));
        }
      `});return o.mesh("ember-stream",s,v,5),{update(c,r={}){let l=F(c,e,t,"loop");n.uTime.value=l.t,n.uPhase.value=l.p,n.uEnv.value=l.env;let d=e.fields([0,1.2,0]);n.uWind.value.set((d.wind?.[0]??0)+(r.wx??0),(d.wind?.[1]??0)+(r.wz??0))},dispose:()=>o.dispose()}}});G({...D("blk-fire-stream"),build(e,t){let o=C(e),a=e.T,i=Math.max(2,Math.min(8,Math.round(t.sheetCount*e.lodFactor+.4))),u=Math.max(8,Math.round(24*e.lodFactor)),s=Math.tan(t.coneAngle*le),n={...U(e),uLength:{value:t.length},uCone:{value:s},uTurb:{value:t.turbulence}};n.uIntensity.value=t.intensity;let v=new a.Group;v.rotation.y=Math.PI*.38,o.add(v);let c=new a.PlaneGeometry(1,1,1,u).rotateX(Math.PI*.5).translate(0,0,.5);for(let r=0;r<i;r++){let l=r/i*Math.PI,d=y(e,{uniforms:n,vertex:`
          uniform float uTime, uPhase, uLength, uCone, uTurb, uSeed;
          varying vec2 vUv;
          void main(){
            vUv = uv;
            float z = position.z;
            float reach = smoothstep(0.0, 0.25, uPhase);
            float spread = 0.18 + z * uLength * uCone;
            float sway = sin(z * 7.0 - uTime * 9.5 + ${(r*1.7).toFixed(2)} + uSeed) * 0.22 * uTurb * z;
            vec3 local = vec3(position.x * spread * 2.0 + sway, sin(z * 5.0 - uTime * 7.0 + ${(r*2.1).toFixed(2)}) * 0.15 * uTurb * z, z * uLength * reach);
            float c = cos(${l.toFixed(3)}), s = sin(${l.toFixed(3)});
            vec3 rotP = vec3(local.x * c - local.y * s, local.x * s + local.y * c, local.z);
            rotP += vec3(0.0, 1.2, -uLength * 0.38);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(rotP, 1.0);
          }
        `,fragment:`
          uniform vec3 uShadow, uMid, uHigh;
          uniform float uTime, uPhase, uEnv, uIntensity, uLook, uTurb, uSeed;
          varying vec2 vUv;
          ${M}
          void main(){
            float z = vUv.y;
            float across = 1.0 - abs(vUv.x - 0.5) * 2.0;
            float n = fbm(vec2(vUv.x * 4.0, z * 5.5 - uTime * 6.5) + uSeed + ${(r*3.1).toFixed(1)});
            float flame = smoothstep(0.18, 0.85, across * (0.65 + 0.55 * n) - z * 0.25);
            float fadeEnds = smoothstep(0.0, 0.12, z) * (1.0 - smoothstep(0.7, 1.0, z));
            float heat = sat((1.0 - z * 0.72) * across + n * 0.2);
            vec3 col = rampPalette(heat, uShadow, uMid, uHigh);
            gl_FragColor = vec4(col * uIntensity, sat(flame * fadeEnds * uEnv * 0.85));
          }
        `});o.mesh("fire-sheet-"+r,c,d,4+r,v)}return{update(r){let l=F(r,e,t,"once");n.uTime.value=l.t,n.uPhase.value=l.p,n.uEnv.value=l.env},dispose:()=>o.dispose()}}});G({...D("blk-volume-plume"),build:Ze});G({...D("blk-water-splash"),build(e,t){let o=C(e),a=e.T,i=Math.max(16,Math.round(44*e.lodFactor)),u=Math.max(4,Math.round(10*e.lodFactor)),s=new a.CylinderGeometry(1,.55,1,i,u,!0).translate(0,.5,0),n={...U(e),uRadius:{value:t.radius},uHeight:{value:t.height},uLobes:{value:t.crownLobes}};n.uIntensity.value=t.intensity;let v=y(e,{uniforms:n,vertex:`
        uniform float uPhase, uRadius, uHeight, uLobes;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          float a = uv.x * 6.2831853;
          float rise = sin(sat(uPhase) * 3.14159265);
          float lobe = 0.72 + 0.38 * pow(abs(cos(a * uLobes * 0.5)), 2.0);
          float rad = uRadius * (0.35 + 0.75 * smoothstep(0.0, 0.75, uPhase)) * mix(0.6, 1.15, uv.y);
          vec3 p = vec3(position.x * rad, position.y * uHeight * rise * lobe, position.z * rad);
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook, uSeed;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        ${M}
        void main(){
          float fres = 1.0 - abs(dot(normalize(vNorm), normalize(vView)));
          float n = fbm(vec2(vUv.x * 8.0, vUv.y * 4.0 - uTime * 3.0) + uSeed);
          float foam = smoothstep(0.45, 0.92, vUv.y * 0.7 + n * 0.5);
          vec3 col = rampPalette(sat(fres * 0.5 + foam * 0.6), uShadow, uMid, uHigh);
          float alpha = sat((0.3 + 0.55 * fres + 0.5 * foam) * (1.0 - smoothstep(0.75, 1.0, uPhase)) * uEnv);
          gl_FragColor = vec4(col * uIntensity, alpha);
        }
      `});o.mesh("splash-crown",s,v,4);let c=new a.PlaneGeometry(2,2).rotateX(-Math.PI*.5),r=y(e,{uniforms:n,vertex:`
        uniform float uPhase, uRadius;
        varying vec2 vUv;
        void main(){
          vUv = uv;
          float r = uRadius * (0.5 + 1.1 * smoothstep(0.0, 0.85, uPhase));
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * r, 0.04, position.z * r, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook, uSeed;
        varying vec2 vUv;
        ${M}
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if(r > 1.0) discard;
          float ring = exp(-pow((r - 0.72) * 8.0, 2.0)) + exp(-pow((r - 0.44) * 10.0, 2.0)) * 0.6;
          float n = fbm(p * 4.5 - uTime * 2.0 + uSeed);
          vec3 col = rampPalette(sat(ring + n * 0.3), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat((ring + n * 0.25 * (1.0 - r)) * uEnv));
        }
      `});o.mesh("splash-foam",c,r,3);let l=Math.max(8,Math.round(t.dropletCount*e.lodFactor)),d=e.geo.seededArray(l,4,e.jumpRng(181)),h=e.geo.instancedPlane({count:l,attributes:{aSeed:[d,4]}}),m=y(e,{uniforms:n,vertex:`
        uniform float uPhase, uRadius, uHeight;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vFade;
        ${ve}
        void main(){
          vUv = uv;
          float a = aSeed.x * 6.2831853;
          float t = sat(uPhase * (0.9 + 0.4 * aSeed.y));
          float vRad = uRadius * (0.6 + 0.9 * aSeed.z);
          float vUp = uHeight * (1.4 + 0.9 * aSeed.w);
          vec3 p = vec3(cos(a) * vRad * t, max(0.03, vUp * t - 4.9 * t * t * 0.65), sin(a) * vRad * t);
          vec3 vel = vec3(cos(a) * vRad, vUp - 9.8 * t * 0.65, sin(a) * vRad);
          vFade = (1.0 - smoothstep(0.65, 1.0, t)) * smoothstep(0.0, 0.06, t);
          float sz = 0.05 + 0.06 * aSeed.z;
          gl_Position = projectionMatrix * streakMV(p, vel, position.xy, sz * 0.65, sz * 1.9);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying float vFade;
        ${M}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.6);
          vec3 col = rampPalette(0.45 + 0.55 * vFade, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
        }
      `});return o.mesh("splash-spray",h,m,6),{update(f){let p=F(f,e,t,"once");n.uTime.value=p.t,n.uPhase.value=p.p,n.uEnv.value=p.env},dispose:()=>o.dispose()}}});G({...D("blk-ice-ribbons"),build(e,t){let o=C(e),a=e.T,i=Math.max(1,Math.round(t.ribbonCount*e.lodFactor)),u=Math.max(12,Math.round(36*e.lodFactor)),s={...U(e),uLength:{value:t.length},uRadius:{value:t.radius}};s.uIntensity.value=t.intensity;let n=[],v=[],c=[],r=[],l=0;for(let W=0;W<i;W++){let A=W/i*Math.PI*2;for(let Y=0;Y<=u;Y++){let H=Y/u,J=A+H*Math.PI*2.4,N=t.radius*(.35+.65*Math.sin(H*Math.PI)),de=Math.cos(J)*N,oe=1+Math.sin(J)*N*.75,k=-t.length*.45+H*t.length,L=.14*(1-.45*H)+.04,b=-Math.sin(J),E=Math.cos(J);n.push(de-b*L,oe-E*L,k,de+b*L,oe+E*L,k),v.push(Math.cos(J),Math.sin(J),.2,Math.cos(J),Math.sin(J),-.2),c.push(H,0,H,1)}r.push(...e.geo.stripIndices(u,l)),l+=(u+1)*2}let d=e.geo.buildGeometry({position:[n,3],normal:[v,3],uv:[c,2]},r),h=y(e,{uniforms:s,vertex:`
        uniform float uPhase;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          float grow = smoothstep(0.0, 0.45, uPhase);
          vec3 p = position;
          p.z = mix(-2.0, position.z, grow);
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uPhase, uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        ${M}
        void main(){
          float fres = 1.0 - abs(dot(normalize(vNorm), normalize(vView)));
          float facet = abs(sin(vUv.x * 24.0)) * 0.35 + fres * 0.75;
          float reveal = step(vUv.x, smoothstep(0.0, 0.55, uPhase) * 1.05);
          vec3 col = rampPalette(sat(facet), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat((0.45 + 0.55 * fres) * reveal * uEnv));
        }
      `}),m=new a.Group;m.rotation.order="YXZ",m.rotation.y=(t.yaw??63)*le,m.rotation.x=(t.pitch??0)*le,o.add(m),o.mesh("ice-ribbons",d,h,4,m);let f=Math.max(2,Math.round(t.spearCount*e.lodFactor)),p=ze(e,3.6,191);o.trackGeo(p);let g=e.geo.seededArray(f,4,e.jumpRng(193)),x=e.geo.instancedFrom(p,f,{aSeed:[g,4]}),B=y(e,{uniforms:s,blending:a.NormalBlending,depthWrite:!0,vertex:`
        uniform float uPhase, uLength, uRadius;
        attribute vec4 aSeed;
        varying vec3 vNorm, vView;
        varying float vTip;
        void main(){
          float thrust = smoothstep(0.06 + aSeed.x * 0.16, 0.40 + aSeed.x * 0.18, uPhase);
          float a = aSeed.y * 6.2831853;
          float rad = uRadius * (0.25 + 0.8 * aSeed.z);
          vec3 base = vec3(cos(a) * rad, 1.0 + sin(a) * rad * 0.65, -uLength * 0.4 + thrust * uLength * (0.62 + 0.42 * aSeed.w));
          float sz = (0.12 + 0.15 * aSeed.w) * smoothstep(0.0, 0.25, thrust);
          vec3 local = vec3(position.x * sz * 0.72, position.z * sz * 0.72, position.y * sz * 2.1);
          vTip = sat(position.y * 0.4 + 0.5);
          vec3 wp = base + local;
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(wp, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec3 vNorm, vView;
        varying float vTip;
        ${M}
        void main(){
          float fres = 1.0 - abs(dot(normalize(vNorm), normalize(vView)));
          float spec = pow(sat(dot(normalize(vNorm), normalize(vec3(0.4, 0.8, 0.4)))), 6.0);
          float tipHot = pow(vTip, 2.2);
          vec3 col = rampPalette(sat(0.35 + fres * 0.45 + spec * 0.6 + tipHot * 0.35), uShadow, uMid, uHigh);
          col = mix(col, vec3(0.96, 0.99, 1.0) * 1.45, sat(tipHot * 0.78 + spec * 0.35));
          gl_FragColor = vec4(col * uIntensity, sat((0.84 + 0.16 * fres) * uEnv));
        }
      `});o.mesh("ice-spears",x,B,5,m);let T=Math.max(4,Math.round(f*2*e.lodFactor)),R=e.geo.seededArray(T,4,e.jumpRng(197)),O=e.geo.instancedPlane({count:T,attributes:{aSeed:[R,4]}}),Q=y(e,{uniforms:s,vertex:`
        uniform float uTime, uPhase, uLength, uRadius;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vFade;
        ${ve}
        void main(){
          vUv = uv;
          float thrust = fract(aSeed.x + uPhase * (1.8 + 0.8 * aSeed.y));
          float a = aSeed.z * 6.2831853;
          float rad = uRadius * (0.2 + 0.95 * aSeed.w);
          vec3 p = vec3(cos(a) * rad, 1.0 + sin(a) * rad * 0.7, -uLength * 0.45 + thrust * uLength * 1.15);
          vFade = sin(thrust * 3.14159265) * smoothstep(0.05, 0.2, uPhase) * (1.0 - smoothstep(0.82, 1.0, uPhase));
          float sz = 0.04 + 0.04 * aSeed.y;
          gl_Position = projectionMatrix * streakMV(p, vec3(0.0, 0.0, 1.0), position.xy, sz * 0.45, sz * 9.5);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying float vFade;
        ${M}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-d.x * d.x * 8.0) * exp(-d.y * d.y * 2.2);
          vec3 col = mix(uMid, vec3(0.95, 0.99, 1.0) * 1.5, m);
          gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
        }
      `});return o.mesh("ice-speed-lines",O,Q,6,m),{update(W){let A=F(W,e,t,"once");s.uTime.value=A.t,s.uPhase.value=A.p,s.uEnv.value=A.env},dispose:()=>o.dispose()}}});G({...D("blk-ground-wave"),build(e,t){let o=C(e),a=e.T,i=Math.max(16,Math.round(48*e.lodFactor)),u=Math.max(6,Math.round(14*e.lodFactor)),s={...U(e),uMaxR:{value:t.maxRadius},uBand:{value:t.bandWidth},uHeight:{value:t.height},uLobes:{value:t.lobes}};s.uIntensity.value=t.intensity;let n=new a.RingGeometry(.15,1,i,u).rotateX(-Math.PI*.5),v=y(e,{uniforms:s,vertex:`
        uniform float uPhase, uMaxR, uBand, uHeight, uLobes;
        varying vec2 vPosXZ;
        varying float vDist;
        void main(){
          float front = 0.25 + (uMaxR - 0.25) * (1.0 - pow(1.0 - sat(uPhase), 2.1));
          float r = length(position.xz);
          float a = atan(position.z, position.x);
          float lobe = 1.0 + 0.14 * sin(a * uLobes + uPhase * 4.0);
          float worldR = r * uMaxR * lobe;
          float dFront = abs(worldR - front) / max(0.1, uBand);
          float crest = exp(-dFront * dFront * 2.2);
          vDist = (worldR - front) / max(0.1, uBand);
          vec3 p = vec3(position.x * uMaxR * lobe, 0.04 + crest * uHeight * (1.0 - uPhase * 0.4), position.z * uMaxR * lobe);
          vPosXZ = p.xz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook, uSeed;
        varying vec2 vPosXZ;
        varying float vDist;
        ${M}
        void main(){
          float n = fbm(vPosXZ * 1.4 - normalize(vPosXZ + 0.001) * uTime * 2.0 + uSeed);
          float frontGlow = exp(-vDist * vDist * 2.8);
          float wake = smoothstep(-2.4, 0.15, vDist) * (1.0 - smoothstep(0.15, 0.85, vDist));
          float ragged = smoothstep(0.18, 0.85, wake * (0.65 + 0.65 * n));
          vec3 col = rampPalette(sat(frontGlow * 0.85 + n * 0.25), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat((frontGlow * 0.8 + ragged * 0.7) * uEnv));
        }
      `});return o.mesh("ground-wave",n,v,3),{update(c,r={}){let l=F(c,e,t,"once");s.uTime.value=l.t,s.uPhase.value=l.p,s.uEnv.value=l.env;let d=.25+(t.maxRadius-.25)*(1-(1-l.p)**2.1);r.mist?.wave(e.group,d,l.env*Math.min(1,t.intensity))},dispose:()=>o.dispose()}}});G({...D("blk-ground-crack"),build(e,t){let o=C(e),a=e.T,i=e.jumpRng(201),u=Math.max(3,Math.round(t.branches*e.lodFactor)),s=Math.max(8,Math.round(20*e.lodFactor)),n=[],v=[],c=[],r=0;for(let p=0;p<u;p++){let g=p/u*Math.PI*2+(i()-.5)*.38,x=t.radius*(.65+.35*i()),B=0,T=0,R=g;for(let O=0;O<=s;O++){let Q=O/s,W=x/s;R+=(i()-.5)*.55,O>0&&(B+=Math.cos(R)*W,T+=Math.sin(R)*W);let A=-Math.sin(R),Y=Math.cos(R),H=t.crackWidth*(1-Q*.72)*Math.min(1,Q*5+.25);n.push(B-A*H,.04,T-Y*H,B+A*H,.04,T+Y*H),v.push(Q,0,Q,1)}c.push(...e.geo.stripIndices(s,r)),r+=(s+1)*2}let l=e.geo.buildGeometry({position:[n,3],uv:[v,2]},c),d={...U(e),uHeat:{value:t.glowHeat},uFadeTail:{value:t.fadeTail?1:0},uRadius:{value:t.radius}};d.uIntensity.value=t.glowHeat;let h=y(e,{uniforms:d,vertex:`
        varying vec2 vUv;
        void main(){
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook, uFadeTail, uSeed;
        varying vec2 vUv;
        ${M}
        void main(){
          float etch = smoothstep(0.0, 0.35, uPhase) * 1.08;
          float reveal = 1.0 - smoothstep(etch - 0.08, etch, vUv.x);
          if(reveal <= 0.005) discard;
          float across = 1.0 - abs(vUv.y - 0.5) * 2.0;
          float n = fbm(vec2(vUv.x * 10.0, vUv.y * 4.0) + uSeed);
          float fissure = pow(sat(across), 1.6);
          float pulse = 0.8 + 0.2 * sin(uTime * 4.5 - vUv.x * 8.0);
          float fade = uFadeTail > 0.5 ? uEnv : smoothstep(0.0, 0.08, uPhase);
          vec3 col = rampPalette(sat(fissure * 0.85 + n * 0.2), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity * pulse, sat(fissure * reveal * fade));
        }
      `});o.mesh("ground-cracks",l,h,4);let m=new a.PlaneGeometry(2,2).rotateX(-Math.PI*.5),f=y(e,{uniforms:d,blending:a.NormalBlending,vertex:`
        uniform float uRadius;
        varying vec2 vUv;
        void main(){
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * uRadius, 0.035, position.z * uRadius, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uPhase, uEnv, uFadeTail, uSeed;
        varying vec2 vUv;
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if(r > 1.0) discard;
          float n = fbm(p * 4.0 + uSeed);
          float fade = uFadeTail > 0.5 ? uEnv : smoothstep(0.0, 0.1, uPhase);
          float alpha = exp(-r * r * 3.2) * (0.45 + 0.35 * n) * fade;
          gl_FragColor = vec4(uShadow * 0.25, sat(alpha));
        }
      `});return o.mesh("ground-scorch",m,f,2),{update(p){let g=F(p,e,t,"once");d.uTime.value=g.t,d.uPhase.value=g.p,d.uEnv.value=g.env},dispose:()=>o.dispose()}}});G({...D("blk-crater-burst"),build(e,t){let o=C(e),a=e.T,i={...U(e),uRadius:{value:t.radius},uBlastH:{value:t.blastHeight}};i.uIntensity.value=t.intensity;let u=new a.PlaneGeometry(2,2).rotateX(-Math.PI*.5),s=y(e,{uniforms:i,vertex:`
        uniform float uPhase, uRadius;
        varying vec2 vUv;
        void main(){
          vUv = uv;
          float r = uRadius * (0.45 + 0.65 * smoothstep(0.0, 0.22, uPhase));
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x * r, 0.04, position.z * r, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uPhase, uEnv, uIntensity, uLook, uSeed;
        varying vec2 vUv;
        ${M}
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if(r > 1.0) discard;
          float n = fbm(p * 5.0 + uSeed);
          float rim = exp(-pow((r - 0.72) * 8.0, 2.0));
          float core = exp(-r * r * 5.0) * (1.0 - smoothstep(0.25, 0.85, uPhase));
          vec3 col = rampPalette(sat(core + rim * 0.65 + n * 0.15), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat((rim * 0.8 + core) * uEnv));
        }
      `});o.mesh("crater-rim",u,s,3);let n=Math.max(12,Math.round(28*e.lodFactor)),v=new a.CylinderGeometry(.95,.42,1,n,8,!0).translate(0,.5,0),c=y(e,{uniforms:i,vertex:`
        uniform float uPhase, uRadius, uBlastH;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          float pop = smoothstep(0.0, 0.18, uPhase) * (1.0 - smoothstep(0.55, 0.96, uPhase));
          float rad = uRadius * 0.58 * (0.65 + 0.55 * pop);
          float h = uBlastH * smoothstep(0.0, 0.25, uPhase) * (1.0 - 0.35 * smoothstep(0.6, 1.0, uPhase));
          vec3 p = vec3(position.x * rad, position.y * h, position.z * rad);
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook, uSeed;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        ${M}
        void main(){
          float n = fbm(vec2(vUv.x * 6.0, vUv.y * 5.0 - uTime * 5.0) + uSeed);
          float vFade = smoothstep(0.0, 0.12, vUv.y) * (1.0 - smoothstep(0.6, 1.0, vUv.y));
          float heat = sat((1.0 - vUv.y * 0.65) + n * 0.25);
          vec3 col = rampPalette(heat, uShadow, uMid, uHigh);
          float alpha = vFade * smoothstep(0.2, 0.85, n + 0.3) * (1.0 - smoothstep(0.5, 0.95, uPhase)) * uEnv;
          gl_FragColor = vec4(col * uIntensity, sat(alpha));
        }
      `});o.mesh("crater-blast-column",v,c,5);let r=Math.max(4,Math.round(t.rockCount*e.lodFactor)),l=ze(e,1.2,211);o.trackGeo(l);let d=e.geo.seededArray(r,4,e.jumpRng(213)),h=e.geo.instancedFrom(l,r,{aSeed:[d,4]}),m=y(e,{uniforms:i,blending:a.NormalBlending,depthWrite:!0,vertex:`
        uniform float uTime, uPhase, uRadius, uBlastH;
        attribute vec4 aSeed;
        varying vec3 vNorm;
        varying float vHeat;
        void main(){
          float a = aSeed.x * 6.2831853;
          float t = uTime;
          float vRad = uRadius * (0.7 + 1.2 * aSeed.y);
          float vUp = uBlastH * (1.2 + 1.1 * aSeed.z);
          float spin = t * (3.0 + 5.0 * aSeed.w);
          float c = cos(spin), s = sin(spin);
          float sz = (0.12 + 0.16 * aSeed.w) * (1.0 - smoothstep(0.75, 1.0, uPhase));
          vec3 lp = position * sz;
          lp = vec3(lp.x * c - lp.y * s, lp.x * s + lp.y * c, lp.z);
          vec3 center = vec3(cos(a) * vRad * t, max(0.08, vUp * t - 4.9 * t * t), sin(a) * vRad * t);
          vNorm = normalize(normalMatrix * normal);
          vHeat = 1.0 - smoothstep(0.15, 0.75, uPhase);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(center + lp, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uLook;
        varying vec3 vNorm;
        varying float vHeat;
        ${M}
        void main(){
          float ndl = sat(dot(normalize(vNorm), normalize(vec3(-0.4, 0.85, 0.4))) * 0.6 + 0.4);
          vec3 rock = mix(uShadow * 0.45, uMid * 0.65, ndl) + uHigh * vHeat * 0.45;
          gl_FragColor = vec4(rock, sat(uEnv));
        }
      `});o.mesh("crater-rocks",h,m,4);let f="#"+new a.Color(e.palette[2]).getHexString();return{update(p){let g=F(p,e,t,"once");i.uTime.value=g.t,i.uPhase.value=g.p,i.uEnv.value=g.env;let x=_(.02,.12,g.p)*(1-_(.2,.8,g.p));x>.01&&e.emitLight({color:f,position:[0,1.1,0],intensity:6.5*x,distance:10})},dispose:()=>o.dispose()}}});G({...D("blk-fracture-debris"),build(e,t){let o=C(e),a=e.T,i=Math.max(4,Math.round(t.count*e.lodFactor)),u=ze(e,1.4,221);o.trackGeo(u);let s=e.geo.seededArray(i,4,e.jumpRng(223)),n=e.geo.instancedFrom(u,i,{aSeed:[s,4]}),v={...U(e),uRadius:{value:t.radius},uBlast:{value:t.blastSpeed},uLevitate:{value:t.levitate},uSize:{value:t.shardSize},uSpin:{value:t.spinRate},uGravity:{value:-9.81},uVortexPos:{value:new a.Vector3(0,1.5,0)},uVortexStrength:{value:0}},c=y(e,{uniforms:v,blending:a.NormalBlending,depthWrite:!0,vertex:`
        uniform float uTime, uPhase, uRadius, uBlast, uLevitate, uSize, uSpin, uGravity, uVortexStrength;
        uniform vec3 uVortexPos;
        attribute vec4 aSeed;
        varying vec3 vNorm;
        varying float vRim;
        void main(){
          float a = aSeed.x * 6.2831853;
          float r0 = uRadius * (0.2 + 0.8 * aSeed.y);
          vec3 p0 = vec3(cos(a) * r0, 0.15 + 0.4 * aSeed.z, sin(a) * r0);
          vec3 dir = normalize(vec3(cos(a), 0.7 + 0.9 * aSeed.w, sin(a)));
          float t = uTime;
          // Ballistic path
          vec3 pBall = p0 + dir * (uBlast * (0.5 + 0.6 * aSeed.z)) * t + vec3(0.0, 0.5 * uGravity * t * t, 0.0);
          if(pBall.y < 0.08) pBall.y = 0.08;
          // Levitated / vortex orbital path
          float isLev = step(aSeed.w, uLevitate + clamp(uVortexStrength * 0.25, 0.0, 0.75));
          float orbitA = a + t * (1.2 + uVortexStrength * 0.8);
          float orbitR = mix(r0, max(0.35, r0 * 0.65), smoothstep(0.0, 0.6, uPhase));
          vec3 pOrbit = uVortexPos + vec3(cos(orbitA) * orbitR, (aSeed.z - 0.3) * 1.4 + sin(t * 2.2 + aSeed.x * 8.0) * 0.25, sin(orbitA) * orbitR);
          vec3 center = mix(pBall, pOrbit, isLev);
          float ang = t * uSpin * (0.5 + aSeed.y);
          float c = cos(ang), s = sin(ang);
          float sz = uSize * (0.65 + 0.7 * aSeed.z) * (1.0 - smoothstep(0.84, 1.0, uPhase));
          vec3 lp = position * sz;
          lp = vec3(lp.x * c - lp.z * s, lp.y, lp.x * s + lp.z * c);
          vNorm = normalize(normalMatrix * normal);
          vRim = isLev;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(center + lp, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uLook;
        varying vec3 vNorm;
        varying float vRim;
        ${M}
        void main(){
          float ndl = sat(dot(normalize(vNorm), normalize(vec3(-0.35, 0.85, 0.45))) * 0.65 + 0.35);
          vec3 col = mix(uShadow * 0.55, uMid, ndl) + uHigh * (0.15 + 0.35 * vRim);
          gl_FragColor = vec4(col, sat(uEnv));
        }
      `});return o.mesh("fracture-debris",n,c,4),{update(r){let l=F(r,e,t,"once");v.uTime.value=l.t,v.uPhase.value=l.p,v.uEnv.value=l.env;let d=e.fields([0,.8,0]);if(v.uGravity.value=d.gravity?.[1]??-9.81,d.vortex){let h=d.vortex.position??[0,1.5,0];v.uVortexPos.value.set(h[0],h[1],h[2]),v.uVortexStrength.value=d.vortex.strength??1}else v.uVortexStrength.value=0},dispose:()=>o.dispose()}}});G({...D("blk-vortex-singularity"),build(e,t){let o=C(e),a=e.T,i=Math.max(12,Math.round(32*e.lodFactor)),u={...U(e),uCoreR:{value:t.coreRadius},uHaloR:{value:t.haloRadius},uSwirl:{value:t.swirlSpeed}};u.uIntensity.value=t.intensity;let s=new a.SphereGeometry(1,i,Math.max(8,Math.round(i*.75))),n=y(e,{uniforms:u,blending:a.NormalBlending,depthWrite:!0,vertex:`
        uniform float uPhase, uCoreR;
        varying vec3 vNorm, vView;
        void main(){
          float grow = smoothstep(0.0, 0.22, uPhase) * (1.0 - smoothstep(0.86, 1.0, uPhase));
          float r = uCoreR * (0.3 + 0.75 * grow);
          vec3 p = position * r + vec3(0.0, 1.4, 0.0);
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec3 vNorm, vView;
        ${M}
        void main(){
          float ndv = abs(dot(normalize(vNorm), normalize(vView)));
          float rim = pow(1.0 - ndv, 4.4);
          float razor = pow(1.0 - ndv, 8.5);
          vec3 abyss = vec3(0.004, 0.004, 0.008);
          vec3 einsteinRim = mix(uMid * 0.9, vec3(1.0, 0.99, 1.0) * 2.4, sat(razor * 1.4));
          vec3 col = mix(abyss, einsteinRim * uIntensity, sat(rim * 1.15));
          gl_FragColor = vec4(col, sat((0.97 + 0.03 * rim) * uEnv));
        }
      `});o.mesh("vortex-core",s,n,4);let v=new a.PlaneGeometry(2,2),c=y(e,{uniforms:u,vertex:`
        uniform float uPhase, uHaloR;
        varying vec2 vUv;
        void main(){
          vUv = uv;
          float r = uHaloR * (0.55 + 0.55 * smoothstep(0.0, 0.3, uPhase));
          vec3 p = vec3(position.x * r, 1.4 + position.y * r * 0.36, position.y * r * 0.93);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook, uSwirl, uSeed;
        varying vec2 vUv;
        ${M}
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if(r > 1.0) discard;
          float a = atan(p.y, p.x);
          float swirlA = a + 4.2 / max(0.16, r) - uTime * uSwirl * 3.1;
          float n = fbm(vec2(cos(swirlA) * r * 3.4, sin(swirlA) * r * 3.4) + uSeed);
          float spiralWave = smoothstep(0.28, 0.92, sin(swirlA * 3.0 + n * 2.2) * 0.5 + 0.5);
          float ring = exp(-pow((r - 0.52) * 5.2, 2.0)) * (0.35 + 0.85 * spiralWave);
          float einstein = exp(-pow((r - 0.28) * 14.0, 2.0));
          float doppler = 0.65 + 0.35 * cos(a - 0.8);
          vec3 indigo = mix(uShadow * 0.55, vec3(0.14, 0.18, 0.42), 0.5);
          vec3 silverWhite = mix(uHigh, vec3(0.95, 0.97, 1.0) * 1.45, 0.65);
          vec3 col = mix(indigo, silverWhite, sat(spiralWave * 0.72 + einstein * 0.95));
          col = mix(col, vec3(1.0, 0.99, 1.0) * 1.9, einstein * 0.85);
          float alpha = sat((ring + einstein * 1.15) * doppler * (1.0 - smoothstep(0.84, 1.0, r)) * uEnv);
          gl_FragColor = vec4(col * uIntensity, alpha);
        }
      `});o.mesh("vortex-halo",v,c,5);let r=Math.max(6,Math.round(t.wispCount*e.lodFactor)),l=e.geo.seededArray(r,4,e.jumpRng(231)),d=e.geo.instancedPlane({count:r,attributes:{aSeed:[l,4]}}),h=y(e,{uniforms:u,vertex:`
        uniform float uTime, uCoreR, uHaloR, uSwirl;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vFade;
        ${ve}
        void main(){
          vUv = uv;
          float life = fract(aSeed.x + uTime * (0.55 + 0.5 * aSeed.y));
          float r = mix(uHaloR * 1.15, uCoreR * 0.8, life);
          float a = aSeed.z * 6.2831853 + life * uSwirl * 3.5;
          float y = 1.4 + (aSeed.w - 0.5) * 1.4 * (1.0 - life);
          vec3 p = vec3(cos(a) * r, y, sin(a) * r);
          vec3 vel = normalize(vec3(-sin(a) * r - cos(a) * 0.8, (1.4 - y) * 0.5, cos(a) * r - sin(a) * 0.8));
          vFade = sin(life * 3.14159265);
          float sz = 0.05 + 0.06 * aSeed.y;
          gl_Position = projectionMatrix * streakMV(p, vel, position.xy, sz * 0.6, sz * 3.2);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying float vFade;
        ${M}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.6);
          vec3 col = rampPalette(vFade, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
        }
      `});o.mesh("vortex-wisps",d,h,6);let m="#"+new a.Color(e.palette[1]).getHexString();return{update(f){let p=F(f,e,t,"once");u.uTime.value=p.t,u.uPhase.value=p.p,u.uEnv.value=p.env;let g=_(.65,.82,p.p)*(1-_(.86,1,p.p));p.env>.02&&e.emitLight({color:m,position:[0,1.4,0],intensity:4*p.env,distance:10}),t.postStrength>0&&g>.01&&e.emitPost({whiteout:t.postStrength*.4*g,bloomSpike:t.postStrength*2.4*g,exposureBoost:1+t.postStrength*.6*g})},dispose:()=>o.dispose()}}});G({...D("blk-shockwave-ring"),build(e,t){let o=C(e),a=e.T,i=Math.max(16,Math.round(48*e.lodFactor)),u=Math.max(8,Math.round(14*e.lodFactor)),s={...U(e),uMaxR:{value:t.maxRadius},uTubeR:{value:t.tubeRadius}};s.uIntensity.value=t.intensity;let n=new a.Group;n.position.set(0,1.2,0),n.rotation.set(t.tiltX*le,0,t.tiltZ*le),o.add(n);let v=new a.TorusGeometry(1,.12,u,i),c=y(e,{uniforms:s,vertex:`
        uniform float uPhase, uMaxR, uTubeR;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          float expand = 0.15 + 0.85 * (1.0 - pow(1.0 - sat(uPhase), 2.8));
          float r = uMaxR * expand;
          float thick = uTubeR * (1.2 - 0.7 * sat(uPhase));
          // Re-extrude torus ring smoothly around unit circle
          vec3 ringPos = normalize(vec3(position.x, position.y, 0.0));
          vec3 offset = position - ringPos;
          vec3 p = ringPos * r + offset * (thick / 0.12);
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uPhase, uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        ${M}
        void main(){
          float fres = 1.0 - abs(dot(normalize(vNorm), normalize(vView)));
          float ripple = 0.75 + 0.25 * sin(vUv.x * 37.699 - uTime * 8.0);
          float fade = (1.0 - smoothstep(0.45, 1.0, uPhase)) * smoothstep(0.0, 0.06, uPhase);
          vec3 col = rampPalette(sat(fres * 0.7 + 0.3), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat((0.4 + 0.6 * fres) * ripple * fade * uEnv));
        }
      `});o.mesh("shockwave-torus",v,c,5,n);let r=new a.PlaneGeometry(2,2),l=y(e,{uniforms:s,vertex:`
        uniform float uPhase, uMaxR;
        varying vec2 vUv;
        void main(){
          vUv = uv;
          float r = uMaxR * (0.2 + 0.9 * (1.0 - pow(1.0 - sat(uPhase), 2.8)));
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy * r, 0.0, 1.0);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uPhase, uEnv, uIntensity, uLook;
        varying vec2 vUv;
        ${M}
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float ring = exp(-pow((r - 0.85) * 12.0, 2.0));
          float fade = 1.0 - smoothstep(0.4, 1.0, uPhase);
          vec3 col = rampPalette(ring, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(ring * 0.75 * fade * uEnv));
        }
      `});return o.mesh("shockwave-mach-disc",r,l,4,n),{update(d){let h=F(d,e,t,"once");s.uTime.value=h.t,s.uPhase.value=h.p,s.uEnv.value=h.env},dispose:()=>o.dispose()}}});G({...D("blk-aura-halo"),build(e,t){let o=C(e),a=e.T,i=Math.max(14,Math.round(32*e.lodFactor)),u=Math.max(6,Math.round(12*e.lodFactor)),s={...U(e),uRadius:{value:t.radius},uHeight:{value:t.height},uRise:{value:t.riseSpeed}};s.uIntensity.value=t.intensity;let n=new a.CylinderGeometry(1.18,.85,1,i,u,!0).translate(0,.5,0),v=y(e,{uniforms:s,vertex:`
        uniform float uTime, uRadius, uHeight, uRise;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          float flare = 1.0 + 0.1 * sin(uv.y * 8.0 - uTime * uRise * 4.0 + uv.x * 12.566);
          vec3 p = vec3(position.x * uRadius * flare, position.y * uHeight, position.z * uRadius * flare);
          vNorm = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uTime, uEnv, uIntensity, uLook, uRise, uSeed;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        ${M}
        void main(){
          float fres = pow(1.0 - abs(dot(normalize(vNorm), normalize(vView))), 1.5);
          float n = fbm(vec2(vUv.x * 7.0, vUv.y * 4.5 - uTime * uRise * 2.2) + uSeed);
          float streaks = smoothstep(0.25, 0.85, n + 0.25 * sin(vUv.x * 24.0 + n * 3.0));
          float vFade = smoothstep(0.0, 0.18, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
          vec3 col = rampPalette(sat(1.0 - vUv.y * 0.6 + n * 0.25), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(streaks * vFade * (0.45 + 0.65 * fres) * uEnv));
        }
      `});o.mesh("aura-cylinder",n,v,4);let c=Math.max(4,Math.round(t.wispCount*e.lodFactor)),r=e.geo.seededArray(c,4,e.jumpRng(241)),l=e.geo.instancedPlane({count:c,attributes:{aSeed:[r,4]}}),d=y(e,{uniforms:s,vertex:`
        uniform float uTime, uRadius, uHeight, uRise;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vFade;
        ${ve}
        void main(){
          vUv = uv;
          float h = fract(aSeed.x + uTime * uRise * (0.32 + 0.25 * aSeed.y));
          float a = aSeed.z * 6.2831853 + uTime * 0.7;
          float r = uRadius * (0.7 + 0.45 * aSeed.w);
          vec3 p = vec3(cos(a) * r, h * uHeight, sin(a) * r);
          vFade = sin(h * 3.14159265);
          float sz = 0.06 + 0.06 * aSeed.w;
          gl_Position = projectionMatrix * streakMV(p, vec3(0.0, 1.0, 0.0), position.xy, sz * 0.65, sz * 2.8);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying float vFade;
        ${M}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 3.6);
          vec3 col = rampPalette(vFade, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(m * vFade * uEnv));
        }
      `});return o.mesh("aura-wisps",l,d,5),{update(h){let m=F(h,e,t,"loop");s.uTime.value=m.t,s.uPhase.value=m.p,s.uEnv.value=m.env},dispose:()=>o.dispose()}}});G({...D("blk-dust-shaft"),build(e,t){let o=C(e),a=e.T,i=Math.max(12,Math.round(28*e.lodFactor)),u={...U(e),uRadius:{value:t.radius},uHeight:{value:t.height}};u.uIntensity.value=t.intensity;let s=new a.Group;s.rotation.z=t.tilt*le,o.add(s);let n=new a.CylinderGeometry(.45,1.25,1,i,4,!0).translate(0,.5,0),v=y(e,{uniforms:u,vertex:`
        uniform float uRadius, uHeight;
        varying vec2 vUv;
        varying vec3 vNorm, vView;
        void main(){
          vUv = uv;
          vec3 p = vec3(position.x * uRadius, position.y * uHeight, position.z * uRadius);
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
        ${M}
        void main(){
          float softEdge = pow(abs(dot(normalize(vNorm), normalize(vView))), 1.45);
          float rays = 0.65 + 0.35 * sin(vUv.x * 25.1327 + uTime * 0.4 + uSeed);
          float vFade = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.65, 1.0, vUv.y));
          vec3 col = rampPalette(sat(vUv.y * 0.5 + 0.4), uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(softEdge * rays * vFade * 0.42 * uEnv));
        }
      `});o.mesh("dust-shaft-cone",n,v,3,s);let c=Math.max(4,Math.round(t.moteCount*e.lodFactor)),r=e.geo.seededArray(c,4,e.jumpRng(251)),l=e.geo.instancedPlane({count:c,attributes:{aSeed:[r,4]}}),d=y(e,{uniforms:u,vertex:`
        uniform float uTime, uRadius, uHeight;
        attribute vec4 aSeed;
        varying vec2 vUv;
        varying float vTwinkle;
        ${ve}
        void main(){
          vUv = uv;
          float h = fract(aSeed.x + uTime * 0.06);
          float a = aSeed.y * 6.2831853 + sin(uTime * 0.4 + aSeed.z * 8.0) * 0.4;
          float r = uRadius * mix(1.1, 0.45, h) * (0.15 + 0.8 * aSeed.z);
          vec3 p = vec3(cos(a) * r, h * uHeight, sin(a) * r);
          vTwinkle = 0.45 + 0.55 * sin(uTime * 2.2 + aSeed.w * 20.0);
          float sz = 0.03 + 0.04 * aSeed.w;
          gl_Position = projectionMatrix * billboardMV(p, position.xy * sz);
        }
      `,fragment:`
        uniform vec3 uShadow, uMid, uHigh;
        uniform float uEnv, uIntensity, uLook;
        varying vec2 vUv;
        varying float vTwinkle;
        ${M}
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float m = exp(-dot(d, d) * 4.0);
          vec3 col = rampPalette(vTwinkle, uShadow, uMid, uHigh);
          gl_FragColor = vec4(col * uIntensity, sat(m * vTwinkle * 0.85 * uEnv));
        }
      `});return o.mesh("dust-shaft-motes",l,d,5,s),{update(h){let m=F(h,e,t,"loop");u.uTime.value=m.t,u.uPhase.value=m.p,u.uEnv.value=m.env},dispose:()=>o.dispose()}}});G({...D("blk-light-pulse"),build(e,t){let o=C(e),a=e.T,i="#"+new a.Color(e.palette[2]).getHexString(),u={...U(e),uFlareSize:{value:t.flareSize}},s=null;if(t.flareSize>.01){let n=new a.PlaneGeometry(2,2),v=y(e,{uniforms:u,vertex:`
          uniform float uFlareSize, uEnv;
          varying vec2 vUv;
          ${ve}
          void main(){
            vUv = uv;
            float sz = uFlareSize * (0.5 + 0.8 * uEnv);
            gl_Position = projectionMatrix * billboardMV(vec3(0.0, ${t.height.toFixed(2)}, 0.0), position.xy * sz);
          }
        `,fragment:`
          uniform vec3 uShadow, uMid, uHigh;
          uniform float uEnv, uLook;
          varying vec2 vUv;
          ${M}
          void main(){
            vec2 d = (vUv - 0.5) * 2.0;
            float r = length(d);
            float m = exp(-r * r * 6.0);
            vec3 col = rampPalette(m, uShadow, uMid, uHigh);
            gl_FragColor = vec4(col * 1.4, sat(m * uEnv));
          }
        `});s=o.mesh("light-pulse-flare",n,v,6)}return{update(n){let v=F(n,e,t,"once"),c=Math.max(.05,Math.min(.9,t.peakAt)),r=_(0,c,v.p),l=1-_(c,1,v.p),d=t.pulseHz>0?.72+.28*Math.sin(v.t*t.pulseHz*Math.PI*2):1,h=r*l*d;u.uTime.value=v.t,u.uPhase.value=v.p,u.uEnv.value=h,s&&(s.visible=h>.005),e.emitLight({color:i,position:[0,t.height,0],intensity:t.intensity*h,distance:t.distance})},dispose:()=>o.dispose()}}});G({...D("blk-post-cue"),build(e,t){let o=C(e),a=e.T,i={...U(e),uGlow:{value:t.markerGlow}},u=null;if(t.markerGlow>.01){let s=new a.PlaneGeometry(2,2),n=y(e,{uniforms:i,vertex:`
          uniform float uEnv;
          varying vec2 vUv;
          ${ve}
          void main(){
            vUv = uv;
            float sz = 0.75 * (0.4 + 0.8 * uEnv);
            gl_Position = projectionMatrix * billboardMV(vec3(0.0, 1.2, 0.0), position.xy * sz);
          }
        `,fragment:`
          uniform vec3 uShadow, uMid, uHigh;
          uniform float uEnv, uGlow, uLook;
          varying vec2 vUv;
          ${M}
          void main(){
            vec2 p = (vUv - 0.5) * 2.0;
            float r = length(p);
            float ring = exp(-pow((r - 0.6) * 8.0, 2.0)) + exp(-r * r * 7.0) * 0.6;
            vec3 col = rampPalette(ring, uShadow, uMid, uHigh);
            gl_FragColor = vec4(col, sat(ring * uGlow * uEnv));
          }
        `});u=o.mesh("post-cue-marker",s,n,6)}return{update(s){let n=F(s,e,t,"once"),v=Math.max(.05,Math.min(.9,t.peakAt)),c=_(0,v,n.p)*(1-_(v,1,n.p));i.uTime.value=n.t,i.uPhase.value=n.p,i.uEnv.value=c,u&&(u.visible=c>.005),e.emitPost({whiteout:t.whiteout*c,bloomSpike:t.bloomSpike*c,exposureBoost:1+(t.exposureBoost-1)*c})},dispose:()=>o.dispose()}}});var He=`
uniform vec3 uShadow;
uniform vec3 uMid;
uniform vec3 uHigh;
uniform float uTime;
uniform float uPhase;
uniform float uEnv;
uniform float uSeed;
uniform float uIntensity;
varying vec2 vUv;
varying vec3 vNormalV;
varying vec3 vPos;
`;G({id:"blk-aurora-weave",name:"Aurora Weave",description:"Harmonic iridescent ribbon weave with Fresnel cosine-spectrum shading and flowing sine ripples.",type:"aura",role:"ambient",archetype:"aura-trail",element:"Air",scale:"epic",playback:"loop",duration:4.5,params:{radius:{type:"number",default:2.2,minimum:.6,maximum:6,label:"Span Radius"},height:{type:"number",default:2.4,minimum:.5,maximum:6,label:"Curtain Height"},ribbonCount:{type:"integer",default:4,minimum:1,maximum:8,label:"Weave Ribbons"},waveSpeed:{type:"number",default:1.2,minimum:.1,maximum:4,label:"Wave Speed"},iridescence:{type:"number",default:.85,minimum:0,maximum:2,label:"Iridescence"},intensity:{type:"number",default:1.5,minimum:.2,maximum:4,label:"Intensity"}},anchors:{origin:[0,1.2,0],peak:[0,2.8,0]},events:[{at:.5,type:"phase:PeakWeave",power:.6,span:.4}],actions:["start","stop","fade"],build(e,t){let o=e.T,a=C(e),i=Math.max(1,Math.min(8,Math.round((t.ribbonCount??4)*(e.lod>=2?.5:1)))),u=t.radius??2.2,s=t.height??2.4,n=t.waveSpeed??1.2,v=t.iridescence??.85,c=e.lod>=2?28:56,r=U(e);r.uIrid={value:v};let l=[];for(let d=0;d<i;d++){let h=new o.CylinderGeometry(u*(.65+.14*d),u*(.75+.12*d),s,c,8,!0),m=h.attributes.position;for(let g=0;g<m.count;g++){let x=m.getX(g),B=m.getY(g),T=m.getZ(g),R=Math.atan2(T,x),O=1+.16*Math.sin(R*(3+d)+B*1.4);m.setXYZ(g,x*O,B,T*O)}h.computeVertexNormals();let f=Ie({uniforms:{...r,uIdx:{value:d}},vertexShader:"varying vec2 vUv;varying vec3 vNormalV;varying vec3 vPos;uniform float uTime;uniform float uIdx;void main(){vUv=uv;vPos=position;vec3 p=position;float a=atan(p.z,p.x);p.x+=0.14*sin(a*3.0+uTime*(1.1+0.2*uIdx)+p.y);p.z+=0.14*cos(a*3.0-uTime*0.9);vNormalV=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}",fragmentShader:He+`uniform float uIrid;uniform float uIdx;
          void main(){
            float yFade=sin(3.14159*vUv.y);
            float seam=sin(vUv.x*6.28318*(3.0+uIdx)+uTime*1.8+sin(vUv.y*5.0-uTime));
            float w=0.5+0.5*seam;
            float spec=pow(w,2.2)*yFade;
            vec3 prism=0.5+0.5*cos(6.28318*(vUv.x*1.5+vUv.y*0.6+uTime*0.12+vec3(0.0,0.33,0.67)));
            vec3 base=mix(uMid,uHigh,smoothstep(0.25,0.9,w));
            vec3 col=mix(base,prism*uHigh*1.25,uIrid*0.55)*(0.45+spec*1.65)*uIntensity;
            float alpha=clamp(spec*yFade*uEnv*(0.52+0.3*w),0.0,0.95);
            gl_FragColor=vec4(col,alpha);
          }`,transparent:!0,blending:o.AdditiveBlending,depthWrite:!1,side:o.DoubleSide}),p=a.mesh("aurora_ribbon_"+d,h,f,2);p.position.y=s*.48+d*.08,l.push(p)}return{update(d){let h=F(d,e,t,"loop");r.uTime.value=h.t*n,r.uPhase.value=h.p,r.uEnv.value=h.env,r.uIntensity.value=t.intensity??1.5;for(let m=0;m<l.length;m++)l[m].material.uniforms.uTime.value=r.uTime.value,l[m].material.uniforms.uEnv.value=r.uEnv.value,l[m].material.uniforms.uIntensity.value=r.uIntensity.value,l[m].rotation.y=h.t*n*(m%2?.18:-.24)+m*.7},dispose:()=>a.dispose()}}});G({id:"blk-orbital-helix",name:"Orbital Helix",description:"Twin counter-rotating luminous energy helices with trailing sparks and core mist inspired by AzureHelix.",type:"rift",role:"support",archetype:"vortex-gravity",element:"Arcane",scale:"medium",playback:"loop",duration:4,params:{radius:{type:"number",default:1.4,minimum:.3,maximum:4,label:"Orbit Radius"},height:{type:"number",default:2.8,minimum:.6,maximum:7,label:"Helix Height"},turns:{type:"number",default:1.8,minimum:.5,maximum:5,label:"Helix Turns"},sparkCount:{type:"integer",default:64,minimum:8,maximum:160,label:"Stardust Count"},intensity:{type:"number",default:1.6,minimum:.3,maximum:4,label:"Intensity"}},anchors:{origin:[0,0,0],core:[0,1.4,0]},events:[{at:.5,type:"phase:Conjunction",power:.75,span:.35}],actions:["start","stop","fade"],build(e,t){let o=e.T,a=C(e),i=t.radius??1.4,u=t.height??2.8,s=t.turns??1.8,n=U(e),v=e.lod>=2?48:96,c=p=>{let g=[];for(let x=0;x<=v;x++){let B=x/v,T=p*B*Math.PI*2*s,R=i*(.45+.55*Math.sin(Math.PI*B));g.push(new o.Vector3(Math.cos(T)*R,.2+B*u,Math.sin(T)*R))}return new o.TubeGeometry(new o.CatmullRomCurve3(g),v,.065,e.lod>=2?5:8,!1)},r=new o.Group;a.add(r);for(let p of[1,-1]){let g=c(p),x=Ie({uniforms:{...n,uSign:{value:p}},vertexShader:"varying vec2 vUv;varying vec3 vNormalV;varying vec3 vPos;void main(){vUv=uv;vPos=position;vNormalV=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:He+`uniform float uSign;
          void main(){
            float endFade=sin(3.14159*vUv.x);
            float pulse=0.55+0.45*sin(vUv.x*18.0-uTime*5.0*uSign);
            vec3 c=uSign>0.0?mix(uMid,uHigh,pulse):mix(uShadow*2.0+uMid,uHigh,pulse*0.8);
            float a=clamp(endFade*pulse*uEnv,0.0,1.0);
            gl_FragColor=vec4(c*uIntensity*1.4,a);
          }`,transparent:!0,blending:o.AdditiveBlending,depthWrite:!1});a.mesh(p>0?"helix_a":"helix_b",g,x,3,r)}let l=Math.max(8,Math.round((t.sparkCount??64)*(e.lod>=2?.45:1))),d=new Float32Array(l*3),h=new o.BufferGeometry;for(let p=0;p<l;p++){let g=p/l,x=g*Math.PI*6.2,B=i*(.35+.7*Math.sin(Math.PI*g));d[p*3]=Math.cos(x)*B,d[p*3+1]=.2+g*u,d[p*3+2]=Math.sin(x)*B}h.setAttribute("position",new o.BufferAttribute(d,3));let m=new o.PointsMaterial({color:e.palette[2],size:.11,transparent:!0,blending:o.AdditiveBlending,depthWrite:!1}),f=new o.Points(h,m);return a.trackGeo(h),a.trackMat(m),r.add(f),{update(p){let g=F(p,e,t,"loop");r.rotation.y=g.t*1.65;for(let x of r.children)x.material?.uniforms&&(x.material.uniforms.uTime.value=g.t,x.material.uniforms.uEnv.value=g.env,x.material.uniforms.uIntensity.value=t.intensity??1.6);m.opacity=re(.85*g.env,0,1)},dispose:()=>a.dispose()}}});G({id:"blk-astral-bloom",name:"Astral Bloom",description:"Parametric multi-tier lotus petal surface with luminous vein filigree and pulsing astral star core.",type:"seal",role:"support",archetype:"rune-seal",element:"Light",scale:"epic",playback:"loop",duration:5,params:{radius:{type:"number",default:2.1,minimum:.6,maximum:5.5,label:"Bloom Radius"},petals:{type:"integer",default:8,minimum:4,maximum:16,label:"Petal Lobes"},cupDepth:{type:"number",default:.85,minimum:.1,maximum:2,label:"Cup Depth"},spin:{type:"number",default:.45,minimum:-3,maximum:3,label:"Spin Speed"},intensity:{type:"number",default:1.6,minimum:.3,maximum:4,label:"Intensity"}},anchors:{origin:[0,1.2,0],core:[0,1.2,0]},events:[{at:.5,type:"phase:FullBloom",power:.9,span:.4}],actions:["start","stop","fade"],build(e,t){let o=e.T,a=C(e),i=t.radius??2.1,u=re(Math.round(t.petals??8),4,16),s=t.cupDepth??.85,n=e.lod>=2?10:18,v=e.lod>=2?48:96,c=U(e);c.uLobes={value:u};let r=new o.Group;r.position.y=1.25,a.add(r);for(let l of[0,1]){let d=new o.RingGeometry(.06,i*(l?.74:1),v,n),h=d.attributes.position;for(let f=0;f<h.count;f++){let p=h.getX(f),g=h.getY(f),x=Math.hypot(p,g)/i,B=Math.atan2(g,p),T=Math.cos(u*(B+.38*x)+l*.35),R=s*(l?1.15:.78)*(x*x*(.65+.42*T));h.setXYZ(f,p,R,g)}d.computeVertexNormals();let m=Ie({uniforms:{...c,uTier:{value:l}},vertexShader:"varying vec2 vUv;varying vec3 vNormalV;varying vec3 vPos;void main(){vUv=uv;vPos=position;vNormalV=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:He+`uniform float uLobes;uniform float uTier;
          void main(){
            float r=length(vPos.xz)/2.2;
            float a=atan(vPos.z,vPos.x);
            float phase=uTime*1.4;
            float swirl=a+0.48*r+0.12*sin(phase-r*5.0);
            float petal=0.5+0.5*cos(uLobes*swirl+phase*(uTier>0.5?-1.0:1.0));
            float blade=0.22+0.68*pow(petal,0.62);
            float edge=r-blade*(0.92+0.06*sin(phase*2.0));
            float rim=exp(-48.0*abs(edge));
            float vein=exp(-28.0*abs(sin(uLobes*0.5*swirl+phase*0.5)))*smoothstep(0.08,0.28,r);
            float star=exp(-9.0*r)+exp(-65.0*min(abs(vPos.x),abs(vPos.z)))*exp(-2.2*r);
            float lum=(rim*1.2+vein*0.65+star*1.15+0.28*petal*smoothstep(1.0,0.2,r))*uIntensity;
            vec3 tint=mix(uMid,uHigh,clamp(rim+star*0.8,0.0,1.0));
            float alpha=clamp(lum*0.62*uEnv*smoothstep(1.18,0.55,r),0.0,0.96);
            gl_FragColor=vec4(tint*lum,alpha);
          }`,transparent:!0,blending:o.AdditiveBlending,depthWrite:!1,side:o.DoubleSide});a.mesh("petal_tier_"+l,d,m,3+l,r)}return{update(l){let d=F(l,e,t,"loop");r.rotation.y=d.t*(t.spin??.45);for(let h of r.children)h.material.uniforms.uTime.value=d.t,h.material.uniforms.uEnv.value=d.env,h.material.uniforms.uIntensity.value=t.intensity??1.6},dispose:()=>a.dispose()}}});G({id:"blk-crystal-vein",name:"Crystal Vein",description:"Erupting faceted crystal spires with internal mineral veins and razor Fresnel specular edges.",type:"crystal",role:"attack",archetype:"debris-fracture",element:"Ice",scale:"medium",playback:"once",duration:2.6,params:{radius:{type:"number",default:1.8,minimum:.5,maximum:5,label:"Cluster Radius"},spireCount:{type:"integer",default:12,minimum:4,maximum:24,label:"Crystal Spires"},height:{type:"number",default:2.4,minimum:.6,maximum:6,label:"Spire Height"},intensity:{type:"number",default:1.6,minimum:.3,maximum:4,label:"Intensity"}},anchors:{origin:[0,0,0],tip:[0,2.2,0]},events:[{at:.25,type:"impact",power:.85,span:.25}],actions:["start","stop","fade","shatter"],build(e,t){let o=e.T,a=C(e),i=Math.max(4,Math.round((t.spireCount??12)*(e.lod>=2?.5:1))),u=t.radius??1.8,s=t.height??2.4,n=U(e),v=Ie({uniforms:{...n},vertexShader:"varying vec2 vUv;varying vec3 vNormalV;varying vec3 vPos;void main(){vUv=uv;vPos=position;vNormalV=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:He+`
        void main(){
          float hNorm=clamp(vUv.y,0.0,1.0);
          float vein=0.35/(1.0+pow(24.0*(fract(vPos.x*2.4+vPos.y*1.7)-0.5),2.0));
          float fres=pow(1.0-abs(dot(normalize(vNormalV),vec3(0.0,0.0,1.0))),2.1);
          float gleam=sin(vPos.y*12.0-uTime*4.0)*0.5+0.5;
          vec3 body=mix(uShadow,uMid,hNorm*0.85);
          vec3 col=(body+uHigh*(fres*1.25+vein+0.25*gleam))*uIntensity;
          float a=clamp((0.48+fres*0.5+vein)*uEnv,0.0,0.96);
          gl_FragColor=vec4(col,a);
        }`,transparent:!0,depthWrite:!1,side:o.DoubleSide}),c=[];for(let r=0;r<i;r++){let l=r/i*Math.PI*2+(e.seed+r)%7*.19,d=r===0?0:u*(.22+.78*(r*37%19/19)),h=s*(r===0?1.15:.45+.6*(r*53%17/17)),m=new o.ConeGeometry(.18+.14*(r*11%7/7),h,5,1);m.translate(0,h*.5,0);let f=a.mesh("crystal_"+r,m,v,2);f.position.set(Math.cos(l)*d,0,Math.sin(l)*d),f.rotation.z=r===0?0:(r%2?1:-1)*(.18+.25*(r*13%9/9)),f.rotation.y=l,c.push(f)}return{update(r){let l=F(r,e,t,"once"),d=re(l.p/.24,.01,1),h=l.p>.82?re(1-(l.p-.82)/.18,0,1):1,m=d*h;for(let f of c)f.scale.set(m,m,m);n.uTime.value=l.t,n.uEnv.value=l.env*h,n.uIntensity.value=t.intensity??1.6},dispose:()=>a.dispose()}}});G({id:"blk-solar-lensing",name:"Solar Lensing",description:"Gravitational black-hole Einstein-ring distortion with warped accretion bands and solar corona flare.",type:"rift",role:"attack",archetype:"vortex-gravity",element:"Shadow",scale:"epic",playback:"loop",duration:4.5,params:{coreRadius:{type:"number",default:.85,minimum:.3,maximum:2.5,label:"Event Horizon"},ringRadius:{type:"number",default:2.8,minimum:1,maximum:6.5,label:"Accretion Radius"},dopplerBoost:{type:"number",default:1.35,minimum:.2,maximum:3,label:"Doppler Boost"},intensity:{type:"number",default:1.8,minimum:.3,maximum:4,label:"Intensity"}},anchors:{origin:[0,1.6,0],core:[0,1.6,0]},events:[{at:.5,type:"phase:HorizonPeak",power:.95,span:.4}],actions:["start","stop","fade"],build(e,t){let o=e.T,a=C(e),i=t.coreRadius??.85,u=t.ringRadius??2.8,s=U(e);s.uDoppler={value:t.dopplerBoost??1.35};let n=new o.Group;n.position.y=1.65,a.add(n);let v=new o.SphereGeometry(i,e.lod>=2?16:32,e.lod>=2?12:24),c=y(e,{uniforms:{...s},blending:o.NormalBlending,depthWrite:!0,vertex:"varying vec2 vUv;varying vec3 vNormalV;varying vec3 vPos;void main(){vUv=uv;vPos=position;vNormalV=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragment:He+`
        void main(){
          float ndv=abs(dot(normalize(vNormalV),vec3(0.0,0.0,1.0)));
          float fres=pow(1.0-ndv,4.2);
          float razor=pow(1.0-ndv,9.0);
          vec3 abyss=vec3(0.004,0.004,0.008);
          vec3 rim=mix(uHigh*1.6,vec3(1.0,0.99,1.0)*2.5,sat(razor*1.4));
          vec3 col=mix(abyss,rim*uIntensity,sat(fres*1.2))*uEnv;
          gl_FragColor=vec4(col,sat(0.98*uEnv));
        }`});a.mesh("event_horizon",v,c,1,n);let r=new o.RingGeometry(i*1.02,u,e.lod>=2?48:96,6);r.rotateX(-Math.PI*.42);let l=y(e,{uniforms:{...s},vertex:"varying vec2 vUv;varying vec3 vNormalV;varying vec3 vPos;void main(){vUv=uv;vPos=position;vNormalV=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragment:He+`uniform float uDoppler;
        void main(){
          float r=length(vPos.xz);
          float a=atan(vPos.z,vPos.x);
          float normR=clamp((r-0.85)/2.2,0.0,1.0);
          float swirlA=a+3.2/max(0.25,r)-uTime*2.8;
          float wave=smoothstep(0.22,0.92,0.5+0.5*sin(r*14.0-uTime*4.2+swirlA*3.0));
          float doppler=0.75+uDoppler*0.45*sin(a-0.4);
          float einstein=exp(-14.0*normR)*smoothstep(0.0,0.08,normR);
          float ringEdge=exp(-5.0*normR)*smoothstep(0.0,0.14,normR);
          vec3 darkWave=mix(uShadow*0.45,vec3(0.12,0.16,0.38),0.5);
          vec3 silverWave=mix(uHigh,vec3(0.96,0.98,1.0)*1.55,0.65);
          vec3 col=mix(darkWave,silverWave,sat(wave*0.78+einstein*0.95))*doppler*(0.75+1.5*ringEdge)*uIntensity;
          float alpha=clamp((ringEdge*0.92+0.32*wave*(1.0-normR)+einstein*0.65)*uEnv,0.0,0.98);
          gl_FragColor=vec4(col,alpha);
        }`});a.mesh("accretion_disc",r,l,3,n);let d=new o.TorusGeometry(i*1.12,.06,12,e.lod>=2?48:84);return a.mesh("einstein_lens",d,l,4,n),{update(h){let m=F(h,e,t,"loop");s.uTime.value=m.t,s.uEnv.value=m.env,s.uIntensity.value=t.intensity??1.8;for(let f of n.children)f.material?.uniforms&&(f.material.uniforms.uTime.value=s.uTime.value,f.material.uniforms.uEnv.value=s.uEnv.value,f.material.uniforms.uIntensity.value=s.uIntensity.value);e.emitLight({color:e.palette[1],position:[0,1.65,0],intensity:(t.intensity??1.8)*2.4*m.env,distance:10}),e.emitPost({bloomSpike:.55*m.env,exposureBoost:1+.15*m.env})},dispose:()=>a.dispose()}}});G({id:"blk-rune-shell",name:"Rune Shell",description:"Parametric 3D wrapped geometry shell (dome, cone, torus, lotus) with procedural glyph energy veins.",type:"seal",role:"defense",archetype:"rune-seal",element:"Light",scale:"medium",playback:"loop",duration:4,params:{shape:{type:"string",default:"dome",enum:["dome","cone","torus","lotus"],label:"Shell Profile"},radius:{type:"number",default:1.8,minimum:.5,maximum:5,label:"Shell Radius"},glyphScale:{type:"number",default:8,minimum:2,maximum:20,label:"Glyph Frequency"},intensity:{type:"number",default:1.5,minimum:.3,maximum:4,label:"Intensity"}},anchors:{origin:[0,0,0],crown:[0,2.2,0]},events:[{at:.4,type:"phase:GlyphPulse",power:.7,span:.35}],actions:["start","stop","fade"],build(e,t){let o=e.T,a=C(e),i=t.shape||"dome",u=t.radius??1.8,s=t.glyphScale??8,n=e.lod>=2?24:48,v;i==="cone"?v=new o.ConeGeometry(u,u*1.6,n,8,!0):i==="torus"?v=new o.TorusGeometry(u*.82,u*.28,16,n):v=new o.SphereGeometry(u,n,Math.max(10,n>>1),0,Math.PI*2,0,Math.PI*.62);let c=U(e);c.uGlyph={value:s};let r=Ie({uniforms:{...c},vertexShader:"varying vec2 vUv;varying vec3 vNormalV;varying vec3 vPos;void main(){vUv=uv;vPos=position;vNormalV=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:He+`uniform float uGlyph;
        void main(){
          float fres=pow(1.0-abs(dot(normalize(vNormalV),vec3(0.0,0.0,1.0))),1.7);
          float ring=abs(sin(vUv.y*uGlyph*3.14159-uTime*1.8));
          float spoke=abs(sin(vUv.x*uGlyph*2.0*3.14159+uTime*0.9));
          float runeMask=exp(-12.0*ring)+0.85*exp(-18.0*spoke)*(0.5+0.5*sin(vUv.y*20.0));
          float scan=0.5+0.5*sin(vUv.y*8.0-uTime*4.0);
          vec3 col=mix(uMid,uHigh,clamp(runeMask+fres*0.7,0.0,1.0))*(0.55+scan*0.55)*uIntensity;
          float a=clamp((runeMask*0.78+fres*0.65)*uEnv,0.0,0.92);
          gl_FragColor=vec4(col,a);
        }`,transparent:!0,blending:o.AdditiveBlending,depthWrite:!1,side:o.DoubleSide}),l=a.mesh("rune_shell",v,r,3);return l.position.y=i==="torus"?1.4:.25,{update(d){let h=F(d,e,t,"loop");c.uTime.value=h.t,c.uEnv.value=h.env,c.uIntensity.value=t.intensity??1.5,l.rotation.y=h.t*.55},dispose:()=>a.dispose()}}});var ue=Math.PI*2;function Ne(e,t,o,a,i){return t.set(o,a,i),e?.parent&&(e.updateWorldMatrix(!0,!1),e.localToWorld(t)),[t.x,t.y,t.z]}G({...D("blk-aether-loom"),build(e,t){let o=C(e),a=e.T,i=Math.max(3,Math.min(12,Math.round((t.stitchCount??6)*(e.lod>=3?.5:1)))),u=Math.max(12,Math.round(28*e.lodFactor)),s=t.radius??1.55,n=t.harmonics??3,v=re(t.snapAt??.74,.45,.92),c=t.intensity??1.85,r={...U(e),uHarmonics:{value:n},uTension:{value:0},uSnap:{value:0}};r.uIntensity.value=c;let l=Math.max(24,Math.round(56*e.lodFactor)),d=y(e,{uniforms:r,vertex:`
        varying vec2 vUv;
        void main(){
          vUv=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uTime,uEnv,uIntensity,uLook,uTension;
        varying vec2 vUv;
        ${M}
        void main(){
          float band=sin(vUv.y*3.14159265);
          float majorTick=smoothstep(0.82,0.97,cos(vUv.x*TAU*12.0));
          float minorTick=smoothstep(0.90,0.99,cos(vUv.x*TAU*48.0))*0.55;
          float seamLine=exp(-pow(abs(vUv.y-0.5)*7.5,2.0));
          float filigree=seamLine*0.75+(majorTick+minorTick)*band;
          float pulse=0.72+0.28*sin(vUv.x*TAU*3.0-uTime*4.5);
          float a=sat(filigree*band*pulse*(0.45+0.55*uTension)*uEnv);
          if(a<0.01)discard;
          vec3 col=rampPalette(sat(0.35+0.65*filigree),uShadow,uMid,uHigh);
          gl_FragColor=vec4(col*uIntensity*(1.0+0.6*majorTick),a);
        }
      `}),h=new a.CylinderGeometry(1,1,.16,l,1,!0),m=o.mesh("loom-spindle-top",h,d,4),f=o.mesh("loom-spindle-bottom",h,d,4),p=y(e,{uniforms:r,vertex:`
        attribute float aEdge;
        varying vec2 vUv;
        varying float vEdge;
        void main(){
          vUv=uv;
          vEdge=aEdge;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uTime,uPhase,uEnv,uIntensity,uLook,uHarmonics,uTension,uSnap;
        varying vec2 vUv;
        varying float vEdge;
        ${M}
        void main(){
          float across=1.0-abs(vEdge*2.0-1.0);
          float core=pow(sat(across),2.4);
          float sheen=pow(sat(across),0.75)*0.45;
          float nodeWave=abs(sin(vUv.x*3.14159265*uHarmonics));
          float antinode=0.55+0.75*nodeWave*uTension;
          float travel=0.75+0.35*sin(vUv.x*22.0-uTime*14.0);
          float endFade=smoothstep(0.0,0.06,vUv.x)*smoothstep(1.0,0.93,vUv.x);
          float lum=(core*1.55+sheen)*antinode*travel*(1.0+uSnap*1.4);
          float alpha=sat(lum*endFade*uEnv);
          if(alpha<0.008)discard;
          vec3 col=rampPalette(sat(0.32+core*0.68+uSnap*0.25),uShadow,uMid,uHigh);
          gl_FragColor=vec4(col*uIntensity*lum,alpha);
        }
      `}),g=[];for(let ee=0;ee<i;ee++){let K=rt(e,u),X=o.mesh("loom-thread-"+ee,K.geometry,p,5),te=Array.from({length:u+1},()=>[0,0,0]),ie=Array.from({length:u+1},()=>[0,0,0]);g.push({rib:K,mesh:X,fromPts:te,toPts:ie,phaseOffset:ee*.97})}let x=new a.OctahedronGeometry(1,0),B=y(e,{uniforms:r,vertex:`
        varying vec3 vLocal;
        void main(){
          vLocal=position;
          vec4 wp=instanceMatrix*vec4(position,1.0);
          gl_Position=projectionMatrix*modelViewMatrix*wp;
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uEnv,uIntensity,uLook;
        varying vec3 vLocal;
        ${M}
        void main(){
          float tip=sat(0.55+0.45*abs(vLocal.y));
          vec3 col=rampPalette(sat(0.55+tip*0.45),uShadow,uMid,uHigh);
          gl_FragColor=vec4(col*uIntensity*1.9,sat(uEnv*0.95));
        }
      `}),T=new a.InstancedMesh(x,B,i);T.name="loom-needles",T.frustumCulled=!1,T.renderOrder=6,o.trackGeo(x),o.trackMat(B),o.add(T);let R=new a.PlaneGeometry(2,2),O=y(e,{uniforms:r,vertex:`
        varying vec2 vUv;
        void main(){
          vUv=uv*2.0-1.0;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uSnap,uEnv,uIntensity,uLook;
        varying vec2 vUv;
        ${M}
        void main(){
          float r=length(vUv);
          if(r>1.0||uSnap<0.01)discard;
          float ang=atan(vUv.y,vUv.x);
          float rays=pow(abs(cos(ang*3.0)),14.0)*exp(-r*2.4);
          float crossSlash=pow(abs(cos(ang*2.0+0.52)),26.0)*exp(-r*1.6);
          float ring=exp(-pow((r-0.22-uSnap*0.58)*11.0,2.0))*(1.0-uSnap*0.65);
          float core=exp(-r*9.5)*(1.0-uSnap*0.4);
          float val=(rays*1.3+crossSlash*1.6+ring*1.4+core*1.8)*sin(uSnap*3.14159265);
          float a=sat(val*uEnv);
          if(a<0.01)discard;
          vec3 col=rampPalette(sat(0.4+val*0.5),uShadow,uMid,uHigh);
          gl_FragColor=vec4(col*uIntensity*1.8,a);
        }
      `}),Q=o.mesh("loom-snap-rosette",R,O,7),W=Math.max(12,Math.round(54*e.lodFactor)),A=e.jumpRng(4201),Y=Array.from({length:W},(ee,K)=>({strand:K%i,u:.12+.76*A(),ang:A()*ue,speed:.7+1.3*A(),size:.024+.032*A()})),H=new a.OctahedronGeometry(1,0),J=y(e,{uniforms:r,vertex:`
        void main(){
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.0);
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uEnv,uIntensity,uLook;
        ${M}
        void main(){
          vec3 col=rampPalette(0.82,uShadow,uMid,uHigh);
          gl_FragColor=vec4(col*uIntensity*1.6,sat(uEnv*0.88));
        }
      `}),N=new a.InstancedMesh(H,J,W);N.name="loom-pollen",N.frustumCulled=!1,N.renderOrder=6,o.trackGeo(H),o.trackMat(J),o.add(N);let de=st(e),oe=new a.Object3D,k=new a.Vector3,L=new a.Vector3,b=new a.Vector3,E=new a.Vector3,q=new a.Vector3,z=new a.Vector3(0,1,0),$=new a.Vector3(1,0,0),w=new a.Vector3,I=new a.Vector3,S=new a.Vector3,j=new a.Vector3,Z=new a.Vector3,ae=new a.Vector3,we=new a.Vector3,ye=new a.Vector3,V=[0,0,0],P=[0,0,0],me="#"+new a.Color(e.palette[2]).getHexString();return{update(ee,K={}){let X=F(ee,e,t,"once"),te=X.p,ie=te<v?0:re((te-v)/Math.max(.06,1-v),0,1),he=_(.18,.42,te)*(1-_(v,v+.12,te)),Ve=te<v?1-.12*_(.36,v,te):fe(.88,.06,_(0,.45,ie));r.uTime.value=X.t,r.uPhase.value=te,r.uEnv.value=X.env,r.uTension.value=he,r.uSnap.value=ie,r.uIntensity.value=c;let ce=!!(t.from||t.to),Te=K.tScene??X.t,be=null,xe=null;ce?(de.refresh(),be=Oe(e,t.from,Te,[0,1.4,-2.4]),xe=Oe(e,t.to,Te,[0,1.3,2]),de.write(V,be),de.write(P,xe),k.fromArray(V),L.fromArray(P)):(k.set(0,.24,0),L.set(0,2.42,0)),b.subVectors(L,k);let Ge=Math.max(.35,b.length());b.divideScalar(Ge);let _e=Math.abs(b.dot(z))>.92?$:z;E.crossVectors(b,_e).normalize(),q.crossVectors(b,E).normalize();let Se=ce?.82:.5;S.lerpVectors(k,L,Se);let Re=ce?Math.min(1.35,Ge*.28):Ge*.48,pe=s*Ve,Ye=new a.Quaternion().setFromUnitVectors(z,b);m.position.copy(S).addScaledVector(b,Re),m.quaternion.copy(Ye),m.rotateY(X.t*1.4),m.scale.set(pe,1,pe),m.visible=X.env>.01&&ie<.75,f.position.copy(S).addScaledVector(b,-Re),f.quaternion.copy(Ye),f.rotateY(-X.t*1.4),f.scale.set(pe*(ce?.72:1),1,pe*(ce?.72:1)),f.visible=m.visible;let ct=2.15;for(let ne=0;ne<i;ne++){let se=g[ne],Le=ne/i*ue+X.t*.28,Be=ne*(.24/i),ge=_(Be,Be+.18,te);if(se.mesh.visible=ge>.01&&X.env>.01,ce&&ne%2===0)w.copy(k);else{let ke=Le,Ce=pe*(ce?.72:1);w.copy(S).addScaledVector(b,-Re).addScaledVector(E,Math.cos(ke)*Ce).addScaledVector(q,Math.sin(ke)*Ce)}let Ee=Le+ct*(ne%2===0?1:-1);I.copy(S).addScaledVector(b,Re).addScaledVector(E,Math.cos(Ee)*pe).addScaledVector(q,Math.sin(Ee)*pe),j.subVectors(I,w);let Ae=Math.max(.05,j.length());j.divideScalar(Ae),Z.crossVectors(j,b),Z.lengthSq()<1e-5?Z.copy(E):Z.normalize();let Fe=(.026+.022*he)*(1+.9*Math.sin(ie*Math.PI)),De=(.085*he+.03*(1-ge))*Math.min(1.4,s),Pe=X.t*26+se.phaseOffset;for(let ke=0;ke<=u;ke++){let Ce=ke/u*ge,pt=fe(w.x,I.x,Ce),ft=fe(w.y,I.y,Ce),gt=fe(w.z,I.z,Ce),Xe=Math.sin(Ce*Math.PI*n)*Math.cos(Pe)*De,Ke=pt+Z.x*Xe,Qe=ft+Z.y*Xe,Je=gt+Z.z*Xe,et=q.x*Fe,tt=q.y*Fe,ot=q.z*Fe,We=se.fromPts[ke],qe=se.toPts[ke];We[0]=Ke-et,We[1]=Qe-tt,We[2]=Je-ot,qe[0]=Ke+et,qe[1]=Qe+tt,qe[2]=Je+ot}ut(se.rib,se.fromPts,se.toPts);let dt=fe(w.x,I.x,ge),mt=fe(w.y,I.y,ge),ht=fe(w.z,I.z,ge);oe.position.set(dt,mt,ht),oe.quaternion.setFromUnitVectors(z,j);let $e=ge>.01?X.env*(1-.7*ie):0;oe.scale.set(.036*$e,.28*$e,.036*$e),oe.updateMatrix(),T.setMatrixAt(ne,oe.matrix)}T.instanceMatrix.needsUpdate=!0,Q.visible=ie>.01&&X.env>.01,Q.position.copy(S),Q.rotation.set(0,X.t*1.8,ie*1.2);let je=s*(.55+1.75*Math.sqrt(ie));Q.scale.set(je,je,je);for(let ne=0;ne<W;ne++){let se=Y[ne],Le=g[se.strand],Be=Math.min(u,Math.round(se.u*u)),ge=Le.fromPts[Be],Ee=ge[0],Ae=ge[1],Fe=ge[2];if(ie>0){let Pe=ie*se.speed*s*1.65;Ee=S.x+Math.cos(se.ang)*Pe,Ae=S.y+(se.u-.45)*Pe*1.2-.9*ie*ie,Fe=S.z+Math.sin(se.ang)*Pe}else{let Pe=.14*he*Math.sin(X.t*11+ne);Ee+=Math.cos(se.ang)*Pe,Ae+=.08*he*Math.cos(X.t*9+ne),Fe+=Math.sin(se.ang)*Pe}let De=se.size*X.env*(he*.85+Math.sin(ie*Math.PI)*1.35);oe.position.set(Ee,Ae,Fe),oe.rotation.set(X.t*3+ne,se.ang,0),oe.scale.setScalar(Math.max(1e-4,De)),oe.updateMatrix(),N.setMatrixAt(ne,oe.matrix)}N.instanceMatrix.needsUpdate=!0;let Ue=Math.exp(-Math.pow((te-v)/.045,2));if(K.mist&&(ce&&be&&xe?(ae.fromArray(be),we.fromArray(xe),K.mist.trail(ae,we,.48+pe*.35,(.55+.45*Ue)*X.env,0,Math.min(1,te*3.2))):K.mist.wave(e.group,pe*1.25,(.45+.55*Ue)*X.env)),X.env>.02){let ne=Ne(e.group,ye,S.x,S.y,S.z);e.emitLight({color:me,position:ne,intensity:(2.4+3.2*he+8.5*Ue)*X.env,distance:Math.max(9,s*5.5)})}Ue>.08&&e.emitPost&&e.emitPost({whiteout:Ue*.14,bloomSpike:Ue*1.25,exposureBoost:1+Ue*.22})},dispose:()=>o.dispose()}}});G({...D("blk-chrono-astrolabe"),build(e,t){let o=C(e),a=e.T,i=t.radius??1.95,u=re(t.freezeAt??.26,.12,.45),s=re(t.rewindAt??.7,Math.max(u+.12,.5),.88),n=t.dispersion??1.15,v=t.intensity??1.8,c=Math.max(12,Math.round((t.shardCount??56)*e.lodFactor)),r={...U(e),uDispersion:{value:n},uStasis:{value:0},uRewind:{value:0},uHandAngle:{value:0}};r.uIntensity.value=v;let l=new a.Group;l.name="astrolabe-gimbal-root",l.position.y=1.42,o.add(l);let d=Math.max(28,Math.round(64*e.lodFactor)),h=y(e,{uniforms:r,vertex:`
        varying vec2 vUv;
        varying vec3 vNormV;
        void main(){
          vUv=uv;
          vNormV=normalize(normalMatrix*normal);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uTime,uEnv,uIntensity,uLook,uStasis;
        varying vec2 vUv;
        varying vec3 vNormV;
        ${M}
        void main(){
          float edgeRail=smoothstep(0.34,0.46,abs(vUv.y-0.5));
          float ticks60=smoothstep(0.84,0.98,cos(vUv.x*TAU*60.0))*smoothstep(0.38,0.12,abs(vUv.y-0.5));
          float ticks12=smoothstep(0.92,0.995,cos(vUv.x*TAU*12.0));
          float centerSlot=1.0-smoothstep(0.08,0.18,abs(vUv.y-0.5));
          float cutout=edgeRail*0.9+ticks60*0.75+ticks12*1.15+centerSlot*0.28;
          if(cutout<0.12)discard;
          float fres=pow(1.0-abs(vNormV.z),1.8);
          float lockGlow=1.0+0.55*uStasis*ticks12;
          vec3 baseCol=rampPalette(sat(0.28+cutout*0.55+fres*0.25),uShadow,uMid,uHigh);
          vec3 brassTint=vec3(1.0,0.80,0.42);
          vec3 col=mix(baseCol,brassTint*(0.75+0.45*fres),edgeRail*0.62);
          gl_FragColor=vec4(col*uIntensity*lockGlow*(0.88+0.42*fres),sat(cutout*uEnv*0.94));
        }
      `}),m=[],f=[i,i*.78,i*.58],p=[.2,.16,.13];for(let E=0;E<3;E++){let q=new a.CylinderGeometry(f[E],f[E],p[E],d,1,!0),z=o.mesh("astrolabe-ring-"+E,q,h,4,l);m.push(z)}let g=new a.PlaneGeometry(i*1.5,i*1.5),x=y(e,{uniforms:r,vertex:`
        varying vec2 vUv;
        void main(){
          vUv=uv*2.0-1.0;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uEnv,uIntensity,uLook,uHandAngle,uStasis;
        varying vec2 vUv;
        ${M}
        void main(){
          float r=length(vUv);
          if(r>1.0)discard;
          float a=atan(vUv.y,vUv.x);
          float chapterRing=exp(-pow((r-0.84)*26.0,2.0))+0.65*exp(-pow((r-0.68)*32.0,2.0));
          float numerals=smoothstep(0.88,0.99,cos(a*12.0))*smoothstep(0.66,0.74,r)*smoothstep(0.88,0.80,r);
          // Minute & hour hands rotating by uHandAngle
          vec2 dMin=vec2(cos(uHandAngle),sin(uHandAngle));
          float projM=clamp(dot(vUv,dMin),0.0,0.80);
          float minHand=smoothstep(0.026,0.006,length(vUv-dMin*projM));
          vec2 dHr=vec2(cos(uHandAngle*0.25+0.8),sin(uHandAngle*0.25+0.8));
          float projH=clamp(dot(vUv,dHr),0.0,0.52);
          float hrHand=smoothstep(0.034,0.008,length(vUv-dHr*projH));
          float hub=exp(-r*16.0);
          float ink=chapterRing*0.75+numerals*1.1+(minHand+hrHand)*1.45+hub*1.6;
          float alpha=sat(ink*uEnv*(0.65+0.35*uStasis));
          if(alpha<0.012)discard;
          vec3 col=rampPalette(sat(0.35+ink*0.5),uShadow,uMid,uHigh);
          gl_FragColor=vec4(col*uIntensity*1.35,alpha);
        }
      `}),B=o.mesh("astrolabe-clock-face",g,x,5,l),T=Math.max(18,Math.round(36*e.lodFactor)),R=new a.SphereGeometry(i*1.04,T,Math.round(T*.65)),O=y(e,{uniforms:r,side:a.FrontSide,vertex:`
        varying vec3 vN;
        varying vec3 vV;
        void main(){
          vec4 mv=modelViewMatrix*vec4(position,1.0);
          vN=normalize(normalMatrix*normal);
          vV=normalize(-mv.xyz);
          gl_Position=projectionMatrix*mv;
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uTime,uEnv,uIntensity,uLook,uDispersion,uStasis,uRewind;
        varying vec3 vN;
        varying vec3 vV;
        ${M}
        void main(){
          float ndv=sat(abs(dot(vN,vV)));
          float fres=pow(1.0-ndv,3.2);
          float ripple=0.5+0.5*sin((1.0-ndv)*18.0-uTime*3.0);
          vec3 spectrum=0.5+0.5*cos(TAU*(fres*1.35+uTime*0.08+vec3(0.0,0.33,0.67)));
          vec3 base=rampPalette(sat(fres*0.9+0.2),uShadow,uMid,uHigh);
          vec3 col=mix(base,spectrum*uHigh*1.35,sat(uDispersion*0.55));
          float shellAlpha=sat(fres*(0.11+0.34*uStasis+0.18*uRewind)*(0.75+0.25*ripple)*uEnv);
          if(shellAlpha<0.006)discard;
          gl_FragColor=vec4(col*uIntensity*(0.62+0.45*uStasis),shellAlpha);
        }
      `}),Q=o.mesh("astrolabe-stasis-dome",R,O,3,l),W=ze(e,2.35,4301),A=y(e,{uniforms:r,blending:a.NormalBlending,vertex:`
        varying vec3 vN;
        varying vec3 vV;
        varying float vSeed;
        void main(){
          vec4 mv=modelViewMatrix*instanceMatrix*vec4(position,1.0);
          vN=normalize(normalMatrix*mat3(instanceMatrix)*normal);
          vV=normalize(-mv.xyz);
          vSeed=instanceMatrix[3][0]*0.37+instanceMatrix[3][1]*0.71;
          gl_Position=projectionMatrix*mv;
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uEnv,uIntensity,uLook,uDispersion,uStasis;
        varying vec3 vN;
        varying vec3 vV;
        varying float vSeed;
        ${M}
        void main(){
          float ndv=sat(abs(dot(normalize(vN),normalize(vV))));
          float rim=pow(1.0-ndv,2.1);
          float facet=smoothstep(0.55,0.95,ndv);
          vec3 prism=0.5+0.5*cos(TAU*(ndv*1.4+vSeed+vec3(0.0,0.33,0.67)));
          vec3 glass=rampPalette(sat(0.3+rim*0.65+facet*0.35),uShadow,uMid,uHigh);
          vec3 col=mix(glass,prism*1.25,sat(uDispersion*0.48*rim))*(0.7+1.15*rim+0.75*facet);
          float alpha=sat((0.38+0.58*rim+0.25*uStasis)*uEnv);
          gl_FragColor=vec4(col*uIntensity,alpha);
        }
      `}),Y=new a.InstancedMesh(W,A,c);Y.name="astrolabe-chrono-shards",Y.frustumCulled=!1,Y.renderOrder=6,o.trackGeo(W),o.trackMat(A),l.add(Y);let H=e.jumpRng(4302),J=Array.from({length:c},()=>{let E=H()*ue,q=Math.acos(2*H()-1);return{dir:[Math.sin(q)*Math.cos(E),Math.cos(q)*.78,Math.sin(q)*Math.sin(E)],dist:i*(.46+.68*H()),spin:[H()*5-2.5,H()*5-2.5,H()*5-2.5],baseRot:[H()*ue,H()*ue,H()*ue],scale:.056+.088*H(),driftPhase:H()*ue}}),N=new a.OctahedronGeometry(.22,1),de=y(e,{uniforms:r,vertex:`
        varying vec3 vN;
        void main(){
          vN=normalize(normalMatrix*normal);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uEnv,uIntensity,uLook;
        varying vec3 vN;
        ${M}
        void main(){
          float glow=0.55+0.45*abs(vN.z);
          vec3 col=rampPalette(0.88,uShadow,uMid,uHigh);
          gl_FragColor=vec4(col*uIntensity*2.2*glow,sat(uEnv));
        }
      `}),oe=o.mesh("astrolabe-core",N,de,7,l),k=new a.Object3D,L=new a.Vector3,b="#"+new a.Color(e.palette[2]).getHexString();return{update(E,q={}){let z=F(E,e,t,"once"),$=z.p,w=0,I=0,S=0,j=0;if($<u){let V=$/Math.max(1e-4,u);w=1-Math.pow(1-V,2.8),j=Math.floor(V*12)*ue/12}else if($<s){let V=($-u)/Math.max(1e-4,s-u),P=Math.exp(-V*11)*Math.sin(V*38)*.035;w=1+P,I=1-.15*V,j=ue+P*2.4}else{let V=($-s)/Math.max(1e-4,1-s);S=_(0,.3,V),w=Math.max(0,1-Math.pow(V,2.1)),j=ue*(1-V*2.5)}r.uTime.value=z.t,r.uPhase.value=$,r.uEnv.value=z.env,r.uStasis.value=I,r.uRewind.value=S,r.uHandAngle.value=j,r.uDispersion.value=n,r.uIntensity.value=v,m[0].rotation.set(.38+w*1.15,w*1.9,.15),m[1].rotation.set(-.62,w*-2.4,.52+w*1.3),m[2].rotation.set(.95-w*1.7,.35,-w*2.8),B.rotation.set(-.28,0,0),Q.scale.setScalar(.24+.42*Math.min(1.08,w));let Z=Math.exp(-Math.pow(($-u)/.04,2)),ae=Math.exp(-Math.pow(($-.94)/.045,2)),we=1+.65*Z+1.1*ae+.15*Math.sin(z.t*7);oe.scale.setScalar(we),oe.rotation.set(z.t*1.5,j,0);for(let V=0;V<c;V++){let P=J[V],me=I*.022*Math.sin(z.t*2.4+P.driftPhase),ee=P.dist*w+me;k.position.set(P.dir[0]*ee,P.dir[1]*ee+me*.6,P.dir[2]*ee),k.rotation.set(P.baseRot[0]+P.spin[0]*w,P.baseRot[1]+P.spin[1]*w,P.baseRot[2]+P.spin[2]*w);let K=P.scale*_(.02,.16,w)*z.env;k.scale.set(K*.8,K*1.65,K*.32),k.updateMatrix(),Y.setMatrixAt(V,k.matrix)}if(Y.instanceMatrix.needsUpdate=!0,q.mist&&q.mist.wave(e.group,i*(.4+.75*w),(.4+.6*Math.max(Z,ae))*z.env),z.env>.02){let V=Ne(e.group,L,0,1.42,0);e.emitLight({color:b,position:V,intensity:(2.5+2*I+7.5*Math.max(Z,ae))*z.env,distance:Math.max(10,i*5)})}let ye=Math.max(Z*.65,ae);ye>.08&&e.emitPost&&e.emitPost({whiteout:ye*.12,bloomSpike:ye*1.15,exposureBoost:1+ye*.18})},dispose:()=>o.dispose()}}});function St(e,t){let o=[],a=t>=2?14:26,i=[[.022,0],[.02,.14],[.018,.28],[.024,.38],[.065,.44],[.135,.49],[.205,.53],[.245,.545],[.215,.555],[.11,.525],[.03,.48],[0,.465]];for(let[n,v]of i)o.push(new e.Vector2(n,v));let u=new e.LatheGeometry(o,a),s=u.attributes.position;for(let n=0;n<s.count;n++){let v=s.getX(n),c=s.getY(n),r=s.getZ(n),l=Math.atan2(r,v),d=_(.36,.54,c),h=.035*Math.sin(c*4.5),m=1+.08*d*Math.cos(l*7);s.setXYZ(n,v*m+h,c+.012*d*Math.sin(l*7),r*m)}return u.computeVertexNormals(),u}G({...D("blk-mycelium-bloom"),build(e,t){let o=C(e),a=e.T,i=t.radius??2.1,u=Math.max(3,Math.min(20,Math.round((t.capCount??9)*(e.lod>=2?.6:1)))),s=Math.max(8,Math.round((t.sporeCount??36)*e.lodFactor)),n=t.pulseRate??1.25,v=re(t.clearCenter??0,0,Math.max(0,i*.7)),c=t.intensity??1.65,r=e.loop===!1?"once":"loop",l={...U(e),uRadius:{value:i},uClear:{value:v},uPulseRate:{value:n},uGrowth:{value:1}};l.uIntensity.value=c;let d=Math.max(24,Math.round(56*e.lodFactor)),h=new a.PlaneGeometry(i*2.2,i*2.2,1,1).rotateX(-Math.PI*.5);h.translate(0,.018,0);let m=y(e,{uniforms:l,vertex:`
        varying vec2 vXZ;
        void main(){
          vXZ=position.xz;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uTime,uEnv,uIntensity,uLook,uRadius,uClear,uPulseRate,uGrowth,uSeed;
        varying vec2 vXZ;
        ${M}
        void main(){
          float r=length(vXZ);
          float maxR=uRadius*uGrowth;
          if(r>maxR||r<uClear*0.75)discard;
          float clearMask=uClear>0.001?smoothstep(uClear*0.75,uClear*1.15,r):1.0;
          float outerMask=smoothstep(maxR,maxR*0.68,r);
          float a=atan(vXZ.y,vXZ.x);
          float warp=fbm(vXZ*1.85+uSeed);
          // Multi-order branching dendritic hyphae filaments with deep forest contrast
          float branch1=pow(abs(cos(a*4.0+r*1.9+(warp-0.5)*3.4)),14.0);
          float branch2=pow(abs(cos(a*9.0-r*2.8+(warp-0.5)*5.0)),18.0)*smoothstep(0.12,0.55,r/max(0.2,uRadius));
          float fine=pow(abs(cos(a*18.0+warp*7.0)),22.0)*0.45;
          float hyphae=sat(branch1+branch2*0.85+fine);
          // Heartbeat bioluminescent nutrient pulse traveling outward along roots
          float beat=0.52+0.48*sin(r*4.2-uTime*uPulseRate*3.6);
          float softGlow=exp(-r*1.55)*0.10*(uClear>0.01?clearMask:1.0);
          float lum=(hyphae*(0.42+0.62*beat)+softGlow)*clearMask*outerMask;
          float alpha=sat(lum*uEnv*0.88);
          if(alpha<0.01)discard;
          vec3 col=rampPalette(sat(0.18+hyphae*0.48+beat*0.28),uShadow,uMid,uHigh);
          gl_FragColor=vec4(col*uIntensity*0.64,alpha);
        }
      `});o.mesh("mycelium-hyphae-web",h,m,2);let f=e.lod>=2?4:7,p=e.jumpRng(4401),g=y(e,{uniforms:l,vertex:`
        varying vec2 vUv;
        void main(){
          vUv=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uTime,uEnv,uIntensity,uLook,uPulseRate,uGrowth;
        varying vec2 vUv;
        ${M}
        void main(){
          if(vUv.x>uGrowth)discard;
          float tipFade=smoothstep(uGrowth,max(0.0,uGrowth-0.18),vUv.x);
          float pulse=0.5+0.5*sin(vUv.x*9.0-uTime*uPulseRate*3.8);
          vec3 col=rampPalette(sat(0.3+0.65*pulse),uShadow,uMid,uHigh);
          gl_FragColor=vec4(col*uIntensity*(0.8+0.9*pulse),sat(tipFade*uEnv*0.88));
        }
      `}),x=Math.max(.06,v*.95);for(let k=0;k<f;k++){let L=k/f*ue+p()*.35,b=[],E=e.lod>=2?8:14;for(let z=0;z<=E;z++){let $=z/E,w=fe(x,i*(.78+.2*p()),$),I=L+.28*Math.sin($*5.2+k*1.7),S=.014+.032*Math.sin($*Math.PI*2)*Math.max(0,1-$*.6);b.push(new a.Vector3(Math.cos(I)*w,S,Math.sin(I)*w))}let q=new a.TubeGeometry(new a.CatmullRomCurve3(b),E*2,.018,e.lod>=2?4:6,!1);o.mesh("mycelium-root-"+k,q,g,3)}let B=St(a,e.lod),T=y(e,{uniforms:l,blending:a.NormalBlending,vertex:`
        varying vec3 vN;
        varying vec3 vV;
        varying vec3 vLocal;
        void main(){
          vLocal=position;
          vec4 mv=modelViewMatrix*instanceMatrix*vec4(position,1.0);
          vN=normalize(normalMatrix*mat3(instanceMatrix)*normal);
          vV=normalize(-mv.xyz);
          gl_Position=projectionMatrix*mv;
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uTime,uEnv,uIntensity,uLook,uPulseRate;
        varying vec3 vN;
        varying vec3 vV;
        varying vec3 vLocal;
        ${M}
        void main(){
          float ndv=sat(abs(dot(normalize(vN),normalize(vV))));
          float fres=pow(1.0-ndv,1.85);
          float capZone=smoothstep(0.32,0.54,vLocal.y);
          float a=atan(vLocal.z,vLocal.x);
          float gills=abs(cos(a*14.0))*capZone;
          float breath=0.74+0.26*sin(uTime*uPulseRate*3.2-vLocal.y*4.0);
          vec3 capCol=rampPalette(sat(0.24+capZone*0.38+fres*0.35),uShadow,uMid,uHigh);
          vec3 gillWarm=mix(uMid,vec3(1.0,0.78,0.36),0.65);
          vec3 col=mix(capCol,gillWarm,gills*0.58);
          float lum=(0.42+0.78*fres+0.42*gills)*breath;
          float alpha=sat((0.54+0.42*fres)*uEnv);
          gl_FragColor=vec4(col*uIntensity*lum,alpha);
        }
      `}),R=new a.InstancedMesh(B,T,u);R.name="mycelium-chalices",R.frustumCulled=!1,R.renderOrder=5,o.trackGeo(B),o.trackMat(T),o.add(R);let O=v>.01?Math.max(v+.12,i*.32):0,Q=Array.from({length:u},(k,L)=>{let b=L===0&&v<=.01,E=L/Math.max(1,u-(v<=.01?1:0))*ue+p()*.42,q=b?.04:fe(O,i*.82,.18+.82*(L*.618034%1));return{x:Math.cos(E)*q,z:Math.sin(E)*q,yaw:p()*ue,tilt:(p()-.5)*.22,scale:(b?1.32:.58+.62*p())*Math.min(1.35,.55+i*.32),delay:b?.02:.06+.28*(q/Math.max(.2,i)),phase:p()*ue}}),W=new a.SphereGeometry(.055,e.lod>=2?7:12,e.lod>=2?6:10),A=W.attributes.position;for(let k=0;k<A.count;k++){let L=A.getX(k),b=A.getY(k),E=A.getZ(k);A.setXYZ(k,L*(b<0?1.25:1),b<0?b*1.65:b*.95,E*(b<0?1.25:1))}W.computeVertexNormals();let Y=y(e,{uniforms:l,vertex:`
        varying float vBell;
        varying vec3 vN;
        varying vec3 vV;
        uniform float uTime,uPulseRate;
        void main(){
          vBell=smoothstep(-0.08,0.05,position.y);
          vec3 p=position;
          float swim=sin(uTime*uPulseRate*4.5+instanceMatrix[3][1]*5.0);
          p.xz*=1.0+0.22*(1.0-vBell)*swim;
          p.y+=0.015*vBell*swim;
          vec4 mv=modelViewMatrix*instanceMatrix*vec4(p,1.0);
          vN=normalize(normalMatrix*mat3(instanceMatrix)*normal);
          vV=normalize(-mv.xyz);
          gl_Position=projectionMatrix*mv;
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uEnv,uIntensity,uLook;
        varying float vBell;
        varying vec3 vN;
        varying vec3 vV;
        ${M}
        void main(){
          float fres=pow(1.0-sat(abs(dot(normalize(vN),normalize(vV)))),1.6);
          vec3 col=rampPalette(sat(0.45+0.45*vBell+0.25*fres),uShadow,uMid,uHigh);
          float alpha=sat((0.35+0.62*fres)*uEnv);
          gl_FragColor=vec4(col*uIntensity*(1.1+0.9*fres),alpha);
        }
      `}),H=new a.InstancedMesh(W,Y,s);H.name="mycelium-medusa-spores",H.frustumCulled=!1,H.renderOrder=6,o.trackGeo(W),o.trackMat(Y),o.add(H);let J=Array.from({length:s},(k,L)=>{let b=Q[L%Q.length];return{ox:b.x+(p()-.5)*.24,oz:b.z+(p()-.5)*.24,baseY:.28*b.scale,rise:.85+1.45*p(),phase:p(),swirlR:.08+.24*p(),swirlHz:.8+1.4*p(),size:.65+.75*p()}}),N=new a.Object3D,de=new a.Vector3,oe="#"+new a.Color(e.palette[1]).lerp(new a.Color(e.palette[2]),.5).getHexString();return{update(k,L={}){let b=F(k,e,t,r),E=r==="loop"?1:_(0,.28,b.p),q=.5+.5*Math.sin(b.t*n*3.2);l.uTime.value=b.t,l.uPhase.value=b.p,l.uEnv.value=b.env,l.uRadius.value=i,l.uClear.value=v,l.uPulseRate.value=n,l.uGrowth.value=E,l.uIntensity.value=c;for(let I=0;I<u;I++){let S=Q[I],j=r==="loop"?1:_(S.delay,S.delay+.24,b.p),Z=1+.07*Math.sin(b.t*n*3.2+S.phase),ae=S.scale*j*b.env;N.position.set(S.x,0,S.z),N.rotation.set(S.tilt,S.yaw,.05*Math.sin(b.t*1.4+S.phase)),N.scale.set(ae*Z,Math.max(1e-4,ae*(2-Z)),ae*Z),N.updateMatrix(),R.setMatrixAt(I,N.matrix)}R.instanceMatrix.needsUpdate=!0;let z=e.fields([0,.6,0]),$=(L.wx??z?.wind?.[0]??0)*.16,w=(L.wz??z?.wind?.[1]??0)*.16;for(let I=0;I<s;I++){let S=J[I],j=(b.t*.22*n+S.phase)%1,Z=Math.sin(j*Math.PI)*E*b.env,ae=j*ue*S.swirlHz+S.phase*ue,we=S.ox+Math.cos(ae)*S.swirlR+$*j*S.rise,ye=S.baseY+j*S.rise,V=S.oz+Math.sin(ae)*S.swirlR+w*j*S.rise;N.position.set(we,ye,V),N.rotation.set(.15*Math.sin(ae),ae,.15*Math.cos(ae));let P=Math.max(1e-4,S.size*Z*Math.min(.76,.34+i*.16));N.scale.setScalar(P),N.updateMatrix(),H.setMatrixAt(I,N.matrix)}if(H.instanceMatrix.needsUpdate=!0,L.mist&&L.mist.wave(e.group,i*E*.95,(.32+.26*q)*b.env),b.env>.02){let I=Ne(e.group,de,0,.45,0);e.emitLight({color:oe,position:I,intensity:(1.4+1.3*q)*E*b.env,distance:Math.max(6,i*3.8)})}},dispose:()=>o.dispose()}}});G({...D("blk-ferro-crucible"),build(e,t){let o=C(e),a=e.T,i=t.coreRadius??.82,u=t.spikeGain??.72,s=t.spikeFreq??6,n=re(t.eruptAt??.56,.25,.82),v=Math.max(16,Math.round((t.sparkCount??72)*e.lodFactor)),c=t.intensity??2,r=1.42,l={...U(e),uCoreR:{value:i},uSpikeGain:{value:u},uSpikeFreq:{value:s},uCharge:{value:0},uErupt:{value:0}};l.uIntensity.value=c;let d=e.lod===0?4:e.lod===1?3:2,h=new a.IcosahedronGeometry(1,d),m=y(e,{uniforms:l,side:a.FrontSide,blending:a.NormalBlending,depthWrite:!0,vertex:`
        uniform float uTime,uCoreR,uSpikeGain,uSpikeFreq,uCharge,uErupt;
        varying float vSpike;
        varying vec3 vNormV;
        varying vec3 vViewDir;
        varying vec3 vDir;

        float ferroField(vec3 d,float t,float freq){
          float rot=t*1.15;
          float c=cos(rot),s=sin(rot);
          vec3 r=vec3(d.x*c-d.z*s,d.y,d.x*s+d.z*c);
          float f=freq*0.92;
          float g1=abs(cos(r.x*f)*cos(r.y*f)*cos(r.z*f));
          vec3 q=vec3(r.x*0.72+r.y*0.69,r.z*0.76-r.x*0.65,r.y*0.71-r.z*0.70);
          float g2=abs(cos(q.x*f+t*1.4)*cos(q.y*f-t*1.1)*cos(q.z*f+0.7));
          float raw=max(g1,g2*0.92);
          return pow(sat((raw-0.12)/0.88),2.15);
        }

        void main(){
          vec3 n=normalize(position);
          vDir=n;
          float spike=ferroField(n,uTime,uSpikeFreq);
          float amp=uSpikeGain*1.32*uCharge*(1.0-0.58*uErupt);
          // Finite-difference normal perturbation for liquid-metal specular highlights
          vec3 t1=normalize(abs(n.y)<0.9?cross(n,vec3(0.0,1.0,0.0)):cross(n,vec3(1.0,0.0,0.0)));
          vec3 t2=cross(n,t1);
          float eps=0.028;
          float s1=ferroField(normalize(n+t1*eps),uTime,uSpikeFreq);
          float s2=ferroField(normalize(n+t2*eps),uTime,uSpikeFreq);
          vec3 displacedN=normalize(n-((s1-spike)*t1+(s2-spike)*t2)*(amp*4.8));

          vSpike=spike;
          float radius=uCoreR*(1.0-0.22*uErupt)+amp*spike;
          vec3 p=n*radius;
          vec4 mv=modelViewMatrix*vec4(p,1.0);
          vNormV=normalize(normalMatrix*displacedN);
          vViewDir=normalize(-mv.xyz);
          gl_Position=projectionMatrix*mv;
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uTime,uEnv,uIntensity,uLook,uCharge,uErupt;
        varying float vSpike;
        varying vec3 vNormV;
        varying vec3 vViewDir;
        varying vec3 vDir;
        ${M}
        void main(){
          vec3 N=normalize(vNormV);
          vec3 V=normalize(vViewDir);
          float ndv=sat(dot(N,V));
          float fres=pow(1.0-ndv,3.4);
          // Studio metallic reflection bands on glossy jet-black ferrofluid thorns
          vec3 R=reflect(-V,N);
          float specKey=pow(sat(dot(R,normalize(vec3(0.45,0.78,0.42)))),18.0)*0.85;
          float skyBand=pow(sat(0.5+0.5*R.y),4.0)*0.22;
          vec3 obsidian=vec3(0.012,0.014,0.022)+vec3(0.24,0.27,0.34)*(skyBand+specKey)+uMid*fres*0.28;

          // Incandescent molten iron strictly inside the narrow deep crevices between thorns
          float crevice=pow(smoothstep(0.14,0.0,vSpike),1.85);
          float vein=pow(sat(1.0-abs(fbm(vDir.xy*5.2+vec2(uTime*0.7,-uTime*0.5))*2.0-1.0)),7.0)*smoothstep(0.35,0.04,vSpike);
          float magmaHeat=sat((crevice*0.95+vein*0.7)*(0.55+0.75*uCharge+0.65*uErupt));
          vec3 magma=rampPalette(sat(0.38+magmaHeat*0.62),uShadow,uMid,uHigh)*uIntensity*(1.15+1.1*magmaHeat);

          vec3 col=mix(obsidian,magma,smoothstep(0.06,0.58,magmaHeat));
          if(isToon(uLook))col=floor(col*4.0+0.25)/4.0;
          gl_FragColor=vec4(col,sat(uEnv));
        }
      `}),f=o.mesh("ferro-core",h,m,5);f.position.y=r;let p=new a.Group;p.name="ferro-flux-cage",p.position.y=r,o.add(p);let g=y(e,{uniforms:l,vertex:`
        varying vec2 vUv;
        void main(){
          vUv=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uTime,uEnv,uIntensity,uLook,uCharge,uErupt;
        varying vec2 vUv;
        ${M}
        void main(){
          float pulse=smoothstep(0.35,0.98,0.5+0.5*sin(vUv.x*TAU*3.0-uTime*9.0));
          float fade=(1.0-uErupt*0.85)*uCharge;
          float a=sat(pulse*fade*uEnv*0.72);
          if(a<0.01)discard;
          vec3 col=rampPalette(sat(0.45+0.5*pulse),uShadow,uMid,uHigh);
          gl_FragColor=vec4(col*uIntensity*1.4,a);
        }
      `}),x=e.lod>=2?2:4;for(let z=0;z<x;z++){let $=new a.TorusGeometry(i*1.48,.016,6,e.lod>=2?28:48),w=o.mesh("ferro-flux-"+z,$,g,4,p);w.rotation.y=z/x*Math.PI,w.rotation.x=.35*(z%2===0?1:-1)}let B=new a.RingGeometry(.18,1,Math.max(20,Math.round(48*e.lodFactor)),4).rotateX(-Math.PI*.5);B.translate(0,.025,0);let T=y(e,{uniforms:l,vertex:`
        varying vec2 vXZ;
        void main(){
          vXZ=position.xz;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uEnv,uIntensity,uLook,uErupt,uSeed;
        varying vec2 vXZ;
        ${M}
        void main(){
          if(uErupt<0.01)discard;
          float r=length(vXZ);
          float front=0.25+0.72*sqrt(uErupt);
          float ring=exp(-pow((r-front)*9.5,2.0));
          float slag=fbm(vXZ*5.5+uSeed)*smoothstep(front+0.08,0.18,r)*(1.0-uErupt*0.55);
          float lum=ring*1.45+slag*0.85;
          float a=sat(lum*(1.0-0.6*uErupt)*uEnv);
          if(a<0.01)discard;
          vec3 col=rampPalette(sat(0.3+ring*0.65),uShadow,uMid,uHigh);
          gl_FragColor=vec4(col*uIntensity*1.6,a);
        }
      `}),R=o.mesh("ferro-anvil-scorch",B,T,3),O=Math.max(8,Math.round(22*e.lodFactor)),Q=ze(e,2.5,4501),W=y(e,{uniforms:l,blending:a.NormalBlending,depthWrite:!0,vertex:`
        varying float vTip;
        void main(){
          vTip=sat(0.5+0.5*position.y);
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.0);
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uEnv,uIntensity,uLook,uErupt;
        varying float vTip;
        ${M}
        void main(){
          float cooling=sat(1.15-uErupt*0.75);
          vec3 hot=rampPalette(sat(0.35+vTip*0.65),uShadow,uMid,uHigh)*uIntensity*1.6;
          vec3 darkIron=uShadow*0.22;
          vec3 col=mix(darkIron,hot,sat(vTip*cooling));
          gl_FragColor=vec4(col,sat(uEnv));
        }
      `}),A=new a.InstancedMesh(Q,W,O);A.name="ferro-slag-wedges",A.frustumCulled=!1,A.renderOrder=5,o.trackGeo(Q),o.trackMat(W),o.add(A);let Y=new a.OctahedronGeometry(1,0),H=y(e,{uniforms:l,vertex:`
        void main(){
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.0);
        }
      `,fragment:`
        uniform vec3 uShadow,uMid,uHigh;
        uniform float uEnv,uIntensity,uLook;
        ${M}
        void main(){
          vec3 col=rampPalette(0.86,uShadow,uMid,uHigh);
          gl_FragColor=vec4(col*uIntensity*2.1,sat(uEnv));
        }
      `}),J=new a.InstancedMesh(Y,H,v);J.name="ferro-forge-sparks",J.frustumCulled=!1,J.renderOrder=6,o.trackGeo(Y),o.trackMat(H),o.add(J);let N=e.jumpRng(4502),de=Array.from({length:O},(z,$)=>{let w=$/O*ue+(N()-.5)*.22,I=i*(1.35+1.85*N());return{ang:w,landR:I,tilt:.35+.35*N(),size:.065+.055*N()}}),oe=Array.from({length:v},()=>{let z=N()*ue,$=2.2+4.8*N(),w=-1.8-3.2*N();return{vx:Math.cos(z)*$,vz:Math.sin(z)*$,vy0:w,ang:z,bounce:.36+.26*N(),size:.018+.024*N(),delay:N()*.09}}),k=new a.Object3D,L=new a.Vector3,b=new a.Vector3(0,1,0),E=new a.Vector3,q="#"+new a.Color(e.palette[1]).lerp(new a.Color(e.palette[2]),.55).getHexString();return{update(z,$={}){let w=F(z,e,t,"once"),I=w.p,S=_(.02,n,I),j=I<n?0:re((I-n)/Math.max(.08,1-n),0,1),Z=Math.exp(-Math.pow((I-n)/.045,2));l.uTime.value=w.t,l.uPhase.value=I,l.uEnv.value=w.env,l.uCoreR.value=i,l.uSpikeGain.value=u,l.uSpikeFreq.value=s,l.uCharge.value=S,l.uErupt.value=j,l.uIntensity.value=c;let ae=S*(1-j)*.028;f.position.set(Math.sin(w.t*37)*ae,r+.08*Math.sin(w.t*2.6),Math.cos(w.t*41)*ae),f.rotation.y=w.t*.55,p.position.copy(f.position),p.rotation.y=-w.t*1.9;let we=i*3.6;R.visible=j>.01&&w.env>.01,R.scale.set(we,1,we),A.visible=j>.005&&w.env>.01;for(let V=0;V<O;V++){let P=de[V],me=re(j*3.4,0,1),ee=i+u*.85,K=fe(ee*.7,P.landR,me),X=fe(r+.15,.09,me*me);k.position.set(Math.cos(P.ang)*K,X,Math.sin(P.ang)*K),L.set(Math.cos(P.ang)*.65,-.75,Math.sin(P.ang)*.65).normalize(),k.quaternion.setFromUnitVectors(b,L);let te=P.size*w.env*(1-.45*_(.65,1,j));k.scale.set(te*.65,te*2.1,te*.65),k.updateMatrix(),A.setMatrixAt(V,k.matrix)}A.instanceMatrix.needsUpdate=!0,J.visible=j>.005&&w.env>.01;let ye=Math.max(.2,(1-n)*w.dur);for(let V=0;V<v;V++){let P=oe[V],me=Math.max(0,j-P.delay),ee=me*ye,K=15.5,X=P.vy0*P.vy0+2*K*(r-.03),te=(P.vy0+Math.sqrt(Math.max(0,X)))/K,ie,he,Ve,ce=P.vx,Te,be=P.vz;if(ee<=te)ie=Math.cos(P.ang)*i*.75+ce*ee,Ve=Math.sin(P.ang)*i*.75+be*ee,he=r+P.vy0*ee-.5*K*ee*ee,Te=P.vy0-K*ee;else{let Se=ee-te,Re=Math.abs(P.vy0-K*te)*P.bounce;ce*=.72,be*=.72,ie=Math.cos(P.ang)*i*.75+P.vx*te+ce*Se,Ve=Math.sin(P.ang)*i*.75+P.vz*te+be*Se;let pe=.03+Re*Se-.5*K*Se*Se;pe>=.03?(he=pe,Te=Re-K*Se):(he=.03,Te=0)}L.set(ce,Te,be);let xe=L.length();xe>.001?L.divideScalar(xe):L.set(0,1,0),k.position.set(ie,Math.max(.02,he),Ve),k.quaternion.setFromUnitVectors(b,L);let Ge=(me>0?1:0)*(1-_(.55,1,me))*w.env,_e=Math.max(1e-4,P.size*Ge);k.scale.set(_e*.55,_e*(1.5+Math.min(5.5,xe*.55)),_e*.55),k.updateMatrix(),J.setMatrixAt(V,k.matrix)}if(J.instanceMatrix.needsUpdate=!0,$.mist){let V=j>0?i*(1.2+2.6*Math.sqrt(j)):i*1.25;$.mist.wave(e.group,V,(.35+.65*Math.max(S*.5,Z))*w.env)}if(w.env>.02){let V=Ne(e.group,E,0,j>.2?.65:r,0);e.emitLight({color:q,position:V,intensity:(2.2+2.8*S+9.5*Z)*w.env,distance:Math.max(10,i*11)})}Z>.08&&e.emitPost&&e.emitPost({whiteout:Z*.15,bloomSpike:Z*1.35,exposureBoost:1+Z*.24})},dispose:()=>o.dispose()}}});export{re as a,fe as b,_ as c,le as d,U as e,F as f,C as g,Oe as h,st as i,rt as j,ut as k,y as l,D as m,ve as n,M as o,lt as p,vt as q};
