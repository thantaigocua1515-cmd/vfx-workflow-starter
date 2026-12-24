/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{n as he}from"./chunk-WCF6RCN4.js";import{g as pe,h as de}from"./chunk-K76UQU77.js";import"./chunk-RRLCB7T7.js";var{sin:f,cos:k,min:ge,max:me,sqrt:we,PI:_,exp:te,abs:Te}=Math,O=2*_,K=i=>me(0,ge(1,i)),ie=i=>i*i*(3-2*i),re=i=>{let c=f(i*79.691)*25739.774;return c-Math.floor(c)};function ae(i,c){let p=c/i.duration,x=Math.floor(i.variant/5),g=i.variant%5,{launch:y,hit:d,wave:A}=i.cine,m=(o,a)=>ie(K((p-o)/(a-o))),R=m(0,.063)*(1-m(.843,.997)),C=m(.02,y+.04),z=m(A+.04,.972),F=x===2?me(0,ge(p,A)-d-.043):0,G=p-F,h=m(y,d),M=ie(K((G-d)/.043))*(1-ie(K((G-d-.043)/.097))),v=c-i.duration*F,W=(p-d-F)*i.duration,X=(p-A)*i.duration,Y=p<d?0:te(-W*5.7),u=p<A?0:te(-X*4.8),T=g===3?-1:1,j=T*v*.43,q=x===2?m(A,A+.1):1,Z=[.86,.48,-.72,1.25,0][g],S=(.1+.9*C)*(1-.93*z),P=.24+.76*C,L=S*(1+.085*M),D=[];function N(o,a,r,t,e,s=0,n=0){D.push({x:o,y:2.7+a,z:r,rx:t*L,ry:e*L,angle:s,yaw:n})}switch(x){case 0:{let o=[1,3,2,4,1][g],a=(.018+.95*m(d-.022,d+.098))*(1-.38*z);for(let r=0;r<o;r++){let t=Z+(g===2?r*1.57:g===3?r*.76+j:0),e=g===1?(r-1)*1.23:0;N(-e*f(t),e*k(t),-.25*r,g===4?4.8:g===2?3.13:3.34,(o===1?1.86:o===3?.67:.82)*a,t,.13*f(v+r))}break}case 1:{if(g===1)for(let o of[-1,1])N(o*2*k(j*3)*(1-h),o*1.54*f(j*3)*(1-h),-.18,1.37+.53*h,1.37+.53*h,o*.54+j*.19);else N(0,0,-.23,1.97,1.97,[-.29,.1,.35,.64,-.83][g]+.16*f(j),.22*f(j));break}case 2:{let o=[1,2,1,1,3][g];for(let a=0;a<o;a++){let r=a*O/o+j,t=o>1?1.7*(1-m(y,d)*.65):0;N(t*k(r),t*.73*f(r),-.43*a,o>1?1.36:2.26,o>1?1.36:2.26,j*.28+a,O*.047*f(j+a))}break}case 3:case 5:{let o=x===3?2:3+g,a=x===3?[0,_/2,.14,.46,-.32][g]:_/2;for(let r=0;r<o;r++){let t=a+r*O/o,e=x===3?1.39:1.04-.077*g,s=(1+.14*M+.12*z)*(.57+.43*C),n=x===3&&g===1?.56:1;N(k(t)*3.35*s,f(t)*1.93*s,f(2*t)*.41+.25*k(j+r),e*n,e*(x===3&&g!==1?1.32:1),t+j*.39,-.83*k(t))}break}case 4:{let o=[0,.18*k(j*4),_/2,-.12,.36][g];if(N(0,0,-.18,g===2?2.45:g===3?2.68:3.68,(1.2+.63*P)*(1-.49*M),o,.12*f(j*2)),g===3)for(let r=0;r<5;r++){let t=O*r/5+j;N(3.43*k(t),2.13*f(t),.39*k(2*t),.82,.38,.35*f(t),-.37*k(t))}break}case 6:{N(0,0,-.43,2.51,2.51,j*.64+.37*g,.28*f(j));break}case 7:{let o=g===2?2:g===4?3:1;for(let a=0;a<o;a++){let r=(a-.5*(o-1))*(1-(g===2?.94:.18)*h);N(2.94*r,g===4?Te(r)*1.18-.48:0,-.39*a,o>1?1.58:2.65,o>1?1.58:2.65,j*(a%2?.69:-.71),.37*k(a+j))}break}}return{s:i,p,f:x,a:g,L:y,H:d,W:A,step:m,windGain:q,clock:v,age:W,wave:X,life:R,grow:C,charge:h,kick:M,hit:Y,burst:u,turn:T,θ:j,A:Z,wide:S,close:z,gates:D}}function se(i,c,p){let{s:x,p:g,f:y,a:d,L:A,H:m,W:R,step:C,clock:z,age:F,wave:G,life:h,grow:M,charge:v,kick:W,hit:X,burst:Y,turn:u,θ:T,A:j,wide:q,close:Z,gates:S}=i;if(h<=0)return;let P=x.lod<2,L=P?13:7,D=(o,a,r,t,e,s,n,l=0,b=O,w=0,I=2.7)=>{if(p==="Threads")return;let U=k(t),V=f(t);c(e,s,n,(ee,J)=>{let ne=l+b*ee,ce=o*k(ne),fe=a*f(ne);J[0]=ce*U-fe*V,J[1]=I+ce*V+fe*U,J[2]=w+r*f(ne)})},N=C(m,m+.12)*(1-C(R+.04,.927));for(let o=0;o<(P?3:1);o++){let a=(.85+.22*o+1.14*v+.24*W)*q;D(a,0,a,0,.048+.02*o,.35+.32*v,.32,z+o,O*.86,0,.076+o*.014)}if(G>=0)for(let o=0;o<3;o++){let a=.21+we(G+.002)*(5.42-.41*o);D(a,0,a,0,.26-.075*o,te(-G*2.7),.81-o*.31,0,O,0,.084+.039*o)}if(F>=0){let o=.14+4.9*(1-te(-F*2.46));D(o,o,0,0,.25,te(-3.23*F),.56,0,O,.21),D(o*.86,o*.5,o*.7,j,.077,te(-F*2.64),.89)}if(y===0)for(let o=0;o<S.length;o++){let a=S[o],r=k(a.angle),t=f(a.angle),e=o%2===1?-1:1,s=.96*(K((g-A)/(m-A))**2-1+C(m,m+.064)*1.36);for(let n=-1;n<=1;n++)c(n===0?.37:.067,C(A-.035,A+.04)*(1-C(m+.014,m+.119)),n===1?.28:.9,(l,b)=>{let w=e*(s-.98*(1-l))*4.1,I=.32*w*w*.083+n*.18*(1-l);b[0]=a.x+r*w-t*I,b[1]=a.y+t*w+r*I,b[2]=.44+.51*k(l*_)});for(let n=0;n<6;n++){let l=n%2?-1:1,b=(n-2.5)*.043;c(n<2?.13:.058,(.93-.08*n)*N,.16+n*.09,(w,I)=>{let U=(w-.5)*2,V=f(w*_),ee=a.rx*U,J=l*a.ry*V*(1.07+b+.1*f(w*15+z*3+n))+.038*f(w*61+z+n*33);I[0]=a.x+r*ee-t*J,I[1]=a.y+t*ee+r*J,I[2]=.15*f(z+n+U*5)+.07})}}else if(y===1){let o=S[0].angle,a=k(o),r=f(o);for(let t=0;t<L+5;t++){let e=t*2.39996+z*(1+t%3)*.65,s=re(t+3),n=q*(2.1+s*1.83),l=d===3&&t%2?-.76:.33;c(.083+s*s*.36,.8-.25*s,s*.57,(b,w)=>{let I=e+b*5.1,U=k(I)*n,V=f(I)*n*l+.093*k(I*3+t);w[0]=U*a-V*r,w[1]=2.7+U*r+V*a,w[2]=f(I)*n-.65})}for(let t=0;t<(d===2?14:7);t++){let e=t%2?-1:1;c(.17,(d===2?.72:.46)*N,.51+t%3*.19,(s,n)=>{let l=z*3+12*s+t,b=f(l)*(.11+s*.44),w=s*e*3.1;n[0]=a*b-r*w,n[1]=2.7+r*b+a*w,n[2]=.12+k(l)*.34})}}else if(y===2){for(let o of S)for(let a=0;a<3;a++){let r=(a+1)*u,t=F<0?v:1,e=_*.5+z*.16*u+r*(1-t)*O*.75+(G>0?G*r:0);c(a===0?.17:.104,1,.62,(s,n)=>{n[0]=o.x+k(e)*o.rx*(s-.075)*(1-.19*a),n[1]=o.y+f(e)*o.ry*(s-.075)*(1-.19*a),n[2]=o.z+.31})}if(d===2){let o=f(3*F)*.73;for(let a=0;a<5;a++)c(.088,.88,.72,(r,t)=>{t[0]=3.7*r*f(o)+.068*(a-2)*r,t[1]=4.77-3.7*r*k(o),t[2]=.48+r*.09})}for(let o=0;o<4;o++)D(q*(2.67+.1*o),1.96*q,1.72,.54*o,.055,.69,.34,z*.78+o,_*1.43)}else if(y===3||y===5){let o=y===5?4:9;for(let a=0;a<S.length;a++){let r=S[a],t=Math.atan2(r.y-2.7,r.x);for(let e=0;p!=="Rings"&&e<o;e++){let s=e===0?1:1-.067*(e%4),n=K(v*s+.41*C(m,m+.09)),l=C(A-.047,A+.024)*(1-C(m+.038,m+.246)),b=1-.92*C(m+.069,m+.248);c(e===0?.44:.114,l*(1-.054*e),e===0?.88:.2+e*.033,(w,I)=>{let U=n*(1-b+b*w),V=f(U*_),ee=(y===3?[8,1,1,16,3]:[1,2,1,6,13])[d],J=(e===0?0:k(e*3.44+U*ee+z*3)*(.37+.05*d))+(y===3&&d===2?1.53:a%2?.24:-.24);I[0]=r.x*(1-U)-f(t)*J*V,I[1]=2.7+(r.y-2.7)*(1-U)+k(t)*J*V,I[2]=r.z*(1-U)+V*(.42+.47*f(e*3.44+U*ee+z*3))})}for(let e=0;p!=="Threads"&&e<(P?2:1);e++){let s=1.09+.071*e,n=k(r.angle),l=f(r.angle);c(.061,.82,.62,(b,w)=>{let I=b*_*1.74+z*(e?-.61:.67)+a+e*3,U=k(I)*s*r.rx,V=f(I)*s*r.ry;w[0]=r.x+k(r.yaw)*(U*n-V*l),w[1]=r.y+U*l+V*n,w[2]=r.z-f(r.yaw)*(U*n-V*l)+.012})}}}else if(y===4){let o=S[0];for(let a=0;a<L+1;a++){let r=a%2?-1:1,t=a/(L+1);c(.07+.14*t,.85-.52*t,.07+.61*t,(e,s)=>{let n=o.rx*(2*e-1)*1.13,l=(1.03+t*.51)*f(_*e)*o.ry*r+.12*f(9*e+z*4+a);s[0]=n*k(o.angle)-l*f(o.angle),s[1]=2.7+n*f(o.angle)+l*k(o.angle),s[2]=.3*k(6*e+a+z)})}for(let a=0;a<9;a++){let r=O*a/9;c(.107,.72*C(A,A+.08)*(1-C(m,m+.08)),.33,(t,e)=>{let s=v*(.48+.52*t),n=4.23*(1-s),l=r+s*(d===4?3.1:1.23);e[0]=k(l)*n,e[1]=2.7+.66*n*f(l),e[2]=.74+n*.4})}}else if(y===6){let o=[6,3,4,9,7][d];for(let a=0;a<(d===2?3:2);a++){let r=T*(a%2?-1:1),t=q*(2.96-.19*a)+.33*(1-v);for(let e=0;e<o;e++){let s=e*2/o*_+r;c(.116,.91,.41+.23*a,(n,l)=>{let b=t*((1-n)*f(s)+n*f(s+O/o)),w=t*((1-n)*k(s)+n*k(s+O/o));l[0]=w,l[1]=2.7+b*k(a*1.17),l[2]=.21+b*f(a*1.17)})}}}else{let o=6+d*2;for(let a=0;a<o;a++){let r=O*a/o+T*.84,t=.49+.51*(a%2);for(let e=0;e<(P?3:2);e++)c(e===2?.27:.083,.76,.14+.24*e,(s,n)=>{let l=r+f(s*O)*(.35+e*.067)+.46*k(s*_+z*.85),b=(.7+f(s*_)*(2.18+.63*t+.72*N))*q;n[0]=k(l)*b,n[1]=2.7+.74*f(l)*b,n[2]=.25+f(s*O+a+z)*1.16})}}}var{sin:Q,cos:H,PI:le,abs:ze,max:je,min:Ce,exp:Ae,sqrt:qe}=Math,$=2*le;function ue(i,c,p,x=0,g=0){let y=ae(c,p),{clock:d,life:A,grow:m,age:R,charge:C,wave:z,hit:F,burst:G,f:h,a:M,gates:v}=y;if(A<=0)return;let W=i.globalAlpha*A,X=c.lod<2,[Y,u,T]=c.colors,j=X?178:79,q=t=>re(t+.017*(c.seed??c.id)),Z=(t,e)=>i.lineTo(t*H(e),t*Q(e));i.save();function S(t,e){i.globalAlpha=K(W*e),i.fillStyle=t,i.fill()}function P(t,e,s){i.globalAlpha=K(W*e),i.strokeStyle=t,i.lineWidth=s,i.stroke()}function L(t,e,s,n=s,l=0){i.beginPath(),i.ellipse(t,e,s,n,l,0,$)}function D(t,e,s,n,l){if(l<.005||s<.001)return;let b=i.createRadialGradient(t,e,0,t,e,s);b.addColorStop(0,n),b.addColorStop(.38,n+"6a"),b.addColorStop(1,n+"00"),L(t,e,s),S(b,l)}function N(){if(i.beginPath(),h===0||h===4)for(let t of[-1,1])for(let e=0;e<78;e++){let s=t*(e/38.5-1),n=t*.914*(1-s*s);i.lineTo(s,n+(h===0?.049*Q(19*s-d):.005)*(1-ze(s))+.027*q(e))}else if(h===6){let t=[6,3,4,9,7][M];for(let e=0;e<t;e++)Z(1,$*e/t)}else for(let t=0;t<120;t++){let e=$*t/120;Z(.979+(h===7?.19*Q((6+2*M)*e):h===5||h===3?.056*H(d*3+e*7):0),e)}i.closePath()}for(let t of v){i.save(),i.translate(t.x,t.y-.14*t.z),i.scale(H(t.yaw),1),i.rotate(t.angle),i.scale(t.rx,t.ry),i.globalCompositeOperation="lighter",D(0,0,1.48,u,.62),i.globalCompositeOperation="source-over",N(),S("#030519",1),i.save(),i.clip(),i.globalCompositeOperation="lighter";for(let e=0;e<(X?16:7);e++){let s=.86*(2*q(e+8)-1);D(s,s*.56+.19*H(d*.62+e*7),q(e+13)*.361+.36,e%2?u:Y,.17)}i.beginPath();for(let e=0;e<j/v.length+29;e++){let s=2*q(e+35)-1,n=2*q(e+52.1)-1,l=.009*q(e+59)+.001;i.rect(s+.02*Q(d+e),n,l,l)}if(S("#e0f6ff",.85),h===0||h===1){let e=h===0?-.12:0,s=h===0?-.19:0,n=h===0?.29:.64;i.save(),i.translate(e,s),h===0&&i.scale(.57,1),D(0,0,n*1.41,u,.93),L(0,0,n),P(T,.86,.031),i.globalCompositeOperation="source-over";let l=i.createRadialGradient(.1,-.08,n*.55,0,0,n);l.addColorStop(0,"#000110"),l.addColorStop(1,Y),S(l,1),i.beginPath(),i.arc(0,0,n,.63*le,le*1.14),P(T,.83,.013),P(u,.38,.052),i.restore()}else if(h===2){i.beginPath();for(let e=0;e<60;e++){let s=$*e/60;i.moveTo(.92*H(s),.92*Q(s)),Z(e%5?.84:.68,s)}P(T,.97,.014);for(let e of[.11,.43,.78,.96])L(0,0,e),P(T,.84,.013);i.beginPath();for(let e=0;e<=180;e++){let s=$*e/180;Z(.48+.19*H(s*12+d),s)}P(u,.96,.027)}else if(h===4){i.scale(.55,1),D(0,0,.92,u,.83),i.beginPath();for(let e=0;e<87;e++){let s=$*e/87+.047*d;i.moveTo(.78*H(s),.78*Q(s)),Z(.21+q(e)*.27,s)}P(T,.68,.018),L(0,0,.81),P(u,.73,.027),L(0,0,.18-.06*F,.39),i.globalCompositeOperation="source-over",S("#000111",1),P(T,.9,.025),D(-.18,.27,.11,T,.87)}else if(h===6)for(let e=0;e<19;e++){let s=e*$/19;i.beginPath();for(let n=0;n<=20;n++)Z(n/20,s+.04*q(n+e));P(e%2?u:T,.23+.63*C,.014)}else{for(let e=0;e<5;e++){i.beginPath();for(let s=0;s<=40;s++)Z(.05+s/38,1.257*e+s*.142+d);P(e%2?u:T,.76,.019)}D(0,0,.48,T,.79)}i.restore(),i.globalCompositeOperation="lighter",N(),P(u,.51,.092),P(T,.92,.013),i.restore()}i.globalCompositeOperation="lighter";let o=[0,0,0];se(y,(t,e,s,n)=>{if(e<.003)return;i.beginPath();let l=X?48:32;for(let b=0;b<=l;b++)n(b/l,o),i.lineTo(o[0]+.061*o[2],o[1]-.17*o[2]);P(u,e*.4,t*.87),P(s>.47?T:u,e,t*.31),t>.094&&P("#fffbef",e*.72,t*.12)});let a=[x*y.windGain,g*y.windGain];for(let t=0;t<(X?279:117);t++){let e=q(t)*$,s=q(t+79),n=q(t+277),l=je(0,R-.034*s),b=R<0?(.78+2.81*n)*(1.36-C*.68):(.9+5.18*s)*(1-Ae(-2.87*l))*(h===2?3.77:1),w=e+(R<0?d+n*3:0),I=H(w)*b+a[0]*.072*l*l,U=2.7+.74*Q(w)*b-(2.7+a[1]*.031)*l*l;if(U<.08)continue;let V=(R<0?.46*m:1-K(l/1.26))*n;i.beginPath(),i.moveTo(I,U),i.lineTo(I+.2*n*H(w),U+.2*n*Q(w)),t%6===0&&R>=0&&(i.lineTo(I+.091*n*Q(w),U-.142*n*H(w)),i.closePath(),S(u,V*.46)),P(t%3?T:u,V,.009+.019*s)}let r=F+.64*G+(R<0?C*.4:0);D(0,2.7,2.76,u,.75*r),D(0,2.7,1.26,T,r),D(0,2.7,.55,"#ffffff",r),i.restore()}import*as B from"three";import*as E from"three";function ye(i){let c=new E.InstancedBufferGeometry().copy(new E.PlaneGeometry(2,2)),p=new E.InstancedBufferAttribute(new Float32Array(28),4).setUsage(E.DynamicDrawUsage),x=new E.InstancedBufferAttribute(new Float32Array(28),4).setUsage(E.DynamicDrawUsage);return c.setAttribute("pose",p),c.setAttribute("shape",x),i("Event horizons",c,`
    attribute vec4 pose,shape;
    varying vec2 q;
    varying vec3 ray;
    varying float serial;
    void main(){
      serial=shape.w;
      q=position.xy*1.35;
      float c=cos(pose.w),s=sin(pose.w);
      float y=shape.z;
      vec3 U=vec3(c*cos(y),s,-c*sin(y));
      vec3 V=vec3(-s*cos(y),c,s*sin(y));
      vec3 N=cross(U,V);
      vec3 world=pose.xyz+q.x*shape.x*U+q.y*shape.y*V;
      vec3 eye=(vec4(cameraPosition,1.)-modelMatrix*vec4(world,1.)).xyz;
      ray=eye*mat3(modelMatrix)*mat3(U,V,N);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
    }`,`
    varying vec2 q;
    varying vec3 ray;
    varying float serial;

    float silk(vec2 p){
      vec2 u=rot(.86)*p;
      float n=.52*cloud(p)+.25*cloud(2.07*u);
      n+=.14*cloud(4.86*p);
      if(level<2.)n+=.074*cloud(9.86*u)+.04*cloud(19.8*p);
      return n;
    }
    float stars(vec2 p,float cut){
      vec2 cell=floor(p);
      vec2 d=fract(p)-.5-.54*(vec2(hash(cell),hash(cell+31.7))-.5);
      float pick=hash(cell+77.);
      float intensity=.51+.49*sin(clock*1.33+pick*2178.);
      float flake=exp(-dot(d,d)*(176.+168.*pick));
      return flake*step(cut,pick)*(.68+intensity);
    }
    vec3 cosmos(vec2 p,vec2 parallax){
      vec2 n=rot(.32*programID+serial)*p;
      vec2 field=n-parallax*.24+vec2(seed*9.3,.04*clock);
      float a=silk(3.12*field);
      float b=silk(6.7*field+vec2(.13*clock+a,a*2.7));
      float rip=exp(-4.2*abs(n.y+.19*sin(4.3*n.x+clock*.28)+.87*(b-.48)));
      vec3 gas=mix(abyss,plasma*(.29+1.12*pow(a,3.)),b*b);
      vec3 sky=abyss*.126+gas*(.11+1.08*rip);
      sky+=sun*.27*rip*smoothstep(.43,.88,a*b+.28*a);
      float glints=stars(19.*(p-.35*parallax)+serial,.82);
      if(level<2.)glints+=.52*stars(41.*(p-.6*parallax),.64);
      return sky+glints*(sun*.89+vec3(.62));
    }
    vec3 world(vec2 p,vec3 sky){
      // Spherical terminator, thin atmosphere and auroral belts.
      float r=length(p);
      vec3 normal=normalize(vec3(p,sqrt(max(.0,1.-dot(p,p))))+vec3(.0001));
      vec3 l=normalize(vec3(-.84,.64,-.42));
      float shine=dot(normal,l);
      vec2 attr=vec2(atan(normal.z,normal.x+.00001)*.78,asin(clamp(normal.y,-.999,.999)));
      float continents=silk(attr*4.74+vec2(clock*.14,0.));
      float curl=.43+.57*cloud(vec2(7.7*attr.x-clock*.17,59.*attr.y+18.*continents));
      vec3 surface=mix(abyss*.19,sun*.68+plasma*.83,continents*curl);
      surface*=.07+max(0.,shine);
      float halo=exp(-17.*abs(1.-r))*(.065+.87*max(.0,shine));
      return mix(surface,sky,smoothstep(.994,1.,r))+(sun+plasma)*halo*1.29;
    }
    void main(){
      vec2 par=normalize(ray+vec3(.0001)).xy;
      vec2 p=q;
      float r=length(p)+.0001,phi=atan(p.y,p.x+.00001);
      float noise=cloud(12.*p+.37*clock)-.5;
      float spread=.013+.027*hit;
      float d=r-.969;
      float gear=0.,jitter=0.,cut=0.;
      float polygon=edition==.0?6.:edition==1.?3.:edition==2.?4.:edition==3.?9.:7.;
      if(family==0.){
        float seam=.062*noise+.039*sin(9.*p.x-clock*1.3);
        d=abs(p.y-seam)-.9*max(.0,1.-p.x*p.x)+max(.0,abs(p.x)-1.);
        d=max(d,abs(p.x)-1.);
      }
      if(family==1.)d=r-.944;
      if(family==2.)d=r-.96;
      if(family==3.||family==5.)d+=.061*noise+.028*sin(phase*26.+7.*phi);
      if(family==4.)d=max(abs(p.y)-.91*max(.0,1.-p.x*p.x),abs(p.x)-1.)+.017*noise;
      if(family==6.){
        float sector=TAU/polygon,arc=mod(phi+.5*sector,sector)-.5*sector;
        d=r*cos(arc)-.85;
        vec2 uv=vec2(phi*(17.+edition)/TAU+.041*sin(r*21.+phi*7.)+.09*noise,r);
        float faults=abs(fract(uv.x)-.5)*r;
        cut=line(faults,.008)*smoothstep(.035,.2,charge+.082*age-r*.4);
        cut+=.46*line(faults-.046,.007)*smoothstep(.47,1.,r);
        jitter=floor(uv.x)*.47;
      }
      if(family==7.)d+=.23*sin(phi*(6.+2.*edition)-3.*r)+.071*noise;
      if(d>.22)discard;
      vec2 coord=p-(.1+spread)*par;
      if(family==1.){
        float lens=.25/(r+.04);
        coord=rot(.4*clock-lens)*coord*(1.+lens);
      }
      if(family==6.)coord=rot(jitter)*coord+vec2(.063*cos(jitter),.12*sin(jitter+age));
      float strength=1.-smoothstep(.0,.21,d);
      vec3 sky=cosmos(coord,par);
      float halo=line(d,.074),thread=line(d,.008);
      if(family==0.){
        vec2 uv=rot(.32*edition)*coord;
        uv.y*=1.-.41*smoothstep(.0,1.,abs(coord.x));
        uv.x*=2.02;
        sky=world((uv-vec2(-.14,-.27))/.53,sky);
      }
      if(family==1.){
        float ring=abs(r-.636+.018*sin(phi+.9*clock));
        float burn=.64+.29*noise+.085*sin(217.*r-.82*clock+8.*phi);
        float acc=line(ring,.037)*(.67+.24*cos(phi)+.29*sin(5.*phi-clock));
        sky*=smoothstep(.624,.677,r);
        vec2 dst=p;
        dst.y+=-.1-abs(sin(phi))*.16;
        float fabric=length(vec2(dst.x,3.9*dst.y));
        float belt=(.55+.45*sin(92.*fabric+11.*phi-4.*clock))*(1.-smoothstep(.64,1.52,fabric));
        belt*=smoothstep(.71,.95,fabric);
        sky+=(plasma*.85+sun*.16)*burn*(line(ring,.24)*.37+belt*1.75+1.2*acc);
        sky+=sun*(line(ring,.012)+.23*belt);
        sky*=smoothstep(.57,.631,r);
        thread*=.23;halo*=.19;
      }
      if(family==2.){
        float u=phi/TAU;
        float teeth=abs(fract(u*60.+.05*clock)-.5);
        float pend=abs(fract(u*12.+.01*clock)-.5);
        gear=.56*line(r-.75,.006)+.56*line(r-.927,.006);
        gear+=line(teeth,.032)*smoothstep(.82,.87,r)*step(r,.927);
        gear+=.93*line(pend,.029)*smoothstep(.71,.76,r)*step(r,.935);
        gear+=.48*line(r-.31-.025*sin(23.*phi+3.*clock),.011);
        gear+=.82*line(r-.065,.019);
        float petals=abs(cos(6.*phi+clock*.32));
        gear+=.6*line(r-.39-.26*petals,.009);
        sky*=.47;
      }
      if(family==3.||family==5.||family==7.){
        float a=3.*phi-16.*r+2.7*clock;
        float spiral=pow(.5+.5*cos(a+5.*noise),5.)*.26;
        sky+=(plasma+sun*.075)*(spiral+.47*line(.23*r,.086));
        sky+=sun*.7*line(r,.128)*(.23+.91*charge);
      }
      if(family==4.){
        vec2 uv=coord*vec2(1.83,1.);
        float radius=length(uv),spiral=atan(uv.y,uv.x+.0001);
        float fiber=.36+.64*cloud(vec2(spiral*31.,4.*radius-clock*.37));
        float iris=1.-smoothstep(.74,.82,radius);
        float pupil=length(uv*vec2(2.12+.86*hit,.87));
        vec3 inner=(plasma*1.12+sun*.17)*fiber*(.24+.56*line(radius-.43,.23));
        sky=mix(sky*.16,inner+sky*.46,iris);
        sky+=sun*.43*line(radius-.782,.013);
        sky*=smoothstep(.42,.45,pupil);
        sky+=sun*(.52*line(pupil-.44,.025)+.72*line(length(uv-vec2(-.23,.26)),.07));
      }
      if(family==6.)sky+=cut*(sun*.65+plasma*.46)+.063*sun*cos(jitter);
      float tint=.52+.44*sin(4.*phi-2.*clock);
      vec3 light=mix(plasma,sun,tint*.42);
      float heat=1.03+.48*noise+.15*sin(23.*phi+5.*noise-clock);
      vec3 col=max(vec3(.0),sky)+light*(halo*.49*heat+gear*1.19)+thread*(sun+.5*plasma)*1.63;
      col+=(.5*hit+.23*burst)*sky;
      float alpha=life*strength;
      if(alpha<.03)discard;
      gl_FragColor=vec4(grade(col),alpha);
      FINAL
    }`,3,!0),({gates:g})=>{c.instanceCount=g.length;for(let y=0;y<g.length;y++){let d=g[y];p.setXYZW(y,d.x,d.y,d.z,d.angle),x.setXYZW(y,d.rx,d.ry,d.yaw,y)}p.needsUpdate=x.needsUpdate=!0}}import*as oe from"three";function ve(i,c){let p=new oe.InstancedBufferGeometry().copy(new oe.PlaneGeometry(1,1)),x=3+Math.max(70,Math.floor((c.density??1)*(c.lod<2?1350:750)));p.instanceCount=x,p.setAttribute("serial",new oe.InstancedBufferAttribute(Float32Array.from({length:x},(g,y)=>y),1)),i("Time glass and embers",p,`
    attribute float serial;
    varying vec4 dust;
    varying vec2 pt;
    void main(){
      float j=serial;
      float a=hash(vec2(j,seed)),b=hash(vec2(j,seed+7.)),c=hash(vec2(j,seed+23.17)),d=hash(vec2(j,seed+19.11));
      vec3 p=vec3(0.,2.7,0.);
      float intensity=0.,angle=0.,kind=0.;
      vec2 extent=vec2(0.);
      float spin=a*TAU;
      if(j<3.){
        p.z=.53;
        float on=age<.0?0.:1.;
        float glint=charge*(1.-on);
        if(j<.5){
          intensity=sat(.38*glint+1.23*hit+.59*burst);
          extent=vec2(1.+6.*hit+3.*burst+1.53*glint);
        }else if(j<1.5){
          intensity=.71*hit+.23*burst;
          extent=vec2(13.,.6);
          angle=family==0.?.86-.13*edition:.0;
        }else{
          intensity=.31*glint+.57*hit;
          extent=vec2(7.5,.18);
          angle=1.45;
        }
      }else if(c<.42){
        // The dust velocities are functions of the master clock, including
        // the time-stop plateau. The orbit tightens during the intake.
        float q=fract(clock*.36+b);
        float radius=(1.-q)*3.02+.47+2.42*(1.-charge);
        if(age>=.0)radius+=sat(age)*2.1;
        float theta=spin+2.07*clock+5.*q;
        p+=vec3(cos(theta),.74*sin(theta),.72*cos(theta*1.3+b*8.))*radius;
        p.xz+=breeze*.044*q;
        angle=theta+1.57;
        intensity=(.39+b*.62)*sin(q*3.14159)*grow;
        extent=vec2(.034+.16*d*d,.015+b*.048);
        kind=1.;
      }else{
        float k=max(0.,age-(family==2.?.019:.14)*d);
        float speed=(1.2+5.7*b)*(family==2.?4.4:1.);
        float sweep=family==0.?mix(spin,.89+floor(a*2.)*3.14159+.44*(c-.6),.33):spin;
        float dr=(1.-exp(-k*2.7))*speed;
        if(family==6.)dr+=1.46*d;
        p+=vec3(cos(sweep),sin(sweep)*.73,(d-.36)*1.5)*dr;
        p.z+=.39;
        p.xz+=.129*breeze*k*k;
        p.y-=k*k*(family==2.?6.3:2.67);
        angle=sweep;
        intensity=step(.0,age-.016*b)*(1.-smoothstep(.2+b*.4,1.3+b*.75,k))*smoothstep(.0,.17,p.y);
        if(c>.894||family==6.&&c>.73){
          kind=2.;
          angle+=k*(a-.5)*13.;
          float w=family==6.?.45:.24;
          extent=vec2(.11+w*d*d,.07+w*b*b)*intensity;
        }else{
          kind=1.;
          extent=vec2(.09+.65*b*exp(-k*2.),.024+.066*d)*intensity;
        }
      }
      vec4 mv=modelViewMatrix*vec4(p,1.);
      mv.xy+=rot(-angle)*(position.xy*extent)*length(modelViewMatrix[0].xyz);
      dust=vec4(intensity,kind,b,c);
      pt=2.*uv-1.;
      gl_Position=projectionMatrix*mv;
    }`,`
    varying vec4 dust;
    varying vec2 pt;
    void main(){
      if(dust.x<.005)discard;
      vec3 col=mix(plasma,sun,dust.z*.72);
      float alpha=dust.x*life;
      if(dust.y<.5){
        float r=length(pt);
        float core=line(r,.083)*2.1;
        float ray=line(min(abs(pt.x),abs(pt.y)),.017)*(1.-smoothstep(.07,.89,r));
        col=mix(plasma,sun,sat(core+ray));
        alpha*=core+ray+.58*line(r,.34)*(1.-smoothstep(.56,.96,r));
        col*=2.;
      }else if(dust.y<1.5){
        float r=length(pt);
        alpha*=line(r,.48)*(1.-smoothstep(.69,1.,r));
        col+=sun*line(r,.28)*1.24;
      }else{
        // Broken panes have unequal facets with a polished edge.
        float edge=max(abs(pt.y+.15*pt.x)-.53*(pt.x+1.),pt.x-.69+.34*pt.y);
        edge=max(edge,abs(pt.y)-.64+.1*pt.x);
        edge=max(edge,pt.x-.63-.5*pt.y);
        if(edge>.0)discard;
        float light=step(pt.y,.19*pt.x-.12)+.32*step(.07+pt.y*1.21,pt.x);
        col=mix(abyss,col,.11+.39*light+.21*dust.w)+sun*.78*line(edge,.089);
        alpha*=.36+.32*light;
      }
      gl_FragColor=vec4(grade(col),sat(alpha));
      FINAL
    }`,5)}var be=`
  uniform vec3 abyss,plasma,sun;
  uniform vec2 breeze;
  uniform float clock,phase,age,wave,charge,grow,hit,burst,life,level,seed,edition,programID,family,styleId,chaos;
  const float TAU=6.28318530718;
  float line(float d,float w){return exp(-abs(d)/w);}
  vec3 grade(vec3 col){
    if(styleId==1.)return mix(col,vec3(dot(col,vec3(.25,.65,.1))),.25)*.87;
    if(styleId==2.)return floor(col*11.+.35)/10.;
    if(styleId==3.)return floor(col*4.+.39)/4.;
    return col;
  }
`;function ke(i,c,p){let x=[68,51,37,24][c.lod]||48,g=61*(x+1)*2,y=new B.BufferGeometry,d=[];function A(h,M){let v=new B.BufferAttribute(new Float32Array(g*M),M).setUsage(B.DynamicDrawUsage);return y.setAttribute(h,v),v}let m=A("position",3),R=A("slope",3),C=A("strip",4);for(let h=0;h<61;h++)for(let M=0;M<x;M++){let v=2*(h*(x+1)+M);d.push(v,v+1,v+3,v+3,v+2,v)}y.setIndex(d),i(p||"Caustics and cutting edges",y,`
    attribute vec3 slope;
    attribute vec4 strip;
    varying vec4 detail;
    varying float side;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);
      vec3 tangent=mat3(modelViewMatrix)*slope;
      vec2 n=normalize(vec2(-tangent.y,tangent.x)+vec2(.000001));
      float taper=.17+.83*sqrt(max(.0,sin(abs(strip.x)*3.14159)));
      side=sign(strip.x);
      mv.xy+=n*strip.y*.5*side*taper*length(modelViewMatrix[0].xyz);
      detail=vec4(abs(strip.x),strip.z,strip.w,taper);
      gl_Position=projectionMatrix*mv;
    }`,`
    varying vec4 detail;
    varying float side;
    void main(){
      float f=detail.x;
      float tear=cloud(vec2(13.*f-2.7*clock,side*3.+clock));
      float edge=side+.19*(tear-.5)*chaos;
      float core=line(edge,.16),aura=line(edge,.52);
      float cap=.69+.31*sin(f*23.54+tear-clock*4.);
      vec3 col=mix(plasma,sun,detail.z*.61)*(.38+cap)+sun*core*1.76;
      float opacity=(1.03*core+.74*aura)*detail.y*life*detail.w*(.7+tear*.54);
      opacity*=1.-smoothstep(.72,.99,abs(side));
      gl_FragColor=vec4(grade(col),sat(opacity));
      FINAL
    }`,4);let z=[0,0,0],F=0;function G(h,M,v,W){if(M<.003||F>=61)return;let X=2*F*(x+1);for(let u=0;u<=x;u++){let T=X+u*2,j=u/x;W(j,z),m.setXYZ(T,z[0],z[1],z[2]),m.setXYZ(T+1,z[0],z[1],z[2]),C.setXYZW(T,j+1e-5,h,M,v),C.setXYZW(T+1,-j-1e-5,h,M,v)}let Y=m.array;for(let u=0;u<=x;u++){let T=X+u*2,j=(u?T-2:T)*3,q=(u<x?T+2:T)*3,Z=Y[q]-Y[j],S=Y[q+1]-Y[j+1],P=Y[q+2]-Y[j+2];R.setXYZ(T,Z,S,P),R.setXYZ(T+1,Z,S,P)}F++}return h=>{if(F=0,se(h,G,p),y.setDrawRange(0,F*x*6),!!F)for(let M of[m,C,R])M.clearUpdateRanges(),M.addUpdateRange(0,F*(x+1)*2*M.itemSize),M.needsUpdate=!0}}function xe(i,c){let p=G=>({value:G}),x=Math.min(3,Math.max(0,c.lod|0)),[g,y,d]=c.colors.map(G=>new B.Color(G)),A={abyss:p(g),plasma:p(y),sun:p(d),breeze:p(new B.Vector2),clock:p(0),phase:p(0),age:p(0),wave:p(0),charge:p(0),grow:p(0),hit:p(0),burst:p(0),life:p(0),level:p(x),seed:p((c.seed??c.id)%703*.431),edition:p(c.variant%5),programID:p(c.variant),family:p(Math.floor(c.variant/5)),styleId:p({natural:1,stylized:2,toon:3}[c.style]||0),chaos:p(c.turbulence??1)};function m(G,h,M,v,W,X=!1){let Y=he({uniforms:A,side:B.DoubleSide,transparent:!0,forceSinglePass:!0,depthWrite:X,blending:X?B.NormalBlending:B.AdditiveBlending,chunks:["sat","hash21_a","rot"],fragmentChunks:["float cloud(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}"],vertex:be+M,fragment:be+v.replace("FINAL","")}),u=new B.Mesh(h,Y);return u.name="Fracture / "+G,u.renderOrder=W,u.frustumCulled=!1,i.add(u),u}let R=c.splitParts&&Math.floor(c.variant/5)===3,C=ye(m),z=ke(m,c,R?"Threads":null),F=R?ke(m,c,"Rings"):null;return ve(m,c),(G,h=0,M=0)=>{let v=ae(c,G);A.breeze.value.set(h*v.windGain,M*v.windGain),A.phase.value=v.p;for(let W of["clock","age","wave","charge","grow","hit","burst","life"])A[W].value=v[W];C(v),z(v),F?.(v)}}var We=de({key:"fracture",kinds:[pe({kind:"fracture",render:xe,flat:ue})]});export{We as default};
