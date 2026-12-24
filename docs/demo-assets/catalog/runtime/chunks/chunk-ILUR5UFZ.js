/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as z,c as k}from"./chunk-T364L23R.js";import{d as w}from"./chunk-XWNEEBJH.js";import{a as x}from"./chunk-EBVVJZJG.js";import{e as h}from"./chunk-IYWVHLT3.js";import{n as b}from"./chunk-WCF6RCN4.js";import*as t from"three";var d=r=>({value:r}),P=`
  uniform float age,offset,fade;
  uniform vec2 momentum;
  uniform vec3 hot;
  float waterDepth(vec2 p){
    return offset-p.x+.074*sin(6.*p.y)+.045*sin(15.*p.y);
  }
  float wet(vec2 p){return smoothstep(-.09,.09,waterDepth(p));}
`;function g(r,o,s,n,l,c,i){let a=b({uniforms:n,chunks:["hash21_a","noise2d","tau"],vertex:P+l,fragment:P+c,side:t.DoubleSide,transparent:!0,depthWrite:!1,forceSinglePass:!0}),e=new t.Mesh(s,a);return e.frustumCulled=!1,e.name=o,e.renderOrder=i,r.add(e),e}function M(r,o){return g(r,"Tidal boundary",new t.PlaneGeometry(4.6,4.6),o,`
    varying vec2 ground;
    void main(){
      ground=position.xy;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(ground.x,0.,ground.y,1.);
    }`,`
    varying vec2 ground;
    void main(){
      float r=length(ground),d=waterDepth(ground);
      if(r>2.3||d<-.21)discard;
      float time=max(age,0.);
      float rings=r*23.-time*19.;
      float grain=noise(ground*vec2(12.,37.)+vec2(age*.19,age*1.22));
      float ripple=noise(ground*vec2(6.,16.)+grain*.19-age*.24);
      float depth=d+.021*sin(ground.y*29.-age*3.2)+.066*(grain-.5);
      float power=smoothstep(.0,.075,age)*(1.-smoothstep(.59,1.98,age));
      float distanceToWave=r-(2.22-2.22*exp(-2.66*time))+.049*ripple;
      float crest=exp(-19.*abs(distanceToWave))*power;
      float wash=exp(-44.*abs(distanceToWave+.16))*power;
      float foam=smoothstep(.22,.75,grain+.24*sin(rings));
      float lip=exp(-18.*abs(depth));
      float reflections=smoothstep(.67,.99,ripple+.22*grain+.073*sin(rings));
      vec3 water=mix(vec3(.004,.016,.047),vec3(.041,.276,.371),clamp(.65*ripple+.31*power,0.,1.));
      vec3 ice=vec3(.69,1.08,1.39);
      water+=ice*(.085*reflections+lip*(.13+.54*foam)+crest*(.64+.65*foam)+wash*.33);
      water+=hot*exp(-2.3*r-3.1*abs(age))*(.51+1.49*reflections);
      float scorch=exp(-8.*abs(depth+.042))*step(0.,age)*exp(-time*1.23);
      float front=smoothstep(-.088,.036,depth);
      vec3 rock=vec3(.01,.014,.021)+hot*(.26+grain)*scorch;
      vec3 col=mix(rock,water,front);
      float alpha=max(.98*front,smoothstep(-.21,-.055,d)*power);
      gl_FragColor=vec4(col,alpha*fade*(1.-smoothstep(1.77,2.29,r)));
    }`,6)}function T(r,o,s,n){let l=s.flatMap(i=>[i.angle,i.wet]),c=h({count:s.length,segX:n?13:14,segY:n?6:14,attributes:{sector:[l,2]}});return g(r,"Shore crown",c,o,`
    attribute vec2 sector;
    uniform float span;
    varying vec3 water;
    varying vec3 viewPoint;
    varying float energy;
    void main(){
      float v=uv.y,a=sector.x+span*(uv.x-.5);
      vec2 dir=vec2(cos(a),sin(a));
      float momentumGain=.92+.22*dot(dir,momentum);
      float k=.5+.5*sin(a*6.+.61*sin(a*13.));
      float flute=.55+.43*k+.128*sin(a*17.)+.052*sin(61.*a);
      float h=max(0.,age-.012);
      float lift=clamp(h*(3.92-3.45*h),0.,1.);
      float reach=1.-exp(-h*3.22);
      float lip=.78*pow(v,3.)*lift;
      float r=.37+.73*reach+.11*v*reach+lip*flute-.14*sin(v*4.)*lift;
      float roll=a+.12*sin(4.*a+v*4.)*v*lift;
      vec2 edge=vec2(cos(roll),sin(roll))*r+momentum*(.21*lift*v*v);
      float y=sin(v*1.87)*lift*flute*momentumGain*.96;
      vec3 p=vec3(edge.x,y,edge.y);
      vec4 view=modelViewMatrix*vec4(p,1.);
      viewPoint=view.xyz;
      water=vec3(a,v,k);
      energy=wet(dir*.77)*(.67+.33*sector.y)*smoothstep(.014,.09,age)*(1.-smoothstep(.48,1.12,h));
      gl_Position=projectionMatrix*view;
    }`,`
    varying vec3 water;
    varying vec3 viewPoint;
    varying float energy;
    void main(){
      if(energy<.012)discard;
      float u=water.x,v=water.y;
      vec2 p=vec2(sin(u),cos(u));
      float n=noise(p*27.+v*3.-age*4.);
      float f=noise(p*84.+v*12.+.73*n);
      float lace=n*.68+.41*f;
      float open=smoothstep(.17,.48,lace+.49-v*v*.66);
      float froth=smoothstep(.62,1.05,.44*lace+.74*v);
      float rim=exp(-26.*abs(v-.92+.11*n));
      vec3 normal=normalize(cross(dFdx(viewPoint),dFdy(viewPoint)));
      float edge=pow(1.-clamp(abs(dot(normal,normalize(-viewPoint))),0.,1.),2.);
      float glint=pow(abs(dot(normal,normalize(vec3(.72,.19,.68)))),9.);
      float bubbles=smoothstep(.62,.95,noise(p*114.+v*38.-age*2.));
      vec3 col=mix(vec3(.005,.042,.109),vec3(.036,.4,.52),.61*edge+.47*n);
      col+=hot*(.035+.15*glint)*exp(-1.85*age);
      col+=vec3(.52,1.02,1.16)*(froth*.69+glint*.42+rim*.98+bubbles*.32);
      gl_FragColor=vec4(col,clamp(energy*open*(.6+.39*froth+.31*edge+.18*lace),0.,1.));
    }`,7)}function q(r,o,s){let n=x(s^813),l=530,c=[];for(let i=0;i<l;i++)c.push(n()*2*Math.PI,n(),n(),i%23===0?1:0);return g(r,"Salt spray and steam",h({count:l,attributes:{drop:[c,4]}}),o,`
    attribute vec4 drop;
    varying vec2 q;
    varying vec3 value;
    void main(){
      float a=drop.x,steam=drop.w,h=max(0.,age-.13*drop.y-.069*steam);
      vec2 dir=vec2(cos(a),sin(a));
      float wetness=wet(dir*.77);
      float r=.54+h*(1.11+1.96*drop.z);
      float y=h*(2.14+2.35*drop.y-4.1*h);
      float power=step(.02,y)*(1.-smoothstep(.49,1.19,h));
      float size=.004+.012*drop.z*drop.z;
      if(steam>.5){
        y=h*(.45+.53*drop.z);
        r=.29+drop.y*.58+h*.23;
        size=.23+h*.25;
        power=smoothstep(.03,.34,h)*(1.-smoothstep(.52,1.83,h))*.29;
      }
      vec2 edge=dir*r+momentum*h*(.42+.37*drop.y);
      vec4 eye=modelViewMatrix*vec4(edge.x,max(0.,y),edge.y,1.);
      eye.xy+=position.xy*vec2(1.,mix(1.48,.93,steam))*size*length(modelViewMatrix[0].xyz);
      q=position.xy;
      value=vec3(power*wetness,steam,a);
      gl_Position=projectionMatrix*eye;
    }`,`
    varying vec2 q;
    varying vec3 value;
    void main(){
      if(value.x<.006)discard;
      float d=length(q);
      vec3 col=vec3(.59,1.21,1.57)+hot*.42;
      float alpha=1.-smoothstep(.36,1.,d);
      if(value.y>.5){
        float n=noise(3.2*q+vec2(value.z,-age*1.66));
        float flow=noise(q*7.+2.*n+value.z);
        float cloud=.74*n+.26*flow;
        alpha=1.-smoothstep(.12,1.,d+.66*(.52-cloud));
        col=mix(vec3(.08,.14,.21),vec3(.83,.94,1.),cloud)+hot*(.54*exp(-age*2.7));
      }
      gl_FragColor=vec4(col,alpha*value.x*fade);
    }`,8)}function j(r,o,s,n,l,c,i,a){let e=new t.Group;e.name="Shoreline impact",e.position.set(l.x,.094,l.z),e.scale.setScalar(i),r.add(e);let m=k(o,s),f={age:d(0),offset:d(z(o)),fade:d(1),hot:d(a),momentum:d(c.normalize()),span:d(2*Math.PI/m.length)};M(e,f);let v=T(e,f,m,s),u=s?null:q(e,f,n);return(p,y)=>{e.visible=y>.001,v.visible=p>.012&&p<1.14,u&&(u.visible=p>0&&p<2.1),f.age.value=p,f.fade.value=y}}function A(r,o){let s=o.shore??0;if(s<=-1)return()=>{};let n=o.cine.hit*o.duration,[l,,c]=w(o,o.cine.hit-.01),i=j(r,s,o.lod>=2,o.seed,new t.Vector3,new t.Vector2(-l,-c),o.cine.radius*3.12,new t.Color(o.colors[1]));return a=>{let e=t.MathUtils.smoothstep(a/o.duration,.31,.52)*(1-t.MathUtils.smoothstep(a/o.duration,.91,1));i(a-n,e)}}function I(r,o,s,n){let{compact:l,shore:c=0}=o.config;if(c<=-1)return()=>{};let i=o.events.filter(f=>!f.index&&!f.groupWard);if(!i.length)return()=>{};let a=i[0],e=new t.Vector2(a.landing.x-a.origin.x,a.landing.z-a.origin.z),m=j(r,c,l,a.seed,a.landing,e,2.44*(.81+.19*o.config.force/100),n[1]);return f=>{let v=i.findLast(u=>u.launch<=f)??a;e.set(v.landing.x-v.origin.x,v.landing.z-v.origin.z).normalize(),m(f-v.strike,t.MathUtils.smoothstep(f,a.launch-.45,a.launch))}}var W=[`attribute float body;
  varying vec3 localPos,eyePos;
  varying float slot;
  void main(){
    slot=body;
    int i=int(body);
    vec3 pos=position;
    localPos=position;
    float lumps=sin(pos.x*8.+pos.z*6.)*cos(pos.y*5.)*.054+sin(8.*pos.y+body)*sin(pos.z*4.+pos.x*3.)*.076;
    lumps+=sin(pos.x*27.)*cos(pos.z*16.)*.027+sin(pos.z*47.)*cos(pos.y*32.)*.021;
    float radius=roots[i].w;
    float roll=clock*(1.042+body*.3)+body*12.;
    if(kind==3.)pos*=.94+.006*sin(roll*7.);
    else{
      pos*=1.+lumps+vec3(-.041,.09,.04);
      pos.yz=rot(.63*roll)*pos.yz;
      pos.xz=rot(.46*roll)*pos.xz;
      if(kind==1.)pos.y*=1.33;
      if(kind==7.){pos.xz*=.51;pos.y*=1.77;}
    }
    vec4 mv=modelViewMatrix*vec4(heads[i].xyz+pos*radius,1.);
    eyePos=mv.xyz;
    gl_Position=projectionMatrix*mv;
  }`,`varying vec3 localPos,eyePos;
  varying float slot;
  vec2 cells(vec2 p){
    vec2 base=floor(p),f=fract(p);
    float a=3.,b=3.,n=.0;
    for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){
      vec2 k=vec2(float(i),float(j)),r=base+k;
      float u=hash(r),v=hash(r+.43);
      vec2 q=k+vec2(.12+.76*u,.12+.76*v)-f;
      float d=dot(q,q);
      if(d<a){b=a;a=d;n=u;}else if(d<b)b=d;
    }
    return vec2(sqrt(b)-sqrt(a),n);
  }
  void main(){
    int i=int(slot+.2);
    if(heads[i].w<.012)discard;
    vec3 p=normalize(localPos);
    vec2 xy=(mat3(.7,.47,.2,-.25,1.,.63,.66,.47,-.6)*p).xy;
    vec2 uv=xy*3.21+vec2(p.z*p.y,p.x*p.z)*1.5+slot;
    float grain=cloud(uv*15.+seed);
    float waves=cloud(uv*2.17);
    vec2 shard=cells(uv+.22*waves+.12*cloud(uv*6.)+.041*grain);
    float vein=shard.x+.023*(grain-.5);
    float hot=.52+.3*sin(13.*shard.y+clock*2.12)+heat*.48;
    float outer=1.-smoothstep(.001,.027+hot*.072,vein);
    float core=1.-smoothstep(.0,.009+heat*.016,vein);
    vec3 n=normalize(cross(dFdx(eyePos),dFdy(eyePos)));
    float rim=1.-sat(dot(n,normalize(-eyePos)));
    float ice=sat(dot(n,normalize(vec3(-.74,-.61,-.3))));
    float shine=pow(sat(dot(n,normalize(vec3(-.6,.64,.42)))),8.);
    vec3 rgb=vec3(.046,.037,.037)*(.47+grain)*(.22+waves)*(.46+shard.y)*(.7+.4*n.x);
    rgb+=vec3(.13,.28,.54)*(shine+.44*rim*rim)*(.26+grain);
    rgb+=ink*(.38*outer+exp(-vein*6.)*.8)*hot+gold*(outer*outer*.81+core*2.)*hot*hot;
    rgb+=white*2.68*core*core*hot*hot;
    rgb+=mix(white,ink,.5)*pow(rim,2.)*(.65+heat*2.)+gold*ice*ice*(.31+heat*1.81);
    rgb*=.13+.41*smoothstep(.21,.76,waves)+.23*rim;
    if(kind==3.){
      rgb=ink*.024+mix(gold,white,rim)*pow(rim,4.)*2.;
      rgb+=gold*pow(.5+.5*sin(p.z*15.+waves*6.+clock),6.)*.047;
    }
    if(kind==1.)rgb+=gold*(shard.y*.77+.5*waves)+white*shine*1.83;
    if(kind==6.)rgb+=white*.74*pow(outer,4.);
    if(kind==7.)rgb+=gold*(heat*1.32+.54);
    gl_FragColor=vec4(grade(rgb),heads[i].w); FINAL
  }`],D=[`attribute vec2 form;
  varying vec4 param;
  varying float role;
  void main(){
    int i=int(form.x);
    float j=form.y;
    role=j;
    vec4 h=heads[i],root=roots[i];
    float u=uv.x,r=root.w,age=root.z;
    vec3 dir=normalize(tails[i].xyz);
    vec3 e=normalize(cross(dir,vec3(.0,.0,1.))),z=cross(dir,e);
    float brightness=h.w,offset=uv.y*2.-1.;
    float spin=j*2.399+form.x*12.7;
    vec3 pos=h.xyz;
    if(j<5.){
      // A detached bow shock and four rolling plasma sheets.
      float angle=uv.y*TAU;
      float trail=1.5+heat*(8.4+1.48*form.x);
      float body=(u*trail-1.07)*r;
      float cap=sqrt(max(.0,1.-min(body,.0)*min(body,.0)/(1.08*r*1.08*r)));
      float expansion=1.+u*(j*.16-.54)+.046*sin(8.*angle-14.*u+clock*3.);
      float radius=(1.03+j*.096)*r*expansion*cap;
      vec3 center=h.xyz-dir*body;
      center+=vec3(wind.x,0.,wind.y)*.035*u*u+.3*u*e*sin(clock*1.4+j+u*7.);
      float turn=angle+j*.38+u*.36;
      pos=center+radius*(e*cos(turn)+z*sin(turn));
      brightness*=.12+.78*heat;
      param=vec4(u,angle,brightness,j);
    }else if(j<8.){
      // Charged meridians, or cold accretion rings in the void school.
      float a=TAU*u+clock*.33+j*2.;
      float orbit=(kind==3.?1.55:1.42)+(j-5.)*.23;
      float gap=kind==6.?.083*sin(55.*a+sin(a*25.)+floor(clock*26.)):0.;
      float widen=kind==3.?.103:.036;
      vec3 q=vec3(cos(a),0.,sin(a))*(orbit+offset*widen+gap);
      q.yz=rot(kind==3.?.215:.67+.94*j)*q.yz;
      q.xy=rot(.37+.2*sin(clock)+.22*form.x)*q.xy;
      pos+=q*r;
      param=vec4(u,offset,brightness,a);
    }else{
      // Axial filaments. The same normal frame is used for curved and straight paths.
      float side=j-8.,rnd=hash(vec2(j,form.x));
      float a=spin+2.6*u+clock*.89;
      float drift=sin(14.*u-clock*3.7+j)*.11+sin(7.*u+j)*.21;
      float lengthScale=mix(1.38,(4.1+10.*rnd),heat);
      float radius=(1.12+u*(1.41*rnd-.95)+u*drift+.04*offset)*r;
      if(kind==6.)radius+=.083*sin(u*107.+j+floor(clock*28.))*sin(PI*u);
      pos+=-dir*r*(lengthScale*u-.36)+radius*(cos(a)*e+sin(a)*z);
      param=vec4(u,offset,brightness*(.1+.89*heat),rnd);
    }
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
  }`,`varying vec4 param;
  varying float role;
  void main(){
    float u=param.x,v=param.y,val=param.z;
    if(val<.015)discard;
    vec3 col;
    if(role<5.){
      float a=v+role,spiral=4.8*u-.74*clock+role;
      vec2 uv=vec2(cos(a),sin(a))*2.7+spiral*vec2(1.,-.7);
      float flow=cloud(uv*1.8+cloud(uv*.78+.23*clock));
      float channel=pow(.5+.5*cos(a*14.+flow*9.+u*4.),3.);
      float fuel=max(0.,flow*.94+.22*channel-u*.69);
      float lum=(.81+channel*.44)*pow(fuel,2.);
      float tip=1.-smoothstep(.0,.18,u);
      float wall=(.009+.31*lum+.018*tip)*(.46+.76*channel);
      val*=wall*(1.-smoothstep(.1,.99,u));
      col=ink*(.71+.72*channel)+gold*(1.5*lum+.44*tip)+white*(lum*lum+.78*tip*tip);
    }else if(role<8.){
      float l=.56+.44*sin(30.*param.w+clock*12.);
      val*=exp(-v*v*4.)*(.54+l);
      col=gold*.78+white*(.22+l*l);
    }else{
      val*=smoothstep(.23,.72,noise2(vec2(u*19.-clock*4.,param.w*21.)))*exp(-v*v*4.)*sat(sin(PI*u)*6.)*(1.-u)*(.27+.67*param.w);
      col=mix(white,gold,u*2.)+ink*.84+gold*1.31;
    }
    gl_FragColor=vec4(grade(col),val); FINAL
  }`];export{W as a,D as b,A as c,I as d};
