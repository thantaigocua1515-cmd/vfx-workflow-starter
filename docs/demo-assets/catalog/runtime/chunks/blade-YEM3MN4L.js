/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as Lt,c as _t}from"./chunk-3PYJLW22.js";import{c as Mt}from"./chunk-ATRET4PC.js";import"./chunk-ND7VJBCE.js";import{a as qt}from"./chunk-EBVVJZJG.js";import"./chunk-EXPUXHHD.js";import{a as Pt}from"./chunk-IYWVHLT3.js";import{n as Ft}from"./chunk-WCF6RCN4.js";import"./chunk-ZRFPKG5E.js";import"./chunk-RRLCB7T7.js";import*as O from"three";function Zt(Z,M){let ht=M.variant??(M.id||1981)-1981,tt=Math.floor(ht/10),r=ht%10,P=tt>=16,et=tt>=25,Vt=et&&r===9,B=["natural","cinematic","stylized","toon"].indexOf(M.style),E=B===0,at=B===1,G=B===2,z=B===3,{sin:v,cos:k,hypot:ft,sqrt:K,max:V,min:ot,pow:st,imul:Rt,PI:S}=Math,D=2*S,b=qt(M.seed??M.id??0),i=(t,e)=>t+(e-t)*b(),it=M.colors.map(t=>new O.Color(t)),Q=M.duration||2,I=M.turbulence??1,U=(M.density??1)*(M.quality==="eco"?.49:M.quality==="ultra"?1.35:1),dt=[1,.82,.59,.405][M.lod]??1,W=r===1||r===4||r===7||r===9?-1:1,vt=[1,.94,1.065,1.02,.92,1,.98,.89,1.05,1.1][r]*(E?.91:1),mt=[1,1.07,.95,.91,1.03,1.08,.96,1.03,.96,1.01][r],T=([t,e,a])=>[t*W*vt,V(.035,e*mt),a+(r===1?t*.12:r===5?-.14*t:0)],ut=([t,e,a])=>{let s=t/(W*vt);return[s,e/mt,a-(r===1?s*.12:r===5?-.14*s:0)]},gt=t=>M.bladePaths?.reduce((e,a)=>Math.abs(a.at-t)<Math.abs(e.at-t)?a:e),nt=Object.fromEntries(Object.entries({shade:it[0],hue:it[1],hot:it[2],clock:0,tempo:Q,breeze:new O.Vector2,blast:I,mode:Math.max(0,B),arcFlash:P?1:0,eclipse:Vt?1:0,variant:r}).map(([t,e])=>[t,{value:e}])),xt=`
    uniform vec3 shade,hue,hot;
    uniform float clock,tempo,blast,mode,arcFlash,eclipse,variant;
    uniform vec2 breeze;
    const float tau=6.28318530718;
    float sq(float x){return x*x;}
    float grain(vec2 p){
      vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
    float fb(vec2 p){return .54*grain(p)+.28*grain(p*2.08+3.)+.18*grain(p*4.3);}
    float gate(){return smoothstep(0.,.017,clock)*(1.-smoothstep(.88,1.,clock));}
  `,ct=(t,e,a,s,o,h,n={})=>{if(!a.length)return;let p=Pt(e,a),f=Ft({uniforms:nt,transparent:!0,side:O.DoubleSide,depthWrite:!1,forceSinglePass:!0,chunks:["sat","hash21_f","rot"],vertex:xt+o,fragment:xt+h.replace(/END/g,""),...n}),g=new O.Mesh(p,f);g.name=t,g.renderOrder=s,g.frustumCulled=!1,Z.add(g)},L={p:[],dir:[],uv:[],span:[],info:[],i:[]},_={p:[],uv:[],vel:[],span:[],info:[],i:[]},yt=[0,2.14,0],At=[0,.09,.08],C={p:[],v:[],s:[],b:[],i:[]};function j(t,e,a,s,o,h,n=1){let p=_.p.length/3,f=b(),g=b();if(o===2&&(at||E)){let m=C.p.length/3,x=[[.13,r===4?2.16:1.04+f*.84,.15],[1,-.14,.42],[.43,.17,-.87],[-.81,.03,-.21],[-.33,-.77,.16]];for(let c of x)C.p.push(...t),C.v.push(...e),C.s.push(a,s,h,f),C.b.push(...c);for(let c of[0,1,2,0,2,3,0,3,1,4,1,3,4,3,2,4,2,1])C.i.push(m+c);return}for(let[m,w]of[[-1,-1],[1,-1],[1,1],[-1,1]])_.p.push(...t),_.uv.push(m,w),_.vel.push(...e),_.span.push(a,s,o,h),_.info.push(f,g,n,jt);_.i.push(p,p+1,p+2,p,p+2,p+3)}let bt=[],jt=b();function Ct(t,e=yt,a=1,s=[0,0,0],o=e[1]<.35){let h=gt(t);h&&(e=ut(h.sample(.5,.86)),o&&(e[1]=.035));let n=T(e),p=a>1.18;bt.push({at:t,point:n,power:a,ground:o});let f=a*(E?.82:z?1.13:1);j([n[0],V(.24,n[1]),n[2]],[0,0,0],t-.015,.168,4,.83*f,a),j([n[0],V(.25,n[1]),n[2]],[0,0,0],t-.012,.245,6,.82*f,1);let g=r===3&&!P,m=U*a*(E?.72:G?.76:z?.42:1.04),w=[1,1.1,1,1.22,.97,.94,1.3,1,.94,1.1][r];for(let c=0;c<Math.ceil((P?79:98)*m);c++){let d=b()*D,l=st(b(),.71),u=i(o?.09:-.83,1),y=K(V(0,1-u*u)),F=(1.34+5.51*l)*K(a),q=[k(d)*y*F+s[0]*2.62*W,u*F+s[1]*2.36+(o?1.46:1.12),v(d)*y*F*.69+s[2]],$=t+st(b(),3)*.061,H=i(.14,.41)*w;j(n,q,$,H,0,i(.009,.029)*(z?1.58:1),i(.7,1.37))}for(let c=0;c<Math.ceil((o?20:7)*m*(g?1.57:1));c++){let d=D*b(),l=i(1.3,4)*a,u=o?i(1.1,5.3):i(.6,2.7),y=i(.026,.093)*a*(g?1.32:1);j(n,[k(d)*l+s[0]*W,u,v(d)*l*.63],t+i(0,.058),i(.25,.55),2,y,i(.63,1.09))}let x=o?25:P?7:13;for(let c=0;c<Math.ceil(x*V(.5,m));c++){let d=D*b(),l=i(.82,3.8)*K(a);j(n,[k(d)*l+s[0]*W,o?i(.41,2.1):i(-.6,.93),v(d)*l*.85],t+i(-.01,.082),i(.25,.59),1,i(.31,.77)*(g?1.22:1)*f,o?1:.64)}if(P||p||o)for(let c=0;c<(P?2:1);c++)j(n,[0,0,0],t+c*.062,o?.32:.26,o?5:7,f*(c?1.18:1.64),1);if(o&&a>.66){let c=3+Math.floor(6*a);for(let d=0;d<c;d++){let l=D*d/c+i(-.14,.14),u=i(.74,1.96)*K(a);N(t,.102,.016+a*.027,y=>{let F=u*y,q=l+.15*v(16*y+2.6*d);return[e[0]+F*k(q),.038,e[2]+F*v(q)]},3,.47,0,12)}}if(p&&P||et||z){let c=z?17:11;for(let d=0;d<c;d++){let l=D*(d+b()*.44)/c,u=i(.67,1.96)*a;N(t-.001,.105,i(.018,.054)*(z?1.63:1),y=>{let F=(.16+.84*y)*u;return[e[0]+k(l)*F,e[1]+(o?Math.abs(v(l)):v(l))*F,e[2]+.16*y]},2,.17,0,5)}}if(r===9&&(j([n[0],n[1],n[2]+.09],[0,0,0],t+.118,.13,4,.71*a),j(n,[0,0,0],t+.12,.27,7,1.21*a)),r===4||r===0&&P)for(let c=0;c<10;c++){let d=i(.16,2.96),l=i(.81,1.42)*a;N(t,.12,c%2?.054:.025,u=>[e[0]+l*u*k(d),e[1]+1.25*l*u*v(d),e[2]+.33*u],2,.28,0,4)}}function Dt(t,e,a,s=1){let o=T(t);j(o,[0,0,0],e,V(.061,a-e),8,s);for(let h=0;h<Math.ceil((P?57:22)*U);h++){let n=b()*D,p=i(.52,1.91)*s,f=b();j(o,[k(n)*p,v(n)*p,i(-1,1)*s],e+f*(a-e)*.55,(1-.48*f)*(a-e),3,i(.012,.036)*(z?1.42:1))}}function N(t,e,a,s,o=0,h=0,n=0,p=42){let f=b(),g=h||(P?.312:.218)*(E?.66:z?1.02:1.15),m=o===0||o===4,x=V(4,Math.round(p*(m?z?1:1.55:o===5?1:.95)*dt)),c=null;for(let d=0;d<=x;d++){let l=d/x,u=V(0,v(S*l)),y=s(l),F=v(21*l+f*17)*.011*u*I,q=T(y);if(o===1||o===5){let A=(o===5?.13:.041)*I,J=(o===5?i(-1,1):v(l*13+f*26))*A,Y=n*(.69+.45*v(5.2*l+f*8)),pt=r===7?4:1;q[0]+=u*(J+.09*n*k(l*6*pt+f)),q[1]+=u*(J+Y*k(l*4*pt+f*6)),q[2]+=u*Y*v(l*4*pt+f*6)}if(m){let A=v(l*73+f*31)+.44*v(l*153+f*6),J=v(l*D+f*9),Y=[.21,.49,.42,.94,.33,.23,.44,.73,.81,.56][r];q[2]+=F+u*(Y*J+.15*A*I),(r===4||r===6||r===1&&P)&&(q[1]+=.12*A*u*I),(r===3||r===8)&&(q[1]+=.37*u*J)}let $=T(s(V(0,l-.003))),H=T(s(ot(1,l+.003))),kt=H[0]-$[0],wt=H[1]-$[1],zt=H[2]-$[2],rt=V(1e-5,ft(kt,wt,zt)),Nt=a*(o===3?1:E?.68:at?1:G?1.22:1.31),Ot=[.94,.68,1.52,1.84,.93,.87,.61,1.11,1.74,1.26][r],St=1+.13*v(l*41+f*19)+.066*k(l*87+f),Tt=o===3?1-.91*l:st(u,z?.73:G?.86:.62)*Ot*St,X=L.p.length/3;for(let A of[-1,1])L.p.push(...q),L.dir.push(kt/rt,wt/rt,zt/rt),L.uv.push(l,A),L.span.push(t,e,g,Nt*Tt),L.info.push(f,o,1,n);c!==null&&L.i.push(c,c+1,X,c+1,X+1,X),c=X}}function R(t,e,a,s,o=!1){let h=a*(P?1.12:1)*(o?1.16:1),n=(z?.78:G?1.09:E?.9:1)*e,p=gt(t+e*.65);if(p){t=p.start,n=p.end-t;let m=s,w=m(.5);s=x=>{let c=ut(p.sample(x,.78)),d=m(x),l=.078*v(S*x);return c.map((u,y)=>u+l*(d[y]-w[y]))}}N(t,n,h,s,o?4:0,o?.378:0,0,o?64:44);let f=E||z?2:G?4:Math.min(7,3+Math.round(U*1.72));for(let m=0;m<f;m++){let w=(m%2===0?1:-1)*i(.58,1.48)*h,x=r===6&&m%2?5:1;N(t+i(-.02,.043),n*i(.85,1.22),h*i(.026,.12),s,x,i(.083,.24),w,29)}if(([5,8,7].includes(r)||et&&o)&&N(t+(r===8?.064:.031),n*(r===8?1.23:.86),h*(r===8?.47:.21),w=>{let x=s(w),c=(r===7?v(D*w*3):1)*h*1.34;return[x[0]-.12,x[1]+c,x[2]-.26]},1,.24,r===7?.46:.12,36),r===6||r===1&&P)for(let m=0;m<2;m++)N(t+m*.035,n,.029,s,5,.175,(m?1:-1)*.31,46);let g=Math.ceil((z?7:at?38:E?14:22)*U*(o?1.48:1));for(let m=0;m<g;m++){let w=b(),x=T(s(w)),c=T(s(ot(1,w+.007))),d=c[0]-x[0],l=c[1]-x[1],u=c[2]-x[2],y=i(.4,2.77)/V(1e-4,ft(d,l,u)),F=t+n*w+i(0,.05),q=r===2?i(1.22,3.6):i(-.26,1.37);j(x,[y*d+i(-.81,.81),l*y+q,u*y+i(-.73,.73)],F,i(.12,.33),0,i(.009,.023)*(z?1.94:1),.76),m%4===0&&!z&&j(x,[y*d*.4,q*.48,y*u*.4],F,i(.16,.33),1,i(.17,.4),r===2?.82:.41)}}let lt=(t,e,a)=>s=>t.map((o,h)=>o*(1-s)**2+2*s*(1-s)*e[h]+s*s*a[h]);Mt(tt,{hit:Ct,cut:R,charge:Dt,trace:N,shower:(t,e=yt,a=12)=>{for(let s=0;s<a;s++){let o=D*(b()+s)/a,h=1.46+1.75*b(),n=k(o)*h,p=v(o)*h,f=i(-1.25,1.25);N(t+.041*b(),i(.075,.143),i(.013,.062),g=>[e[0]+n*g,e[1]+p*g,e[2]+f*g],2,.212,0,9)}},quad:lt,round:(t,e,a,s,o,h,n,p)=>R(t,e,p,f=>{let g=a+(s-a)*f;return[n*v(g),o+h*f+.31*k(g),n*.62*k(g)]}),swing:(t=.12,e=1)=>R(t,.22,.38*e,lt([-1.83,4.46,-.84],[2.28,4.19,.76],[0,.09,.08]),!0),slash:(t,e,a,s,o,h=.23,n=.49)=>R(t,e,h,p=>[a*(2*p-1),2.21+s*(2*p-1)+n*v(S*p),o+1.15*v(S*p)]),lunge:(t,e,a=1,s=1)=>R(t,.134,.18*a,lt([-2.8*s,e,-1.31],[.05,e+.18,0],[2.51*s,e+.09,1.08])),crescent:(t,e,a,s,o,h=0)=>R(t,.15,o,n=>{let p=(n-.5)*S*1.23;return[s+a*e*(k(p)-.41)+h*v(p),2.44+e*v(p),.45-.77*k(p)]},!0),leap:(t,e,a,s)=>R(t,e,.226,o=>{let h=o*D*1.83+s,n=1.09+v(o*S)*.91;return[n*k(h),.25+a*o,n*.79*v(h)]})}),ct("Ostrze i smugi",{position:[L.p,3],tangent3:[L.dir,3],uv:[L.uv,2],span:[L.span,4],info:[L.info,4]},L.i,7,`
    attribute vec3 tangent3;
    attribute vec4 span,info;
    varying vec4 v,l;
    void main(){
      float t=clock-span.x;
      float age=(t-span.y*uv.x)/span.z;
      float f=sat(age);
      vec3 p=position;
      if(info.y!=3.){
        p.xz+=breeze*sq(f)*.027;
        p.y+=f*.082;
      }
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec3 along=normalize(mat3(modelViewMatrix)*tangent3);
      vec2 side=vec2(-along.y,along.x);
      float drift=sin(uv.x*13.+info.x*9.+clock*11.);
      float trail=1.-.49*f;
      float ww=span.w*uv.y*trail*(1.+.061*drift*blast);
      mv.xy+=side/max(.002,length(side))*ww*length(modelViewMatrix[0].xyz);
      v=vec4(uv,age,info.x);
      l=vec4(info.y,t,span.y,span.w);
      gl_Position=projectionMatrix*mv;
      if(t<-.012||t>span.y+span.z+.017)gl_Position=vec4(3.,3.,1.,1.);
    }`,`
    varying vec4 v,l;
    void main(){
      float q=v.x,x=v.y,age=v.z,seed=v.w,role=floor(l.x+.5);
      if(age<-.038||age>1.) discard;
      float a=smoothstep(-.037,.004,age)*(1.-smoothstep(.24,1.,age))*gate();
      float tip=1.-smoothstep(.0,.14,abs(age));
      vec2 coord=vec2(8.*q-clock*6.,x*2.7+seed*44.);
      float n=grain(coord);
      if(role==3.){
        float w=abs(x+(.5-n)*.46);
        float ember=exp(-19.*w*w);
        vec3 col=mix(vec3(.006,.004,.004),hue*1.14,ember*(1.-smoothstep(.01,.56,age)));
        gl_FragColor=vec4(col,a*(1.-smoothstep(.22,.97,w)));END
        return;
      }
      float core=role==0.||role==4.?1.:0.;
      float power=role==4.?1.21:1.;
      float warp=(n-.5)*.136;
      float band=abs(x+warp*blast);
      float grainy=grain(coord*vec2(1.13,3.8));
      ${dt>.6?"grainy+=grain(coord*vec2(2.2,9.3))*.37;":"grainy+=.19;"}
      vec3 c;
      float alpha;
      if(mode<.5){
        float trail=smoothstep(.22,.89,grainy+.38*(1.-band));
        float glare=exp(-5.3*band);
        vec3 tint=mix(hue,vec3(.86,.91,.98),.54);
        c=mix(tint,hot,glare)*(.73+.23*tip);
        alpha=(1.-smoothstep(.06,.98,band))*trail*(.51+.39*glare);
      }else if(mode<1.5){
        float filament=exp(-17.*abs(x+.16+warp));
        float caustic=exp(-6.*band);
        float loose=smoothstep(.19,.89,grainy);
        float wake=caustic+filament+.32*tip;
        vec3 color=mix(shade,hue,.44+.44*loose);
        c=mix(color,hot,sat(wake*.72));
        c*=.81+1.98*wake+.54*grainy+1.69*tip;
        alpha=(1.-smoothstep(.13+.11*loose,.88+.1*n,band))*(.46+.47*loose+.42*wake);
        if(core>.5){
          float etch=abs(x-.52+.17*grainy);
          c+=hue*(.68+tip)*exp(-23.*etch);
          alpha+=.52*exp(-19.*etch);
        }
      }else if(mode<2.5){
        float brush=n*.19+grainy*.153;
        float bristles=smoothstep(.41,.72,grainy+sin(18.*x+.61*n)*.09);
        c=mix(shade,hue,smoothstep(.18,.93,1.-band+.33*brush));
        c=mix(c,hot,smoothstep(.56,.82,1.-band+brush*.5));
        alpha=(1.-smoothstep(.49+brush,.69+brush,band))*(.63+.37*bristles);
      }else{
        band=abs(x+.16*step(.61,n)*sin(q*14.));
        float aa=min(.062,max(.009,fwidth(band)));
        c=mix(shade,hue,1.-smoothstep(.57,.57+aa,band));
        c=mix(c,hot,1.-smoothstep(.19,.19+aa,abs(x+.07)));
        alpha=1.-smoothstep(.84,.84+aa,band);
      }
      // A broken leading edge, dragged pigment and a hairline reflection
      // run at different speeds along the blade. Filter subpixel lines.
      if(core>.5&&mode<2.5&&eclipse<.5){
        float u=q*5.2-clock*4.8+seed*11.;
        float curved=x+.15*(n-.5)+.086*sin(q*9.+clock*2.);
        float aa=clamp(fwidth(curved),.009,.41);
        float glint=1.-smoothstep(.006,.029+aa,abs(curved-.61));
        float stria=sin(curved*34.+2.1*grainy+u*.86)*.5+.5;
        float fiber=smoothstep(.74,.97,stria)*smoothstep(.23,.71,grainy);
        float edgeLight=glint*.041/(.041+aa)+.36*fiber*(1.-smoothstep(.62,.95,band));
        c+=mix(hue,hot,.76)*edgeLight*(mode<.5?.6:1.41)*(1.+tip);
        c*=.81+.22*grainy+.11*stria;
        alpha=sat(alpha*(.92+.11*fiber)+glint*.21*(1.-fwidth(q)));
        // A narrow displaced shadow separates specular threads from
        // the outer edge, including in bright exposures.
        float shadow=exp(-abs(curved+.43+.096*grainy)*23.);
        float groove=exp(-abs(curved-.14+.057*stria)*29.);
        c*=1.-.52*shadow;
        c+=hot*groove*.76;
        alpha=sat(alpha+.17*groove);
        float bleed=exp(-abs(curved+.68)*11.)*grainy;
        alpha+=bleed*.23;
      }
      if(core<.5){
        c=mix(hue,hot,(.41+.37*n)*(1.-.91*eclipse))*(mode==1.?1.89:1.);
        alpha=(1.-smoothstep(.13,1.,band))*(role==2.?1.:.77);
      }else if(eclipse>.5){
        float shadow=abs(x+.12)+.074*grainy;
        c=mix(shade*.44,hue*(mode==1.?3.:1.),1.-smoothstep(.12,.34,shadow));
        c+=hot*exp(-42.*abs(x+.14))*(mode==1.?2.:.62);
        c+=hue*exp(-21.*abs(shadow-.82))*(mode==1.?1.4:.6);
        alpha=1.-smoothstep(.74,.97,shadow);
      }
      if(mode==3.)a=step(.24,a)*(.83+.17*step(.61,a));
      if(role==5.)c+=hot*.78;
      if(core>.5&&mode<2.5){
        float nick=x+.24*(grainy-.5);
        float wire=exp(-49.*abs(abs(nick)-.68))+.64*exp(-61.*abs(nick-.19));
        float channel=smoothstep(.23,.81,abs(nick));
        if(variant==3.||variant==8.||variant==9.){
          c=mix(shade*.28,hue,channel)*(.61+grainy)+hot*(wire*1.76+tip*.34);
          alpha*=.74+.26*grainy;
        }else if(variant==2.){
          c=mix(shade,hue,smoothstep(.19,.62,grainy))+hot*(.46*wire+tip);
          alpha*=smoothstep(.21,.56,grainy+.16*(1.-band));
        }else if(variant==4.||variant==6.){
          alpha*=.42+.58*step(.39,grainy);c+=hot*wire*1.31;
        }else{
          c*=.53+.47*channel;c+=hot*wire;
        }
      }
      gl_FragColor=vec4(c*power,sat(a*alpha));END
    }`),ct("Shards",{position:[C.p,3],launch:[C.v,3],timing:[C.s,4],corner:[C.b,3]},C.i,8,`
    attribute vec3 launch,corner;
    attribute vec4 timing;
    varying vec3 vPos;
    varying vec2 vLife;
    void main(){
      float t=(clock-timing.x)/timing.y,u=sat(t),dt=u*timing.y*tempo;
      float s=timing.z*(1.-smoothstep(.72,1.,u)),phase=timing.w;
      float g=15.,h=max(.001,position.y);
      float impact=(launch.y+sqrt(sq(launch.y)+2.*g*h))/g;
      float after=max(0.,dt-impact);
      vec3 p=position;
      p.xz+=launch.xz*(min(dt,impact)*(1.-.19*min(dt,impact))+.26*after);
      p.y+=launch.y*dt-.5*g*dt*dt;
      if(after>0.)p.y=max(.0,after*((g*impact-launch.y)*.31-.5*g*after));
      p.y+=s*.64;
      p.xz+=breeze*.018*sq(dt);
      float roll=tau*phase+(dt-.84*after)*(6.43+phase*11.3);
      vec3 q=corner;
      q.xy=rot(roll)*q.xy;
      q.yz=rot(roll*.739)*q.yz;
      vPos=p+s*q;
      vLife=vec2(phase,u);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(vPos,1.);
      if(t<0.||t>1.)gl_Position=vec4(3.,3.,1.,1.);
    }`,`
    varying vec3 vPos;
    varying vec2 vLife;
    void main(){
      vec3 n=normalize(cross(dFdx(vPos),dFdy(vPos)));
      vec3 v=normalize(cameraPosition-vPos);
      float sun=sat(dot(n,normalize(vec3(-.72,1.,.51))));
      float rim=pow(sat(1.-dot(n,v)),2.);
      float spark=pow(sat(1.-vLife.y),2.3);
      vec3 stone=mix(vec3(.017,.016,.018),vec3(.18,.15,.13),.71*sun+.29*vLife.x);
      vec3 shard=mix(shade,hue,.19+.61*sun)+hot*rim*.53;
      vec3 c=arcFlash>.5||variant==4.?shard:stone;
      c+=hue*spark*(.22+rim*.98);
      gl_FragColor=vec4(c,gate());END
    }`),ct("Recoil, debris and pressure wave",{position:[_.p,3],velocity:[_.vel,3],uv:[_.uv,2],span:[_.span,4],info:[_.info,4]},_.i,6,`
    attribute vec3 velocity;
    attribute vec4 span,info;
    varying vec4 v,l;
    void main(){
      float t=(clock-span.x)/span.y,u=sat(t),kind=span.z,sz=span.w;
      float dt=u*span.y*tempo;
      float k=info.x,phase=info.y,alpha=1.-smoothstep(.47,1.,u);
      float a=k*tau;
      vec3 p=position,vel=velocity;
      vec2 px=uv*sz;
      vec3 q=vec3(0.);
      if(kind<.5||kind==2.){
        float gravity=kind==2.?14.6:8.;
        float age=dt*(1.-.24*u);
        p+=vel*age;
        p.y-=.5*gravity*dt*dt;
        vel.y-=gravity*dt;
        p.xz+=breeze*sq(dt)*(kind==2.?.024:.143);
        if(p.y<.021){
          p.y=.028+min(.26,-.26*p.y);
          vel.y=abs(vel.y)*.27;
          alpha*=.48;
        }
        if(variant==3.&&arcFlash>.5){
          p.xz=rot(dt*1.88)*p.xz;
          p.y+=dt*dt*2.7;
        }
        if(kind==2.)px=rot(a+dt*(6.+13.*phase))*uv*sz*vec2(.78,1.3);
      }else if(kind==1.){
        p+=vel*dt*(1.-.46*u);
        p.y=max(.048,p.y+.54*dt*dt);
        p.xz+=breeze*.2*dt*dt;
        px=rot(a+u*(phase-.5)*2.)*px*(.29+1.1*u);
        alpha*=smoothstep(.0,.16,u);
      }else if(kind==3.){
        p+=vel*sq(1.-u);
        p.xz+=.033*breeze*(1.-u);
        vel=-vel*2.;
        alpha=sin(3.141593*u);
      }else if(kind==4.){
        px*=1.24-.72*u;
        alpha*=1.-smoothstep(.14,.83,u);
      }else if(kind==5.||kind==7.){
        float r=sz*(1.-pow(1.-u,2.4));
        if(kind==5.)q=vec3(uv.x*r,.007,uv.y*r);
        px=kind==5.?vec2(.0):uv*r;
        alpha*=smoothstep(.0,.07,u);
      }else if(kind==6.){
        px=rot((phase-.5)*.23)*(px*vec2(2.43,.151));
      }else{
        px*=.43+.64*u;
        alpha=sin(3.141593*u);
      }
      vec4 mv=modelViewMatrix*vec4(p+q,1.);
      if(kind==0.||kind==3.){
        vec2 speed=(mat3(modelViewMatrix)*vel).xy;
        float L=length(speed);
        vec2 dir=speed/max(L,.001);
        float len=sz*(1.+min(10.,1.24*L))*(1.-.69*u);
        px=dir*uv.x*len+vec2(-dir.y,dir.x)*uv.y*sz*(1.-.42*u);
      }
      mv.xy+=px*length(modelViewMatrix[0].xyz);
      v=vec4(uv,u,kind);
      l=vec4(k,phase,alpha*info.z*gate(),dt);
      gl_Position=projectionMatrix*mv;
      if(t<0.||t>1.)gl_Position=vec4(3.,3.,1.,1.);
    }`,`
    varying vec4 v,l;
    void main(){
      vec2 p=v.xy;
      float u=v.z,kind=floor(v.w+.5),k=l.x,phase=l.y,a=l.z,d=length(p);
      vec3 col=vec3(.0);
      if(kind==0.||kind==3.){
        float streak=length(vec2(p.x-clamp(p.x,-.54,.48),p.y));
        float core=1.-smoothstep(.0,.49,streak);
        vec3 tone=arcFlash>.5?hue:mix(hue,vec3(1.,.51,.116),.53);
        col=mix(tone,hot,.35+.65*core);
        col*=mode==1.?1.59+2.86*core:1.;
        a*=mode==3.?1.-step(.89,abs(p.x)+abs(p.y)):1.-smoothstep(.04,1.,d);
        a*=.84+.16*cos(clock*47.+k*71.);
      }else if(kind==1.){
        if(d>1.)discard;
        float n=fb(3.13*p+vec2(k*67.,u*.71));
        float strength=sat(.78-d+(n-.42)*.83);
        if(mode==3.)strength=.53*step(.31,strength);
        if(mode==2.)strength=smoothstep(.13,.74,strength);
        vec3 dust=mix(vec3(.073,.057,.044),vec3(.316,.252,.197),n);
        vec3 energy=mix(shade*.76,hue,n*n*.43);
        col=mix(dust,energy,.19+.76*arcFlash);
        if(variant==2.)col+=hue*strength*sq(1.-u)*1.6;
        a*=strength*(mode==1.?.84:.68);
      }else if(kind==2.){
        float chisel=abs(p.y+p.x*.18)+.42*abs(p.x);
        if(chisel>.94||abs(p.x+.14*p.y)>.78)discard;
        float light=.48+.51*abs(sin(k*35.+u*12.));
        float face=step(-.25,p.x+p.y*.57);
        col=mix(vec3(.031,.026,.022),vec3(.24,.194,.151),light*face);
        col+=hue*step(.66,chisel)*sq(1.-u);
        if(arcFlash>.5||variant==4.)col=mix(shade,hue,.22+.61*light*face)+hot*.62*step(.77,chisel);
        if(mode==3.&&chisel>.68)col=shade*.31;
      }else if(kind==5.||kind==7.){
        float n=grain(vec2(atan(p.y,p.x)*4.7,k*33.));
        vec2 axis=p/max(d,.001);
        float erosion=fb(axis*4.73+vec2(k*27.,u*2.13));
        float veil=grain(axis*19.+p*11.41+4.57*erosion);
        float ring=abs(d-.78+.13*(erosion-.5)+.063*(veil-.5));
        float w=.021+.16*(1.-u);
        float detail=1.-smoothstep(.0,.008+fwidth(d),abs(ring-.069-.095*(1.-u)));
        float lace=exp(-abs(ring-.047*erosion)*77.)*veil;
        a*=sat(1.-smoothstep(.0,w,ring)+detail*.54*smoothstep(.14,.83,n)+lace*.64);
        a*=smoothstep(.13,.64,.33*veil+.67*erosion);
        col=mix(hue,hot,.31+u*.36+detail*.29);
        if(arcFlash<.5){col=mix(col,vec3(.41,.35,.29),.72);a*=.56;}
        if(mode==1.)col*=1.03+.69*lace;
      }else{
        float center=exp(-d*(kind==6.?6.5:5.7));
        float radial=1.-smoothstep(.0,1.,d);
        float star=pow(sat(1.-abs(p.x*p.y)*14.-d*.96),4.);
        col=mix(hue,hot,sat(center*3.+star))*((mode==1.)?2.+9.*center:1.);
        a*=mode==3.?step(.13,star+center):sat(.33*radial+2.18*center+star);
      }
      if(a<.003)discard;
      gl_FragColor=vec4(col,sat(a));END
    }`);let Et=_t(Z,M,bt,Lt(b));return(t,e=0,a=0)=>{Et?.(t/Q,e,a),Z.visible=t>=0&&t<Q,nt.clock.value=V(0,ot(t/Q,1)),nt.breeze.value.set(e,a)}}export{Zt as blade};
