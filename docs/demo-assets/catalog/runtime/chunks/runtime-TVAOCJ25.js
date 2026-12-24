/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as w}from"./chunk-VQMTIHEC.js";import{a as y,b as u}from"./chunk-BEZRHZ2I.js";import"./chunk-2YMK3GJC.js";import"./chunk-EBVVJZJG.js";import{d as x}from"./chunk-IYWVHLT3.js";import{n as h}from"./chunk-WCF6RCN4.js";import{g as d,h as g}from"./chunk-K76UQU77.js";import"./chunk-RRLCB7T7.js";import*as e from"three";function k(c,o){let m=!!o.typhoon||o.variant===72,f=w(c,o,(a,t)=>y(m?"j4 K13 c49":o.script||u()[a].script,t),{psy:!0});if(!m)return f;let i={p:{value:0},gust:{value:new e.Vector2},tint:{value:new e.Color(o.colors[1])},rim:{value:new e.Color(o.colors[2])},mode:{value:["cinematic","natural","stylized","toon"].indexOf(o.style)}},n=Math.min(3,o.lod|0);function p(a,t,r,z,s){let T=x(a,t,{layer:[Float32Array.from({length:t},(q,b)=>b),1]}),v=`
      uniform vec3 tint,rim;
      uniform float p,mode;
      uniform vec2 gust;
      varying vec4 v;
    `,l=new e.Mesh(T,h({uniforms:i,transparent:!0,side:e.DoubleSide,forceSinglePass:!0,depthWrite:s,blending:s?e.NormalBlending:e.AdditiveBlending,chunks:["hash11_psyche"],vertex:v+"attribute float layer;"+r,fragment:v+z.replace("DONE","")}));l.frustumCulled=!1,l.renderOrder=s?6:9,c.add(l)}return p(new e.PlaneGeometry(2,2,[92,68,46,26][n],1),[43,31,24,16][n],`
    void main(){
      float f=uv.x,k=hash(layer),s=position.y;
      float grow=smoothstep(.04,.44,p)*(1.-smoothstep(.65,.94,p));
      float a=layer*2.39+f*10.51-17.*p;
      float height=fract(layer*.163+p*.27);
      float y=(.11+3.1*height+1.86*f+.24*sin(a*2.+layer))*grow;
      float r=(.57+.56*k+1.61*pow(y*.19,2.1))*grow;
      float bend=.28*sin(y*1.41+p*4.)+.022*y*gust.x;
      vec3 q=vec3(r*cos(a)+bend,.12+y,r*sin(a));
      q.y+=s*(.035+.31*k*k)*sin(f*3.14159);
      q.xz+=gust*.021*y;
      v=vec4(f,s,k, grow*sin(height*3.14159));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
    }`,`
    void main(){
      float edge=abs(v.y);
      float noise=.51+.49*sin(52.*v.x+sin(11.*v.x+12.*p)*8.+v.z*38.);
      float stripe=exp(-19.*abs(edge-.63));
      float a=(.21-.2*edge+stripe*.59)*v.w*sin(v.x*3.14159);
      if(mode==3.)a=step(.16,a)*.57;
      vec3 c=mix(tint,rim,.15+stripe*.47);
      gl_FragColor=vec4(c,a*(.54+.51*noise));DONE
    }`,!1),p(new e.OctahedronGeometry(1,0),[135,95,64,34][n],`
    void main(){
      float age=fract(layer*.457+p*1.61);
      float a=layer*2.39+11.*age-22.*p;
      float grow=smoothstep(.11,.36,p)*(1.-smoothstep(.67,.96,p));
      float y=4.8*age*grow;
      float radius=(.81+1.3*hash(layer)+.91*age)*grow;
      vec3 q=vec3(radius*cos(a),y+.09,radius*sin(a));
      q.xz+=gust*.17*age;
      float size=(.039+.142*pow(hash(layer+.25),4.))*sin(age*3.14)*grow;
      vec3 rock=position*vec3(1.,.51,1.96)*size;
      rock.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*rock.xz;
      q+=rock;
      v=vec4((modelViewMatrix*vec4(q,1.)).xyz,grow);
      gl_Position=projectionMatrix*vec4(v.xyz,1.);
    }`,`
    void main(){
      vec3 n=normalize(cross(dFdx(v.xyz),dFdy(v.xyz)));
      float gleam=max(0.,dot(n,normalize(vec3(-.6,.8,.2))));
      gl_FragColor=vec4(vec3(.021,.036,.048)+tint*.19*gleam+rim*pow(gleam,5.),v.w);DONE
    }`,!0),(a,t=0,r=0)=>{f(a,t,r),i.p.value=a/o.duration,i.gust.value.set(t,r)}}var j=g({key:"psyche",kinds:[d({kind:"psyche",render:k,camera:{rig:"force"}})]});export{j as default};
