/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{b as he,d as ee,e as ce,f as ie,h as Ye,i as fe,j as pe,k as Se}from"./chunk-HI4QOPLZ.js";import{b as Ve}from"./chunk-CPCUV22Z.js";import"./chunk-TBNQO6U6.js";import"./chunk-EL3PWCDF.js";import"./chunk-OTWDEXDG.js";import"./chunk-LBMHEBDW.js";import"./chunk-2ITEJF5K.js";import{a as re,b as K,c as ke,d as oe}from"./chunk-ZEGKRK7M.js";import"./chunk-VVG4VRWQ.js";import"./chunk-NLYQLGHP.js";import"./chunk-YVU2IX5J.js";import"./chunk-ZBQNLAUZ.js";import"./chunk-BEZRHZ2I.js";import"./chunk-F7GTHP3D.js";import"./chunk-2GDVODZW.js";import"./chunk-FYYWSUXQ.js";import"./chunk-FBKD4EDO.js";import"./chunk-2YMK3GJC.js";import"./chunk-CKBNM3XB.js";import"./chunk-DZSJHDOV.js";import"./chunk-FVI5VHSV.js";import"./chunk-T43EHL4N.js";import"./chunk-MX7VL4MH.js";import"./chunk-J43MLQ6V.js";import"./chunk-XWNEEBJH.js";import"./chunk-CFP5CYJC.js";import"./chunk-WH566JCZ.js";import"./chunk-ATRET4PC.js";import"./chunk-GFIE3HWI.js";import"./chunk-UFSLZ3BX.js";import"./chunk-ND7VJBCE.js";import"./chunk-EBVVJZJG.js";import"./chunk-EXPUXHHD.js";import"./chunk-IYWVHLT3.js";import{a as Te,b as Me,g as Pe,n as Xe}from"./chunk-WCF6RCN4.js";import"./chunk-OY7DGLOJ.js";import"./chunk-ZRFPKG5E.js";import"./chunk-5DBFDVHM.js";import{g as be,h as ze}from"./chunk-K76UQU77.js";import"./chunk-Q5ZUWJQK.js";import"./chunk-RRLCB7T7.js";var{PI:se,sin:L,cos:$,sqrt:de,exp:Ae,abs:ge,floor:je,max:Ce,min:Be}=Math,ae=se*2,ve=new Map;function Re(e,o,b,k=0,B=0){ve.has(o.variant)||ve.set(o.variant,oe(o.variant));let{paths:V,nodes:T,hits:N,cine:S}=ve.get(o.variant),[D,M,u]=o.colors,_=b/o.duration,W=e.globalAlpha,A=a=>{let s=L(a*31.618+(o.seed??o.id)*.033)*8921.207;return s-je(s)},j=([a,s,t])=>[a-.08*t,s-.153*t],H=o.lod<2?1:.56,E=Be(1.6,o.density??1)*H,G=a=>{e.globalAlpha=re(a)*W},d=(a,s,t=1)=>{e.lineWidth=s,e.strokeStyle=a,G(t),e.stroke()},C=(a,s=1)=>{e.fillStyle=a,G(s),e.fill()},I=(a,s,t,i=0,n=ae)=>{e.beginPath(),e.arc(a,s,t,i,n)},Z=(a,s,t,i,n)=>{I(a,s,t),C(i,n)},h=(a,s,t,i,n)=>{let v=e.createRadialGradient(a,s,0,a,s,t);v.addColorStop(0,i),v.addColorStop(.24,i+"85"),v.addColorStop(.57,i+"21"),v.addColorStop(1,i+"00"),G(n),e.fillStyle=v,e.fillRect(a-t,s-t,2*t,2*t)},l=(a,s,t,i)=>{e.moveTo(a,s),e.lineTo(t,i)},f=(a,s,t,i,n)=>{e.beginPath();for(let v=0;v<i;v++)e.lineTo(a+t*$(n+v*ae/i),s+t*L(n+v*ae/i));e.closePath()},y=(a,s,t,i,n)=>{h(a,s,t*1.98,i,n*.84),h(a,s,t*.54,u,n),e.beginPath(),l(a-t,s,a+t,s),l(a,s-t*.64,a,s+t*.64),d(u,.022,n*.66),Z(a,s,t*.123,"#ffffff",n)};e.save(),e.globalCompositeOperation="lighter";for(let[a,{kind:s,o:t,r:i,tilt:n,mode:v}]of T.entries()){let[R,O]=j(t),q=.014+a*.009,r=N.filter(p=>Math.hypot(p.o[0]-t[0],p.o[1]-t[1],p.o[2]-t[2])<(s==="wall"?2.36:.73)),x=v&&r.length?r.at(-1).at:S.hit+.122,c=K(_,q,q+.081)*(1-K(_,x,x+.155));if(c<.001)continue;if(e.save(),e.translate(R,O),s==="cannon"){e.rotate(n);for(let p=0;p<8;p++){let m=i*(.84+.23*L(p*.7)),P=i*.76*$(b*2.7+p*ae/8);e.beginPath(),e.moveTo(-m,P),e.lineTo(-m*.27,P+.08),e.lineTo(m*.67,P),e.lineTo(-m*.64,P-.08),e.closePath(),C("#795335",c*.79),d(u,.014,c*.81)}}let Y=s==="cannon"?.43:$(n);e.scale(i*Y,s==="mine"?i*.27:i);let z=s==="wall",U=z?"#5adfff":M;e.globalCompositeOperation="source-over",Z(0,0,.98,D,c*.48),e.globalCompositeOperation="lighter",h(0,0,1.43,U,c*(z?.28:.67)),I(0,0,1),d(U,.069,.57*c),d(u,.012,c);for(let p=0;p<4;p++){let m=p*se*.5+(z?0:b*.61);I(0,0,.892,m,m+1.33),d(U,.042,c)}e.beginPath();for(let p=0;p<60;p++){let m=p*ae/60+(z?0:-.33*b),P=p%5===0?.8:.91;l(.986*$(m),.986*L(m),P*$(m),P*L(m))}if(d(u,.017,c*.81),z){let m=.092*de(3);for(let P=-6;P<=6;P++)for(let J=-7;J<=7;J++){let g=m*(P+(J&1)*.5),X=1.5*.092*J;if(g*g+X*X>.715)continue;let F=Ce(0,_-x)*o.duration,Q=.52+.47*L(11*X-b*3+g*4),te=v?1-K(F,(g*g+X*X)*.31,(g*g+X*X)*.31+.084):1;f(g,X,.092,6,se*.5),d(U,.009,c*te*Q),C(U,.23*Q*te*c)}}else{let p=s==="well";for(let m=0;m<3;m++)f(0,0,.72,m===0?6:3,-.6*b+m*se/3),d(u,.022,c*.7),I(0,0,.332+m*.174),d(U,.04,c*.79);p?(e.globalCompositeOperation="source-over",Z(0,0,.41,"#060612",c),e.globalCompositeOperation="lighter",I(0,0,.434),d(u,.036,c)):y(0,0,.4,U,c);for(let m=0;m<9;m++){let P=b*.66+m*ae/9;f($(P),L(P),.115,4,P),C("#c49453",c),d(u,.016,c)}}for(let p=0;p<36*E;p++){let m=p*2.39+b*.51,P=(A(a*151+p)+b*.34)%1,J=1.16+.63*(1-P);Z($(m)*J,L(m)*J,.018,u,c*L(P*se))}e.restore()}for(let[a,s]of V.entries()){let{a:t,b:i,from:n,to:v,kind:R,arc:O,bank:q,curl:r,width:x}=s,c=(_-n)/(v-n),Y=o.variant>=15&&o.variant<20||o.variant>=25&&o.variant<30,z=Y?1-K(_,.71,.81):1-K(c,1,1.47);if(z<=0||c<0)continue;let U=re(c),p=g=>{let X=4*g*(1-g),F=ae*(g*r+.195*a),Q=t[2]+(i[2]-t[2])*g+X*(q+.63*ge(r)*$(F)+.013*B);return j([t[0]+(i[0]-t[0])*g+X*.011*k,t[1]+(i[1]-t[1])*g+X*(O+L(F)*.63*ge(r)),Q])},[m,P]=p(U),J=Y?0:Ce(0,c-(["arc","beam","vortex"].includes(R)?1.5:.55));for(let g=0;g<(H===1?5:3);g++){e.beginPath();for(let X=0;X<=38;X++){let F=J+(U-J)*X/38,[Q,te]=p(F),Ze=R==="arc"?A(je(b*21)*73+X+g)*.34-.17:0,we=4*F*(1-F)*(g?.12+.037*g:0),xe=8*F+g*1.61-4*b;e.lineTo(Q+we*.73*$(xe),te+we*L(xe)+Ze*L(se*F))}g===0?(d(M,.29*x,z*.18),d(M,.116*x,z*.67),d(u,.035*x,z)):d(g%2?M:u,.017*x,z*.78)}for(let g=0;g<58*E;g++){let X=A(g*32+a),F=(c-X)*(v-n)*o.duration;if(F<0||F>.56)continue;let[Q,te]=p(X);Z(Q+.051*k*F+F*L(g*17),te+F*$(g*17),.019+.019*A(g),u,(1-F/.56)*z)}if(["shard","bolt","lance"].includes(R)){let[g,X]=p(U-.007);e.save(),e.translate(m,P),e.rotate(Math.atan2(P-X,m-g)),e.scale(x,x),e.beginPath(),l(0,0,-.92,.133),e.lineTo(-.77,0),e.lineTo(-.92,-.13),e.closePath(),C(M,z*.61),d(u,.021,z),e.beginPath(),l(-1.63,0,0,0),l(-1.2,.19,-.87,0),l(-1.2,-.19,-.87,0),d(u,.034,z),e.restore()}y(m,P,x*.47,M,z)}for(let[a,{at:s,o:t,power:i}]of N.entries()){let n=b-s*o.duration;if(n<0||n>2.42)continue;let[v,R]=j(t),O=i>1;e.save(),e.translate(v,R);let q=1-K(n,.19,1.37);for(let r=0;r<3;r++){let x=i*(.48+2.17*de(n))*(1-r*.13);I(0,0,x),d(M,.091,q*.21),d(u,.02,q*.66)}for(let r=0;r<(O?278:81)*E;r++){let x=A(r+61*a)*ae,c=A(a+r*353),Y=re(n/(.43+c*1.26)),z=i*(.96+3.1*A(r+37))*(1-Ae(-n*3.4)),U=z*$(x)+k*.062*Y*Y,p=z*(t[1]<.37?ge(L(x)):L(x))-2.3*Y*Y;p+R<.03||Y>=1||(e.beginPath(),l(U,p,U-.27*(1-Y)*$(x),p-.27*(1-Y)*L(x)),d(r%3===0?M:u,.018+.022*c,1-Y))}if(O){let r=b-S.wave*o.duration;r>0&&(e.save(),e.scale(1,.23),I(0,0,.6+5.25*de(r)),d(M,.29,1-K(r,.13,.98)),d(u,.057,1-K(r,.11,.73)),e.restore())}y(0,0,.61+i*1.21,M,Ae(-n*4.8)),e.restore()}e.restore()}var{sin:le,cos:Ne,PI:ne,max:ue,min:da,exp:De,abs:qe}=Math,$e=2*ne,me=new Map;function ye(e){return me.has(e.variant)||me.set(e.variant,oe(e.variant)),me.get(e.variant)}function Oe(e,o,b){let{paths:k}=ye(e),[B,V]=Ye(e,b),T=0,N=0,S=0,D=0;for(let M=0;M<k.length;M++){let u=k[M],{from:_,to:W,a:A,b:j,arc:H,curl:E,bank:G}=u,d=ue(_-o,o-W,0);if(d>.14)continue;let C=he(o,_,W),I=De(-d*38)*Math.sqrt(u.width),Z=4*C*(1-C),h=$e*(C*E+.195*M);N+=I*(ce(A[0],j[0],C)+B*.023*.49*Z),S+=I*(ce(A[1],j[1],C)+Z*(H+le(h)*qe(E)*.63)),D+=I*(ce(A[2],j[2],C)+Z*(G+Ne(h)*qe(E)*.63+V*.027*.48)),T+=I}return T>.001?[N/T,S/T,D/T]:e.cine.origin}var We=["Shield interception","Battery crossing","Overhead target","Mirror relay","Seal puncture","Relay tracking","Through the gate","Core approach"];function He(e){let{cine:o,hinge:b}=ye(e);return Se([[0,"Establishing shot"],[o.launch,"Payload pursuit"],[b,We[Math.floor(e.variant/5)]],[o.hit,"Impact cut"],[o.wave,"Pullback"]])}function Je(e,o,b){let{cine:k,hinge:B}=ye(e),V=Math.floor(e.variant/5),T=ee(o,0,k.launch),N=he(o,k.launch,B),S=ee(o,B,k.hit),D=e.variant%2?-1:1,M=V===1||V===3||V===5||V===7,u=Oe(e,o,b),_=ie(fe,u,(M?.36:.68)*T),W=le(ne*N)**2;if(o<B){let G=V===2?3.68:V===4?-.5:1.45;return pe(_,D*(-.34-.18*T+.43*N),2.52+(G-2.52)*T+.47*W,15.26-(M?1.82:4.08)*T,39+4*N,.05*D*W,.46*W)}if(o<k.hit){let G=ee(o,ue(B,k.hit-.09),k.hit),d=V===0||V===4,C=ie(ie(fe,u,d?.74:.4),k.focus,G*.65),I=[-.76,.41,.69,-.27,-.54,.18,.52,-.65][V],Z=V===2||V===5?4.7:V===6?-.12:1.71;return pe(C,I*(1-S*.66),Z+2*le(ne*S),(d?8.66:12.81)+2.38*S,44-.8*S,D*.039*(1-S),.48*le(ne*S))}let A=1-De(-(o-k.hit)*9.3),j=ee(o,k.hit,k.wave+.11),H=ee(o,k.wave,1),E=ie(k.focus,fe,A);return E[1]=ue(1.25,E[1]),pe(E,D*(.48-.34*j+.16*H),1.16+4.03*j+1.38*H,8.17+6.6*A+1.36*H,51-10*j,-.051*D*(1-j),.71*le(ne*j))}function Ke(e,o,b){return{point:Oe(e,o,b),power:(5+13*ee(o,0,e.cine.launch))*(1-ee(o,e.cine.hit,.92))}}var Fe={battle:()=>!0,shots:He,frame:Je,source:Ke,cuts:e=>[e.cine.launch,e.phases?.[2]?.[0],e.cine.hit]};var Ie=`
  varying vec3 bodyNormal;
  void main(){
    float type=a1.x,tilt=a1.y;
    float release=(phase-a2.x)*duration;
    float gain=smoothstep(-1.16,-.04,release)*(1.-smoothstep(.0,.48,release));
    float onset=smoothstep(a1.z,a1.z+.125,phase);
    float off=1.-smoothstep(a1.w+.014,a1.w+.15,phase);
    if(type==0.&&a2.y>.5)off=1.-smoothstep(a1.w,a1.w+.073,phase);
    float fade=onset*off;
    if(fade<.0001){gl_Position=vec4(-2.,-2.,0.,1.);return;}
    vec3 X=vec3(cos(tilt),0.,-sin(tilt)),Y=vec3(0.,1.,0.);
    if(type==1.){
      vec3 n=normalize(vec3(cos(tilt),sin(tilt),.31));
      X=rightOf(n);Y=normalize(cross(n,X));
    }
    if(type==3.){X=vec3(1.,0.,0.);Y=vec3(0.,0.,-1.);}
    vec3 Z=cross(X,Y);
    float angle=uv.x*TAU;
    float z=uv.y;
    float radius=1.,axial=.0;
    if(type==0.){
      radius=.968+.046*sin(z*3.141593);
      axial=mix(-.196,.041,z)-.23*cos(angle)*cos(angle);
    }else if(type==1.){
      radius=.36+.51*pow(abs(z-.62)*1.61,1.3)+.04*sin(z*21.);
      radius*=.9+.08*cos(angle*8.-elapsed*2.7+z*2.);
      float recoil=smoothstep(0.,.078,release)*(1.-smoothstep(.08,.47,release));
      axial=mix(-.89,1.31,z)*(.68+.48*onset)-.12*gain-.38*recoil;
    }else if(type==4.){
      radius=.414+.26*sin(z*3.141593)+.19*pow(abs(z-.5)*2.,2.);
      axial=-.61+1.23*z;
    }else if(type==3.){
      radius=.21+.71*z*z;
      axial=.047+.39*z;
    }else{
      radius=.93-.38*sin(z*3.141593)+.069*cos(angle*6.+z*4.2+elapsed);
      axial=(z-.55)*(type==5.?1.:.77);
    }
    vec3 ring=(X*cos(angle)+Y*sin(angle));
    vec3 center=a0.xyz+(radius*ring+axial*Z)*a0.w;
    bodyNormal=mat3(modelViewMatrix)*ring;
    tile=uv;data=vec4(type,fade,gain,release);
    extra=vec4(angle,a2.z,0.,0.);
    place(center);
  }
`,Ue=`
  varying vec3 bodyNormal;
  void main(){
    float a=extra.x,z=tile.y,type=data.x,gain=data.z;
    float rail=peak(z-.953,74.)+.74*peak(z-.052,68.)+.51*peak(z-.79,89.);
    float edge=smoothstep(.0,.032,z)*(1.-smoothstep(.968,1.,z));
    float thread=fract((a/TAU)*12.+(type==0.?0.:1.76*z+.27*elapsed));
    float twist=peak(thread-.5,36.);
    float rings=peak(fract(z*8.)-.5,13.);
    float pulse=peak(z-.99-data.w*1.77,12.);
    float fres=pow(max(0.,1.-abs(normalize(bodyNormal).z)),1.6);
    float depth=.39+.61*pow(.5+.5*cos(a*3.+z*1.86+extra.y),3.);
    vec3 col=type==0.?mix(tint,vec3(.024,.47,.91),.73):tint;
    float bands=.32*twist+.51*rail+.12*rings+.19*fres+.45*pulse;
    if(type==1.){
      float corkscrew=pow(.5+.5*cos(a*3.+z*8.-elapsed*10.),15.);
      bands+=corkscrew*gain*.87;
    }
    float energy=type==0.?.81:1.+1.06*gain;
    float hot=energy*bands*depth;
    vec3 metal=mix(dark*.24,col*.37,depth)+bright*(fres*.11);
    vec3 body=metal+col*hot+bright*hot*hot*.72;
    outputLight(body,edge*data.y*sat(.28+hot*.85));
  }
`,Le=`
  varying vec3 localView;
  void main(){
    float tilt=a1.y;
    vec3 X=vec3(cos(tilt),0.,-sin(tilt)),Y=vec3(0.,1.,0.),Z=cross(X,Y);
    float age=(phase-a1.z)*duration;
    float fade=smoothstep(.0,.64,age)*(1.-smoothstep(a1.w+.022,a1.w+.16,phase));
    tile=position.xy*1.09;
    float back=a3.x;
    vec3 P=a0.xyz+(X*tile.x+Y*tile.y+Z*(-.23*tile.x*tile.x-back*.176))*a0.w;
    localView=(modelViewMatrix*vec4(P,1.)).xyz;
    data=vec4(fade,(phase-a2.w)*duration,a2.y,back);
    extra=vec4(a0.w,tilt,0.,0.);
    place(P);
  }
`,_e=`
  uniform vec4 wallScars[8];
  varying vec3 localView;
  void main(){
    vec2 p=tile;
    float r=length(p),a=atan(p.y,p.x+.00001);
    if(r>1.045||data.x<.001)discard;
    vec3 n=normalize(cross(dFdx(localView),dFdy(localView))+vec3(.000001));
    float fres=pow(1.-sat(abs(dot(normalize(-localView),n))),2.);
    vec2 grid=p*6.,pitch=vec2(1.,1.732051);
    vec2 h0=mod(grid,pitch)-pitch*.5,h1=mod(grid+pitch*.5,pitch)-pitch*.5;
    vec2 cell=dot(h0,h0)<dot(h1,h1)?h0:h1;
    float salt=hash(dot(floor((grid-cell)*8.),vec2(17.,31.)));
    vec2 q=abs(cell);
    float border=.5-max(q.x,dot(q,vec2(.5,.866025)));
    float aa=clamp(fwidth(border),.015,.15);
    float edge=1.-smoothstep(.006,.036+aa,abs(border));
    float ripple=0.,charred=0.,split=0.,pressure=0.,nearby=0.;
    for(int i=0;i<8;i++){
      vec4 hit=wallScars[i];
      if(hit.w<.001)break;
      float dt=(phase-hit.z)*duration;
      if(dt<0.)continue;
      vec2 off=(p-hit.xy)*extra.x;
      float d=length(off);
      float front=d-dt*5.7*blastReach;
      float force=exp(-dt*2.23)*hit.w;
      float scar=exp(-d*1.95)*hit.w*smoothstep(.0,.29,dt);
      float az=atan(off.y,off.x+.0001);
      float vein=abs(fract(az*1.91+.084*cos(12.*d+az*5.)+.08*sin(4.*d+az*17.))-.5);
      float crack=peak(vein*d,54.)*(1.-smoothstep(.76,2.4,d));
      split+=crack*hit.w*smoothstep(0.,.11,dt)*(1.-smoothstep(.74,1.82,dt));
      charred+=scar;
      pressure+=force*peak(front,4.);
      ripple+=force*(peak(front,15.)+.38*peak(front+.29,10.));
      nearby+=force*peak(d,2.17);
    }
    float fade=data.x*(1.-smoothstep(.975,1.03,r));
    float burn=data.y;
    if(data.z>.5&&burn>0.){
      float crack=r*.36+salt*.076;
      fade*=1.-smoothstep(crack,crack+.093,burn);
      ripple+=peak(burn-crack,33.)*1.81;
    }
    float rim=peak(r-.973,115.)+peak(r-.923,171.)*.6+peak(r-.803,80.)*.26;
    float veil=.5+.5*cos(16.*p.y+5.*p.x-3.*elapsed+.73*salt);
    float inlay=peak(r-.855-.018*sin(19.*a+elapsed),121.);
    float rib=pow(.5+.5*sin(a*24.+3.*elapsed),8.)*peak(r-.9,12.);
    float energy=edge*(.29+.21*veil+.55*pressure)+.17*veil+.14*salt;
    energy+=.97*rim+.25*inlay+.39*rib+.24*fres;
    float high=ripple+.59*nearby+.84*split;
    float back=data.w;
    if(back>.5){
      energy=.1+.39*edge+.41*rim+rib*.35;
      fade*=.48;
    }
    float loss=1.-.84*sat(charred);
    vec3 ice=mix(tint,vec3(.018,.54,.91),.81);
    vec3 body=mix(dark*.16,ice,energy)*(.41+energy)*loss;
    vec3 emissive=tint*high+bright*(max(0.,energy-.57)*.57+.56*high);
    outputLight(body+emissive,fade*sat(.23+energy*.71+high));
  }
`;import*as w from"three";function Ge(e,o){let{nodes:b,paths:k,hits:B,cine:V}=oe(o.variant),T=[1,.77,.53,.29][o.lod]??1,N=Array.from({length:8},()=>new w.Vector4(0,0,0,0)),S={wallScars:{value:N},blastReach:{value:o.shockRadius??1},phase:{value:0},wind:{value:new w.Vector2},elapsed:{value:0},duration:{value:o.duration},variety:{value:o.variant},seed:{value:(o.seed??o.id)%379},styleID:{value:["cinematic","natural","stylized","toon"].indexOf(o.style)},tint:{value:new w.Color(o.colors[1])},bright:{value:new w.Color(o.colors[2])},dark:{value:new w.Color(o.colors[0])}};function D(h,l,f,y,a,s,t=!0){if(!f.length)return;let i=new w.InstancedBufferGeometry().copy(l);l.dispose(),i.instanceCount=f.length;for(let R=0;R<f[0].length/4;R++){let O=new Float32Array(f.length*4);f.forEach((q,r)=>O.set(q.slice(R*4,R*4+4),r*4)),i.setAttribute("a"+R,new w.InstancedBufferAttribute(O,4))}let n=Xe({uniforms:S,transparent:!0,side:w.DoubleSide,depthWrite:!1,forceSinglePass:!0,blending:t?w.AdditiveBlending:w.NormalBlending,colorspace:!1,vertex:Ee+Qe+y,fragment:Ee+ea+a}),v=new w.Mesh(i,n);v.name=h,v.renderOrder=s,v.frustumCulled=!1,e.add(v)}let M=h=>new w.PlaneGeometry(2,2,h||1,1),u=[],_=[],W=[],A=[],j=[],H=[],E=["wall","cannon","lens","mine","well","gate"],G=(h,l)=>Math.hypot(h[0]-l[0],h[1]-l[1],h[2]-l[2]),d=Math.max(.16,Math.min(1.6,o.density??1)),C=(h,l,f,y,a,s,t)=>{for(let i=0;i<s;i++)_.push([...h,l,f,y,a,i,s,t,0,0,0,0,0,0])};b.forEach(({kind:h,o:l,r:f,tilt:y,mode:a},s)=>{let t=s*.009+.014,i=E.indexOf(h);i===1&&l[0]>0&&Math.cos(y)>0&&(y=Math.PI-y);let n=B.filter(c=>G(c.o,l)<(i===0?2.36:.73)),v=n.at(-1),O=n[0]?.at??V.hit,q=a&&v?v.at:V.hit+.122,r=[...l,f,i,y,t,q,s,a,O,v?.at??.953,0,0,0,0],x=k.find(c=>G(c.a,l)<f*.98)?.from??O;if(H.push([...l,f,i,y,t,q,x,a,s,0,0,0,0,0]),i===0?(j.push(r),T>.53&&j.push([...r.slice(0,12),1,0,0,0]),n.slice(0,8).forEach(({at:c,power:Y,o:z},U)=>{let p=(z[0]-l[0])*Math.cos(y)-(z[2]-l[2])*Math.sin(y);N[U].set(p/f,(z[1]-l[1])/f,c,Y)})):u.push(r),i!==3){let c=[20,12,8,0,7,12][i];for(let Y=0;Y<c;Y++)A.push([...l,f,i,y,t,q,Y,c,a,O,0,0,0,0]);(i===1||i===5)&&u.push([...l,f*.79,i,y,t+.043,q,s,a,O,v?.at??.953,-.41,1,0,0])}C(l,f,0,t,q,Math.ceil(d*(i===0?86:39)),s)}),k.forEach(({a:h,b:l,from:f,to:y,kind:a,arc:s,bank:t,curl:i,width:n},v)=>{let R=ke.indexOf(a),O=(a==="arc"?5:a==="vortex"?4:a==="lance"?3:4)+(T>.72?2:0);for(let r=0;r<O;r++)W.push([...h,f,...l,y,s,t,i,n,R,v,r,O]);let q=Math.ceil(54*d*n*(.42+.58*T));for(let r=0;r<q;r++)_.push([...h,f,...l,y,s,t,i,n,r,v,1,q]);if(a==="lance"||a==="shard"||a==="bolt"||a==="shell"){let r=a==="lance"?6:a==="shard"?4:1;for(let x=0;x<r;x++)A.push([...h,f,...l,y,s,t,i,n,R,v,x,r])}}),B.forEach(({at:h,o:l,power:f},y)=>{let a=f>1;u.push([...l,f,6,0,h,h+.213,y,0,0,0,0,0,0,0]),(a||l[1]<.35)&&u.push([l[0],.053,l[2],f,7,0,h,h+.32,y,0,0,0,0,0,0,0]),a&&u.push([...l,f,8,0,V.wave,V.wave+.2,y,0,0,0,0,0,0,0]),C(l,f,1,h,1,Math.ceil(d*(a?428:101)*(.48+.52*T)),y),a&&C(l,f,2,h,1,Math.ceil(34*d*(.4+.6*T)),y)});let I=B.map(({at:h,o:l,power:f})=>{let y=l[1]<.37,a=b.find(t=>t.kind==="wall"&&G(t.o,l)<2.36),s=a?[Math.sin(a.tilt),0,Math.cos(a.tilt)]:y?[0,1,0]:[0,0,1];return{at:h,point:l,n:s,power:f}}),Z=Ve(e,o,I,S);return j.length&&D("Layered siege glass",new w.PlaneGeometry(2,2,Math.ceil(T*44),3),j,Le,_e,3,!1),D("Aperture induction coils",new w.PlaneGeometry(1,1,Math.ceil(24+T*62),Math.ceil(4+T*8)),H,Ie,Ue,2,!1),D("Etched firing apertures",M(),u,aa,ta,3,!1),D("Inlaid metal and crystalline warheads",new w.OctahedronGeometry(1,0),A,oa,sa,4,!1),D("Guided plasma and braided wakes",M(Math.ceil(24+59*T)),W,ia,la,5),D("Plasma droplets and impact fragments",M(),_,na,ra,6),(h,l=0,f=0)=>{S.phase.value=Math.min(1,Math.max(0,h/o.duration)),S.elapsed.value=h,S.wind.value.set(l*.023,f*.027),Z(h,l,f)}}var Ee=`
uniform float phase,elapsed,duration,variety,seed,styleID,blastReach;
uniform vec2 wind;
uniform vec3 tint,dark,bright;
varying vec2 tile;
varying vec4 data,extra;
const float TAU=6.28318530718;
${Te}
${Pe}
${Me}
float peak(float d,float s){return exp(-abs(d)*s);}
`,Qe=`
attribute vec4 a0,a1,a2,a3;
vec3 flight(float u){
  vec3 p=mix(a0.xyz,a1.xyz,u);
  float e=4.*u*(1.-u),z=a2.z;
  float a=TAU*(u*z+.195*a3.y);
  p.yz+=(a2.xy+vec2(sin(a),cos(a))*abs(z)*.63+vec2(0.,wind.y*.48))*e;
  p.x+=wind.x*e*.49;
  return p;
}
vec3 rightOf(vec3 dir){
  return normalize(cross(dir,abs(dir.y)<.94?vec3(0.,1.,0.):vec3(1.,0.,0.)));
}
void place(vec3 pos){gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);}
`,ea=`
float band(float x,float w){return 1.-smoothstep(w,w+max(.0001,fwidth(x)),abs(x));}
void outputLight(vec3 color,float strength){
  strength*=1.-smoothstep(.943,1.,phase);
  if(strength<.001)discard;
  if(styleID>2.5)color=floor(color*4.+.39)*.26;
  else if(styleID>1.5)color=pow(max(color,vec3(0.)),vec3(.86));
  else if(styleID>.5)color*=.84;
  gl_FragColor=vec4(color,sat(strength));
  #include <colorspace_fragment>
}
`,aa=`
void main(){
  float type=a1.x,tilt=a1.y,age=(phase-a1.z)*duration;
  float radius=a0.w;
  float fade=smoothstep(.0,.54,age)*(1.-smoothstep(a1.w-.021,a1.w+.163,phase));
  vec3 origin=a0.xyz;
  tile=position.xy*1.13;
  data=vec4(type,age,fade,a2.x);
  extra=vec4((phase-a2.z)*duration,(phase-a2.w)*duration,a2.y,a3.y);
  vec3 X=vec3(cos(tilt),0.,-sin(tilt)),Y=vec3(0.,1.,0.);
  if(type==1.){
    vec3 n=vec3(cos(tilt),sin(tilt),.31);
    n=normalize(n);
    X=rightOf(n);Y=normalize(cross(n,X));
    origin+=n*a3.x;
  }
  if(type==5.)origin+=cross(X,Y)*a3.x;
  if(type==3.||type==7.){X=vec3(1.,0.,0.);Y=vec3(0.,0.,1.);}
  if(type>=6.){
    float u=sat((phase-a1.z)/(a1.w-a1.z));
    data.z=step(0.,age)*(1.-smoothstep(.42,1.,u));
    data.w=u;
    if(type==6.||type==8.){
      float a=type==8.?1.21:.12;
      X=vec3(cos(a*.17),sin(a*.17),.01);Y=vec3(-sin(a*.17)*cos(a),cos(a),sin(a));
    }
    radius*=blastReach*(type==7.?6.13:type==8.?4.6:2.13)*(.15+.85*sqrt(u));
  }
  place(origin+(X*tile.x+Y*tile.y)*radius);
}
`,ta=`
float radialTicks(vec2 p,float count,float center,float span){
  float angle=atan(p.y,p.x+.00001)*count/TAU;
  return band(fract(angle+.5)-.5,.053)*band(length(p)-center,span);
}
void main(){
  if(data.z<.002)discard;
  float type=data.x,age=data.y,fade=data.z;
  vec2 p=tile;
  float r=length(p);
  float a=atan(p.y,p.x+.00001);
  float edge=smoothstep(0.,.042,1.09-r);
  if(edge<=0.)discard;
  if(type>=6.){
    float u=data.w;
    float ripple=.018*sin(19.*a-4.*age)+.012*sin(a*37.+9.*age)+.006*sin(a*86.);
    float d=r-.911+ripple;
    float fronts=peak(d,103.)+peak(d+.091+.014*sin(31.*a),67.)*.31;
    float wake=peak(d+.077,12.)*(.54+.33*sin(49.*r+6.*a+sin(a*41.)*3.-21.*age));
    float rays=pow(.5+.5*cos(a*71.+sin(a*24.)*2.7),15.)*(1.-r);
    float blast=type==6.?peak(r,6.)*2.8*(1.-u):0.;
    float k=fronts+wake*.72+blast+rays*.63;
    if(type==7.){
      float cracks=abs(fract(a*3.018+.12*sin(14.*r+a*3.)+.064*sin(31.*r+a*9.))-.5);
      k+=peak(cracks*r,177.)*step(r,.93)*.94;
    }
    outputLight(tint*(.29+1.37*k)+bright*(blast+fronts)*.81,fade*edge*sat(k));
    return;
  }
  float burn=max(0.,extra.x);
  float pulse=step(0.,extra.x)*exp(-burn*2.16);
  float sweep=age*1.064+data.w*.12;
  float aperture=1.-smoothstep(.81,1.,r);
  float rim=peak(r-.973,79.)+peak(r-.923,103.)*.6+peak(r-.806,63.)*.38;
  float bands=radialTicks(rot(sweep*.13)*p,72.,.884,.044)+radialTicks(rot(-sweep*.12)*p,12.,.848,.111);
  float ink=0.,body=.1,mask=0.,flare=0.;
  float cooler=step(type,.2);
  vec3 base=mix(tint,vec3(.018,.54,.91),cooler*.69);
  float run=pow(.5+.5*sin(a*3.-sweep*4.),4.);
  vec2 z=rot(sweep*.22)*p;
  if(type==4.){
    float lens=a+1.29*log(r+.051)+sweep*1.07;
    float grain=pow(.5+.5*sin(lens*32.+sin(lens*7.)*3.+r*34.),4.);
    ink=grain*peak(r-.59,6.)*.73+peak(r-.475,61.)*1.89+peak(r-.479,12.)*.68;
    body=.36*step(.47,r);
    mask=.88;
    flare=pulse*(peak(r,.91)+peak(r-burn*2.2,36.));
  }else{
    // Rotary apertures, interlocking hand-cut teeth and engraved lettering.
    float fold=6.+mod(variety,5.);
    float w=(a+sweep*.19)*fold/TAU;
    vec2 cell=vec2(fract(w)-.5,r-.637);
    float glyph=abs(abs(cell.x)*.46+abs(cell.y)-.122);
    float x=cos(a*fold-sweep*.54);
    float rose=abs(r-(.469+.17*x));
    ink=band(glyph,.007)+.86*band(rose,.005)+.73*band(r-.32,.009)+.43*band(rose-.064,.006);
    ink+=radialTicks(z,30.,.42,.045);
    body=.16+.18*sin(12.*a+7.*r+sweep);
    mask=.34;
    if(type==5.){
      float spiral=r*.87-.2*sweep+a/TAU;
      ink+=pow(.5+.5*sin(spiral*31.416+sin(a*14.)),5.)*.46;
      mask=.92;body*=r;
    }
    if(type==1.)ink+=peak(r,9.)*(1.6+pow(.5+.5*cos(elapsed*3.),5.)*3.);
    if(type==2.)ink=ink*.81+peak(abs(z.x)+abs(z.y)-.53,52.)+.44*peak(r,4.);
    flare=pulse*(peak(r-burn*2.,29.)+peak(r,3.)*1.65);
  }
  float high=rim*(1.12+.63*run)+bands*.78+ink+flare;
  float light=(.41+body+high)*(.89+.11*run);
  vec3 albedo=mix(dark*.29,base,sat(light*.81))*(body+.27+high);
  if(type==4.&&r<.452)albedo*=.042;
  outputLight(albedo+bright*(max(0.,high-.63)*.81+flare),fade*edge*sat(aperture*mask+high));
}
`,oa=`
varying vec3 loc;
void main(){
  vec3 p;
  float opacity=1.,gem=0.;
  if(a3.w<.5){
    float size=a0.w,type=a1.x,tilt=a1.y;
    float angle=TAU*a2.x/a2.y;
    float speed=(type==0.?0.:type==4.?1.5:.33);
    angle+=elapsed*speed;
    vec3 X=vec3(cos(tilt),0.,-sin(tilt)),Y=vec3(0.,1.,0.);
    if(type==1.){
      vec3 n=normalize(vec3(cos(tilt),sin(tilt),.31));
      X=rightOf(n);Y=normalize(cross(n,X));
    }
    vec3 Z=cross(X,Y),R=cos(angle)*X+sin(angle)*Y,T=cross(Z,R);
    float h=mod(a2.x,2.);
    vec3 shape=position*vec3(.069,.14+h*.12,.058);
    float distance=1.;
    if(type==1.){
      shape=position*vec3(.154,.102,.94-h*.34);
      distance=.71+.065*sin(elapsed*3.);
      shape.z-=.12;
    }else if(type==4.){
      shape=position*vec3(.091,.39,.146);distance=1.07;
      shape.x+=shape.y*.21;shape.z+=.34*sin(angle*2.);
      gem=1.;
    }else if(type==5.){
      shape=position*vec3(.115,.17,.42);shape.z-=.19;
    }
    opacity=smoothstep(a1.z,a1.z+.09,phase)*(1.-smoothstep(a1.w+.014,a1.w+.15,phase));
    shape*=opacity;
    p=a0.xyz+(T*shape.x+R*(distance+shape.y)+Z*shape.z)*size;
  }else{
    float f=(phase-a0.w)/(a1.w-a0.w),u=sat(f),id=a3.x;
    vec3 head=flight(u);
    vec3 D=normalize(flight(u+.005)-flight(u-.005)+vec3(.000001));
    vec3 X=rightOf(D),Y=cross(D,X);
    float a=TAU*a3.z/a3.w+elapsed*2.7;
    vec3 R=cos(a)*X+sin(a)*Y,T=cross(D,R);
    float wing=step(.5,a3.z),tip=step(2.,id);
    opacity=smoothstep(-.13,.015,f)*(1.-smoothstep(1.,1.053,f));
    vec3 shape=position*mix(vec3(.092,.123,.93),vec3(.031,.083,.32),wing);
    if(id==2.)shape=position*.24;
    if(id==5.){shape.z*=.66;gem=1.;}
    float s=a2.w*opacity;
    float tail=mix(-.51,-.89,wing);
    p=head+s*(T*shape.x+R*(shape.y+wing*(.14-shape.z*.29))+D*(shape.z+tail));
    if(id==2.)p=head+s*(T*shape.x+R*shape.y+D*shape.z);
  }
  loc=(modelViewMatrix*vec4(p,1.)).xyz;
  tile=position.xy;data=vec4(opacity,gem,position.z,0.);
  place(p);
}
`,sa=`
varying vec3 loc;
void main(){
  vec3 n=normalize(cross(dFdx(loc),dFdy(loc))+vec3(.000001));
  vec3 v=normalize(-loc),h=normalize(v+vec3(-.2,.7,.51));
  float spec=pow(abs(dot(n,h)),17.);
  float fres=pow(max(0.,1.-abs(dot(n,v))),3.);
  float facet=.7+.3*n.y;
  float seam=peak(tile.y,34.)+.6*peak(abs(tile.y)-.23,47.);
  vec3 metal=mix(vec3(.106,.066,.049),tint*.45,data.y);
  vec3 c=metal*facet+vec3(1.,.72,.39)*(.18*facet+spec*1.3)+bright*(fres+.39*seam);
  c*=.77+.22*sin(data.z*24.);
  outputLight(c,data.x);
}
`,ia=`
void main(){
  float type=a3.x,index=a3.z;
  float f=(phase-a0.w)/(a1.w-a0.w);
  float thick=step(index,.5),filament=1.-thick;
  float wide=type==1.||type==6.?1.63:type==7.?1.08:.53;
  bool chain=(variety>=15.&&variety<20.)||(variety>=25.&&variety<30.);
  float q=chain?uv.x*sat(f):sat(f-(1.-uv.x)*wide);
  vec3 p=flight(q);
  vec3 D=normalize(flight(q+.004)-flight(q-.004)+vec3(.000001));
  vec3 X=rightOf(D),Y=cross(D,X);
  float offset=a3.y*3.+index*1.61;
  float turn=offset+q*(type==7.?15.:8.)-elapsed*4.4;
  float curve=4.*q*(1.-q);
  float radius=filament*(.045+.15*hash(index))*(type==7.?1.77:1.);
  p+=curve*radius*(cos(turn)*X+sin(turn)*Y);
  if(type==6.){
    float k=floor(elapsed*21.)*17.+floor(q*36.);
    p+=curve*(X*(hash(k+offset)-.5)+Y*(hash(k+offset+43.)-.5))*(.21+filament*.32);
  }
  float width=mix(.018,.138,thick)*a2.w*(type==6.?.84:type==7.?1.25:1.);
  vec3 dv=mat3(modelViewMatrix)*D;
  vec2 normal=normalize(vec2(-dv.y,dv.x)+vec2(.0001));
  vec4 mv=modelViewMatrix*vec4(p,1.);
  mv.xy+=normal*position.y*width*length(modelViewMatrix[0].xyz)*(.23+.77*uv.x);
  float alive=smoothstep(0.,.038,f)*(1.-smoothstep(1.,type==1.?1.54:1.42,f));
  if(chain)alive=max(alive,.73*smoothstep(0.,.13,f)*(1.-smoothstep(.71,.81,phase)));
  data=vec4(type,thick,alive,q);
  tile=vec2(uv.x,position.y);
  extra=vec4(offset,f,0.,0.);
  gl_Position=projectionMatrix*mv;
}
`,la=`
void main(){
  float d=abs(tile.y),k=data.y;
  float pulse=.68+.32*cos(data.w*42.-elapsed*28.+extra.x);
  float edge=(1.-smoothstep(.19,1.,d))*(.58+.42*pulse);
  float core=(1.-smoothstep(.013,.23,d))*k;
  float power=data.z*(.14+.86*smoothstep(.04,.77,tile.x));
  outputLight(mix(tint,bright,.38+pulse*.29)*(edge*(1.+k)+core*2.)+vec3(core),power*(edge+core));
}
`,na=`
void main(){
  float i=a3.z>.5?a3.x+a3.y*81.:a1.w+a2.y*127.;
  float x=hash(i),y=hash(i+83.),z=hash(i+209.);
  float angle=TAU*y;
  float strength=0.,size=.031,stretch=1.,twist=angle;
  vec3 p;
  if(a3.z>.5){
    float f=(phase-a0.w)/(a1.w-a0.w);
    float birth=a3.x/max(a3.w,1.);
    float age=(f-birth)*(a1.w-a0.w)*duration;
    vec3 scatter=vec3(sin(angle),cos(angle),z-.5);
    float flare=step(a3.x,.1);
    p=flight(mix(birth,sat(f),flare));
    p+=scatter*(.012+age*(.37+1.6*x))*(1.-flare);
    p.xz+=wind*age*age*(1.-flare);
    strength=step(0.,age)*(1.-smoothstep(.08,.51,age))*(1.-flare)
      +flare*step(0.,f)*(1.-smoothstep(.98,1.08,f));
    size=mix(.043+.054*z,(.36+.24*a2.w),flare);
  }else if(a1.x<.5){
    float age=elapsed*(.28+z*.31)+y;
    float f=fract(age);
    float a=TAU*x+f*1.82;
    vec3 scatter=vec3(cos(a),sin(a),z-.5);
    p=a0.xyz+scatter*a0.w*(1.71-1.42*f);
    strength=smoothstep(a1.y,a1.y+.06,phase)*(1.-smoothstep(a1.z,a1.z+.09,phase))*sin(f*3.14159);
    size=.023+.064*z;
  }else if(a1.x>1.5){
    float age=(phase-a1.y)*duration;
    float f=sat(age/(1.59+.69*x));
    float reach=(.86+z*2.88)*(1.-exp(-4.3*max(age,0.)));
    p=a0.xyz+vec3(cos(angle),.64*x,sin(angle))*reach;
    p.xz+=wind*f*f*3.2;
    p.y+=f*.96;
    size=(.32+.77*z)*(.48+f);
    strength=step(0.,age)*smoothstep(0.,.17,age)*(1.-smoothstep(.21,.98,f))*.16;
  }else{
    float hero=step(1.,a0.w),flare=step(a1.w,1.);
    float age=(phase-a1.y)*duration;
    float life=.31+z*.82+hero*.45;
    float f=sat(age/life);
    float az=TAU*z;
    vec3 dir=vec3(cos(angle)*cos(az),sin(angle),cos(angle)*sin(az));
    vec3 velocity=dir*(1.46+x*3.67)*(.46+a0.w*.79);
    if(a0.y<.37)velocity.y=abs(velocity.y)+1.;
    float drag=(1.-exp(-2.41*max(0.,age)))*.41;
    p=a0.xyz+velocity*drag*1.88*(1.-flare);
    p.y-=f*f*3.71*(1.-flare);
    p.xz+=wind*f*f*(1.-flare);
    size=(.034+.078*z)*(.94-.48*f)*(1.+hero*.24);
    stretch=1.+(1.-f)*5.7*x;
    twist=atan(velocity.y-5.73*f,velocity.x+.0001);
    strength=step(.0,age)*(1.-smoothstep(.27,1.,f))*smoothstep(-.04,.14,p.y);
    if(flare>.5){
      strength=step(0.,age)*exp(-age*6.4);
      size=1.32*(.24+a0.w);stretch=a1.w==0.?1.:4.56;
      twist=.141;
    }
  }
  if(strength<.00001){gl_Position=vec4(-2.,-2.,0.,1.);return;}
  vec4 mv=modelViewMatrix*vec4(p,1.);
  mv.xy+=rot(-twist)*(position.xy*vec2(stretch,1./sqrt(stretch)))*size*length(modelViewMatrix[0].xyz);
  tile=position.xy;data=vec4(strength,size,x,z);extra.x=a3.z>.5?0.:a1.x;
  gl_Position=projectionMatrix*mv;
}
`,ra=`
void main(){
  if(extra.x>1.5){
    float w=atan(tile.y,tile.x+.001);
    float d=length(tile)+.072*sin(5.*w+elapsed*2.+4.*data.z)+.073*sin(11.*w+data.w*7.-elapsed)+.033*sin(27.*w);
    float a=peak(d-.59,9.)+.36*peak(d-.4,7.);
    outputLight(tint*.76+bright*.21,data.x*a*(1.-smoothstep(.77,1.,d)));
    return;
  }
  float d=length(tile),core=exp(-23.*d*d);
  float fog=peak(d,3.)*(1.-smoothstep(.58,1.,d));
  float point=peak(min(abs(tile.x),abs(tile.y)),42.)*(1.-smoothstep(.12,.83,d));
  float bloom=step(.71,data.y);
  vec3 col=mix(tint,bright,.19+.69*data.z);
  vec3 light=col*(1.22+core*2.7)+bright*(point+core)*1.47;
  outputLight(light,data.x*(core*.83+fog*.58+point*.31)*(1.-.39*bloom));
}
`;var Pa=ze({key:"siege",kinds:[be({kind:"siege",render:Ge,flat:Re,camera:Fe})]});export{Pa as default};
