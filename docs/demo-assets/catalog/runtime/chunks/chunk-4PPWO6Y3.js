/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as ie}from"./chunk-EBVVJZJG.js";import{f as re}from"./chunk-IYWVHLT3.js";import{n as ce}from"./chunk-WCF6RCN4.js";import*as f from"three";function Me(ne,w,Q,{fallback:le,school:fe=0}={}){let{PI:g,cos:l,sin:c,pow:pe,abs:B,max:F,min:R,sqrt:ye}=Math,u=g*2,me=w.score||le()[w.variant||0].score,I={cinematic:0,natural:1,stylized:2,toon:3}[w.style]??0,D=F(0,R(3,w.lod||0)),U=[1,.77,.53,.32][D]*(I===3?.8:1),de=D<2&&I<2,k=ie(w.seed||w.id||3101),W=w.density??1,ue=i=>F(3,Math.round(i*U)),j=i=>({value:i}),[ke,he,xe]=w.colors.map(i=>j(new f.Color(i))),S={ink:ke,mid:he,tip:xe,clock:j(0),phase:j(0),drift:j(new f.Vector2),theme:j(fe),style:j(I),turbo:j(w.turbulence??1),sustain:j(w.loop?1:0),load:j(R(1.3,W))},H=[],Z=[],$=[],J=[],N=[],Y=[],E=0;function A(i,e,t,o,s,a=0,r=0){let n=r===1?i:ue(i),d=[];for(let m=0;m<=n;m++)d.push(s(m/n));let v=H.length/3,b=k(),x=n>3&&[0,1,2].every(m=>B(d[n][m]-d[0][m])<1e-5);for(let m=0;m<=n;m++){let T=d[m],y=d[m===0&&x?n-1:F(0,m-1)],_=d[m===n&&x?1:R(m+1,n)],O=1/F(1e-6,Math.hypot(_[0]-y[0],_[1]-y[1],_[2]-y[2])),ve=m/n,be=e*(T[3]??1);for(let X=-1;X<2;X+=2)H.push(T[0],T[1],T[2]),Z.push((_[0]-y[0])*O,(_[1]-y[1])*O,(_[2]-y[2])*O),$.push(ve,X,be,t),J.push(E,o,b,a);if(m<n){let X=v+2*m;re(N,X)}}let V=R(9,Math.ceil(i));for(let m=0;m<V;m++){let T=Math.round((m+.5)*n/V),y=d[T];Y.push(y[0],y[1],y[2],E,o,b,a,T/n)}}function h(i,e,t=.047,o=0,s=0){A(2,t,o,s,a=>[0,1,2].map(r=>i[r]+(e[r]-i[r])*a),0,1)}function z(i,e,t,o,s,a,r,n=0,d=0,v=0,b=u,x=0){A(F(18,(80+R(44,F(o,s,a)*17))*B(b)/u),r,n,d,V=>{let m=v+b*V,T=o*l(m),y=s*c(m);return[i+T*l(x)-y*c(x),e+y*l(x)+T*c(x),t+a*c(m),B(b)<6.27?.1+.96*c(g*V):1]})}function K(i,e,t,o=0,s=.046,a=2,r=0,n=!1,d=1,v=0){let b=x=>{let V=u*x/i+o;return[v+l(V)*e,t+(n?0:c(V)*e),r+(n?c(V)*e:0)]};for(let x=0;x<i;x++)h(b(x),b(x+d),s,0,a)}function p(i,e,t,o,s,a=0,r=0,n=0){A(B(a)+B(r)>.3?37:26,t,o,s,d=>{let v=c(d*g);return[i[0]+(e[0]-i[0])*d+a*v,i[1]+(e[1]-i[1])*d,i[2]+(e[2]-i[2])*d+r*v,.014+pe(F(0,v),.63)*(1.43-.78*d)]},n)}function C(i,e,t,o,s=0){A(2,o,4,s,a=>[i+o*(a-.5)*2,e,t,1],0,1)}function q(i,e,t,o=0,s=.24){let a=[i];a[64]=e;let r=s;for(let n=32;n>=1;n/=2){for(let d=n;d<64;d+=n*2){let v=a[d-n],b=a[d+n];a[d]=[.5*(v[0]+b[0])+(k()-.5)*r,.5*(v[1]+b[1])+(k()-.5)*r*.48,.5*(v[2]+b[2])+(k()-.5)*r,.71+.54*k()]}r*=.648}A([64,48,32,16][D],t,0,o,n=>a[Math.round(n*64)],0,1)}let M=[-1,1];function ge(i){switch(i){case"wings":case"void":{let e=i==="void";for(let t of M){let o=e?7:13;for(let s=0;s<o;s++){let a=s/(o-1),r=[t*(.14+.92*(1-a)),2.42+.59*(1-a),.25*(a-.5)],n=[t*(1.12+2.03*l(a*1.52)+.22*c(a*g)),1.09+3.99*(1-a)+.31*c(a*u),-.22-.69*c(a*g)];p(r,n,e?.47:.19,e?2:1,5,t*.51,.51,a*.088),e?p(r,n,.038,0,5,t*.51,.48,a*.088):s%2===0&&p([t*.09,2.4,.37],[n[0]*.7,n[1]*.77+.38,.54],.116,1,5,t*.25,.23)}p([t*.05,2.33,0],[t*3.13,5.08,-.24],.13,0,5,t*.91,.42)}C(0,2.4,0,.68);break}case"flock":case"feathers":{let e=i==="flock";for(let t=0;t<23;t++){let o=t/22*2.85-1.42,s=e?(k()-.5)*6.9:.33*c(o),a=e?.27+k()*3.86:1.04,r=e?s+.56*c(t):3.36*c(o),n=e?a+.91:1.17+3.67*l(o);p([s,a,.33*l(t)],[r,n,-.37*l(t*.68)],e?.107:.194,1,e?4:5,.21*l(t*2),.34)}break}case"altar":for(let e of[1.32,2.08,2.34])z(0,.106,0,e,0,e,.05,0,1);K(7,2.03,.12,.17,.047,1,0,!0,3);for(let e=0;e<24;e++){let t=u*e/24;h([1.76*l(t),.12,1.76*c(t)],[1.97*l(t),.12,1.97*c(t)],.04,5,1)}break;case"basin":case"spiral":{let e=i==="basin";for(let t=0;t<4;t++)A(106,e?.115:.18,0,1,o=>{let s=t*g/2+o*(e?9:6.79),a=e?.16+o*2.36:.73+c(g*o)*.82;return[a*l(s),e?.11+.39*(1-o):.1+5.33*o,a*c(s),c(g*o)]});break}case"tide":for(let e=0;e<6;e++)A(90,.114+e*.022,3,7,t=>{let o=t*u,s=1.84+e*.29;return[s*l(o),.16+.25*e+.27*l(3*o+e*.48),s*c(o),.6+.43*c(8*o)]});break;case"lilies":for(let e=0;e<14;e++){let t=u*e/14;A(26,.29,1,1,o=>{let s=1.96*c(o*1.6);return[s*l(t),.08+(1.45+.56*(e%2))*o*o,s*c(t),c(o*g)]})}break;case"hands":case"wolf":{let e=i==="wolf";for(let t of M)for(let o=0;o<7;o++){let s=o/6;e?p([(s-.5)*4,2.5+t*(1.64-.6*B(s-.5)),0],[(s-.5)*3.56,2.5+t*(.82-.7*(o%2)),0],.21,5,8,.12*t,.46):p([t*(.35+.3*s),.13,-1+2*s],[t*(1.08+s),1.69+s*2.3,-1+2*s],.161,5,8,t*(1.2-.46*s),.34)}break}case"fault":for(let e=0;e<12;e++){let t=u*e/12,o=2.2+k()*1.55;q([0,.09,0],[o*l(t),.082,o*c(t)],.038,7,.35)}C(0,.13,0,1.7);break;case"tree":for(let e of M){p([0,.12,0],[e*.39,4.26,-.46],.13,0,4,.27*e,.3);for(let t=0;t<8;t++){let o=.53+t*.39,s=e*(2.43-.16*t);p([0,o,0],[s,o+1.6,l(t)],.076,0,4,e*.4,-.23),p([s*.57,o+.55,l(t)*.63],[s*.65,o+1.74,l(t)],.17,1,4,e*.19,.11)}}break;case"shrine":for(let e=0;e<8;e++){let t=u*e/8,o=2.12,s=o*l(t),a=o*c(t),r=2.94+.72*l(e*g);p([s,.11,a],[s,r,a],.2,5,1),z(s,r,a,.3,0,.3,.04,0,1)}break;case"steps":for(let e=0;e<8;e++){let t=-2.72+e*.76,o=.13+e*.49,s=1.44-e*.4;z(t,o,s,.67,0,.43,.074,0,4),h([t-.57,o,s],[t+.57,o,s],.086,2,4)}break;case"arch":for(let e of M)h([e*1.83,.08,-.4],[e*1.83,3.38,-.4],.11,5),z(0,3.38,-.4,1.84,1.84,0,.09,0,0,0,g),p([e*2.18,.15,-.6],[0,5.73,-.6],.14,1,0,e*.97,.31);break;case"nest":case"hour":{let e=i==="hour";for(let t=0;t<12;t++)A(44,.069,e?5:0,1,o=>{let s=u*t/12+o*(e?2.88:.84),a=e?.11+1.84*B(2*o-1):.28+1.69*c(o*g);return[a*l(s),.28+4.81*o,a*c(s)]});for(let t of[.3,5.1])z(0,t,0,e?2.12:.51,0,e?2.12:.51,.09,5);break}case"crown":z(0,3.12,0,1.63,0,1.63,.105,5,1);for(let e=0;e<15;e++){let t=e*u/15;p([1.63*l(t),3.12,1.63*c(t)],[2.13*l(t),4.09+.59*l(t*5),2.13*c(t)],.21,5,1)}break;case"spear":h([-1.63,.15,0],[1.32,4.55,-.52],.081,5,6),p([1,4.19,-.49],[2.11,5.82,-.63],.267,5,6);for(let e of M)p([1.27,4.49,-.5],[1.27+e*.78,4.49-e*.51,-.5],.11,1,6);break;case"bow":for(let e of M)p([1.26,2.65,0],[-.65,2.65+e*2.46,0],.151,1,0,.31,.16),h([-.65,2.65+e*2.46,0],[-2.23,2.65,.13],.033);h([-2.23,2.65,.13],[2.35,2.65,0],.055,5,6),p([1.39,2.65,0],[2.72,2.65,0],.162,5,6);break;case"blades":case"star":{let e=i==="blades";for(let t=0;t<(e?12:8);t++){let o=u*t/(e?12:8),s=l(o),a=c(o),r=e?2.33:2.73-.88*(t%2);p([s*(e?.88:0),2.67+a*(e?.88:0),0],[s*r,2.67+a*r,0],e?.128:.084,e?5:0,2,e?.29:0,e?.31:0),e&&h([s-.21*a,2.67+a+.21*s,0],[s+.21*a,2.67+a-.21*s,0],.041,5,2)}C(0,2.67,0,.84);break}case"sun":case"eclipse":{let e=i==="eclipse",t=e?1.54:1.21;z(0,2.61,-.31,t,t,0,.119,0,2),C(0,2.61,-.42,e?1.56:2.03,e?9:0);for(let o=0;o<28;o++){let s=u*o/28,a=t*(1.19+.44*k());p([t*l(s),2.61+t*c(s),-.3],[a*l(s+.095),2.61+a*c(s+.095),-.34],e?.037:.078,e?3:0,2)}break}case"rose":for(let e=0;e<9;e++){let t=e*u/9;z(1.17*l(t),2.56+1.17*c(t),0,1.013,.44,.49,.079,0,2,0,u,t)}K(9,1.14,2.56,0,.043,2,0,!1,2);break;case"moon":case"sickle":{let e=i==="moon";z(0,2.56,.23,2.03,2.03,0,e?.53:.317,e?2:5,e?0:2,e?.97:.76,e?4.49:3.47),e||h([-1.93,2.4,.14],[2.36,.32,.11],.06,5,2);break}case"sphere":for(let e=0;e<5;e++){let t=e*g/5;z(0,2.58,0,2.15,.82,1.09,.073,0,1,0,u,t),C(2.15*l(t),2.58+2.15*c(t),0,.41,1)}break;case"shield":for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++){let o=.83*t,s=(e+.5*B(t%2))*.97;if(o*o+s*s>4.17)continue;let a=1.36-.19*(o*o+s*s);K(6,.548,2.61+s,0,.031,0,a,!1,1,o),h([o-.37,2.61+s,a],[o+.37,2.61+s,a],.44,2)}break;case"harp":for(let e of M)p([0,.52,0],[e*1.47,4.95,0],.16,5,0,e*1.01,.26);for(let e=-6;e<=6;e++){let t=e*.224;h([t,.67+B(t)*.73,.12],[t,4.34+.3*l(t*3.71),.12],.021,0)}h([-1.77,4.33,0],[1.77,4.33,0],.086,5);break;case"books":for(let e=0;e<11;e++){let t=e*u/11,o=1.96*l(t),s=1.96*c(t),a=2.47+.96*c(t*2);h([o-.32,a,s],[o+.32,a,s],.49,2,1);for(let r=-2;r<=2;r++)h([o-.19,a+.132*r,s+.031],[o+.19,a+.132*r,s+.031],.018,0,1)}break;case"chains":for(let e of M)for(let t=-7;t<=7;t++)z(t*.419,2.51+e*t*.291,.17*c(t),.31,t%2?.129:.058,.12,.039,5,2,0,u,e*.62);break;case"smite":for(let e=-5;e<=5;e++){let t=.129*e;p([t,6.41,0],[t*.41,.035,0],e===0?.292:.072,e%2?3:0,3,.04*e,.13*c(e))}C(0,.26,0,1.71);break;case"storm":for(let e=0;e<9;e++){let t=e*u/9;q([.62*l(t),5.62,.62*c(t)],[2.81*l(t),.12,2.81*c(t)],.04,3,.89)}break;case"rip":for(let e of M){q([-.79,.18,0],[.73,5.36,0],.093,0,.67);for(let t=0;t<5;t++)q([0,2.66,.08],[e*(.48+t*.34),.6+t*.91,-.14],.032,7,.51)}break;case"comet":for(let e=-5;e<=5;e++)p([-3.37,5.99,e*.21],[.64,.51,0],e===0?.26:.103,e%2?0:3,3,-.74+.08*e,.37);C(.57,.48,0,1.4,3);break;case"cross":for(let e of M)p([-e*2.48,.46,-.25],[e*2.48,4.95,.35],.146,0,6);break;case"arrow":case"embers":case"veil":{let e=i==="arrow",t=i==="veil";for(let o=0;o<(t?37:24);o++){let s=t?(o-18)*.126:(k()-.5)*5.89,a=.11+k()*.91,r=k()*2.49-.74,n=e?1.31+k():k()*.42;p([s-n,a+(e?1.86:t?4.12:.29),r],[s,a,r],e?.06:t?.119:.04,t?3:0,i==="embers"?4:3,t?.19:0,.16,k()*.11)}break}default:if(!Q||!Q(i,{line:h,lance:p,flare:C,poly:K,oval:z,path:A,bolt:q,random:k,key:E}))throw Error("Unknown celestial cue "+i)}}me.forEach((i,e)=>{E=e,ge(i)});let ee=`
    uniform vec3 ink,mid,tip;
    uniform vec2 drift;
    uniform float clock,phase,theme,style,turbo,sustain,load;
    const float tau=6.28318530718;
    mat2 roll(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
    float grain(vec2 p){
      vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
    float ageAt(float k,float bias){
      if(sustain>.5)return .45+.17*sin(phase*tau-k*1.52-bias*8.);
      float offset=k==0.?0.:k==1.?.088:k==2.?.29:.505;
      float length0=k==0.?.61:k==1.?.74:k==2.?.62:.495;
      return sat((phase-offset-bias)/(length0-bias));
    }
    float envelope(float age){return smoothstep(.0,.148,age)*(1.-smoothstep(.62,.999,age));}
    vec3 warp(vec3 p,float motion,float age,float k,float rnd,float u){
      float a=smoothstep(.0,.51,age),f=k*.91+clock;
      float exit0=smoothstep(.58,1.,age);
      if(motion==1.)p.xz=roll(f*.63)*p.xz;
      if(motion==2.)p.xy=vec2(0.,2.61)+roll((a-.83)*.69+.38*f*mix(1.,-1.,mod(k,2.)))*(p.xy-vec2(0.,2.61));
      if(motion==3.)p.y+=1.77*(1.-a)-exit0*1.37+.11*sin(f*3.1+rnd*7.);
      if(motion==4.)p.y+=.39*sin(f*1.75+rnd*.42)+exit0*1.12-.46*(1.-a);
      if(motion==5.){
        float sweep=sin(4.44*clock+.35*p.y)*.48-.57*(1.-a);
        p.xy=vec2(0.,2.43)+roll(sweep*.42*sign(p.x))*(p.xy-vec2(0.,2.43));
        p.z+=sweep*abs(p.x)*1.18;
        p.x*=.36+.64*a;
      }
      if(motion==6.)p+=vec3(.8,.21,1.3)*(a-.83+exit0*.94);
      if(motion==7.)p.xz*=.26+.65*a+.39*exit0;
      if(motion==8.)p.xz*=1.51-.54*a-.86*exit0;
      p.xz+=drift*.019*max(0.,p.y)*(.24+.54*u);
      p.xz+=.022*turbo*vec2(sin(f*2.7+p.y*3.),cos(f*2.1-p.x*2.1));
      if(theme==2.){
        if(motion==10.){
          p.y=max(.064,p.y)*(.18+.82*a);
          p.xz+=u*vec2(sin(p.y*3.1-clock*4.6+rnd*7.),cos(p.y*2.7-clock*3.1+rnd*5.))*.17;
        }else if(motion==11.){
          p.xz*=.61+.56*a;
          p.y=.068;
        }else if(motion==12.){
          p.y=max(.1,p.y-4.9*(1.-a)+.43*exit0);
        }else if(motion==13.){
          p.y=2.6+(p.y-2.6)*(1.-.75*a+.64*exit0);
          p.xz*=1.1-.78*a+1.15*exit0;
        }else p.y+=(.18*sin(clock*2.+p.y*1.7)+exit0*.55)*u;
      }
      return p;
    }
  `,P=new f.BufferGeometry;P.setAttribute("position",new f.Float32BufferAttribute(H,3)),P.setAttribute("along",new f.Float32BufferAttribute(Z,3)),P.setAttribute("attrs",new f.Float32BufferAttribute($,4)),P.setAttribute("modes",new f.Float32BufferAttribute(J,4)),P.setIndex(N);function te(i,e,t,o,s=!1){let a=ce({uniforms:S,side:f.DoubleSide,transparent:!0,depthWrite:!1,forceSinglePass:!0,blending:s?f.AdditiveBlending:f.NormalBlending,chunks:["sat","hash21_i"],vertex:ee+e,fragment:ee+t}),r=new f.Mesh(i,a);r.frustumCulled=!1,r.renderOrder=o,ne.add(r)}te(P,`
    attribute vec3 along;
    attribute vec4 attrs,modes;
    varying vec4 uvw,info;
    void main(){
      float u=attrs.x,w=attrs.y,k=modes.x,m=modes.y,rnd=modes.z;
      float age=ageAt(k,modes.w);
      float a=envelope(age);
      vec3 p=warp(position,m,age,k,rnd,u);
      vec3 q=warp(position+along*.024,m,age,k,rnd,u);
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec2 axis=(modelViewMatrix*vec4(q-p,0.)).xy;
      vec2 normal=normalize(vec2(-axis.y,axis.x)+vec2(.0000001));
      float size=attrs.z*length(modelViewMatrix[0].xyz);
      if(attrs.w!=4.)size*=style==3.?1.54:style==2.?1.29:style==1.?.78:1.;
      size*=.4+.6*a;
      if(attrs.w==4.){
        // Camera-facing flare remains circular at every orbit angle.
        vec3 center=position-vec3((2.*u-1.)*attrs.z,0.,0.);
        mv=modelViewMatrix*vec4(warp(center,m,age,k,rnd,.5),1.);
        mv.xy+=vec2(2.*u-1.,w)*size;
      }else mv.xy+=normal*size*w;
      gl_Position=projectionMatrix*mv;
      uvw=vec4(u,w,rnd,attrs.w);
      info=vec4(age,k,m,a);
    }`,`
    varying vec4 uvw,info;
    void main(){
      float u=uvw.x,w=uvw.y,rnd=uvw.z,skin=uvw.w;
      float age=info.x,k=info.y,m=info.z,a=info.w;
      float g=abs(w);
      float aa=clamp(.47*fwidth(w),.012,.29);
      float fade=1.-smoothstep(.83-aa,1.,g);
      if(sustain<.5&&skin!=4.)a*=1.-smoothstep(age*4.8-.21,age*4.8+.02,u);
      if(a<.006)discard;
      float pulse=sin(6.283*(u*1.44-age*2.3-rnd*.61));
      float speck=grain(vec2(u*19.+rnd*17.-clock*1.53,w*3.8));
      float braid=sin(64.*w+u*41.-clock*6.86);
      ${de?`
      vec2 thread=vec2(u*15.-clock*2.83+rnd*7.,w*4.+speck*1.21);
      float grain2=grain(thread*vec2(2.15,3.8));
      float silk=grain(vec2(thread.x*.48,thread.y*4.3+grain2*1.26));
      float fineLine=1.-smoothstep(.008,.025+aa,abs(w-.46+.22*(speck-.5)+.055*grain2));
      float ripple=exp(-abs(silk-.56)*27.)*(1.-smoothstep(.065,.19,aa));
      `:"float fineLine=.0,ripple=.0,grain2=speck;"}
      float glow=.34+.31*(1.-g)+.23*pulse;
      float hot=exp(-g*8.)*(1.+.42*pulse);
      vec3 color=mix(ink,mid,sat(glow));
      float opacity=1.;
      if(skin<.5){
        float streak=pow(max(0.,1.-g),1.23);
        color=mid*(.23+streak*1.24)+tip*(hot*2.29+.48*fineLine+.34*ripple);
        color+=tip*.58*pow(max(0.,pulse),7.)*grain2;
        opacity=fade*(.22+.78*streak)*(.68+.32*speck);
      }else if(skin<1.5){
        float rib=abs(fract(u*28.-g*2.8+.25+.12*speck)-.5);
        float hairs=sin((u*38.-g*4.71)*tau)*(1.-smoothstep(.12,.59,fwidth(u)*38.));
        float barbs=smoothstep(.22,.62,grain2)*smoothstep(.45,.87,g);
        float taper=1.-smoothstep(.53,1.,g)*(.5+.5*step(.23,rib));
        color=mix(ink,mid,sat(.42+.24*sign(w)+.36*speck+.12*hairs));
        color+=tip*(hot*1.41+(.36+.2*pulse)*smoothstep(.32,.44,rib));
        opacity=taper*fade*(.77+.23*speck)*(1.-.37*barbs);
      }else if(skin<2.5){
        float rim=smoothstep(.65,.97,g);
        float glint=pow(max(.0,pulse),12.);
        float caustic=exp(-abs(w+.48*cos(4.2*u+clock*.83+rnd*3.))*17.);
        opacity=(.19+.57*rim+.16*speck+.18*caustic)*(1.-smoothstep(.93-aa*.51,1.,g));
        color=mix(ink,mid,.13+.47*speck)+tip*(.58*rim+.18*glint+.32*caustic+.15*ripple);
      }else if(skin<3.5){
        float edge=pow(max(.0,1.-g),1.65);
        color=mid*(.83+.47*speck)+tip*hot*.44;
        opacity=edge*(.29+.48*speck+.11*braid);
      }else if(skin<4.5){
        vec2 st=vec2(u*2.-1.,w);
        float dist=length(st);
        if(abs(m-9.)<.5){
          float halo=.89+.044*(speck-.5);
          float rim=exp(-abs(dist-halo)*29.);
          color=ink*.07+mid*rim*.69+tip*rim*rim;
          opacity=1.-smoothstep(.88,1.,dist);
        }else{
          float beam=exp(-39.*min(abs(st.x),abs(st.y)))*(1.-smoothstep(.08,.98,dist));
          color=mid*1.43+tip*(1.93*beam+2.67*exp(-dist*16.));
          float impact=exp(-abs(age-(m==3.?.47:.21))*21.)*(1.-sustain);
          float echo=exp(-abs(dist-.51-.092*speck)*43.)*impact;
          color+=tip*(.33*impact+.51*echo);
          opacity=pow(max(.0,1.-dist),3.12)+beam*.49+echo*.56;
        }
      }else if(skin>5.5){
        float plasma=grain(vec2(w*2.3+1.42*speck,u*5.-clock*1.73+rnd*12.));
        float line=exp(-19.*abs(g-.63+.34*(plasma-.5)));
        color=ink*.15+mid*(.28*speck+1.1*line)+tip*line*line*.72;
        opacity=fade*smoothstep(.04,.44,plasma+.15-g*.22);
        if(skin>6.5){
          color=ink*.19+mid*(plasma*.41+line*.35);
          opacity*=.41;
        }
      }else{
        float spec=pow(max(.0,cos(14.*u+clock*1.8+w*2.31)),12.);
        color=mix(ink,mid,sat(.22+.39*speck+.38*step(.0,w)));
        color+=tip*(hot*.87+spec*.68+.41*step(.79,g));
        opacity=fade;
      }
      if(theme==2.)color=mix(color,ink*.11,.52*smoothstep(.21,.82,g));
      if(skin>5.5)color+=mid*(ripple*.34+fineLine*.36)*fade;
      if(skin<3.5&&sustain<.5){
        float head=exp(-abs(u-(age*4.8-.17))*31.);
        color+=tip*head*fade*.87;
      }
      if(theme==1.)color+=tip*.15*step(.65,g)*step(.89,speck);
      if(style==0.)color+=mid*.27*speck;
      if(style==1.){
        color=mix(color,vec3(dot(color,vec3(.22,.62,.16))),.24)*.74;
        opacity*=.76+.34*speck;
      }
      if(style==2.)color+=.42*tip*pow(.5+.5*braid,6.);
      if(style==3.){
        color=g>.76?ink*.47:floor(color*3.5+.25)/3.5;
        opacity=floor(opacity*4.8+.4)/4.;
      }
      float fadeK=k==1.?1.:k==3.?.86:.8;
      gl_FragColor=vec4(max(vec3(.0),color),sat(opacity*a*fadeK));
    }`,7);let G=Math.floor((I===0?1024:I===3?346:612)*F(.12,W)*U),L=new f.InstancedBufferGeometry().copy(new f.PlaneGeometry(2,2)),oe=new Float32Array(G*4),se=new Float32Array(G*4),ae=new Float32Array(G*4);for(let i=0;i<G;i++){let e=Math.floor(k()*Y.length/8)*8;for(let t=0;t<4;t++)oe[4*i+t]=k(),se[4*i+t]=Y[e+t],ae[4*i+t]=Y[e+t+4]}return L.setAttribute("seed4",new f.InstancedBufferAttribute(oe,4)),L.setAttribute("origin4",new f.InstancedBufferAttribute(se,4)),L.setAttribute("anchor4",new f.InstancedBufferAttribute(ae,4)),L.instanceCount=G,te(L,`
    attribute vec4 seed4,origin4,anchor4;
    varying vec4 point;
    void main(){
      float age=ageAt(origin4.w,anchor4.z);
      float f=fract(clock*(.28+seed4.x*.4)+seed4.y);
      float dir=seed4.z*tau;
      vec3 velocity=vec3(cos(dir),seed4.x*2.33+.18,sin(dir));
      velocity.xz+=drift*.16;
      vec3 p=warp(origin4.xyz,anchor4.x,age,origin4.w,anchor4.y,anchor4.w)+velocity*f*seed4.w;
      p.y-=(theme==2.?.3:2.1)*f*f*seed4.w;
      p.xz+=.16*vec2(cos(clock+5.*p.y),sin(p.x+clock))*turbo*f;
      float size=(.006+.026*seed4.w*seed4.w)*(.53+.81*sin(3.14*f));
      if(style==3.)size*=1.52;
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec2 heading=(modelViewMatrix*vec4(velocity-vec3(.0,3.8*f,0.),0.)).xy;
      vec2 along=normalize(heading+vec2(.00001));
      mv.xy+=(position.x*vec2(along.y,-along.x)+position.y*along*(.92+2.41*seed4.w))*size*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*mv;
      point=vec4(position.xy,seed4.x,envelope(age)*sin(3.14159265*f));
    }`,`
    varying vec4 point;
    void main(){
      float g=length(point.xy);
      float a=style==3.?step(abs(point.x)+abs(point.y),.72):(.29*exp(-2.6*g*g)+.86*exp(-8.*g*g))*(1.-smoothstep(.72,1.,g));
      gl_FragColor=vec4(mix(mid,tip,point.z)*(style==0.?3.:1.45),a*point.w);
    }`,9,I!==3),(i,e=0,t=0)=>{let o=i/F(.02,w.duration);S.phase.value=w.loop?o%1:R(1,o),S.clock.value=i*(I===1?.79:1),S.drift.value.set(e,t)}}export{Me as a};
