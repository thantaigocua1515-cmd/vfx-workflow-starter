/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{d as Ft,e as Gt}from"./chunk-IYWVHLT3.js";import{e as Ot,n as pt}from"./chunk-WCF6RCN4.js";import{c as gt,d as _t,e as Nt}from"./chunk-OY7DGLOJ.js";import{c as Vt,f as Ct}from"./chunk-ZRFPKG5E.js";import{a as vt,c as Dt,d as It,e as Bt,f as kt,g as jt,h as Lt}from"./chunk-Q5ZUWJQK.js";import"./chunk-RRLCB7T7.js";import*as ut from"three";function Mt(A,t){let b=kt(A);return t.map(v=>{let w=t.filter(a=>!a.passes&&a!==v&&Math.abs(a.hit-v.hit)<.288),P=b?_t(A,v.hit,...v.uv):1,B=0;for(let a of w){let _=(a.hit-v.hit)/.177,x=a.uv[0]-v.uv[0],k=a.uv[1]-v.uv[1];B+=Math.exp(-_*_-.44*(x*x+k*k))}let U=b&&!v.passes&&P<=0,N=(U?1.52:1)/Math.sqrt(1+.77*B);return{gain:v.passes?0:N,breach:U,rest:P}})}function Wt(A,t,b){let{guard:v,gates:w}=b,P=t.quality==="eco"?Math.max(2,t.lod|0):t.lod|0,B=t.style==="cinematic",U=t.style==="natural",N=t.element==="Water"||t.element==="Ice",a=t.element==="Lightning",_=t.element==="Air"||t.element==="Arcane"||t.element==="Cosmos",x=["Fire","Earth","Metal"].includes(t.element),k=Math.max(1,t.count||1),X=Math.min(1.7,Math.max(.15,t.density??1)),H=Math.max(4,Math.round((B?13:9)*X*Math.min(1,Math.sqrt(12/k)))),M=(ot,ht)=>{ot.name=ht},z=["#48d5ff","#b599ff","#ffbf56","#78d8ef","#c26dff"],V="vec3("+new ut.Color(z[["honeycomb","glass","sigil","frost","lattice"].indexOf(t.target)]||t.colors[1]).toArray().map(ot=>ot.toFixed(5)).join(",")+")",T=`
    float stress=glyph.x,crack=glyph.y;
    vec3 anchor=travel(1.);
    vec3 incoming=forward(1.);
    vec3 n=${v?"normalize(vec3(-.6,.0,.8))":"-incoming"};
    vec3 tangent=normalize(cross(n,abs(n.y)>.9?vec3(1.,0.,0.):vec3(0.,1.,0.)));
    vec3 binormal=cross(n,tangent);
    float hitTime=clock-glyph.w;
    float age=hitTime/min(.96,norm*.301);
  `,u=P===0?2:1,C=P>1?1:3,E=P>1?3:H,h=A(new ut.PlaneGeometry(1,1,[60,42,26,15][P],1),u+E+C,`
    ${T}
    bool charging=order0>=${u+E}.;
    if(charging?(dt<.01||dt>.34):(age<=0.||age>=1.||stress<=.0)){
      vis=0.;gl_Position=vec4(2.,2.,2.,1.);return;
    }
    float u=uv.x,across=uv.y*2.-1.;
    float i=order0-${u}.;
    float r0=hash(21.*seq+.382*i),r1=hash(56.*seq+i*31.1+11.);
    float r2=hash(9.*seq+i*3.4+3.01),r3=hash(15.*seq+i*8.01+18.);
    float phi=(i+.78*r0)*tau/${E}.;
    vec3 point,derivative;
    float size,arcType;
    if(i>=${E}.){
      // A converging helix is released into the first third of the actual
      // flight curve. The launch glow dies behind the advancing arrow.
      float growth=smoothstep(.014,.22,dt);
      float open=smoothstep(.185,.34,dt);
      float flight=phase*(1.-u);
      vec3 dir=forward(flight);
      vec3 side=normalize(cross(dir,abs(dir.y)>.92?vec3(.0,.0,1.):vec3(.0,1.,.0)));
      vec3 vertical=cross(dir,side);
      float a=tau*(i/${C}.+1.48*u+.5*growth)+seq;
      float radius=(.138+.866*u)*unit*(1.12-.66*growth+.32*open);
      vec3 radial=cos(a)*side+sin(a)*vertical;
      point=travel(flight)+radial*radius-dir*(.06+.71*u*(1.-open))*unit;
      derivative=radius*tau*1.48*(-sin(a)*side+cos(a)*vertical)-dir*(.71+6.*phase)+radial*.52;
      size=.099*unit*max(.001,sin(u*3.141593));
      vis=smoothstep(.01,.123,dt)*(1.-smoothstep(.184,.34,dt))*${w?".5":"1."};
      arcType=2.;
    }else if(i<0.){
      // Broken, curling shock fronts expand along the surface. The return
      // front bends toward the caster, not back through the shield.
      float v=sat(age-${u>1?"order0*.074":".0"});
      float bend=1.-exp(-v*4.6);
      float a=tau*u+angle+.57*bend;
      float fluting=sin(9.*a+v*5.)+.72*cos(14.*a-v*8.);
      float radius=(.075+bend*(2.08-.53*order0))*(1.+.037*fluting*chaos)*(.79+.32*unit+.19*crack);
      vec3 radial=tangent*cos(a)+binormal*sin(a);
      float height=.072+(.177+.13*fluting)*bend+order0*.68*bend;
      point=anchor+radial*radius+n*height;
      derivative=binormal*cos(a)-tangent*sin(a);
      size=max(.015,.081+.257*(1.-bend)+.052*fluting)*(.73+.34*crack);
      vis=(.61+.28*cos(a*7.+angle+5.*v))*smoothstep(.0,.113,v)*(1.-smoothstep(.162,.87,v))*stress;
      arcType=0.;
    }else{
      // Ballistic launch in the reflected half-space. Long, bright strokes
      // become thinner as they corkscrew away and settle under gravity.
      float lag=r3*.074;
      float lifespan=.49+.47*r2;
      float v=sat((age-lag)/lifespan);
      float f=max(0.,v-u*(.12+.32*r1)*(.58+.42*(1.-v)));
      float expansion=1.-exp(-f*2.83);
      float yaw=phi+expansion*${_?"2.1":N?".56":".315"}*(r3-.28)*chaos;
      vec3 radial=tangent*cos(yaw)+binormal*sin(yaw);
      vec3 scatter=reflect(incoming,n);
      vec3 dir=radial*(.47+1.03*r3)+n*(.17+.73*r2)+scatter*(.31+.47*r0);
      float speed=(1.27+1.87*r1)*(.75+.33*unit+.34*crack);
      float gravity=${N?"2.95":_?".23":"1.42"};
      point=anchor+expansion*dir*speed;
      point.y+=f*(.36-f*gravity);
      point.xz+=wind*(.039*f*f);
      ${a?"point+=.088*radial*chaos*(hash(floor(u*14.+clock*11.)+seq+i)-.5);":""}
      derivative=dir*(2.83*(1.-expansion)*speed);
      derivative.y+=.36-f*2.*gravity;
      size=(.031+.138*r0*r0)*unit*(1.-.86*u)*(.99+.83*crack);
      float cut=smoothstep(.0,.055,f)*(1.-smoothstep(.26,1.,v));
      vis=cut*stress*(.73+.33*r1);
      arcType=1.;
    }
    vec4 projected=modelViewMatrix*vec4(point,1.);
    vec2 h=(modelViewMatrix*vec4(derivative,.0)).xy;
    vec2 perp=vec2(-h.y,h.x)/max(.0001,length(h));
    projected.xy+=perp*size*across*length(modelViewMatrix[0].xyz);
    vis*=smoothstep(.0,.23,point.y)*${U?".69":"1."};
    vState=vec4(u,across,arcType,r3);
    gl_Position=projectionMatrix*projected;
  `,`
    float r=abs(vState.y),u=vState.x;
    float roll=exp(-r*r*5.),core=exp(-r*9.);
    if(vState.z<.5){
      vec2 uv0=polar(tau*u)*4.1-clock*.94;
      float flame=${P<2?"cloud(uv0+vState.y*.43)":"grain(uv0)"};
      float contour=abs(vState.y+(flame-.51)*.68);
      float caustic=.92*exp(-contour*14.)+.26*exp(-contour*3.);
      alpha=caustic*(.21+1.18*flame)*(1.-smoothstep(.68,1.,r));
      col=mix(${V},c2,.24+.19*core)*1.61;
    }else{
      float taper=1.-smoothstep(.11,.98,u);
      float drop=exp(-pow(9.*u,2.)-r*r*4.);
      float jet=(.71*roll+.72*core)*taper;
      alpha=vState.z>1.5?(.18*roll+.65*core)*sin(3.141592*u):jet+.54*drop;
      col=mix(c1,c2,.32+.43*core)*(1.36+.56*vState.w+drop);
      ${v?"if(vState.z<1.5&&vState.w>.54)col=mix(col,"+V+"*1.66,.73);":""}
    }
  `,7,!0);if(M(h,"Reflected pressure · spiral charge"),P>=2)return;let f=A(new ut.PlaneGeometry(1,1),2,`
    ${T}
    bool trail=order0<.5;
    if(!trail&&(age<=0.||age>=1.||stress<=.0)){vis=0.;gl_Position=vec4(2.,2.,2.,1.);return;}
    float t=sat(age);
    float surge=(1.-exp(-t*7.7));
    vec3 center=trail?travel(phase):anchor;
    float height=max(.1,center.y);
    float radius=trail?1.18+height*.18:1.04+surge*(1.64+.88*crack);
    float modulation=1./(1.+.15*height*height);
    vec2 stretch=vec2(.9,1.39);
    vec2 spot=position.xy*2.*stretch*radius;
    center.xz+=vec2(.8*spot.x-.6*spot.y,.6*spot.x+.8*spot.y);
    center.y=.085;
    vis=trail?life*modulation*(.18+.21*charge)/sqrt(number):
      stress*smoothstep(.0,.09,t)*(1.-smoothstep(.17,.95,t))*(.32+.54*modulation)/max(1.,sqrt(number*.54));
    vState.x=order0;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(center,1.);
  `,`
    float g=grain(p*7.+seed+clock*.61);
    float glow=exp(-d*d*5.7);
    float band=exp(-abs(d-.54+.054*g)*21.);
    float ripple=exp(-abs(d-.53+.075*g)*5.);
    alpha=(.56*glow+.076*band+.139*ripple)*(.66+.51*g)*(1.-smoothstep(.71,.99,d));
    col=vState.x<.5?mix(c1,c2,.25):mix(c1,${V},.58);
  `,1,!0);M(f,"Incident and reflected caustics");let g=P===0?7:4,G=A(new ut.PlaneGeometry(1,1),g,`
    ${T}
    if(age<=0.||age>=1.||stress<=.0){vis=0.;gl_Position=vec4(2.,2.,2.,1.);return;}
    float id=seq*37.+order0;
    float time=sat(age);
    float turn=tau*(order0/${g}.+.15*hash(id)+.066*time);
    float reach=.19+(1.-exp(-time*3.7))*(.83+hash(id+1.1));
    float size=(.31+.91*time)*(.64+.55*hash(id+2.4))*(.71+.28*unit+.22*crack);
    vec3 P=anchor+reach*(cos(turn)*tangent+sin(turn)*binormal+n*.38);
    P.xz+=wind*.097*time*time;
    P.y+=time*(.17+.74*hash(id+3.1));
    vec4 proj=modelViewMatrix*vec4(P,1.);
    proj.xy+=position.xy*2.*size*length(modelViewMatrix[0].xyz);
    vis=stress*smoothstep(.005,.14,time)*(1.-smoothstep(.23,.99,time))*smoothstep(.0,.23,P.y);
    vState=vec4(hash(id),time,turn,crack);
    gl_Position=projectionMatrix*proj;
  `,`
    vec2 world=p*1.47+vState.x*39.-vec2(.29,.83)*vState.y;
    float billow=cloud(world-.37*grain(world*2.1));
    float sd=d-.39-(billow-.39)*.84;
    float frost0=1.-smoothstep(-.24,.32,sd);
    alpha=frost0*mix(.113,.49,billow)*(.75+.26*vState.w)*(1.-smoothstep(.71,1.,d));
    vec3 fog=${x?"mix(c0*.096,vec3(.13,.135,.18),billow)":"mix(c0*.43,"+V+"*.48,billow)"};
    vec3 highlight=mix(c1,c2,.54);
    col=fog+highlight*(.06+.42*exp(-abs(sd+.036)*13.))*exp(-vState.y*2.);
  `,6,!1);M(G,"Rolling wake"),G.userData.afterContact=!0}import*as p from"three";import*as zt from"three";function Rt(A,t,b,v){let w=Gt({count:2}),P=new zt.Mesh(w,pt({uniforms:t,transparent:!0,side:zt.DoubleSide,forceSinglePass:!0,depthWrite:!1,fragmentChunks:["sat"],vertex:`
      varying vec2 uv0;
      varying float front;
      void main(){
        front=float(gl_InstanceID);
        uv0=3.12*position.xy;
        vec3 p=vec3(${Dt.map(B=>B.toFixed(4)).join(",")});
        p+=vec3(.8*uv0.x,uv0.y,.6*uv0.x)+vec3(-.6,.0,.8)*mix(-.22,.14,front);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragment:`
      varying vec2 uv0;
      varying float front;
      uniform float tick,base,flare;
      uniform vec3 tint,white;
      float stroke(float x,float w){
        float aa=max(.002,.67*fwidth(x));
        return min(1.,w*1.7/aa)*(1.-smoothstep(max(.0,w-aa),w+aa,abs(x)));
      }
      void main(){
        vec2 P=uv0;
        float a=atan(P.y,P.x+1.e-5);
        vec2 box=abs(P)-vec2(2.07);
        float h=${b?"length(max(box,vec2(0.)))+min(max(box.x,box.y),0.)-.28":"length(P)-2.345"};
        float d=h-mix(.068,.164,front);
        float u=a/6.2831853+.5;
        float on=smoothstep(.04,.16,tick/base);
        // Rigid quads on glass, running tessellations around the curved
        // shields. Counter-rotation is purely emissive.
        float cell=fract(u*${b?"8.":"12."}+.5${b?"":"+.135*tick*(2.*front-1.)"});
        float glyph=abs(cell-.5);
        float spark=pow(.5+.5*cos(3.*a+tick*3.1),8.);
        float window=1.-smoothstep(.295,.397,glyph);
        float rail=stroke(d,.009)*(.24+.54*window);
        float trim=stroke(d-.066,.006)*window;
        float label=stroke(abs(d-.034)+.42*glyph-.078,.013);
        float fringe=stroke(glyph-.326,.021)*(1.-smoothstep(.105,.18,abs(d)));
        float timer=abs(fract(u*96.)-.5);
        float ticks=(1.-smoothstep(.04,.17,timer))*(1.-smoothstep(.028,.052,abs(d-.033)));
        float halo=exp(-abs(d)*11.);
        float fire=pow(.5+.5*cos(6.*a-${v===3?"2.6":"4.2"}*tick+front*2.7),15.);
        float sparkEdge=halo*(.18+.48*spark+.61*fire);
        float border=rail+.57*trim+.36*fringe+.42*ticks;
        float opacity=sat(border+label+.34*sparkEdge);
        if(h<-.046||opacity<.005)discard;
        vec3 cold=mix(.29*tint,.64*tint+.22*white,front);
        vec3 hot=mix(tint,white,.48);
        vec3 col=cold*(.42+.67*border+.56*sparkEdge)+hot*(.46*label+.53*fire+.76*flare);
        gl_FragColor=vec4(col,opacity*on);
      }`}));P.name="Pressure rail",P.renderOrder=3,P.frustumCulled=!1,A.add(P)}import*as R from"three";function Et(A,t,b=Mt(t,gt(t))){let v=[64,48,32,20][t.lod]||48,w=It,P=["glass","frost"].includes(t.target),B=Vt.indexOf(t.target),U=new R.PlaneGeometry(2*w,2*w,v,v),N=U.attributes.position;for(let f=0;f<N.count;f++)N.setXYZ(f,...Bt(N.getX(f),N.getY(f),t.target));U.computeVertexNormals();let a=gt(t).filter(f=>!f.passes),_=Array.from({length:vt},(f,g)=>{let G=a[g];return G?new R.Vector4(...G.uv,G.hit,g+(b[G.i].breach?64:0)):new R.Vector4(0,0,1e4,0)}),x=["#5dd4ff","#5dd4ff","#9a8aff","#ffd177","#95efed","#ca87ff"][B],k=f=>({value:f}),X={tick:k(0),flare:k(0),base:k(a[0].base),contacts:k(_),amount:k(a.length),power:k(t.damagePerHit??.39),repair:k(t.healing??0),reach:k(t.woundRadius??.68),tint:k(new R.Color(x)),wound:k(new R.Color(t.colors[1])),white:k(new R.Color(t.colors[2]))},H=t.lod>1||t.quality==="eco";H||Rt(A,X,P,B);let M=pt({uniforms:X,transparent:!0,side:R.DoubleSide,forceSinglePass:!0,depthWrite:!1,toneMapped:!1,fragmentChunks:["sat","hash21_e"],vertex:`
    varying vec2 P;
    varying float edgeLight;
    void main(){
      P=(uv-.5)*4.72;
      vec4 mv=modelViewMatrix*vec4(position,1.);
      edgeLight=pow(1.-clamp(abs(dot(normalize(normalMatrix*normal),normalize(-mv.xyz))),.0,1.),2.);
      gl_Position=projectionMatrix*mv;
    }`,fragment:`
    varying vec2 P;
    varying float edgeLight;
    uniform vec4 contacts[${vt}];
    uniform float tick,amount,power,repair,reach,base;
    uniform vec3 tint,wound,white;
    float grain(vec2 p){
      vec2 f=fract(p),k=floor(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(k),hash(k+vec2(1.,0.)),f.x),mix(hash(k+vec2(0.,1.)),hash(k+1.),f.x),f.y);
    }
    float ink(float d,float w){
      float a=max(.001,.7*fwidth(d));
      return (1.-smoothstep(max(.0,w-a),w+a,abs(d)))*min(1.,1.98*w/a);
    }
    float gleam(float d,float w){return w/(abs(d)+w);}
    void main(){
      // Build the field from its natural boundary inwards. Only optics
      // animate. The physical face stays fixed for picking and ballistics.
      float r=length(P),a=atan(P.y,P.x+.00001);
      vec2 q=abs(P)-vec2(2.07);
      float clip=${P?"length(max(q,vec2(0.)))+min(max(q.x,q.y),0.)-.28":"r-2.345"};
      if(clip>.001)discard;
      vec2 pq=P*${B===5?"4.2":"3.19"};
      vec2 cell=vec2(1.,1.7320508);
      vec2 h1=mod(pq,cell)-.5*cell,h2=mod(pq+.5*cell,cell)-.5*cell;
      vec2 hex=dot(h1,h1)<dot(h2,h2)?h1:h2;
      vec2 center=pq-hex;
      float rnd=hash(floor(center*3.1));
      vec2 d=abs(hex);
      float border=.5-max(d.x,dot(d,vec2(.5,.8660254)));
      float grid=ink(border,.009);
      float fine=ink(border-.078,.005);
      float v0=grain(P*6.6);
      float v1=${H?"v0":"grain(P*21.+v0*1.72)"};
      float ornament=0.;
      float m=0.;
      ${B===1?`
        m=.34*grid+.066*fine+.045*rnd+.088*pow(1.-sat(border*2.),5.);
        float relay=smoothstep(.86,1.,sin(tick*5.-3.2*r+5.1*rnd));
        m+=relay*(.052+.41*grid);
        ornament=.25*step(.91,rnd)*ink(length(hex)-.3,.018);
      `:B===2?`
        m=.028*grid+.045*pow(.5+.5*sin(P.x*5.-3.*P.y+v0*.5),7.)+.135*pow(.5+.5*cos(P.x-1.6*P.y),53.);
        float facets=grain(P*1.72+v0*.62);
        m+=.096*exp(-abs(facets-.51)*21.)+.036*facets;
        ornament=.4*ink(clip+.21,.006)+.09*ink(clip+.27,.003);
      `:B===3?`
        float tile=abs(fract(a*4.45634)-.5);
        float glyph=abs(tile-.22)+abs(r-1.93)*1.1;
        m=.46*ink(glyph-.116,.009)+.23*ink(r-1.74,.01)+.37*ink(r-2.12,.01)+.09*grid;
        float seal=cos(6.*a+tick*1.28)*.39+1.23;
        ornament=.68*ink(r-seal,.011)+.36*ink(r-.55,.016);
        vec2 filigree=vec2(abs(fract(a*.95493+tick*.03395)-.5),r);
        ornament+=.34*ink(abs(filigree.x*.72)+abs(r-.67)-.34,.009);
      `:B===4?`
        float iceVein=grain(P*2.7+v0*1.47);
        m=.071+.16*pow(v1,3.)+.57*ink(iceVein-.44,.018)+.12*grid+.22*pow(1.-sat(-clip*1.8),4.);
        m+=.19*pow(sat(1.-abs(iceVein-.39)*4.),3.);
        ornament=.09*pow(abs(sin(17.*P.y+18.*iceVein)),9.);
      `:`
        float strands=abs(fract(P.x*2.+P.y+v0*.14)-.5);
        float crossbar=abs(fract(P.x*2.-P.y-v0*.14)-.5);
        m=.14*ink(strands,.012)+.23*ink(crossbar,.009)+.035*fine;
        ornament=.46*ink(strands+crossbar-.113,.022);
      `}
      float rim=ink(clip+.036,.019)+.41*ink(clip+.128,.008)+.24*gleam(clip+.05,.052);
      rim+=step(-.166,clip)*step(.77,fract((a+3.141592)*15.2789))*.27;
      float loss=0.,shock=0.,sizzle=0.,scar=0.,pulse=0.;
      float arcLight=0.,incoming=0.,feedback=0.,breach=0.;
      float arrivalWidth=.102*base;
      float cellWidth=max(.006,.82*fwidth(r));
      for(int i=0;i<${vt};++i){
        if(float(i)>=amount)break;
        vec4 eventData=contacts[i];
        float age=tick-eventData.z;
        if(age< -arrivalWidth)break;
        vec2 vec=P-eventData.xy;
        float r2=dot(vec,vec),u=r2/(reach*reach);
        // A contracting iris catches reflected light from the approaching
        // tip. No fracture, recoil or integrity update until actual impact.
        if(age<0.){
          float t=-age/arrivalWidth;
          float d=abs(sqrt(r2)-(.14+1.12*t));
          incoming+=(1.-t)*(exp(-d*32.)*.91+exp(-d*7.)*.28+grid*exp(-r2*2.7));
          continue;
        }
        float one=power*exp(-1.42*u)*exp(-age*repair);
        loss+=one;
        if(eventData.w>63.){
          float hole=(.14+.24*smoothstep(.0,.16,age))*(1.-.49*smoothstep(.19,.62,age));
          breach=max(breach,(1.-smoothstep(hole*.72,hole,u))*exp(-repair*age*2.7));
        }
        if(age<.68){
          float radius=sqrt(r2),front=age*6.92;
          feedback+=exp(-age*3.4)*exp(-abs(radius-front)*1.62);
          float damper=exp(-age*5.62);
          float first=abs(radius-front),second=abs(radius-.66*front);
          shock+=damper*(1.31*exp(-first*28.)+.57*exp(-second*18.));
          float strobe=abs(second-.18*v0-.041*v1);
          arcLight+=exp(-strobe/(.014+cellWidth))*exp(-age*3.44);
          arcLight+=exp(-abs(radius-front-.11*v1)*8.)*damper*(.7*v0+.52*v1);
          pulse+=damper*exp(-r2*7.9)*1.84;
          sizzle+=grid*exp(-abs(radius-front)*5.82)*damper*1.53;
        }
        if(u<3.86){
          float dir=atan(vec.y,vec.x+.0001);
          float angle=dir*1.59155+eventData.w*.578+.25*v1+v0*.61+.068*sin(37.*sqrt(r2));
          float fissure=abs(fract(angle)-.5)*sqrt(r2);
          float fork=abs(fract(angle+.36*v0+.097*sin(sqrt(r2)*24.))-.5)*sqrt(r2);
          float seam=exp(-fissure/(.004+cellWidth))+.39*exp(-fork/(.006+cellWidth));
          scar+=one*3.12*seam*smoothstep(.0,.08,age-.057*sqrt(r2));
        }
      }
      float broken=loss+(.106*v1+.052*rnd-.079)*min(1.,loss);
      float lip=exp(-abs(broken-1.)*15.);
      float torn=max(smoothstep(.968,1.031,broken),breach*smoothstep(.48,.82,loss));
      float energy=max(.0,1.-loss);
      float edge=rim+ornament;
      // Opposite travelling sweeps partition the rim into a luminous rail
      // and a denser inner seal, with highlights relayed from each hit.
      float hotArc=pow(.5+.5*cos(a*3.+tick*2.63),10.);
      float trail=exp(-abs(clip+.075)*7.)*(.25+hotArc);
      float depth=exp(-abs(clip+.22)*5.);
      float reflectBand=exp(-abs(dot(P,vec2(.55,.835))+sin(tick*1.34)*2.1)*6.);
      float activation=smoothstep(.0,.187,tick/base);
      float arrival=2.85*activation;
      float scan=exp(-abs(clip+arrival)*12.)*(1.-activation);
      float engage=smoothstep(.0,.1,activation)*(.12+.88*smoothstep(.0,.36,clip+arrival+.16));
      float glow=.109+edge*.79+.47*edgeLight+1.24*m;
      float fracture=sat(scar+lip+(1.-energy)*grid*.82);
      vec3 ice=tint*(.31+glow*.84)+vec3(.016,.038,.071);
      vec3 col=mix(ice,vec3(.012,.009,.038),sat(loss)*.88);
      col+=tint*(shock+sizzle)*.94+vec3(.73,.92,1.)*rim*.39;
      col+=mix(wound,white,.43)*(fracture*1.17+min(.9,pulse));
      col+=white*min(1.05,shock)*.41;
      col+=tint*(.61*trail+.21*depth+.17*reflectBand)+vec3(.69,.85,.98)*rim*hotArc*.56;
      col+=tint*(.21+.83*m+.47*rim)*min(1.,feedback);
      col+=mix(tint,white,.48)*(min(1.,arcLight)*.89+scan*2.14);
      col+=mix(wound,tint,.64)*min(1.,incoming)*1.02;
      float alpha=sat(.092+.136*edgeLight+m+edge+.17*(1.-energy)+.6*fracture+.64*shock+sizzle+pulse)*(1.-torn);
      alpha=sat(alpha+.14*trail+.11*depth+.065*reflectBand+.52*scan+
        min(.81,.29*feedback+.68*arcLight+.49*incoming)*(1.-torn))*(1.-torn*.27);
      alpha*=engage*(1.-smoothstep(-.018,.001,clip))*(1.-torn);
      col*=.84+.16*engage;
      ${t.style==="toon"?"col=floor(col*4.+.45)/4.;alpha=ceil(alpha*6.)/6.;":""}
      ${t.style==="natural"?"alpha*=.85;col*=.91;":""}
      gl_FragColor=vec4(col,alpha);
    }`}),z=new R.Mesh(U,M);z.userData.pickShield=!0,z.name="Localized impact surface",z.renderOrder=2,A.add(z);let F=H?9:Math.round(22*Kt(t.density)),V=[],T=[],u=[];for(let f of a)for(let g=0;g<F;g++)V.push(g+31.7*f.i),T.push(...f.end,f.hit),u.push((b[f.i].breach?2.36:1.04)+.24*b[f.i].gain);let C=Ft(new R.OctahedronGeometry(1),V.length,{mass:[u,1],sparkID:[V,1],origin:[T,4]}),E=pt({uniforms:X,transparent:!0,depthWrite:!1,side:R.DoubleSide,forceSinglePass:!0,vertex:`
    attribute float sparkID,mass;attribute vec4 origin;
    uniform float tick;varying float strength;varying vec3 shade;
    void main(){
      float t=tick-origin.w;
      if(t<0.||t>1.){gl_Position=vec4(2.,2.,2.,1.);strength=0.;shade=vec3(0.);return;}
      float a=fract(sin(sparkID*29.+3.)*4375.4),b=fract(cos(sparkID*20.)*8725.3),angle=6.283*a;
      vec3 v=vec3(.8*cos(angle)-.62,sin(angle)+.54,.6*cos(angle)+.92)*(1.8+2.42*b);
      vec3 loc=origin.xyz+t*v;loc.y-=5.81*t*t;
      float life=1.-smoothstep(.15,.55+.45*b,t);
      vec3 delta=position*vec3(.056,.178,.034)*(.45+.56*b)*life*mass;
      float turn=angle+7.*t;
      mat2 spin=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
      delta.xy=spin*delta.xy;delta.xz=spin*delta.xz;
      shade=vec3(a,b,normal.z*.5+.5);
      strength=smoothstep(.0,.11,loc.y)*life;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(loc+delta,1.);
    }`,fragment:`
      uniform vec3 tint,white;
      varying vec3 shade;varying float strength;
      void main(){
        vec3 glass=mix(tint*.16,mix(tint,white,.48),shade.z);
        gl_FragColor=vec4(glass*(.62+1.41*shade.y),strength);
      }`}),h=new R.Mesh(C,E);return h.name="Ejected prisms",h.frustumCulled=!1,h.renderOrder=8,A.add(h),f=>{X.tick.value=f,h.visible=f>=a[0].hit&&f<a.at(-1).hit+1;let g=0;for(let G of a){let ot=f-G.hit;if(!(ot>.71)){if(ot<0)break;g+=b[G.i].gain*Math.exp(-ot*5.7)}}X.flare.value=Math.min(1,g)}}var Kt=A=>Math.max(.5,Math.min(1.7,A??1));function Xt(A,t,{tri:b,bar:v}){let{sin:w,cos:P,PI:B}=Math,U=t<2,N=t===3,a=[14,12,8,6][t]||12,_=A==="bolt",x=_?.058:.036,k=_?-.73:-1.17,X={hawk:[[.17,.063],[.07,.166],[.44,.102],[.75,.001]],broadhead:[[.16,.077],[.004,.197],[.42,.162],[.75,.001]],piercer:[[.17,.063],[.29,.073],[.65,.035],[.75,.001]],leaf:[[.17,.05],[.21,.117],[.34,.174],[.47,.149],[.61,.083],[.75,.001]],bolt:[[.17,.126],[.32,.145],[.49,.129],[.75,.001]],moon:[[.16,.087],[.01,.22],[.36,.157],[.59,.07],[.75,.001]],thorn:[[.18,.081],[.06,.158],[.39,.082],[.28,.157],[.55,.09],[.75,.001]],crystal:[[.16,.056],[.31,.155],[.62,.08],[.75,.001]]}[A]||[[.17,.061],[.3,.14],[.75,.001]];v(k,.17,x,x*.92,x,x*.92,a,.24),v(.032,.19,x*1.25,x*1.73,x*1.25,x*1.73,a,.86),v(k-.071,k,.021,x*1.23,.021,x*1.22,a,.68);for(let M of[k+.014,k+.103,-.026,.108]){let z=x*1.44;v(M,M+.025,z,z,z,z,a,.95)}if(U)for(let M=0;M<7;M++){let z=.023*M-.25;v(z,z+.012,x*1.11,x*1.09,x*1.11,x*1.09,7,.64)}let H=A==="piercer"||A==="crystal"?4:A==="bolt"?3:2;for(let M=0;M<H;M++){let z=B*2*M/H,F=(V,T,u)=>[V,T*P(z)-u*w(z),T*w(z)+u*P(z)];for(let V=1;V<X.length;V++){let[T,u]=X[V-1],[C,E]=X[V];for(let h of[-1,1]){let f=(ot,ht,xt,$t,yt)=>{b(ot,ht,xt,yt),b(ht,$t,xt,yt)},g=Math.min(.073,Math.abs(.75-T)*.29),G=Math.min(.073,Math.abs(.75-C)*.29);f(F(T,0,g*h),F(T,u*.7,.35*g*h),F(C,0,G*h),F(C,E*.7,.35*G*h),h>0?.66:.42),f(F(T,u*.7,.35*g*h),F(T,u,0),F(C,E*.7,.35*G*h),F(C,E,0),.96)}}}v(.19,.75,.045,.001,.045,.001,5,.82);for(let M=0;M<3;M++){let z=M*B*2/3+.21,F=(T,u,C)=>[T,(x+u)*P(z+C),(x+u)*w(z+C)],V=N?3:U?15:7;for(let T=0;T<V;T++){let u=T/V,C=(T+1)/V,E=_?.292:.482,h=g=>F(k+.137+E*g,0,.24*g),f=g=>F(k+.067+E*g,.123*(1-g**1.72)+.021*w(B*g),.24*g);b(h(u),f(u),f(C),T%4?.64:.84),b(h(u),f(C),h(C),T%4?.54:.88),U&&b(h(u),f(u),f(u+.016),.98)}}}function ye(A,t){let b=Math.max(0,Math.min(29,Math.trunc(t.variant??0))),v=gt(t),w=jt(t),P=kt(t),B=Mt(t,v),U=P?Et(A,t,B):null,N=Ct(t),{shape:a}=N,_=Lt(t),x=_&&N.native,k=t.payload==="icicle",X=t.payload==="dagger",H=t.style==="cinematic",M=H||t.style==="natural",z=["disk","star","crescent"].includes(a),F=["orb","drop","stone","lava","shadow"].includes(a),V=a==="stone"||a==="lava",T=b===10||b===11,u=!x&&(a==="arrow"||a==="bolt"),C=!z&&!F,E=t.density??1,h=W=>({value:W}),f=t.colors||["#992300","#ff901c","#fff0ad"],g={clock:h(0),wind:h(new p.Vector2),start:h(0),gap:h(0),number:h(1),formation:h(1),duration:h(3),chaos:h(t.turbulence??1),variant:h(b),seed:h((t.seed||t.id||1001)*.61803%29),c0:h(new p.Color(f[0])),c1:h(new p.Color(f[1])),c2:h(new p.Color(f[2]))},G=`
    uniform vec3 c0,c1,c2;
    uniform vec2 wind;
    uniform float clock,start,gap,duration,number,formation,chaos,variant,seed;
    const float tau=6.28318530718;
    ${Ot}
    vec2 polar(float a){return vec2(cos(a),sin(a));}
    varying vec2 coord;
    varying vec3 vLocal,vEye,vNormal;
    varying vec4 vState;
    varying float vis,age0;
  `,[ot,ht,xt]=Nt(t).map(W=>W.toFixed(5)),$t=`
    attribute vec4 originData,bendA,bendB,endData;
    #ifdef ACTION_ENDPOINTS
      attribute vec4 actorOrigin,actorTarget;
    #else
      const vec4 actorOrigin=vec4(0.), actorTarget=vec4(0.);
    #endif
    attribute float index0;
    attribute vec4 glyph;
    float dt,phase,seq=0.,angle=0.,bias=0.,norm,unit,charge,life,impact,archetype;
    vec3 authored(float t){
      float curve=4.*t*(1.-t);
${w?`
      float extra=max(0.,t-1.);t=min(1.,t);curve=max(.0,curve);
      float g=1.-t;
      vec3 p=originData.xyz*(g*g*g)+bendA.xyz*(3.*g*g*t)+bendB.xyz*(3.*g*t*t)+endData.xyz*(t*t*t);
      p+=normalize(endData.xyz-bendB.xyz)*extra*8.;
      float phi=angle+tau*t*bendB.w;
      p.x+=.019*wind.x*curve;
      p.y+=curve*(sin(phi)*bendA.w+.047*chaos*sin(8.7*t+seq*13.));
      p.z+=curve*(cos(phi)*bendA.w+.027*wind.y);
    `:`
      float lift=.88+.16*mod(variant,5.);
      vec3 p;
      // Casting hand on the left. The camera sees the entire ballistic arc.
      if(formation<.5){
        p=vec3(mix(-3.17,3.01,t)-.21*abs(bias)*t,
          1.77+lift*curve+(1.46*t+.26)*bias,
          (.24+.86*t)*sin(angle));
      }else if(formation<1.5){
        p=vec3(mix(-3.21,3.08,t),mix(1.84,.39,t)+lift*curve,0.);
        p.y+=bias*(.97-.48*t);
        p.z+=sin(angle)*.52;
      }else if(formation<2.5){
        float a=angle+t*tau*(1.15+.16*mod(variant,4.));
        vec2 loop=polar(a)*(.6+.49*curve);
        p=vec3(mix(-3.13,3.11,t),1.87+.64*curve+loop.y,loop.x);
      }else if(formation<3.5){
        p=vec3(2.94*bias-1.42*(1.-t)+.67*curve,
          5.38*(1.-t)+.19+.26*curve,
          .99*sin(angle)+.48*cos(angle+2.2*t)*curve);
        p.x=clamp(p.x,-3.84,3.84);
      }else if(formation<4.5){
        float a=angle+t*5.7;
        p=vec3(mix(-3.01,2.93,t)+.45*sin(a*1.63)*curve,
           mix(2.36,1.39,t)+.7*curve+sin(a)*(1.-t)*1.62,
           cos(a)*1.62*(1.-t));
      }else{
        float a=angle-2.95*smoothstep(0.,.61,t);
        float radius=1.81*(1.-smoothstep(.22,1.,t));
        p=vec3(cos(a)*radius+mix(-.75,2.48,smoothstep(.13,1.,t)),
          mix(2.42,.84,smoothstep(.16,1.,t))+sin(a)*radius,
          sin(a+.83)*.72*curve+.4*bias);
      }
      ${_?`
        float totalCols=min(5.,number);
        float row=step(4.5,seq);
        float cols=row>.5?number-5.:totalCols;
        float offset=seq-row*5.-.5*(cols-1.);
        float pitch=offset/max(1.,.5*(cols-1.));
        float crown=number>5.?3.88-row*1.83:3.31;
        float span=offset*min(1.71,6.42/max(1.,cols-1.));
        vec3 portal=vec3(span,crown-.42*pitch*pitch,-1.58+.21*abs(pitch));
        vec3 target=vec3(-2.87+2.42*bias,.29+.57*abs(sin(angle)),1.71);
        if(formation<.5)target.x=2.73*bias-.83;
        else if(formation<1.5)target.x=-.41+1.36*bias;
        else if(formation<2.5)target=vec3(-1.32,.19,1.76);
        else if(formation<3.5)target.x=span-1.47;
        else if(formation<4.5)target.x=.34*bias;
        else target.x=-2.24*bias;
        p=mix(portal,target,t);
        vec2 swirl=polar(angle+t*tau*1.4);
        if(formation>1.5&&formation<2.5)p.xy+=swirl*curve*.54;
        if(formation>3.5)p.xz+=swirl*curve*.48;
        p.x-=curve*(.54+.19*cos(angle));
        p.y+=curve*.26;
      `:""}
      float speed=.014+.007*mod(variant,3.);
      float scatter=hash(seq+seed*3.47);
      p.yz+=(vec2(scatter,hash(14.1+seq))-.5)*curve*.73;
      if(variant==17.)p.yz+=polar(2.1*angle+t*8.7+seed)*curve*.64;
      if(variant==26.)p.y-=.72*curve*(.59+scatter);
      if(variant==20.)p.z+=curve*.54*sin(seq*3.74+seed+t*3.14159);
      p.xz+=wind*(speed*t*t+.029*curve);
      p.xz=clamp(p.xz,vec2(-3.92,-1.97),vec2(3.92,1.97));
      p.y+=chaos*.071*sin(8.7*t+seq*13.+variant)*curve;
    `}
      return p;
    }
    vec3 travel(float t){
      vec3 p=authored(t);
      if(actorTarget.w>.5){
        // Keep the formation's bend relative to its original chord. The two
        // new endpoints are the actual socket at release and torso at impact.
        vec3 a=${w?"originData.xyz":"authored(0.)"};
        vec3 b=${w?"endData.xyz":"authored(1.)"};
        vec3 offset=p-mix(a,b,t);
        float rise=4.*t*(1.-t);
        offset.y=max(.17*rise,offset.y+.41*rise);
        return mix(mix(a,actorOrigin.xyz,actorOrigin.w),actorTarget.xyz,t)+offset;
      }
      // Rejoin the authored formation gradually. The impact and ricochet stay fixed.
      return mix(p,actorOrigin.xyz,actorOrigin.w*(1.-smoothstep(0.,.54,t)));
    }
    float progress(float u){
      ${w?"if(u>1.&&endData.w>.5)return 1.+(u-1.)*1.41;":""}
      float h=sat(u);
      return h*(${ot}+h*(${ht}+h*${xt}));
    }
    vec3 forward(float at){
      vec3 delta=travel(${w?"endData.w>.5?at+.002:min(at+.002,1.)":"min(at+.002,1.)"})-travel(max(at-.002,0.));
      if(dot(delta.xy,delta.xy)<1e-12)delta.x=.00001;
      return normalize(delta);
    }
    void schedule(){
      seq=index0;
      bias=number>1.?2.*index0/(number-1.)-1.:0.;
      angle=index0*tau/number+.16*variant;
      norm=max(.12,duration-start-gap*(number-1.));
      dt=(clock-start-originData.w)/norm;
      phase=progress((dt-.184)/.515);
      charge=smoothstep(.0,.158,dt)*(1.-smoothstep(.18,.263,dt));
      impact=sat((dt-.699)/.301);
      life=smoothstep(.016,.14,dt)*(1.-smoothstep(.699,.756,dt));
      ${_?`
        float castTime=(clock-start)/norm;
        life=smoothstep(.013,.16,castTime-seq*.004)*(1.-smoothstep(.699,.756,dt));
        charge*=.24;
      `:""}
      ${w?"if(endData.w>.5){impact=0.;life=smoothstep(.016,.14,dt)*(1.-smoothstep(.88,.993,dt));}":""}
      unit=max(.515,1.12-.41*sqrt((number-1.)/9.));
      archetype=hash(seq+variant);
      vState=vec4(phase,charge,impact,archetype);
      age0=dt;
      coord=uv;
      vis=1.;
      vLocal=position;vNormal=normal;vEye=position;
    }
  `,yt=`
    float frost(vec2 p){
      vec3 t=fract(vec3(p.xyx)*.1031);
      t+=dot(t,t.zyx+31.71);
      return fract((t.x+t.y)*t.z);
    }
    float grain(vec2 p){
      vec2 f=fract(p),k=floor(p);f=f*f*(3.-2.*f);
      return mix(mix(frost(k),frost(k+vec2(1.,0.)),f.x),mix(frost(k+vec2(0.,1.)),frost(k+1.),f.x),f.y);
    }
    float cloud(vec2 p){
      mat2 m=mat2(1.74,1.17,-1.17,1.74);
      float s=.54*grain(p);
      p=m*p+4.3;
      s+=.275*grain(p);
      p=m*p+9.1;
      s+=.135*grain(p);
      return s+.05*grain(m*p+5.);
    }
    vec3 heat(float v){
      ${t.style==="toon"?"v=floor(v*4.)*.25;":""}
      vec3 ramp=mix(c0,c1,smoothstep(.05,.56,v));
      ramp=mix(ramp,c2,smoothstep(.51,1.02,v));
      ramp=mix(ramp,vec3(1.),smoothstep(.87,1.5,v)*.41);
      return ramp*(.46+smoothstep(.06,.68,v)*.69+${H?"3.71":"1.1"}*smoothstep(.71,1.74,v));
    }
  `,Pt=[];function At(W){let Y=null;return c=>{if(Y!==c){Y=c;for(let[D,Q]of Pt){let{geometry:tt,material:o}=D;if(!tt.attributes.actorOrigin){if(!c)continue;for(let r of["actorOrigin","actorTarget"])tt.setAttribute(r,new p.InstancedBufferAttribute(new Float32Array(v.length*4),4,!1,Q));o.defines={...o.defines,ACTION_ENDPOINTS:1},o.needsUpdate=!0}let e=tt.attributes[W];for(let r=0;r<e.count;r++){let i=c?.[r];i?e.setXYZW(r,i.x,i.y,i.z,1):e.setXYZW(r,0,0,0,0)}e.needsUpdate=!0}}}}A.userData.setVolleyOrigins=At("actorOrigin"),A.userData.setVolleyTargets=At("actorTarget");function ft(W,Y,c,D,Q=4,tt=!1,o=""){let e=new p.InstancedBufferGeometry().copy(W);W.dispose();let r=new Float32Array(Y*v.length),i=new Float32Array(Y*v.length);for(let n=0;n<r.length;n++)r[n]=Math.floor(n/Y),i[n]=n%Y;e.setAttribute("index0",new p.InstancedBufferAttribute(r,1)),e.setAttribute("order0",new p.InstancedBufferAttribute(i,1));function s(n,Z){let et=Float32Array.from(v.flatMap(Z));e.setAttribute(n,new p.InstancedBufferAttribute(et,4,!1,Y))}s("originData",n=>[...n.p0,n.delay]),c.includes("glyph.")&&s("glyph",n=>[B[n.i].gain,+B[n.i].breach,B[n.i].rest,n.hit]),w&&(s("bendA",n=>[...n.p1,n.wave]),s("bendB",n=>[...n.p2,n.spin]),s("endData",n=>[...n.end,+n.passes])),e.instanceCount=Y;let y=pt({uniforms:g,transparent:!0,side:p.DoubleSide,depthWrite:Q===5,forceSinglePass:!0,toneMapped:!1,blending:tt?p.AdditiveBlending:p.NormalBlending,chunks:["sat"],vertex:G+$t+"attribute float order0;"+o+`
void main(){schedule();if(dt>1.||`+(_?"clock<start":"dt<0.")+"){vis=0.;gl_Position=vec4(3.,3.,3.,1.);return;}"+c+"}",fragment:G+yt+`
        void main(){
          if(vis<.002) discard;
          vec3 col=c1;
          float alpha=1.;
          vec2 p=coord*2.-1.;
          float d=length(p);
          ${D}
          float opacity0=sat(alpha*vis);
          if(opacity0<.003) discard;
          gl_FragColor=vec4(col,opacity0);
        }`}),j=new p.Mesh(e,y);return j.frustumCulled=!1,j.renderOrder=Q,A.add(j),Pt.push([j,Y]),j}function Yt(){let W=[],Y=[];function c(o,e,r,i){W.push(...o,...e,...r),Y.push(i,0,i,.5,i,1)}function D(o,e,r,i,s,y,j=6,n=.65){let Z=z?0:Math.PI/j,et=(at,dt,nt,st)=>{let rt=st*Math.PI*2/j+Z;return[at,Math.cos(rt)*dt,Math.sin(rt)*nt]};for(let at=0;at<j;at++){let dt=et(o,r,s,at),nt=et(o,r,s,at+1),st=et(e,i,y,at),rt=et(e,i,y,at+1);c(dt,nt,st,n),c(st,nt,rt,n),c([o,0,0],nt,dt,n*.46),c([e,0,0],st,rt,n*.72)}}function Q(o,e,r,i,s){let y=[...o,-i],j=[...e,0],n=[...r,0],Z=[...o,i];c(y,j,n,s),c(Z,n,j,s),c(Z,j,y,s*.67),c(y,n,Z,s*.78)}if(x){let at=function(m,L,l=6){let S=m.map(([d,I,q,$],K)=>{let J=m[Math.max(0,K-1)],lt=m[Math.min(m.length-1,K+1)],mt=Math.hypot(lt[1]-J[1],lt[0]-J[0]),bt=q*(lt[1]-J[1])/mt,wt=q*(J[0]-lt[0])/mt;return[[d-bt,(I-wt)*L,0],[d-.2*bt,(I-.2*wt)*L,$],[d+bt,(I+wt)*L,0],[d-.2*bt,(I-.2*wt)*L,-$]]});for(let d=1;d<S.length;d++)for(let I=0;I<4;I++){let q=S[d-1],$=S[d],K=(I+1)%4,J=I===0||I===3?l:l===6?7:6;c(q[I],q[K],$[I],J),m[d][2]&&c($[I],q[K],$[K],J)}},dt=function(m,L,l,S,d=6){for(let I of[-1,1]){let q=($,K,J)=>[m+L*K*Math.cos($*2*Math.PI/d),l*K*Math.sin($*2*Math.PI/d),I*S*J];for(let $=0;$<d;$++)et(q($,1,.38),q($+1,1,.38),q($,.73,.77),q($+1,.73,.77),$%2?7:6),et(q($,.73,.77),q($+1,.73,.77),q($,.57,.81),q($+1,.57,.81),10),c(q($,.57,.81),q($+1,.57,.81),[m,0,I*S],8)}},o=b===12,e=b===20,r=Math.min(3,Math.max(0,Math.floor(t.lod||0))),i=M&&r<2,s=r>1?6:i?10:8,y=o?1.57:e?1.44:1.75,n=(o?[[-.21,.117,.069],[-.046,.204,.085],[.059,.146,.067],[.177,.194,.073],[.26,.139,.064],[.63,.151,.055],[.79,.139,.043],[.93,.051,.022],[1,0,0]]:e?[[-.21,.123,.064],[-.045,.24,.093],[.08,.226,.083],[.129,.161,.071],[.19,.197,.073],[.69,.176,.059],[.82,.158,.053],[.89,.083,.027],[1,0,0]]:[[-.21,.113,.067],[.01,.159,.077],[.16,.101,.056],[.58,.079,.047],[.64,.162,.065],[.68,.125,.061],[.72,.143,.057],[.92,.059,.028],[1,0,0]]).map(([m,L,l])=>[m<0?m:m*y,L,l]),Z=[[0,.59],[.069,.6],[.164,.61],[.287,1],[.704,.72],[1,.008]],et=(m,L,l,S,d)=>{c(m,L,l,d),c(l,L,S,d)};for(let m of[-1,1])for(let L of[-1,1]){let l=([S,d,I],q)=>[S,d*m*Z[q][0],I*L*Z[q][1]];for(let S=1;S<n.length;S++)for(let d=0;d<Z.length-1;d++){let I=n[S-1],q=n[S],$=[2,1,3,4,5][d],K=l(I,d),J=l(I,d+1),lt=l(q,d),mt=l(q,d+1);c(K,J,lt,$),q[1]&&c(lt,J,mt,$)}}for(let m of[-1,1])if(at(o?[[-.222,0,.079,.085],[-.228,.16,.098,.091],[-.188,.31,.063,.065],[-.058,.465,.05,.044],[.139,.575,0,0]]:e?[[-.22,0,.12,.113],[-.24,.19,.102,.094],[-.272,.32,.073,.079],[-.238,.452,.089,.057],[-.078,.552,0,0]]:[[-.206,0,.101,.083],[-.191,.157,.068,.071],[-.232,.26,.061,.061],[-.356,.402,.043,.039],[-.56,.511,0,0]],m),at([[-.193,.046,.069,.096],[-.112,.187,.055,.079],[.027,.255,.047,.063],[o?.281:e?.212:.362,o?.411:e?.336:.263,0,0]],m,7),at([[-.23,.09,.059,.071],[-.347,.175,.057,.058],[-.407,.25,.04,.034],[o?-.392:e?-.541:-.661,o?.413:.322,0,0]],m),r<3)for(let L of[-1,1]){let l=(J,lt,mt)=>[J,lt*m,mt*L],S=l(-.182,.03,.111),d=l(.044,.144,.078),I=l(.104,.091,.092),q=l(.347,.037,.074),$=l(.104,.068,.089),K=l(.023,.096,.088);et(S,d,K,I,6),et(K,I,$,q,10),i&&(c(l(.14,.059,.088),l(.238,.015,.066),l(.447,.015,.064),10),c(l(-.054,.16,.071),l(.071,.169,.054),l(.213,.13,.057),7))}D(-.866,-.328,.057,.074,.054,.071,s,9),D(-.39,-.349,.075,.088,.073,.083,s,6),D(-.348,-.289,.085,.133,.085,.119,s,7),D(-.289,-.108,.133,.111,.117,.093,s,6),D(-.9,-.831,.085,.061,.078,.061,s,7);let nt=o?8:e?7:10,st=(m,L)=>{let l=.062+(L+.842)*.032;return[L,l*Math.cos(m),l*Math.sin(m)]},rt=nt*(i?10:6);for(let m=0;m<rt;m++){let L=m*2*Math.PI*nt/rt,l=(m+1)*2*Math.PI*nt/rt,S=-.839+.432*m/rt,d=S+.432/rt;et(st(L,S),st(L,S+.023),st(l,d),st(l,d+.023),10)}if(dt(-.213,.199,.171,.172,e?8:6),dt(-.902,.108,.122,.115,4),D(-1.073,-.95,.002,.066,.002,.067,6,6),i&&e)for(let m of[-1,1])for(let L of[-1,1])for(let l=0;l<4;l++){let S=.41+l*.13,d=L*(.071-l*.002);c([S,.049*m,d],[S+.084,.066*m,d],[S+.018,.079*m,d],10)}}else if(F){let o=V?new p.IcosahedronGeometry(.348,M?5:1):new p.SphereGeometry(.31,M?32:14,M?22:9),e=o.attributes.position;for(let r=0;r<e.count;r++){let i=e.getX(r),s=e.getY(r),y=e.getZ(r),j=V?1+.16*Math.cos(17.27*i+3.1*b)*Math.sin(29*s-7*y)+.091*Math.cos(27*y+19*i):1;a==="drop"&&(j=.9+i*.91),e.setXYZ(r,i*(a==="drop"?1.65:1),s*j,y*j)}return o.computeVertexNormals(),o}else if(z)if(a==="crescent")for(let o=0;o<20;o++){let e=(o/20-.5)*Math.PI*1.35,r=((o+1)/20-.5)*Math.PI*1.35,i=y=>[(Math.cos(y)-.42)*.28-.073,Math.sin(y)*.43,0],s=y=>[(Math.cos(y)-.42)*.54,Math.sin(y)*.54,0];c(s(e),s(r),i(e),.97),c(i(e),s(r),i(r),.82)}else{let o=a==="star"?N.variant===13?5:N.variant===28?7:9:18,e=a==="star"?.57:.44,r=(i,s,y=0)=>[Math.cos(i*Math.PI*2/o)*s,Math.sin(i*Math.PI*2/o)*s,y];for(let i=0;i<o;++i){let s=r(i,.18),y=r(i+.5,e),j=r(i+1,.18),n=r(i+.64,.18,.116),Z=r(i+.64,.18,-.116);c(s,y,n,.91),c(s,Z,y,.91),c(j,n,y,.63),c(j,y,Z,.63),c(s,j,n,.43),c(s,Z,j,.43)}}else if(u)Xt(N.head??(N.variant===17?"bolt":"hawk"),t.lod??0,{tri:c,bar:D});else if(X)D(-.68,-.24,.058,.068,.058,.068,8,.16),D(-.72,-.63,.092,.092,.092,.092,8,.78),D(-.27,-.18,.27,.25,.081,.055,8,.82),D(-.18,.12,.13,.162,.051,.041,4,.63),D(.12,.77,.162,.001,.041,.001,4,.88);else if(k){D(-.68,-.31,.055,.23,.04,.18,6,.47),D(-.31,.94,.23,.001,.18,.001,6,.83);for(let o of[-1,1])Q([-.31,0],[-.61,o*.29],[.16,0],.115,.62),Q([-.18,0],[-.29,o*.21],[.59,0],.072,.96)}else{let o=a==="dagger"||a==="needle",e=a==="spike"||a==="shard"||a==="thorn",r=e?.256:a==="needle"?.045:o?.123:.161,i=o?.51:e?.55:.84;if(D(-i,-.16,.025,r,.025,r*.7,e?6:4,.49),D(-.16,i,r,.002,r*.7,.002,e?6:4,.76),!e&&a!=="needle"){D(-.38,-.24,.069,.081,.069,.081,8,.12);for(let s of[-1,1])Q([-.18,0],[-.34,s*.29],[.2,0],.079,.8)}if(a==="thorn"||a==="spike")for(let s=0;s<4;s++){let y=s%2?1:-1;Q([-.29+.085*s,0],[-.39+.08*s,y*(.26+.032*s)],[.18,0],.087,.86)}}let tt=new p.BufferGeometry;return tt.setAttribute("position",new p.Float32BufferAttribute(W,3)),tt.setAttribute("uv",new p.Float32BufferAttribute(Y,2)),tt.computeVertexNormals(),tt}let O=t.style==="toon",it=t.style==="stylized",ct=t.style==="natural",Zt=x?b===12?1.57:b===20?1.44:1.75:u?.75:k?.94:X?.77:a==="spear"||a==="lance"?.84:.535,Tt=Yt();C&&Tt.computeBoundingBox();let Ut=C?Tt.boundingBox.max.x*(O&&!w?1.13:1):0;ft(Tt,1,`
    vec3 loc=travel(phase),dir=forward(phase);
    vec3 side=normalize(cross(dir,vec3(.0,.0,1.)));
    vec3 up=cross(side,dir);
    ${_?`
      vec3 launch=${w?"dir":"actorTarget.w>.5?dir:normalize(vec3(-.69+.14*cos(angle),-.54,.67))"};
      float depart=smoothstep(.001,.27,phase);
      dir=normalize(mix(launch,dir,depart));
      loc+=launch*unit*.61*(1.-depart)*(1.-actorTarget.w);
      side=normalize(cross(dir,vec3(.0,.0,1.)));
      up=cross(side,dir);
    `:""}
    float tilt=clock*${z?"13.5":V?"4.2":C?".69":"1.4"}+seq;
    ${x?"tilt=.12*sin(seq+clock*2.9);":""}
    float c=cos(tilt),s=sin(tilt);
    mat3 turn=${z?"mat3(vec3(c,s,0.),vec3(-s,c,0.),vec3(0.,0.,1.))":"mat3(vec3(1.,0.,0.),vec3(0.,c,s),vec3(0.,-s,c))"};
    mat3 basis=mat3(dir,-side,up)*turn;
    float factor=unit*life*(1.+.19*charge)*${O?"1.25":it?"1.12":ct?".86":"1."};
    ${_?"factor*=1.32;":""}
    vec3 local=position;
    ${u&&N.variant===17?"local.yz*=1.46;local.y+=.063*sin(9.*local.x+clock*5.)*(1.-actorTarget.w*smoothstep(.57,.75,local.x));":""}
    ${O&&!w?"local.xy*=vec2(1.13,1.);":""}
    ${C?`
      if(actorTarget.w>.5){
        local.x-=${Ut.toFixed(5)};
        factor*=.52+.48*smoothstep(.0,.32,phase);
      }${w?`else local.x-=${Zt.toFixed(3)}*smoothstep(.15,.83,phase);`:""}`:""}
    vec3 P=loc+basis*local*factor;
    vLocal=position;vNormal=normalMatrix*basis*normal;
    vec4 mv=modelViewMatrix*vec4(P,1.);
    vEye=-mv.xyz;
    vis=life;
    ${C?"if(actorTarget.w>.5&&dt<.18399)vis=0.;":""}
    gl_Position=projectionMatrix*mv;
  `,`
    vec3 V=normalize(vEye);
    vec3 N=normalize(vNormal);
    float facing=abs(dot(N,V));
    float spec=pow(max(0.,dot(N,normalize(vec3(-.25,.36,.91)))),28.);
    float edge=pow(1.-facing,2.);
    vec2 grid=(vLocal.xy+vec2(.4,.51)*vLocal.z)*6.1+variant;
    float light=dot(N,normalize(vec3(-.21,.71,.67)))*.5+.5;
    float ore=${M?"cloud(grid+clock*.31)":"grain(grid)"};
    float grain2=${H?"cloud(grid*5.+ore*1.7)":it?"grain(vec2(grid.x,grid.y*5.))":"grain(grid*3.)"};
    float line=exp(-abs(ore-.51)*34.);
    float intensity=.31+.44*light+.28*edge;
    ${F?`
      float spinNoise=cloud(grid*.69+vec2(1.,.51)*clock+grain2*1.26);
      intensity=.28+.64*spinNoise+.28*line+.31*edge;
      ${V?"intensity=.03+.24*light+.54*line+.28*grain2+.31*edge;":""}
      ${a==="shadow"?"intensity=.084+.81*edge+.23*line;":""}
    `:"intensity=.83*coord.x+.26*light+.33*edge+.23*grain2-.18;"}
    ${O?"intensity=mix(.18,.84,step(.49,light))+.11*step(.81,light);intensity=mix(intensity,.017,step(.79,edge));":""}
    ${it?"intensity=.76*intensity+.37*smoothstep(.35,.76,grain2);":""}
    col=heat(intensity+spec*.36)+c2*(spec*.42+edge*.25);
    ${k?`
      vec3 frostColor=mix(vec3(.012,.13,.52),vec3(.53,.87,1.),sat(light*.64+spec+line*.29));
      col=frostColor*(.26+coord.x*.79)+vec3(.17,.43,.84)*edge+col*.038;
    `:""}
    ${X?`
      vec3 metal=mix(vec3(.065,.13,.21),vec3(.87,.94,1.),light*light);
      col=vLocal.x<-.18?col*.49:metal+c2*(.11+.65*spec)+edge*.29;
    `:""}
    ${t.payload==="rock"?`
      float fissure=smoothstep(.46,.93,line)*(.5+grain2);
      col=vec3(.031,.024,.021)+vec3(.14,.11,.08)*light+col*.12+c1*(fissure+.16*edge);
    `:""}
    ${x?`
      // The planes of the fuller, spine and cutting edge each reflect a
      // different band of a virtual studio sky. Use two-sided face normals
      // since the mirrored sections have opposite winding.
      vec3 n=dot(N,V)<0.?-N:N;
      vec3 R=reflect(-V,n);
      float mat=coord.x;
      float sunBand=pow(max(0.,dot(R,normalize(vec3(-.2,.53,.73)))),17.);
      float stripe=pow(.5+.5*cos(R.y*8.4+R.z*2.7+vLocal.x*1.1),5.);
      float brushed=grain(vec2(vLocal.x*19.,vLocal.y*361.+vLocal.z*46.));
      float sheen=sat(.21+.53*R.y+.27*R.z+.17*stripe+.36*sunBand+.09*brushed);
      float fire=pow(.5+.5*sin(vLocal.x*7.1-clock*6.8+vState.w*3.1),7.);
      float ridge=step(.0,vLocal.y);
      vec3 shade=mix(vec3(.016,.022,.038),vec3(.22,.31,.43),sheen);
      vec3 ivory=mix(vec3(.22,.26,.36),vec3(.81,.89,1.),sheen);
      vec3 yellow=mix(c1,c2,.19);
      vec3 gold=mix(c0*.33,yellow,.29+.57*sheen)+c2*(.22*stripe+.43*sunBand);
      vec3 gem=variant<15.?vec3(.17,.007,.5):variant<25.?vec3(.0,.28,.36):vec3(.59,.006,.052);
      if(mat<1.5)col=shade*.31;
      else if(mat<2.5)col=yellow*(1.16+.86*fire)+c2*.21;
      else if(mat<3.5)col=mix(gold*.66,shade,.43);
      else if(mat<4.5){
        col=mix(shade,ivory,.19+.52*ridge+.19*sheen);
        if(variant>25.)col=mix(shade*.72,col,.29);
        if(variant<15.)col=mix(col,gold,.19);
        col+=vec3(.11,.15,.22)*stripe+c2*sunBand*.38;
      }
      else if(mat<5.5)col=ivory*(.87+.28*(1.-ridge))+c2*(.14+.27*fire);
      else if(mat<6.5)col=gold*1.18;
      else if(mat<7.5)col=mix(c0*.28,gold,.32+.27*stripe);
      else if(mat<8.5)col=gem*(.26+2.42*sheen+1.6*fire)+vec3(.42,.63,1.)*pow(stripe,4.)*.52;
      else if(mat<9.5)col=mix(vec3(.012,.008,.013),c0*.27,brushed);
      else col=gold*.91+c2*(.11+.18*sheen);
      col+=c2*.17*pow(1.-facing,3.);
      ${O?"col=mix(vec3(.045,.018,.006),floor(col*5.+.42)*.2,step(.18,facing));":""}
      ${it?"col*=.73+.54*step(.48,sheen);":""}
    `:""}
    ${u?`
      vec3 nn=faceforward(N,-V,N);
      vec3 reflection=reflect(-V,nn);
      float polish=pow(sat(.5+.5*reflection.y),6.)+.27*pow(sat(.5+.5*reflection.x),4.);
      float fibre=grain(vec2(vLocal.x*4.,vLocal.y*245.+vLocal.z*103.));
      vec3 shaft=mix(c0*.33,vec3(.19,.084,.036),fibre)*(.5+light);
      vec3 steel=mix(vec3(.048,.09,.16),vec3(.76,.87,.94),sat(light*.79+polish));
      steel+=c2*(.22+spec)*coord.x+edge*c1*.7;
      float gold=step(.73,coord.x);
      float feathers=1.-step(-.4,vLocal.x);
      col=mix(shaft,mix(steel,mix(c1,c2,.4)*(.74+light),feathers),step(.29,coord.x));
      col=mix(col,mix(c1,c2,.24+.46*light)*(1.+polish),gold);
      col+=c2*step(.91,coord.x)*(.23+.62*spec);
      ${N.variant===17?"col=mix(c0*.28,c1,.23+edge*.69)+c2*(line+pow(facing,6.)*.92);":""}
    `:""}
    ${ct?"col=mix(col,vec3(dot(col,vec3(.24,.68,.08))),.24)*.73;":""}
  `,5),_&&ft(new p.PlaneGeometry(1,1),1,`
      vec3 center=travel(0.);
      float load=(clock-start)/norm-.009*seq;
      float open=smoothstep(.0,.118,load)*(1.-smoothstep(.192,.416,dt));
      float radius=(1.34+.033*sin(clock*4.+seq))*unit*open;
      vec4 mv=modelViewMatrix*vec4(center,1.);
      mv.xy+=position.xy*2.*radius*length(modelViewMatrix[0].xyz);
      vis=open;
      gl_Position=projectionMatrix*mv;
    `,`
      float a=atan(p.y,p.x+.0001);
      float u=a/tau+.5;
      float s0=clock*1.31+vState.w*7.;
      vec2 m=vec2(cos(a+s0),sin(a+s0));
      float vort=cloud(m*4.+d*4.5+s0*.72);
      float volume=cloud(m*9.1+s0*1.62+vort*1.47+d*14.);
      float edge=d-.69+.042*(vort-.51);
      float field=1.-smoothstep(.54,.727,d);
      float rim=exp(-abs(edge)*93.);
      float flare=exp(-abs(edge)*13.);
      float rail=exp(-abs(d-.56)*145.)+exp(-abs(d-.77)*162.);
      float ticks=step(.84,fract(u*84.+s0*.74))*smoothstep(.57,.61,d)*(1.-smoothstep(.64,.67,d));
      float tooth=abs(fract(u*12.+s0*.13)-.5);
      float diamond=exp(-abs(.26*tooth+abs(d-.766)-.069)*133.);
      float swirl=exp(-abs(volume-.53)*18.)*field*smoothstep(.29,.64,d);
      float glyph=ticks*.34+rail*.45+.69*diamond;
      float heat0=rim+flare*vort*.87+glyph+swirl*.38;
      col=mix(vec3(.011,.003,.001),c0*.27,volume)+heat(.14+heat0)*heat0;
      alpha=sat(.87*field+flare*.55+glyph+.86*rim);
      ${O?`
        float rays=abs(fract(u*8.+s0*.16)-.5);
        float prism=step(abs(d-.83+.33*rays),.041);
        float edgeInk=step(abs(d-.57),.048);
        alpha=step(d,.612)+prism;
        col=heat(.068+prism*.76+edgeInk*.72+.11*step(.25,fract(6.*d+s0)));
      `:it?`
        float brush=grain(vec2(u*19.,d*48.+s0))*.59+vort*.41;
        float sweep=step(abs(d-.64),.034+.18*brush);
        alpha=.74*field+.83*sweep;
        col=heat(.18+.19*vort+sweep*(.29+brush*.59));
      `:ct?`
        alpha=sat(.21*field+.71*flare+.42*swirl);
        col=heat(.21+.21*vort+.36*swirl+.47*flare);
      `:""}
    `,1);let St=O||ct?2:it?4:Math.max(3,Math.round(4*E));ft(new p.PlaneGeometry(1,1,t.lod>=2?28:M?86:46,1),St,`
    float knot=uv.x;
    float previous=(dt-.184)/.515-knot*${O?".43":ct?".34":it?".632":".52"};
    float z=progress(previous);
    vec3 loc=travel(z),dir=forward(z);
    ${u?"loc-=dir*unit*(.42+.96*smoothstep(.15,.83,z))*(1.-smoothstep(.62,.724,dt));":""}
    float rad=order0>0.?(.14+.09*hash(order0+seq)):.0;
    float theta=tau*order0/${St}.+clock*5.+knot*10.+variant;
    float reach=sin(knot*3.141592);
    vec3 offs=vec3(.04*sin(theta*1.23),cos(theta),sin(theta));
    if(variant==17.){
      float branch=mod(order0,2.)*2.-1.;
      float fracture=hash(floor(knot*27.)+floor(clock*19.)+seq)-.5;
      loc.yz+=vec2(branch,.66*cos(theta))*reach*(.32+.22*fracture);
    }else if(variant==26.||variant==14.){
      loc.y-=reach*(.47+.28*sin(theta+seq));
      loc.z+=reach*sin(theta*.51)*.39;
    }else if(variant==12.||variant==20.||variant==29.){
      loc.yz+=unit*reach*offs.yz*(.22+.12*sin(21.*knot+seed));
    }else if(variant==0.||variant==1.){
      loc.y+=reach*(.14+.26*hash(floor(19.*knot)+seq+order0));
    }
    loc+=rad*unit*reach*offs*(.93+.26*chaos*sin(knot*14.-clock*4.));
    loc.xz+=wind*.068*knot*knot;
    loc.y+=knot*knot*.33*chaos*sin(4.5*clock+seq);
    ${T?"loc+=reach*(hash(floor(knot*33.)+seq+floor(clock*13.))-.5)*vec3(.14,.29,.2);":""}
    vec4 mv=modelViewMatrix*vec4(loc,1.);
    vec2 side=(modelViewMatrix*vec4(dir,.0)).yx*vec2(-1.,1.);
    side/=max(.001,length(side));
    float size=unit*(order0<.5?${C?".172":".331"}:.061)*(1.-knot*.93);
    ${u?"size*=.66;":""}
    if(variant==17.)size*=1.68;
    if(variant==0.||variant==1.)size*=2.38*(.81+.38*sin(theta));
    if(variant==14.||variant==26.)size*=1.8;
    ${_?"size*=1.55;":""}
    ${it?"size*=1.53;":O?"size*=1.32;":ct?"size*=.76;":""}
    mv.xy+=side*(uv.y*2.-1.)*size*length(modelViewMatrix[0].xyz);
    vis=smoothstep(-.02,.054,previous)*(1.-smoothstep(.95,1.05,previous))
      *(1.-smoothstep(.684,.91,dt))*(1.-smoothstep(.33,1.,knot));
    ${u?"vis*=.63;":""}
    vState.w=order0;
    gl_Position=projectionMatrix*mv;
  `,`
    float f=coord.x;
    float q=abs(p.y);
    float flame=exp(-q*6.);
    ${H?`
      float scroll=cloud(vec2(f*6.41-clock*3.7,p.y*2.7+variant));
      float eddy=cloud(vec2(f*12.7-clock*4.1,p.y*6.3+scroll*2.21*chaos));
      float dist=abs(p.y+.48*(scroll-.5)*chaos);
      float tip=exp(-dist*26.);
      float trail=exp(-dist*(3.+1.86*f));
      float incandescence=smoothstep(.21,.76,eddy)*(1.-smoothstep(.11,.96,q));
      float vein=exp(-abs(eddy-.53)*24.)*trail;
      float core=.53*trail+.42*vein+.39*tip+.51*incandescence;
      col=heat(core+.21+tip*.61);
      alpha=(core+.19*trail+tip*.69)*(.88+.21*scroll);
      if(vState.w>.5)alpha*=.61;
      if(variant==17.){
        float prong=exp(-19.*abs(dist-.31));
        col=mix(c1,c2,sat(prong+tip));alpha=(prong*.94+tip+trail*.22)*(.63+.77*scroll);
      }else if(variant==14.||variant==26.){
        col=mix(c0*.22,c1,smoothstep(.12,.87,dist));
        col+=c2*exp(-abs(dist-.58)*19.);
        alpha=(1.-smoothstep(.48,.97,dist))*smoothstep(.12,.56,eddy);
      }else if(variant==0.||variant==1.){
        col=mix(c0*.38,c1*1.32,scroll)+c2*pow(max(0.,eddy),4.);
        alpha*=.4+1.3*smoothstep(.29,.64,eddy);
      }
    `:it?`
      float plumes=grain(vec2(f*6.6-clock*2.21,p.y*18.+variant));
      float brush=abs(p.y+(grain(vec2(f*6.-clock,p.y*.31))-.5)*.49);
      float dry=step(brush,.53+.4*plumes);
      float hot=smoothstep(.32,.68,plumes)*dry;
      col=heat(.23+.61*hot+.39*flame+.25*coord.y);
      alpha=dry*(.23+.6*plumes)+flame*.16;
    `:O?`
      float line=step(q,.74);
      col=heat(.21+.41*step(q,.49)+.39*step(q,.16));
      alpha=line;
    `:`
      float s=cloud(vec2(f*7.-clock,p.y*2.4));
      alpha=pow(max(0.,1.-q),1.41)*s*.86;
      col=heat(.46+flame*.31+.21*s);
    `}
  `,3),ft(new p.PlaneGeometry(1,1),3,`
    vec3 pos=travel(order0<.5?0.:order0<1.5?phase:1.);
    float radius=order0<.5?.71+charge:order0<1.5?.86:1.04+impact*1.95;
    radius*=unit*${ct?".71":O?".64":"1."};
    vis=order0<.5?charge:order0<1.5?life*.71:step(.699,dt)*pow(1.-impact,2.1);
    ${w?"if(endData.w>.5&&order0>1.5)vis=0.;":""}
    vec4 mv=modelViewMatrix*vec4(pos,1.);
    mv.xy+=position.xy*2.*radius*length(modelViewMatrix[0].xyz);
    ${P?"if(order0>1.5)vis*=.54;":""}
    vState.x=order0;
    gl_Position=projectionMatrix*mv;
  `,`
    float halo=pow(max(.0,1.-d),3.);
    float rim=exp(-abs(d-.56)*135.);
    float flare=exp(-abs(p.y)*93.-abs(p.x)*4.);
    float spark=exp(-abs(p.x)*94.-abs(p.y)*7.);
    float pulse=exp(-d*11.);
    float contact=step(1.5,vState.x);
    float castPulse=1.-step(.5,vState.x);
    ${O?`
      float flash=step(abs(p.x*p.y)*12.+d,.65);
      alpha=.17*halo+flash*.72+step(abs(d-.55),.026)*(contact+castPulse);
      col=heat(.87);
    `:`
      float a=atan(p.y,p.x+.00001);
      float rays=pow(grain(vec2(67.*sin(a),71.*cos(a))),5.)*contact*halo;
      float seal=rim*(.57+.39*sin(a*29.+clock*8.))*castPulse;
      alpha=(pulse*.89+halo*.37+seal*.62+rays+(.51*flare+.19*spark)*(castPulse+contact))*(1.-smoothstep(.86,1.,d));
      col=heat(.47+pulse*.78+.31*flare+.48*seal+.15*halo);
    `}
  `,4,!O),ft(new p.PlaneGeometry(1,1),1,`
    vec3 center=travel(1.);
    float rad=unit*(.06+sqrt(impact)*1.61);
    vec4 mv=modelViewMatrix*vec4(center,1.);
    if(actorTarget.w<.5&&(${w?"false":"formation>2.5&&formation<3.5||formation>.5&&formation<1.5"})){
      center.y=.088;
      center.xz+=position.xy*rad*2.;
      mv=modelViewMatrix*vec4(center,1.);
    }else{
      mv.xy+=position.xy*rad*2.*length(modelViewMatrix[0].xyz);
    }
    vis=smoothstep(.0,.08,impact)*(1.-smoothstep(.28,1.,impact));
    ${P?"vis*=.25;":""}
    gl_Position=projectionMatrix*mv;
  `,`
    float grain1=${M?"cloud(p*7.+variant+clock*.7)":"grain(p*6.+clock)"};
    float off=abs(d-.77+(grain1-.5)*${O?".012":".187"});
    float light=exp(-off*29.);
    col=heat(.29+.81*light+.31*grain1);
    alpha=${O?"step(off,.04)":"(.62*light+smoothstep(.39,.73,grain1)*.34)*(1.-smoothstep(.71,.95,d))"};
  `,4);let qt=Math.max(12,Math.round((H?126:it?64:ct?76:32)*E*Math.min(1,13/v.length)));ft(new p.PlaneGeometry(1,1),qt,`
    float k=seq*211.+order0;
    float a=hash(k+17.);
    float b=hash(k+7.);
    float c=hash(k+2.);
    float d=hash(k+47.);
    float yaw=tau*a;
    vec3 axis=normalize(vec3(cos(yaw),2.*b-1.,sin(yaw)));
    vec3 source;
    vec3 velocity;
    float size=.028+.044*pow(c,2.);
    if(order0<${(qt*.36).toFixed(2)}){
      float f=impact;
      velocity=axis*(.84+2.35*d);
      velocity.y+=.91;
      source=travel(1.)+unit*f*velocity;
      source.y-=unit*f*f*.98;
      source.xz+=.057*f*f*wind;
      vis=step(.699,dt)*(1.-smoothstep(.0,.97,f));
      ${w?"if(endData.w>.5)vis=0.;":""}
      size*=1.33;
    }else if(order0<${(qt*.5).toFixed(2)}){
      float f=sat((.227-dt)*4.);
      source=travel(0.)+unit*axis*f*(.4+1.23*d);
      velocity=-axis;
      vis=charge;
    }else{
      float trailAge=(.061+.43*a);
      float past=(dt-.184)/.515-trailAge;
      float prior=progress(past);
      source=travel(prior);
      velocity=source-travel(prior+.01);
      velocity=normalize(velocity+axis*.02);
      source+=unit*axis*(.09+trailAge*(.42+.7*d));
      source.xz+=.18*wind*trailAge;
      source.y+=trailAge*(1.27*d-.36);
      vis=smoothstep(-.025,.068,past)*(1.-smoothstep(.95,1.07,past))*(1.-smoothstep(.67,.92,dt));
      vis*=1.-trailAge*1.48;
    }
    vec4 mv=modelViewMatrix*vec4(source,1.);
    vec2 heading=(modelViewMatrix*vec4(velocity,0.)).xy;
    heading/=max(.01,length(heading));
    vec2 side=vec2(-heading.y,heading.x);
    float elongate=${O?"1.":it?"1.25+d*2.3":"1.+d*d*3.61"};
    mv.xy+=(position.x*side+position.y*heading*elongate)*size*unit*length(modelViewMatrix[0].xyz)*${O?"1.63":"1."};
    vState.x=c;
    gl_Position=projectionMatrix*mv;
  `,`
    float core=${O?"step(abs(p.x)+abs(p.y),.82)":"exp(-4.51*p.x*p.x-3.1*p.y*p.y)"};
    alpha=core*1.19;
    col=heat(.51+.36*vState.x+.5*core);
  `,7,!O),Wt(ft,t,{guard:P,gates:_});let Ht=["fan","line","helix","rain","swarm","orbit"];return(W,Y=0,c=0)=>{let D=Math.max(1,Math.min(vt,Math.round(t.count||1))),Q=Math.max(.16,t.duration||3),tt=Math.min(.25,Math.max(0,t.interval||0));U?.(W),g.number.value=D,g.gap.value=tt,g.clock.value=W,g.duration.value=Q,g.formation.value=Math.max(0,Ht.indexOf(t.pattern)),g.wind.value.set(Y,c);for(let[o,e]of Pt)o.visible=W>=0&&W<Q&&(!o.userData.afterContact||W>=v[0].hit),o.geometry.instanceCount=D*e}}export{ye as volley};
