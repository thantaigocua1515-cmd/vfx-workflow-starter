/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{c as U,d as _,e as j,f as N}from"./chunk-QF5TEAW6.js";import{a as B,b as G,c as z,d as H,e as R}from"./chunk-BGWS2OEP.js";import"./chunk-TBNQO6U6.js";import"./chunk-EBVVJZJG.js";import"./chunk-IYWVHLT3.js";import"./chunk-WCF6RCN4.js";import{g as S,h as T}from"./chunk-K76UQU77.js";import"./chunk-RRLCB7T7.js";var{min:X,max:Z,sin:w,cos:$,PI:A}=Math,q=2*A,oo=(t,o,a)=>X(1,Z(0,(t-o)/(a-o))),V=(t,o,a)=>{let e=oo(t,o,a);return e*e*(3-2*e)},eo=(t,o,a)=>t+(o-t)*a;function to(t,o){let a=t.shotProfile??{},e=!!a.fire,s=a.centre??2.4,h=!!a.flat,r=!!a.wide,i=w(o*A)**2,l=s+w(o*q)*(e?.17:.09),d=h?.61+.36*i:e?.19-.082*i:.38-.23*i,k=(r?14.05:12.41)-i*(e?1.36:1.59),b=t.loop?.46*w(q*o):eo(-.52,.62,V(o,0,1)),y=(a.hit??0)*V(o,.48,.64)*(1-V(o,.64,.78));return _(l,d,k-y*2.7,b,37.5,.015*w(q*o),y*.35)}function ao(t,o){let a=t.shotProfile??{},e=o*t.duration;return N(t,o,a.lightY??1.08,(a.lightPower??16)*(1+.086*w(e*9.74)+.069*$(e*7.19)))}var K={story:!0,study:!0,rail:!0,shots:j,frame:to,light:ao};import*as c from"three";var L=[`
  varying vec3 eye,point;
  void main(){
    point=position;
    eye=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,`
  varying vec3 eye,point;
  uniform float offset,opacity;
  vec3 skin(vec3 p,float t,float depth){
    float lat=p.y;
    p.xz=spin(.39*t+.73*lat+.13*sin(t+6.*lat)+offset)*p.xz;
    p.xz-=.056*gust*lat;
    vec3 loc=p*vec3(3.43,1.67,3.43);
    loc.y-=t*1.08;
    loc.x+=jitter;
    vec2 a=flow(loc*.91+vec3(0.,.39*t,0.))-.5;
    vec2 b=flow(loc*1.85+vec3(a.x,.057*t,a.y)*1.78)-.5;
    loc.xz+=(a*1.21+b*.36)*(.52+.53*swirl);
    vec2 c=flow(loc*2.7+vec3(b.x,.04*t,b.y)*1.23)-.5;
    vec2 d=flow(loc*5.6+vec3(c.y,.37*t,c.x)*1.14)-.5;
    vec2 fine=flow(loc*13.9+vec3(d.x,.71*t,d.y)*1.71)-.5;
    float contour=a.y+.47*b.x+.23*c.x+.102*d.y+.05*fine.x;
    float weight=1.-smoothstep(.0,.075,abs(contour-.027));
    float crack=1.-smoothstep(.0,.033,abs(.74*c.y+.39*b.y+d.x*.31-.094));
    float gate=smoothstep(-.079,.33,a.x+.56*b.y+.17*c.x);
    float ribbon=smoothstep(.15,.43,a.x+.66*b.y+.13*d.x);
    float lower=1.-smoothstep(-.93,.16,lat);
    float vein=weight*gate+crack*sq(gate)*.59;
    float filament=1.-smoothstep(.002,.031,abs(contour+.17*c.y+.07*fine.y));
    vein+=.97*filament*gate;
    float glint=smoothstep(.4,.68,gate)*smoothstep(.12,.48,b.y+.49*c.y+.26*d.x);
    float plasma=.29*ribbon+vein+.22*glint+.08*gate;
    vec3 color=ash*(.072+.39*gate+.17*ribbon)+fire*(.87*plasma+2.35*vein+glint*1.4);
    color+=core*(.48*sq(vein)+.73*glint);
    return color*(.43+.58*lower+.29*depth);
  }
  void main(){
    vec3 dir=normalize(point-eye);
    vec3 foot=eye-dot(eye,dir)*dir;
    float edge=1.-dot(foot,foot);
    float aa=max(.009,fwidth(edge)*1.08);
    float coverage=smoothstep(-aa,aa,edge);
    vec3 n=normalize(foot-dir*sqrt(max(edge,0.)));
    float facing=sat(dot(n,-dir));
    vec3 through=refract(dir,n,.78);
    vec3 farSide=n-2.*through*dot(through,n);
    float rim=1.-facing;
    float burn=mode==0.?smoothstep(.872,.974,phase):0.;
    float d=flow(4.*n+vec3(jitter,-seconds*.48,0.)).x;
    float erode=1.-smoothstep(.09+.79*d,.21+.79*d,burn);
    float t=.69*seconds;
    vec3 frontColor=skin(n,t,1.);
    vec3 innerColor=skin(farSide,t*.71,0.);
    float base=1.-smoothstep(-.71,.19,n.y);
    float occult=mode==1.?1.:mode==5.?.71:0.;
    float innerMask=.12+.54*smoothstep(-.34,.73,n.y)+.41*rim;
    float glassy=mode==0.?.53:1.;
    vec3 color=vec3(.003,.002,.006)+ash*.012;
    color+=(frontColor*(.16+.96*rim+.52*base)+innerColor*innerMask)*(1.-.94*occult);
    // Warm sky reflection across the curved top, and a narrow Fresnel lip.
    float crescent=smoothstep(.14,.94,n.y+.39*n.x);
    color+=fire*sq(rim)*(.16+.65*crescent+.51*base);
    color+=core*pow(rim,4.)*(.08+.17*crescent);
    color+=fire*sq(crescent)*(.066+.29*rim)*(1.-occult);
    color+=ash*(.62+.97*base)*sq(rim);
    color*=glassy;
    color+=flash*(core*.41+1.23*fire)*(.23+.75*rim+base);
    color+=burn*(1.-erode)*3.1*fire;
    float alpha=mix(.931,.996,occult)+.047*rim-.048*crescent;
    gl_FragColor=vec4(tone(color),coverage*opacity*erode*alpha);
    FINISH
  }
`],O=[`
  attribute vec4 lot;
  varying vec2 patchUV;
  varying vec3 flicker;
  uniform float offset,opacity;
  void main(){
    float u=.5+.5*position.x,v=position.y;
    float t=.63*seconds;
    float life=fract(t*(.37+.7*lot.x)+lot.y);
    float bloom=sin(3.141593*life);
    float bend=sin(3.141593*u);
    float longitude=TAU*lot.z-.29*t+offset;
    float lat=mode==0.?-.77+.43*lot.x:-1.17+1.68*lot.x;
    float height=(mode==0.?.37:mode==1.?.98:.52)*(.21+.83*lot.w);
    float arc=mode==0.?.47+.28*lot.y:.42+.32*lot.y;
    lat+=u*arc+bend*(.092+.18*lot.y);
    longitude+=u*(.21+.53*lot.x)+v*(.028+.099*lot.w)*bend;
    float flare=sin(13.*u+12.*life+lot.z*17.)+.44*sin(25.*u-9.*life);
    float radius=.993+bend*height*(.45+.55*bloom)+.031*flare*bend*swirl;
    vec3 pos=vec3(polar(longitude)*cos(lat),sin(lat)).xzy*radius;
    if(mode==0.){
      // Narrow incandescent tongues lick the near side of the glass.
      radius-=.087*bend;
      pos=vec3(polar(longitude)*cos(lat),sin(lat)).xzy*radius;
    }
    if(mode==5.){
      float a=longitude+2.*u;
      vec2 dir=polar(a);
      float r=1.02+.83*lot.x+v*(.028+.064*lot.z)*bend;
      pos=vec3(r*dir.x,.075*(lot.w-.5)+.011*flare,dir.y*r);
      pos.xy=spin(.25+.16*cycle)*pos.xy;
    }
    vec3 eye=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
    vec3 view=normalize(eye-pos);
    float side=dot(view,pos);
    float visible=smoothstep(.936,1.035,length(pos-view*min(side,0.)));
    patchUV=vec2(u,v);
    flicker=vec3(bloom*visible*opacity*(mode==0.?.79:1.),lot.y,t);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
  }
`,`
  varying vec2 patchUV;
  varying vec3 flicker;
  void main(){
    float u=patchUV.x,v=patchUV.y;
    vec3 rolled=vec3(4.4*u-3.1*flicker.z,1.93*v,flicker.y*109.);
    vec2 n=flow(rolled);
    vec2 m=flow(rolled*3.1+n.x*1.62);
    float thread=abs(v+.94*(n.x-.5)+.42*(m.y-.5));
    float w=exp2(-17.*thread);
    float glow=exp2(-2.61*thread);
    float weight=(1.-v*v)*sin(u*3.141593)*(.24+.77*n.y);
    vec3 c=ash*glow+fire*(1.36*glow+2.48*w)+core*(1.82*w+.078*m.x);
    gl_FragColor=vec4(c,weight*flicker.x);
    FINISH
  }
`],W=[`
  varying vec2 q;
  void main(){
    q=position.xy;
    vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
    center.xy+=position.xy*length(modelViewMatrix[0].xyz)*1.95;
    gl_Position=projectionMatrix*center;
  }
`,`
  varying vec2 q;
  uniform float opacity;
  void main(){
    float r=length(q);
    float aura=exp2(-13.*abs(r-.52))+.17*exp2(-8.*sq(r));
    vec3 c=mix(ash,fire,.33+.5*flash);
    gl_FragColor=vec4(c,aura*(.21+.37*flash)*opacity*(1.-smoothstep(.83,1.,r)));
    FINISH
  }
`],Y=[`
  attribute vec4 lot;
  varying vec2 q;
  varying vec3 life;
  void main(){
    float age=fract(lot.x+seconds*(.18+.26*lot.w));
    float turn=TAU*lot.y+.37*age;
    vec2 foot=polar(turn)*(1.47+age*(1.29+1.31*lot.z)+.91*flash);
    foot+=gust*age*age*1.58;
    vec3 p=vec3(foot.x,.29+age*age*(.57+.75*lot.w),foot.y);
    vec4 center=modelViewMatrix*vec4(p,1.);
    float size=.55+age*.71+.31*lot.y;
    center.xy+=spin(turn+1.33*age)*position.xy*length(modelViewMatrix[0].xyz)*size;
    gl_Position=projectionMatrix*center;
    q=position.xy;
    life=vec3(sin(3.141593*age)*fade,lot.z,age);
  }
`,`
  varying vec2 q;
  varying vec3 life;
  void main(){
    vec3 loc=vec3(q*2.71,life.y*83.+life.z);
    vec2 d=flow(loc),m=flow(loc*2.51+d.y);
    float cloud=smoothstep(.05,.81,d.x+.39*m.x-.14);
    float alpha=(1.-smoothstep(.0,.95,dot(q,q)))*life.x*cloud;
    vec3 c=vec3(.008,.006,.013)+ash*.031+fire*flash*.57;
    gl_FragColor=vec4(c,.71*alpha);
    FINISH
  }
`];var n=c.MathUtils.smoothstep,{sin:C,cos:P,PI:D}=Math;function lo(t,o,a,e,s){let h=P(2*D*e);if(o===0){let r=.46+.54*n(e,0,.067)+.061*Math.exp(-((e-.067)**2)/59e-5);return t.set(0,1.85*r,0,2.45*r)}if(o===1)return t.set(0,3.04-.37*h,0,1.87);if(o===2){let r=(a?D:0)+s*.78+e*e*4.68,i=2.89-.99*n(e,.62,.94);return t.set(P(r)*i,2.83+C(r)*1.12,C(r)*i*.62,a?1.13:1.45)}if(o===3){let r=n(e,.31,.64),i=n(e,.55,.644);return t.set(0,3.67-3.23*r,0,1.34+.87*n(e,0,.31)-2.11*i)}if(o===4){let r=e-.14*a;return t.set((a-1)*2.71+.28*C(s*1.6+a),.64+n(r,0,.56)*(a===1?3.15:2.08),.5*P(s+a),a===1?1.12:.9)}return t.set(0,2.94,0,1.91)}function E(t,o){if(o.variant>=6)return R(t,o);let{uniforms:a,layer:e,copies:s,lod:h,update:r,density:i,variant:l}=B(o,o.variant),d=l===2?2:l===4?3:1,k=l===0||l===3,b=[],y=[64,48,36,24][h];for(let u=0;u<d;u++){let v=new c.Group;t.add(v);let m={offset:{value:u*7.9},opacity:{value:1}},f=new c.Vector4;b.push({root:v,body:f,controls:m}),e(v,"Backscatter",new c.PlaneGeometry(2,2),W,1,{uniforms:m,add:!0}),e(v,"Flowing obsidian",new c.SphereGeometry(1.05,y,y*.5),L,3,{uniforms:m});let x=Math.max(9,Math.ceil((l===5?139:l===0?91:72)*i/Math.sqrt(d)));e(v,"Coronal loops",s(x,y*.5,2),O,4,{uniforms:m,two:!0,add:!0}),d>1&&e(t,"Orbiting embers",s(Math.ceil(323*i)),z,5,{uniforms:{body:{value:f},fade:m.opacity},add:!0})}return d===1&&e(t,"Radiant embers",s(Math.ceil(827*i)),z,5,{add:!0}),e(t,"Molten scar",new c.PlaneGeometry(2,2),G,0,{two:!0}).scale.set(4.86,1,4.86),l===0&&H(t,e,o,h),k&&e(t,"Carbon plume",s(14+Math.round(43*i)),Y,2),(u,v=0,m=0)=>{let f=r(u,v,m),x=o.loop?1:n(f,0,.026)*(1-n(f,.9,.998));a.fade.value=l===3?x*n(f,.53,.65):x;for(let g=0;g<d;g++){let{root:M,body:p,controls:F}=b[g];lo(p,l,g,f,u);let I=l===4?f-.14*g:f,J=l===0||o.loop?1:.14+.86*n(I,0,.15),Q=l===3?1-n(f,.634,.72):1;p.w*=J,M.position.set(p.x,p.y,p.z),M.scale.setScalar(p.w),F.opacity.value=x*Q*(l===4?n(I,0,.07):1),M.visible=F.opacity.value>.001,g||a.body.value.copy(p)}}}var xo=T({key:"kiln",kinds:[S({kind:"kiln",render:E,flat:U,camera:K,loopRestart:!0})]});export{xo as default};
