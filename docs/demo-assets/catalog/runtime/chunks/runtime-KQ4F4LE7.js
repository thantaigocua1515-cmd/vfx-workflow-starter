/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as le,b as ve}from"./chunk-FBKD4EDO.js";import{a as me}from"./chunk-EBVVJZJG.js";import{a as ge,f as ue,n as xe}from"./chunk-WCF6RCN4.js";import{g as de,h as he}from"./chunk-K76UQU77.js";import"./chunk-RRLCB7T7.js";var{sin:E,cos:Z,PI:_e}=Math,B=2*_e,X=(t,o,r)=>[Z(t)*o,r,E(t)*o],F=[0,2.65,0];function ee(t){let o=[],r=[],x=ve(t);function c(e,a,i=0,p=0,g=1,m=1,P=0,z=0,j=1){o.push({a:e,b:a,from:i,to:p,off:g,w:m,m:P,i:z,n:j})}function f(e,a,i=0,p=1){r.push({p:e,size:a,on:i,off:p})}let h=[0,5.87,0],d=[0,.17,0];if((t===0||t===2||t===18)&&x.forEach(({point:e,at:a},i)=>{let g=[e[0]+(t===2?.78:.48*E(i*9.34)),5.94,-.34],m=t===18?.175:t===0?.225:.39;c(g,e,a-(t===18?.115:t===0?.123:.2),a,a+m,1.35),f(g,t===18?.41:.66,Math.max(0,a-.25),a+m)}),t===1||t===5||t===6||t===9){let e=t===9?.67:3.57,a=t===1?h:[-e,t===9?2.4:2.52,0],i=t===1?d:[e,a[1],0],p=t===6;if(f(a,p?.65:.27),f(i,.23),c(a,i,p?.39:t===9?.16:0,p?.55:t===9?.32:0,t===9?.81:p?.86:1,p?1.54:1),p)for(let g=0;g<3;g++)c(a,i,.42,.55,.81,.62,8,g,3)}if(t===3||t===14){let a=t===3?[.12,2.32,0]:[.17,3.54,.18];c(t===3?d:h,a,.18,t===3?.36:.31,.83,1.27);for(let i=0;i<(t===3?3:5);i++){let p=t===3?[(i-1)*2.6,5.78-.33*i,E(i*3.94)]:x[i].point,g=t===3?.59+.027*i:x[i].at;c(a,p,t===3?.36:.31,g,.83,.88),t===3&&f(p,.37,g-.04,.88)}f(t===3?d:h,.44,0,.81)}if(t===4){f(d,.39),f(h,.39);for(let e=0;e<2;e++)c(d,h,0,0,1,.95,1,e,2)}if(t===7&&le.forEach((e,a)=>{f(e,.4,a===0?0:.14+a*.13,.96),a&&c(le[a-1],e,.22+.13*(a-1),x[a-1].at,.94,.98)}),t===8){let e=[0,3.52,0];f(e,.83);for(let a=0;a<7;a++)c(e,X(a*B/7,3.31,2.39+2.06*E(a*1.41)),0,0,1,.83,0,a,7);c(d,e,0,0,1,.49,9)}if(t===10){f(F,.97,0,.8);for(let e=0;e<6;e++){let a=B*e/6,i=[2.6*Z(a),2.65+2.42*E(a),.9*Z(e*4.32)];f(i,.32,0,.72),c(i,F,.17+e*.017,.43,.65,.6)}for(let e=0;e<13;e++){let a=B*e/13;c(F,[4.11*Z(a),2.65+2.48*E(a),1.81*E(e*4.65)],.54,.63,.94,.91)}}if(t===11){f(F,.72);for(let e=0;e<8;e++)c(F,F,0,0,1,.67,2,e,8);for(let e=0;e<4;e++)c(F,X(e*B/4,3.11,2.52+1.68*Z(e*3.1)),0,0,1,.54,0,e,4)}if(t===12)for(let e=0;e<7;e++)c(d,h,0,0,1,.74,3,e,7);if(t===13){f(d,.73,.01,.68);for(let e=0;e<10;e++)c(d,X(e*B/10,3.5+.81*E(e*2.7),.12),.17,.54+.08*E(e),.98,.67,0,e,10)}if(t===15){for(let e=0;e<8;e++)c(X(e*B/8,2.38,.29),X(e*B/8,2.38,4.76),0,0,1,.57);for(let e=0;e<2;e++)c([0,e?.29:4.76,0],F,0,0,1,.81,4,e,2)}if(t===16&&c(d,h,0,0,1,1.22,5),t===17){f([0,.44,0],.72,0,.65);for(let e=0;e<3;e++)c(d,h,.36,.36,.96,.83,6,e,3)}if(t===19)for(let e=0;e<4;e++)c(d,h,0,0,1,.72,7,e,4);return{paths:o,poles:r,hits:x}}var{cos:N,sin:re,PI:qe,min:We,max:Le,floor:ye}=Math,C=2*qe,H=t=>Math.max(0,Math.min(1,t)),ne=(t,o,r)=>t+(o-t)*r;function se(t,o,r,x=0,c=0){let f=o.variant,{paths:h,poles:d,hits:e}=ee(f),a=o.loop?r/o.duration%1:H(r/o.duration),[i,p,g]=o.colors,m=o.lod|0,P=[1,.72,.51,.28][m],z=f===13||f===17?.49:.19,j=f===13||f===17?1.57:0,k=me((o.seed??o.id)+ye(a*o.duration*10)),J=(o.voltage??1)*t.globalAlpha;t.globalCompositeOperation="lighter";function L(y,M,w,l){let n=t.createRadialGradient(y,M,0,y,M,w);n.addColorStop(0,g),n.addColorStop(.24,p+"ad"),n.addColorStop(1,i+"00"),t.globalAlpha=H(l*J),t.fillStyle=n,t.fillRect(y-w,M-w,2*w,2*w)}function _(y,M,w){t.beginPath(),y.forEach(([l,n],s)=>s?t.lineTo(l,n):t.moveTo(l,n));for(let[l,n,s]of[[i,.21,.16],[p,.091,.41],[g,.023,.95]])t.globalAlpha=H(M*s*J),t.lineWidth=n*w*(o.width??1),t.strokeStyle=l,t.stroke()}if(f===16)for(let y of[-1,1])_([[y*.47,.05],[y*2.22,5.25]],.46,1.31);f===8&&_([[-.21,.04],[-.21,3.44],[.21,3.44],[.21,.04]],.71,1.64);for(let{a:y,b:M,from:w,to:l,off:n,m:s,i:u,n:q,w:O}of h){if(a<w||a>=n)continue;let D=l===w?1:H((a-w)/(l-w)),U=n===1?1:1-H((a-l)/(n-l))**3,$=Math.ceil(78*P),S=C*(a+u/q),R=[];for(let W=0;W<=$;W++){let b=D*W/$,I=4*b*(1-b),A=ne(y[0],M[0],b),V=ne(y[1],M[1],b),K=ne(y[2],M[2],b);if(s===1&&(A+=1.17*I*N(S+C*b*1.52)),s===2&&(A=1.8*N(S+b*C),V=2.65+1.61*re(C*b+u*1.6)),s===3&&(A=1.21*N(S+b*2.83),V=.14+b*4.68),s===4||s===6){let Q=s===4?2.38:4.15*(1-Math.exp(-5.8*(a-.36)))*(1-u*.12);A=Q*N(C*b),K=Q*re(C*b),V=s===4?y[1]:.11+u*.17}s===5&&(V=.24+4.88*a,A=(b*2-1)*(.46+V*.33),V+=.61*I),s===7&&(A=(.27+2.42*b**1.44)*N(S-b*C*1.31)),s===8&&(V+=I*N(b*C*4-S)*.34),s===9&&(A=.41*N(C*b*9+S));let ae=(s===0||s===5?.21:.12)*I*(o.turbulence??1);A+=ae*(k()-.5)+.028*x*I,V+=ae*(k()-.5),R.push([A,V+j-z*(K+.034*c*I)])}let G=Math.round((o.branches??7)*P/h.length);for(let W=0;W<G;W++){let[b,I]=R[ye((.15+k()*.69)*$)],A=C*k(),V=.27+1.19*k(),K=Array.from({length:11},(ae,Q)=>{let Y=Q*.1;return[b+Y*V*N(A)+Y*(k()-.5)*.24,I+Y*V*re(A)+Y*(k()-.5)*.21]});_(K,U*.67,.51)}_(R,U,O)}for(let{p:y,size:M,on:w,off:l}of d)a>=w&&a<=l&&L(y[0],j+y[1]-z*y[2],M*1.83,.77);for(let{point:[y,M,w],at:l,power:n}of e){let s=(a-l)*o.duration;s>=0&&s<.87&&L(y,j+M-z*w,n*(.41+4*s),1-s/.87)}}var{sin:fe,PI:ce,min:Se,max:Ee}=Math,T=(t,o,r)=>{let x=Se(1,Ee(0,(t-o)/(r-o)));return x*x*(3-2*x)};function Ie(t){let o=t.variant;if(o===13)return[[0,"Above the conductor"],[.17,"Ground plan"],[.32,"Branch orbit"],[.64,"Scorch reveal"]];if(o===17)return[[0,"Pulse centre"],[.21,"Charge detail"],[.36,"Wave from above"],[.81,"Pullback"]];if(o===6)return[[0,"Both terminals"],[.23,"Emitter close-up"],[.39,"Beam pursuit"],[.55,"Receiver close-up"],[.76,"Pullback"]];if(o===7)return[[0,"Conductor layout"],[.22,"Spark tracking"],[.74,"Final jump"],[.8,"Full circuit"]];if(o===18)return[[0,"Left flank"],[.22,"Initial strike"],[.33,"Sweep right"],[.79,"Final strike"]];if(o===9)return[[0,"Terminal detail"],[.32,"Spark profile"],[.49,"Return"]];if(o===16)return[[0,"Electrode base"],[.07,"Rising arc"],[.87,"Return to base"]]}function Ne(t,o,r,x,c,f,h,d,e,a){let i=t.variant;if(i===13||i===17){let p=i===13?.17:.36,g=i===13?.54:.64,m=T(r,0,p)*(1-T(r,.85,1)),P=T(r,p-.07,g),z=Math.min(1.13,x/.74)*c;o.lift=z*(4.68+m*(3.46+4.06*P)),o.aim=-z*(1.71+.56*m),o.zoom=1+z*(.61+m*(.61-.49*P)),o.yaw=f*h*(.52-.92*T(r,.12,.87)),o.rush=.24*h*fe(ce*P)}else if(i===6||i===7||i===18){let p=i===6?T(r,.39,.55):i===7?T(r,.22,.74):T(r,.15,.82),m=T(r,0,i===6?.28:.19)*(1-T(r,i===6?.68:.79,1))*Math.min(1.18,x/.74);o.pan=(p-.5)*m*(i===6?4.7:3.74),o.yaw=m*(p-.5)*.51,o.zoom+=m*(i===6?.37:i===7?.13:.032),o.aim=i===18?m*.15:-m*.12,o.lift=m*(i===7?2.45:i===18?.18:-1.1),o.rush=m*fe(ce*p)*(i===6?.54:.22)}else if(i===9)o.zoom+=h*1.6,o.aim=-.27*h;else if(i===16)o.aim=h*(r-.5)*3.81*e,o.zoom+=d*.54,o.lift=-d*.95;else if([4,8,11,12,15,19].includes(i))o.yaw+=f*h*a*(i===8||i===15?.66:.43),o.lift+=d*(i===8||i===15?3.2:-1.25),o.zoom+=d*(i===11?.28:.045);else if(i===10)o.zoom+=h*(.32*T(r,.18,.53)-.49*T(r,.54,.73)),o.rush=.33*h*fe(ce*T(r,.47,.74));else if(!t.loop){let p=i===3,g=p?T(r,.19,.59):T(r,.16,i===2?.41:.62);o.aim=h*(p?1:-1)*(.68*g-.78),o.zoom-=.137*d}}var we={rig:"electric",stages:Ie,move:Ne};import*as v from"three";var pe=`
  uniform float t,age,period,k,seed,volt,chaos,stroke,endFade,charge;
  uniform vec3 deep,mid,tip;
  uniform vec2 breeze;
  const float TAU=6.28318530718;
  ${ge}
  float peak(float x,float gain){return exp(-gain*abs(x));}
  ${ue}
  vec3 hash3(float n){
    vec3 p=fract((n+.041*seed)*vec3(.1031,.103,.0973));
    p+=dot(p,p.yzx+33.33);
    return fract((p.xxy+p.yxx)*p.zyx)*2.-1.;
  }
  vec3 spin(float a,float r,float y){return vec3(cos(a)*r,y,sin(a)*r);}
  float rise(float a,float b,float x){return smoothstep(a,max(a+.0001,b),x);}
`,be=`
  void emit(vec3 rgb,float opacity){
    gl_FragColor=vec4(rgb,sat(opacity*endFade));
    #include <colorspace_fragment>
  }
`,ze=`
  attribute vec4 first,last,target,branch;
  varying vec4 beam;
  varying vec3 profile;
  vec3 jitter(float u,float cells,float key){
    float x=u*cells,i=floor(x),f=fract(x);
    return mix(hash3(i+key),hash3(i+1.+key),mix(f,smoothstep(.0,1.,f),.31));
  }
  vec3 turbulence(float u,float key){
    float clock=age*ceil(8.7*period),c=floor(clock);
    float j=mod(c+1.,ceil(8.7*period));
    // The main leader wanders slowly, the fine corona changes faster.
    vec3 slow=jitter(u,5.,key+31.)*.82;
    vec3 a=jitter(u,13.,key+c*73.),b=jitter(u,13.,key+j*73.);
    vec3 high=mix(jitter(u,41.,key+c*47.+381.),jitter(u,41.,key+j*47.+381.),smoothstep(.42,.99,fract(clock)));
    return slow+.54*mix(a,b,smoothstep(.33,1.,fract(clock)))+.23*high;
  }
  vec3 line(float u,float key){
    float m=target.z,idx=target.w,offset=TAU*idx/branch.x;
    float angle=offset+age*TAU;
    float bell=4.*u*(1.-u);
    vec3 p=mix(first.xyz,last.xyz,u);
    if(m==1.)p+=spin(angle*2.-offset+TAU*u*1.52,1.14*bell,0.);
    if(m==2.){
      float a=angle+u*TAU;
      float elevation=.86*sin(TAU*u+offset)+.44*sin(age*TAU*2.+idx);
      p+=spin(a,1.79*cos(elevation),1.79*sin(elevation));
      bell=1.;
    }
    if(m==3.){
      float r=.73+.58*sin(3.141593*u)+.36*cos(9.*u);
      p=spin(angle+u*2.83,r,.16+4.57*u);
      p.y+=.46*sin(2.*angle)*u;
    }
    if(m==4.)p=first.xyz+spin(TAU*u,2.38,0.);
    if(m==5.){
      float h=.24+4.88*age;
      p=vec3((2.*u-1.)*(.46+.33*h),h+.61*bell,0.);
    }
    if(m==6.){
      float expand=sat((age-.36)*1.78);
      float r=.17+4.28*(1.-exp(-expand*3.23));
      p=spin(TAU*u,r*(1.-idx*.122),.17+idx*.22+.28*sin(TAU*u*5.+age*15.)*(1.-expand));
    }
    if(m==7.)p=spin(angle*2.-offset-u*TAU*1.31,.27+2.42*pow(u,1.44),.17+u*5.12);
    if(m==8.)p+=bell*vec3(0.,cos(4.*TAU*u-t*6.+offset),sin(4.*TAU*u-t*6.+offset))*.34;
    if(m==9.)p=spin(TAU*u*9.+angle,.41,.19+u*3.04);
    vec3 drift=turbulence(u,key);
    float scale=k==6.||m==9.?.052:k==9.?.16:k==0.||k==2.?.47:.28;
    if(m==2.)drift=sin(TAU*u*9.+angle)*.18*hash3(key)+sin(TAU*u*5.-angle)*.35*hash3(key+18.);
    if(m==4.||m==6.)scale*=.42;
    p+=drift*scale*bell*chaos;
    p.xz+=breeze*bell*(m==9.?.001:.032)*(.49+.38*sin(key+age*TAU));
    if(k==13.)p.y=.132+abs(drift.y)*.13*bell;
    return p;
  }
  void main(){
    float key=branch.y,twig=branch.z,stage=branch.w;
    float cut=hash(twig+key*2.71),far=hash(key+twig*9.73);
    bool forked=twig>0.;
    float pulse=sat((age-first.w)/max(.0001,last.w-first.w));
    if(last.w<.001||target.z==6.)pulse=1.;
    float after=(age-last.w)*period;
    float alpha=target.x>=1.?1.:1.-smoothstep(mix(last.w,target.x,.34),target.x,age);
    alpha*=step(first.w,age);
    if(k==16.)alpha*=smoothstep(.0,.09,age)*(1.-smoothstep(.82,.99,age));
    if(alpha<.001){gl_Position=vec4(0.,0.,-2.,1.);return;}
    float u=uv.x,base=.08+.82*cut;
    float lead=pow(pulse,.81);
    float j=forked?sat((lead-base)*7.):lead;
    float f=u*j;
    vec3 p;
    if(!forked){
      p=line(f,key);
    }else{
      vec3 anchor=line(base,key);
      vec3 flow=normalize(line(base+.021,key)-anchor+vec3(.00001));
      vec3 offset=normalize(hash3(key+twig*32.1)+vec3(.00001));
      vec3 dir=normalize(flow*.71+offset*.87+vec3(.00001));
      float size=(.32+far*1.42)*(k==9.?.32:k==13.?1.21:1.);
      if(stage>.5){
        float mark=.21+.52*hash(twig+34.);
        anchor+=dir*(size*mark)+jitter(mark,8.,key+twig)*.22*chaos*4.*mark*(1.-mark);
        dir=normalize(dir*.73+hash3(twig+33.)*.72+vec3(.00001));
        size*=.48;
      }
      p=anchor+dir*(f*size)+jitter(f,8.,key+twig+stage*19.)*.22*chaos*4.*f*(1.-f);
      p.xz+=breeze*f*f*.022;
      if(k==13.)p.y=.13+abs(p.y-anchor.y)*.091;
      alpha*=smoothstep(.0,.25,j)*(.48+.52*pow(.5+.5*cos(age*TAU*7.+key+twig*6.),2.));
    }
    float rf=k==13.?.65:1.;
    float amp=target.x>=1.?1.:1.+.84*step(0.,after)*exp(-max(.0,after)*6.);
    float voltage=volt*amp*(.79+.21*sin(age*TAU*9.+key));
    if(k==9.)voltage*=.81;
    if(k==10.)voltage*=.71;
    if(k==0.||k==2.||k==18.)voltage*=.86;
    float radius=stroke*(.19+.129*voltage)*target.y*rf;
    if(forked)radius*=mix(.48,.272,stage)*(.28+.72*(1.-u));
    vec4 eye=modelViewMatrix*vec4(p,1.);
    // The projected tangent controls the ribbon normal. A centred finite
    // difference keeps the core joined even across a sharp fork.
    vec3 tangent=forked?p-line(base,key):line(min(1.,f+.012),key)-line(max(.0,f-.012),key);
    vec2 delta=(mat3(modelViewMatrix)*tangent).xy;
    vec2 N=normalize(vec2(-delta.y,delta.x)+vec2(.0001));
    float size=length(modelViewMatrix[0].xyz);
    eye.xy+=N*position.y*radius*size;
    gl_Position=projectionMatrix*eye;
    float lit=target.x>=1.?1.:1.-smoothstep(.18,.93,age-last.w);
    if(forked)lit*=.6*(1.-smoothstep(.57,1.,u));
    float channel=target.x>=1.?peak(fract(u-age*2.+.5)-.5,18.)*.56:peak((1.-u)-after*5.7,8.)*step(0.,after);
    alpha*=smoothstep(.0,.12,p.y);
    beam=vec4(position.y,u,alpha*lit,voltage);
    profile=vec3(channel,stage,forked?1.:0.);
  }
`,ke=`
  varying vec4 beam;
  varying vec3 profile;
  void main(){
    float d=abs(beam.x),branch=profile.z;
    float aa=clamp(.66*fwidth(beam.x),.008,.41);
    float fil=1.-smoothstep(.019,.059+aa,d);
    fil*=.091/max(.091,aa+.04);
    float haze=exp(-d*5.)*(1.-smoothstep(.68,1.,d));
    float power=beam.w*(1.+.36*profile.x);
    float pulse=.85+.15*sin(beam.y*28.-age*TAU*13.);
    float feather=haze*(.41+branch*.15);
    vec3 rgb=deep*.6+mid*(.78+1.47*haze)*pulse;
    rgb+=tip*(.58*haze+fil*1.85+profile.x*.55);
    emit(rgb*power,beam.z*(feather+fil));
  }
`;var Me=`
  attribute vec4 first,last;
  varying vec4 power;
  varying vec2 uv0;
  void main(){
    float on=last.x,off=last.y,kind=last.z;
    float e=(age-on)*period;
    float alpha=rise(on,on+.037,age)*(1.-rise(off-.075,off,age));
    if(off==1.)alpha=1.;
    if(kind>0.)alpha=step(.0,e)*(1.-smoothstep(.15,.83,e));
    if(alpha<.001){gl_Position=vec4(-2.,-2.,0.,1.);return;}
    float size=first.w*(kind>0.?.75+1.85*(1.-exp(-4.3*max(.0,e))):1.6+.42*charge);
    vec3 world=first.xyz;
    vec4 view=modelViewMatrix*vec4(world,1.);
    uv0=position.xy;
    if(kind==2.){
      world.xz+=position.xy*size;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
    }else{
      view.xy+=position.xy*size*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*view;
    }
    power=vec4(alpha,e,kind,last.w);
  }
`,Te=`
  varying vec4 power;
  varying vec2 uv0;
  void main(){
    float d=length(uv0);
    if(d>1.)discard;
    float theta=atan(uv0.y,uv0.x+.00001);
    float t0=power.y;
    float veil=exp(-d*d*5.)*(1.-smoothstep(.71,1.,d));
    float glow=exp(-d*7.);
    float x=exp(-abs(uv0.y)*87.)*(1.-smoothstep(.09,.95,abs(uv0.x)));
    float star=pow(.5+.5*cos(6.*theta+.55*sin(theta*21.)+power.w),7.);
    if(power.z==2.){
      float tick=sqrt(sat(t0/.85));
      float rip=peak(d-.76*tick+.014*sin(23.*theta+9.*d),52.);
      float rays=pow(.5+.5*cos(29.*theta+sin(7.*theta+11.*d)*3.),8.);
      float split=peak(abs(fract(theta*2.7+.13*sin(d*21.+theta*2.))-.5)*d,93.);
      float light=.48*veil+.74*rip+.63*rays*veil+split*(1.-smoothstep(.28,.92,d));
      emit((mid*(.44+light)+tip*.21)*volt,power.x*light);
    }else if(power.z==1.){
      float light=2.1*glow+veil*.39+x*.73+star*glow;
      emit((mid*(.58+glow*.84)+tip*(x+glow))*volt,power.x*light);
    }else{
      float rim=peak(d-.23,50.);
      float core=1.-smoothstep(.02,.17,d);
      float flicker=.88+.12*sin(17.*theta+t*15.+power.w);
      float light=(.67*veil+glow+core+star*glow+.56*x+rim*.36)*flicker;
      vec3 c=mid*.84+tip*(glow+core+x*.41+rim*.53);
      emit(c*volt,power.x*light*(.74+.28*charge));
    }
  }
`,Pe=`
  attribute vec4 first,last;
  varying vec3 q;
  void main(){
    float life=last.x,idx=last.y;
    float h=hash(idx),f=hash(idx+73.),j=hash(idx+129.),a=h*TAU;
    bool continuous=last.z>.5;
    float sec=(age-first.w)*period;
    float u=continuous?fract(age*2.+f):(sec-j*.046)/life;
    if(u<=0.||u>=1.){gl_Position=vec4(-2.,-2.,0.,1.);return;}
    vec3 dir=vec3(cos(a),2.42*f-1.21,sin(a));
    if(first.y<.3)dir.y=abs(dir.y)+.61;
    vec3 vel=dir*(.55+2.67*j);
    vec3 p=first.xyz;
    if(continuous){
      p+=vel*(.63+.42*sin(TAU*u))+.42*spin(a+age*TAU,1.,u);
      p.y+=u*.61;
    }else{
      p+=vel*(1.-exp(-2.87*u))*.82;
      p.y-=3.26*u*u;
    }
    p.xz+=breeze*.12*u*u;
    vec4 eye=modelViewMatrix*vec4(p,1.);
    vec2 V=(mat3(modelViewMatrix)*(vel-vec3(0.,2.83*u,0.))).xy;
    vec2 D=normalize(V+vec2(.0001));
    float width=(.011+.024*j)*(continuous?.84:1.);
    float height=continuous?width:width*(1.+5.*(1.-u)*f);
    eye.xy+=(D*position.x*height+vec2(-D.y,D.x)*position.y*width)*length(modelViewMatrix[0].xyz);
    gl_Position=projectionMatrix*eye;
    float m=continuous?sin(u*3.141593)*.48:1.-smoothstep(.18,.98,u);
    q=vec3(position.xy,m*smoothstep(.03,.14,p.y));
  }
`,Ae=`
  varying vec3 q;
  void main(){
    float d=dot(q.xy,q.xy);
    emit(mix(tip*1.38,mid,sat(d))*volt,exp(-3.85*d)*q.z);
  }
`,Ve=`
  varying vec3 localPosition,eyePosition;
  void main(){
    localPosition=position;
    float radius=k==11.?1.77:k==10.?.39+.7*charge:k==17.?.53:.84;
    vec4 v=modelViewMatrix*vec4(position*radius+vec3(0.,k==17.?.61:2.65,0.),1.);
    eyePosition=v.xyz;
    gl_Position=projectionMatrix*v;
  }
`,je=`
  varying vec3 localPosition,eyePosition;
  void main(){
    vec3 N=normalize(cross(dFdx(eyePosition),dFdy(eyePosition))+vec3(.00001));
    float fres=pow(max(0.,1.-abs(dot(N,normalize(-eyePosition)))),2.);
    vec3 p=localPosition;
    float a=atan(p.x,p.z+.001);
    float field=p.y*17.+3.*sin(4.*a+p.y*7.+TAU*age)+1.2*sin(13.*a+TAU*age*2.);
    float fork=pow(.5+.5*sin(field+4.*TAU*age),11.);
    float intensity=.16+fres*.75+.41*fork;
    float life=k==11.?1.:charge;
    vec3 c=mix(deep,mid,.52+.31*fork)+tip*fres*.51;
    emit(c*volt,life*intensity);
  }
`,te=`
  varying vec3 localPosition,eyePosition;
  void main(){
    localPosition=position;
    vec4 v=modelViewMatrix*vec4(position,1.);
    eyePosition=v.xyz;
    gl_Position=projectionMatrix*v;
  }
`,oe=`
  varying vec3 localPosition,eyePosition;
  void main(){
    vec3 N=normalize(cross(dFdx(eyePosition),dFdy(eyePosition))+vec3(.00001));
    vec3 V=normalize(-eyePosition);
    float rim=pow(max(.0,1.-abs(dot(N,V))),3.);
    float spec=pow(abs(dot(N,normalize(V+vec3(-.43,.95,.6)))),17.);
    float glow=k==16.?exp(-abs(localPosition.y-.24-4.88*age)*3.):.24+.13*cos(localPosition.y*13.-TAU*age);
    vec3 col=vec3(.16,.11,.08)*(.6+.31*N.y)+mid*(glow*.76+rim*.31)+tip*(spec+.27*rim);
    emit(col,.97);
  }
`,Ue=`
  attribute vec4 first,last;
  varying vec2 uv0;
  varying vec4 drift;
  void main(){
    vec3 world=first.xyz;
    world.xz+=breeze*.035*(age-.5);
    float flash=0.;
    for(int i=0;i<3;i++){
      float contact=i==0?.30:i==1?.46:.69;
      float dt=age-contact;
      float x=i==0?0.:i==1?-1.42:.67;
      flash+=peak(dt,19.)*peak(x-world.x,.68);
    }
    vec4 eye=modelViewMatrix*vec4(world,1.);
    eye.xy+=position.xy*vec2(1.37,.61)*first.w*length(modelViewMatrix[0].xyz);
    gl_Position=projectionMatrix*eye;
    uv0=position.xy;drift=vec4(last.xy,flash,first.w);
  }
`,Fe=`
  varying vec2 uv0;
  varying vec4 drift;
  float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    float z=i.x+73.*i.y;
    return mix(mix(hash(z),hash(z+1.),f.x),mix(hash(z+73.),hash(z+74.),f.x),f.y);
  }
  void main(){
    vec2 p=uv0;
    vec2 q=p*vec2(3.77,2.1)+drift.xy*14.-vec2(.37*t,.18*t);
    float mist=noise(q)*.61+noise(q*2.1+.23*t)*.28+noise(q*5.1)*.11;
    float d=length(p)+.68*(.57-mist);
    float fade=1.-smoothstep(.49,.98,d);
    fade*=1.-smoothstep(.73,1.,max(abs(p.x),abs(p.y)));
    float light=mist*mist*(.73-.33*p.y)+drift.z*1.3;
    vec3 c=mix(vec3(.012,.019,.042),mid*.47,sat(light));
    c+=tip*drift.z*mist*.51;
    emit(c,fade*(.31+.47*mist));
  }
`;function ie(t,o,r){let x=new v.InstancedBufferGeometry().copy(t);return t.dispose(),x.instanceCount=r.length,o.forEach((c,f)=>{let h=new Float32Array(4*r.length);for(let d=0;d<r.length;d++)h.set(r[d].slice(f*4,f*4+4),d*4);x.setAttribute(c,new v.InstancedBufferAttribute(h,4))}),x}function Ce(t,o){let r=o.variant,x=o.duration,c=o.quality==="eco"?Math.max(2,o.lod|0):o.lod|0,{paths:f,poles:h,hits:d}=ee(r),e=l=>({value:l}),[a,i,p]=o.colors.map(l=>e(new v.Color(l))),g={t:e(0),age:e(0),k:e(r),period:e(x),seed:e((o.seed??o.id)%293),volt:e((o.voltage??1)*(o.style==="natural"?.81:1)),stroke:e(o.width??1),chaos:e(o.turbulence??1),breeze:e(new v.Vector2),endFade:e(1),charge:e(0),deep:a,mid:i,tip:p};function m(l,n,s,u,q,O=!0){let D=xe({uniforms:g,transparent:!0,side:v.DoubleSide,forceSinglePass:!0,depthWrite:!1,blending:O?v.AdditiveBlending:v.NormalBlending,colorspace:!1,vertex:pe+s,fragment:pe+be+u}),U=new v.Mesh(n,D);return U.name=l,U.renderOrder=q,U.frustumCulled=!1,t.add(U),U}let P=[],z=[],j=[],k=[1,.72,.51,.28][c],J=Math.max(0,Math.round((o.branches??7)*k)),L=(o.density??1)*k;f.forEach(({a:l,b:n,from:s,to:u,off:q,w:O,m:D,i:U,n:$},S)=>{let R=[...l,s,...n,u,q,O,D,U,$,31.7*S+7];if(P.push([...R,0,0]),D!==9)for(let G=S;G<J*(f.length>1?2:1);G+=f.length)P.push([...R,G+1,0]),c<2&&G%2===0&&P.push([...R,G+1,1])});let _=l=>new v.PlaneGeometry(2,2,l||1,1);if(r===0){let l=[];for(let n=0;n<Math.ceil(k*23);n++){let s=.391*n%1,u=.618*n%1;l.push([(s-.5)*6.23,5.99+.36*Math.cos(n*2.7),1.79*(u-.5),1.07+.56*u,s,u,0,0])}m("Thunderhead",ie(_(),["first","last"],l),Ue,Fe,2,!1)}m("Leader paths and corona",ie(_([119,88,57,35][c]),["first","last","target","branch"],P),ze,ke,5);function y(l,n,s,u){for(let q=0;q<s;q++)j.push([...l,n,.46+.48*(q*.618%1),j.length+1,+u,0])}for(let{p:l,size:n,on:s,off:u}of h)z.push([...l,n,s,u,0,z.length]);for(let{at:l,point:n,power:s}of d)z.push([...n,s,l,1,1,z.length]),n[1]<.5&&z.push([n[0],.122,n[2],s*1.31,l,1,2,z.length]),y(n,l,Math.floor(214*L*s),!1);if(d.length||y(F,0,Math.ceil(174*L),!0),z.length&&m("Terminal light and scorch",ie(_(),["first","last"],z),Me,Te,6),j.length&&m("Ion spray",ie(_(),["first","last"],j),Pe,Ae,7),new Set([10,11,17]).has(r)&&m("Charged dielectric",new v.SphereGeometry(1,Math.ceil(60*k),Math.ceil(34*k)),Ve,je,4),r===8){let l=new v.CylinderGeometry(.31,.38,3.37,Math.ceil(48*k)).translate(0,1.71,0),n=new v.TorusGeometry(.74,.218,14,Math.ceil(62*k)).rotateX(Math.PI*.5).translate(0,3.44,0);m("Insulated coil",l,te,oe,2,!1),m("Toroidal electrode",n,te,oe,3,!1)}if(r===16)for(let l of[-1,1]){let n=new v.CylinderGeometry(.041,.059,5.55,14).rotateZ(-l*Math.atan(.33)).translate(l*1.33,2.64,0);m("Diverging electrode",n,te,oe,3,!1)}let w=v.MathUtils.smoothstep;return(l,n=0,s=0)=>{let u=o.loop?l/x%1:Math.max(0,Math.min(1,l/x));g.t.value=u*x,g.age.value=u,g.breeze.value.set(n,s),g.charge.value=o.loop?.64+.31*Math.cos(u*Math.PI*4):w(u,0,.33)*(1-w(u,r===17?.36:.54,r===17?.61:.82)),g.endFade.value=o.loop?1:w(u,0,.117)*(1-w(u,.82,1))}}var rt=he({key:"electric",kinds:[de({kind:"electric",render:Ce,flat:se,camera:we,loopRestart:!0})]});export{rt as default};
