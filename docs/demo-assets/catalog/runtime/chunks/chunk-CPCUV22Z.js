/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{n as U}from"./chunk-WCF6RCN4.js";import*as e from"three";function j(x,o){let p=(o.impactX||0)*2,y=2.73+(o.impactY||0)*2,r=new e.Vector3(p,y,Number.isFinite(o.impactZ)?o.impactZ:0),s=new e.Vector3(0,0,1);if(!["impact","break"].includes(o.shieldMode))return{p:r,n:s};let t=new e.Vector3,n=new e.Triangle,u=x.attributes.position,f=x.index.array,m=new e.Ray(new e.Vector3(p,y,11),new e.Vector3(0,0,-1)),g=Number.isFinite(o.impactZ),v=1/0,i=-1/0,a=r.clone();for(let c=0;c<f.length;c+=3)if(n.a.fromBufferAttribute(u,f[c]),n.b.fromBufferAttribute(u,f[c+1]),n.c.fromBufferAttribute(u,f[c+2]),!g&&m.intersectTriangle(n.a,n.b,n.c,!1,t))t.z>i&&(a.copy(t),i=t.z,n.getNormal(s));else if(i===-1/0){n.closestPointToPoint(r,t);let d=t.distanceToSquared(r);d<v&&(a.copy(t),v=d,n.getNormal(s))}return s.lengthSq()<.1&&s.set(0,0,1),s.dot(new e.Vector3(a.x,a.y-2.2,a.z*1.8))<0&&s.negate(),!g&&s.z<0&&s.negate(),{p:a,n:s}}var h=`
  uniform float seconds,span,reach,stamp;
  uniform vec3 ink,middle,pearl;
  uniform vec2 gust;
  varying vec4 settings;
  varying vec3 posView,localCoord;
  float noise1(float x){return fract(sin(x*1.39+stamp)*313.26);}
  float cap(float x){return clamp(x,0.,1.);}
  const float TAU=6.28318530718;
`,B=`
  attribute vec4 originTime,axisPower;
  attribute float order;
  vec3 axisX(vec3 n){
    return normalize(cross(abs(n.y)>.96?vec3(1.,0.,0.):vec3(0.,1.,0.),n));
  }
  void submit(vec3 world){
    posView=(modelViewMatrix*vec4(world,1.)).xyz;
    gl_Position=projectionMatrix*vec4(posView,1.);
  }
`,W=h+B+`
  void main(){
    float t=seconds-originTime.w;
    float x=noise1(order),y=noise1(order+9.3),z=noise1(order*3.4+45.7);
    float power=axisPower.w,age=t-.124*y*y;
    float life=.5+.68*y+.28*min(1.59,power);
    if(age<0.||age>life){gl_Position=vec4(0.,0.,-2.,1.);return;}
    vec3 n=axisPower.xyz,u=axisX(n),v=cross(n,u);
    float turn=TAU*x;
    vec3 ray=u*cos(turn)+v*sin(turn);
    float arc=1.38*z-.46;
    vec3 direction=normalize(ray+n*arc);
    float force=(1.1+4.4*y)*pow(power,.69);
    vec3 speed=direction*force;
    speed.y+=.88;
    float flight=1.-exp(-2.16*age);
    vec3 center=originTime.xyz+speed*(flight*.76)*reach;
    center.xz+=gust*.077*age*age;
    center.y-=3.78*age*age;
    float opacity=smoothstep(.0,.034,age)*(1.-smoothstep(.41,1.,age/life));
    opacity*=smoothstep(.03,.24,center.y)*(1.-smoothstep(.936,1.,seconds/span));
    float size=(.016+.103*z*z)*(.59+.45*power)*sqrt(opacity);
    float a=turn+age*(z*8.-4.);
    vec3 W=normalize(direction+.38*cos(a*3.)*n);
    vec3 U=axisX(W),V=cross(W,U);
    vec2 foot=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy*vec2(.91,.42);
    vec3 loc=W*(position.z*2.35)+U*foot.x+V*foot.y;
    localCoord=position;
    settings=vec4(opacity,age,x,y);
    submit(center+loc*size);
  }
`,X=h+`
  void main(){
    vec3 n=normalize(cross(dFdx(posView),dFdy(posView))+vec3(.000001));
    vec3 eye=normalize(-posView);
    float fres=pow(max(0.,1.-abs(dot(n,eye))),2.);
    float shine=pow(abs(dot(normalize(eye+vec3(-.31,.86,.54)),n)),21.);
    float seam=exp(-19.*min(abs(localCoord.x),abs(localCoord.y)));
    float core=exp(-settings.y*4.6);
    vec3 base=mix(ink,middle,.16+.52*abs(n.y)+.24*settings.w);
    vec3 c=base*(.58+1.3*fres)+pearl*(core*.83+.27*seam+shine*2.81);
    gl_FragColor=vec4(c,settings.x*.92);
  }
`,_=h+B+`
  void main(){
    float t=seconds-originTime.w;
    float power=axisPower.w;
    float u=cap(t/(.57+.32*power));
    if(u<=0.||u>=1.){gl_Position=vec4(-2.,-2.,0.,1.);return;}
    vec3 n=axisPower.xyz,U=axisX(n),V=cross(n,U);
    float a=(1.-exp(-u*3.8))*reach;
    float front=(.94+1.52*power)*a;
    float warp=sin(dot(position,vec3(4.,12.,7.))+order-4.*u);
    warp+=.57*sin(dot(position,vec3(12.,-7.,15.))+2.*u+order);
    warp+=.27*cos(29.*position.y+12.*position.z-3.*u);
    vec3 d=U*position.x+V*position.y+n*position.z*.69;
    vec3 at=originTime.xyz+(d*(1.+warp*.066*u)+n*.16)*front;
    at.xz+=gust*.046*u*u;
    localCoord=position;
    settings=vec4(u,power,warp,smoothstep(.0,.14,at.y));
    submit(at);
  }
`,q=h+`
  void main(){
    float t=settings.x;
    vec3 n=normalize(cross(dFdx(posView),dFdy(posView))+vec3(.00001));
    float shell=1.-abs(dot(normalize(-posView),n));
    float thickness=smoothstep(.08,.99,shell);
    float folds=sin(18.*localCoord.z+settings.z*1.47+t*7.)*.5+.5;
    float lobe=exp(-abs(localCoord.z-.07-.055*settings.z)*13.);
    float spark=pow(folds,6.)*thickness;
    float scattering=.21*shell+.34*lobe+.43*thickness+spark*.55;
    float life=smoothstep(.0,.052,t)*(1.-smoothstep(.11,.96,t));
    float exposure=settings.y*life*settings.w*(1.-smoothstep(.936,1.,seconds/span));
    vec3 col=mix(ink,middle,.47+.41*folds)+pearl*(.32*spark+.76*lobe+.26*thickness);
    gl_FragColor=vec4(col,cap(scattering*exposure*.73));
  }
`;function G(x,o,p,y){let r=o.quality==="eco"?3:o.lod|0;if(!p.length)return()=>{};let s=e.MathUtils.clamp(o.spall??1,0,2)*(o.density??1)*[1,.74,.46,.24][r],t=i=>({value:i}),[n,u,f]=o.colors.map(i=>t(new e.Color(i))),m={...y,seconds:t(0),stamp:t((o.seed??o.id)%101*.013),gust:t(new e.Vector2),span:t(o.duration),reach:t(o.shockRadius??1),ink:n,middle:u,pearl:f},g=[];function v(i,a,c,d,l){let C=[],P=[],z=[],M=0;for(let{point:T,n:V,at:k,power:F}of p){let N=l?1:Math.round((18+51*F)*s);for(let A=0;A<N;A++)C.push(...T,k*o.duration),P.push(...V,F),z.push(M++)}let b=new e.InstancedBufferGeometry().copy(a);a.dispose(),b.instanceCount=z.length;for(let[T,V,k]of[["originTime",C,4],["axisPower",P,4],["order",z,1]])b.setAttribute(T,new e.InstancedBufferAttribute(new Float32Array(V),k));let I=U({uniforms:m,transparent:!0,side:e.DoubleSide,forceSinglePass:!0,depthWrite:!1,blending:l?e.AdditiveBlending:e.NormalBlending,vertex:c,fragment:d}),w=new e.Mesh(b,I);w.frustumCulled=!1,w.name=i,w.renderOrder=l?6:7,x.add(w),g.push(w)}return r<3&&v("Compression shell",new e.SphereGeometry(1,[48,32,20][r],[28,20,12][r]),_,q,!0),s>0&&v("Refractive spall",new e.OctahedronGeometry(1),W,X,!1),(i,a,c)=>{let d=p.some(l=>i>=l.at*o.duration&&i<l.at*o.duration+1.86);for(let l of g)l.visible=d;m.seconds.value=i,m.gust.value.set(a,c)}}export{j as a,G as b};
