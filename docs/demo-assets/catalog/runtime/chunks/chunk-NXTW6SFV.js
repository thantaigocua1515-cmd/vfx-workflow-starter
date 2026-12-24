/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as $}from"./chunk-MX7VL4MH.js";import{a as ee}from"./chunk-EBVVJZJG.js";import{n as te}from"./chunk-WCF6RCN4.js";import*as c from"three";function xe(oe,k,{fallback:ae,culture:se=0}={}){let{sin:a,cos:r,pow:I,sqrt:he,PI:h,abs:L,max:N,min:S}=Math,p=2*h,M=["cinematic","natural","stylized","toon"].indexOf(k.style),E=k.quality==="eco",{variant:re=0,score:ne=ae()[re].score}=k,n=ee(k.seed||k.id),U=N(.1,S(1.7,k.density??1))*(E?.67:1),O=S(3,N(E?2:0,k.lod|0)),le=[k.quality==="ultra"?116:86,65,41,26][O],_=[],V=[],j=[],P=[],R=[],D=[],H=[],J=[],g=i=>({value:i}),C={inscription:g(new c.Vector3(...k.inscription||[5,.36,0])),lod:g(O),chrono:g(0),phase:g(0),wind:g(new c.Vector2),turb:g(k.turbulence??1),dark:g(new c.Color(k.colors[0])),tint:g(new c.Color(k.colors[1])),light:g(new c.Color(k.colors[2])),style:g(M),jitter:g(n()*68),culture:g(se)},K=`
    uniform float lod,chrono,phase,turb,style,jitter,culture;
    uniform vec2 wind;
    uniform vec3 dark,tint,light,inscription;
    varying vec4 vt;
    varying vec2 uv0;
    const float TAU=6.28318530718;
    float age(vec2 s){return sat((phase-s.x)/s.y);}
    float dt(float x){return smoothstep(.0,.13,x)*(1.-smoothstep(.59,1.,x));}
  `,ie=`
    float n(vec2 p){
      vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
    float silk(vec2 p){
      float a=n(p);
      if(lod>=3.)return a;
      float b=n(mat2(1.74,1.43,-1.43,1.74)*p+.45);
      if(lod>=2.)return .64*a+.36*b;
      return .51*a+.31*b+.18*n(5.41*p+1.);
    }
    float band(float d,float w){float f=clamp(fwidth(d)*.69,.0005,.021);return 1.-smoothstep(w-f,w+f,abs(d));}
    vec3 grade(float x){
      x=sat(x);
      if(style>2.5)x=floor(x*3.99)/3.;
      vec3 col=mix(mix(dark,tint,smoothstep(.03,.52,x)),light,smoothstep(.51,1.,x));
      return col * (style==0.?1.45:style==1.?.84:1.04);
    }
  `;function Q(i,b,m,v,s=!0){let T=te({uniforms:C,transparent:!0,side:c.DoubleSide,chunks:["sat","rot","hash21_b"],vertex:K+b,fragment:K+ie+m.replace("OUT;",""),blending:s&&M!==3?c.AdditiveBlending:c.NormalBlending,depthWrite:!1,forceSinglePass:!0}),f=new c.Mesh(i,T);f.frustumCulled=!1,f.renderOrder=v,oe.add(f)}function W(i,b,m,v,s,T=!0){if(!b.length){i.dispose();return}let f=new c.InstancedBufferGeometry().copy(i);i.dispose();for(let x=0;x<3;x++){let w=new Float32Array(b.length/3);for(let e=0;e<w.length;e++)w[e]=b[(e>>2)*12+x*4+e%4];f.setAttribute("at"+x,new c.InstancedBufferAttribute(w,4))}f.instanceCount=b.length/12,Q(f,`attribute vec4 at0,at1,at2;
`+m,v,s,T)}let y=(i,b,m,v=b)=>[r(i)*b,m,a(i)*v],X=$(k.kind),ce=(i,b,m,v,s)=>{let[T,f]=X[i],x=le,w=M===3?1.26:M===2?1.18:M===1?.79:1;for(let e=0;e<b;e++){let o=e%2===0?1:-1,t=n(),l=p*e/b,d=s(0,e,l,o),u=d,F=Math.ceil((9+58*S(1,m*6))*U),B=P.length/3,Z=T+t*.035*f;for(let z=0;z<=x;z++){let G=z/x,A=z===x?d:s((z+1)/x,e,l,o);for(let q=-1;q<=1;q+=2)P.push(...d),R.push(A[0]-u[0],A[1]-u[1],A[2]-u[2]),D.push(G,q,m*w,t),H.push(Z,f-.035*f,v,i);if(z<x){let q=B+z*2;J.push(q,q+1,q+2,q+2,q+1,q+3)}u=d,d=A}for(let z=0;z<F;z++){let G=n(),A=s(G,e,l,o);_.push(...A,.008+.028*n()**3,Z,f,v,G,n(),n(),n(),0)}}},pe=["sun","void","clock","pearl","veil","seal","gate","eye","heal","star","lune","glyph","script","detonate"],fe=["core","field","teeth","hail","gear","rupture","halo","bladeRain"],de=["rain","pyre","soul","dust","wave","blast","fog","embers"];function ve(i,b){let[m,v]=X[b],s=(...e)=>ce(b,...e),T={bolt:.39,meteor:.39,bladeRain:.5,detonate:.13,shock:.19,teeth:.13}[i];if(T){let e=i==="detonate"?4.87:i==="bolt"?2.46:3.47,o=T-.038;j.push(0,.078,0,e,m+o*v,v*.48,15,n(),1,-.4,0,0)}let f=pe.indexOf(i),x=fe.indexOf(i),w=de.indexOf(i);if(["flame","inferno","firewall","blaze","jet"].includes(i)){let e=(o,t,l,d)=>j.push(o,t,-.55,l,m,v,14,n(),0,d,0,0);i==="jet"?(e(-1.88,2.18,2.51,-.67),e(1.88,2.18,2.51,.67)):i==="firewall"?(e(-1.81,1.88,2.12,.15),e(1.81,1.88,2.12,-.15),E||e(0,2.1,2.37,0)):e(0,2.29,i==="inferno"?3.26:2.52,0)}if(f!==-1){let e=[1.49,1.84,2.1,1.11,2.7,3.8,2.41,2,1.95,2.5,2,2.15,2.5,3.15][f],o=f===5?.08:f===8?1.89:f===4?3.11:f===13?2.16:2.55;if(j.push(0,o,-.46,e,m,v,f,n(),0,1,1,0),f===13)for(let t=0;t<268*U;t++){let l=p*n(),d=.61+.73*n();_.push(d*r(l),1.81,d*a(l),.024+.036*n(),m,v,0,n(),n(),n(),n(),6)}if(f===12)for(let t=0;t<3;t++)j.push(0,.15+1.58*t,-.05,e*(.76+t*.12),m+v*t*.052,v*(1-t*.052),12,n(),1,-1+t,2,t);if(f===0||f===1||f===2||f===6||f===12)for(let t=0;t<155*U;t++){let l=n()*p,d=e*(.55+.47*n());_.push(r(l)*d,o+a(l)*d,.23,.015+.02*n(),m,v,0,n(),n(),n(),n(),f===1?9:0)}return}if(x!==-1){let e=x===0?1:N(6,Math.round([1,15,24,46,16,112,25,11][x]*(x===4?1:U)));for(let o=0;o<e;o++){let t=p*o/e,l=n();V.push(t,l,n(),n(),m,v,x,o/e,n(),n(),n(),n())}return}if(w!==-1){let e=[440,580,511,306,620,702,58,760][w];for(let o=0;o<e*U;o++){let t=n()*p,l=n(),d=n();_.push(r(t)*l,w===5?1.68:0,a(t)*l,w===6?.75:.016+.043*d*d,m,v,0,n(),n(),n(),d,w+1)}return}switch(i){case"bird":s(30,.128,.16,(e,o,t,l)=>{let d=o/30,u=a(e*h);return[l*(.12+e*(3.92-2.23*d)),1.78+e*(3.76-4.9*d)+u*.69,.51*a(t+e*3)-.47*e]});break;case"ark":s(18,.05,.43,(e,o,t)=>y(t+.3*a(h*e),3.12*r(e*1.57),.11+4.43*a(e*1.57)));break;case"lotus":s(16,.147,1.6,(e,o,t)=>y(t+.22*a(p*e),(1.72+o%2*.8)*a(h*e),.3+2.88*e+.47*a(h*e)));break;case"shell":s(5,.12,.17,(e,o,t)=>[2.62*e*r(13*e+.28*o),2.3+2.25*e*a(13*e+.28*o),.6*a(t)+e*.8]);break;case"cross":s(4,.13,0,(e,o,t)=>[r(t+.57)*4.4*(e-.5)*2,2.54+a(t+.57)*(e-.5)*5.5,.4*r(h*o)]);break;case"stream":s(12,.087,.09,(e,o,t)=>[(e-.5)*8,1.5+a(e*7.7+.3*o)*.79+.41*r(t),a(9*e+t)*1.13]);break;case"roots":s(19,.083,.15,(e,o,t)=>y(t+a(7*e+o)*.175,3.41*(1-e),.087+.08*L(a(22*e))+.58*I(e,7)));break;case"helix":s(6,.127,2,(e,o,t,l)=>y(l*h*.5+14*e+.076*o,.63+1.18*a(e*h),.12+5.25*e));break;case"sweep":s(5,.19,.28,(e,o,t)=>[8*(e-.5),1.41+.34*o+a(h*e)*.82,1-7*(e-.5)**2]);break;case"arch":s(6,.082,.14,(e,o,t)=>[(2.04+.154*o)*r(e*h),.12+(3.91+o*.224)*a(e*h),.41*a(t)]);break;case"launch":s(14,.078,.48,(e,o,t)=>y(t+.84*e,(.23+.6*(o%3))*I(1-e,2)+.07*e,.11+5.74*e));break;case"shower":s(15,.079,.01,(e,o,t)=>[4.3*r(t)*(.65+.35*e)+1.4*(1-e),.07+(5+.8*a(t*3))*(1-e),1.4*a(t)]);break;case"grid":s(14,.026,.55,(e,o,t,l)=>[l===1?o/2-3:6*e-3,.29+4.54*(l===1?e:(o-1)/12),.37*a(6*e+t)]);break;case"rays":s(29,.065,.09,(e,o,t)=>[(.31+e*3.86)*r(t),2.63+(.21+e*2.35)*a(t),.8*a(3*t)*e]);break;case"lace":s(4,.108,1.18,(e,o,t)=>[2.36*a(3*p*e+t*.15),2.43+2.15*a(2*p*e),1.12*r(5*p*e+t)]);break;case"cage":s(15,.068,-1.37,(e,o,t)=>y(t+e*1.33,.21+a(h*e)*2.12,.06+4.93*e));break;case"snake":s(7,.138,.37,(e,o,t)=>[2.27*a(e*9)+.36*r(t),.15+e*4.97+.19*a(t),1.51*r(e*9)+.33*a(t)]);break;case"shock":s(4,.137,-.91,(e,o,t)=>y(e*p,1.48+o*.63,.16+.15*o+.09*a(e*33+o)));break;case"flame":s(20,.134,.79,(e,o,t)=>y(t+.44*a(9*e+t),(.43+.49*(o%4))*(1-e*.8),.07+e*(2.5+2.31*a(t*5)**2)));break;case"spokes":s(22,.066,1.22,(e,o,t)=>y(t,.32+3.26*e,.17+.36*(o%3)+.28*e));break;case"horizon":s(32,.153,.47,(e,o,t)=>[o*.21-3.25,.25+e*(3.21+a(o*.28)),1.29*r(o*.24)+.17*a(e*5)]);break;case"arms":s(10,.099,2.8,(e,o,t)=>y(t+6.2*e,.23+3.45*e,2.27+e*a(t)*1.26+.53*r(e*6)));break;case"bolt":s(9,.04,.64,(e,o,t)=>y(t+.4*a(71*e+t),2.85*(1-e)**2+.33*a(e*55+o),5.87-5.73*e));break;case"cannon":s(11,.122,.01,(e,o,t)=>[(.18+.36*a(e*9))*a(t+e*9),2.79+.23*r(t+e*7)-.85*e,-4.76+8.37*e]);break;case"sword":s(8,.103,.38,(e,o,t,l)=>o<6?[l*(.18+.12*(o%3))*L(a(h*e))**.52,.23+5.12*e,.22*r(t)]:[l*1.36*e,4.27-.4*e,.03]);break;case"feather":s(22,.079,-.4,(e,o,t)=>[3.4*r(t)+.72*a(e*5+t),4.4-3.93*e+.31*a(t),1.49*a(t+e*.44)]);break;case"snow":s(18,.093,.23,(e,o,t,l)=>{let d=p*Math.floor(o/3)/6+.14,u=o%3,F=u?1.19+.57*e:2.33*e,B=(u-1.5)*e*(u?1.36:0);return[r(d)*F+a(d)*B,2.56+a(d)*F-r(d)*B,0]});break;case"scale":s(9,.069,.29,(e,o,t,l)=>o===0?[0,.17+4.96*e,0]:o<3?[l*2.56*e,4.54-l*.31*e,0]:o<7?[l*(2.56+.82*r(t*3)*e),4.54-l*.31-3*e,0]:[2.56*l+r(e*p)*1.01,1.54-l*.31-.41*a(h*e)**2,a(e*p)]);break;case"portal":s(8,.061,.17,(e,o)=>[(1.55+o*.129)*r(e*p),2.51+(1.38+o*.149)*a(e*p),-1.4+o*.357]);break;case"harp":s(16,.034,.44,(e,o,t)=>[(o-7.5)*.28+.18*a(e*12+t),.22+e*(3.78+1.3*a(t)),.52*a(t)]);break;case"orbit":s(5,.055,1.33,(e,o,t)=>[2.61*r(p*e),2.51+a(t)*a(p*e)*2.12,2.13*r(t)*a(p*e)]);break;case"scythe":s(3,.19,.11,(e,o,t)=>[2.92*r(e*4.16-.46),2.44+2.22*a(e*4.16-.46)+o*.12,1.22*a(h*e)]);break;case"fan":s(14,.083,.34,(e,o,t)=>[(o-6.5)*.6*e,.24+e*(3.55+1.76*a(o*.238)),a(t)*e]);break;case"coil":s(4,.081,2.4,(e,o,t)=>y(t+13*e,.2+3.14*e,.14+.64*(1-e)));break;case"jet":s(18,.129,.15,(e,o,t,l)=>[l*(.46+2.99*e)+.31*r(3*t+9*e),4.09-3.85*e+.44*a(9*e+t)*e,.72*a(t)+e*.82]);break;case"whip":s(5,.19,-.12,(e,o,t)=>[(e-.5)*8,2.55+a(11*e+o*.22)*1.44,.69*r(15*e+t)+e]);break;case"ink":s(4,.25,.22,(e,o,t)=>[3.28*a(6.7*e+.14*o)*r(3*e),2.57+2.18*r(9*e+.06*o),1.31*a(11*e+t*.06)]);break;case"inferno":s(24,.181,-2.36,(e,o,t)=>y(t+e*5.7+.31*a(e*13+o),(.4+o%5*.42)*(.91+.42*a(9*e+t)),.07+e*(5.17+1.1*r(4*t))));break;case"vortex":s(16,.116,1.22,(e,o,t)=>[2.26*r(t+2.39*e)*(1+.26*e),2.66+2.02*a(t+2.39*e)*(1+.21*e),.6*a(6*e+t)]);break;case"pump":s(15,.115,-.32,(e,o,t)=>y(t+a(22*e)*.047,2.1-.39*r(3*t),.16+e*(4.15+1.38*r(3*t))));break;case"wavefront":s(16,.13,.14,(e,o,t)=>[3.28*r(t),.19+e*(3.74+.84*r(2*t)),a(t)+2.71*a(3.91*e-.29)]);break;case"burst":s(29,.145,.83,(e,o,t)=>y(t+.38*e,.14+e*(2.83+.77*a(7*t)),.21+(1.51+a(t*8)*.68)*e*(8-7.58*e)));break;case"prongs":s(6,.25,-.2,(e,o,t,l)=>[l*(.6+.54*(o%3)+a(h*e)*1.58),4.58-e*4.32,.5-2*e+2*a(3.56*e)]);break;case"blaze":s(26,.13,.91,(e,o,t)=>y(t+.41*a(4.6*e),.38+2.96*I(e,2),4.44-4.37*e+.3*a(6*e+t)));break;case"firewall":s(26,.16,.29,(e,o,t)=>[.27*o-3.45+.22*a(12*e+2*t),.15+e*(2.79+2.4*a(5*t)**2),a(t+e*2)]);break;case"meteor":s(12,.11,.08,(e,o,t)=>[4.13*(1-e)+.59*r(9*e+t),5.72-5.31*e,-2.67+2.9*e+.58*a(t+9*e)]);break;case"pyramid":s(12,.068,.59,(e,o,t)=>y(h*.5*(o%4),3.14*(1-e),.21+e*(4.71-.51*Math.floor(o/4))));break;case"crown":s(14,.1,-.77,(e,o,t)=>y(t+e*p/14,1.8+1.33*a(h*e),2.13+(1.36+o%2*.87)*a(h*e)));break;case"lacework":s(10,.071,.04,(e,o,t)=>[2.45*a(h*e)*r(t+.55*a(6.28*e)),2.67+2.45*a(h*e)*a(t+.55*a(6.28*e)),.37*r(e*p)]);break;case"starseal":s(7,.083,.05,(e,o,t)=>[2.43*(r(t)*(1-e)+r(t+p*3/7)*e),2.67+2.43*(a(t)*(1-e)+a(t+p*3/7)*e),.04]);break;case"orrery":s(7,.073,-1.37,(e,o,t)=>[3*r(e*p)*r(t)-a(t)*a(e*p),2.61+2.17*a(e*p),3*r(e*p)*a(t)+r(t)*a(e*p)]);break;case"thorn":s(24,.116,1.34,(e,o,t)=>y(t+.36*a(e*h),2.68-.71*e*e,.05+(.7+e)*(2.18+1.12*(o%2))*e));break;case"sigils":s(24,.055,.87,(e,o,t)=>y(t+.19*(e-.5),2.32+.34*a(9.42*e),1.47+.84*r(6.28*e)+1.61*(o%2)));break;case"rings":s(7,.063,-.42,(e,o,t)=>y(p*e,1.43+1.29*a(h*o/6),.17+o*.7));break;case"spire":s(8,.095,1.2,(e,o,t)=>y(t+1.71*e,.28+2.18*L(2*e-1)**4,.09+e*5.82));break;default:throw Error("Unknown mythos cue "+i)}}if(ne.split(" ").forEach((i,b)=>i.split("+").forEach(m=>ve(m,b))),P.length){let i=new c.BufferGeometry;i.setIndex(J);for(let[b,m,v]of[["position",P,3],["neighbour",R,3],["ribbon",D,4],["schedule",H,4]])i.setAttribute(b,new c.Float32BufferAttribute(m,v));Q(i,`
      attribute vec4 ribbon,schedule;
      attribute vec3 neighbour;
      void main(){
        float q=age(schedule.xy),u=ribbon.x,k=ribbon.w;
        float hit=dt(q);
        if(hit<.0001){gl_Position=vec4(3.,3.,3.,1.);return;}
        float tip=smoothstep(.0,.48,q)*1.12;
        float tail=smoothstep(.51,1.,q);
        float extent=smoothstep(-.05,.08,tip-u)*smoothstep(-.045,.14,u-tail);
        vec3 p=position;
        float rotation=schedule.z*(q-.43);
        p.xz=rot(rotation)*p.xz;
        p.xz*=.67+.33*smoothstep(.0,.42,q);
        p.xz+=wind*(.018*q+.021*q*q)*p.y*.45;
        vec3 dp=neighbour;
        dp.xz=rot(rotation)*dp.xz*(.67+.33*smoothstep(.0,.42,q));
        dp.xz+=wind*(.018*q+.021*q*q)*dp.y*.45;
        float flutter=.033*turb*sin(21.*u-chrono*4.+k*TAU)*sin(3.14*u);
        p.xz+=vec2(flutter,-flutter*.62);
        if(culture==1.){
          p.y+=.24*turb*sin(7.*u+chrono*6.8+k)*smoothstep(.0,.4,q);
          p.x+=turb*.087*sin(33.*u-chrono*7.+k*24.);
        }
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec2 tangent=(modelViewMatrix*vec4(dp,0.)).xy;
        vec2 across=vec2(-tangent.y,tangent.x)/max(.0001,length(tangent));
        float halfWidth=ribbon.z*(.33+.67*sqrt(max(.0,sin(u*3.14))))*sqrt(extent);
        mv.xy+=across*ribbon.y*halfWidth*length(modelViewMatrix[0].xyz)*1.62;
        gl_Position=projectionMatrix*mv;
        uv0=ribbon.xy;
        vt=vec4(q,hit*extent,k,schedule.w);
      }`,`
      void main(){
        vec2 p=uv0;
        float u=p.x;
        float d=abs(p.y);
        float k=vt.z;
        float grain=silk(vec2(u*19.-chrono*2.9,p.y*2.+k*91.));
        // A hot, displaced plasma filament lies inside a wider translucent sheath.
        float bend=.21*(grain-.5);
        float filament=band(p.y+bend,.041);
        float lightLeak=0.;
        if(lod<2.&&style<2.){
          float ion=n(vec2(u*45.-chrono*5.7,p.y*5.+k*34.8));
          float edge=abs(p.y+1.23*bend+.14*(ion-.5));
          float curl=.39+.21*sin(15.*u+4.1*chrono+k*23.);
          lightLeak=band(edge-curl,.013)*(.19+.58*ion)*grain;
          d=mix(d,edge,.49+.22*d);
        }
        float stroke=1.-smoothstep(.01,.91,d);
        float crown=pow(.5+.5*cos(u*13.+k*21.-chrono*5.81),4.);
        float f=pow(stroke,2.)*(.46+.43*grain)+filament*.66;
        if(culture==1.){
          float tongue=silk(vec2(u*6.-chrono*2.15,p.y*3.+k*59.));
          f=sat(f*1.03+smoothstep(.43,.64,tongue)*(.81-.87*d));
          filament*=.45;
        }
        if(style==1.)f*=.18+grain;
        if(style==2.)f=step(d,.53)*(.38+.45*stroke)+.24*filament;
        if(style==3.)f=step(d,.58)*(.55+.45*step(d,.24));
        vec3 col=grade(f+.22*grain+.13*crown)*(.56+.63*crown+filament);
        if(culture==1.&&style<2.){
          col=grade(.61*f+.14*grain+.13*crown)*(.56+.66*crown+filament);
        }
        col+=light*lightLeak*1.57;
        if(style==3.)col=mix(dark,col,step(d,.49));
        float alpha=vt.y*sat(.74*f+.24*stroke+.49*lightLeak)*(1.-smoothstep(.77,1.,abs(p.y)));
        if(style==3.)alpha=vt.y*step(d,.58);
        gl_FragColor=vec4(col,alpha);OUT;
      }`,9)}W(new c.PlaneGeometry(2,2),j,`
    void main(){
      float q=age(at1.xy),strength=dt(q);
      if(strength<.001){gl_Position=vec4(3.,3.,3.,1.);return;}
      float type=at1.z;
      float radius=at0.w*(.14+.86*(1.-pow(1.-smoothstep(.0,.64,q),3.)));
      vec3 p=at0.xyz;
      if(type==13.)radius*=.8+q;
      if(type==15.)radius=at0.w*(.14+.86*(1.-pow(1.-q,3.8)));
      if(type==2.)p.y+=.24*sin(q*TAU);
      if(type==3.)p.y+=.47*sin(q*TAU);
      p.xz+=wind*.02*q;
      vec2 uv=position.xy;
      if(type==14.){
        uv=rot(at2.y)*uv;
        p.xz+=wind*.08*q;
      }
      vec4 mv=modelViewMatrix*vec4(p,1.);
      if(type==5.||at2.x>.5){
        p.xz+=rot(q*3.14*(.4+at2.y))*uv*radius;
        mv=modelViewMatrix*vec4(p,1.);
      }else mv.xy+=uv*radius*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*mv;
      uv0=position.xy;
      vt=vec4(q,strength,type,at1.w);
    }`,`
    void main(){
      vec2 p=uv0;
      float q=vt.x,t=chrono,d=length(p),a=atan(p.y,p.x+.00001),key=vt.z,k=vt.w;
      if(d>1.)discard;
      if(key>14.5){
        float flow=silk(p*8.6+vec2(t*.67,k*87.));
        float r=d+.15*(flow-.5);
        float shock=exp(-abs(r-.76)*29.);
        float halo=exp(-abs(d-.68)*6.8);
        float dust=smoothstep(.28,.65,flow)*halo;
        float scatter=.27+.61*pow(abs(sin(a*12.+flow+t*.53)),8.);
        float hot=shock*(.47+flow)+.41*dust+scatter*band(r-.61,.014);
        vec3 col=grade(.27+.39*hot+.19*flow);
        gl_FragColor=vec4(col*(.66+.85*hot),vt.y*sat(hot+dust*.28)*(1.-smoothstep(.55,1.,q))*(1.-smoothstep(.76,1.,d)));
      }else{
      vec2 st=rot(.36*t)*p;
      float b=silk(3.7*st+vec2(t*.28,jitter));
      float f=silk(17.*p+vec2(-.61*t,k*93.));
      float v=.0,m=.0,hot=.0,opaque=.0;
      float glow=pow(1.-d,2.);
      if(key<.5){
        float sphere=1.-smoothstep(.53,.61,d+.09*(b-.5));
        float flares=exp(-abs(d-.54+.19*(b-.5))*6.)*(.44+f);
        v=sphere*(.31+.46*b+.56*glow)+flares*.34;
        m=sphere+flares;hot=1.36*glow+flares*.44;
      }else if(key<1.5){
        float event=.34+.048*sin(t*3.);
        vec2 uv=rot(1.65/(d+.16)-t)*p;
        float disk=silk(vec2(uv.x*2.,uv.y*13.));
        float curve=exp(-8.*abs(d-event));
        m=curve+disk*glow*.91;hot=.51*band(d-event,.015);
        v=curve*(.34+.43*disk)+.21*disk;
        opaque=1.-smoothstep(event-.025,event,d);
      }else if(key<2.5){
        float marks=band(sin(a*30.),.14)*step(.699,d)*step(d,.764);
        vec2 h=rot(t*3.73)*p,g=rot(t*.73)*p;
        float hands=band(h.x,.009)*step(.0,h.y)*step(h.y,.64)+band(g.x,.02)*step(.0,g.y)*step(g.y,.42);
        m=marks+band(d-.79,.009)+band(d-.65,.003)+hands;
        v=.36+.36*m;hot=.42*hands+.14*marks;
      }else if(key<3.5){
        float rim=exp(-abs(d-.52)*23.);
        v=.18+.74*glow+.56*rim;
        m=smoothstep(.0,.26,.68-d)+rim;
        hot=pow(max(0.,1.-length(p-vec2(-.21,.26))),18.)*2.;
      }else if(key<4.5){
        m=1.9*pow(max(.0,b*1.12-.12),1.5)*(1.-d);
        v=b*.62+.25*f;
        hot=.42*pow(hash(floor(p*81.)),132.);
      }else if(key<5.5||key>11.5&&key<12.5){
        float s=a+t*inscription.y;
        float rings=band(d-.81,.006)+band(d-.72,.003)+band(d-.57,.012)+band(d-.39,.004);
        vec2 tile=vec2(fract(s*5.73)-.5,(d-.655)*16.);
        float runes=band(abs(tile.x)+.31*abs(tile.y)-.23,.037)*step(abs(tile.y),.7);
        float star=band(d-(.3+.14*cos(s*inscription.x)),.007);
        float bars=band(sin(6.*s),.024)*step(.44,d)*step(d,.81);
        m=rings+runes+star+bars;
        if(key==12.){
          float arc=a-t*.61;
          float span=fract(arc*3.82)-.5;
          float code=floor(arc*3.82)+inscription.z;
          vec2 letter=vec2(span,(d-.897)*5.8);
          float serif=band(abs(letter.x+.22)+.38*letter.y,.049);
          float base=band(letter.y-.21*sin(code*7.),.041)*step(abs(letter.x),.24);
          float diagonal=band(letter.y+sin(7.*code)*letter.x,.044)*step(abs(letter.x),.23);
          m+=(serif+base+diagonal)*step(abs(letter.y),.29)*step(abs(letter.x),.34);
          if(lod<2.){
            float polarAngle=a+t*inscription.y*.73;
            float center=cos(polarAngle*inscription.x);
            float art=band(d-(.237+.162*center),.004)*step(.15,d);
            float orbit=exp(-abs(d-.873)*44.)*pow(max(0.,cos(polarAngle*3.)),14.);
            m+=.72*art+.51*orbit;
          }
          m+=band(d-.959,.002)+band(d-.982,.004)*step(.3,cos(arc*24.));
        }
        v=.32+.57*m;hot=m*.49;
      }else if(key<6.5){
        float depth=1./(.23+d);
        float tunnel=pow(max(.0,sin(8.*depth+chrono*5.+.36*b)),13.);
        float r=pow(.5+.5*cos(a*9.+depth*.38-chrono*.69),6.);
        v=.17+(.42*r+.56*tunnel)*d;
        m=(.46+.34*tunnel+.32*r)*(1.-smoothstep(.54,.91,d));
        hot=.57*band(d-.72,.012);
        opaque=.63*(1.-smoothstep(.01,.67,d));
      }else if(key<7.5){
        float lid=length(p*vec2(1.,2.52))+.26*abs(p.x*p.y);
        v=.4+.5*smoothstep(.04,.31,d)+.2*b;
        m=band(lid-.85,.019)+band(d-.27,.021)+.56*(1.-smoothstep(.18,.28,d));
        opaque=1.-smoothstep(.07,.1,abs(p.x)+p.y*p.y);
        hot=1.4*band(d-.26,.006);
      }else if(key<8.5){
        float c=min(max(abs(p.x)-.12,abs(p.y)-.52),max(abs(p.y)-.12,abs(p.x)-.5));
        m=1.-smoothstep(.0,.027,c)+.29*exp(-abs(c)*7.);
        v=.33+.43*b+.41*glow;
        hot=band(c,.009)*1.13;
      }else if(key<9.5){
        float ray=exp(-abs(p.x*p.y)*101.)*(1.-d);
        v=.5+.46*ray;m=.4*glow+ray;hot=2.1*pow(glow,2.)+ray;
      }else if(key<10.5){
        float moon=max(d-.71,.636-length(p-vec2(.28,.11)));
        m=1.-smoothstep(.0,.032,moon);
        v=.26+.43*b+.37*d;hot=.94*band(moon,.009);
      }else if(key<11.5){
        vec2 u=rot(-t*.51)*p;
        float a0=abs(max(abs(u.x),abs(u.y))-.46);
        float b0=abs(abs(p.x)+abs(p.y)-.67);
        m=band(a0,.009)+band(b0,.011)+band(d-.72,.005)+band(d-.31,.016);
        m+=step(.44,d)*step(d,.66)*band(sin(a*8.+t),.054);
        v=.36+.38*m;hot=.54*m;
      }else if(key<13.5){
        vec2 fil=rot(.36*b-.19*f)*p;
        float soot=silk(fil*(11.7-q*5.2)+f*.87+vec2(0.,-q*2.6));
        float breaking=lod<2.?n(fil*34.68+vec2(soot*2.,-q*5.3)):.5;
        float d0=d+.42*(b-.5)+.21*(f-.5)+.15*(soot-.5)+.081*(breaking-.5);
        float shell=exp(-abs(d0-.71*q-.13)*13.);
        float embers=smoothstep(.35,.68,soot+.4*f-.17);
        v=.1+.68*pow(max(.0,1.-d0),1.33)+.24*embers;
        m=(1.-smoothstep(.39,.91,d0))*(.65+.5*f);
        opaque=smoothstep(.33,.86,q)*smoothstep(.43,.69,soot+.17*f)*(1.-smoothstep(.53,.89,d0));
        hot=(.37+1.17*embers)*shell+(.36+.72*(1.-q))*glow;
      }else{
        vec2 plume=vec2(p.x*3.1,p.y*1.6-t*2.);
        float heat=silk(plume+vec2(f*.26,0.));
        float tongues=silk(plume*vec2(4.,1.4)+heat*.67);
        if(lod<2.){
          float curls=n(plume*vec2(8.7,2.1)+vec2(tongues,heat)*2.8);
          tongues+=.24*(curls-.5);
          heat+=.12*(tongues-.5);
        }
        float w=abs(p.x+(heat-.5)*.81)+.42*(p.y+.39)-.33*(tongues-.5);
        m=(1.-smoothstep(.36,.64,w))*(1.-smoothstep(.66,.95,d));
        v=(.18+.48*heat+.32*tongues)*(1.-.67*w);
        hot=smoothstep(.43,.88,v)*.41*m;
        m*=.49+.54*heat;
        glow*=.19;
      }
      vec3 col=grade(v+.22*hot)*(.87+hot)+light*hot*.6;
      float alpha=sat(m+.14*glow+hot)*vt.y;
      if(style>2.5)alpha=smoothstep(.2,.22,alpha);
      gl_FragColor=vec4(mix(col,dark*.06,opaque),sat(alpha+opaque*vt.y));
      }OUT;
    }`,4,!1);let Y=O<2&&V.length&&M<2?new c.LatheGeometry([[0,-1],[.71,-.58],[.99,-.39],[.84,.47],[.69,.55],[0,1]].map(([i,b])=>new c.Vector2(i,b)),O===0?8:6).toNonIndexed():new c.OctahedronGeometry(1);return V.length&&O<2&&M<2&&Y.computeVertexNormals(),W(Y,V,`
    void main(){
      float q=age(at1.xy),strength=dt(q);
      if(strength<.001){gl_Position=vec4(3.,3.,3.,1.);return;}
      float a=at0.x,b=at0.y,c=at0.z,d=at0.w,key=at1.z,h=at1.w;
      vec3 p=vec3(.0),size=vec3(.24,.83,.24);
      float az=.0,elevation=.0;
      if(key<.5){
        p.y=1.9+.72*sin(3.14*q);
        size=vec3(.81,1.94,.72);az=q*TAU;elevation=.18*cos(chrono*2.);
      }else if(key<1.5){
        float rr=1.33+b*1.72;
        p=vec3(cos(a)*rr,.5+.74*c+.93*sin(q*3.14),sin(a)*rr);
        size*=.78+d*.51;az=a+q*1.11;elevation=.35*sin(a);
      }else if(key<2.5){
        float rr=1.4+1.66*b;
        p=vec3(cos(a)*rr,.1,sin(a)*rr);
        size=vec3(.34,1.04+2.35*d,.38);
        az=-a;elevation=.48;
      }else if(key<3.5){
        p=vec3(3.8*cos(a)+.11*wind.x*q,5.95-6.4*pow(q,1.32)+1.4*b,1.66*sin(a));
        size=vec3(.053,.43,.06)*(.48+c);
        az=chrono*2.;elevation=-.3;
      }else if(key<4.5){
        float u=a+3.1*q;
        p=vec3(cos(u)*1.8,2.4+sin(u)*1.8,.14);
        size=vec3(.19,.62,.22);elevation=u-1.57;
      }else if(key<5.5){
        float rr=4.*q*(.35+c);
        p=vec3(cos(a)*rr,2.05+q*6.57*(b-.18)-4.85*q*q,sin(a)*rr);
        p.xz+=wind*.19*q*q;
        size=vec3(.083,.218,.14)*(.31+d);
        elevation=q*(6.+5.1*b);az=q*8.;
      }else if(key<6.5){
        float u=a+q*4.85;
        p=vec3(2.74*cos(u),2.37+.65*sin(3.*u),1.87*sin(u));
        size=vec3(.12,.29,.135)*(.42+c);az=u*2.;elevation=.4+b;
      }else{
        p=vec3(cos(a)*2.19,5.1-4.24*smoothstep(.15,.55,q),sin(a)*2.19);
        size=vec3(.1,1.4,.09);az=a;
      }
      vec3 v=position*size*(.32+.68*strength);
      v.xy=rot(elevation)*v.xy;v.xz=rot(az)*v.xz;
      vec3 norm=normal;
      norm.xy=rot(elevation)*norm.xy;norm.xz=rot(az)*norm.xz;
      float lux=dot(norm,normalize(vec3(.32,.68,.71)))*.5+.5;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p+v,1.);
      uv0=position.xy;vt=vec4(lux,strength,position.z,d);
    }`,`
    void main(){
      float d=max(abs(vt.z),max(abs(uv0.x),abs(uv0.y)));
      float v=.23+.38*vt.x+.27*d+.18*sin(vt.w*TAU);
      float sparkle=pow(sat(vt.x),14.)*1.9;
      if(lod<2.&&style<2.){
        float strata=sin(21.*uv0.y+13.*vt.z+7.*vt.w+4.2*vt.x);
        v+=.064*strata+.077*silk(uv0*7.2);
        sparkle+=.56*pow(max(0.,strata),16.)*sat(vt.x);
      }
      float fissure=band(silk(uv0*4.3+vt.w*43.)-.5,.011);
      vec3 c=grade(v)*(v+.28*smoothstep(.84,1.,d))+light*(sparkle+.24*fissure);
      gl_FragColor=vec4(c,vt.y*.93);OUT;
    }`,6,!1),W(new c.PlaneGeometry(2,2),_,`
    void main(){
      float q=age(at1.xy),strength=dt(q);
      if(strength<.001){gl_Position=vec4(3.,3.,3.,1.);return;}
      vec3 p=at0.xyz;
      float a=at2.x,b=at2.y,c=at2.z,d=at1.w,key=at2.w;
      float stepTime=sat((q-.3*d)/.67);
      float u=stepTime;
      vec2 rs=vec2(1.);
      vec2 radial=vec2(cos(TAU*a),sin(TAU*a));
      if(key<.5||key==9.){
        p.xz=rot(at1.z*(q-.43))*p.xz;
        p.xz+=radial*u*(.11+.53*c);
        p.y+=u*(b-.26)*.96;
        if(key>7.5)p=mix(p,vec3(0.,2.52,.11),smoothstep(.0,.91,u));
        rs=vec2(.67,1.43);
      }else if(key<1.5){
        p.xz*=4.;p.y=5.81*(1.-u)+.09;
        rs=vec2(.43,3.8);
      }else if(key==8.){
        p.xz=rot(1.76*u)*p.xz*(2.33-.96*u);
        p.y=.19+u*(2.31+3.46*b);
        rs=vec2(.68,3.98);
      }else if(key<2.5){
        p.xz*=1.53+u;
        p.y=.12+u*(1.22+4.16*b);
        rs=vec2(.46,2.42);
      }else if(key<3.5){
        p.xz=rot(q*4.72)*p.xz*(2.84-u*1.75);
        p.y=.07+u*5.44;rs=vec2(.75,1.7);
      }else if(key<4.5){
        p.xz*=1.+3.*u;p.y=.08+.84*b+u*.58;
      }else if(key<5.5){
        p.xz*=1.+3.6*u;p.y=.18+u*(2.9+5.*b)*(1.-u);
        rs=vec2(.69,1.46);
      }else if(key<6.5){
        p.xz*=.3+4.*u;p.y+=6.94*u*(b-.17)-4.85*u*u;
        rs=vec2(.59,2.51);
      }else{
        p.xz*=3.62;p.y=.23+u*(.33+.94*b);rs=vec2(1.63,.69);
      }
      p.xz+=wind*(.26*u*u)*(.4+b);
      p.xz+=.15*turb*vec2(cos(b*42.+u*8.),sin(a*67.+u*6.));
      vec4 mv=modelViewMatrix*vec4(p,1.);
      rs*=at0.w*(style>2.5?1.36:1.)*length(modelViewMatrix[0].xyz);
      mv.xy+=rot((a-.5)*(key==6.?TAU:1.04))*position.xy*rs;
      gl_Position=projectionMatrix*mv;
      uv0=position.xy;
      vt=vec4(q,strength*dt(u),key,c);
    }`,`
    void main(){
      float d=length(uv0),k=vt.w;
      float inner=exp(-5.*d);
      float alpha=sat(inner*1.33+.32*(1.-smoothstep(.0,1.,d)));
      vec3 c=grade(.34+.27*k+.42*inner)*(1.+2.8*inner);
      if(vt.z==7.){
        float grain=silk(uv0*2.7+vec2(k*81.,chrono*.26));
        float rim=sat(1.-d+.37*(grain-.5));
        float glint=sat((.38+.53*grain)+.22*uv0.y-.13*uv0.x);
        c=grade(.12+.57*glint);alpha=.21*grain*rim*rim*(1.-smoothstep(.72,1.,d));
      }else if(style==3.)alpha=step(abs(uv0.x)+abs(uv0.y),.77);
      gl_FragColor=vec4(c,vt.y*alpha);OUT;
    }`,11),(i,b=0,m=0)=>{let v=i;C.chrono.value=v,C.phase.value=Math.max(0,Math.min(1,v/k.duration)),C.wind.value.set(b,m)}}export{xe as a};
