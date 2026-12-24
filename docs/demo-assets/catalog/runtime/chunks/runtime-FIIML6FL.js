/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as D}from"./chunk-6NVGV2S2.js";import{a as V}from"./chunk-EBVVJZJG.js";import{n as T}from"./chunk-WCF6RCN4.js";import{g as F,h as B}from"./chunk-K76UQU77.js";import"./chunk-RRLCB7T7.js";import*as e from"three";function O(z,a){let G=D(z,a,{mode:2}),j=[],P=[],_=[],m=(a.lod|0)<2;function A(t,d){let p=t==="s"||t==="k",r=t==="h"||t==="a",o=t==="d"?-.91:t==="l"||t==="b"?-1.49:-1.35,u=t==="p"||t==="t"||r?-2.64:o-.7;function i(s,...n){let g=j.length/3;for(let f=0;f<n.length;f++){let[y,h,l,k]=n[f];for(let c=0;c<4;c++){if(j.push(y,h+(c===0?l:c===2?-l:0),c===1?k:c===3?-k:0),P.push(d,s,c),!f)continue;let v=g+f*4+c,x=g+f*4+(c+1)%4;_.push(v-4,x-4,v,v,x-4,x)}}}if(i(1,[u-.14,0,.001,.001],[u,0,.126,.126],[u+.14,0,.06,.06],[o,0,.06,.06]),m)for(let s=0;s<6;s++){let n=u+.12+s*.077;i(2,[n,0,.064,.064],[n+.033,0,.074,.074],[n+.052,0,.064,.064])}if(!r){let s=t==="d"?.23:t==="r"?.37:.43;i(2,[o-.14,0,.001,.001],[o-.031,0,s*.71,.136],[o+.072,0,s,.074],[o+.16,0,.09,.062]);for(let n of[-1,1])i(3,[o,.014*n,.01,.09],[o+.04,n*s*.7,.067,.111],[o+.26,n*s*1.14,.001,.001])}if(t==="a")i(2,[o,0,.067,.067],[-.62,0,.071,.071],[-.2,0,.12,.099],[.48,0,.072,.088]),i(0,[-.89,0,.001,.001],[-.47,0,.71,.094],[-.13,0,.83,.138],[.14,0,.63,.11],[.37,0,.08,.019]),i(3,[-.46,0,.001,.149],[-.16,0,.52,.16],[.09,0,.002,.131]);else if(t==="h")i(2,[o,0,.057,.066],[-.52,0,.073,.085],[-.16,0,.22,.11]),i(0,[-.78,0,.49,.136],[-.66,0,.66,.28],[.11,0,.69,.28],[.28,0,.47,.136]),i(3,[-.51,0,.57,.304],[-.39,0,.64,.325],[-.33,0,.67,.324]);else{let s={d:.12,r:.066,s:.14,k:.16,l:.16,p:.167,t:.101,f:.125,b:.263}[t],n=t==="p"?.94:t==="d"?.37:.68,g=[],f=[],y=t==="f"?m?52:26:p?m?24:14:9;for(let h=0;h<=y;h++){let l=h/y,k=o+(n-o)*l,c=p?(t==="k"?.32:.19)*l*(l-.56)*3:t==="f"?.076*Math.sin(l*19):0,v=s*(.96-.19*l)*Math.min(1,5*(1-l));t==="p"&&(v*=.37+.79*Math.sin(Math.PI*l*l)),t==="b"&&(v*=1+.17*Math.sin(l*21)),t==="k"&&(v*=.68+l*.85);let x=v*.43+.008;g.push([k,c,v,x]),f.push([k,c,v*.18,x+.019])}if(i(0,...g),i(3,...f),t==="t")for(let h of[-1,1])i(0,[-.98,0,.038,.047],[-.57,.29*h,.093,.053],[.13,.34*h,.072,.049],[.58,.29*h,.001,.001]);t==="k"&&i(3,[.15,.22,.056,.042],[.45,.42,.094,.069],[.51,.05,.001,.001])}}let C=a.arms||"ll";A(C[0],1),A(C[1],-1);let w=new e.BufferGeometry;w.setAttribute("position",new e.Float32BufferAttribute(j,3)),w.setAttribute("traits",new e.Float32BufferAttribute(P,3)),w.setIndex(_),w.computeVertexNormals();let b={phase:{value:0},angle:{value:(a.tilt||0)*Math.PI/180},hold:{value:a.loop?1:0},drift:{value:new e.Vector2},first:{value:new e.Color(a.colors[1])},second:{value:new e.Color(a.colors[0])},style:{value:["cinematic","natural","stylized","toon"].indexOf(a.style)}},I=T({uniforms:b,transparent:!0,side:e.DoubleSide,forceSinglePass:!0,depthWrite:!1,vertex:`
      uniform float phase,angle,hold;
      attribute vec3 traits;
      varying vec3 n,tag;
      varying vec4 edge;
      void main(){
        float cycle=sin(phase*6.283185);
        float t=hold>.5?.452+.062*cycle:phase;
        float attack=smoothstep(.04,.44,t);
        float recoil=smoothstep(.51,.91,t);
        float s=traits.x;
        float delta=t-.444;
        float hit=exp(-abs(delta)*31.);
        float spring=sin(76.*max(0.,delta))*exp(-19.*abs(delta));
        float sweep=1.-attack+.36*recoil;
        float theta=angle+(s<0.?2.08:0.)+s*(.92*sweep-.09*hit-.45*recoil);
        mat2 turn=mat2(cos(theta),sin(theta),-sin(theta),cos(theta));
        vec3 p=position;
        p.x-=1.51*(1.-attack)+1.08*recoil+.18*spring;
        p.xy=turn*p.xy;
        p.z+=.39+s*(.136-.086*hit)+.1*(1.-attack);
        p.y+=2.46+.33*recoil;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        n=normalMatrix*vec3(turn*normal.xy,normal.z);
        tag=traits;
        float alpha=smoothstep(.015,.23,t)*(1.-smoothstep(.59,.87,t));
        edge=vec4(position.x,position.y,alpha,hit);
      }`,fragment:`
      uniform vec3 first,second;
      uniform float phase,style;
      varying vec3 n,tag;
      varying vec4 edge;
      void main(){
        if(edge.z<.004)discard;
        vec3 pigment=tag.x>0.?first:second;
        vec3 normal=n/max(length(n),.00001);
        float side=abs(dot(normal,normalize(vec3(.2,.8,.55))));
        float gleam=pow(side,16.);
        float horizon=reflect(vec3(0.,0.,-1.),normal).y;
        float metal=smoothstep(-.17,.094,horizon);
        float bevel=pow(max(0.,1.-abs(normal.z)),2.6);
        float polish=.5+.5*sin(edge.x*76.+sin(edge.x*18.+tag.x*5.)*2.7);
        float stripe=exp(-26.*abs(edge.x+2.55-5.*phase));
        float strike=edge.w*exp(-abs(edge.x)*6.);
        float flame=.73+.24*sin(edge.x*8.-phase*35.);
        vec3 color=mix(vec3(.025,.038,.055),pigment,.18+.61*side);
        color+=vec3(.086,.11,.14)*side+vec3(gleam*.83);
        color*=.63+.59*metal+.059*polish;
        color+=vec3(.56,.71,.87)*bevel+vec3(.73,.97,1.)*exp(-31.*abs(horizon-.064));
        if(tag.y>.5)color=vec3(.057,.032,.031)+.063*side;
        if(tag.y>1.5)color=vec3(.83,.44,.16)*(.31+side)+gleam;
        if(tag.y>2.5)color=pigment*(flame*2.56)+vec3(.09,.13,.17);
        color+=vec3(1.,.96,.79)*(1.73*stripe+3.16*strike);
        if(style>1.5)color=floor(color*4.)*.25;
        gl_FragColor=vec4(color,edge.z);
      }`}),M=new e.Mesh(w,I);if(M.frustumCulled=!1,M.renderOrder=7,M.name="Duel · forged pair",z.add(M),!a.loop&&(a.lod|0)<3){let t=new e.InstancedBufferGeometry().copy(new e.PlaneGeometry(2,2)),d=Math.max(16,Math.round((a.density??1)*(m?129:68))),p=Float32Array.from({length:d*3},V(a.seed??a.id));t.instanceCount=d,t.setAttribute("jitter",new e.InstancedBufferAttribute(p,3));let r=T({uniforms:b,transparent:!0,depthWrite:!1,blending:e.AdditiveBlending,vertex:`
        uniform float phase,angle;
        uniform vec2 drift;
        attribute vec3 jitter;
        varying vec4 v;
        void main(){
          float t=(phase-.444)*${a.duration.toFixed(5)};
          float age=(t-.055*jitter.z)/(.21+.41*jitter.y);
          if(age<0.||age>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
          float a=angle+6.2831853*jitter.x;
          vec3 force=vec3(cos(a),sin(a),jitter.z-.5)*(.48+1.93*jitter.y);
          vec3 p=vec3(0.,2.46,.57)+force*(age*1.74-.74*age*age);
          p.y-=1.11*age*age;
          p.xz+=drift*.055*age*age;
          vec4 mv=modelViewMatrix*vec4(p,1.);
          vec3 vel=force*(1.74-1.48*age)-vec3(0.,2.22*age,0.);
          vec2 dir=normalize((mat3(modelViewMatrix)*vel).xy+.00001);
          vec2 size=vec2(.007+.015*jitter.x,.016+.16*jitter.z*(1.-age));
          mv.xy+=mat2(dir.y,-dir.x,dir.x,dir.y)*(position.xy*size)*length(modelViewMatrix[0].xyz);
          gl_Position=projectionMatrix*mv;
          v=vec4(position.xy,jitter.x,1.-smoothstep(.22,1.,age));
        }`,fragment:`
        uniform vec3 first,second;
        varying vec4 v;
        void main(){
          float d=length(v.xy);
          float a=1.-smoothstep(.08,.98,d);
          vec3 col=mix(first,second,v.z)+vec3(1.,.86,.49)*exp(-3.1*d);
          gl_FragColor=vec4(2.36*col,a*v.w);
        }`}),o=new e.Mesh(t,r);o.name="Duel · collision sparks",o.frustumCulled=!1,o.renderOrder=10,z.add(o)}if(a.variant===24||a.variant===68){let d=function(p,r,o,u,i=!1){let s=new e.InstancedBufferGeometry().copy(p);s.setAttribute("layer",new e.InstancedBufferAttribute(Float32Array.from({length:r},(f,y)=>y),1)),s.instanceCount=r;let n=`
        uniform float phase,angle,style;
        uniform vec2 drift;
        uniform vec3 first,second;
        varying vec4 v;
      `,g=new e.Mesh(s,T({uniforms:b,transparent:!0,side:e.DoubleSide,forceSinglePass:!0,depthWrite:i,blending:i?e.NormalBlending:e.AdditiveBlending,chunks:["hash11_duel"],vertex:n+"attribute float layer;"+o,fragment:n+u.replace("DONE","")}));g.frustumCulled=!1,g.renderOrder=i?8:9,z.add(g)};if(a.variant===24){let p=new e.LatheGeometry([[0,-.61],[.22,-.57],[.23,.29],[.51,.3],[.58,.44],[.49,.62],[.16,.71],[0,.71]].map(r=>new e.Vector2(...r)),8);d(p,m?36:20,`
        varying float cap;
        void main(){
          float t=clamp((phase-.417-.053*hash(layer))/.394,0.,1.);
          float a=layer*2.39+.34*hash(layer+.31);
          float rad=(1.-pow(1.-t,2.))*(1.72+2.14*hash(layer+.41));
          vec3 p=vec3(cos(a)*rad,2.46+sin(a)*rad+1.46*t-2.71*t*t,.51+1.7*t*sin(layer*37.));
          p.xz+=drift*.18*t*t;
          vec3 b=position*(.096+.196*hash(layer+.33))*sin(t*3.14159);
          float twist=a+t*7.;
          b.xy=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*b.xy;
          b.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*b.xz;
          vec4 mv=modelViewMatrix*vec4(p+b,1.);
          cap=position.y;
          v=vec4(mv.xyz,1.-smoothstep(.59,1.,t));
          gl_Position=projectionMatrix*mv;
        }`,`
        varying float cap;
        void main(){
          vec3 n=normalize(cross(dFdx(v.xyz),dFdy(v.xyz)));
          float key=clamp(dot(n,normalize(vec3(-.6,.57,.53))),0.,1.);
          vec3 pigment=cap>.28?vec3(.94,.49,.15):vec3(.49,.61,.82);
          vec3 col=pigment*(.24+.84*key)+pow(key,13.)*1.35;
          if(cap>.43&&cap<.52)col+=vec3(.86,.21,.03);
          gl_FragColor=vec4(col,v.w);DONE
        }`,!0),d(new e.PlaneGeometry(2,2,m?74:36,1),10,`
        void main(){
          float f=uv.x;
          float t=clamp((phase-.419-.009*layer)/.32,0.,1.);
          float a=layer*2.39+f*2.79+t*1.81;
          float r=(1.-pow(1.-t,2.))*(1.91+.91*hash(layer))+.078*sin(14.*f+layer);
          r+=position.y*(.023+.082*hash(layer+1.));
          vec3 p=vec3(cos(a)*r,2.46+sin(a)*r,.63+.51*sin(a));
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
          v=vec4(uv.x,position.y,hash(layer),sin(t*3.14159));
        }`,`
        void main(){
          float glow=pow(max(0.,1.-abs(v.y)),1.6);
          gl_FragColor=vec4(mix(vec3(1.,.26,.04),vec3(1.,.84,.43),glow)*1.76,glow*v.w*sin(v.x*3.14));DONE
        }`)}else d(new e.PlaneGeometry(2,2,m?96:44,1),m?18:11,`
        vec2 endpoint(float side,float x){
          float recoil=smoothstep(.51,.91,phase);
          float spring=sin(76.*max(0.,phase-.444))*exp(-19.*abs(phase-.444));
          float attack=smoothstep(.04,.44,phase);
          float angle0=angle+(side<0.?2.08:0.)+side*(.92*(1.-attack+.36*recoil)-.09*exp(-abs(phase-.444)*31.)-.45*recoil);
          return vec2(0.,2.46+.33*recoil)+vec2(cos(angle0),sin(angle0))*(x-1.51*(1.-attack)-1.08*recoil-.18*spring);
        }
        void main(){
          float f=uv.x,k=hash(layer);
          float rise=sin(f*3.14159);
          float signY=mod(layer,2.)<.5?1.:-1.;
          float end=signY>0.?.94:-2.57;
          vec2 p=mix(endpoint(-1.,end),endpoint(1.,end),f);
          float noise=hash(floor(phase*39.)+floor(f*36.)+layer*81.);
          p.y+=signY*rise*(.79+1.62*k+.15*sin(7.*f+layer+phase*24.));
          p.xy+=.32*rise*vec2(cos(47.*f+layer+phase*8.),noise-.5);
          p.x+=position.y*(.022+.063*k)+drift.x*.032*rise;
          vec3 pt=vec3(p,.64+rise*sin(f*6.+layer)*.51);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(pt,1.);
          v=vec4(f,position.y,k,smoothstep(.23,.45,phase)*(1.-smoothstep(.66,.86,phase)));
        }`,`
        void main(){
          float edge=pow(max(0.,1.-abs(v.y)),1.35);
          float surge=pow(.5+.5*cos(v.x*27.-phase*71.),5.);
          vec3 c=mix(vec3(.12,.45,1.),vec3(.71,.34,1.),v.z)+.68*surge;
          gl_FragColor=vec4(c*1.61,edge*v.w*(.53+.47*surge));DONE
        }`)}return(t,d=0,p=0)=>{G(t,d,p),b.drift.value.set(d,p);let r=t;b.phase.value=a.loop?r/a.duration%1:r/a.duration}}var L=B({key:"duel",kinds:[F({kind:"duel",render:O,camera:{rig:"elemental"}})]});export{L as default};
