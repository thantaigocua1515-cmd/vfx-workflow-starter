/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{n as ve}from"./chunk-WCF6RCN4.js";import{g as me,h as ge}from"./chunk-K76UQU77.js";import"./chunk-RRLCB7T7.js";var{sin:d,cos:C,PI:G,max:ue,min:ze,pow:ye}=Math,W=2*G,L=o=>ue(0,ze(1,o));function z(o){let s=d(o*91.0132+311.98)*12347.111;return s-Math.floor(s)}function $(o,s){let{launch:m,hit:r,wave:g,focus:V}=o.cine,[,l]=V,u=o.sourceMotion,A=o.reaction,P=(o.seed??o.id)*.034,M=(o.variant%5-2)*.24,v=0;function p(e,t,a,n,c,b,x,T=0){s({color:e,width:t,start:a,reach:n,hold:c,end:b,fn:x,texture:T,key:++v+P})}function y(e,t,a){return[C(e)*t,a,d(e)*t]}if(u===0)for(let e of[-1,1]){let t=e>0?1:0;for(let a=0;a<7;a++){let n=a*2.4,c=a/6;p(t,a===0?1.32:.44-c*.24,a*.014,r-.016*(a===0?0:-1),r+.028,g+.16,b=>{let x=d(b*G),T=b*l+.42*(1-b),F=n+b*(8+M*5)*e,I=(a?.26+c*.42:0)*ye(ue(0,x),.55);return[e*(5.1-5.1*b+.26*x*d(F)),T+x*(1.9+M*e+.6*d(4.5*b+e*.57))+I*C(F),.3*(1-b)+.87*x*e+I*d(F)]})}}if(u===1){for(let e=0;e<11;e++){let t=e*W/11;p(1,.27,.005*e,m+.08,r+.02,g+.19,a=>y(t+1.6*a+.063*d(a*31+e),4.3*(1-a),.15+.18*d(G*a)+l*ye(a,6)))}for(let e=-3;e<=3;e++){let t=e*1.41;p(0,e===0?1.12:.45,m*.43+.02*Math.abs(e),r,g-.03,g+.082,a=>[t*(1-a)+.36*d(G*a)*(M+d(e)),l+(5.9-l-.25*e*e)*(1-a*a),.88*(1-a)*C(e*3)])}}if(u===2){for(let e=0;e<4;e++)p(1,.15,.02*e,m+.06,r,g+.06,t=>y(1.57*e+t*5,1.56*(1-t)+.12,.13+l*t));for(let e=-4;e<=4;e++){let t=1-Math.abs(e)*.09;p(0,e===0?.34:.105*t,m*(e===0?1:.4),r,g-.03,g+.09,a=>{let n=d(G*a);return[(.6+e)*(1-a)+n*(d(18*a+e)*.31+d(54*a+e)*.16+d(97*a)*.08),l+(6.35-l)*(1-a)+n*d(a*46+e)*.13,(C(e*17)-.9)*(1-a)+.4*n*d(15*a+e)]},1)}}if(u===3)for(let e=0;e<16;e++){let t=e%4!==0,a=W*e/16,n=t?1:-1;p(t?e%2:0,e%3?.16:.52,.008*e,r,r+.07,g+.19,c=>{let b=a+n*c*(9+M*6),x=1-c,T=x*(1.5+x*1.4+.55*C(e*7)+.18*d(c*17));return y(b,T,l+((t?5.7:.17)-l)*x)})}if(u===4)for(let e=0;e<4;e++){let t=e%2===0?-1:1,a=e<2?1:-1;for(let n=0;n<3;n++)p(e%2,n===0?.73:.085,.05*n,r,r+.014,r+.16,c=>{let b=G*c,x=2.18+.14*n;return[t*(2.39+2.39*C(b)),l+x*d(b)*a*(a<0&&l<2.1?.61:1)+M*d(b*2),d(b)*t*(.7+M)+d(b*2)*.27]},2)}if(u===5)for(let e=0;e<12;e++){let t=e*W/12;p(e%2,e%3?.127:.4,e*.012,r,r+.11,g+.26,n=>{let c=(1-n)*1.76+.66*d(G*n)*d(2*G*n);return y(t+n*(3.25+M*2),c,.14+(l-.14)*n+.17*d(4*G*n))},2),e%3!==1&&p(e%2,.45,m*.8,r+.01,r+.16,g+.225,n=>y(t+1.1+n,.97+1.42*n,.1+l*(.25+.49*d(n*2.37))),2)}if(u===6)for(let e=0;e<9;e++){let t=W*e/9;p(e%3,.17,e*.014,r,r+.063,g+.095,a=>{let n=1-a,c=1-Math.abs(1-a*2);return[n*4.9*C(t)+c*1.03*C(t+2),l+n*(3.4+.47*d(t*2)-l+1.85*d(t))+c*1.3*d(2*t),n*1.79*d(t)+c*1.3*C(t*3)]},2)}if(u===7)for(let e=0;e<14;e++){let t=e*W/14;p(e%2,e%3?.124:.51,.008*e,r,r+.02,g+.11,a=>{let n=1-a,c=t+a*(e%2?7:-7)*(1+M);return[4.57*n*C(c),l+1.83*n*d(c)*C(t)+.32*d(G*a),2.85*n*d(c)]})}if(A===0)for(let e=0;e<20;e++){let t=e*2.4,a=1.6+z(e+P)*3.9,n=4.62-l*.7+1.95*C(t*7);p(e%3,.09+.37*z(e+5),r+.035*z(e),g+.15,g+.18,.975,c=>y(t+M*c*.6,c*a,l*(1-c)+n*c*(1-c)*2.87))}if(A===1)for(let e=0;e<13;e++){let t=e*2.4;p(0,.077+z(e)*.27,r,g+.03,g+.12,.93,a=>y(t,(.6+3.46*z(e))*a,l+a*(4.76-l+1.18*C(e))),2)}if(A===2)for(let e=0;e<17;e++){let t=e*2.4,a=e%3?5.5*z(e+P):0;p(e%4?0:2,e%4?.09:.21,r+.019*z(e),g,g+.05+.076*z(e+1),.87+.09*z(e+6),n=>{let c=d(G*n),b=(3.47+z(e)*1.71)*n+c*d(55*n)*.115;return y(t+c*(.164*d(18*n+e)+.048*d(84*n+e)),b,l+(a-l)*n+.35*c*(d(25*n)+.67*C(n*62+e)))},1)}if(A===3)for(let e=0;e<14;e++){let t=e*W/14;p(e%2,e%4?.185:.765,r+.01*(e%3),g+.12,.79,.975,a=>y(t+a*(11+M*6),a*(.54+2.37*a+.31*d(a*9+e)),l+(6-l)*a))}if(A===4)for(let e=0;e<4;e++){let t=e%2?-1:1,a=e<2?1:-1;for(let n=0;n<4;n++)p(e%2,n===0?.62:.074,r+.013*n,g+.093,g+.11,.93,c=>[t*5.89*c,l+a*(1.86+.125*n)*d(1.49*c+M*c),c*t*a*(.96+.12*n)+d(4.5*c)*.44],2)}if(A===5){let e=o.variant===18?6:8+o.variant%5;for(let t=0;t<e;t++){let a=(t+.5)*W/e;for(let n=0;n<2;n++)p(t%2,n?.13:.46,r+t*.002,g+.117,.815,.98,c=>{let b=d(c*G),x=b*(2.86+n*.28),T=a+.19*d(2*c*G);return[C(T)*x*1.36,l+d(T)*x*.83+.47*b,.51*d(2*G*c)+C(a*3)*b*.92]},2)}}if(A===6)for(let e=0;e<14;e++){let t=W*e/14;p(e%3,e%3?.13:.36,r+.003*e,g+.034,.767+.034*C(e),.943,a=>[5.6*C(t)*a,l+a*2.71*d(t),1.38*d(t*3)*a],2)}if(A===7)for(let e=0;e<14;e++){let t=W*e/14;p(e%2,e%3?.08:.36,r-.09,g,g+.021,.87,a=>{let n=t+a*6.28,c=4.32*(1-a);return[C(n)*c,l+d(n)*c*.53*C(t),d(n)*c]})}}var{sin:U,cos:E,PI:ee,max:le,min:be,pow:_e,abs:Be}=Math,J=2*ee;function N(o,s,m){let r=L((m-o)/(s-o));return r*r*(3-2*r)}var ce;function Me(o){let s=[o.id,o.seed,o.lod,o.duration].join("/");if(ce?.key===s)return ce.paths;let m=[];return $(o,r=>{let g=[54,42,33,24][o.lod]||42,V=Array.from({length:g+1},(l,u)=>r.fn(u/g));m.push({...r,points:V,n:g})}),ce={key:s,paths:m},m}function we(o,s,m,r=0,g=0){let{launch:V,hit:l,wave:u,focus:A}=s.cine,P=s.sourceMotion,M=s.reaction,v=m/s.duration,[,p]=A,[y,e,t]=s.colors,a=o.globalAlpha*(s.style==="natural"?.78:1),n=s.turbulence??1,c=(i,f)=>{o.globalAlpha=L(f)*a,o.fillStyle=o.strokeStyle=i};o.save(),o.globalCompositeOperation="lighter",o.lineCap=o.lineJoin="round";function b(i,f,h,q,k){if(k<.004||h<.001)return;let j=o.createRadialGradient(i,f,0,i,f,h);j.addColorStop(0,q),j.addColorStop(.24,q+"8a"),j.addColorStop(1,q+"00"),c(j,k),o.fillRect(i-h,f-h,2*h,2*h)}function x(i,f,h){c(i,h),o.lineWidth=f,o.stroke()}function T(i,f,h,q,k,j,O,B){if(!(h<.005||O<.005)){o.save(),o.translate(i,f),o.rotate(k),B&&(o.globalCompositeOperation="source-over");for(let _=0;_<3;_++){let X=q*(_/1.5-1),D=X+q/1.5;o.beginPath(),o.moveTo(X,.04*h),o.lineTo(X,h*(.63+.23*z(_))),o.lineTo(.11*q,h),o.lineTo(D,h*(.63+.23*z(_+1))),o.lineTo(D,.04*h),o.closePath(),c(B?"#292634":j,O*(B?.92:.28+.25*_)),o.fill(),x(_===1?j:t,.017,O*(B?.48:.76))}o.restore()}}let F=N(0,V,v),I=N(l,u+.09,v),R=L((v-V)/(l-V));for(let i=0;i<2;i++){let f=L((v-(i?u:l))/.27);if(!(f>0&&f<1))continue;let h=6.1*f*(2-f);o.beginPath();for(let q=0;q<=96;q++){let k=J*q/96,j=h*(1+.014*U(k*13)+.02*U(k*27+m*4));o.lineTo(j*E(k),.19+.23*j*U(k))}x(i?y:e,.24,(1-f)*.46),x(t,.037,(1-f)*.94)}if(P===1||P===2||P===3||P===6)for(let i=0;i<14;i++){let f=i*2.4,h=z(i+42);P===2&&T(E(f)*i*.12,.07,(p+.6)*F*(1-i*.054),.39+h*.28,-E(f)*i*.032,e,F*(1-N(u,.93,v)),!0),P===1&&T(E(f)*(1-R*R)*3.1,p+4.71*(1-R*R)+1.2,1.36+h*.56,.19+.1*h,ee-.24*U(f),y,F*(1-I)),P===3&&T(E(f+m*2.6)*(1-R*R)*2,p+(4.2*h+.4-p)*(1-R*R),.47+.49*h,.13,f+m,y,F*(1-I)),P===6&&i<6&&T(3.21*E(i*J/6),p+1.82*U(i*J/6),1.2,.35,i+m*.76,i%2?e:y,F*(1-N(l,u+.17,v)))}for(let i of Me(s)){let{color:f,width:h,start:q,reach:k,hold:j,end:O,key:B,n:_,points:X}=i;if(v<=q||v>=O)continue;let D=L((v-q)/(k-q)),oe=N(j,O,v),fe=q>=l-.001?D*(2-D):D*(.38+.62*D),Y=N(q,q+.036,v)*(1-oe),K=s.colors[f],ae=be(_,Math.ceil(fe*_));o.beginPath();let ie=0,ne=0;for(let S=0;S<=ae;S++){let Q=be(S/_,fe),[se,re,Z]=S===ae?i.fn(Q):X[S],H=n*U(ee*Q);ie=se+r*H*.016+oe*r*.031,ne=re-.147*Z+H*.091*U(Q*21+B-m*4)+.34*oe,o.lineTo(ie,ne)}x(K,h*1.05,Y*.1),x(K,h*.39,Y*.33),x(K,le(.017,h*.11),Y*.81),x(t,le(.007,h*.029),Y*.64),b(ie,ne,h*.59,K,Y*.35);for(let S=1;S<ae;S+=3){let[Q,se,re]=X[S],Z=z(S+B),H=(m*(.81+.38*Z)+z(S*41+B))%1,he=m*.84+Z*J,pe=(.17+h*.38)*(.37+H*1.52),de=.012+.028*z(S+41*B);c(S%2?K:t,Y*U(H*ee)*.86),o.fillRect(Q+E(he)*pe+.032*r*H,se-.15*re+U(he)*pe+.31*H*H,de,de)}}if(M===1||M===6){let i=I*(1-N(.74,.97,v));for(let f=0;f<17;f++){let h=z(f+s.id),q=E(f*13.7);M===1?T(q,.08,I*(2.5+2.55*h),.21+.21*h,-q*1.12,y,i):f<8&&T(0,p,I*(1.16+.86*h),.47+.28*h,f*J/8+m,f%2?e:y,i)}}let te=Math.floor((s.lod>=2?127:292)*le(.23,s.density??1));for(let i=0;i<te;i++){let f=z(i+(s.seed??s.id)),h=z(i*81+s.id),q=f*J,k=L((v-(i%4?l:u)-.032*f)/.394),j=k*(3.52+7.82*z(i+34));if(k<=0||k>=1)continue;let O=E(q)*j+r*.19*k*k,B=p+k*(2.72+h*12.7-k*(9+6*h))-.15*(U(q)*j+g*.19*k*k);if(B<.03)continue;let _=1-N(.28,1,k);i%11===1&&b(O,B,.23+.52*k,t,_*(M===0?.34:.17)),i%9===0?T(O,B,.14+.26*h,.067,q+k*7,i%2?y:e,_):(o.beginPath(),o.moveTo(O,B),o.lineTo(O+.09*E(q),B+.092*(h-k)),x(i%2?y:e,.014+.028*h,_),x(t,.011,_))}for(let i of[l,u]){let f=L((v-i)/.113);if(v<i||f>=1)continue;let h=(1-f)**2;b(0,p,2.4+f,t,.84*h),b(0,p,.87,t,h),o.save(),o.translate(0,p),o.rotate(i===l?.11:-.22),o.scale(1,.029),b(0,0,6,t,h),o.restore()}if(M===7){let i=N(l-.19,l+.016,v)*(1-N(l+.016,u,v));if(i>.01){o.globalCompositeOperation="source-over",o.beginPath(),o.arc(0,p,i*1.08,0,J),c("#060114",1),o.fill(),o.globalCompositeOperation="lighter",x(e,.17,.41),x(t,.04,.86);for(let f=0;f<12;f++){let h=m*1.4+f*2.4;o.beginPath(),o.arc(0,p,(1.1+.024*f)*i,h,h+1.79),x(f%2?y:e,.023,.8)}}}o.restore()}import*as w from"three";var xe=`
  uniform float seconds,phase,launch,hit,wave,recipe,reaction,chaos,look,salt;
  uniform vec3 hot,cold,light,center;
  uniform vec2 air;
  const float TAU=6.28318530718;
  vec3 tone(float index){
    return index<.5?cold:index<1.5?hot:light;
  }
  float finish(float f){
    if(look>2.5)return floor(f*4.+.55)*.25;
    if(look>1.5)return mix(f,floor(f*6.+.4)*.1667,.66);
    return look>.5?f*.83:f;
  }
`;function qe(o,s,m){let r=new w.BufferGeometry,g=[],V=[],l=[],u=[],A=[],P=[],M=[],v=[],p=[];$(s,({color:e,width:t,start:a,reach:n,hold:c,end:b,fn:x,texture:T,key:F})=>{let I=[84,66,42,27][m]+(T===1?10:0),R=Array.from({length:I+1},(i,f)=>x(f/I)),te=Math.round((t*1.41+.41)*[36,27,17,12][m]*Math.min(1.43,(s.density??1)**.68));for(let i=0;i<te;i++){let f=z(i*318.78+F);M.push(...x(f),f),v.push(e,z(i+F),z(i+313*F),t),p.push(a,n,c,b)}for(let i=0;i<=I;i++){let f=R[i],h=R[i?i-1:0],q=R[i<I?i+1:i],k=g.length/3;for(let j of[-1,1])g.push(...f),V.push(q[0]-h[0],q[1]-h[1],q[2]-h[2]),l.push(i/I,j),u.push(e,t,T,F),A.push(a,n,c,b);i&&P.push(k-2,k-1,k,k,k-1,k+1)}});for(let[e,t,a]of[["position",g,3],["rail",V,3],["uv",l,2],["stroke",u,4],["cue",A,4]])r.setAttribute(e,new w.Float32BufferAttribute(t,a));r.setIndex(P),o("Counterflow",r,`
    attribute vec3 rail;
    attribute vec4 stroke,cue;
    varying vec4 line;
    varying vec3 dye;
    varying vec2 q;
    void main(){
      float a=stroke.w,u=uv.x;
      float after=step(hit-.001,cue.x);
      float lead=sat((phase-cue.x)/(cue.y-cue.x));
      float progress=mix(lead*(.38+.62*lead),1.-pow(1.-lead,2.),after);
      float tail=smoothstep(cue.z,cue.w,phase);
      float edge=(progress-u);
      float strength=smoothstep(cue.x,cue.x+.036,phase)*(1.-tail);
      float jagged=1.-step(.25,abs(stroke.z-1.));
      float blade=step(1.5,stroke.z);
      float wiggle=sin(21.*u-seconds*4.+a)+.43*sin(35.*u+seconds*7.-a);
      float sheath=.75+.2*sin(u*13.+a-seconds*6.)+.14*wiggle;
      float envelope=pow(max(0.,sin(u*3.141593)),.57);
      float width=stroke.y*mix(.49+.51*envelope,1.35*envelope,blade);
      width*=mix(sheath,1.,blade)+.24*exp(-abs(edge)*7.);
      vec3 p=position;
      float amp=chaos*envelope;
      vec2 flutter=vec2(wiggle,cos(u*17.+seconds*3.+a));
      p.yz+=(.073+.115*jagged)*amp*flutter;
      p.xz+=air*amp*(.012+.023*after)+air*tail*.031;
      p.y+=tail*(.33+.21*sin(a));
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec3 along=mat3(modelViewMatrix)*rail;
      vec2 normal=normalize(vec2(along.y,-along.x)+vec2(.0001));
      mv.xy+=normal*uv.y*width*length(modelViewMatrix[0].xyz);
      q=uv;line=vec4(edge,strength,a,stroke.z);dye=tone(stroke.x);
      gl_Position=projectionMatrix*mv;
    }`,`
    varying vec4 line;
    varying vec3 dye;
    varying vec2 q;
    void main(){
      if(line.x<-.001||line.y<.001)discard;
      float u=q.x,v=q.y,k=line.z;
      float thin=step(.5,line.w);
      float saw=step(.5,line.w)-step(1.5,line.w);
      float blade=step(1.5,line.w);
      vec2 p=vec2(12.*u-seconds*5.+k,2.1*v+.37*sin(11.*u-seconds*4.+k));
      float swirl=fbm(p);
      float fiber=fbm(p*vec2(2.1,5.6)+swirl*1.83);
      float v0=v+(.5-swirl)*(.81-.61*thin);
      float body=abs(v0);
      float halo=exp(-6.*body*body);
      float keel=exp(-body*(16.+19.*thin));
      float foamy=pow(sat(1.-abs(fiber-.53)*6.),3.);
      float stripe=pow(.5+.5*cos(v0*49.+7.*swirl+k),6.);
      float lattice=exp(-abs(body-.5)*53.)+.52*stripe;
      float mat=halo*(.36+.56*fiber+.17*stripe)+lattice*(.1+.2*blade);
      float front=exp(-abs(line.x)*45.);
      float taper=mix(.22,.071,thin);
      float cap=1.-smoothstep(.17,.48,abs(v)*(1.-smoothstep(-.012,taper,line.x)));
      float opacity=(1.-smoothstep(.59,.98,abs(v)))*line.y*cap*smoothstep(-.003,.022,line.x);
      float fuel=step(phase,hit+.06)*step(recipe,.5);
      float smoke=step(.02,dye.r-dye.b);
      float fire=fuel*smoke;
      float water=fuel*(1.-smoke);
      mat+=fire*(.78*fbm(p*2.7+seconds*4.)-.38);
      opacity*=mix(1.,.51+smoothstep(.37,.69,fiber+.23*halo),fire);
      opacity*=mix(1.,.74+.37*swirl,water);
      float shine=(.65+1.69*saw)*keel+.39*halo*foamy+.64*front*halo;
      float molten=pow(sat(1.-body),4.)*(.47+.44*sin(22.*u-seconds*10.+k));
      vec3 rgb=dye*(.58+1.17*mat+molten)+light*shine*.94;
      rgb+=light*(fire*.49*stripe*halo+water*.44*foamy*halo);
      float intensity=mix(.87,.64,smoothstep(hit,wave,phase));
      float alpha=sat(finish(mat+.72*shine))*opacity*intensity;
      gl_FragColor=vec4(rgb,alpha);
    }`,4);let y=new w.InstancedBufferGeometry().copy(new w.PlaneGeometry(2,2));for(let[e,t]of[["mote",M],["mark",v],["pulse",p]])y.setAttribute(e,new w.InstancedBufferAttribute(new Float32Array(t),4));y.instanceCount=M.length/4,o("Mist peeling from ribbons",y,`
    attribute vec4 mote,mark,pulse;
    varying vec2 q;
    varying vec3 pigment;
    varying float alpha;
    void main(){
      float a=mark.y,b=mark.z,w=mark.w,x=mote.w;
      float post=step(hit-.001,pulse.x);
      float motion=sat((phase-pulse.x)/(pulse.y-pulse.x));
      float reach=mix(motion*(.38+.62*motion),motion*(2.-motion),post);
      float life=fract(seconds*(.81+.38*a)+b);
      float activeAge=sat((reach-x)*4.);
      float offset=TAU*a+seconds*.84;
      float radius=(.17+w*.38)*(.37+life*1.52)*activeAge;
      vec3 pos=mote.xyz+radius*vec3(cos(offset),sin(offset),sin(offset*2.));
      pos.y+=(mix(-.54,.72,step(.5,mark.x))-.36*post)*life*life;
      pos.xz+=.031*air*life*life;
      float fade=1.-smoothstep(pulse.z,pulse.w,phase);
      alpha=sin(3.141593*life)*fade*activeAge*smoothstep(.05,.2,pos.y);
      vec4 mv=modelViewMatrix*vec4(pos,1.);
      q=position.xy;
      mv.xy+=vec2(.042,.056)*q*(.42+.8*a)*length(modelViewMatrix[0].xyz);
      pigment=mix(tone(mark.x),light,.5*b);
      gl_Position=projectionMatrix*mv;
    }`,`
    varying vec2 q;
    varying vec3 pigment;
    varying float alpha;
    void main(){
      float r=dot(q,q);
      gl_FragColor=vec4(pigment*(.91+.48*exp(-r*13.)),sat(alpha)*exp(-r*4.));
      #include <colorspace_fragment>
    }`,5)}function Te(o){let s=new w.PlaneGeometry(16,16);o("Reflected pressure",s,`
    varying vec2 q;
    void main(){
      q=position.xy;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(q.x,.072,q.y,1.);
    }`,`
    varying vec2 q;
    void main(){
      float r=length(q),a=atan(q.y,q.x+.00001),u=phase-hit;
      float flow=smoothstep(.02,launch,phase)*(1.-smoothstep(hit,hit+.17,phase));
      float surge=sat(u/.28),echo=sat((phase-wave)/.26);
      float n=fbm(q*2.8+vec2(seconds*.32,-seconds*.42));
      float rough=r+(.5-n)*.34+.058*sin(a*13.);
      float rim=6.32*(1.-pow(1.-surge,2.));
      float r2=5.81*(1.-pow(1.-echo,2.));
      float w=exp(-abs(rough-rim)*8.)*(1.-surge)*step(.0,u);
      float w2=exp(-abs(rough-r2)*13.)*(1.-echo)*step(wave,phase);
      float theta=a*3.8197+n*.81+sin(7.*r+a)*.12;
      float crack=abs(fract(theta)-.5)*r;
      float cracks=exp(-crack*20.)*sat(2.1-r*.44)*step(.48,hash(vec2(floor(theta),salt)));
      float fissure=cracks*step(r,rim)*(1.-smoothstep(wave,.99,phase));
      float dance=.61+.25*cos(a*7.+phase*31.)+.14*sin(23.*a-r*7.);
      float reflection=flow*exp(-abs(rough-3.54)*1.61)*dance*.54;
      float lightPool=exp(-.51*r*r)*step(.0,u)*(1.-surge)*.89;
      float f=w+1.16*w2+fissure+reflection+lightPool;
      vec3 tint=mix(cold,hot,smoothstep(-1.,1.,q.x+sin(3.*a+seconds)));
      gl_FragColor=vec4(tint*(.64+n)+light*(w+.7*fissure+.32*w2),finish(sat(f)));
    }`,1)}function Ae(o,s,m){let r=s.sourceMotion,g=s.reaction,V=[],l=(v,p,y)=>[Math.cos(v*Math.PI/3)*p,y,Math.sin(v*Math.PI/3)*p];for(let v=0;v<6;v++){let p=l(v,.74,0),y=l(v+1,.74,0),e=l(v,1,.68+z(v)*.15),t=l(v+1,1,.68+z((v+1)%6)*.15);V.push(...p,...e,...t,...p,...t,...y,...e,.16,1,.06,...t,...y,0,0,0,...p)}let u=new w.BufferGeometry;u.setAttribute("position",new w.Float32BufferAttribute(V,3)),u.computeVertexNormals();let A=new w.InstancedBufferGeometry().copy(u),P=[];function M(v,p){for(let y=0;y<p;y++)P.push(v,y/p,z(y+v*43+(s.seed??s.id)),z(47*(y+v)+(s.seed??s.id)*.6))}r===1&&M(1,13),r===2&&M(2,17),r===3&&M(3,18),r===6&&M(4,6),g===1&&M(5,25),g===6&&M(6,8),M(0,Math.floor([93,64,43,32][m]*Math.min(1.45,s.density??1))),A.setAttribute("info",new w.InstancedBufferAttribute(new Float32Array(P),4)),A.instanceCount=P.length/4,o("Faults and shards",A,`
    attribute vec4 info;
    varying vec3 n,col,l;
    varying float matte,opacity;
    void main(){
      float kind=info.x,idx=info.y,h=info.z,b=info.w;
      float a=idx*TAU;
      float u=sat((phase-launch)/(hit-launch));
      float charge=smoothstep(0.,launch,phase),burst=smoothstep(hit,wave+.09,phase);
      float radius=.17,height=1.,tilt=0.,yaw=a;
      float k=.0;
      float delay=phase-hit;
      vec3 loc=vec3(0.);
      matte=0.;opacity=1.;
      if(kind<.5){
        float age=sat(delay/.435);
        opacity=step(0.,delay)*(1.-smoothstep(.38,1.,age));
        float r=age*(3.7+h*4.5);
        loc=center+vec3(r*cos(a),age*(5.85+8.45*b-17.8*age),r*sin(a));
        loc.xz+=air*.19*age*age;
        tilt=15.*age+4.*h;
        yaw+=b*age*8.;
        radius=.024+.129*b*b;
        height=.09+.46*h*h;
        k=step(.46,b);
        matte=step(.76,h);
      }else if(kind==1.){
        float r=(1.-u*u)*(1.+2.71*h)+.31;
        radius=.079+.215*b;
        height=1.+1.68*h;
        loc=vec3(cos(a)*r,center.y+(4.5+.69*b)*(1.-u*u)-height*.45,sin(a)*r);
        tilt=2.24+.92*b;
        loc.y+=height*.87;
        opacity=charge*(1.-burst);
      }else if(kind==2.){
        float r=idx*1.83;
        radius=.38+h*.349;
        height=(center.y+.57)*(1.02-idx*.64)*(.84+.42*b)*charge;
        loc=vec3(cos(a*6.)*r,-.15-burst*height*.75,sin(a*6.)*r);
        tilt=.61*idx+.74*burst;
        yaw=a*6.;matte=1.;k=1.;
        opacity=charge*(1.-smoothstep(wave,.94,phase));
      }else if(kind==3.){
        float z=a+seconds*2.54;
        float r=(1.-u*u)*(1.47+.89*h);
        loc=vec3(cos(z)*r,center.y+(1.-u*u)*(4.7*b+.46-center.y),sin(z)*r);
        yaw=z;tilt=1.98;
        radius=.13; height=.48+.57*h;
        opacity=charge*(1.-burst);
      }else if(kind==4.){
        loc=center+vec3(cos(a)*3.27,sin(a)*1.69,sin(a*2.)*1.16);
        height=1.76;radius=.45;tilt=a+seconds*.74;
        yaw=seconds*1.5+a;
        opacity=charge*(1.-smoothstep(hit,wave+.19,phase));k=step(.5,idx);
      }else if(kind==5.){
        float r=.25+.9*h;
        radius=.145+b*.329;
        float grow=smoothstep(hit+idx*.042,wave+.09,phase);
        height=grow*(2.68+2.18*b);
        loc=vec3(r*cos(a*7.),.045,r*sin(a*7.));
        yaw=a*7.;tilt=1.14*h;
        opacity=grow*(1.-smoothstep(.76,.985,phase));
      }else{
        loc=center;
        yaw=a+seconds;
        height=burst*(1.16+.86*b);
        tilt=a*2.+seconds;
        radius=.48+.44*h;k=step(.5,idx);
        opacity=burst*(1.-smoothstep(.74,.97,phase));
      }
      vec3 v=position;
      if(kind==4.||kind==6.)v.y-=.5;
      v*=vec3(radius,height,radius)*max(.001,opacity);
      vec3 normalV=normal;
      v.xy=rot(tilt)*v.xy;normalV.xy=rot(tilt)*normalV.xy;
      v.xz=rot(yaw)*v.xz;normalV.xz=rot(yaw)*normalV.xz;
      v+=loc;
      opacity*=smoothstep(-.14,.11,v.y);
      n=normalize(normalMatrix*normalV);
      col=tone(k);l=position;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
    }`,`
    varying vec3 n,col,l;
    varying float matte,opacity;
    void main(){
      if(opacity<.012)discard;
      float edge=pow(1.-abs(n.z),2.6);
      float spec=pow(max(0.,dot(n,normalize(vec3(-.3,.52,.76)))),12.);
      float f=fbm(l.xy*vec2(3.6,6.45)+l.z);
      float vein=exp(-abs(f-.5)*41.);
      float hotEdge=.12+.84*pow(sat(l.y),5.)+.16*vein+spec*.88;
      vec3 crystal=col*(.14+.34*f+edge*.49)+light*(.67*hotEdge+.24*edge);
      vec3 rock=vec3(.061,.047,.046)*(.45+.93*f+.76*n.y)+col*(.29*edge+.66*vein*pow(l.y,2.));
      gl_FragColor=vec4(mix(crystal,rock,matte),sat(opacity));
      #include <colorspace_fragment>
    }`,3,w.NormalBlending,!0)}function Pe(o,s,m){let r=new w.InstancedBufferGeometry().copy(new w.PlaneGeometry(2,2)),g=[],V=Math.min(1.7,(s.density??1)**.7),l=Math.max(43,Math.floor([863,592,390,235][m]*V));for(let u=0;u<l;u++){let A=u+.18*(s.seed??s.id),P=u<4?u+1:u<l*.136?5:u<l*.29?6:7;g.push(P,z(A),z(A*4.6971),z(A*1.3812+3))}r.setAttribute("info",new w.InstancedBufferAttribute(new Float32Array(g),4)),r.instanceCount=l,o("Bloom, vapour and ballistic embers",r,`
    attribute vec4 info;
    varying vec4 style;
    varying vec3 dye;
    varying vec2 q;
    void main(){
      float type=info.x,h=info.y,b=info.z,c=info.w;
      float a=TAU*h;
      vec3 loc=center;
      vec2 size=vec2(0.);
      float intensity=0.,angle=0.;
      q=position.xy;
      float t=phase-hit,d=phase-wave;
      float energy=smoothstep(.03,launch,phase);
      float reach=sat((phase-launch)/(hit-launch));
      dye=tone(step(.5,c));
      if(type<4.5){
        float age=type<2.5?t:d;
        float z=sat(age/.115);
        intensity=(1.-z)*(1.-z)*step(0.,age);
        dye=light;
        if(type==1.||type==3.){
          size=vec2((1.66+z)*1.46);
          intensity*=type==1.?.91:.39;
        }else{
          size=vec2(6.7+z*2.,.09+z*.13);
          angle=type==2.?-.12:.31;
        }
      }else if(type<5.5){
        float age=sat((t-.085*b)/.385);
        intensity=smoothstep(.0,.13,age)*(1.-smoothstep(.18,.92,age));
        float r=(.25+age*3.93)*c;
        loc+=vec3(cos(a)*r,age*(1.72+b*3.55),sin(a)*r);
        loc.xz+=air*age*.24;
        size=vec2(.35+age*1.45)*(.68+.74*h);
        angle=a+age*1.35;
        dye=mix(dye,light,.53);
        intensity*=reaction==0.?.25:.14;
      }else if(type<6.5){
        float r=(1.-reach*reach)*(1.76+2.55*b);
        float z=a+seconds*1.05;
        loc+=vec3(cos(z)*r,(c-.5)*3.78*(1.-reach),sin(z)*r);
        loc.y=max(.092,loc.y);
        intensity=energy*(1.-smoothstep(-.095,.015,t))*.53;
        size=vec2(.037+.041*b);
        angle=z;
      }else{
        float lag=c>.73?d:t;
        float u=sat((lag-h*.032)/.394);
        float gravity=(9.+b*6.);
        float r=u*(2.88+8.97*c);
        float height=u*(2.72+b*12.7-u*gravity);
        if(reaction==4.)height=height*.4;
        if(reaction==3.)a+=u*6.;
        loc+=vec3(cos(a)*r,height,sin(a)*r);
        loc.xz+=air*u*u*.19;
        intensity=(1.-smoothstep(.28,1.,u))*step(.001,u)*smoothstep(.03,.24,loc.y);
        size=vec2(.05+.172*pow(c,3.),.012+.027*b)*(1.21-.56*u);
        angle=atan((2.72+12.7*b-2.*u*gravity),cos(a)*(2.88+c*8.97)+.0001);
      }
      vec4 mv=modelViewMatrix*vec4(loc,1.);
      mv.xy+=rot(-angle)*(size*q)*length(modelViewMatrix[0].xyz);
      style=vec4(type,intensity,b,c);
      gl_Position=projectionMatrix*mv;
    }`,`
    varying vec4 style;
    varying vec3 dye;
    varying vec2 q;
    void main(){
      if(style.y<.001)discard;
      float type=style.x,r=dot(q,q),k=style.y;
      vec3 col=dye;
      if(type<4.5){
        k*=.98*exp(-r*4.)+1.24*exp(-r*34.);
        col*=1.63;
      }else if(type<5.5){
        float n=fbm(q*2.7+style.z*25.+vec2(0.,seconds*.4));
        k*=smoothstep(.18,.83,n)*(1.-smoothstep(.07,.87,r));
        col*=.81;
      }else if(type<6.5){
        float spark=exp(-19.*min(abs(q.x),abs(q.y)));
        k*=exp(-r*12.)+spark*(1.-sat(r))*.63;
      }else{
        k*=exp(-r*3.);
        col+=light*exp(-r*19.)*2.;
      }
      gl_FragColor=vec4(col,finish(k));
    }`,6)}function Ce(o){o("Event horizon",new w.PlaneGeometry(2,2),`
    varying vec2 q;
    varying float presence;
    void main(){
      presence=smoothstep(hit-.19,hit+.016,phase)*(1.-smoothstep(hit+.016,wave,phase));
      q=position.xy;
      vec4 mv=modelViewMatrix*vec4(center,1.);
      mv.xy+=q*length(modelViewMatrix[0].xyz)*max(.001,presence)*2.21;
      gl_Position=projectionMatrix*mv;
    }`,`
    varying vec2 q;
    varying float presence;
    void main(){
      if(presence<.009)discard;
      vec2 p=q;
      float r=length(p),a=atan(p.y,p.x+.00001);
      float rim=exp(-abs(r-.485)*123.);
      float lens=exp(-abs(r-.54)*21.);
      float swirl=fbm(vec2(8.*cos(a+6.*r+seconds),r*21.+5.*sin(a)));
      float bands=pow(.5+.5*sin(119.*r-4.*a+swirl*5.+seconds*6.),4.);
      float strength=smoothstep(.43,.5,r);
      vec3 tint=mix(hot,cold,.5+.5*cos(a-.6));
      vec3 surface=vec3(.003,.001,.012)+tint*.032*pow(2.*r,7.);
      vec3 rgb=mix(surface,tint*(.11+bands*.79)*(.45+.72*swirl)+tint*lens*1.54,strength);
      rgb+=light*rim*(1.15+.81*sin(a*3.+seconds));
      gl_FragColor=vec4(rgb,1.-smoothstep(.535,.87,r));
    }`,7,w.NormalBlending)}function ke(o,s){let m=y=>({value:y}),r=Math.max(0,Math.min(3,s.lod|0)),[g,V,l]=s.colors.map(y=>new w.Color(y)),{launch:u,hit:A,wave:P,focus:M}=s.cine,v={seconds:m(0),phase:m(0),launch:m(u),hit:m(A),wave:m(P),hot:m(V),cold:m(g),light:m(l),center:m(new w.Vector3(...M)),air:m(new w.Vector2),salt:m(s.seed??s.id),chaos:m(s.turbulence??1),look:m({cinematic:0,natural:1,stylized:2,toon:3}[s.style]??0),recipe:m(s.sourceMotion),reaction:m(s.reaction)};function p(y,e,t,a,n,c=w.AdditiveBlending,b=!1){let x=ve({uniforms:v,chunks:["sat","rot","hash21_g","noise2d","fbm3"],vertex:xe+t,fragment:xe+a,transparent:!0,blending:c,depthWrite:b,side:w.DoubleSide,forceSinglePass:!0}),T=new w.Mesh(e,x);T.name=y,T.renderOrder=n,T.frustumCulled=!1,o.add(T)}return Te(p),Ae(p,s,r),qe(p,s,r),Pe(p,s,r),s.reaction===7&&Ce(p),(y,e=0,t=0)=>{v.seconds.value=y,v.phase.value=Math.min(1,y/s.duration),v.air.value.set(e,t)}}var Ee=ge({key:"conflux",kinds:[me({kind:"conflux",render:ke,flat:we})]});export{Ee as default};
