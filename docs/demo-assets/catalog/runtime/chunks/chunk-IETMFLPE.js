/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as io}from"./chunk-EBVVJZJG.js";import{n as co}from"./chunk-WCF6RCN4.js";import*as p from"three";function yo(ro,m){let K=m.variant??m.id-2301,l=Math.floor(K/10),no=K%10,{sin:T,cos:R,hypot:B,min:j,max:D,abs:I,PI:L}=Math,wo=L*2,Q=i=>j(1,D(0,i)),M=io(m.seed),n=192;function fo(){let i=new Float32Array(n*n).fill(-2),h=new Float32Array(n*n);function v(o,t,e,s,c,d=1,x=!1){let b=D(0,Math.floor((o+.5-.085)*n)),g=j(n,Math.ceil((e+.5+.085)*n)),y=D(0,Math.floor((t+.5-.085)*n)),u=j(n,Math.ceil((s+.5+.085)*n));for(let F=y;F<u;F++)for(let A=b;A<g;A++){let z=F*n+A,J=c((A+.5)/n-.5,(F+.5)/n-.5);x?i[z]=j(i[z],-J):J>i[z]&&(i[z]=J,h[z]=d)}}function a(o,t,e,s,c=0,d=1,x=!1){let k=T(c),b=R(c),g=D(e,s);v(o-g,t-g,o+g,t+g,(y,u)=>(y-=o,u-=t,(1-B((y*b+u*k)/e,(u*b-y*k)/s))*j(e,s)),d,x)}function r(o,t,e,s,c,d=c,x=1,k=!1){let b=e-o,g=s-t,y=1/(b*b+g*g+1e-7),u=D(c,d);v(j(o,e)-u,j(t,s)-u,D(o,e)+u,D(t,s)+u,(F,A)=>{let z=Q(((F-o)*b+(A-t)*g)*y);return c+(d-c)*z-B(F-o-z*b,A-t-z*g)},x,k)}let f=(o,t,e,s,c=.009)=>r(o,t,e,s,c,c,1,!0),w=(o,t,e=0,s=.09,c=.019)=>{r(o,t,o+e*.37,t+s*.6,c,c*.64),r(o+e*.37,t+s*.6,o+e,t+s,c*.64,.002)};function _(o,t,e,s,c,d,x=.74){for(let k=0;k<d;k++){let b=k/d,g=(k+.92)/d,y=c*(1-(1-x)*b),u=y/B(e-o,s-t);r(o+(e-o)*(b+u),t+(s-t)*(b+u),o+(e-o)*(g-u),t+(s-t)*(g-u),y,y*.85)}}if(l===0||l===2)if(a(-.014,.204,.204,.245,-.077),r(-.013,.185,.021,-.085,.186,.139),r(.023,-.247,.026,-.314,.134,.133),l){r(-.014,.258,-.08,.45,.171,.025);for(let o=0;o<6;o++){let t=.32-.085*o;f(-.22,t,0,t+.031,.009),f(0,t+.031,.23,t,.009)}for(let o of[-1,1]){for(let t=0;t<4;t++)a(o*.156,.285-t*.079,.015,.015,0,1,!0);f(.025,-.158,.02+o*.132,-.37,.014)}a(.02,-.308,.034,.034,0,1,!0)}else{for(let o of[-1,1]){for(let t=0;t<4;t++)f(-.01,.324-t*.096,o*.214,.404-t*.096,.014);f(.01+o*.091,-.064,.01+o*.142,.38,.012),f(.024,-.241,.026+o*.148,-.184,.011),f(.025,-.36,.026+o*.147,-.292,.011)}f(-.2,-.08,.18,-.116,.028);for(let o=0;o<7;o++)r(-.083+o*.035,-.391,0+o*.019-.04,-.432,.018,.011,.64)}else if(l===1){a(.017,-.283,.124,.163,.03),a(.092,-.088,.077,.219,.16,.92),a(-.012,.12,.213,.127,-.25),a(-.12,.071,.087,.1,-.28);let o=[[-.158,.339,.068,.096],[-.045,.35,.043,.071],[.048,.322,.042,.062],[.13,.278,.037,.054],[.196,.223,.032,.046]];for(let[t,e,s,c]of o)a(t,e,s,c,.21-t*.98);f(.024,-.215,.13,-.166,.007)}else if(l===3){a(.015,-.358,.093,.083,.05),a(.022,-.221,.067,.053,.17),a(-.064,-.212,.037,.059,.18);for(let o=0;o<5;o++){let t=o*.085-.168,e=.16-.018*o+.035*T(o*.88);r(t*.72,-.16,t,e-.057,.023,.011,.8),a(t,e,.031,.035),_(t,e+.046,t+.028*o-.053,e+.286-o*.023,.025-o*.002,3)}}else if(l===4){for(let o=0;o<29;o++){let t=L*o/28;a(.315*R(t),.34*T(t)+.045,.064,.065)}for(let o of[-1,1]){r(o*.314,.051,o*.243,-.299,.065,.057),r(o*.249,-.314,o*.184,-.326,.056,.046);for(let t=0;t<3;t++)a(o*(.295-t*.018),-.045-.089*t,.018,.025,0,1,!0);for(let t=0;t<3;t++){let e=.34+t*.389;a(.309*o*R(e),.344*T(e)+.045,.018,.023,o*e,1,!0)}}r(-.084,.405,.084,.405,.024,.024)}else if(l===5){a(0,.01,.341,.387),a(0,-.041,.277,.356,0,1,!0),a(0,.057,.257,.244,0,.42);for(let o of[-1,1])r(.136*o,-.312,.005*o,.127,.072,.032,.92),a(.23*o,-.26,.072,.111,o*.32),f(.195*o,-.38,.075*o,.152,.022);f(.001,-.335,0,-.143,.016)}else if(l===6||l===7||l===15){let o=l===6,t=l===15;for(let e of[-1,1])a(.157*e,-.043,o?.119:.139,o?.211:.245,-e*.1),r(e*.145,-.028,e*(t?.202:.066),o?.353:t?.414:.24,o?.12:.144,t?.01:o?.017:.071),a(.23*e,-.358,o?.033:.076,o?.056:.059,-e*.53),t&&(w(.239*e,.041,e*.133,.211,.061),f(.158*e,-.312,.094*e,.176,.015),f(.106*e,-.041,.285*e,.075,.016))}else if(l===8||l===9){let o=l===8;a(0,-.119,o?.167:.203,o?.104:.139),a(0,-.062,.105,.09);for(let t of[-1,1])a(.109*t,-.212,o?.076:.098,.098,t*.23),o||a(0,-.207,.069,.112),a(.216*t,.055,o?.075:.097,o?.125:.099,-t*.42),a(.084*t,.192+(o?0:t*.018),.076,o?.133:.113,-t*.189),o&&(w(.093*t,.335,.021*t,.094,.021),w(.252*t,.183,.026*t,.085,.019))}else if(l===10){a(.003,-.265,.184,.146),a(.021,-.117,.277,.126,.005);for(let o=-2;o<=2;o++){let t=.141*o,e=.138-.021*o*o+.014*o;a(t,e,.065,.084,-.15*o),w(t+.011*o,e+.111,.013*o,.136,.024)}f(-.18,-.21,.213,-.214,.009)}else if(l===11){a(0,-.195,.089,.224),a(0,.038,.137,.137);for(let o=-1;o<3;o++)a((o-.5)*.084,.294-I(o-.5)*.071,.035,.086,-o*.211);a(.138,-.095,.021,.065,.33,.51)}else if(l===12||l===13||l===14){let o=l===13,t=l===14;if(a(0,-.122,.064,.057),t){for(let s=-10;s<=10;s++)r(0,-.159,.034*s,.312-.122*T(L*Math.abs(s*.1))-.071*I(s*.1),.061,.026,.55);a(0,-.205,.038,.052,0,.95)}let e=t?[.343,.428,.343]:[.304,.375,.264];for(let s=-1;s<=1;s++){let c=s*(o?.311:.332),d=e[s+1]-(o?.088:0);t?r(0,-.152,c,d,.018,.013):_(0,-.118,c,d,o?.052:.025,3),t||w(c,d+.021,-.047*s,o?.142:.058,o?.041:.013)}o?(r(0,-.134,-.198,-.268,.065,.051),w(-.198,-.287,.048,-.141,.036)):r(0,-.14,-.069,t?-.311:-.419,.027,.009)}else if(l===16||l===18){let o=l===16;a(0,-.115,.209,.168),a(.04,-.282,.103,.124);for(let t=-1;t<=1;t++){let e=t*(o?.284:.255),s=.26-I(t)*.089;_(t*.04,-.087,e,s,o?.075:.051,2,.75),w(e+.011*t,s+.007,-t*.021,o?.187:.125,o?.056:.03)}for(let t=0;t<4;t++)f(-.212,-.27+t*.076,0,-.21+t*.076,.009),f(.212,-.27+t*.076,0,-.21+t*.076,.009);o||(r(.169,-.15,.297,-.21,.066,.032),w(.31,-.207,.103,-.154,.035),r(-.051,-.23,-.112,-.459,.034,.005))}else if(l===17){a(.012,-.219,.189,.191,.11),a(0,-.015,.266,.17,-.064);for(let o=-1;o<=1;o++){let t=.196*o,e=.297-.041*o*o-.022*o;a(t,e,.086,.117-o*.013,-.27*o)}f(.033,.035,-.2,-.082,.013),f(.024,-.13,.207,-.039,.016)}else{a(0,-.066,.084,.103,.17);for(let o=-2;o<=2;o++){let t=.81*o,e=.346-.029*I(o),s=Math.sin(t)*e,c=Math.cos(t)*e-.036,d=s+.065*T(t+.35),x=c+.069*R(t+.35);r(0,-.059,s,c,.032,.017,.83),r(s,c,d,x,.017,.012),a(d,x,.036,.038)}r(0,-.097,.094,-.328,.071,.034,.67)}let G=new Uint8Array(n*n*4),so=[],lo=[];for(let o=0;o<n*n;o++){let t=i[o],e=(o%n+.5)/n-.5,s=(Math.floor(o/n)+.5)/n-.5,c=i[o+1]-i[o-1],d=i[o+n]-i[o-n],x=B(c,d)+1e-4;G[4*o]=Math.round(255*Q(.5+t*5.8)),G[4*o+1]=Math.round(255*h[o]),G[4*o+2]=Math.round(255*(.5+.5*c/x)),G[4*o+3]=Math.round(255*(.5+.5*d/x)),t>0&&t<.005&&so.push([e,s]),t>.003&&lo.push([e,s])}return{bytes:G,edge:so,core:lo}}let O=yo.masks??=new Map;O.has(l)||O.set(l,fo());let{bytes:po,edge:ho,core:mo}=O.get(l),S=new p.DataTexture(po,n,n,p.RGBAFormat);S.minFilter=S.magFilter=p.LinearFilter,S.needsUpdate=!0;let Z=l>=4&&l<=11||l===16||l===18||l===19,V=l===11,uo=D(.07,m.density??1),go=["cinematic","natural","stylized","toon"].indexOf(m.style),vo=[.92,.91,.94,.93,.97,.99,.89,.92,.95,.93,1.02,.85,.82,1,.84,1,1.03,1.05,.95,.87][l],xo=[.256,.239,.278,.219,.344,.332,.297,.317,.318,.293,.375,.182,.199,.31,.265,.334,.38,.35,.355,.318][l],U=m.quality==="eco"?1:[56,40,22,1][m.lod]??32,$=new p.InstancedBufferGeometry().copy(new p.PlaneGeometry(1,1,U,U)),q=i=>({value:i}),N={maskMap:q(S),clock:q(0),running:q(m.loop?1:0),duration:q(m.duration||4),wind:q(new p.Vector2),chaos:q(m.turbulence??1),c0:q(new p.Color(m.colors[0])),c1:q(new p.Color(m.colors[1])),c2:q(new p.Color(m.colors[2]))},W=[],E=[];for(let i=0;i<8;i++){let h=i%2===0?-1:1,v=Z&&i%4<2,a=(M()-.5)*.084,r=V?1.86-Math.floor(i/2)*1.25+.17*h:2.04-i*.58,f=vo*(v?V?.65:.86:1)*(.974+.055*M()),w=-r*.31+h*(xo+(V?.009:Z?.05:.028)*T(i*1.6)+a)+.19*T(i*.78),_=h*(.08+a+(l===19?.74:l===14?.27:l===18?.18:0))+.34+.15*R(i*.77);W.push(w,r,_,f),E.push(V?Math.floor(i/2)*2+i%2*.186:i+a,M()*97,h,i)}let C=(i,h,v)=>i.setAttribute(h,new p.InstancedBufferAttribute(new Float32Array(v),4));C($,"stamp",W),C($,"phase",E),$.instanceCount=8;let X=`
    uniform sampler2D maskMap;
    uniform vec3 c0,c1,c2; uniform vec2 wind;
    uniform float clock,chaos,running,duration;
    const float ground=${no.toFixed(1)};
    const float look=${go.toFixed(1)};
    const float tau=6.28318530718;
    float field(vec2 p){
      float a=noise(p)*.54+.28*noise(p*2.14);
      return a+${m.lod>=2?".09":".13*noise(p*4.9)+.05*noise(p*10.4)"};
    }
    float life(float age){
      return smoothstep(.0,.064,age)*(1.-smoothstep(.59,1.,age));
    }
    const bool hot=ground==0.;
    const bool dirt=ground==1.||ground==9.;
    const bool frost=ground==2.;
    const bool water=ground==3.;
    const bool rune=ground==4.;
    const bool poison=ground==5.;
    const bool blood=ground==6.;
    const bool shadow=ground==7.;
    const bool moss=ground==8.;
    const bool magic=hot||rune||poison||shadow;
    const bool toon=look==3.;
    const bool stylized=look==2.;
    const bool cinema=look==0.;
    vec3 grade(vec3 col){
      if(toon)return floor(sat(dot(col,vec3(.27,.65,.08)))*3.+.5)/3.*col*.6+floor(col*5.+.6)*.17;
      if(stylized)return col*1.13;
      if(cinema)return col;
      return col*.81+.055*dot(col,vec3(.29,.64,.07));
    }
  `,bo=X+`
    attribute vec4 stamp,phase;
    float ageAt(){
      float units=running>.5?8.:12.75;
      float dt=clock/duration-phase.x/units;
      if(running>.5)dt=fract(dt);
      return dt*units/(running>.5?7.46:5.67);
    }
    vec3 local(vec2 p,float h){
      p.x*=phase.z;
      vec2 offset=rot(stamp.z)*vec2(p.x,-p.y)*stamp.w;
      return vec3(stamp.x+offset.x,h,stamp.y+offset.y);
    }
  `;function Y(i,h,v,a){let r=co({uniforms:N,transparent:!0,depthWrite:!1,side:p.DoubleSide,chunks:["sat","rot","hash21_a","noise2d"],vertex:bo+h,fragment:X+v,forceSinglePass:!0}),f=new p.Mesh(i,r);f.name="Tracks · "+(a===4?"imprint":"debris"),f.renderOrder=a,f.frustumCulled=!1,ro.add(f)}Y($,`
    varying vec2 uv0;varying vec3 info;
    void main(){
      float age=ageAt();
      uv0=position.xy*1.93;
      info=vec3(age,phase.y,phase.z);
      float press=.942+.058*smoothstep(0.,.062,age);
      float depth=.031+.0005*phase.w;
      ${U>1?`
      float footprint=texture2D(maskMap,uv0+.5).r-.5;
      float pressure=life(age)*(1.-smoothstep(.42,.54,max(abs(uv0.x),abs(uv0.y))));
      float wall=exp(-abs(footprint+.13)*8.6);
      float trench=smoothstep(.0,.21,footprint);
      depth+=pressure*((dirt||frost?.043:.023)*wall-.021*trench);
      `:""}
      vec3 p=local(uv0*press,depth);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }
  `,`
    varying vec2 uv0;varying vec3 info;
    void main(){
      float age=info.x,seed=info.y;
      if(age<=.0||age>=1.)discard;
      vec2 p=uv0;
      float grain=noise(p*159.+seed);
      float matter=field(p*9.41+seed);
      float crag=field(p*34.-seed);
      float erosion=smoothstep(.57,1.,age);
      float r=length(p);
      float phi=atan(p.y,p.x+.00001);
      vec2 uv=p+.5;
      float driftScale=magic?.011:.003;
      uv+=vec2(matter-.5,crag-.5)*driftScale*(toon?.14:1.);
      uv+=erosion*(matter-.5)*wind*.027*chaos;
      vec4 mask=texture2D(maskMap,uv);
      float d=(mask.r-.5)/5.8;
      float margin=.5-max(abs(uv.x-.5),abs(uv.y-.5));
      d=min(d,margin);
      d+=(crag-.5)*(toon?.002:.014)+(grain-.5)*(dirt?.008:.003);
      d+=erosion*(matter-.59)*.095;
      float width=clamp(.65*fwidth(d),.002,.012);
      float contact=smoothstep(-width,width,d);
      float outline=1.-smoothstep(.002,.012+width,abs(d));
      float side=1.-smoothstep(.003,.026+width,abs(d));
      float pocket=smoothstep(-.002,.019,d);
      float radial=1.-smoothstep(.39,.66,r);
      float groupMask=smoothstep(.21,.61,matter)*radial;
      float shine=dot((mask.ba-.5)*2.,vec2(-.52*info.z,.85));
      float spec=pow(max(0.,shine),4.);
      float pressure=mask.g;
      // Pressure rolls from heel to toe, then disappears in soft patches.
      float gate=smoothstep(.0,.069,age+.068*p.y+.018*(matter-.5));
      float ttl=smoothstep(.0,.036,age)*(1.-smoothstep(.74,1.,age));
      float residue=smoothstep(.03,.16,age)*(1.-smoothstep(.51,.89,age));
      float wave=1.-exp(-age*8.);
      float ringDistance=r-.23-wave*.61;
      float flicker=field(p*8.6+vec2(.17*clock,seed-1.6*clock));
      float soft=exp(-abs(d)*46.)*radial;
      float crack=1.-smoothstep(.012,.065,abs(crag-.48));
      float grit=sat(grain*.46+matter*.59+crag*.25-.16);
      vec3 tint=mix(c0,c1,sat(.34+.57*grit+.18*shine));
      vec3 col=tint;
      float alpha=contact*gate;
      if(hot||rune||poison){
        float ember=sat(.97-age*.86+(.81*(flicker-.5))+.18*(crag-.5));
        float taper=mix(.72,1.22,pressure)*gate;
        col=mix(c0*.36,c1,.23+ember*.75);
        float coreDepth=smoothstep(.0,.023,d);
        float coal=crack*pow(max(.0,grit),2.3);
        float recess=1.-coreDepth;
        col=mix(col,c0*.26,coreDepth*(.53+.27*crag));
        col+=c2*(outline*.82+coal*.56+.072*pocket)*pow(ember,2.)*.93;
        col+=c1*pow(ember,1.72)*(cinema?.81:.59)*taper*(.17+.54*recess+.36*coal);
        if(poison){
          float bubble=noise(floor(p*13.)+seed);
          float pad=length(fract(p*13.)-.5);
          float wavelet=1.-smoothstep(.015,.07,abs(pad-.31));
          col*=.51+.24*crag;
          col+=c2*.93*wavelet*step(.45,bubble)*pocket;
        }
        col*=.31+.69*taper;
        float halo=(.62*soft+.11*groupMask)*ember;
        alpha=sat(max(alpha,.9*outline)+halo);
        col=mix(c1*(.19+.45*ember),col,sat(contact+side));
        if(rune){
          float runepos=phi/tau*24.+clock*.34+seed;
          vec2 letter=vec2(fract(runepos)-.5,(r-.507)*7.);
          float glyph=abs(abs(letter.x)+abs(letter.y)-.276);
          float mark=(1.-smoothstep(.017,.056,glyph))*step(.38,hash(vec2(floor(runepos),seed)));
          mark+=.31*(1.-smoothstep(.001,.008,abs(r-.567)));
          col+=c2*mark*1.85;alpha=max(alpha,mark*residue);
        }
      }else if(dirt||frost){
        float wall=sat(.44+.51*shine+grit*.28);
        float highlight=side*(wall*.61+spec*.45);
        float cavity=pressure*mix(.86,.61,grit);
        col=mix(c1*(.63+.72*grit),c0,sat(cavity*pocket+.29));
        col=mix(col,c2*(.49+.72*grain),highlight);
        if(frost){
          float spark=smoothstep(.92,.99,grain)*pow(sat(matter+.044),2.);
          col+=c2*(.034+.093*grit+spark*1.37);
          col*=.84-.26*pocket;
        }
        if(ground==9.)col+=c1*(.17+.28*grain);
        alpha=max(alpha,.95*side+.43*groupMask);
        alpha+=.42*outline;
      }else if(water||blood){
        float splash=abs(ringDistance+.009*(matter-.5));
        float ripples=sat(.72*(1.-smoothstep(.001,.017,splash))+.43*(1.-smoothstep(.003,.013,abs(splash-.052))));
        ripples*=1.-smoothstep(.09,.49,age);
        float wet=sat(.35+.38*crag+.2*grain+.27*shine);
        col=mix(c0,c1,wet)*(.57+.36*pressure);
        col+=c2*(.8*side*spec+.37*outline+.62*pow(crag,6.));
        if(water){
          col+=c2*(.44*outline+1.54*ripples+.18*grit);
          alpha+=ripples+.17*groupMask+.36*outline;
        }else{
          float spatter=smoothstep(.73,.85,grain)*smoothstep(.4,.69,matter)*radial;
          alpha+=.33*soft+spatter;
          col=mix(c0,c1,.33+wet*.71)+c2*(.64*side*spec+.19*pow(grit,4.));
        }
      }else if(shadow){
        float vapour=field(p*6.+4.*flicker+vec2(clock*.36,-clock*.93));
        col=mix(c0*.13,c1,.28*crag)+c2*side*(.28+vapour*.89);
        alpha+=.92*soft+.81*radial*smoothstep(.27,.72,vapour);
      }else{
        float veins=sin((p.x-.58*abs(p.y))*87.+matter*10.)*.5+.5;
        float bloom=smoothstep(.04,.44,age);
        col=mix(c0,c1,sat(grit+.25*bloom));
        col+=c2*(.49*side*spec+.23*veins+.86*step(.78,grain)*step(.42,matter))*bloom;
        alpha+=.84*soft+.54*groupMask*bloom;
      }
      if(toon){
        float rim=(1.-smoothstep(.01,.017,abs(d)))*(1.-contact);
        col=mix(col,c0*.26,rim);
        alpha=max(alpha,rim);
      }
      if(stylized)col+=outline*c2*.28;
      if(!toon){
        float bevel=side*pressure*residue;
        vec2 key=vec2(-.023*info.z,.032);
        float wallDepth=texture2D(maskMap,uv+key).r;
        float occlusion=(1.-smoothstep(.41,.53,wallDepth))*pocket;
        col*=1.-.49*occlusion*gate;
        col+=c2*pow(max(0.,shine),7.)*side*residue*(.11+.17*grit);
        if(hot||rune||frost)col*=.76+.11*pressure;
        if(!water&&!blood){
          float front=age-.69+.064*p.y+.088*(matter-.5);
          float dissolve=exp(-abs(front)*35.);
          col+=c1*dissolve*outline*(.31+grit*.52);
        }
        col*=1.-.24*bevel*sat(-shine);
        col+=c2*bevel*sat(shine)*(.19+.28*grain);
        if(magic){
          float front=age+.068*p.y+.018*(matter-.5);
          float sear=1.-smoothstep(.0,.031,abs(front-.064));
          col+=c2*sear*(.39*outline+.14*contact);
        }
      }
      alpha*=ttl*gate*(1.-smoothstep(.77,.96,r));
      alpha*=1.-smoothstep(.25,.68,erosion*(1.16-crag));
      if(alpha<.002)discard;
      gl_FragColor=vec4(grade(col),sat(alpha));
    }
  `,4);let P=new p.InstancedBufferGeometry().copy(new p.PlaneGeometry(1,1)),H=Math.max(16,Math.round((m.quality==="eco"?65:127)*uo)),oo=[],to=[],eo=[],ao=[];for(let i=0;i<8;i++)for(let h=0;h<H;h++){let v=h%3===0?mo:ho,a=v[Math.floor(M()*v.length)];oo.push(...W.slice(i*4,i*4+4)),to.push(...E.slice(i*4,i*4+4)),eo.push(a[0],a[1],M(),M()),ao.push(M(),M(),M(),h/H)}return C(P,"stamp",oo),C(P,"phase",to),C(P,"origin",eo),C(P,"jitter",ao),P.instanceCount=H*8,Y(P,`
    attribute vec4 origin,jitter;
    varying vec2 q;
    varying vec4 info;
    void main(){
      float age=ageAt();
      float a=origin.z,b=origin.w,c=jitter.x,d=jitter.y,e=jitter.z;
      float type=jitter.w<.15?1.:jitter.w<.37?2.:0.;
      float lag=type==1.?.016+b*.21:type==2.?.55+b*.15:.046*b;
      float span=type==1.?.39+.17*c:type==2.?.26+.054*d:.16+c*.15;
      float f=(age-lag)/span;
      q=position.xy*2.;
      info=vec4(f,type,e,c);
      if(f<=.0||f>=1.||age>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
      vec2 dir=normalize(origin.xy+vec2(c-.5,d-.5)*.49);
      float lift=4.*f*(1.-f);
      vec2 shift=dir*(.12+.55*e)*f;
      float h=.052+lift*(.08+d*.39);
      vec2 size=vec2(.007+.029*pow(a,2.));
      float angle=e*13.+f*5.;
      vec2 drift=wind*.05*f*f;
      if(type==1.){
        h=.068+(magic?.17+f*.79:.11+lift*.17)*(.41+.71*d);
        shift*=.55;
        drift*=3.4;
        size=vec2(.068+.22*f)*(.81+.45*e);
      }else if(type==2.){
        h=.059+f*(.17+.55*d);
        shift*=.28;
        size=vec2(.006+.017*a);
        drift*=2.6;
      }else if(magic){
        h=.041+f*(.14+.94*d);
        shift*=.58;
        size=vec2(.006+.013*a,.014+.043*a);
        angle=.56*sin(c*53.)+.2*wind.x;
      }else if(water||blood){
        size=vec2(.008+.016*a,.013+.032*a);
        angle=-dir.x*(1.-2.*f);
      }else if(moss){
        h=.064+.171*lift;
        shift*=.11;
        size=vec2(.013+.022*a,.043+.091*a)*lift;
        angle=dir.x*.84;
      }
      vec3 p=local(origin.xy+shift,h);
      p.xz+=drift+f*vec2(sin(clock*4.12+e*47.),cos(clock*3.1+a*92.))*.033*chaos;
      vec4 mv=modelViewMatrix*vec4(p,1.);
      mv.xy+=rot(angle)*(q*size)*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*mv;
    }`,`
    varying vec2 q;
    varying vec4 info;
    void main(){
      float age=info.x,kind=info.y,d=info.z,c=info.w;
      float fade=life(age);
      float radius=length(q);
      vec3 col=mix(c1,c2,d);
      float alpha=fade;
      if(kind>.5&&kind<1.5){
        float fog=field(q*1.72+vec2(d*56.,-clock*.41));
        alpha*=sat(1.-radius+(fog-.52)*.64)*smoothstep(.26,.64,fog)*.47;
        col=mix(c0,c1,.33+fog*.46);
        if(hot)col=mix(vec3(.045,.037,.033),c1*.83,(1.-age)*.71);
        if(water||blood)alpha*=.33;
        if(frost)col=c2;
        if(shadow)col=c0*.22;
      }else if(magic||kind>1.5){
        float star=abs(q.x*q.y)*38.+radius;
        if(toon||rune)radius=min(radius,star*.45);
        alpha*=exp(-radius*radius*3.);
        col=mix(c1,c2,sat(.47+d-age*.76))*(magic?2.45:.9);
        if(shadow)col=mix(c0,c2,d*d)*1.3;
      }else if(frost||water||blood){
        float bead=length(q-vec2(0.,clamp(q.y,-.32,.19)))-.59-.19*q.y;
        if(frost)bead=abs(q.x)+abs(q.y)*.65-.69;
        float aa=max(.041,.61*fwidth(bead));
        alpha*=1.-smoothstep(-aa,aa,bead);
        col+=c2*(pow(max(0.,1.-length(q-vec2(-.26,.33))),4.)+.4*exp(-9.*abs(bead+.11)));
      }else if(moss){
        alpha*=1.-smoothstep(.76,.97,abs(q.x)+q.y*q.y);
        col=mix(c0,c1,q.y*.44+.54);
        if(c>.89)col=c2;
      }else{
        float rock=max(abs(q.x+.34*q.y),abs(q.y-.31*q.x));
        alpha*=1.-smoothstep(.72,.92,rock);
        col=mix(c0,c1,.33+.5*d+.18*q.y);
      }
      if(alpha<.002)discard;
      gl_FragColor=vec4(grade(col),sat(alpha));
    }`,8),(i,h=0,v=0)=>{N.clock.value=i,N.wind.value.set(h,v)}}export{yo as a};
