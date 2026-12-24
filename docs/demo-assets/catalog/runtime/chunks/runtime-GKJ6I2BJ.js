/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as ke}from"./chunk-JSIUWTRN.js";import"./chunk-BWYAJC7O.js";import"./chunk-CUZXXIUU.js";import"./chunk-T364L23R.js";import{a as be,c as xe,n as we}from"./chunk-WCF6RCN4.js";import{g as ge,h as ye}from"./chunk-K76UQU77.js";import"./chunk-RRLCB7T7.js";var K=e=>Math.max(0,Math.min(1,e));function le(e,l){let t=K((l-e.cine.launch)/(e.cine.hit-e.cine.launch));return t*(.65+.35*t)}function oe(e,l){let t=e.cine,z=l*t.turn+t.angle,$=Math.sin(Math.PI*l)*t.lateral;return[$*Math.cos(z),t.height*(1-l),$*Math.sin(z)]}function qe(e,l){return oe(e,le(e,l))}function ce(e,l){let{hit:t,wave:z}=e.cine;return 13.6*(1-Math.exp(-.72*Math.max(0,(l-t)/(z-t))))}function B(e,l,t){let z=K((t-e)/(l-e));return z*z*(3-2*z)}function ze(e,l,t,z=0,$=0){let i=l.cine,J=i.height,j=t/l.duration,V=le(l,j),[v,P,T]=l.colors,{sin:x,cos:R,PI:U,exp:Q,abs:X,max:ae,min:ie}=Math,I=2*U,[re,fe,p]=oe(l,V),y=ce(l,j),m=(j-i.hit)*l.duration,w=(j-i.echo)*l.duration,q=(c,r)=>B(c,r,j),u=q(0,.1)*(1-q(i.hit+.012,i.hit+.155)),G=q(.044,.17),_=q(i.launch*.43,i.launch-.022)*(1-q(i.launch,i.hit)),L=u*q(.072,i.launch*.57)*(1-q(i.hit-.08,i.hit+.083)),Y=i.form===4&&w>=0?Q(-w*3.7):0,ne=m<0?0:Q(-m*3.1),S=q(i.launch-.014,i.launch+.016)*(1-q(i.hit+.028,i.hit+.106))+Y,E=t*(i.school===7?-.51:.19)+.59*q(i.launch*.65,i.launch+.022),W=e.globalAlpha*(1-q(.84,.997))*(l.style==="natural"?.78:1),he=l.style==="toon"?1.68:l.style==="stylized"?1.22:1,Z=l.lod>1,se=i.order,A=c=>{let r=x(c*17.73+(l.seed??l.id)%311*.43)*8234.82;return r-Math.floor(r)};e.save(),e.lineWidth=.016,e.lineJoin="round",e.lineCap="round",e.globalCompositeOperation="lighter";let g=(c,r,o)=>{e.globalAlpha=K(r*W),e.strokeStyle=c,e.lineWidth=o*he,e.stroke()},ee=(c,r,o,a,n)=>{o<=0||n<=0||(e.beginPath(),e.arc(c,r,o,0,I),e.globalAlpha=K(n*W),e.fillStyle=a,e.fill())},D=(c,r,o,a,n)=>{if(n<.002||o<.001)return;let s=e.createRadialGradient(c,r,0,c,r,o);s.addColorStop(0,a),s.addColorStop(.21,a+"90"),s.addColorStop(.52,a+"36"),s.addColorStop(1,a+"00"),ee(c,r,o,s,n)},N=(c,r,o,a,n,s,h,d=0)=>{o<=0||s<=.001||(e.beginPath(),e.ellipse(c,r,o,o*a,d,0,I),g(n,s,h))},F=(c,r,o,a)=>{e.moveTo(c,r),e.lineTo(o,a)},me=(c,r,o,a,n=T)=>{D(c,r,o*1.32,v,a*.44),D(c,r,o,P,a*.66),D(c,r,o*.48,n,a*.89),i.school===3?(e.globalCompositeOperation="source-over",ee(c,r,o*.15,"#070419",a),e.globalCompositeOperation="lighter",N(c,r,o*.15,1,T,a,.022)):ee(c,r,o*.084,T,a),e.beginPath();for(let s=0;s<18;s++){let h=s*I/18+E,d=(.22+A(s)*.56)*o;F(c,r,c+d*R(h),r+d*x(h))}g(P,a*.18,.013*o),e.beginPath(),F(c-o,r,c+o,r),F(c,r-o*.61,c,r+o*.61),g(T,a*.61,o*.006),g(P,a*.11,o*.031),N(c,r,o*.36,.51,T,a*.73,.018,E*.46)};if(u>.002){e.save(),e.translate(0,J),e.scale(1,.77-.53*q(i.launch-.035,i.launch+.043));let c=.39+.61*q(0,.113);e.scale(c,c),D(0,0,5.75,v,u*.55);for(let o of[1.25,1.43,2.97,3.83,4.03,4.53,4.64])N(0,0,o,1,P,u*.94,.022),N(0,0,o,1,v,u*.37,.12);e.save(),e.rotate(E);for(let o=0;o<se;o++){e.rotate(I/se);let a=u*B(0,.075,j-.044*(o/se));e.beginPath();for(let n of[-1,1])if(e.moveTo(4.44,0),e.lineTo(4.82,n*.123),e.lineTo(5.43,0),e.moveTo(3.83,0),i.school===0||i.school===6)e.lineTo(1.15,n*.85),e.lineTo(3.47,n*.063),i.school===6&&e.rect(1.6,-.32,1.59,.64);else if(i.school===1||i.school===2){F(1.1,0,3.81,0);for(let s=0;s<3;s++)F(1.3+.67*s,0,2.15+.67*s,n*.76)}else e.bezierCurveTo(3.47,1.23*n,1.71,n*(.66+.23*(i.school%4)),1.28,0),e.quadraticCurveTo(2.42,-.19*n,3.19,.67*n);g(P,a,.024),g(v,a*.19,.093),N(3.43,0,.146,1,v,a,.054),ee(3.43,0,.071,T,a)}e.restore(),e.save(),e.rotate(-.65*E),e.beginPath();for(let o=0;o<80;o++){e.rotate(I/80);let a=A(o)<.52?1:-1;F(4.18,0,4.4,0),F(4.39,0,4.3,.076*a),F(4.29,.076*a,4.23,-.075*a),A(o+42)>.5&&F(4.18,0,4.26,.072*a)}g(T,u*G,.034),e.beginPath();for(let o=0;o<216;o++)e.rotate(I/216),F(4.69,0,o%5?4.78:4.86,0);g(v,u*.68,.037),e.restore();for(let o=0;o<se*(Z?1:2);o++){let a=A(o),n=I*o/(se*(Z?1:2))+E,s=0,h=0,d=M=>{let C=n-M*(3.46+a*1.5)-M*M*1.66,H=(1-M)*4.53+.03;s=H*R(C),h=H*x(C)},k=Z?24:60;e.beginPath();for(let M=0;M<=k;M++)d(M/k),e.lineTo(s,h);g(o%3?P:v,L*.52,.025),g(o%3?P:v,L*.095,.105);let f=(t*(.75+a*.17)+a*8)%1;d(f),D(s,h,.27,P,L),e.beginPath();for(let M=0;M<=10;M++)d(ae(0,f-M*.015)),e.lineTo(s,h);g(T,L*.72,.034)}let r=Math.max(22,Math.round((Z?105:340)*(l.density??1)));for(let o=0;o<r;o++){let a=A(o),n=A(o+47),s=(a+t*(.23+.46*n))%1,h=I*A(o+32)+E-s*s*4.9,d=(1-s)*(3.48+2.01*n);ee(d*R(h),d*x(h),.008+.025*n*n,o%3?T:v,L*x(s*U))}e.restore(),me(0,J,1.12+_*2.15,u*K(.16+.87*_+S))}if(V>0&&S>.001){let c=i.form===1?2:i.form===2?3:i.form===3?6:9;for(let r=-1;r<c;r++){let o=Z?35:85;e.beginPath();for(let a=0;a<=o;a++){let n=V*a/o,[s,h,d]=oe(l,n),k=I*r/c+15*n-4*t,f=.32+.38*x(U*n);i.form===1&&(k=U*r+n*U*1.72,f=1.81*x(U*n)+.03),i.form===2&&(k=I*r/3+n*21-3.2*t,f=1.42*x(U*n)+.08),i.form===3&&(k=I*r/6+t*.53,f=2.1-.43*x(U*n)),i.form===4&&(k+=3*x(n*13),f=.76*x(U*n)+.44*x(n*38.1-t*6.66)),r<0&&(f=0),e.lineTo(s+f*R(k),h-d*.094-f*.13*x(k))}r<0?(g(v,S*.16,1.3),g(P,S*.34,.68),g(P,S*.97,.31),g(T,S,.17)):(g(r%2?v:P,S*.47,.11),g(T,S*.52,.025))}me(re,fe-p*.094,1.97,S*(1-B(0,.12,m)))}if(m>=0){let c=1-B(.37,1.39,m);N(0,.19,y,.18,T,c,.054),N(0,.19,y,.18,v,c*.52,.31),N(0,.19,.94*y,.18,P,c*.71,.086),i.form===4&&w>0&&N(0,.19,11*w,.18,T,Y,.145),e.beginPath();for(let o=0;o<29;o++){let a=I*A(o+23),n=ie(y,2+A(o)*4);e.moveTo(0,.1);for(let s=1;s<=14;s++){let h=a+.29*(A(s+o*27)-.5);e.lineTo(n*s/14*R(h),.1+.19*n*s/14*x(h))}}g(P,.84,.019),g(v,.26,.079);let r=ae(32,Math.round((Z?193:615)*(l.density??1)));for(let o=0;o<r;o++){let a=I*A(o),n=A(o+71),s=A(o+94),h=m-.19*s;if(h<0)continue;let d=(.12+h/(1+.62*h))*(1.9+7.86*n),k=d*R(a)+z*.078*h*h,f=.14+h*(1.52+7.89*s-5.8*h)-.11*(d*x(a)+$*.08*h*h);f<0||(o%6===0?(e.beginPath(),e.ellipse(k,f,.043,.19,s*6+h*3,0,I),g(v,.64,.029)):(e.beginPath(),F(k,f,k+.21*n*R(a),f+.034*(1.52+7.8*s-11.6*h)),g(o%2?P:T,.73,.027)),o<31&&D(k,f,.51+h,P,c*.073))}if(i.school&&m<2.1)for(let o=0;o<15;o++){let a=I*o/15,n=A(o+17),s=A(o+233),h=m-.174*n;if(h<=0)continue;let d=B(.03,.46+s*.17,h),k=d*(1-B(.8+n*.49,2.1,h)),f=R(a),M=x(a)*.18,C=(1.87+s*4.68)*d;if(e.beginPath(),i.school===1){let H=(1.26+2.71*n)*f;e.moveTo(H-.37,2*M),e.lineTo(H+f*C*.46,C),e.lineTo(H+.37,2*M)}else if(i.school===2)for(let H=0;H<=16;H++){let ve=H/16;e.lineTo(f*(1.93+4.3*n)*(1-.68*ve)+A(o+H+Math.floor(t*16))-.5,ve*(2.5+5.22*s))}else if(i.school===3){if(!o){ee(0,2.52*d,2.77*d,"#070419",k);continue}N(0,2.52*d,(2.81+s*.99)*d,.22,P,k*.54,.047,.55*x(a*7+t*.6));continue}else i.school===4?(e.moveTo(f*.42,0),e.quadraticCurveTo(f*2.7,C*1.16,f*d*5.12,C*.43),e.quadraticCurveTo(f*2.7,C*.72,f*.42,0)):i.school===5?(e.moveTo(f*3.63-.43,M*3),e.lineTo(f*3.63-.43,C*.77),e.lineTo(f*3.63,C),e.lineTo(f*3.63+.43,C*.77),e.lineTo(f*3.63+.43,M*3)):i.school===6?(e.moveTo(f*1.22,0),e.quadraticCurveTo(f*3.3,C*1.3,f*(2.57+3.62*s),C*.39)):(e.moveTo(f*4.61-.76,2*M),e.quadraticCurveTo(f*3.2,C*.75,f*4.09,C*.49),e.lineTo(f*4.61+.76,2*M));g(v,k*.4,.26),g(P,k*.82,.089),g(T,k*.67,.016)}if(m<.98)for(let o=0;o<18;o++){let a=A(o)*I,n=A(36+o);e.beginPath();for(let s=0;s<=24;s++){let h=s/24,d=ie(1,m*1.88+.12)*h,k=d*(2.08+5.33*n)*R(a+.15*d*x(7*d+a)),f=(1-.84*n)*6.3*x(U*d)*(i.school===5?1.46:.93)+.2;e.lineTo(k,f)}g(P,c*.26,.086),g(T,c*.63,.022)}me(0,.35+B(0,.49,m),3.36+3.33*B(0,.35,m),K(ne*1.3+Y+.34*c)),D(0,.39,4.31,v,.44*Q(-m*.83))}e.restore()}import*as te from"three";var pe=`
uniform vec3 ink,amber,white;
uniform vec2 wind;
uniform vec3 head;
uniform float zt,p,school,form,orderNo,H,spin,charge,seal,thrust,flight,age,echo,front,burst,flow,opening,afterlight,seed,styleMode,grain;
uniform vec3 curve;
const float PI=3.14159265359,TAU=6.28318530718;
vec2 unit(float a){return vec2(cos(a),sin(a));}
${be}
float sq(float a){return a*a;}
${xe}
float noise2(vec2 a){
  vec2 i=floor(a),f=fract(a); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
float mist(vec2 q){
  float n=.5*noise2(q); q=mat2(1.71,-1.27,1.27,1.71)*q+3.1;
  n+=.25*noise2(q);q=mat2(1.1,-1.81,1.81,1.1)*q+6.3;
  n+=.15*noise2(q)+.1*noise2(q*2.35);
  return n;
}
vec3 path(float f){
  vec2 xz=unit(curve.z+f*curve.y)*sin(PI*f)*curve.x;
  return vec3(xz.x,H*(1.-f),xz.y);
}
vec3 grade(vec3 col){
  if(styleMode==1.)return mix(col,vec3(dot(col,vec3(.25,.65,.1))),.25)*.79;
  if(styleMode==2.)return col*1.14;
  if(styleMode==3.)return floor(col*5.+.42)/5.;
  return col;
}
`,O=`
  #include <colorspace_fragment>
`,Pe=`
  varying vec2 uv0;
  void main(){
    uv0=position.xy;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`;var Ue=`
  attribute vec4 organ;
  varying vec2 localUV;
  varying vec3 objectPoint;
  varying float opacity;
  varying float flank;
  void main(){
    float a=organ.x,q=organ.y,b=organ.z,k=organ.w;
    float d=age-.174*b;
    float t=smoothstep(.03,.46+q*.17,d);
    float pace=smoothstep(.13,1.34,d);
    float y=uv.y,x=uv.x*2.-1.,phi=uv.x*TAU;
    localUV=vec2(x,y);
    vec3 loc=vec3(0.);
    float vis=smoothstep(-.012,.11,d)*(1.-smoothstep(.8+b*.49,2.1,d));
    float reach=2.2+q*1.41;
    if(school==1.){
      // Prismatic stalagmites for the frost scripts.
      float radius=(.34+.44*b)*(1.-pow(y,4.))*(.84+.16*step(.22,y));
      float h=(1.87+q*4.68)*t;
      vec2 xz=unit(a)*(1.26+2.71*b+y*h*.46)+unit(phi+a)*radius*t;
      loc=vec3(xz.x,h*y-.13,xz.y);
    }else if(school==2.){
      // Each discharge forks several times with a short return stroke.
      float jitter=floor(zt*16.);
      float fork=hash(vec2(floor(y*17.),k+jitter))-.5;
      float radius=(1.93+4.3*b)*(1.-y*.68)+fork*(1.-y)*1.61;
      a+=.29*sin(7.*y+q*TAU)+.13*fork;
      vec2 xz=unit(a)*radius+unit(a+PI*.5)*x*(.027+.17*q);
      loc=vec3(xz.x,.06+y*(2.5+5.22*q),xz.y);
      vis*=pow(hash(vec2(jitter,k)),2.);
    }else if(school==3.){
      // Rotating accretion lanes around the dark core of an eclipse.
      if(k<.5){
        float rad=(1.18+1.89*t)*sin(y*PI);
        loc=vec3(rad*cos(phi),2.52*t+cos(y*PI)*(1.18+1.89*t),rad*sin(phi));
      }else{
        float theta=a+zt*2.7+TAU*y;
        float rad=(2.84+.94*q+.37*x*sin(PI*y))*t;
        float bank=.64*sin(a*7.+zt*.6);
        loc=vec3(rad*cos(theta),2.52*t+rad*bank*sin(theta),rad*cos(bank)*sin(theta));
      }
    }else if(school==4.){
      // Long translucent petals blossom sequentially and drift open.
      float bend=(.47+q*.43)*pace;
      float rad=(.57+3.33*y+1.2*y*y+1.21*b)*t;
      float broad=sin(y*PI)*(.55+.57*b)*(1.-.33*y);
      vec2 xz=unit(a)*rad+unit(a+PI*.5)*broad*x;
      float h=(.32+3.98*y+1.8*sin(y*PI)-3.4*y*y*bend)*(1.-.69*q);
      loc=vec3(xz.x,t*(h-.25*x*x*broad),xz.y);
    }else if(school==5.){
      // Lancet windows rise from the contact plane, then lose coherence.
      float radius=3.63+.38*floor(k/12.);
      float tx=(a+.24*x*(1.-pow(y,7.)));
      vec2 xz=unit(tx)*radius;
      loc=vec3(xz.x,.12+y*(3.28+2.83*b)*t,xz.y);
    }else if(school==6.){
      // Broad sheets of ejecta with a rough, rapidly collapsing lip.
      float width=(.34+.47*b)*sin(y*PI);
      float rad=1.22+t*y*(2.57+3.62*q);
      vec2 xz=unit(a)*rad+unit(a+PI*.5)*width*x;
      float h=(1.56+4.69*b)*sin(y*2.58)*t;
      loc=vec3(xz.x,max(.03,h*(1.-smoothstep(.4,1.03,d))),xz.y);
      vis*=1.-smoothstep(.63,1.13,d);
    }else{
      // A curling, continuous ring of translucent water with frothy ridges.
      float theta=a+.34*x;
      float curl=sin(y*PI-.27);
      float rad=1.8+3.16*pace+curl*(.74+.75*q);
      vec2 xz=unit(theta)*rad;
      float h=(1.23+1.6*b+.53*sin(theta*9.+zt*4.)+.39*cos(theta*12.-zt))*y*t;
      loc=vec3(xz.x,h*(1.-smoothstep(.47,1.47,d)),xz.y);
      vis*=1.-smoothstep(.84,1.5,d);
    }
    loc.xz+=wind*.02*pace*y;
    opacity=vis*afterlight;
    objectPoint=loc;
    flank=k;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(loc,1.);
  }`,Ve=`
  varying vec2 localUV;
  varying vec3 objectPoint;
  varying float opacity;
  varying float flank;
  void main(){
    vec3 n=normalize(cross(dFdx(objectPoint),dFdy(objectPoint))+vec3(.000001));
    float x=abs(localUV.x),y=localUV.y;
    float noise0=noise2(objectPoint.xy*4.7+objectPoint.zy*8.48);
    float vis=opacity;
    if(vis<.001)discard;
    vec3 col=amber;
    if(school==1.){
      float cuts=abs(fract(localUV.x*3.)-.5);
      float spec=pow(abs(dot(n,normalize(vec3(.39,.21,.93)))),7.);
      float facets=.19+.81*sq(n.y+n.x*.67);
      col=ink*(.16+.42*y)+amber*(.07+.52*facets)+white*(spec*.58+pow(2.*cuts,9.)*.72+noise0*.09);
      vis*=.19+.23*y;
    }else if(school==2.){
      col=ink+white*1.92*exp(-x*8.);
      vis*=(1.-x)*sin(y*PI)*1.46;
    }else if(school==3.){
      if(flank<.5){
        float rim=pow(1.-abs(n.z),2.);
        col=ink*(.11+.77*rim)+amber*rim+.04*white*noise0;
      }else{
        col=amber+white*.47;
        vis*=(1.-x)*sin(PI*y)*(.1+.44*noise0);
      }
    }else if(school==4.){
      float veins=pow(.5+.5*cos(y*72.-x*5.44),9.)*(1.-x);
      col=mix(ink,amber,y)+white*(.42*veins+.93*pow(x,17.)+.51*exp(-x*11.));
      vis*=.41+.38*x;
    }else if(school==5.){
      float arch=abs(length(vec2(x*.36,y-.58))-.37);
      float lattice=exp(-19.*abs(fract((x+y*4.)*2.)-.5));
      col=amber+white*(exp(-arch*157.)+pow(x,23.)+.17*lattice);
      vis*=.13+.56*pow(x,11.)+.57*exp(-arch*151.)+.15*lattice;
    }else if(school==6.){
      float lip=mist(localUV*vec2(2.,6.)-zt*.66);
      col=ink+amber*(.48+lip)+white*.39*sq(lip);
      vis*=smoothstep(.17,.56,lip+.28*(1.-x))*sin(y*PI)*.57;
    }else{
      float rim=pow(y,8.);
      float water=mist(localUV*vec2(3.2,1.77)-zt*1.3);
      col=ink*.34+amber*water+white*rim*(.23+1.36*noise0);
      vis*=(1.-sq(x))*(.29+.29*y);
    }
    gl_FragColor=vec4(grade(col),max(.0,vis));
    ${O}
  }`;function Te(e,l,t,z){let $=[0,17,31,11,18,12,23,15][l.school],i=t>=2?17:37,J=[0,6,2,48,8,11,6,17][l.school],j=new te.InstancedBufferGeometry().copy(new te.PlaneGeometry(1,1,J,i)),V=[];for(let v=0;v<$;v++)V.push(2*Math.PI*v/$,z(233+v),z(17+v),v);return j.instanceCount=$,j.setAttribute("organ",new te.InstancedBufferAttribute(new Float32Array(V),4)),e("Elemental recoil",j,Ue,Ve,5)}import*as b from"three";var Me=`
  varying vec2 uv0;
  float aa=.003;
  float line(float d,float w){return (1.-smoothstep(w,w+aa,abs(d)))*min(1.,(w+.003)*3./aa);}
  float seg(vec2 p,vec2 a,vec2 b){
    vec2 d=b-a;
    return length(p-a-d*sat(dot(p-a,d)/dot(d,d)));
  }
  float glyph(vec2 q,float k){
    vec2 a=vec2(0.,.115),b=vec2(0.,-.115),c=vec2(.082,.036);
    float d=seg(q,a,b);
    q.x*=mod(k,2.)<1.?-1.:1.;
    if(mod(k,4.)<2.) d=min(d,seg(q,a,c));
    else d=min(d,seg(q,c,vec2(-.063,.078)));
    if(mod(k,8.)<4.)d=min(d,seg(q,c,vec2(-.067,-.061)));
    else d=min(d,seg(q,vec2(.057,.055),b));
    if(k>7.)d=min(d,seg(q,b,vec2(-.071,-.034)));
    if(k>11.)d=min(d,seg(q,vec2(-.071,-.034),vec2(.042,.083)));
    return line(d,.011);
  }
  void main(){
    vec2 xy=uv0;
    float r=length(xy)+.0001, a=atan(xy.y,xy.x+.00001);
    aa=clamp(fwidth(r)*.82,.002,.07);
    if(r>5.85)discard;
    float k=orderNo;
    float d=a+spin;
    float w=(fract(d*k/TAU+.5)-.5)*TAU/k;
    vec2 arm=unit(w)*r;
    arm.y=abs(arm.y);
    float fade=smoothstep(.0,.082,p-.046*r/5.-.027*sin(d*3.))*seal;
    float wheel=0.,runes=0.,accents=0.,hot=.0;
    // The exposed extremities finish as lancet points with small satellite diamonds.
    vec2 tip=arm-vec2(4.79,0.);
    float diamond=abs(tip.x)*.31+tip.y;
    wheel+=line(diamond-.115,.015)+line(diamond-.062,.01);
    hot+=1.13*line(tip.y,.014)*smoothstep(4.43,4.87,r)*(1.-smoothstep(4.94,5.6,r));
    wheel+=line(r-4.64,.018)+line(r-4.53,.014)+line(r-4.03,.024)+line(r-3.93,.009);
    float marks=abs(fract((a-spin)*216./TAU)-.5);
    accents+=line(r-4.72,.048)*smoothstep(.2,.48,marks)*.7;
    wheel+=.8*line(r-3.83,.031)*step(.3,fract((a+spin*.57)*k*4./TAU));
    if(abs(r-4.289)<.226){
      float i=(a-spin*.65)*80./TAU;
      float index=floor(fract(floor(i)/80.)*80.+.1);
      runes=glyph(vec2((fract(i)-.5)*.338,(r-4.289)*.76),floor(16.*hash(vec2(index,seed))));
    }
    // A different architectural motif for each family.
    float inside=0.,motif=0.;
    vec2 tip0=vec2(3.83,0.);
    if(school==0.){
      // Long interlacing sun-spokes over a six-petal rosette.
      float q=length(arm-vec2(1.52,1.99));
      motif=line(q-2.27,.013)+.69*line(q-2.16,.007);
      inside+=line(seg(arm,tip0,vec2(1.15,.85)),.016)+.55*line(seg(arm,tip0,vec2(1.22,.71)),.007);
      accents+=line(length(arm-vec2(3.39,0.))-.16,.015);
      hot+=line(length(arm-vec2(3.39,0.)),.056);
    }else if(school==1.){
      motif=line(arm.y,.026)+line(arm.y-.11,.01);
      float y=abs(arm.x-arm.y*.87-2.15);
      inside=line(y,.026)+line(y-.32,.01)+line(arm.x-arm.y*.91-1.11,.018);
      accents+=line(abs(arm.x-3.)+.66*arm.y-.53,.022);
    }else if(school==2.){
      float x=arm.x-.24*sin(5.*arm.y)-.41*arm.y;
      motif=line(fract(x*.93)-.5,.015);
      inside=line(seg(arm,vec2(.08,.99),tip0),.04)+line(arm.y-.06,.011);
      hot+=line(x-2.-sin(zt*7.)*.2,.04);
    }else if(school==3.){
      float crescent=length(unit(d*k+r*1.68)*vec2(.09,.18)+vec2(r-2.62,0.));
      motif=line(crescent-.73,.014);
      inside=line(fract(arm.x*.67+arm.y*.77)-.5,.009)+line(r-2.07,.062);
      hot+=line(r-1.97,.018);
    }else if(school==4.){
      float leaf=length(arm-vec2(2.5,1.07));
      motif=line(leaf-1.69,.019)+line(leaf-1.45,.013);
      inside=line(length(arm-vec2(2.4,-1.01))-1.61,.028);
      accents+=line(arm.y,.012)*step(r,3.8);
    }else if(school==5.){
      float arch=length(arm-vec2(2.48,-.59));
      motif=line(arch-1.4,.032)+line(arch-1.28,.01);
      inside=line(arm.y-.37,.02)+line(length(arm-vec2(2.82,0.))-.38,.025);
      hot+=line(abs(arm.x-3.15)+arm.y-.22,.013);
    }else if(school==6.){
      motif=line(max(arm.y-.34,abs(arm.x-2.6)-.87),.017);
      inside=line(arm.y-.13,.014)+line(abs(arm.x-2.34)-.65,.025);
      hot+=line(arm.y,.048)*step(2.98,r)*step(r,3.56);
    }else{
      float wv=cos(k*d+3.7*r-zt);
      motif=line(r-2.43-.87*wv,.026)+line(r-2.56-.88*wv,.009);
      inside=line(r-3.07+.45*wv,.013)+line(r-1.95+.56*wv,.019);
      accents+=line(length(arm-vec2(3.18,.37))-.31,.018);
    }
    float mask=smoothstep(1.04,1.49,r)*(1.-smoothstep(3.77,3.94,r));
    float crossline=cos((fract((a-spin)*k/TAU)-.5)*TAU/k)*r;
    wheel+=line(r-1.25,.019)+line(r-1.42,.012)+line(r-2.97,.008)+mask*(.53*motif+.68*inside);
    accents+=mask*(.42*line(crossline-2.4,.016)+.68*line(crossline-3.43,.013));
    float draw=smoothstep(.4,.99,opening+.25*cos(a*3.));
    float sparkle=pow(.5+.5*cos(d*k),13.);
    accents+=draw*(line(r-4.57,.013)+line(r-3.61,.039)*sparkle);
    vec3 circuit=amber*(wheel*.62+hot*.43)+white*(runes*.8+hot*.61)+ink*(accents*2.16+.42*runes);
    vec3 aura=amber*(exp(-abs(r-4.58)*15.)*.26+exp(-abs(r-1.32)*7.)*.17);
    float halo=mist(xy*.8+unit(d*2.)*1.33-zt*.17);
    float swirl=pow(.5+.5*cos(17.*a+1.6*log(r)+zt*2.77),10.);
    vec3 fog=ink*(.16+.84*halo*halo+.43*swirl)*(.6+.22*charge)*(1.-smoothstep(3.82,5.48,r));
    vec3 col=grade(circuit*(1.04+.48*sparkle+.31*charge)+fog+aura)*fade;
    float vis=max(col.r,max(col.g,col.b));
    if(vis<.001)discard;
    float opacity=min(1.,vis*1.8);
    gl_FragColor=vec4(col/opacity,opacity);
    ${O}
  }`;var Ie=`
  attribute vec4 info;
  varying vec2 uv0;
  varying vec3 color;
  varying float alpha;
  varying float layer;
  vec3 place(float u,float kind,float i,float a,float q){
    if(kind==0.){
      float r=(1.-u)*4.53+.03, phi=a+spin-u*(3.46+q*1.5)-u*u*1.66;
      float amp=sin(PI*u);
      vec2 xz=unit(phi)*r;
      float y=H-amp*(.31+1.23*q)+.17*amp*sin(zt*4.+u*12.+a);
      return vec3(xz.x,y,xz.y);
    }
    if(kind==1.){
      float r=3.+q*1.81;
      float phi=a+u*TAU+spin*(i<2.?-1.:1.);
      float hang=sin(phi+zt*.77+a);
      vec2 xz=unit(phi)*r;
      return vec3(xz.x,H+((i<2.?-.85:.83)+.39*hang)*opening,xz.y);
    }
    if(kind==2.){
      float f=u*flight;
      vec3 center=path(f);
      vec2 offset=vec2(0.);
      if(i>.1){
        float spread=.24+.37*sq(sin(PI*f));
        float angle=a+f*(14.5+q*3.)-zt*4.;
        if(form==1.){angle=PI*mod(i,2.)+f*PI*1.72;spread=1.81*sin(PI*f)+.03;}
        if(form==2.){angle=TAU*mod(i,3.)/3.+f*21.-zt*3.2;spread=1.42*sin(PI*f)+.08;}
        if(form==3.){angle=TAU*mod(i,6.)/6.+zt*.53;spread=2.1-.43*sin(PI*f);}
        if(form==4.){angle+=3.*sin(f*13.);spread=.76*sin(PI*f)+.44*sin(f*38.1-zt*6.66);}
        if(school==2.)spread+=.26*grain*(noise2(vec2(f*34.,i+floor(zt*13.)))-.5);
        if(school==7.)spread+=.21*sin(29.*f-zt*5.);
        float shear=noise2(vec2(f*23.+zt*4.,i+seed))-.5;
        float tear=noise2(vec2(f*67.-zt*7.,q*16.))-.5;
        angle+=grain*(shear*.94+tear*.46);
        spread*=1.+grain*(shear*.78+tear*.29);
        offset=unit(angle)*spread;
      }
      return center+vec3(offset.x,0.,offset.y);
    }
    if(kind==3.){
      float angle=a+u*TAU;
      float radial=front*(.94+.08*q)+.16*sin(angle*11.+i+zt)+.07*sin(angle*28.-zt*6.);
      float y=.18+.49*q+.25*sin(angle*13.+i*3.);
      vec2 xz=unit(angle)*radial;
      return vec3(xz.x,y,xz.y);
    }
    float d=max(age,0.);
    float start=clamp(.65*d-.36,0.,1.),end=clamp(d*1.88+.12,0.,1.);
    float h=mix(start,end,u);
    float v=(school==5.||school==1.)?1.46:.93;
    float radius=h*(2.08+5.33*q);
    radius+=grain*(noise2(vec2(h*14.,a+zt))-.5)*.51;
    float y=(1.-.84*q)*3.76*sin(PI*h)*v+.2+.3*h*sin(a*7.+h*3.);
    vec2 xz=unit(a+.15*h*sin(7.*h+a))*radius;
    return vec3(xz.x,y,xz.y);
  }
  void main(){
    float u=uv.x,k=info.x,i=info.y,a=info.z,q=info.w;
    float width=0.;
    uv0=vec2(u,(uv.y-.5)*2.);
    layer=k;
    vec3 loc=place(u,k,i,a,q);
    vec3 pos=(modelViewMatrix*vec4(loc,1.)).xyz;
    vec3 diff=mat3(modelViewMatrix)*(place(u+.001,k,i,a,q)-loc);
    vec2 normal=vec2(-diff.y,diff.x)/max(.000001,length(diff.xy));
    color=amber;
    alpha=0.;
    if(k==0.){
      float packet=exp(-sq((u-fract(zt*(.75+q*.17)+q*8.))/.074));
      float ripple=pow(.5+.5*cos(u*21.-zt*16.+i*11.),4.);
      width=(.033+.043*ripple+.103*packet)*(.57+.74*charge)*(.56+.54*opening);
      color=mod(i,3.)<.1?ink*1.84:mix(amber,white,.19*packet);
      alpha=flow*sat(.19+ripple*.63+packet)*sin(PI*u)*.73;
    }else if(k==1.){
      width=.029+.024*q;
      color=i<2.?ink*1.6:amber;
      alpha=seal*opening*(.33+.46*sin(u*PI))*(.56+.4*cos(66.*u+zt*2.7));
    }else if(k==2.){
      float mainRay=1.-step(.5,i);
      width=(mainRay>.5?.388+.15*grain*noise2(vec2(u*5.,zt*12.)):.039+.111*q);
      if(form>0.&&i>.5)width*=1.22;
      if(form==3.&&i>.5)width*=1.5;
      if(mainRay>.5&&form==0.)width*=1.19;
      width*=(.64+.32*thrust+.27*burst)*(.69+.51*noise2(vec2(i+seed,u*34.-zt*9.)));
      color=mainRay>.5?amber:mix(ink*1.4,white,q*.66);
      alpha=thrust*(mainRay>.5?1.:.49+.46*q)*smoothstep(0.,.068,flight);
    }else if(k==3.){
      width=.021+.062*q;
      color=mod(i,2.)<.5?amber:ink*1.7;
      alpha=smoothstep(.04,.18,age)*(1.-smoothstep(.42,1.31,age))*(.39+.17*sin(a+u*84.+zt*7.));
    }else{
      width=(.021+.081*pow(q,3.))*max(.0,sin(u*PI));
      color=mix(amber,white,q*.51);
      alpha=smoothstep(0.,.053,age)*(1.-smoothstep(.12,1.,age))*(.56+.3*q);
    }
    if((k==2.&&flight<.0001)||(k==3.&&age<=.0)||(k==4.&&(age<=.0||age>=1.)))width=0.;
    pos.xy+=normal*width*uv0.y*length(modelViewMatrix[0].xyz);
    gl_Position=projectionMatrix*vec4(pos,1.);
  }`,Ae=`
  varying vec2 uv0;
  varying vec3 color;
  varying float alpha;
  varying float layer;
  void main(){
    if(alpha<.00001)discard;
    float d=abs(uv0.y);
    float thin=exp(-d*d*17.);
    float rim=exp(-sq((d-.55)/.12));
    float speck=1.+.53*noise2(uv0*vec2(144.,6.)-zt*12.);
    vec3 col=color*speck*(.85*thin+.22*rim+.37*(1.-d));
    col+=white*sq(thin)*.72;
    if(layer==2.)col*=.61+.28*noise2(vec2(uv0.x*86.-zt*18.,uv0.y*4.));
    if(layer>=3.)col*=smoothstep(.21,.72,noise2(uv0*vec2(47.,2.)-zt));
    gl_FragColor=vec4(grade(col),max(0.,alpha));
    ${O}
  }`;var je=`
  varying vec2 uv0;
  void main(){
    float r=length(uv0)+.0001;
    float theta=atan(uv0.y,uv0.x+.0001);
    float n=mist(uv0*1.3+seed),grit=noise2(uv0*13.+seed);
    float front0=r-front+.72*(n-.5);
    float pulse=exp(-abs(front0)*4.7)+.21*exp(-abs(front0)*1.36);
    float burn=exp(-.19*r)*(1.-smoothstep(front-.5,front+.14,r));
    float crevice=1.;
    float branches=1.;
    for(int j=0;j<2;j++){
      float k=float(j);
      float x=(theta+.43*k+.6*(n-.5)/(.5+r)+.027*sin(r*3.1+k))/(2.*PI)*(16.+k*13.);
      float split=abs(fract(x)-.5)*r;
      float gate=hash(vec2(floor(x),k+seed));
      crevice=min(crevice,split+smoothstep(.01,.53,r*.27-gate*1.84));
      branches=min(branches,abs(fract(x-.07*sin(8.*r))-.62)*r);
    }
    float lava=exp(-crevice*18.)*(.46+.85*grit)+exp(-branches*36.)*.4*step(.44,n);
    float rim=exp(-abs(r-2.32+(n-.44)*1.9)*5.);
    float rays=pow(.5+.5*sin(theta*orderNo*2.+n*1.8),6.);
    float smoke=mist(uv0*.77-zt*.66-.035*wind*age);
    float ripple=.37*exp(-abs(r-front*.81+n-.5)*7.);
    float earthshine=(.43+.4*rays)*exp(-r*.47)*(.34+.99*burst);
    vec3 col=ink*(.19+.45*rays)*burn+amber*(lava*2.08+.52*rim+earthshine)*burn;
    col+=(amber+white*.58)*(pulse+ripple)*(.24+1.23*smoke)*(1.-smoothstep(.54,1.5,age));
    col+=white*(.24*sq(lava)+.18*rim)*burn;
    if(form==4.)col+=(amber*1.3+white*.4)*exp(-abs(r-echo*11.+n*.34)*4.8)*step(.0,echo)*(1.-smoothstep(.4,1.27,echo));
    if(school==3.)col*=smoothstep(.6,2.1,r);
    float op=min(1.,max(max(col.x,col.y),col.z)*2.);
    if(op<.001)discard;
    gl_FragColor=vec4(grade(col)/op,afterlight*op);
    ${O}
  }`;var de=`
  attribute vec4 info;
  varying vec2 uv0;
  varying float type;
  varying vec3 color;
  varying float alpha;
  varying float spin0;
  void main(){
    float k=info.x,a=info.y,q=info.z,b=info.w;
    type=k;
    uv0=(uv-.5)*2.;
    vec3 loc=vec3(0.,H,0.);
    color=amber;
    alpha=0.;
    spin0=a;
    float turn=0.;
    vec2 extent=vec2(0.);
    if(k==0.){
      extent=vec2(1.14+charge*2.37+.11*sin(zt*12.));
      alpha=seal*sat(.13+.86*charge+thrust);
    }else if(k==1.){
      loc=head;
      extent=vec2(2.23,2.4);
      alpha=thrust*smoothstep(.0,.04,flight)*(1.-smoothstep(.0,.12,age));
    }else if(k==2.||k==3.){
      float tt=k==2.?age:echo;
      loc.y=.22+.72*smoothstep(.0,.19,tt);
      extent=vec2(8.67,7.44)*(.35+.91*smoothstep(.0,.41,tt));
      if(k==3.)extent*=.77;
      alpha=.49*step(0.,tt)*(1.-smoothstep(.03,.91,tt));
    }else if(k==4.){
      // Dust coalescing among the engraved rings.
      float u=fract(q+zt*(.23+.46*b));
      float phase=a+spin-4.9*u*u;
      float r=(1.-u)*(3.48+2.01*b);
      vec2 flat0=unit(phase)*r;
      loc=vec3(flat0.x,H-(.12+q)*sin(u*PI)*1.79+.14*sin(a),flat0.y);
      alpha=flow*sin(u*PI);
      extent=vec2(.029+.071*b*b);
      color=mod(a,2.)<.6?ink*1.94:white;
    }else if(k==5.){
      float u=fract(q+zt*(.82+.58*b));
      loc=path(flight*u);
      vec2 xz=unit(a+zt)*(.43+.82*b);
      loc.xz+=xz;
      alpha=thrust*sin(u*PI);
      extent=vec2(.013+.034*b,.044+.44*q);
      color=q<.42?ink*1.91:white;
    }else{
      float d=max(.0,age-.17*sq(b));
      float speed=1.89+q*7.9;
      float up=1.53+7.86*b;
      float radius=(.12+d/(1.+.62*d))*speed;
      if(school==1.)up*=1.24;
      if(school==4.)radius*=.81;
      if(school==5.){up*=1.41;radius*=.71;}
      if(school==7.)radius*=1.29;
      float g=school==4.?3.7:5.82;
      float altitude=.14+d*(up-g*d);
      vec2 xz=radius*unit(a)+wind*.078*d*d;
      loc=vec3(xz.x,altitude,xz.y);
      float op=step(.0,age-.17*sq(b))*smoothstep(-.01,.26,altitude)*afterlight;
      if(k==6.){
        extent=vec2(.01+.043*sq(b),.088+.38*sq(q))*(1.-smoothstep(.15,.64,d)*.78);
        color=b>.24?mix(amber,white,.6*b):ink*2.;
        vec3 velocity=mat3(modelViewMatrix)*vec3(cos(a)*speed,up-2.*g*d,sin(a)*speed);
        turn=-atan(velocity.x,velocity.y+.00001);
        alpha=op;
      }else if(k==7.){
        extent=vec2(.028+.131*q,.074+.276*b);
        if(school==1.)extent.y*=1.64;
        turn=a+7.4*d*q;
        color=mix(amber,ink,b);
        alpha=op;
      }else{
        float d0=max(.0,age-q*.18);
        float radius0=front*(.3+.64*q);
        if(k==9.)radius0*=.26;
        vec2 plume=unit(a)*radius0+wind*.098*d0*d0;
        loc=vec3(plume.x,.12+(.12+1.82*b)*d0,plume.y);
        float ext=.21+smoothstep(.0,1.1,d0)*(1.08+q*1.92);
        extent=vec2(ext,ext*(.62+q*.5));
        if(k==9.){loc.y+=1.36*d0;extent.y*=1.46;}
        turn=a+d0*.37;
        alpha=smoothstep(.0,.21,d0)*(1.-smoothstep(.49,2.52,d0))*.58*afterlight;
        color=mix(ink,amber,q);
      }
    }
    vec4 mv=modelViewMatrix*vec4(loc,1.);
    float c=cos(turn),s=sin(turn);
    mv.xy+=mat2(c,s,-s,c)*(uv0*extent)*length(modelViewMatrix[0].xyz);
    gl_Position=projectionMatrix*mv;
  }`,ue=`
  varying vec2 uv0;
  varying float type;
  varying vec3 color;
  varying float alpha;
  varying float spin0;
  void main(){
    if(alpha<.001)discard;
    vec2 q=uv0;
    float r=length(q);
    if(r>1.)discard;
    float a=atan(q.y,q.x+.00001);
    vec3 col=color;
    float op=alpha;
    if(type<1.5){
      float n=mist(q*4.44+unit(3.*a+zt*2.)*.46-zt);
      float rays=pow(max(.0,cos(14.*a+spin)),9.)*(1.-r);
      float edge=r-.118-.064*(n-.5);
      float corona=exp(-abs(edge)*23.);
      float orb=smoothstep(.0,.03,-edge);
      float streak=exp(-abs(q.y)*131.)*pow(1.-abs(q.x),2.)+.5*exp(-abs(q.x)*111.)*sq(1.-abs(q.y));
      float arch=abs(length(q*vec2(.81,1.91))-.293+.061*sin(2.*a+zt*4.5));
      float trace=exp(-arch*128.);
      col=(.03+.56*n)*(amber+ink)*exp(-r*4.74)*1.71;
      col+=white*(.39*trace+1.34*streak+.81*corona);
      col+=amber*(.77*corona+.54*rays*n+.6*trace)+ink*.28*streak;
      col+=ink*exp(-abs(r-.22+.11*(n-.5))*47.)*(.44+.91*n);
      col+=orb*(white*2.1+amber);
      if(school==3.)col*=smoothstep(.12,.18,r);
      if(type==1.)col+=white*(.37*exp(-abs(q.x)*33.))+.26*ink*exp(-abs(r-.41)*41.);
      op*=1.-smoothstep(.68,1.,r);
    }else if(type<3.5){
      float d=type==2.?age:echo;
      float n=mist(q*4.31+unit(3.*a+1.)*.61-d*1.3);
      float flames=mist(q*8.01+2.31*n+unit(a)*2.-d*3.);
      float f=sat((.51+n*.61+flames*.41)*(.82-r)*1.38);
      float spikes=pow(.5+.5*cos(orderNo*2.*a+.67*sin(a*7.)),12.)*sq(1.-r);
      float streak=exp(-abs(q.y)*96.)*(1.-r);
      float t0=1.-smoothstep(.03,.76,d);
      float edge=.19+.42*sat(d*1.2);
      float crown=exp(-abs(r-edge+.21*(flames-.5))*21.);
      col=(ink*.35+amber*.82)*f*f*flames*1.12;
      col+=white*(t0*t0*pow(f,4.)*1.44+1.06*streak+.27*crown*flames);
      col+=amber*(1.94*spikes+streak+crown)*flames;
      if(school==3.)col*=smoothstep(.13,.41,r+.12*n);
      op*=1.-smoothstep(.54,.91,r);
    }else if(type==4.){
      float pin=exp(-min(abs(q.x),abs(q.y))*11.)*(1.-r);
      op*=1.64*exp(-sq(r)*12.)+.73*pin;
    }else if(type==7.){
      vec2 v=abs(q);
      float facet=.67*v.y+v.x;
      if(facet>.66)discard;
      op*=.84;
      col*=.12+.46*step(.0,q.x+q.y*.21)+.53*exp(-abs(facet-.66)*15.);
      col+=.61*white*exp(-abs(facet-.66)*54.);
    }else if(type>7.){
      float n=mist(q*2.3+spin0-zt*.51);
      float s=mist(q*4.67-zt*.34+2.86*n);
      op*=smoothstep(.17,.61,s-.27*r)*(1.-smoothstep(.23,.94,r));
      col=mix(vec3(.019,.024,.044),color*.28,.29+.7*burst)+white*sq(s)*(.06+.31*burst);
    }else{
      op*=exp(-sq(q.x)*6.)*(1.-r)*1.61;
      col+=.66*white*exp(-sq(q.x)*26.);
    }
    gl_FragColor=vec4(grade(col),op);
    ${O}
  }`;function Ce(e,l){let t=l.cine,z=l.lod|0,$=[160,112,72,48][z],i=["zt","p","spin","charge","seal","thrust","flight","age","echo","front","burst","flow","opening","afterlight"],J={ink:new b.Color(l.colors[0]),amber:new b.Color(l.colors[1]),white:new b.Color(l.colors[2]),H:t.height,orderNo:t.order,school:t.school,form:t.form,curve:new b.Vector3(t.lateral,t.turn,t.angle),styleMode:{natural:1,stylized:2,toon:3}[l.style]||0,head:new b.Vector3,wind:new b.Vector2,seed:(l.seed??l.id)%311,grain:l.turbulence??1};for(let p of i)J[p]=0;let j=Object.fromEntries(Object.entries(J).map(([p,y])=>[p,{value:y}]));function V(p,y,m,w,q,u=!1){let G=we({uniforms:j,side:b.DoubleSide,transparent:!0,forceSinglePass:!0,depthWrite:!1,blending:u?b.NormalBlending:b.AdditiveBlending,colorspace:!1,vertex:pe+m,fragment:pe+w}),_=new b.Mesh(y,G);return _.name="Judgment / "+p,_.renderOrder=q,_.frustumCulled=!1,e.add(_),_}function v(p,y,m,w,q){let u=V(p,new b.PlaneGeometry(y,y),Pe,w,q);return u.position.y=m,u.rotation.x=Math.PI/2,u}let P=v("Inscription",11.84,t.height,Me,2),T=v("Shock and faults",30,.096,je,3);function x(p,y=1){let m=new b.InstancedBufferGeometry().copy(new b.PlaneGeometry(1,1,y,1));return m.instanceCount=p.length/4,m.setAttribute("info",new b.InstancedBufferAttribute(new Float32Array(p),4)),m}let R=[],U=[],Q=[],X=p=>{let y=Math.sin(p*17.73+J.seed*.43)*8234.82;return y-Math.floor(y)},ae=Math.PI*2;for(let[p,y]of[t.order*(z>1?1:2),4,z>1?7:13,z>1?2:5,z>1?12:28].entries())for(let m=0;m<y;m++)R.push(p,m,ae*m/y,X(m+43*p));V("Threads, lance and shock",x(R,$),Ie,Ae,6);let ie=Math.min(1.6,Math.max(.15,l.density??1));for(let[p,y]of[1,1,1,t.form===4?1:0,590,160,590,164,43,21].entries()){let m=p<4?y:p<8?Math.ceil(y*ie):Math.ceil(y*Math.min(1,ie));for(let w=0;w<m;w++)(p>=8?U:Q).push(p,ae*X(w+p*671),X(w+73*p+7),X(w+557*p))}let I=ke(e,l,!0),re=t.school>0?Te(V,t,z,X):null,fe=V("Pressure dust",x(U),de,ue,4,!0);return V("Radiant core and ejecta",x(Q),de,ue,7),(p,y=0,m=0)=>{let w=p/l.duration,q=le(l,w),u=(W,he)=>B(W,he,w),G=(w-t.hit)*l.duration,_=(w-t.echo)*l.duration;I(G,w);let L=G<0?0:Math.exp(-G*3.1),Y=t.form===4&&_>0?Math.exp(-_*3.7):0,ne=u(0,.085)*(1-u(t.hit+.012,t.hit+.155)),S=1-u(.84,.997),E={zt:p,p:w,age:G,echo:_,seal:ne,afterlight:S,flight:q,front:ce(l,w),burst:L+Y,spin:p*(t.school===7?-.51:.19)+.59*u(t.launch*.65,t.launch+.022),flow:ne*u(.072,t.launch*.57)*(1-u(t.hit-.08,t.hit+.083)),opening:u(.045,.19),charge:u(t.launch*.43,t.launch-.022)*(1-u(t.launch,t.hit)),thrust:u(t.launch-.014,t.launch+.016)*(1-u(t.hit+.028,t.hit+.106))+Y};for(let W of i)j[W].value=E[W];j.head.value.fromArray(oe(l,q)),j.wind.value.set(y,m),P.visible=ne>.002,T.visible=G>=0&&S>0,fe.visible=T.visible,re&&(re.visible=T.visible&&G<2.31)}}var co=ye({key:"judgment",kinds:[ge({kind:"judgment",render:Ce,flat:ze,camera:{head:qe}})]});export{co as default};
