/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as Te}from"./chunk-JSIUWTRN.js";import"./chunk-BWYAJC7O.js";import"./chunk-CUZXXIUU.js";import{a as ze,b as je,c as Pe}from"./chunk-ILUR5UFZ.js";import"./chunk-T364L23R.js";import{a as Y,b as le,c as ne,d as D}from"./chunk-XWNEEBJH.js";import{a as we}from"./chunk-EBVVJZJG.js";import{d as xe}from"./chunk-IYWVHLT3.js";import{n as ke}from"./chunk-WCF6RCN4.js";import{g as ye,h as be}from"./chunk-K76UQU77.js";import"./chunk-RRLCB7T7.js";var{sin:C,cos:G,abs:_e,sqrt:pe,min:ve,max:ee,exp:Z,PI:qe,floor:ge}=Math,ce=qe*2;function L(e){return e=Y(e),e*e*(3-2*e)}var Ce=e=>e-ge(e);function Me(e,d,m,O=0,I=0,W=!1){let[V,k,A]=d.colors,F=m/d.duration,{launch:P}=d.cine,x=le(d),ie=ne(d),[Q,X]=D(d,F),_=L((F-P+.04)/.22),H=e.globalAlpha,J=d.lod<2,N=(d.density??1)*(J?1:.52),g=f=>Ce(C(f*173.14+d.seed*.097)*9845.216),R=H;function K(f,p){e.fillStyle=f,e.globalAlpha=Y(R*p)}function E(f,p,r,y,z,s,l=0){K(z,s),e.beginPath(),e.ellipse(f,p,r,y,l,0,ce),e.fill()}function S(f,p,r,y,z,s=1){if(r<=0||z<.003)return;e.save(),e.translate(f,p),e.scale(1,s);let l=e.createRadialGradient(0,0,0,0,0,r);l.addColorStop(0,y),l.addColorStop(.46,y+"66"),l.addColorStop(1,y+"00"),K(l,z),e.fillRect(-r,-r,2*r,2*r),e.restore()}function j(f,p,r){e.globalAlpha=Y(R*r),e.strokeStyle=f,e.lineWidth=p,e.stroke()}function $(f,p,r,y,z,s,l){e.beginPath(),e.moveTo(f,p),e.lineTo(r,y),j(z,s,l)}function B(f,p,r,y,z,s,l,i=0){e.beginPath(),e.ellipse(f,p,r,y,i,0,ce),j(z,s,l)}function fe(){R=H*(1-L((F-P-.024)/.138));let f=X-1.86+L((F-P+.03)/.21)*5.5,p=18.4,r=Q-3.1-C(m*.31)*1.6,y=f-p,z=e.createLinearGradient(0,f,0,f+6);z.addColorStop(0,"#1a3254"),z.addColorStop(.3,"#0b132c"),z.addColorStop(1,"#040715"),K(z,1),e.fillRect(Q-85,X-65,170,130);for(let i=0;i<415;i++){let v=g(i),b=Q+24*(g(i+91)-.5)-m*.14,t=X+11*(g(i+172)-.35),n=.004+.012*v*v;E(b,t,n,n,"#c8dcff",.31+.64*v),v>.93&&S(b,t,.111,"#5fa2ff",.67)}let s=e.createRadialGradient(r,y,3,r,y,p);s.addColorStop(0,"#041022"),s.addColorStop(.84,"#123260"),s.addColorStop(.97,"#35669a"),s.addColorStop(1,"#b0e4ff"),E(r,y,p,p,s,1),e.save(),e.beginPath(),e.arc(r,y,p,0,ce),e.clip();for(let i=0;i<335;i++){let v=g(i*2),b=g(i*2+1),t=Q+(v-.5)*22-m*.17,n=X-b*8-1.25,o=.5+.3*G(t*2.7+n*6)+.16*C(1.84*n-3.2*t);o>.34&&S(t,n,.29+g(i+87)*1.21,"#cde9ff",.48*o,.25)}e.restore(),e.globalCompositeOperation="lighter";for(let[i,v,b]of[[.85,"#3076ff",.088],[.32,"#3979ff",.26],[.115,"#50bcff",.6],[.032,"#f8feff",.94]])B(r,y,p,p,v,i,b);let l=r+.38*m;S(l,f,2.1,"#ec822c",.48),S(l,f,.78,"#ffc177",.9),S(l,f,2.9,"#ffd9a1",.86,.036),E(l,f,.21,.21,"#fffdfa",1),e.globalCompositeOperation="source-over",R=H}function re(f,p,r,y,z){let s=ge(m*18);e.save(),e.globalCompositeOperation="lighter";for(let l=0;l<2;l++){e.beginPath(),e.moveTo(f,p);for(let i=1;i<=23;i++){let v=i/23,b=C(qe*v),t=f+(r-f)*v+b*(g(i+.3*l+s)-.5)*.24,n=p+(y-p)*v+b*(.17*C(v*16+s)+.36*(g(i+.7*l+s)-.5)+.22*l);e.lineTo(t,n)}j(V,.211,.27*z),j(k,.087,.41*z),j(A,.021,.9*z)}e.restore()}function se(f,p){let[r,y,z]=D(d,F,f),[s,l]=D(d,ee(0,F-.016),f),i=x===4&&p?L((F-P-.125)/.05):1;if(R=H*i,R<.003)return;e.save(),e.translate(r+.034*z,y-.036*z),e.scale(f.radius,f.radius),e.rotate(Math.atan2(r-s,ee(.016,l-y))),e.globalCompositeOperation="lighter",S(0,0,2.25,V,.38+.53*_);let v=p?13:J?64:28;for(let o=0;o<v;o++){let a=g(o+45),c=g(o+324),h=2.4*o+1.6*m,T=G(h),w=(.62+_*10.4)*(.47+.77*c),q=(.061+.84*_)*(.32+.68*a);e.beginPath();for(let M=0;M<=18;M++){let U=M/18,oe=(.75+.46*a)*T*(1+U*(a*1.52-.82))+.085*C(h+8*U-7*m)*U+U*U*O*.032,ae=-.36+w*U;e.lineTo(oe,ae)}j(V,.132+.19*c,.15*q),j(k,.017+.024*c,.44*q),a>.66&&j(A,.008,.79*q)}for(let o=0;o<(p?48:274)*N;o++){let a=g(o+241),c=g(o+417),h=Ce(m*(.46+c)+a),T=(o%2?1:-1)*(.78+(1.71*a+.41)*h)+C(o*11.41)*.38,w=-.19+h*(.57+_*9.3)+.094*o%1;$(T,w,T,w+.028+.45*c*c*_,c>.5?k:A,.007+.017*a,(.078+_)*(1-h))}e.globalCompositeOperation="source-over";let b=.72*m+.81*p;x===7&&e.scale(.56,1.66),x===1&&e.scale(.93,1.29);function t(){e.beginPath();for(let o=0;o<88;o++){let a=ce*o/88,c=a+b,h=x===3?.978:1+.037*C(7*c)+.042*C(11*c+.76)+.032*C(21*c+.64*C(14*a));e.lineTo(G(a)*h,C(a)*h)}e.closePath()}let n=e.createRadialGradient(.21,.32,.01,0,0,1.18);if(n.addColorStop(0,"#170e19"),n.addColorStop(.65,"#352126"),n.addColorStop(.86,V),n.addColorStop(1,A),t(),K(x===3?"#040319":n,1),e.fill(),j(k,.058,.97),j(A,.024,.91),x!==3){e.save(),e.clip(),e.rotate(b*.36);for(let o=0;o<(J?214:94);o++){let a=o*2.3999,c=g(o+29),h=.085+.16*g(o+74),T=c*G(a),w=c*C(a);E(T,w,h,h*(.47+.48*g(o+16)),o%2?"#8a7881":"#100c11",.16+.38*g(o+26),a)}e.globalCompositeOperation="lighter";for(let o=0;o<(J?21:13);o++){let a=g(o+86)*1.64-.82,c=g(o+117)*1.71-.86,h=o*2.4,T=.24+.54*g(o+72);e.beginPath(),e.moveTo(a,c);for(let q=0;q<7;q++){let M=h+.3*C(7*o+q+m*.51);e.lineTo(a+T*q/6*G(M),c+T*q/6*C(M))}let w=(.52+.46*C(o*3.1+m*2.9)+_)*.74;j(V,.15,.38*w),j(k,.05,.79*w),j(A,.011,w)}e.restore(),e.globalCompositeOperation="lighter",S(0,-.8,1.44,k,.46+.45*_,.69),S(-.1,-.95,.76,A,.43+.45*_,.29)}if([3,5,6].includes(x)){e.globalCompositeOperation="lighter";for(let o=0;o<3;o++){let a=.31+.23*C(m*.71+o)+(x===3?.01*o:.42*o);B(0,0,1.43+o*.24,.34+.21*o,k,.06,.47,a),B(0,0,1.43+o*.24,.34+.21*o,A,.014,.96,a)}}if(x===1)for(let o=0;o<9;o++){let a=G(2.4*o+m)*1.12,c=1.5+g(o)*1.31;e.beginPath(),e.moveTo(a-.12,-.14),e.lineTo(a*.91,c),e.lineTo(a+.13,.09),K(k,.46),e.fill(),j(A,.015,.83)}if(x===6&&!p)for(let o=0;o<3;o++){let a=o*2.39+ge(m*4.21);re(G(a)*.84,C(a)*.84,2.38*G(a+.31),2.38*C(a+.31),.65)}e.restore(),R=H}function de(f,p){let r=m-f.hit*d.duration,y=Z(-r*6.8),z=Z(-r*1.63);e.save(),e.translate(f.x,-.14*f.z),e.scale(f.radius,f.radius);let s=1.86*pe(r)+r*3.86,l=1-L((r-.45)/1.13),i=ve(s,1.86);E(0,0,i,i*.19,"#1c1221",.84),e.globalCompositeOperation="lighter",S(0,0,3.8,V,.61+.39*z,.24),B(0,0,i,i*.19,k,.067,.24+.71*z);let v=s;B(0,.15,v,v*.18,k,.135,.44*l),B(0,.15,v,v*.18,A,.041,.88*l),B(0,.18,v*.82,v*.14,A,.024,.69*l);for(let t=0;t<43;t++){let n=t*2.3999,o=ve(s,1.24+2.7*g(t+19));e.beginPath();for(let a=0;a<=6;a++){let c=n+g(t*6+a)*.11;e.lineTo(o*a/6*G(c),.2*o*a/6*C(c))}j(k,.019,Z(-r*.91))}if(x===1||x===7)for(let t=0;t<27;t++){let n=L(r*4),o=(2.6+g(t)*2.1)*n,a=t*2.3999,c=G(a),h=o*(1-_e(c)*.63);e.beginPath(),e.moveTo(c-.16,.07),e.lineTo(c*2.95*n,h),e.lineTo(c+.16,.07),e.closePath(),K(k,.44*(1-L((r-1)*.84))),e.fill(),j(A,.021,.84*(1-L((r-1)*.84)))}if(e.globalCompositeOperation="source-over",x===3||x===5){e.globalCompositeOperation="lighter";for(let t=0;t<6;t++){let n=(1.87+.22*t)*L(r*2.81)*(x===5?1+r*.42:1),o=x===3?1.67*L(r*2.11):.17*t,a=x===3?.24+.08*C(t*.44+m):.02;B(0,o,n,.16*n,k,.045,1-L((r-1)*.95),a)}e.globalCompositeOperation="source-over"}if(x===7){e.globalCompositeOperation="lighter";for(let t=0;t<13;t++){let n=(4.11+5.4*g(t))*L(r*3),o=c=>C(3.41*t+m*4+c)*(1.13*c+.19);e.beginPath(),e.moveTo(o(0),.04);for(let c=1;c<=20;c++)e.lineTo(o(c/20),n*c/20);let a=1-L(r-.31);j(V,.14,.67*a),j(k,.063,.74*a),j(A,.021,.78*a)}e.globalCompositeOperation="source-over"}let b=p?24:J?118:65;for(let t=0;t<b;t++){let n=g(t+152),o=g(t+322),a=g(t+282),c=2.3999*t,h=ee(0,r-.21*o);if(!h)continue;let T=n<.32,w=(1-Z(-h*3))*(.21+n*2.47)+.14*h,q=h*(3.92-.67*h)*(.48+.69*o);n>.32&&n<.48&&(w*=.34,q*=.15+1.8*(n-.32)),T&&(w=(1.61*pe(h)+3.36*h)*(.8+.24*o),q=.11+h*.42),x===3&&(w=4*(1-Y(h*.67)),q*=.52);let M=c+(x===3?h*3.1:0),U=w*G(M)+O*h*h*.068,oe=q-w*C(M)*.14+I*h*h*.009,ae=(.26+1.52*pe(h))*(.52+.59*a)*(T?.69:1),he=L(h*10)*(1-L((h-(T?.66:1.36))/(T?1.31:1.91)));S(U,oe,ae,a>.51?"#626273":"#27222e",he*.81),e.globalCompositeOperation="lighter",S(U,oe,ae,k,he*Z(-h*(1.9+1.83*n))),S(U,oe,ae*.84,V,he*Z(-h*1.25)),e.globalCompositeOperation="source-over"}e.globalCompositeOperation="lighter";for(let t=0;t<(p?72:620)*N;t++){let n=g(t+12),o=g(t+132),a=ee(0,r-.17*o),c=3+10.36*o*o,h=(1.84+7.86*n)*G(t*2.4),T=h*a+O*a*a*.031,w=a*(c-7.61*a);if(w<=.02)continue;x===7&&(w*=1.24,T*=.64);let q=L(w*4)*(1-L((a-1.14)*1.3)),M=.04+.1*n;$(T,w,T-M*h,w-M*(c-15.22*a),t%3?V:k,.014+.016*n,.37*q),$(T,w,T-.19*M*h,w-.19*M*(c-15.22*a),t%3?k:A,.012+.019*n,.82*q)}S(0,.6,6.1,V,.75*z),S(0,.47,4,k,.89*Z(-r*3.6)),S(0,.69,3.2,A,ve(1,2.6*y)),S(0,.76,7.8,A,y,.032),e.restore()}e.save(),!W&&d.mood!=="none"&&F<P+.162&&fe();for(let f=ie.length-1;f>=0;f--){let p=ie[f];if(x===6&&f){let[r,y]=D(d,F,p);re(Q,ee(.31,X),r,ee(.26,y),1-L((F-p.hit)/.085))}F>=p.hit?de(p,f):se(p,f)}e.restore()}import*as u from"three";var Ae=[`attribute vec2 form;
  varying vec4 ridge;
  void main(){
    int i=int(form.x);
    vec4 h=heads[i],root=roots[i];
    float q=form.y,a=q*2.3999,u=uv.x,v=uv.y*2.-1.,age=max(.0,root.z);
    float random=hash(vec2(seed,q+float(i))),theta=a+clock*.79;
    vec3 anchor=h.xyz,offset=vec3(0.);
    float activeLight=h.w,rad=root.w;
    if(kind==6.){
      // A discharge conducts between the hot cores. After contact the
      // endpoints cling to the corresponding craters and fade together.
      vec3 start=heads[0].xyz,end=h.xyz;
      start.y=max(.17,start.y);end.y=max(.17,end.y);
      if(i==0){
        float turn=q*1.57+floor(clock*6.)*1.72;
        end+=vec3(cos(turn),sin(turn),sin(2.*turn))*(2.14+random);
        end.y=max(.18,end.y);
      }
      vec3 d=normalize(end-start+vec3(.0001));
      vec3 side=normalize(cross(d,vec3(.002,.003,1.)));
      float j=floor(clock*17.)+q*7.;
      float bolt=hash(vec2(u,j))-.5;
      float chaos=sin(u*14.+j)*.148+sin(u*36.+j*3.)*.087+.274*bolt;
      float envelope=sin(PI*u);
      anchor=mix(start,end,u);
      offset=side*((chaos+.15*q)*envelope+.072*v)+vec3(0.,age*.44*envelope,0.);
      activeLight=(.31+.93*hash(vec2(j,seed)))*(1.-smoothstep(.056,.73,age));
    }else if(kind==1.){
      float h0=.17+random*2.2;
      float k=.31+.42*random;
      float width=(1.-u*u)*.27;
      float w=rad*(1.12-.49*u+width*v);
      offset=vec3(cos(theta)*w,(h0*u-.37)*rad,sin(theta)*w);
      if(root.z>=.0){
        anchor.y=.14;
        activeLight=smoothstep(.04,.41,age)*(1.-smoothstep(1.48,2.77,age));
        float r=(1.03+u*1.7+.23*v*(1.-u))*rad;
        offset=vec3(cos(a)*r,u*rad*(1.2+random*3.47),sin(a)*r);
        offset.y*=smoothstep(.0,.51,age);
      }
    }else if(kind==3.){
      float lengthScale=1.36+(q+.3*v)*.099;
      float angle=a+u*(1.19+2.7*random)+clock*(.85+1.6*random);
      float rr=rad*(lengthScale-.32*u);
      offset=vec3(cos(angle)*rr,.25*rr*sin(2.*angle),sin(angle)*rr);
      offset.xy=rot(.29+sin(clock*.65)*.22)*offset.xy;
      if(root.z>=0.){
        anchor.y=.42+1.82*smoothstep(.0,.64,age);
        offset*=smoothstep(.0,.37,age)*1.43;
        activeLight=(1.-smoothstep(1.04,2.67,age));
      }
    }else if(kind==5.){
      float angle=a+1.5*u-clock;
      float r=rad*(1.94+.17*v)+random*.24;
      offset=vec3(r*cos(angle),r*.42*cos(angle),r*sin(angle));
      if(root.z>=.0){
        anchor.y=.24+age*.64;
        float radius=rad*(.8+age*2.32+.074*v);
        offset=vec3(cos(angle)*radius,q*.082,sin(angle)*radius);
        activeLight=1.-smoothstep(.61,1.92,age);
      }
    }else{
      float r=rad*(.42+.86*sin(PI*u)+.087*v);
      offset=vec3(r*cos(theta),rad*(-1.61+u*2.4),r*sin(theta));
      if(root.z>=.0){
        anchor.y=.01;
        float radius=rad*(.26+u*u*1.06+.069*v);
        float turn=a+u+clock;
        offset=vec3(cos(turn)*radius,u*rad*(3.46+random*6.41)*smoothstep(.0,.37,age),sin(turn)*radius);
        activeLight=1.-smoothstep(.34,1.37,age);
      }
    }
    ridge=vec4(u,v,random,activeLight);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(anchor+offset,1.);
  }`,`varying vec4 ridge;
  void main(){
    float u=ridge.x,v=ridge.y;
    float energy=sin(PI*u);
    float k=exp(-abs(v)*5.);
    vec3 col=mix(ink,gold,ridge.z)+white*k;
    float alpha=(.19+.81*k)*energy;
    if(kind==1.){
      col=gold*(.51+.28*sign(v))+white*(.47*u+.74*pow(abs(v),11.));
      alpha=.44;
    }
    if(kind==6.)alpha=(.14+1.32*k)*pow(max(.0,energy),.36);
    if(kind==3.)alpha*=.26+.54*abs(sin(29.*u-clock));
    if(kind==5.)alpha*=.79+.41*sin(41.*u);
    gl_FragColor=vec4(grade(col),max(0.,alpha*ridge.w)); FINAL
  }`];var me=[`varying vec2 view;
  void main(){
    view=position.xy*vec2(projectionMatrix[1][1]/projectionMatrix[0][0],1.);
    gl_Position=vec4(position.xy,.99999,1.);
  }`,`varying vec2 view;
  uniform float showSky;
  float stars(vec2 p,float freq,float density){
    vec2 g=p*freq,i=floor(g),r=fract(g);
    float n=hash(i),v=hash(i+.3);
    vec2 d=r-vec2(.15+.7*v,.15+.7*hash(i+.7));
    float size=length(d)*freq;
    return step(density,n)*(1.15+.93*sin(v*82.+clock*1.6))*exp(-size*size*.34)*(.14+.97*v);
  }
  void main(){
    if(showSky<.5)discard;
    vec2 p=view;
    p=rot(.116+.082*smoothstep(.04,.31,phase))*p;
    p.x-=phase*.52-.065;
    float h=p.y+.27+.091*p.x*p.x-1.6*smoothstep(launch-.03,launch+.18,phase);
    vec2 uv=vec2(p.x,p.y+.13*phase);
    float starscape=stars(uv,17.,.966)+stars(uv,43.,.911)*.94;
    float dust=cloud(uv*1.45+5.)*.9+cloud(uv*5.)*.3;
    float g=exp(-3.8*abs(uv.y-.64*uv.x-.52+dust*.42));
    vec3 rgb=vec3(.001,.002,.009)+vec3(.031,.055,.13)*(dust*dust)*g;
    rgb+=vec3(.59,.78,1.)*starscape+vec3(.11,.25,.6)*exp(-h*h*83.);
    vec2 water=vec2(p.x*3.1,-sqrt(max(.0,-h))*6.);
    water.x+=.7*water.y+.12*clock;
    float c1=cloud(water*.51),c2=cloud(water*1.8+c1),c3=cloud(water*5.2-c2);
    float bank=smoothstep(.39,.73,c1*.46+c2*.32+c3*.24);
    float coast=cloud(water*.82-28.);
    float night=1.-smoothstep(-2.,1.61,p.x+h);
    vec3 ground=mix(vec3(.002,.021,.063),vec3(.041,.15,.25),coast);
    vec3 earth=mix(ground,vec3(.53,.69,.79),bank*.82);
    earth*=.044+.86*night;
    earth+=vec3(.55,.21,.03)*step(.81,cloud(water*9.))*smoothstep(.66,.93,coast)*(1.-bank)*(1.-night);
    rgb=mix(rgb,earth*(.67+.27*exp(h*1.9)),1.-smoothstep(-.008,.009,h));
    rgb+=vec3(.024,.23,.71)*exp(-abs(h)*13.)+vec3(.21,.76,1.)*exp(-abs(h)*74.);
    vec2 q=vec2(p.x+1.09,h-.041);
    float d=length(q);
    rgb+=vec3(1.,.51,.19)*(.106/(.029+d*d*5.)+.52*exp(-abs(q.y)*87.-abs(q.x)*1.61));
    rgb+=vec3(2.,2.,1.7)*(1.-smoothstep(.036,.054,d));
    rgb+=vec3(.12,.27,.54)*smoothstep(launch-.01,launch+.1,phase);
    gl_FragColor=vec4(grade(rgb),1.-smoothstep(launch+.024,launch+.162,phase)); FINAL
  }`];var Se=[`attribute float body;
  varying vec2 ground;
  varying vec4 source;
  void main(){
    source=roots[int(body)];
    ground=position.xy*10.;
    vec3 pos=vec3(source.x+ground.x*source.w,.082,source.y+ground.y*source.w);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
  }`,`varying vec2 ground;
  varying vec4 source;
  void main(){
    float age=source.z;
    if(age<0.)discard;
    float r=length(ground),a=atan(ground.y,ground.x+.0001);
    float n=cloud(ground*1.52),fine=cloud(ground*15.);
    float wall=r+.41*n+.14*fine;
    float wave=1.86*sqrt(age)+age*3.86;
    float fade=(1.-smoothstep(.88,.998,phase))*(1.-smoothstep(8.7,9.94,r));
    float size=1.-smoothstep(1.33,2.4,wall);
    float rim=exp(-abs(wall-2.)*5.);
    float channel=fract(5.41*a+.43*n+.28*fine+.42*sin(a*8.+r*.91));
    float crack=exp(-abs(channel-.5)*53.)*(.25+.75*cloud(ground*1.7));
    float pulse=exp(-abs(r-wave+.24*n)*8.)*(1.-smoothstep(.49,1.66,age));
    float echo=exp(-abs(r-.84*wave-.15*n)*20.)*(1.-smoothstep(.34,1.2,age));
    float heatLoss=exp(-age*.84);
    float radial=1.-smoothstep(.3,5.1,r+n);
    float shine=heatLoss*(.29*radial+2.2*rim+crack*radial*8.);
    float flare=max(0.,2.46-r*.32)*exp(-6.*age);
    vec3 col=vec3(.024,.012,.014)*fine+ink*(heatLoss*size*.64+shine*.62)+gold*(shine*shine*.53+flare);
    col+=pulse*(gold*1.86+white*.42)+white*echo*1.16;
    float alpha=sat(size+.87*rim+crack*radial*4.+pulse+echo+flare+.36*radial*heatLoss);
    alpha*=1.-smoothstep(wave,wave+1.6,wall);
    if(alpha<.006)discard;
    gl_FragColor=vec4(grade(col),alpha*fade); FINAL
  }`],Le=[`attribute vec2 form;
  varying vec4 attr;
  void main(){
    vec4 root=roots[int(form.x)];
    float age=max(0.,root.z),j=form.y;
    float v=uv.y*2.-1.,a=uv.x*TAU;
    float u=sin(a*19.+sin(a*8.))*.039+.019*sin(a*42.+age*4.);
    float life=step(0.,root.z)*(1.-smoothstep(.89,.998,phase));
    vec3 pos=vec3(root.x,.04,root.y);
    float rad=1.86*sqrt(age)+age*3.86;
    if(j<3.){
      // Three thin fronts with varying curvature and ionization.
      float bend=(j-.76)*.071;
      float radius=(rad*(1.+bend)+u+v*.086)*root.w;
      pos+=vec3(cos(a)*radius,.21+(.13+u)*j+u,sin(a)*radius);
      life*=(1.-smoothstep(.46,1.55,age))*(1.-.18*j);
    }else if(j<8.){
      // Crown sheets reach their apex and fold back into the pressure front.
      float reach=sat(age*3.1),f=uv.y;
      float height=kind==7.?7.:kind==1.?4.:3.52;
      float k=.22+.68*pow(.5+.5*sin(a*(7.+j)+j*2.+u*12.),3.);
      float y=f*height*reach*k*(1.-smoothstep(.29,1.19,age));
      float rr=(.38+reach*(.24*j+.23)+f*(.92+u+sin(a*4.+j)*.63))*root.w;
      pos+=vec3(rr*cos(a),y*root.w,rr*sin(a));
      life*=1.-smoothstep(.22,.96,age);
    }else{
      // Ballistic threads of displaced mantle or a fluted wall of ice.
      float x=uv.x;
      float A=j*2.399963,rand=hash(vec2(j,seed));
      float h=max(.0,age-.16*rand);
      float tm=mix(max(0.,h-.24),h,x);
      float radius=tm*(2.5+rand*5.)+.17;
      float y=tm*(5.2+5.9*hash(vec2(j+.5,seed)))-7.62*tm*tm;
      float wid=(.011+.028*rand)*sin(x*PI);
      if(kind==1.){
        radius=.31+x*(.8+1.8*rand)*sat(age*4.);
        y=x*(1.55+3.46*hash(vec2(j,seed+7.)))*sat(age*4.);
        wid=.18*(1.-x*x);
      }else if(kind==3.){
        A+=x*5.+age*6.;
        radius=(1.-x)*min(4.5,age*9.);
        y=1.18*sin(PI*x)+.46;
        wid=.032;
      }else if(kind==7.){
        y*=1.53;radius*=.48;
      }
      pos+=vec3(radius*cos(A)-wid*v*sin(A),max(.0,y),radius*sin(A)+wid*v*cos(A))*root.w;
      life*=(1.-smoothstep(kind==1.?1.1:.7,kind==1.?2.3:1.55,age))*smoothstep(.02,.17,y)*smoothstep(.0,.06,h);
    }
    attr=vec4(uv,life,j);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
  }`,`varying vec4 attr;
  void main(){
    float u=attr.x,v=attr.y,a=attr.z,j=attr.w;
    if(a<.003)discard;
    float z=abs(2.*v-1.);
    vec3 c;
    if(j<3.){
      c=gold*1.32+white*.91;
      a*=exp(-z*z*3.9)*(.54+.68*sin(u*133.+j)*sin(u*173.+clock));
    }else if(j<8.){
      float n=cloud(vec2(u*62.,v*3.-clock*4.)+j);
      c=ink+gold*(.29+n)+white*.23;
      a*=.69*(1.-v)*smoothstep(.25,.68,n)*sin(2.31*v+.72);
    }else{
      c=gold*.88+white*(u*u*.82+.16)+ink*.73;
      a*=exp(-z*2.)*smoothstep(.0,.92,u+.14);
      if(kind==1.)a=.57*attr.z*(.21+z*z+v*.34);
    }
    gl_FragColor=vec4(grade(c),max(0.,a)); FINAL
  }`],ue=[`attribute vec4 mote;
  varying vec4 smokeParams;
  varying float life;
  void main(){
    int i=int(mote.x);
    vec4 root=roots[i];
    float q=mote.y,b=mote.z,c=mote.w,a=q*TAU;
    bool skirt=b<.32;
    float delay=skirt?.17*c:.04+.32*c;
    float age=max(0.,root.z-delay),f=sat(age/2.57);
    float heat=exp(-age*(1.85+1.92*q));
    float rr=(1.-exp(-age*3.))*(.21+b*2.47)+.34*f;
    float rise=age*(3.92-.67*age)*(.48+.69*c);
    if(b>.32&&b<.48){rr*=.34;rise*=.15+1.8*(b-.32);}
    if(kind==7.){rr*=.56;rise*=1.38;}
    if(kind==3.){rr=4.*(1.-sat(age*.67));rise*=.5;a+=age*3.;}
    if(skirt){
      rr=(1.61*sqrt(age)+3.36*age)*(.8+.24*c);
      rise=.13+age*(.18+.65*b);
    }
    vec3 p=vec3(root.x,.12,root.y)+vec3(rr*cos(a),rise,rr*sin(a))*root.w;
    p.xz+=wind*age*age*(.036+.052*c);
    float rad=(.33+1.82*sqrt(age))*(.54+.64*q)*root.w*(skirt?.77:1.);
    vec4 mv=modelViewMatrix*vec4(p,1.);
    mv.xy+=rot(13.*b+.51*age)*(position.xy*rad)*length(modelViewMatrix[0].xyz);
    smokeParams=vec4(uv,heat,c+age*.061);
    life=smoothstep(.0,.087,age)*(1.-smoothstep(skirt?.64:1.1,skirt?1.86:3.26,age))*(1.-smoothstep(.87,.998,phase));
    gl_Position=projectionMatrix*mv;
  }`,`varying vec4 smokeParams;
  varying float life;
  void main(){
    if(life<.001)discard;
    vec2 p=smokeParams.xy*2.-1.;
    float d=dot(p,p);
    if(d>1.)discard;
    float heat=smokeParams.z;
    vec2 uv=p*2.+smokeParams.w*11.;
    float shape=cloud(uv+cloud(uv*1.5+clock*.16));
    float detail=cloud(uv*3.7+shape*1.21);
    float n=.66*shape+.34*detail;
    float alpha=smoothstep(.01,.65,1.-d+n*1.03-.62)*(1.-d*.83);
    float light=sat(.74*shape+.28*detail+.36*p.y);
    vec3 soot=mix(vec3(.029,.025,.039),vec3(.19,.178,.184),light*light);
    vec3 flame=ink*(.16+1.55*n)+gold*(.6+n*n*4.)+white*pow(sat(n),3.)*3.1;
    vec3 col=soot+flame*heat*(1.+heat*1.4)+ink*.26*light*sqrt(heat);
    gl_FragColor=vec4(grade(col),alpha*life*.82); FINAL
  }`];var Oe=[`attribute vec4 mote;
  varying vec4 glyph;
  varying float heatValue;
  void main(){
    int i=int(mote.x);
    vec4 head=heads[i],root=roots[i];
    float q=mote.y,b=mote.z,c=mote.w,a=q*TAU;
    vec3 dir=normalize(tails[i].xyz);
    vec3 e=normalize(cross(dir,vec3(0.,0.,1.))),z=cross(dir,e);
    vec3 p=head.xyz,velocity=dir;
    float size=0.,life=0.,stroke=0.,type=0.;
    if(root.z<0.){
      float age=fract(clock*(.44+b*1.72)+c);
      float cap=.69+b*.45;
      vec3 radial=cos(a)*e+sin(a)*z;
      float reach=age*(3.3+6.6*b)*mix(.27,1.,heat);
      p+=root.w*(radial*(cap+age*(.46+b*1.06))-dir*(reach-.38));
      p.xz+=wind*.041*age*age;
      size=root.w*(.019+.061*c*c);
      life=head.w*sat(sin(PI*age)*5.)*(1.-age)*(.08+.92*heat);
      stroke=(.13+.44*b*b)*heat;
      if(c>.91){size*=1.8;stroke=.0;type=1.;}
      heatValue=1.-age;
    }else{
      float age=max(0.,root.z-c*.17);
      float speed=1.84+7.86*b;
      velocity=vec3(speed*cos(a),3.+10.36*c*c,speed*sin(a));
      if(kind==7.){velocity.xz*=.59;velocity.y*=1.32;}
      if(kind==3.){a+=age*3.4;velocity.xz=vec2(cos(a),sin(a))*(6.-4.2*age);}
      p=vec3(root.x,.12,root.y)+velocity*age*root.w;
      p.xz+=wind*.065*age*age;
      p.y-=7.61*age*age*root.w;
      velocity.y-=15.22*age;
      size=(.021+.075*q*q)*root.w;
      life=smoothstep(.0,.076,age)*smoothstep(.0,.24,p.y)*(1.-smoothstep(.86,.99,phase));
      stroke=.061*length(velocity)*(.24+.67*b);
      heatValue=exp(-age*1.52);
      if(b>.842){size*=2.9;stroke=0.;type=1.;}
    }
    vec4 mv=modelViewMatrix*vec4(p,1.);
    vec2 d=(mat3(modelViewMatrix)*velocity).xy;
    float theta=atan(d.y,d.x+.0001);
    if(type>.5)theta+=clock*(4.+12.*b);
    mv.xy+=rot(theta)*(position.xy*vec2(stroke+size,size))*length(modelViewMatrix[0].xyz);
    glyph=vec4(uv,life,type);
    gl_Position=projectionMatrix*mv;
  }`,`varying vec4 glyph;
  varying float heatValue;
  void main(){
    if(glyph.z<.002)discard;
    vec2 p=glyph.xy*2.-1.;
    float d=length(p);
    vec3 col;
    float a=glyph.z;
    if(glyph.w<.5){
      col=mix(ink*1.71+gold*.58,white*2.7+gold,heatValue);
      a*=exp(-p.y*p.y*5.)*(1.-smoothstep(.19,1.,d));
    }else{
      float k=max(length(p*vec2(.7,1.)),max(abs(p.y+p.x*.39),abs(p.x-p.y*.27)*.73));
      if(k>.63)discard;
      col=vec3(.039,.025,.02)+heatValue*(ink*.32+gold*1.92*smoothstep(.38,.62,k));
      col+=vec3(.068,.086,.128)*step(.15,p.x+p.y);
    }
    gl_FragColor=vec4(grade(col),a); FINAL
  }`],Ve=[`attribute float body;
  varying vec4 shape;
  void main(){
    int i=int(body);
    vec4 head=heads[i],root=roots[i];
    float age=root.z;
    vec3 p=age<.0?head.xyz:vec3(root.x,.68*root.w,root.y);
    vec4 center=modelViewMatrix*vec4(p,1.);
    float size=age<.0?3.9:7.6+7.3*sat(age*4.);
    center.xy+=position.xy*size*root.w*length(modelViewMatrix[0].xyz);
    shape=vec4(uv,age,head.w);
    gl_Position=projectionMatrix*center;
  }`,`varying vec4 shape;
  void main(){
    vec2 p=shape.xy*2.-1.;
    float d=length(p),age=shape.z;
    vec3 col;
    if(age<0.){
      float intensity=.056*exp(-5.*d*d)+.088*exp(-abs(d-.52)*7.);
      col=(ink*.72+gold*.79)*intensity*(.28+1.91*heat)*shape.w;
      if(kind==3.)col*=smoothstep(.38,.51,d);
    }else{
      float flare=exp(-age*7.9);
      float beam=exp(-abs(p.y)*93.-p.x*p.x*5.);
      float rays=pow(abs(cos(atan(p.y,p.x+.0001)*7.)),24.)*exp(-d*7.);
      col=(white*exp(-d*d*22.)*5.7+gold*exp(-d*d*4.)*2.+white*beam*3.+gold*rays*1.71)*flare;
      col+=ink*exp(-age*1.86-d*d*3.)*.86;
    }
    gl_FragColor=vec4(grade(col),1.-smoothstep(.69,1.,d)); FINAL
  }`];var Ie=`
  uniform vec3 ink,gold,white;
  uniform vec4 heads[9],roots[9],tails[9];
  uniform vec2 wind;
  uniform float clock,phase,launch,seed,heat,kind,look,detail,swirl;
  const float TAU=6.28318530718,PI=3.14159265359;
  float noise2(vec2 p){
    vec2 i=floor(p),u=fract(p);u*=u*(3.-2.*u);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),u.x),u.y);
  }
  float cloud(vec2 p){
    mat2 w=mat2(1.58,1.31,-1.31,1.58);
    float v=.56*noise2(p);p=w*p+.71;
    v+=.26*noise2(p);p=w*p-1.11;
    v+=.124*noise2(p);
    if(detail>.5)v+=.056*noise2(w*p);
    return v;
  }
  vec3 grade(vec3 col){
    if(look==1.)return .85*mix(col,vec3(dot(col,vec3(.26,.64,.1))),.16);
    if(look==2.)return col*1.12;
    if(look==3.)return floor(col*7.+.44)/7.;
    return col;
  }
`;function te(e,d,m,O){return xe(e,O.length/m,{[d]:[O,m]})}function Fe(e,d){let m=ne(d),O=m.length,I=le(d),W=d.variant,V=d.lod|0,k=V<=1,A=O>4,F=k?1:.64,P=s=>({value:s}),x=()=>Array.from({length:9},()=>new u.Vector4),[ie,Q,X]=d.colors.map(s=>new u.Color(s)),_=x(),H=x(),J=x(),N={ink:P(ie),gold:P(Q),white:P(X),heads:P(_),tails:P(H),roots:P(J),wind:P(new u.Vector2),clock:P(0),phase:P(0),launch:P(d.cine.launch),kind:P(I),seed:P(d.seed%947*.031),heat:P(0),look:P({natural:1,stylized:2,toon:3}[d.style]||0),detail:P(k?1:0),showSky:P(1),swirl:P(d.turbulence??1)};function g(s,l,i,v,b=!1,t=!1){let n=ke({uniforms:N,side:t?u.FrontSide:u.DoubleSide,transparent:!0,forceSinglePass:!0,depthWrite:t,depthTest:i!==me,blending:b?u.AdditiveBlending:u.NormalBlending,chunks:["sat","rot","hash21_a"],vertex:Ie+i[0],fragment:Ie+i[1].replace("FINAL","")}),o=new u.Mesh(l,n);return o.name="Bolide / "+s,o.renderOrder=v,o.frustumCulled=!1,e.add(o),o}let R=g("Orbital horizon",new u.PlaneGeometry(2,2),me,-1);R.onBeforeRender=(s,l)=>{N.showSky.value=l.background===null&&l.fog===null?0:1};let K=m.map((s,l)=>l),E=s=>te(s,"body",1,K),S=g("Ablating mantle",E(new u.IcosahedronGeometry(1,[17,12,8,5][V])),ze,6,!1,!0),j=[],$=[];for(let s=0;s<O;s++){let l=s===0||I===2;for(let i=0;i<(l&&k?5:3);i++)j.push(s,i);if([3,5,6].includes(I))for(let i=5;i<8;i++)j.push(s,i);for(let i=0;i<(l?Math.floor(F*14):4);i++)j.push(s,8+i);for(let i=0;i<(l?Math.floor(F*39):11);i++)$.push(s,i)}let B=g("Mach sheath",te(new u.PlaneGeometry(1,1,k?56:28,A?9:k?22:14),"form",2,j),je,3,!0),fe=g("Impact glass",E(new u.PlaneGeometry(2,2)),Se,1),re=g("Pressure front",te(new u.PlaneGeometry(1,1,k?186:94,7),"form",2,$),Le,5,!0);if([1,3,5,6,7].includes(I)){let s=[];for(let l=0;l<O;l++){let i=I===6?3:l===0?I===3?17:11:3;for(let v=0;v<i;v++)s.push(l,v)}g("Elemental corona",te(new u.PlaneGeometry(1,1,k?52:24,2),"form",2,s),Ae,6,!0)}let se=(s,l,i,v)=>{let b=[],t=we(d.seed||W+1);for(let n=0;n<O;n++){let o=Math.max(i===ue?4:18,Math.round((d.density??1)*s*(n===0?1:m[n].radius*.49)));for(let a=0;a<o;a++)b.push(n,t(),t(),t())}return g(l,te(new u.PlaneGeometry(1,1),"mote",4,b),i,v)},de=se(78,"Turbulent cloud",ue,4);se(1560,"Ejecta",Oe,6);let f=g("Air glow",E(new u.PlaneGeometry(1,1)),Ve,7,!0);f.material.depthTest=!1;let p=Te(e,d),r=d.cine.launch,y=d.cine.hit,z=Math.max(...m.map(s=>s.hit));return(s,l=0,i=0)=>{let v=s/d.duration;N.clock.value=s,p(s-y*d.duration,v),N.phase.value=v,N.heat.value=u.MathUtils.smoothstep(v,r-.04,r+.18),N.wind.value.set(l,i).multiplyScalar(N.swirl.value),R.visible=v<r+.162,B.visible=S.visible=v<z+.026,de.visible=re.visible=fe.visible=v>=y;for(let b=0;b<O;b++){let t=m[b],n=s-t.hit*d.duration,[o,a,c]=D(d,v,t),[h,T,w]=D(d,Math.max(0,v-.011),t),q=Y(1-n*7);b&&I===4&&(q*=u.MathUtils.smoothstep(v,r+.125,r+.175)),_[b].set(o,a,c,q),J[b].set(t.x,t.z,n,t.radius);let M=Math.max(1e-4,Math.hypot(o-h,a-T,c-w));H[b].set((o-h)/M,Math.min(-.1,(a-T)/M),(c-w)/M,M)}}}function Ge(e,d){let m=Fe(e,d);if(d.surfaceResponse!=="shore"||d.mod)return m;let O=Pe(e,d);return(I,W,V)=>{m(I,W,V),O(I,W,V)}}var lo=be({key:"bolide",kinds:[ye({kind:"bolide",render:Ge,flat:(e,d,m,O,I,W)=>Me(e,d,m,O,I,W.alpha),camera:{head:D}})]});export{lo as default};
