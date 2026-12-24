/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{G as ce}from"./chunk-GFIE3HWI.js";import{a as X}from"./chunk-EBVVJZJG.js";import{e as J}from"./chunk-IYWVHLT3.js";import{n as O}from"./chunk-WCF6RCN4.js";import{e as Ue}from"./chunk-AETYKGT4.js";import*as W from"three";import*as G from"three";var nt=(i,t)=>i.dot(t)+.043*Math.sin(13*i.x+7*i.y-9*i.z)+.022*Math.sin(19*i.z-27*i.y)+.014*Math.sin(34*i.x-17*i.z+8*i.y),Xe=`
  varying vec3 vSurface;
  uniform vec4 uCutPlane;
  uniform vec3 uCutHue;
  float cutEdge(vec3 p){
    return dot(uCutPlane.xyz,p)+.043*sin(13.*p.x+7.*p.y-9.*p.z)
      +.022*sin(19.*p.z-27.*p.y)+.014*sin(34.*p.x-17.*p.z+8.*p.y);
  }
`;function rt(i){let t=new G.Matrix4().copy(i.matrixWorld).invert(),l=new G.Matrix4,r=new G.Vector3,s=new G.Vector3,o=new G.Vector3,n=[],e=0;return i.traverseVisible(f=>{if(!f.isMesh||f.material.side===G.BackSide||f.name.startsWith("dummy_shadow"))return;let{index:a,attributes:{position:c}}=f.geometry,p=Math.floor((a??c).count/3),d=new Float64Array(p);l.multiplyMatrices(t,f.matrixWorld);let u=(v,m)=>v.fromBufferAttribute(c,a?a.getX(m):m).applyMatrix4(l);for(let v=0;v<p;v++)u(r,3*v),u(s,3*v+1),u(o,3*v+2),e+=s.sub(r).cross(o.sub(r)).length(),d[v]=e;p&&n.push({mesh:f,cumulative:d,total:e})}),{batches:n,total:e}}function Oe(i,t,l){i.updateWorldMatrix(!0,!0);let{batches:r,total:s}=rt(i),o=X(l),n=new Map;for(let e=0;e<t;e++){let f=o()*s,{mesh:a,cumulative:c}=r.find(y=>y.total>f),p=0,d=c.length-1;for(;p<d;){let y=p+d>>1;c[y]>f?d=y:p=y+1}let u=a.geometry.index,v=y=>u?u.getX(3*p+y):3*p+y,m=Math.sqrt(o()),h=o()*m;n.has(a)||n.set(a,[]),n.get(a).push({i:e,a:v(0),b:v(1),c:v(2),u:1-m,v:h,w:m-h})}return n}function it(i,t){let l=new G.Matrix4().copy(i.matrixWorld).invert(),r=new G.Matrix4,s=new G.Vector3,o=1/0,n=-1/0;return i.traverseVisible(e=>{if(!e.isMesh||e.name.startsWith("dummy_shadow"))return;r.multiplyMatrices(l,e.matrixWorld);let f=e.geometry.attributes.position;for(let a=0;a<f.count;a++){let c=s.fromBufferAttribute(f,a).applyMatrix4(r).dot(t);o=Math.min(o,c),n=Math.max(n,c)}}),[o-.13,n+.13]}function Le(i,t,l,r){let s=i.group,o=new G.Matrix4,n=new G.Matrix4,e=new G.Vector3,f=new G.Vector3,a=new G.Vector3,c=new G.Vector3,p=Array.from({length:l},()=>new G.Vector3),d=new Float32Array(l),u=new Float32Array(l*8),v=[];for(let m of[0,1]){let h=m?.58:.14;r(h+.14),s.updateWorldMatrix(!0,!0),o.copy(s.matrixWorld).invert();let y=new G.Vector3().setFromMatrixPosition(i.sockets.weapon_tip.matrixWorld).applyMatrix4(o);y.y-=.91,y.length()<.05&&y.set(-.35,1,.3),y.normalize();let[w,T]=it(s,y),z=new G.Vector4(y.x,y.y,y.z,0),F=M=>z.setW(G.MathUtils.lerp(w,T,m?M:1-M)),b=6;for(let M=0;M<=b;M++){let C=M/b;r(h+.28*C),s.updateWorldMatrix(!0,!0),o.copy(s.matrixWorld).invert();let H=F(C).w;for(let[N,Q]of t){let fe=N.geometry.attributes.position;n.multiplyMatrices(o,N.matrixWorld);for(let{i:Y,a:E,b:R,c:$,u:g,v:q,w:B}of Q){let k=(m*l+Y)*4;if(u[k+3])continue;e.fromBufferAttribute(fe,E),f.fromBufferAttribute(fe,R),a.fromBufferAttribute(fe,$),c.copy(e).multiplyScalar(g).addScaledVector(f,q).addScaledVector(a,B).applyMatrix4(n);let j=(nt(c,y)-H)*(m?-1:1);if(c.applyMatrix4(s.matrix),M&&(j>=0||M===b)){let _=j<=0?1:G.MathUtils.clamp(-d[Y]/(j-d[Y]),0,1);p[Y].lerp(c,_).toArray(u,k),u[k+3]=h+.28*(M-1+_)/b}else p[Y].copy(c),d[Y]=j}}}v.push(F)}return{anchors:u,planes:v}}var{clamp:Ye}=W.MathUtils;function st(i,t,l){let r={value:new W.Vector4(0,0,0,10)},s={value:new W.Matrix4},o=new Set,n=new Set,e=new W.MeshDepthMaterial({depthPacking:W.RGBADepthPacking}),f=new W.MeshDistanceMaterial;function a(c){c.isMesh&&(c.name.startsWith("dummy_shadow")?n.add(c.material):o.add(c.material),c.castShadow&&(c.customDepthMaterial=e,c.customDistanceMaterial=f))}i.traverse(a),t.forEach(a),i.getObjectByName("dummy_torso").material.addEventListener("dispose",()=>{e.dispose(),f.dispose()});for(let c of[...o,e,f]){let p=c.onBeforeCompile,d=c.customProgramCacheKey();c.customProgramCacheKey=()=>d+"-surface-cut",c.onBeforeCompile=function(u,v){p.call(this,u,v),Object.assign(u.uniforms,{uCutPlane:r,uToActor:s,uCutHue:{value:l}}),u.vertexShader=`uniform mat4 uToActor; varying vec3 vSurface;
`+u.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          vSurface=(uToActor*modelMatrix*vec4(transformed,1.)).xyz;
        `),u.fragmentShader=Xe+u.fragmentShader.replace("#include <clipping_planes_fragment>",`
          #include <clipping_planes_fragment>
          float cutGap=uCutPlane.w-cutEdge(vSurface);
          if(cutGap<0.)discard;
        `).replace("#include <tonemapping_fragment>",`
          float lip=1.-smoothstep(.013,.031,cutGap);
          float seam=1.-smoothstep(.026,.085,cutGap);
          gl_FragColor.rgb*=1.-.86*seam;
          gl_FragColor.rgb+=uCutHue*(2.6*lip+.42*exp(-19.*cutGap))+
            vec3(1.,.92,.76)*(1.-smoothstep(.002,.012,cutGap));
          #include <tonemapping_fragment>
        `)}}return(c,p)=>{let d=c>=.5?1:0,u=Ye((c-(d?.58:.14))/.28,0,1);if(c<=.14||c>=.86){r.value.set(0,0,0,10);return}i.updateWorldMatrix(!0,!1),s.value.copy(i.matrixWorld).invert(),r.value.copy(p[d](u));let v=d?u:1-u;for(let m of n)m.opacity*=v;for(let m of t)m.visible=v>0}}function ct(i,t,l,r,s){let o=new W.InstancedBufferAttribute(new Float32Array(t*8),4),n=new W.InstancedBufferAttribute(new Float32Array(t*8),4),e=X(l^353261);for(let u=0;u<t;u++){let v=6.28318*e(),m=e(),h=e();n.setXYZW(u,v,m,h,1),n.setXYZW(u+t,v,m,h,-1)}let f=J({count:2*t,attributes:{anchor:o,spin:n}}),a={hue:{value:r},phase:{value:0},trails:{value:s?0:1}},c=O({uniforms:a,transparent:!0,depthWrite:!1,blending:W.AdditiveBlending,vertex:`
      attribute vec4 anchor,spin;
      uniform float phase,trails;
      varying vec2 uvFlake;
      varying float energy,turn;
      void main(){
        float age=(phase-anchor.w)*spin.w;
        float life=.18+.23*spin.y;
        float f=clamp(age/life,0.,1.);
        float arc=spin.x+f*(1.9+spin.z*1.6);
        float radius=f*(.32+.94*spin.y);
        float rise=f*(.34+1.23*spin.z)*clamp(.65*(2.76-anchor.y),.16,1.)-.19*f*f;
        vec3 p=anchor.xyz+vec3(radius*cos(arc),rise,radius*sin(arc));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float angle=spin.x+f*5.7;
        float s=sin(angle),c=cos(angle);
        turn=abs(sin(spin.x+f*12.));
        uvFlake=position.xy;
        float size=(.013+.038*spin.z*spin.z)*length(modelMatrix[0].xyz);
        energy=step(0.,age)*(1.-smoothstep(.04,.98,f))*(.45+.55*turn);
        vec2 stretch=vec2(.51+.49*turn,1.24+trails*1.53*sin(f*3.14159));
        mv.xy+=mat2(c,s,-s,c)*(position.xy*stretch)*size;
        gl_Position=projectionMatrix*mv;
      }`,fragment:`
      uniform vec3 hue;
      varying vec2 uvFlake;
      varying float energy,turn;
      void main(){
        float d=abs(uvFlake.x)+abs(uvFlake.y);
        float glint=1.-smoothstep(.07,.55,d);
        vec3 tint=hue*(1.24+turn)+vec3(.95,.74,.45)*glint;
        gl_FragColor=vec4(tint,energy*(glint+.58*exp(-3.*dot(uvFlake,uvFlake))));
      }`}),p=new W.Mesh(f,c);p.name="Surface flakes",p.frustumCulled=!1,p.renderOrder=8,i.add(p);let d;return(u,v)=>{p.visible=u>.14&&u<.86,p.visible&&(d!==v&&(d=v,o.array.set(v.anchors),o.needsUpdate=!0),a.phase.value=u)}}function lt(i,t,l){let s=new W.InstancedBufferAttribute(new Float32Array(28),4),o=new W.InstancedBufferAttribute(new Float32Array(28),4),n={value:0},e=J({count:7,segX:48,attributes:{origin:s,target:o}}),f=O({uniforms:{phase:n,hue:{value:l}},transparent:!0,depthWrite:!1,side:W.DoubleSide,forceSinglePass:!0,blending:W.AdditiveBlending,vertex:`
      attribute vec4 origin,target;
      uniform float phase;
      varying vec2 uvLine;
      varying float alive;
      vec3 path(float u,float n){
        float a=u*4.9+n*2.39996;
        float radius=sin(3.141593*u)*(.61+.056*n);
        vec3 p=mix(origin.xyz,target.xyz,u);
        p+=radius*vec3(sin(a),.73+.54*cos(a),cos(a));
        return (modelViewMatrix*vec4(p,1.)).xyz;
      }
      void main(){
        float n=float(gl_InstanceID);
        float age=(phase-origin.w)/(target.w-origin.w);
        alive=smoothstep(0.,.11,age)*(1.-smoothstep(.88,1.,age));
        float u=clamp(1.42*age-.42*(1.-uv.x),0.,1.);
        vec3 p=path(u,n);
        vec2 d=path(u+.01,n).xy-p.xy;
        vec2 axis=normalize(vec2(-d.y,d.x)+vec2(.000001,0.));
        float width=(.018-.00125*n)*length(modelMatrix[0].xyz);
        p.xy+=axis*(width*position.y);
        gl_Position=projectionMatrix*vec4(p,1.);
        uvLine=vec2(uv.x,position.y);
      }`,fragment:`
      uniform vec3 hue;
      varying vec2 uvLine;
      varying float alive;
      void main(){
        float center=1.-abs(uvLine.y);
        float tip=smoothstep(.72,.93,uvLine.x);
        float fade=uvLine.x*(1.-smoothstep(.94,1.,uvLine.x));
        gl_FragColor=vec4(hue*(1.+tip)+vec3(.86,.64,.34)*tip,alive*fade*center*center);
      }`}),a=new W.Mesh(e,f);a.name="Portal threads",a.frustumCulled=!1,a.renderOrder=7,i.add(a);let c;return(p,d)=>{if(a.visible=p>.14&&p<.86,n.value=p,!(!a.visible||c===d)){c=d;for(let u=0;u<7;u++){let v=Math.floor(u*t/7)*4;s.array.set(d.anchors.subarray(v,v+4),u*4);let m=v+t*4;o.array.set(d.anchors.subarray(m,m+4),u*4)}s.needsUpdate=!0,o.needsUpdate=!0}}}function Ee(i,t,l,r,s,o,n){let e=o?64:384;n[0](.28);let f=Oe(t.group,e,r),a=n.map(u=>Le(t,f,e,u)),c=st(t.group,l,s),p=ct(i,e,r,s,o),d=o?null:lt(i,e,s);return(u,v)=>{let m=a[v];c(u,m.planes),p(u,m),d?.(u,m)}}function Gt(i,t){let l=new W.Group;l.scale.setScalar(2.42),i.add(l);let r=Ue({as:"Dissolve subject",rotation:[0,-.56,0],rig:{weapon:"katana",cloak:!0,style:"archmage_dusk",motions:[{clip:"idle_ready",at:[0,1]}]}});l.add(r.group);let s=new Map;r.group.traverse(e=>{if(e.isMesh)for(let f of["map","gradientMap"]){let a=e.material[f];if(!(!a?.userData.shared||a.userData.cutCopy)){if(!s.has(a)){let c=a.clone();c.userData={cutCopy:!0},c.needsUpdate=!0,s.set(a,c)}e.material[f]=s.get(a)}}});let o=e=>{r.update(e*t.duration,t.duration),r.group.visible=e<.42||e>.58},n=Ee(l,r,[],t.seed,new W.Color(t.colors[0]),t.lod>=2,[o]);return e=>{let f=Ye(e/t.duration,0,1);o(f),n(f,0)}}function Dt(i,t,l,r,s=[]){let o=t.beats.map(e=>f=>l.poseHero(e.start+f*(e.ready-e.start),e)),n=Ee(i,l.hero.rig,s,t.config.seed,r[1],t.config.compact,o);return(e,f)=>n(f?.u??1,f?.b.i??0)}import*as V from"three";import*as ge from"three";var Z=32,Te=16*Z+4,he=Z*Z,be=ge.MathUtils.clamp;function ft(i,t){let l=new Float32Array(he),r=t%1231*.063,s=i==="split",o=i==="strip";for(let n=0;n<he;n++){let e=n%Z-16,f=(n>>5)-16,a=.78*Math.sin(e*1.14+f*.44+r)+.58*Math.cos(f*1.5-e*.71)+.47*Math.sin(e*2+f*2.08),c=14.6-Math.hypot(e,f*1.24);o&&(c=Math.min(c,4.7-Math.abs(f-3.1*Math.sin(e*.26)))),s&&(c=Math.min(c,Math.abs(e)-2.9)),i==="island"&&(c=Math.min(c,Math.hypot(e*1.05,f)-5.6)),l[n]=i==="dry"?0:be(.5+(c+a)*.34,0,1)}return l}function dt(i){if(i[Te]<.5)return[];let t=new Float32Array(he).fill(1/0),l=new Int32Array(he).fill(-1),r=new Set([Te]);t[Te]=0;let s=Te,o=1/0;for(let e=0;e<he&&r.size;e++){let f=-1;for(let d of r)(f<0||t[d]<t[f])&&(f=d);r.delete(f);let a=f%Z,c=f>>5,p=Math.hypot(28-a,16-c);if(p<o&&(o=p,s=f),!p)break;for(let d=-1;d<=1;d++)for(let u=-1;u<=1;u++){if(a+u<0||a+u>=Z||c+d<0||c+d>=Z)continue;let v=f+u+d*Z;if(i[v]<.5||i[f+u]<.5||i[f+d*Z]<.5)continue;let m=t[f]+(d&&u?1.414:1)*(1+5*(1-i[v]));m>=t[v]||(l[v]=f,t[v]=m,r.add(v))}}let n=[];for(let e=s;e>=0&&n.length<he;e=l[e])n.push([e%Z,e>>5]);return n.reverse()}function ut(i,t,l,r){let s=X(l^989),o=i.map(([e,f],a)=>{let c=a&&a<i.length-1?.69:0;return[e+c*(s()-.5),f+c*(s()-.5),a/(i.length-1),1]}),n=[o];for(let e=0;e<(r?1:10);e++){let f=be(Math.round((.23+e*.38196%.62)*(o.length-1)),0,o.length-1),a=[o[f]],c=1.13+Math.PI*e+.45*Math.sin(f);for(let p=1;p<=7;p++){let d=c+1.6*(s()-.5),[u,v,m]=a.at(-1),h=u+Math.cos(d),y=v+Math.sin(d);if((t[Math.round(y)*Z+Math.round(h)]??0)<.58)break;a.push([h,y,m+.024,.73-p*.068])}n.push(a)}return n}function _e(i,t,l){let r=ft(i,t),s=dt(r),o=l?128:256,n=o/Z,e=new Uint8Array(o*o*4);for(let a=0;a<o;a++)for(let c=0;c<o;c++){let p=be(c/n-.5,0,30.99),d=be(a/n-.5,0,30.99),u=(d|0)*Z+(p|0),v=p%1,m=d%1,h=(r[u]*(1-v)+r[u+1]*v)*(1-m)+(r[u+Z]*(1-v)+r[u+Z+1]*v)*m;e[(a*o+c)*4]=Math.round(255*h)}if(s.length>1)for(let a of ut(s,r,t,l))for(let c=1;c<a.length;c++){let[p,d,u]=a[c-1],[v,m,h,y]=a[c],w=v-p,T=m-d;for(let z=Math.floor((d-3)*n);z<=(d+4)*n;z++)for(let F=Math.floor((p-3)*n);F<=(p+4)*n;F++){if(z<0||F<0||F>=o||z>=o)continue;let b=(F+.5)/n-.5-p,M=(z+.5)/n-.5-d,C=be((b*w+M*T)/Math.max(.001,w*w+T*T),0,1),H=Math.round(255*(1-Math.hypot(b-w*C,M-T*C)/2.3)),N=(z*o+F)*4;H<=e[N+1]||(e[N+1]=H,e[N+2]=Math.min(255,Math.round((u+(h-u)*C)*225)),e[N+3]=Math.round(y*255))}}let f=new ge.DataTexture(e,o,o);return f.magFilter=f.minFilter=ge.LinearFilter,f.needsUpdate=!0,{tex:f,route:s}}var de=i=>({value:i}),pt=new V.Vector2(4.5/32,16.5/32),me=`
  uniform vec3 deep,arc,hot;
  uniform float age,opacity,clock;
`;function ze(i,t,l,r,s){let o=new V.Mesh(l,O({transparent:!0,depthWrite:!1,forceSinglePass:!0,side:V.DoubleSide,...r}));return o.frustumCulled=!1,o.renderOrder=s,o.name=t,i.add(o),o}function vt(i,t,l){let r=new V.PlaneGeometry(1,1);ze(i,"Conductive waterline",r,{uniforms:t,fragmentChunks:["hash21_a","noise2d","tau"],vertex:`
      varying vec2 p;
      uniform vec2 source,span;
      void main(){
        p=uv;
        vec2 ground=(p-source)*span;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(ground.x,0.,ground.y,1.);
      }`,fragment:me+`
      uniform vec2 source,span;
      uniform sampler2D field;
      varying vec2 p;
      void main(){
        vec4 m=texture2D(field,p);
        float w=clock*TAU;
        float g=noise(p*57.+.4*vec2(cos(w),sin(w)));
        float wet=m.r+.19*(g-.5);
        float border=smoothstep(.35,.55,wet);
        if(border<.005)discard;
        float rim=exp(-abs(wet-.56)*16.);
        float d=length((p-source)*span);
        float flow=noise(p*vec2(13.,43.)+vec2(.34*sin(w),.45*cos(w)));
        float ridge=smoothstep(.72,.99,flow+.08*g);
        vec2 cell=p*vec2(10.,7.);
        float drop=fract(2.*clock+hash(floor(cell)));
        float circles=exp(-63.*abs(length(fract(cell)-.5)-.43*drop))*sin(drop*3.14159);
        vec3 col=vec3(.003,.011,.024)+deep*(.034+.14*flow)+arc*(.024*flow+.052*ridge);
        col+=hot*(ridge*.12+.21*rim+.26*circles);
        float pulse=max(0.,age);
        float front=age*3.24;
        float alive=smoothstep(m.b-.06,m.b+.03,front)*(1.-smoothstep(.33,.9,age));
        float voltage=.76+.24*cos(clock*106.81+m.b*12.);
        float spark=alive*(voltage+1.6*exp(-abs(m.b-front)*18.)+1.27*exp(-abs(m.b+front-1.83)*24.));
        float wire=pow(m.g,18.);
        float spec=pow(m.g,3.);
        float ripple=abs(d-.11-6.1*pulse+.035*g);
        float wave=(exp(-ripple*32.)+.37*exp(-abs(ripple-.19)*38.))*step(0.,age)*(1.-smoothstep(.13,.74,age));
        float hit=exp(-d*3.1-9.*abs(age))*(1.+3.*step(0.,age));
        col+=deep*(wave+.2*hit+spec*alive)*1.5;
        col+=arc*(.32*wave+hit+spark*m.a*(spec*.96+wire*1.1));
        col+=hot*(spark*m.a*wire*3.9+rim*(wave+.36*hit)+.23*hit);
        ${l?"":"col+=arc*spec*spark*ridge*.64+hot*pow(m.g,45.)*spark*m.a;"}
        gl_FragColor=vec4(col,border*opacity*.94);
      }`},2)}function mt(i,t,l,r,s,o){let n=X(l),e=[],f=[],a=[];function c(u,v,m,h,y,w){let T=[];for(let z=0;z<=m;z++){let F=z/m,b=Math.sin(Math.PI*F),M=u.clone().lerp(v,F);M.x+=b*h*(Math.sin(F*11+w)*.72+n()-.5),M.z+=b*h*(Math.cos(F*15+w)*.57+n()-.5);let C=e.length/3;for(let H of[-1,1])e.push(M.x,M.y,M.z),a.push(H,y*(1-.58*F),M.y/r,b*h);z&&f.push(C-2,C-1,C,C,C-1,C+1),T.push(M)}return T}let p=c(new V.Vector3,new V.Vector3(o?r*.26:0,r,o?.1:0),40,r*.118,1,n()*6);for(let u=0;u<(s?2:9);u++){let v=p[4+Math.floor(n()*32)],m=v.clone().add(new V.Vector3((u%2?.21:-.21)*r,.08*r,(n()-.5)*r*.2));c(v,m,13,r*.045,.46,n()*6)}let d=new V.BufferGeometry().setIndex(f);return d.setAttribute("position",new V.Float32BufferAttribute(e,3)),d.setAttribute("branch",new V.Float32BufferAttribute(a,4)),ze(i,"Rain leader",d,{uniforms:t,blending:V.AdditiveBlending,vertex:me+`
      attribute vec4 branch;
      varying vec3 v;
      void main(){
        vec3 a=position;
        a.x+=sin(clock*144.5+branch.z*7.)*branch.w*.45;
        vec4 eye=modelViewMatrix*vec4(a,1.);
        eye.x+=branch.x*.22*branch.y;
        v=branch.xyz;
        gl_Position=projectionMatrix*eye;
      }`,fragment:me+`
      varying vec3 v;
      void main(){
        float x=abs(v.x);
        float front=smoothstep(-.108,-.075,age+.074*v.z);
        float back=1.-smoothstep(.115,.47,age);
        float rise=exp(-9.*abs(v.z-7.6*age));
        float flash=(.82+.18*cos(clock*131.))*(.36+1.6*exp(-abs(age)*11.)+rise);
        float core=1.-smoothstep(.06,.17+min(.46,fwidth(v.x)*.45),x);
        gl_FragColor=vec4(hot*core*2.35+arc*exp(-x*3.65),opacity*flash*front*back*v.y);
      }`},8)}function ht(i,t,l,r){if(l.length<3)return;let s=X(r^912),o=[],n=[],e=[],f=t.span.value;for(let c=0;c<8;c++){let p=Math.floor((c+.22*s())*(l.length-1)/8),d=Math.min(l.length-1,p+2+Math.floor(s()*4)),u=f.y*(.024+.076*s());for(let v=0;v<=12;v++){let m=v/12,h=p+(d-p)*m,y=Math.floor(h),w=l[y],T=l[Math.min(l.length-1,y+1)],z=(w[0]-4+(T[0]-w[0])*(h-y))*f.x/32,F=(w[1]-16+(T[1]-w[1])*(h-y))*f.y/32,b=u*Math.sin(Math.PI*m)*(.75+.4*s()),M=o.length/3;for(let C of[-1,1])o.push(z,b+.01,F),e.push(C,h/(l.length-1),c);v&&n.push(M-2,M-1,M,M,M-1,M+1)}}let a=new V.BufferGeometry().setIndex(n);return a.setAttribute("position",new V.Float32BufferAttribute(o,3)),a.setAttribute("trail",new V.Float32BufferAttribute(e,3)),ze(i,"Surface streamers",a,{uniforms:t,blending:V.AdditiveBlending,vertex:me+`
      attribute vec3 trail;
      varying vec3 path;
      void main(){
        vec3 p=position;
        p.y*=1.+.21*sin(age*34.+trail.z);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        eye.y+=.052*trail.x;
        path=trail;
        gl_Position=projectionMatrix*eye;
      }`,fragment:me+`
      varying vec3 path;
      void main(){
        float d=abs(path.x);
        float light=age*3.45-path.y;
        float transmit=smoothstep(-.05,.03,light)*(1.-smoothstep(.09,.54,light));
        float reverse=exp(-6.*abs(path.y+age*3.45-2.));
        float spark=.81+.19*cos(age*41.+path.z);
        gl_FragColor=vec4(mix(arc,hot,exp(-8.*d)),(transmit+reverse)*spark*opacity*exp(-3.4*d));
      }`},7)}function gt(i,t,l,r){let s=r?33:135,o=X(l^712),n=[];for(let e=0;e<s;e++)n.push(o(),o(),o(),o());ze(i,"Rain and corona",J({count:s,attributes:{drop:[n,4]}}),{uniforms:t,blending:V.AdditiveBlending,vertex:me+`
      uniform vec2 span,source;
      attribute vec4 drop;
      varying vec2 q;
      varying float strength;
      void main(){
        float f=fract(clock*3.+drop.z);
        vec2 xy=(drop.xy-source)*span;
        vec3 point=vec3(xy.x+(f-1.)*.22,3.8*(1.-f),xy.y);
        vec2 size=vec2(.009,.17)*(.5+drop.w);
        strength=.39*f*f;
        if(drop.w<.46){
          float a=drop.x*6.283185,u=max(0.,age-drop.z*.048);
          point=vec3(cos(a)*u*(1.+3.*drop.z),max(0.,u*(1.+4.*drop.y-10.*u)),sin(a)*u*2.);
          size=vec2(.021,.055)*(.5+drop.y);
          strength=step(.01,point.y)*exp(-4.*u)*2.;
        }
        vec4 eye=modelViewMatrix*vec4(point,1.);
        q=position.xy;
        eye.xy+=q*size;
        gl_Position=projectionMatrix*eye;
      }`,fragment:me+`
      varying vec2 q;
      varying float strength;
      void main(){gl_FragColor=vec4(mix(arc,hot,.68),strength*opacity*max(0.,1.-dot(q,q)));}
    `},9)}function $e(i,t,l,r,s,o,n){let e=new V.Group,f=!o;e.name=f?"Charged puddle":"Ground current "+o.id;let a={age:de(0),opacity:de(1),clock:de(0),deep:de(l[0]),arc:de(l[1]),hot:de(l[2]),source:de(pt),span:de(f?new V.Vector2(8.9,6.7):new V.Vector2(4.85,2.38)),field:de(t?.tex)};if(i.add(e),f)e.position.set(-3.18,.025,-.09);else{let d=n.beats[o.beat].stance;e.position.set(o.end.x,.03,o.end.z),e.rotation.y=Math.atan2(o.end.z-d[2],d[0]-o.end.x)}t&&vt(e,a,s);let c=t&&!s&&ht(e,a,t.route,r),p=mt(e,a,r,f?4.7:Math.max(.2,o.end.y-.03),s,f);return(f||!s)&&gt(e,a,r,s),(d,u)=>{let v=f?1:V.MathUtils.smoothstep(d,-.55,-.13)*(1-V.MathUtils.smoothstep(d,.46,.88));e.visible=v>.001,p.visible=d>=(f?-.18:0)&&d<.47,c&&(c.visible=d>=0&&d<.86),a.age.value=d,a.clock.value=u,a.opacity.value=v}}function Rt(i,t){let l=t.lod>=2,r=t.wetPath??"island",s=r==="dry"?null:_e(r,t.seed,l),o=$e(i,s,t.colors.map(n=>new V.Color(n)),t.seed,l);return n=>{let e=n/t.duration%1;o((e-.34)*t.duration,e)}}function Nt(i,t,l,r){let{compact:s,seed:o,wetPath:n="island"}=t.config;if(n==="dry")return()=>{};let e=t.events.filter(c=>c.damage>0&&c.defense==="hit"&&!c.groupWard);if(!e.length)return()=>{};let f=_e(n,o,s),a=e.map(c=>$e(i,f,r,c.seed,s,c,t));return c=>{for(let p=0;p<e.length;p++)a[p](c-e[p].contact,c)}}import*as pe from"three";import*as ee from"three";var We=new ee.Vector3(0,0,1);function Re(i,t,l,r){let{opponent:s,field:o,plate:n,wall:e}=i;o?(l.copy(t.end),r.setFromUnitVectors(We,l.clone().sub(o.center).normalize())):n?(n.getWorldQuaternion(r),n.localToWorld(l.set(0,.04,.13))):e?(l.copy(e.root.position),r.copy(e.root.quaternion)):(l.copy(s.ward),r.setFromUnitVectors(We,s.front))}function ke(i,t,l=!1){let r=[];function s(o,n,e=null){if(!n.length)return;let f=n[0].defense==="guard",a=f?o.rig.group.getObjectByName("weapon_shield"):null;if(f&&!a)return;let c=n[0].barrier?o.reactionPanel:null,p=c?.radius??(f?.43:1.2),d={opponent:o,field:e,plate:a,wall:c,radius:p,hits:[]};for(let u of n){t.update(u.contact);let v=new ee.Vector3,m=new ee.Quaternion;c?(v.copy(o.ward),m.setFromUnitVectors(We,o.front)):Re(d,u,v,m);let h=u.end.clone().sub(v).applyQuaternion(m.clone().invert()),y=!!(u.barrier?.breaks||u.groupWard?.breaks);d.hits.push({event:u,point:v,rotation:m,uv:new ee.Vector2(h.x,h.y),broken:y})}r.push(d)}for(let o of t.opponents){let n=o.events.filter(e=>!e.groupWard);s(o,n.filter(e=>e.defense==="ward")),l&&s(o,n.filter(e=>e.defense==="guard"))}if(i.groupWard){let o=i.events.filter(n=>n.groupWard?.primary).sort((n,e)=>n.contact-e.contact||n.id-e.id);s(null,o,i.groupWard)}return r.length&&t.update(0),r}function Ce(i,t,l,r){let{event:s,broken:o}=t,{opponent:n,field:e,wall:f,plate:a}=i,c=l-s.contact;return e||o?(r.position.copy(t.point),r.quaternion.copy(t.rotation)):Re(i,s,r.position,r.quaternion),o?1-ce((c-s.hold)/.095):e||a?1:f?Number(f.root.visible&&f.panel.visible):n.defending?n.guardWeight:0}function Se(i,t,l,r,s,o){let{wall:n,field:e,radius:f,plate:a,solo:c}=t,p=n?.panel.geometry.attributes,d=e?o?7:16:1,u=p?J({count:p.aCentre.count,attributes:{aCentre:p.aCentre,aContact:p.aContact}}):new ee.PlaneGeometry(2,2,d,d),v=n?n.panel.material.uniforms.uCell.value:f,m=O({uniforms:{...r,span:{value:v},sphere:{value:e?.radius??0}},side:ee.DoubleSide,transparent:!0,forceSinglePass:!0,depthWrite:!1,vertex:`
      uniform float span,sphere;
      varying vec2 coord,patchXY;
      varying float height;
      ${p?"attribute vec2 aCentre;attribute vec3 aContact;":""}
      void main(){
        patchXY=position.xy;
        coord=patchXY*span;
        float z=.012;
        ${p?"coord+=aCentre;z=span*(.031-.065*aContact.z);":""}
        vec3 p=vec3(coord,z);
        if(sphere>0.)p=normalize(vec3(coord,sphere))*(sphere+.018)-vec3(0.,0.,sphere);
        height=(modelMatrix*vec4(p,1.)).y;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }
    `,fragmentChunks:["hash21_a","noise2d","fbm3"],fragment:`
      uniform float span;
      varying vec2 coord,patchXY;
      varying float height;
      ${s}
      void main(){
        vec2 a=abs(patchXY);
        ${p?"if(max(a.x,dot(a,vec2(.5,.866025)))>.84)discard;":""}
        ${a?"if(patchXY.y>.78||patchXY.y<-.86||a.x>.64-.54*pow(max(0.,.26-patchXY.y),2.))discard;":""}
        ${!p&&!a&&!c?"if(length(a)>1.||height<.01)discard;":""}
        gl_FragColor=shade(coord);
      }
    `}),h=new ee.Mesh(u,m);return h.name=l,h.renderOrder=10,h.frustumCulled=!1,i.add(h),h}import*as ie from"three";var Ne=`
  uniform float t,start,origin,seed;
  float arrival(vec2 q){
    float d=distance(vec2((q.x-origin)*.129,q.y*.16),vec2(0.,.119));
    return start+d*(1.+.093*sin(q.x*24.+q.y*16.)+.035*cos(q.y*47.-q.x*51.));
  }
  float stopped(float now,float contact){
    float gap=max(.026-abs(now-contact),0.);
    return min(now,contact)-gap*gap/.104;
  }
  vec3 swell(vec2 q,float phase){
    float x=q.x,v=q.y;
    float rim=sin(x*14.+phase*21.+seed)+.44*sin(33.*x-phase*26.)+.21*sin(x*74.-phase*11.);
    float rise=smoothstep(.02,.39,phase);
    float taper=pow(max(0.,1.-x*x),.62);
    float radius=(.27+1.79*taper+.15*sin(x*6.+1.3)+rim*.067)*(.24+.76*rise);
    float roll=v*(1.79+3.03*smoothstep(.05,.81,phase)+.17*rim+.25*x);
    float bias=.46*sin(2.42*x+phase*3.14)+.13*rim*v;
    float y=.081+radius*(1.-cos(roll))+.11*v*rim;
    float z=-1.52+4.05*phase-radius*sin(roll)+bias+.31*x*x;
    vec3 p=vec3(x*4.68+.21*sin(roll+x*2.)*v,y,z);
    p.xz=mat2(.91,.4146,-.4146,.91)*p.xz;
    return p;
  }
`,Be=i=>`
  uniform vec3 base,blue,white;
  vec3 crystal(vec2 xy,float facing){
    vec2 cell=floor(xy),sub=fract(xy);
    float first=10.,second=10.,tone=0.;
    vec2 local=vec2(0.);
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
      vec2 b=vec2(float(i),float(j));
      float phase=hash(cell+b);
      vec2 seed=vec2(phase,hash(cell+b+94.));
      vec2 d=b+.16+.68*seed-sub;
      float r=dot(d,d);
      if(r<first){second=first;first=r;local=d;tone=phase;}
      else second=min(second,r);
    }
    float seam=sqrt(second)-sqrt(first);
    float width=clamp(.65*fwidth(seam),.018,.074);
    float line=1.-smoothstep(.0,.032+width,abs(seam-.068));
    float inner=1.-smoothstep(.0,.032+width,seam);
    float split=.5+.5*sign(local.x+.41*local.y-.05);
    float facet=.06+.48*tone+.16*split+.32*abs(local.y);
    vec3 col=mix(base*.088,blue*.45,clamp(facet,0.,1.));
    col=mix(col,white,.14*facet+.23*pow(facing,2.));
    col+=white*(line*.42+.43*step(.93,tone)*split);
    col*=1.-.85*inner;
    ${i?"":`
      float trapped=1.-smoothstep(.0,.038,length(local));
      float grain=noise(xy*6.6);
      float filigree=exp(-abs(local.x+.27*local.y+.028*grain)*120.);
      col+=white*(trapped+filigree*.25+smoothstep(.69,.94,grain)*.2);
    `}
    return col;
  }
`;function yt(i){return{vertex:`
      ${Ne}
      varying vec2 q;
      varying vec3 eye;
      varying float localTime,age;
      void main(){
        q=vec2(uv.x*2.-1.,uv.y);
        float contact=arrival(q);
        age=t-contact;
        localTime=stopped(t,contact);
        vec4 mv=modelViewMatrix*vec4(swell(q,localTime),1.);
        eye=mv.xyz;
        gl_Position=projectionMatrix*mv;
      }
    `,fragment:`
      varying vec2 q;
      varying vec3 eye;
      varying float localTime,age;
      uniform float gain;
      ${Be(i)}
      void main(){
        vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
        float fres=1.-abs(dot(n,normalize(eye)));
        float sky=clamp(.65+n.y*.33+n.x*.17,0.,1.);
        float lip=smoothstep(.79,.99,q.y);
        vec2 st=q*vec2(14.,8.);
        float band=fbm(vec2(st.x*2.7,st.y*.62-localTime*6.));
        float lace=fbm(st*2.65+vec2(band,localTime*-16.));
        float foam=smoothstep(.62,.85,lace*.71+lip*.48+band*.37);
        float glint=pow(max(0.,dot(n,normalize(vec3(-.2,.64,.74)))),28.);
        vec3 col=mix(base*.14,blue*.68,clamp(.11+fres*.47+sky*.14+.31*band,0.,1.));
        col+=white*(.74*glint+.26*pow(fres,2.)+.84*foam+.18*lip);
        float frost=smoothstep(-.012,.013,age+.011*(lace-.4));
        float line=exp(-90.*abs(age+.011*(lace-.4)));
        vec3 glass=crystal(st*vec2(.77,1.15)+.15*band,sky*.48+fres*.52);
        col=mix(col,glass,frost)+white*(.99*line+.32*smoothstep(.966,.999,q.y));
        float fade=smoothstep(.0,.055,q.y)*(1.-smoothstep(.93,1.,abs(q.x)));
        float opacity=mix(.55+.35*foam+.15*sky,.94,frost);
        gl_FragColor=vec4(col,gain*fade*min(1.,opacity+line));
      }
    `}}function xt(i,t){let l=X(t),r=Float32Array.from({length:4*i},l);return{geometry:J({count:i,attributes:{seed4:[r,4]}}),vertex:`
      ${Ne}
      attribute vec4 seed4;
      varying vec2 disc;
      varying float alpha;
      void main(){
        vec2 q=vec2(seed4.x*1.93-.965,.92+seed4.w*.08);
        float contact=arrival(q);
        float cycle=fract(seed4.y+8.8*t);
        float dt=cycle*.42;
        float startTime=t-cycle/8.8;
        vec3 p=swell(q,min(startTime,contact));
        p+=dt*vec3(q.x*1.74,1.47+seed4.z*2.16-4.905*dt,2.86*seed4.w);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        mv.xy+=position.xy*(.008+.032*seed4.z)*vec2(.79,1.37);
        gl_Position=projectionMatrix*mv;
        alpha=smoothstep(.11,.29,t)*smoothstep(0.,.09,cycle)*(1.-smoothstep(.48,1.,cycle));
        alpha*=1.-smoothstep(-.02,.0,startTime-contact);
        disc=position.xy;
      }
    `,fragment:`
      varying vec2 disc;
      varying float alpha;
      uniform vec3 white;
      uniform float gain;
      void main(){
        gl_FragColor=vec4(white*1.72,gain*alpha*(1.-smoothstep(.23,1.,length(disc))));
      }
    `}}var bt={vertex:`
    varying vec2 p;
    void main(){
      p=position.xy;
      vec2 xz=mat2(.91,.4146,-.4146,.91)*p*vec2(5.58,4.35);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(xz.x,.048,xz.y,1.);
    }
  `,fragment:`
    varying vec2 p;
    uniform float t,gain;
    uniform vec3 blue,white;
    void main(){
      float r=length(p);
      float rip=fbm(p*vec2(16.,28.)-vec2(0.,t*5.));
      float edge=1.-smoothstep(.61,.97,r+.17*(rip-.54));
      float rings=pow(.5+.5*cos(r*62.+rip*6.-t*22.),7.);
      float trail=exp(-4.2*abs(p.y-.05));
      gl_FragColor=vec4(blue*.28+white*(rings*.33+.14*rip),gain*edge*(.23+.6*trail));
    }
  `};function Qe(i,t){let l=t.lod>=2,r={base:{value:new ie.Color(t.colors[0])},blue:{value:new ie.Color(t.colors[1])},white:{value:new ie.Color(t.colors[2])},gain:{value:0},t:{value:0},start:{value:t.freezeAt??.5},origin:{value:t.freezeX??-.35},seed:{value:(t.seed??0)*.021%6.28}};function s(n,e,f,a){let c=O({uniforms:r,fragmentChunks:["hash21_a","noise2d","fbm3"],vertex:f.vertex,fragment:f.fragment,transparent:!0,depthWrite:!1,forceSinglePass:!0,side:ie.DoubleSide}),p=new ie.Mesh(e,c);p.frustumCulled=!1,p.name=n,p.renderOrder=a,i.add(p)}s("Foam wash",new ie.PlaneGeometry(2,2),bt,2),s("Frozen crest",new ie.PlaneGeometry(2,2,l?72:164,l?40:96),yt(l),4);let o=xt(l?80:720,t.seed);return s("Airborne foam",o.geometry,o,6),n=>{let e=n/t.duration;r.t.value=e,r.gain.value=ce(e/.124)*(1-ce((e-.91)/.09))}}var uo=Qe;function wt(i,t,l,r){let{hits:s,field:o,radius:n}=t,e=s.findLastIndex(z=>z.broken);if(e<1)return null;let f=s[0],a=s[e],c=a.event.contact-f.event.contact,p=new pe.Vector3(f.uv.x,f.uv.y,0),d=Math.min(.8*n,Math.max(0,c-.046)*4);if(d===0)return null;let u=X(a.event.seed),v=[];for(let z=0;z<(r?5:28);z++){let F=u()*6.283185,b=d*Math.sqrt(u()),M=p.x+Math.cos(F)*b,C=p.y+Math.sin(F)*b;Math.hypot(M,C)>.93*n||v.push(M,C,u(),u())}if(!v.length)return null;let m=J({count:v.length/4,attributes:{seed4:[v,4]}}),h={value:0},y=O({uniforms:{age:h,body:{value:l[1]},hot:{value:l[3]},sphere:{value:o?.radius??0}},side:pe.DoubleSide,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertex:`
      attribute vec4 seed4;
      uniform float age,sphere;
      varying vec2 q;
      varying float alive,turn;
      void main(){
        float t=age,theta=seed4.z*6.28;
        q=position.xy;
        vec3 p=vec3(seed4.xy,.01);
        if(sphere>0.)p=normalize(vec3(p.xy,sphere))*sphere-vec3(0.,0.,sphere);
        p+=vec3(seed4.xy*1.65+vec2(cos(theta),1.2+sin(theta)*2.),.38+seed4.w*3.)*t;
        p.y-=4.905*t*t;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float ang=theta+t*(2.+seed4.w*9.);
        vec2 axis=vec2(cos(ang),sin(ang));
        mv.xy+=(axis*q.x*.074+vec2(-axis.y,axis.x)*q.y*.21)*(.45+seed4.z);
        turn=cos(ang*1.72);
        alive=(1.-smoothstep(.19,.62,t))*smoothstep(-.01,.12,(modelMatrix*vec4(p,1.)).y);
        gl_Position=projectionMatrix*mv;
      }
    `,fragment:`
      uniform vec3 hot,body;
      varying vec2 q;
      varying float alive,turn;
      void main(){
        float cut=abs(q.x)+abs(q.y-.21*q.x);
        if(cut>1.)discard;
        float side=.23+.38*step(0.,q.x+q.y*.11)+.34*turn;
        vec3 facet=mix(body*.46,hot,clamp(side,0.,1.));
        gl_FragColor=vec4(facet+hot*step(.81,cut),alive);
      }
    `}),w=new pe.Mesh(m,y);w.name="Broken rime";let T=o?f:a;return w.position.copy(T.point),w.quaternion.copy(T.rotation),w.frustumCulled=!1,w.renderOrder=11,i.add(w),z=>{h.value=z-a.event.contact-a.event.hold,w.visible=h.value>=0&&h.value<.62}}function Mt(i,t,l,r){let{hits:s,field:o,radius:n}=t,e=s[0],f=new pe.Vector2().copy(e.uv),a={t:{value:0},gain:{value:0},origin:{value:f},reach:{value:n},damage:{value:0},base:{value:l[0]},blue:{value:l[1]},white:{value:l[3]}},c=Se(i,t,"Frost contact",a,`
    uniform vec2 origin;
    uniform float t,gain,reach,damage;
    ${Be(r)}
    vec4 shade(vec2 xy){
      vec2 p=xy-origin;
      float r=length(p);
      float noiseEdge=fbm(p*8.4);
      float front=r+.16*(noiseEdge-.48)-min(t*4.4,reach*.93);
      float glaze=1.-smoothstep(-.085,.033,front);
      float edge=exp(-abs(front)*32.)*(1.-smoothstep(.32,.54,t));
      vec3 ice=crystal(p*3.1,.42+noiseEdge*.5);
      float crack=abs(sin(atan(p.y,p.x)*4.5+.14*noiseEdge*8.));
      ice*=1.-damage*(1.-smoothstep(.02,.13,crack));
      float relief=.29+.58*noiseEdge;
      return vec4(ice+white*edge*1.3,gain*min(1.,glaze*relief+edge));
    }
  `,r),p=wt(i,t,l,r);return d=>{p?.(d);let u=s.findLastIndex(h=>h.event.contact<=d);if(c.visible=u>=0,!c.visible)return;let v=s[u],m=Ce(t,v,d,c);o&&(c.position.copy(e.point),c.quaternion.copy(e.rotation)),a.t.value=d-e.event.contact,a.damage.value=u?Math.min(1,(d-v.event.contact)*26):0,a.gain.value=m*ce((d-e.event.contact)/.038),c.visible=a.gain.value>.001}}function Tt(i,t){if(!i.field)return[i];let{hits:l,field:r,radius:s}=i,o=[];for(let n of l){if(n.broken){for(let f of o){let a=n.point.distanceTo(f[0].point),c=Math.max(0,a/r.radius-.22)/3.48*(t/1e3);f.push({...n,event:{...n.event,contact:n.event.contact+c}})}break}let e=o.find(f=>n.point.distanceTo(f[0].point)<s*.72);e?e.push(n):o.push([n])}return o.map(n=>({...i,hits:n}))}function po(i,t,l,r){let s=ke(t,l).flatMap(o=>Tt(o,t.config.fractureMs)).map(o=>Mt(i,o,r,t.config.compact));return o=>{for(let n of s)n(o)}}import*as A from"three";function zt(i,t,l){let r=t.rotation.clone().invert(),s=(t.event.contact-i.cutStart)/(i.cutEnd-i.cutStart),o=[],n=i.path,e=1/0,f=t.uv.clone();for(let c=0;c<n.length;c++){let p=Math.abs(c/(n.length-1)-s);if(p>.17)continue;let d=n[c].base.clone().sub(t.point).applyQuaternion(r),u=n[c].tip.clone().sub(t.point).applyQuaternion(r),v=Math.abs(d.z-u.z)>1e-6?d.z/(d.z-u.z):.85,m=v>=0&&v<=1,h=d.lerp(u,m?v:.85),y=new A.Vector2(h.x,h.y);o.push(y),m&&p<e&&(e=p,f.copy(y))}let a=o.at(-1).clone().sub(o[0]);return a.lengthSq()<1e-7&&a.set(Math.cos(i.tilt),Math.sin(i.tilt)),a.normalize(),f.clampLength(0,.68*l),{centre:f,direction:a}}function kt(i,t,l){if(!i)return t.centre.clone();let r=i.centre.clone().sub(t.centre),s=t.direction.cross(i.direction);if(Math.abs(s)<1e-4)return t.centre.clone();let o=r.cross(i.direction)/s,n=r.cross(t.direction)/s;return Math.max(Math.abs(o),Math.abs(n))<l?t.centre.clone().addScaledVector(t.direction,o):t.centre.clone()}var Ct=`
  uniform vec4 lineA,lineB;
  uniform vec3 hot,body;
  uniform float age,priorAge,gain,halfLength,steel;
  vec3 groove(vec2 p,vec4 stroke,float clock){
    if(clock<0.)return vec3(0.);
    vec2 d=(p-stroke.xy)/halfLength;
    float x=dot(d,stroke.zw);
    float y=dot(d,vec2(-stroke.w,stroke.z));
    float tooth=noise(vec2(78.*x,62.))-.5;
    y+=tooth*.008;
    float reach=mix(-.27,1.04,smoothstep(0.,.072,clock));
    float alive=(1.-smoothstep(.85,1.,abs(x)))*(1.-smoothstep(reach-.21,reach,x));
    float width=.024*(1.15-.74*x*x);
    float aa=clamp(fwidth(y),.004,.068);
    float edge=1.-smoothstep(width*.18,width*.73+aa,abs(y-width*1.1));
    float channel=1.-smoothstep(width,width+aa,abs(y));
    float glow=exp(-6.*clock);
    float plume=exp(-9.*abs(y))*glow;
    float flash=exp(-11.*abs(x-reach+.18)-13.*abs(y)-9.*clock);
    return vec3(channel,edge*(.44+1.18*glow),plume+1.85*flash)*alive;
  }
  vec4 shade(vec2 p){
    vec3 cut=max(groove(p,lineA,age),groove(p,lineB,priorAge));
    vec3 col=vec3(.004,.008,.018)+hot*cut.y*(1.22-.39*steel)+body*cut.z*1.94;
    return vec4(col,gain*min(1.,cut.x+.95*cut.y+1.6*cut.z));
  }
`;function St(i,t,l,r,s){let o=r?4:s?67:42,n=X(l),e=Float32Array.from({length:4*o},n),f=J({count:o,attributes:{seed4:[e,4]}}),a={hot:{value:t[2]},body:{value:t[1]},age:{value:0},direction:{value:new A.Vector2},breaking:{value:0},scale:{value:1}},c=O({uniforms:a,transparent:!0,depthWrite:!1,blending:A.AdditiveBlending,side:A.DoubleSide,forceSinglePass:!0,vertex:`
      attribute vec4 seed4;
      uniform float age,scale,breaking;
      uniform vec2 direction;
      varying vec2 uv0;
      varying float chip,alpha;
      void main(){
        chip=mod(float(gl_InstanceID),4.)<.1?1.:0.;
        vec4 r=seed4;
        float dt=max(0.,age-.032*r.w);
        float speed=(3.3+6.6*r.x)*(1.-.52*chip);
        float spread=(r.y-.5)*(1.26+chip*2.5);
        vec2 travel=direction*cos(spread)+vec2(-direction.y,direction.x)*sin(spread);
        vec3 velocity=vec3(travel,.12+1.08*r.z)*speed;
        float lifetime=(.26+.32*r.z)*mix(1.,1.4,chip);
        alpha=smoothstep(.0,.013,dt)*(1.-smoothstep(lifetime*.3,lifetime,dt))*mix(1.,breaking,chip);
        vec3 p=velocity*dt*(1.-.42*dt);
        p.y-=5.8*dt*dt;
        vec4 mv=modelViewMatrix*vec4(p*scale,1.);
        vec3 v=velocity*(1.-.84*dt)-vec3(0.,11.6*dt,0.);
        vec2 axis=normalize((modelViewMatrix*vec4(v,0.)).xy+vec2(.0001));
        if(chip>.5)axis=vec2(cos(dt*14.+r.w),sin(dt*14.+r.w));
        float w=mix(.008+.012*r.y,.039+.076*r.y,chip);
        float len=mix((.04+.18*r.x)*(1.-.71*dt),.12+.07*r.z,chip);
        mv.xy+=scale*(axis*position.x*len+vec2(-axis.y,axis.x)*position.y*w);
        uv0=position.xy;
        gl_Position=projectionMatrix*mv;
      }
    `,fragment:`
      uniform vec3 hot,body;
      varying vec2 uv0;
      varying float chip,alpha;
      void main(){
        float fac=(1.-smoothstep(.16,1.,abs(uv0.y)))*smoothstep(-1.,.62,uv0.x);
        if(chip>.5)fac=(1.-step(.92,abs(uv0.x)+abs(uv0.y)))*(.38+.55*step(.0,uv0.x+uv0.y));
        vec3 color=mix(body,hot,clamp(.65+.45*uv0.x-.34*chip,0.,1.));
        gl_FragColor=vec4(color*mix(2.42,1.31,chip),fac*alpha);
      }
    `}),p=new A.Mesh(f,c);return p.name="Tangential parry sparks",p.frustumCulled=!1,p.renderOrder=11,i.add(p),(d,u,v)=>{p.visible=!!d&&u-d.event.contact<.85,p.visible&&(a.age.value=u-d.event.contact,a.scale.value=v,a.breaking.value=Number(d.broken),a.direction.value.copy(d.line.direction),p.position.copy(d.origin),p.quaternion.copy(d.rotation))}}function Ze(i,t,l,r,s){let{hits:o,radius:n,solo:e}=t,f=n*.86,a={hot:{value:l[2]},body:{value:l[1]},gain:{value:0},steel:{value:Number(s)},age:{value:-1},priorAge:{value:-1},lineA:{value:new A.Vector4},lineB:{value:new A.Vector4},halfLength:{value:f}},c=Se(i,t,"Etched guard",a,Ct,r),p=St(i,l,o[0].event.seed,r,s);for(let[d,u]of o.entries()){let{centre:v,direction:m}=u.line;u.stroke=new A.Vector4(v.x,v.y,m.x,m.y);let h=o[d-1]?.line;t.field&&(h=null);let y=u.broken?kt(h,u.line,f):v;u.origin=new A.Vector3(y.x,y.y,.03).applyQuaternion(u.rotation).add(u.point)}return d=>{let u=o.findLastIndex(w=>w.event.contact<=d),v=o[u],m=t.field?null:o[u-1];if(p(v,d,e?1.48:1),c.visible=!!v,!v)return;let h=d-v.event.contact,y=e?1:Ce(t,v,d,c);c.visible=y>.001,a.age.value=h,a.gain.value=y,a.lineA.value.copy(v.stroke),a.priorAge.value=m?d-m.event.contact:-1,m&&a.lineB.value.copy(m.stroke)}}function bo(i,t,l,r){let s=ke(t,l,!0).map(o=>{let n=!!o.plate||t.config.guardSurface==="steel";for(let e of o.hits)e.line=zt(t.beats[e.event.beat],e,o.radius);return Ze(i,o,r,t.config.compact,n)});return o=>{for(let n of s)n(o)}}function wo(i,t){let l=t.lod>=2,r=t.guardSurface==="steel",s=new A.Group;s.name="Parry study",s.position.y=2.48,s.rotation.set(-.06,.36,-.09),i.add(s);let o=2.08,n=t.colors.map(u=>new A.Color(u)),e=[.46,.8].map((u,v)=>({event:{contact:u*t.duration,seed:t.seed},point:new A.Vector3,rotation:new A.Quaternion,broken:!r&&v===1,line:{centre:new A.Vector2,direction:new A.Vector2(v?-.88:.82,v?.48:.57).normalize()}})),f=Ze(s,{radius:o,solo:!0,hits:e},n,l,r),a={clock:{value:0},age:{value:-1},steel:{value:Number(r)},hot:{value:n[2]},body:{value:n[0]},alpha:{value:1}},c=O({uniforms:a,transparent:!0,depthWrite:!1,side:A.DoubleSide,forceSinglePass:!0,fragmentChunks:["hash21_a","noise2d","fbm3"],vertex:`
      varying vec2 q;
      void main(){
        q=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragment:`
      varying vec2 q;
      uniform vec3 body,hot;
      uniform float steel,age,alpha,clock;
      void main(){
        float r=length(q)/2.08,theta=atan(q.y,q.x);
        float b=abs(fract(theta*1.90986+.5)-.5);
        float edge=r*cos(b*.5236);
        float inside=1.-smoothstep(.966,.975,edge);
        float flare=age<0.?0.:exp(-8.*age);
        float ring=exp(-abs(r-.3-age*2.8)*63.)*step(0.,age)*flare;
        float glint=pow(.5+.5*cos(theta*3.+clock*2.),9.);
        float bright=exp(-abs(edge-.958)*92.)*(.54+glint*2.);
        float rune=step(.49,fract(theta*9.5493))*exp(-abs(edge-.848)*90.);
        float petal=abs(r-(.42+.18*cos(theta*12.)));
        float petals=exp(-petal*93.)*(1.-steel)*.63;
        float bands=bright+rune+exp(-abs(edge-.782)*170.)*.65+petals;
        float brush=noise(vec2(r*212.,theta*4.));
        vec3 metal=vec3(.15,.23,.32)*(.35+glint+.31*brush);
        vec3 glass=vec3(.013,.109,.19)*(.4+2.*b+.35*glint);
        vec3 base=mix(glass,metal,steel)+body*pow(r,3.)*.28;
        vec3 col=inside*(base+body*bands*.55)+hot*(bright+.36*rune+2.35*ring);
        col+=hot*(flare*exp(-5.*r)*3.+.16*petals);
        float strength=inside*mix(.48+.69*b,.96,steel)+bright+ring;
        gl_FragColor=vec4(col,alpha*min(1.,strength));
      }
    `}),p=new A.Mesh(new A.PlaneGeometry(7.5,7.5),c);p.name="Parry receiver",p.renderOrder=4,s.add(p);let d=new A.Mesh(new A.TorusGeometry(o,.066,l?3:7,12),new A.MeshBasicMaterial({color:r?"#8b9baf":"#eab16d",transparent:!0,depthWrite:!1}));return d.position.z=-.064,d.name="Parry bevel",d.renderOrder=3,s.add(d),u=>{let v=e.findLast(h=>h.event.contact<=u),m=v?u-v.event.contact:-1;a.clock.value=u,a.age.value=m,a.alpha.value=ce(u/.25)*(1-ce((u/t.duration-.87)/.13)),d.material.opacity=.85*a.alpha.value,s.rotation.y=.36+.14*Math.sin(u*1.68)+(v?.12*Math.exp(-10*m)*Math.sin(28*m):0),f(u)}}import*as x from"three";var we=2*Math.PI,{smoothstep:Vt,clamp:je}=x.MathUtils,le=(i,t,l)=>Vt(i,t,l),ue=()=>new x.Vector3;function At(i,t){if(i.defense==="evade"||!i.damage&&!i.absorbed)return null;let l=i.contact+.045,r=i.end.distanceTo(i.origin),s=!!i.absorbed,o=s?.38:je(r/t,.18,.94);return{start:l,duration:o,arrival:l+o,blocked:s}}function Ve(i,t,l){let r={value:0},s={value:0},o=O({uniforms:{tint:{value:t},gain:r,age:s},transparent:!0,depthWrite:!1,blending:x.AdditiveBlending,vertex:`varying vec2 xy;
      void main(){
        xy=uv*2.-1.;
        vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.);
        mv.xy+=position.xy*vec2(length(modelViewMatrix[0].xyz),length(modelViewMatrix[1].xyz));
        gl_Position=projectionMatrix*mv;
      }`,fragment:`varying vec2 xy;
      uniform float gain,age;
      uniform vec3 tint;
      void main(){
        float r=length(xy),a=atan(xy.y,xy.x);
        float star=pow(abs(cos(a*3.+age*.72)),18.)*exp(-r*6.);
        float rim=exp(-abs(r-.33-.22*age)*83.)*(.45+.4*cos(a*14.-age*3.));
        float w=exp(-r*r*5.)*.26+star*1.1+rim*.83;
        gl_FragColor=vec4((tint*w+vec3(1.,.91,.73)*exp(-r*r*55.))*gain,1.);
      }`}),n=new x.Mesh(new x.PlaneGeometry(2,2),o);return n.name="Return pulse",n.renderOrder=10,i.add(n),(e,f,a,c)=>{n.visible=a>.008,n.visible&&(n.position.copy(e),n.scale.setScalar(f*(l?.87:1)),r.value=a,s.value=c)}}function Ke(i,t,l,r,s){let o=l?1:s?2+Math.round(3*(s.density-.62)):3,n=l?24:72,e=new x.BufferAttribute(new Float32Array(o*(n+1)*6),3).setUsage(x.DynamicDrawUsage),f=new x.BufferAttribute(new Float32Array(o*(n+1)*4),2),a=new x.BufferGeometry,c=[];for(let E=0;E<o;E++)for(let R=0;R<=n;R++){let $=(E*(n+1)+R)*2;f.setXY($,R/n,2*E),f.setXY($+1,R/n,2*E+1),R<n&&c.push($,$+1,$+2,$+1,$+3,$+2)}a.setAttribute("position",e).setAttribute("uv",f).setIndex(c);let p={value:0},d={value:0},u={value:0},v=O({uniforms:{phase:p,clock:d,gain:u,tint:{value:t}},side:x.DoubleSide,forceSinglePass:!0,transparent:!0,depthWrite:!1,blending:x.NormalBlending,vertex:`varying vec2 coord;
      void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragment:`varying vec2 coord;
      uniform vec3 tint;
      uniform float phase,clock,gain;
      void main(){
        float u=coord.x,v=mod(coord.y,2.)*2.-1.;
        float core=1.-step(1.5,coord.y);
        float line=exp(-abs(v-.14*sin(23.*u-clock*3.))*15.);
        float w=exp(-pow(abs(u-phase)*17.,2.));
        float tail=exp(-abs(u-phase+.053)*10.)*smoothstep(-.03,.03,phase-u);
        float border=exp(-abs(abs(v)-.74)*24.);
        float crossfall=smoothstep(.03,.52,1.-abs(v));
        float grain=.53+.47*sin(90.*u-clock*15.+v*3.);
        vec3 c=tint*(.17+.84*line+border*(.7+grain)+w*2.+tail*.8);
        c+=vec3(.88,1.,1.)*(line+.24*grain)*w*3.;
        float alpha=(.45+.22*core+.3*line+.54*w+.42*border)*crossfall*gain;
        gl_FragColor=vec4(c,clamp(alpha,0.,1.));
      }`}),m=new x.Mesh(a,v);m.frustumCulled=!1,m.renderOrder=8,m.name="Returning current",i.add(m);let h=Array.from({length:73},ue),y=new Float32Array(73),w=ue(),T=ue(),z=ue(),F=ue(),b=ue(),M=ue(),C=new x.Object3D,H=X(s?.seed??2291),N=Array.from({length:l?0:r?54:15},()=>[H(),H()*we,H()]),Q=l?null:new x.InstancedMesh(new x.OctahedronGeometry(1),new x.MeshBasicMaterial({color:16777215,transparent:!0,depthWrite:!1,blending:x.AdditiveBlending}),N.length);Q&&(Q.frustumCulled=!1,Q.renderOrder=9,i.add(Q));let fe=Ve(i,t,l);function Y(E,R){let $=y[72]*je(E,0,1),g=1;for(;g<72&&y[g]<$;)g++;return R.lerpVectors(h[g-1],h[g],($-y[g-1])/Math.max(1e-6,y[g]-y[g-1]))}return(E,R,$,g,q,B)=>{let k=q>.003;if(m.visible=k,Q&&(Q.visible=k),!k){fe(R,0,0,0);return}p.value=g,d.value=E,u.value=q,z.subVectors($,R).normalize(),w.set(0,1,0).cross(z),w.lengthSq()<1e-6&&w.set(1,0,0),w.normalize(),T.crossVectors(z,w).normalize();for(let _=0;_<=72;_++){let D=_/72,te=Math.sin(D*Math.PI),oe=h[_].lerpVectors(R,$,D);oe.addScaledVector(T,te*(B+.18*Math.sin(E*2-D*we))),oe.addScaledVector(w,te*.42*(s?.depth??1)*Math.sin(E*2+D*we+(s?.spin??0))),_&&(y[_]=y[_-1]+oe.distanceTo(h[_-1]))}for(let _=0;_<=n;_++){let D=_/n,te=Math.sin(Math.PI*D),oe=D*11-E*2.7;Y(D,F);for(let K=0;K<o;K++){let ae=s?oe*s.turbulence+we*K/Math.max(1,o-1):oe+Math.PI*K;b.copy(F),K&&b.addScaledVector(w,te*.42*Math.cos(ae)).addScaledVector(T,te*.38*Math.sin(ae));let ne=Math.exp(-((D-g)**2)*210),L=(K?.042:.112)*(r?1:.76)*(.55+.55*te+ne*1.25);M.copy(T).addScaledVector(w,.62*Math.sin(ae)).normalize().multiplyScalar(L);let re=(K*(n+1)+_)*2;b.sub(M).toArray(e.array,3*re),b.addScaledVector(M,2).toArray(e.array,3*re+3)}}e.needsUpdate=!0;let j=le(g,-.04,.06)*(1-le(g,.94,1.06))*q;if(fe(Y(g,b),r?.96:.61,2.1*j,g),!!Q){for(let[_,[D,te,oe]]of N.entries()){let K=je(g-D*.37,0,1),ae=D*(r?.54:.3),ne=te+D*7+E*4;Y(K,C.position).addScaledVector(w,ae*Math.sin(ne)).addScaledVector(T,ae*Math.cos(ne)),C.scale.setScalar(j*(1-D)*(.013+oe*.044)),C.quaternion.setFromUnitVectors(M.set(0,0,1),z),C.scale.z*=2.6,C.updateMatrix(),Q.setMatrixAt(_,C.matrix)}Q.material.color.copy(t).multiplyScalar(2.8),Q.instanceMatrix.needsUpdate=!0}}}function ko(i,t,l,r){let{compact:s,transferSpeed:o}=t.config,n=t.events.flatMap(e=>{let f=At(e,o);if(!f)return[];let a=new x.Group;a.name=f.blocked?"Ward absorption":"Mana return",i.add(a);let c=new x.Color().copy(l.opponents[e.target].torso.material.color),p=f.blocked?null:Ke(a,c,s,!1),d=Ve(a,c,s);return[u=>{let v=u-f.start,m=v/f.duration;if(a.visible=v>=0&&u<f.arrival+.17,!a.visible)return;if(f.blocked){c.set("#4fcaff"),d(e.end,.55+.55*m,1.3*(1-le(m,.18,1)),m);return}let h=l.hero.point("hand_R");c.copy(l.opponents[e.target].torso.material.color).lerp(r[2],.24).multiplyScalar(1.65),p(u,e.end,h,m,le(m,0,.065)*(1-le(m,.96,1.14)),.88),d(h,.78,1.75*le(m,.96,1)*(1-le(u-f.arrival,0,.17)),m)}]});return e=>{for(let f of n)f(e)}}function He(i,t,l){let r=new x.Group;i.add(r);let s={value:0},o=O({uniforms:{tint:{value:t},amount:s},vertex:`varying vec3 nv,viewRay,local;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        nv=normalMatrix*normal;viewRay=-mv.xyz;local=position;
        gl_Position=projectionMatrix*mv;
      }`,fragment:`uniform float amount;uniform vec3 tint;
      varying vec3 nv,viewRay,local;
      void main(){
        float edge=pow(1.-abs(dot(normalize(nv),normalize(viewRay))),2.);
        float level=local.y-.07*sin(8.*local.x+4.*local.z)-(amount-.5)*1.02;
        float seam=exp(-abs(level)*50.);
        float fluid=1.-smoothstep(-.03,.03,level);
        vec3 col=tint*(.08+edge*2.+seam*1.7+fluid*(.5+.78*amount));
        gl_FragColor=vec4(col+vec3(.44,.8,.99)*(edge*edge+seam),1.);
      }`}),n=new x.Mesh(new x.IcosahedronGeometry(.55,l?1:3),o);r.add(n);let e=new x.MeshBasicMaterial({transparent:!0,opacity:.83,depthWrite:!1,blending:x.AdditiveBlending}),f=Array.from({length:l?1:3},(a,c)=>{let p=new x.Mesh(new x.TorusGeometry(.74+c*.137,.014,5,l?32:84,5.3),e);return r.add(p),p});return(a,c,p)=>{r.position.copy(a),s.value=c,n.rotation.y=p,e.color.copy(t).multiplyScalar(.7+c*.8),f.forEach((d,u)=>d.rotation.set(.63*Math.cos(p+u*1.8),.9*Math.sin(p+u),u*1.8+p))}}function Co(i,t){let l=t.lod>=2,r=new x.Color(t.colors[1]),s=new x.Color(t.colors[2]),o=He(i,r,l),n=He(i,s,l),e=Ve(i,s,l),f=Ve(i,r,l),a=t.variationProfile,c=Ke(i,s,l,!0,a&&{...a,seed:t.seed}),p=ue(),d=ue();return u=>{let v=u/t.duration%1,m=v*we;p.set(3.1+.36*Math.sin(m),2.65+.54*Math.cos(m),.47*Math.sin(m)),d.set(-3.1+.27*Math.cos(m),1.9+.48*Math.sin(m),-.6*Math.cos(m));let h=(v*2%1-.18)*t.duration*.5,y=6.6/(t.transferSpeed??12),w=h/y,T=le(h,1.08,1.58),z=le(h,-.08,.04)*(1-T),F=le(h,y-.03,y+.08)*(1-T);n(p,.9-.76*z,m),o(d,.13+.78*F,-m),e(p,1.84,.5+1.24*(1-z),1-z),f(d,1.96,.28+1.71*F,F),c(u,p,d,w,.53+.46*z,1.1*(a?.density??1))}}import*as P from"three";var Ae=2*Math.PI,{smoothstep:ve,clamp:Je}=P.MathUtils,ye=()=>new P.Vector3;function et(i,t,l){let r=[],s=[],o=new Set,n=a=>a.defense==="hit"&&a.damage>0&&!a.groupWard&&!a.barrier;for(let a of i)n(a)||o.add(a.id);let e;for(let a of i.slice().sort((c,p)=>c.contact-p.contact||c.id-p.id)){if(!n(a)){e=null;continue}let c=new P.Vector3(a.end.x,.034,a.end.z),p=r.find(d=>d.p.distanceToSquared(c)<.12);if(!p){let d=t==="meadow"||t==="mixed"&&Math.sin(c.x*1.73+c.z*2.35)>.05;p={p:c,start:a.contact,seed:a.seed,soilWet:d,hits:[],index:r.length},r.push(p)}p.hits.push(a.contact),e&&e.beat===a.beat&&p!==e.site&&p.soilWet&&e.site.soilWet&&p.p.distanceTo(e.site.p)<4.2&&![...o].some(d=>d>Math.min(a.id,e.id)&&d<Math.max(a.id,e.id))&&(s.some(d=>d.a===p&&d.b===e.site||d.b===p&&d.a===e.site)||s.push({a:e.site,b:p,start:a.contact})),e={site:p,id:a.id,beat:a.beat}}let f=r.slice(1,-1).sort((a,c)=>c.hits.length-a.hits.length)[0];for(let a of r)a.grow=a.soilWet&&(!l||a===r[0]||a===f||a===r.at(-1));return{sites:r,links:s.filter(a=>a.a.grow&&a.b.grow)}}function qt(i){let t=new P.PlaneGeometry(1,1,i?2:6,i?4:10),{position:l,uv:r}=t.attributes;for(let s=0;s<l.count;s++){let o=r.getX(s)*2-1,n=r.getY(s),e=Math.pow(Math.max(2e-5,Math.sin(Math.PI*n)),.73)*(.68+.5*n);l.setXYZ(s,o*e,n,.28*Math.sin(n*4.1)+.14*o*o*e)}return t}function tt(i,t,l,r,s,o){let{sites:n,links:e}=t;if(!n.length)return()=>{};let f=O({side:P.DoubleSide,vertex:`varying vec2 q;
      varying vec3 dye,world;
      void main(){
        q=uv;dye=instanceColor;
        vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
        world=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragment:`varying vec2 q;
      varying vec3 dye,world;
      void main(){
        vec3 n=normalize(cross(dFdx(world),dFdy(world)));
        float side=abs(q.x*2.-1.);
        float vein=exp(-side*36.);
        float rim=smoothstep(.83,1.,side);
        float fine=pow(max(0.,cos(q.y*48.-side*4.)),12.)*.12;
        float mixLight=.38+.51*abs(dot(n,normalize(vec3(.4,.8,-.4))));
        vec3 c=dye*(mixLight*(.59+.83*q.y)+.65*vein+fine+rim*.82);
        gl_FragColor=vec4(c+vec3(.17,.18,.06)*smoothstep(.76,1.,q.y),1.);
      }`}),a=[];for(let g of n){let q=g.index%2?-1:1;if(a.push({...g,bend:s?0:q*.72}),!s&&!l&&g.grow)for(let B=1;B<Math.min(g.hits.length,3);B++)a.push({...g,start:g.hits[B],hits:g.hits.slice(B),seed:g.seed+B*1249,bend:B===1?-.82*q:.42,secondary:B})}let c=a.filter(g=>g.grow).length;function p(g,q,B,k){let j=new P.InstancedMesh(q,B,Math.max(1,k));return j.name=g,j.count=0,j.frustumCulled=!1,j.instanceMatrix.setUsage(P.DynamicDrawUsage),i.add(j),j}let d=p("Folded calyx and petals",qt(l),f,c*(l?9:30)),u=p("Vine joints",new P.CylinderGeometry(.76,1,1,l?4:7),new P.MeshBasicMaterial,e.length*12+c*5),v=p("Seed and pollen",new P.OctahedronGeometry(1),new P.MeshBasicMaterial({transparent:!0,blending:P.AdditiveBlending,depthWrite:!1}),a.length+c*(l?1:19)),m=[d,u,v],h=new P.Object3D,y=new P.Vector3(0,1,0),w=ye(),T=ye(),z=ye(),F=ye(),b=ye(),M=ye(),C=new P.Color,H=new P.Color("#ffbf43"),N=new P.Color("#8dffab").lerp(o[1],.38),Q=new P.Color("#11825a").lerp(o[0],.35),fe=new P.Color("#ff9c8b").lerp(o[2],.18);for(let g of a){let q=X(g.seed);g.angle=q()*Ae,g.height=(.55+q()*.54)*r*(g.secondary?.72:1),g.dust=Array.from({length:l?0:16},()=>[q(),q()*Ae,q()])}function Y(g,q,B,k,j,_){h.position.copy(q),h.scale.set(B,k,j),h.updateMatrix(),g.setMatrixAt(g.count,h.matrix),g.setColorAt(g.count++,_)}function E(g,q,B,k){w.subVectors(q,g);let j=w.length();j<.001||k<.001||(h.quaternion.setFromUnitVectors(y,w.normalize()),Y(u,M.lerpVectors(g,q,.5),B,j,B,C.copy(Q).lerp(N,k*.65)))}function R(g,q){let B=ve(q-g.start,.025,.5),k=l?5:12;if(B){F.copy(g.a.p);for(let j=1;j<=k;j++){let _=j/k*B,D=Math.sin(_*Math.PI);b.lerpVectors(g.a.p,g.b.p,_),b.y+=.13*r*D*(.8+.4*Math.sin(_*11)),b.z+=.13*r*D*Math.sin(10*_),E(F,b,.016*r,B),F.copy(b)}}}function $(g,q,B,k){let j=q-g.start;if(j<0)return;let _=j,D=0;for(let I of g.hits)I<=q&&(_=q-I,D++);let te=1-ve(_,0,.37),oe=s?1-ve(q,4.55,5.46):1-ve(_,1.3,2.1);if(!oe)return;h.quaternion.identity();let K=(.046+.082*te)*r*oe;if(Y(v,g.p,K,K*1.34,K,C.copy(H).multiplyScalar(1.7+te*3)),!g.grow)return;let ae=s?j*.69:j,ne=ve(ae,.07,.63)*oe;if(ne<.002)return;let L=r*ne,re=g.angle,Me=g.height*ne*(1+.04*Math.min(D,4)),Ie=.13*Math.sin(re+q*2.3)+.036*Je(B,-6,6);z.copy(g.p);for(let I=1;I<=4;I++){let S=I*.25;T.copy(g.p),T.x+=Me*(.145*Math.sin(S*5+re)*S+Ie*S*S)+g.bend*ne*ve(S,0,.8),T.z+=Me*(.1*Math.sin(re+S*3)*S+.028*Je(k,-6,6)*S*S)+(g.secondary===2?.77:0)*ne*S,T.y+=Me*S,E(z,T,.023*L,ne),z.copy(T)}let xe=ve(ae,.29,.88),ot=ve(ae,.42,.8),qe=l?3:7;for(let I=0;I<qe;I++){let S=re+2.39996*I;h.rotation.set(1.2-.32*Math.sin(I*2.13)+Ie*.23,S,0,"YXZ"),b.lerpVectors(g.p,T,.03+.36*I/qe),Y(d,b,.13*L,(.43+.2*Math.sin(I+re))*L,.36*L,C.copy(Q).lerp(N,.14+.38*I/qe))}let Ge=l?6:11,at=l?6:18;for(let I=0;I<at;I++){let S=I>=Ge,se=re+I*Ae/(S?7:Ge);h.rotation.set(.16+xe*(S?.73:1.21)+.05*Math.cos(se+q*3),se,0,"YXZ");let U=L*(S?.74:1)*(.35+xe*.65);C.copy(N).lerp(fe,ot*(S?.97:.17+.19*Math.sin(re))).multiplyScalar(.57+.57*xe+.24*te),Y(d,T,U*(l?.13:.11),U*.39,U*.24,C)}let Pe=(.068+.037*xe)*L;Y(v,T,Pe,Pe*1.34,Pe,C.copy(H).multiplyScalar(2.4+1.6*xe));for(let I=0;!l&&I<3;I++){let S=(ae-.97-.085*I)/1.21;if(S<=0||S>=1)continue;let se=re+S*4+I*Ae/3,U=Math.sin(S*Math.PI);b.copy(T),b.x+=L*((.35+.47*S)*Math.cos(se)+.095*B*S),b.z+=L*((.35+.32*S)*Math.sin(se)+.095*k*S),b.y=Math.max(.045,b.y+U*.24*L-S*S*Me),h.rotation.set(1.3+Math.sin(se),se,2.1*S,"YXZ"),Y(d,b,.06*L*U,.21*L*U,.16*L*U,fe)}for(let[I,S,se]of g.dust){let U=(ae-.42-se*.42)/1.31;if(U<=0||U>=1)continue;let De=(.18+.45*I)*L*(.5+U);b.copy(T),b.x+=De*Math.cos(S+U*3)+.08*B*U*L,b.z+=De*Math.sin(S+U*3)+.08*k*U*L,b.y+=L*(1.9*U*(1-U)+U*I*.56);let Fe=(.009+.022*I)*Math.sin(U*Math.PI)*L;Y(v,b,Fe,Fe*1.9,Fe,C.copy(N).lerp(H,se).multiplyScalar(2.1))}}return(g,q=1,B=0)=>{for(let k of m)k.count=0;for(let k of e)(s?g<5.4:g-k.start<1.6)&&R(k,g);for(let k of a)$(k,g,q,B);for(let k of m)k.visible=k.count>0,k.visible&&(k.instanceMatrix.needsUpdate=!0,k.instanceColor.needsUpdate=!0)}}function qo(i,t){let r=[[-3.4,.15],[-1.85,-.91],[0,.32],[1.73,-.84],[3.25,.25]].map(([o,n],e)=>({id:e,beat:0,defense:"hit",damage:1,end:{x:o,z:n},contact:.16+.37*e,seed:t.seed+613*e})),s=tt(i,et(r,t.soil??"meadow",t.lod>=2),t.lod>=2,2.04,!0,t.colors.map(o=>new P.Color(o)));return(o,n,e)=>s(o/t.duration*5.55,n,e)}function Po(i,t,l,r){let{soil:s,compact:o}=t.config;return tt(i,et(t.events,s,o),o,1.12,!1,r)}export{Gt as a,Dt as b,Rt as c,Nt as d,uo as e,po as f,bo as g,wo as h,ko as i,Co as j,qo as k,Po as l};
