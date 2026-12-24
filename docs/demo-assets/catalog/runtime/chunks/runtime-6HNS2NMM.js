/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{b as O}from"./chunk-CKBNM3XB.js";import{e as j}from"./chunk-EBVVJZJG.js";import{n as V}from"./chunk-WCF6RCN4.js";import{g as G,h as S}from"./chunk-K76UQU77.js";import"./chunk-RRLCB7T7.js";import*as e from"three";function R(C,s){let W="spark slash wings field stalk fan leaves feathers spiral crash lake arc mirrors drops cage orbit bloom flare wound ribbon claws cracks dash zigzag stars eye glyphs chains ash stalagmites shards fist wave blast storm braid column forks wall circle threads mist lance arrows ink sword sparks reverberate twin crossing fish rain clock".split(" "),$=[.03,.22,.115,.028,.075,.09,.04,.055,.091,.073,.028,.11,.081,.035,.057,.037,.119,.034,.1,.152,.147,.025,.06,.044,.033,.059,.046,.048,.045,.147,.046,.113,.119,.044,.038,.051,.056,.037,.088,.034,.022,.18,.091,.073,.101,.12,.028,.054,.04,.15,.101,.032,.044],E=[13,3,14,24,11,14,28,21,5,21,5,4,8,31,9,7,12,22,6,4,5,12,20,7,24,5,9,8,24,17,27,6,7,25,11,6,8,12,14,4,22,13,5,11,8,3,24,5,2,4,6,19,12],U=O(s),u=Math.max(0,Math.min(3,s.lod|0)),v=[94,68,46,29][u],H={wings:.29,fan:.21,feathers:.18,mirrors:.47,orbit:.127,glyphs:.105,chains:.143,stalk:.132,leaves:.093,threads:.056,ink:.193,stalagmites:.239,lance:.203,twin:.12,clock:.13,claws:.23,ribbon:.27,slash:.32,braid:.133,bloom:.28,storm:.083,wall:.136,sword:.26,arc:.198},k=[],z=[],g=[],D={fist:.6,crash:.15,cracks:.16,blast:.13,reverberate:.16,stalagmites:.19,storm:.19,wave:.36},q=s.density??1,J=s.sequence.includes("mirrors"),f=new e.InstancedBufferGeometry,P=[],B=[],x=[],M=[],r=["cinematic","natural","stylized","toon"].indexOf(s.style),d=s.seed??s.id,c=()=>(d=j(d)>>>0)/4294967296;for(let a=0;a<=v;a++)if(P.push(a/v,-1,0,a/v,1,0),a<v){let t=a*2;B.push(t,t+1,t+2,t+2,t+1,t+3)}for(let{start:a,span:t,shape:n}of U){let i=W.indexOf(n);if(i===-1)throw Error("Unknown stroke in "+s.id);d=((s.seed??s.id)^Math.imul(i+71,2654435761))>>>0;let h=Math.max(2,Math.round(E[i]*Math.min(1.31,.61+.39*q))),b=H[n]??$[i]*1.51,Y=n==="mirrors"||n==="chains"||n==="glyphs",Z=Math.round((r===3?72:r===2?195:452)*q),ee=Math.max(2,Math.ceil(Z/h)),ae=u<2&&r!==3?3:2;for(let o=0;o<h;o++){let A=c();for(let p=0;p<ae;p++)x.push(i,a,o/h,o),M.push(b*(r===3?1.19:r===1?.85:1),A,p,t);let se=d;for(let p=0;p<ee;p++){let F=c(),te=c(),ie=c(),ne=c(),I=F<.105?1:F<.163?2:0;z.push(i,a,o/h,o),k.push(b,A,I,t),g.push(te,ie,ne,I)}!o&&D[n]!==void 0&&(z.push(i,a,0,0),k.push(b,.5,3,t),g.push(.5,D[n],c(),3)),d=se,u<2&&r!==3&&!Y&&i!==41&&i!==3&&(x.push(i,a,o/h,o),M.push(b,A,3,t))}}f.setIndex(B),f.setAttribute("position",new e.Float32BufferAttribute(P,3)),f.setAttribute("params",new e.InstancedBufferAttribute(new Float32Array(x),4)),f.setAttribute("weights",new e.InstancedBufferAttribute(new Float32Array(M),4)),f.instanceCount=x.length/4;let l=a=>({value:a}),[K,L,N]=s.colors.map(a=>l(new e.Color(a))),m={phase:l(0),time:l(0),amp:l(s.turbulence??1),wind:l(new e.Vector2),ink:K,mid:L,high:N,style:l(r),offset:l((Math.imul((s.seed??s.id)>>>0,2654435761)>>>0)/4294967296*6.28)},_=`
    uniform float phase, time, amp, style, offset;
    uniform vec2 wind;
    attribute vec4 params,weights;
    varying vec4 fx;varying float nonce,halo;varying vec3 signature;
    const float tau=6.28318530718;
    vec2 polar(float a){return vec2(cos(a),sin(a));}
    vec3 trace(float u,float v){
      float a=tau*params.z,i=params.w,z=weights.y,s=mod(i,2.)<.5?-1.:1.;
      float e=1.-pow(max(0.,1.-v),2.6),f=2.*u-1.,b=u*tau,p=sin(b*.5),q=sin(tau*.5*v);
      float spin=a+v*3.4+offset;
      vec2 dir=polar(a+offset);
      vec3 center=vec3(0.,2.27,0.);
      int n=int(params.x+.2);
      vec3 pos;
      if(n==0||n==17||n==24||n==33||n==46){
        float dist=(n==0?(1.-e):e)*(1.+z*2.9)*(1.-u*.81);
        if(n==17)dist*=1.24;
        if(n==24)dist*=.63+.27*sin(a*5.);
        pos=center+vec3(dir*dist,dist*(z-.5));
      }else if(n==1||n==20||n==49||n==22||n==45){
        float sl=n==49?s:n==20?-.47:n==22?.11:1.;
        float gain=n==45?.66:1.;
        float x=(u-1.)*5.4+e*6.5-1.6;
        pos=center+vec3(x*gain,sl*x*.59+(z-.5)*(n==22?4.:1.3)+p*(n==20?1.25:.6),1.-p*1.6+s*.27);
      }else if(n==2||n==5||n==7){
        float arc=.32+params.z*1.22;
        float len=(2.65+z*1.12)*u*e;
        pos=center+vec3(s*len*cos(arc-.38+v*.54),len*sin(arc-.38)+p*(.52+sin(v*tau)*.42),z+p*.48);
        if(n==2||n==5){
          float rank=abs(2.*params.z-1.);
          pos.y+=p*(.52+.33*cos(5.2*params.z+v*2.7))-.44*rank;
          pos.x+=s*.51*p*e;
          pos.z+=s*.67*sin(arc*2.7+u*2.8);
        }
        if(n==2){
          float rank=params.z;
          float span=.89+.11*sin(v*4.2);
          float chord=1.84+1.6*rank;
          float lift=rank*3.47-1.11;
          pos=vec3(s*(.19+u*chord)*e,1.81+u*lift*span+sin(2.94*u)*(.61+rank),.31+.83*cos(a*.8)+.93*sin(3.77*u));
          pos.x+=s*.67*p*rank;
          pos.y+=.36*p*cos(4.7*v+a*.22)+.13*rank;
        }
        if(n==5)pos.y+=u*1.1-.65;
        if(n==7)pos.y+=1.55-v*3.4;
      }else if(n==3||n==4||n==29||n==36||n==38){
        float rad=(n==36?.45:2.31)*(.4+.56*z);
        float len=u*e*(2.+z*3.3);
        float ang=a+(n==4?u*1.9:n==36?5.*u-v*4.:.0);
        pos=vec3(rad*cos(ang),len,rad*sin(ang));
        if(n==38){pos.x=f*3.5;pos.z+=.57*sin(f*2.4+spin);}
        if(n==4)pos.x+=.23*p*sin(u*4.+spin);
        if(n==29)pos.xz*=1.1-.46*u;
        if(n==3)pos.y=5.*v*(.4+z*.66)+u*.62;
      }else if(n==6||n==13||n==28||n==30||n==41||n==51){
        float fall=n==6||n==13||n==51?1.:0.;
        float rad=1.1+z*2.4;
        pos=vec3(rad*cos(a+.58*v)+f*.18,fall>.0?5.4*(1.-v)+z*1.4:e*(1.+z*3.7),rad*sin(a+.58*v));
        pos.xy+=vec2(sin(time+a)*.48,f*(n==51?.71:.13));
        if(n==30)pos.y=4.5*v*(1.-v)*(1.+z*2.7)+.31*f;
      }else if(n==8||n==19||n==35||n==50){
        float angle=u*tau*(n==8?1.5:n==35?1.95:.73)+spin;
        float rad=(n==8?.35+u*1.88:n==35?.72:1.55)*(.48+.62*e);
        pos=vec3(cos(angle)*rad,.23+u*(2.9+z*2.4),sin(angle)*rad);
        if(n==19||n==50)pos=vec3(f*3.4,2.4+1.24*sin(angle),rad*cos(angle)+f);
      }else if(n==9||n==10||n==21||n==39||n==47){
        float radius=n==21||n==9?3.7*e*u:.55+2.35*e+z*.54;
        float ang=n==21||n==9?a:b+spin;
        pos=vec3(cos(ang)*radius,.06+.21*params.z,sin(ang)*radius);
        if(n==47)pos.y=1.4+u*.44+.43*s;
        if(n==21)pos.xz+=.098*vec2(sin(u*61.+i),cos(42.*u-i));
        if(n==9)pos.y+=q*2.7*z*u;
      }else if(n==11||n==15||n==25||n==31||n==48){
        float angle=b+spin;
        float rad=.5+e*(.5+z*1.27);
        pos=center+vec3(polar(angle)*rad,sin(b)*s);
        if(n==11)pos=center+vec3(polar(a+e*4.+u*3.86)*2.34,sin(u*3.14));
        if(n==15){
          float lens=b+spin;
          pos=vec3(2.84*cos(lens),2.34+.63*s+1.11*sin(lens+.41*a),1.87*sin(lens))*(.63+.37*e);
          pos.y+=.36*p*cos(3.*b+a);
        }
        if(n==25)pos.y=2.31+(pos.y-2.27)*.42;
        if(n==31){
          float punch=smoothstep(.04,.60,v);
          float edge=pow(.5+.5*cos(5.*b+spin),4.);
          float width=rad*(.51+.48*punch)+edge*.18;
          pos=center+vec3(polar(angle)*width,4.6*punch-3.+.54*cos(3.*b));
          pos.x+=(1.-punch)*1.13;
        }
        if(n==48){pos.x+=s*(1.-v)*2.;pos.y+=s*.72;}
      }else if(n==12||n==14||n==26||n==52){
        float rad=n==14?1.93:n==12?2.45:1.68;
        vec2 d=polar(spin);
        pos=center+vec3(d*rad,.23*dir.y);
        if(n==14)pos=vec3(rad*cos(a),u*4.74,rad*sin(a));
        if(n==12){
          pos.y=center.y+d.y*1.31;
          pos+=vec3(f*(.19+.23*d.y),f*1.13,d.x+f*.37*s);
          pos.x*=.87+.09*cos(v*3.1+a);
        }
        if(n==26){
          vec2 vertex=polar(floor(6.*u)*tau/6.);
          vec2 nextVertex=polar((floor(6.*u)+1.)*tau/6.);
          pos.xy+=mix(vertex,nextVertex,fract(6.*u))*(.35+.3*e);
          pos.z+=.8*sin(a+v*2.1);
        }
        if(n==52)pos.xy=center.xy+d*mix(1.63,2.1,u);
      }else if(n==16){
        float rad=p*(.6+1.65*e);
        pos=center+vec3(cos(spin)*rad,1.3*f+1.3*v,sin(spin)*rad);
      }else if(n==18||n==23||n==37||n==40||n==44){
        vec2 xy=mix(dir,polar(a*2.41-offset),u)*2.37;
        if(n==23||n==37)xy=vec2(.8*dir.x+(.14+z*.31)*sin(floor(u*14.)*27.+a+floor(v*9.)),2.51*f);
        if(n==44||n==18)xy=vec2(f*3.,1.18*sin(u*4.09+spin));
        pos=center+vec3(xy,z-.5);
      }else if(n==27||n==32||n==34){
        pos=vec3(3.55*f,2.36+1.22*sin(b+spin),2.*sin(spin));
        if(n==27){
          pos=vec3(f*3.49,2.38+1.31*sin(spin)+f*(.81*cos(spin)+.62*s),1.24*cos(spin)+p*s);
          pos.y-=p*(.81-.44*e);
        }
        if(n==34)pos.xz=polar(b+spin)*(.51+u*1.84);
      }else{
        pos=vec3(f*3.8,2.4+dir.y*(1.-v)*2.,dir.x);
        if(n==42){
          float t0=3.56*f;
          pos=vec3(t0,2.31+.64*t0+.33*sin(b+spin)*(1.-v),.84*sin(spin)+f*.51);
          pos.xy+=polar(spin+u*5.)*(1.-e)*1.32;
          ${J?`
            float unfolding=smoothstep(0.,.49,v);
            float slope=1.11-abs(fract(.87*u+.3)-.5)*5.7;
            pos=vec3(3.51*f,2.52+slope+.16*cos(spin)+.11*f*s,.66*sin(spin)+.63*u);
            pos.x*=.13+.87*unfolding;
          `:""}
        }
        if(n==43)pos=vec3(dir.x*(1.-v)*3.,2.1+dir.y*(1.-v)*2.,5.*v-3.-u*2.);
      }
      pos.xz+=wind*(.067*v*v+.013*p);
      if(n!=12)pos.y+=.036*amp*sin(13.*u+spin*2.)*s;
      return pos;
    }`,Q=V({transparent:!0,side:e.DoubleSide,depthWrite:!1,forceSinglePass:!0,uniforms:m,vertexChunks:["sat"],fragmentChunks:["hash21_d"],vertex:_+`
    void main(){
      float age=(phase-params.y-weights.y*.044)/weights.w;
      float t=sat(age),u=position.x;
      float amp0=smoothstep(.0,.13,t)*(1.-smoothstep(.59,1.,t));
      if(age<=.0||age>=1.){fx=vec4(0.);nonce=halo=0.;gl_Position=vec4(3.,3.,3.,1.);return;}
      float layer=weights.z;
      float echo=step(2.5,layer);
      t=max(0.,t-echo*(.061+.07*weights.y));
      vec3 centre=trace(u,t);
      vec4 mv=modelViewMatrix*vec4(centre,1.);
      vec2 path=(modelViewMatrix*vec4(trace(u+.003,t)-trace(u-.003,t),0.)).xy;
      vec2 n=normalize(vec2(-path.y,path.x)+vec2(.000001));
      float taper=pow(max(0.,sin(u*3.14159265)),.68);
      int kind=int(params.x+.2);
      float width=weights.x*(layer<.5?1.41:layer<1.5?.107:layer<2.5?3.37:.46);
      if(kind==27)taper=pow(max(0.,sin(u*3.14159265)),.19);
      if(kind==12)taper=min(1.,.51+4.7*min(u,1.-u));
      if(kind==2||kind==5||kind==7)taper*=.85+.52*u;
      if(layer>1.5&&kind==12)width*=.66;
      float drift=sin(14.*u+weights.y*17.-time*2.7)*.115;
      float shift=layer==1.?weights.x*(.24+drift):0.;
      if(layer==1.&&(kind==12||kind==27||kind==26))width=0.;
      shift+=echo*weights.x*(.8+1.6*weights.y+sin(7.*u+time*3.)*.43);
      float depth=(modelViewMatrix*vec4(centre-vec3(0.,2.27,0.),0.)).z/max(.001,length(modelViewMatrix[0].xyz));
      signature=vec3(params.x,clamp(.53+.15*depth,0.,1.),params.z);
      mv.xy+=n*(position.y*width+shift)*taper*sqrt(amp0)*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*mv;
      fx=vec4(u,position.y,amp0,t);nonce=weights.y;halo=weights.z;
    }`,fragment:`
      uniform vec3 ink,mid,high; uniform float style,time;
      varying vec4 fx;varying float nonce,halo;varying vec3 signature;
      float warp(vec2 p){
        vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
          mix(hash(i+vec2(.0,1.)),hash(i+1.),f.x),f.y);
      }
      void main(){
        float u=fx.x,y=fx.y,x=abs(y);
        float age=fx.w;
        int kind=int(signature.x+.2);
        float depth=signature.y;
        float a=fx.z*(1.-smoothstep(.65,1.,x));
        float aa=clamp(fwidth(y),.009,.61);
        float flow=u*7.4-time*2.1+nonce*13.;
        float glimmer=.5+.5*cos(flow*3.1+1.84*u);
        vec3 c=mid;
        if(halo>2.5){
          float grain=warp(vec2(flow*1.23,y*4.+nonce*5.));
          a*=smoothstep(.24,.76,grain)*(.29+.41*glimmer);
          c=mix(mid,high,.31+.34*grain);
        }else if(halo>1.5){
          float vapor=warp(vec2(flow*.71,y*2.7+nonce*13.));
          a*=exp(-4.83*x*x)*(.12+.14*vapor+.11*glimmer);
          c=mix(mid,high,.15*vapor)*1.3;
        }else if(halo>.5){
          c=high*(1.68+glimmer*.98);a*=.88;
        }else{
          float grain=warp(vec2(flow,y*4.3+nonce*71.));
          ${u<2?"grain=.67*grain+.33*warp(vec2(flow*1.8-2.*age,y*15.+grain));":""}
          float z=y+.25*(grain-.5)+.086*sin(flow);
          float strands=.5+.5*sin(z*31.+4.67*grain-u*8.);
          float edge=1.-smoothstep(.021,.055+aa,abs(z-.58));
          float ripples=smoothstep(.72,.93,strands)*.083/(.083+aa);
          c=mix(ink,mid,smoothstep(-.86,.42,z+.25*grain));
          c*=.77+.39*glimmer+.29*grain;
          c+=high*(.59*edge+.27*ripples)*smoothstep(.17,.61,grain);
          float wash=warp(vec2(flow*.67,nonce*8.+y*4.));
          float fringe=1.-smoothstep(.52,.98,abs(z)+.39*(wash-.47));
          float stria=exp(-abs(.51-z-.26*wash)*14.);
          c+=high*(.32*stria+.077*wash)+mid*grain*.28;
          a*=.26+.51*fringe+.22*grain+.18*ripples;
          if(kind==2||kind==5||kind==7||kind==16){
            // Fine vanes curve away from the luminous feather shaft.
            float barbs=.5+.5*cos(u*101.-x*5.6+grain*1.2);
            float rachis=exp(-abs(y+.12*sin(5.*u))*24.);
            c=mix(mid*.71,high,.47*barbs+.62*rachis+.14*grain);
            a*=.47+.42*barbs+.28*rachis;
          }
          if(kind==29){
            // Refractive facets, with narrow bands along the fracture planes.
            float split=y+.24*cos(u*6.+nonce*9.);
            float plate=.5+.5*sin(u*11.+10.*nonce+split*.9+time*2.7);
            float side=step(0.,split)*.43+.32*plate;
            float rim=exp(-abs(x-.77)*31.)+exp(-abs(split)*22.);
            c=mix(ink,mid,side)+high*(.15+.39*plate*side+rim);
            a=fx.z*(1.-smoothstep(.76,.88+aa,x))*(.46+.33*plate+.36*rim);
          }
          if(kind==12){
            // A bevel and a reflected horizon are etched into each prism.
            float mask=max(x,abs(2.*u-1.));
            float facet=abs(y*.29+u-.66);
            float band=1.-smoothstep(.0,.13,facet);
            float rim=exp(-abs(mask-.88)*37.)+.73*exp(-abs(mask-.76)*47.);
            float crease=exp(-abs(x+.93*abs(2.*u-1.)-.67)*41.);
            float reflection=.5+.5*cos(22.*u+3.3*y+nonce*8.+time*1.79);
            float silver=pow(reflection,5.)*smoothstep(.13,.41,grain);
            float shadow=step(.24,facet);
            c=mix(ink,mid,.13+.38*shadow+.26*silver);
            c+=high*(1.63*rim+.27*crease+.74*band+.36*silver);
            a=fx.z*(1.-smoothstep(.9,1.,mask))*(.54+.33*shadow+.41*rim);
          }
          if(kind==27){
            float along=u*14.-age*2.1;
            float local=fract(along)-.5;
            float thick=mix(.37,.73,mod(floor(along),2.));
            float link=abs(length(vec2(local*1.95,y/thick))-.77);
            float bevel=1.-smoothstep(.061,.29+aa,link);
            float polished=pow(.5+.5*cos(y*5.+local*2.+time*3.7),3.);
            vec3 alloy=mix(mid,high,.18+.66*polished+.13*glimmer);
            c=alloy*(.58+.49*bevel)+vec3(1.,.92,.71)*polished*bevel*.71;
            a=fx.z*max(.08,bevel);
          }
          if(kind==26||kind==52){
            float rune=1.-smoothstep(.02,.19+aa,abs(fract(u*12.)-.5));
            c+=high*(.48*rune+.31*glimmer);
            float stroke=exp(-abs(x-.69)*14.)+.23*exp(-abs(y)*18.);
            c+=vec3(1.,.81,.69)*stroke*.61;
          }
          if(kind==20||kind==1||kind==45||kind==42){
            float blade=exp(-abs(z+.11)*7.);
            c+=high*blade*(.47+glimmer*.88);
            a*=.53+.47*smoothstep(.03,.31,grain)+.27*blade;
          }
          if(style==3.){c=mix(mid,ink,smoothstep(.53,.53+aa,x));a=fx.z*(1.-smoothstep(.81,.81+aa,x));}
          if(style==2.)c=mix(c,floor(6.*c+.5)/6.,.58);
        }
        if(style==1.)a*=.68;
        c*=.77+.39*depth;
        a=clamp(a*(.78+.37*depth),0.,1.);
        gl_FragColor=vec4(c,a);
      }`}),y=new e.Mesh(f,Q);y.frustumCulled=!1,y.renderOrder=9,y.name="Gesture · painted strokes",C.add(y);let T=new e.InstancedBufferGeometry().copy(new e.PlaneGeometry(2,2));for(let[a,t]of[["params",z],["weights",k],["spread",g]])T.setAttribute(a,new e.InstancedBufferAttribute(new Float32Array(t),4));T.instanceCount=g.length/4;let X=V({uniforms:m,transparent:!0,blending:e.AdditiveBlending,depthWrite:!1,forceSinglePass:!0,side:e.DoubleSide,vertexChunks:["sat"],vertex:_+`
      attribute vec4 spread;
      varying vec4 plume,air;
      void main(){
        float t=(phase-params.y-.044*weights.y)/weights.w;
        float a=spread.x,b=spread.y,c=spread.z;
        int kind=int(params.x+.2);
        float age=(t-.54*c)*1.93;
        if(spread.w==3.)age=(t-b)*1.8;
        if(age<0.||age>=1.||t>=1.){
          gl_Position=vec4(2.,2.,2.,1.);plume=air=vec4(0.);return;
        }
        float life=smoothstep(.0,.075,age)*(1.-smoothstep(.32,1.,age))*(1.-smoothstep(.72,1.,t));
        vec2 uv=position.xy;
        float depth=length(modelViewMatrix[0].xyz);
        if(spread.w==3.){
          float radius=.17+3.99*(1.-pow(1.-age,2.3));
          vec3 pos=vec3(uv.x*radius,.054,uv.y*radius);
          pos.xz+=wind*.035*age;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
        }else{
          float age0=max(0.,t-age*.68);
          vec3 p=trace(a,age0);
          vec3 delta=trace(a,min(1.,age0+.012))-p;
          float angle=tau*b+time*.046;
          vec3 gas=vec3(cos(angle),sin(angle),sin(c*41.));
          vec3 vel=delta/max(.15,length(delta))*.73+gas*(.17+.84*c);
          if(kind==2||kind==7||kind==5)vel.y+=.93;
          if(kind==51||kind==13||kind==30)vel.y-=.91;
          if(kind==33||kind==9)vel*=1.77;
          p+=vel*age+gas*weights.x*.86;
          p.xz+=wind*age*age*.097;
          p.y-=.93*age*age;
          p.y=max(.03,p.y);
          vec4 mv=modelViewMatrix*vec4(p,1.);
          vec2 axis=normalize((mat3(modelViewMatrix)*(vel-vec3(0.,1.86*age,0.))).xy+.00001);
          float width=.006+.026*b*b;
          vec2 size=vec2(width,width*(1.17+2.7*c));
          if(spread.w==1.)size=vec2(.17+.49*age+.21*b)*(1.+weights.x);
          if(spread.w==2.)size=vec2(.094+.14*a);
          if(style==3.)size*=1.22;
          mv.xy+=mat2(axis.y,-axis.x,axis.x,axis.y)*(uv*size)*depth;
          gl_Position=projectionMatrix*mv;
        }
        plume=vec4(uv,life,spread.w);air=vec4(a,b,c,age);
      }`,fragment:`
      uniform vec3 ink,mid,high;
      uniform float time,style;
      varying vec4 plume,air;
      float hashDust(vec2 p){
        vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float noiseDust(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hashDust(i),hashDust(i+vec2(1.,0.)),f.x),
          mix(hashDust(i+vec2(0.,1.)),hashDust(i+1.),f.x),f.y);
      }
      void main(){
        vec2 q=plume.xy;
        float d=length(q);
        if(d>1.||plume.z<.004)discard;
        float alpha=plume.z;
        vec3 color=mix(mid,high,.41+.58*air.x);
        if(plume.w>2.5){
          float n=noiseDust(q*11.+air.w);
          float rim=d-.68+.083*(n-.5);
          float crest=exp(-abs(rim)*39.)+.37*exp(-abs(rim+.16)*54.);
          float speed=sin(d*76.-time*9.+n*9.);
          alpha*=crest*(.39+.61*n)+.12*max(0.,speed)*(1.-d);
          color=mix(mid,high,crest);
        }else if(plume.w>1.5){
          float star=exp(-d*6.)+.4*exp(-44.*min(abs(q.x),abs(q.y)))*(1.-d);
          alpha*=star*pow(.5+.5*cos(time*11.+air.y*17.),2.);
          color=high*2.;
        }else if(plume.w>.5){
          vec2 uv=q*2.45+air.xy*63.+vec2(.31,-.42)*time;
          float field=noiseDust(uv);
          float curl=noiseDust(uv*2.51+field*2.1);
          alpha*=.126*pow(1.-d*d,2.)*smoothstep(.15,.83,field*.72+.28*curl);
          color=mid*.86+high*.14;
        }else{
          alpha*=1.-smoothstep(.13,.96,d);
          color*=1.68;
        }
        if(style==1.)alpha*=.67;
        if(style==3.)alpha=step(.24,alpha);
        gl_FragColor=vec4(color,alpha);
      }`}),w=new e.Mesh(T,X);return w.name="Gesture · splinters and pressure fronts",w.renderOrder=10,w.frustumCulled=!1,C.add(w),(a,t=0,n=0)=>{m.phase.value=a/s.duration,m.time.value=a,m.wind.value.set(t,n)}}var de=S({key:"gesture",kinds:[G({kind:"gesture",render:R,camera:{rig:"edge"}})]});export{de as default};
