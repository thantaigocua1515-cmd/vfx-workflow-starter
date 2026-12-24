/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as C,c as S,n as W}from"./chunk-WCF6RCN4.js";import*as t from"three";var U=`
uniform vec3 gem,metal,pearl,hitA,hitB;
uniform vec2 wind;
uniform float insignia,restore,zt,p,openWard,tear,afterglow,phaseA,phaseB,forceA,forceB,hand,seed,stylePower;
const float PI=3.14159265359, TAU=6.28318530718;
${C}
float sq(float v){return v*v;}
vec2 wheel(float a){return vec2(sin(a),cos(a));}
${S}
float noise2(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
float arch(float x){return 1.-abs(2.*x-1.);}
`,d=`
float stroke(float d,float w){
  float aa=max(.00001,.68*fwidth(d));
  return (1.-smoothstep(max(0.,w-aa),w+aa,abs(d)))*min(1.,1.37*w/aa);
}
float flare(float d,float w){return exp(-abs(d)/w);}
float ray(vec2 q,float edge){
  return min(flare(q.x,edge)*flare(q.y,edge*8.),1.)+flare(q.y,edge)*flare(q.x,edge*8.);
}
float lozenge(vec2 q,vec2 aspect){return (dot(abs(q)/aspect,vec2(1.))-1.)*min(aspect.x,aspect.y);}
float cell(vec2 q){
  const vec2 w=vec2(1.,1.7320508);
  vec2 a=mod(q+w*.5,w)-w*.5,b=mod(q,w)-w*.5;
  vec2 v=abs(dot(a,a)<dot(b,b)?a:b);
  return max(v.x,dot(v,vec2(.5,.8660254)));
}
vec3 lit(float a){return mix(metal,pearl,sat(.16+a));}
`,p=`
  #include <colorspace_fragment>
`,m=`
vec3 body(float u,float v,float panel){
  vec2 d=wheel(TAU*u);
  float lat=v*PI*.5;
  float y=.105+3.62*sin(lat);
  float radius=3.62*cos(lat);
  if(hand==1.){
    lat=PI*(v-.5);
    y=2.98+2.63*sin(lat);radius=2.63*cos(lat);
  }else if(hand==2.){
    float lancet=pow(abs(cos(u*8.*PI)),3.);
    y=.105+5.61*v;
    radius=(1.-pow(v,2.38))*(3.04-.67*v)+.19*lancet*sin(v*PI);
  }else if(hand==3.){
    float inner=step(8.,panel);
    float h=(4.64-1.42*inner)*(.97+.05*cos(11.*panel));
    float profile=pow(max(0.,sin(PI*v)),.72);
    float s=(u-.5)*2.;
    d=wheel(panel*TAU/8.+inner*.393+s*(.016+.72*profile)+v*.31);
    radius=.93+inner*.49+(.55+.97*inner)*v+(1.77-.78*inner)*sin(v*PI*.92)-.33*s*s*profile;
    y=.105+h*v-.34*s*s*profile;
  }else if(hand==4.){
    float wall=fract(u*6.+.5)-.5;
    float corner=sqrt(wall*wall+.00015);
    corner=min(corner,.49)-.013*smoothstep(.454,.50,corner);
    radius=(2.91-.58*smoothstep(.68,1.,v))/cos(corner*TAU/6.);
    y=.105+(3.87+.34*pow(wall*2.*wall*2.,3.))*v;
  }else if(hand==5.){
    float r=2.74*(1.-v);
    return vec3(r*d.x,2.93+r*d.y,.58-.56*sq(1.-v));
  }
  return vec3(d.x*radius,y,d.y*radius);
}
`,L=`
varying vec2 xy;
void main(){
  xy=position.xy;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(xy.x,.138,xy.y,1.);
}`,D=d+`
varying vec2 xy;
void main(){
  float radius=hand==0.?3.62:hand==1.?2.03:hand==2.?3.1:hand==3.?3.3:hand==4.?3.28:2.17;
  float count=hand==5.?12.:hand==4.?6.:8.;
  float r=length(xy),a=atan(xy.x,xy.y+.00001);
  float f=(a+.0001)/TAU;
  float reveal=smoothstep(-.08,.07,p*6.6-abs(f)*1.91)*smoothstep(0.,.044,p);
  float base=r-radius;
  float rim=stroke(base,.016)+.56*stroke(base+.44,.01)+.32*stroke(base+.379,.006);
  float width=TAU/count;
  float theta=width*(fract(f*count+.5)-.5);
  vec2 q=wheel(theta)*r-vec2(0.,radius-.21);
  float diamond=lozenge(q,vec2(.394,.215));
  float pillar=lozenge(q,vec2(.152,.136));
  float star=flare(length(q),.13)*(.67+.33*sin(zt*4.+cos(a)*4.3));
  float seal=stroke(diamond,.014)+.53*stroke(diamond-.056,.008)+stroke(pillar,.009)+star;
  float tick=abs(fract(f*count*14.+.5)-.5);
  float engraving=stroke(tick,.052)*(1.-smoothstep(.036,.054,abs(base+.21)))*smoothstep(.32,.54,abs(q.x));
  // Additional rotating ring of chevrons, broken into alternating groups.
  float stamps=fract(f*count*6.+zt*.093)-.5;
  float rune=stroke(base+.58-.211*abs(stamps),.009)*(1.-smoothstep(.19,.28,abs(stamps)));
  float signet=stroke(base+.673,.006)*(.52+.28*cos(count*2.*a));
  float fire=pow(.5+.5*cos(a-3.1*zt),7.)+pow(.5+.5*cos(a+2.71*zt),15.);
  float trace=pow(sat(1.-abs(base)/.71),3.)*(.46+.37*sin(5.*a-zt*4.));
  float pool=exp(-r*r*.304)*(.19+.76*forceB);
  vec3 glow=mix(gem,metal,.50)*(.29*trace+.14*flare(base,.17)+pool+.022*exp(-r*r*.03));
  glow+=lit(.63)*(rim*(.87+.31*fire)+seal*(1.06+.19*fire)+.40*engraving+.55*rune+.56*signet+2.12*star*ray(q,.018));
  float wave=stroke(base-max(phaseB,0.)*4.,.027)*forceB;
  glow+=metal*(1.53*wave+forceA*.68*trace);
  gl_FragColor=vec4(glow*stylePower,reveal*afterglow);
`+p+"}";var G=`
vec3 emblem(float u,float v,float age){
  if(insignia==803.){
    // Six contiguous kite shields, linked by a gilded belt.
    vec2 q=vec2(fract(6.*u+.5)-.5,1.71*v-.58);
    float side=abs(q.x);
    float crest=max(side-.257,max(q.y-.29+.51*side,-q.y-.419+2.89*side*side));
    float inner=abs(crest+.071);
    float line=stroke(crest,.008)+.57*stroke(inner,.004);
    float clasp=lozenge(q,vec2(.079,.138));
    float spine=stroke(side,.005)*(1.-smoothstep(.17,.315,abs(q.y)));
    float cord=stroke(q.y+.063*cos(PI*q.x*2.),.004)*(1.-smoothstep(-.09,.025,-crest));
    float join=stroke(side-.49,.006)*smoothstep(.1,.45,q.y);
    float facet=.27*flare(crest,.041)+.12*flare(spine,.041)*step(0.,-crest);
    return vec3(line+spine+join+.56*cord+stroke(clasp,.009),.72*ray(q,.012),facet);
  }
  if(insignia==804.){
    // Segmented counter-rotating tracks.
    float angle=TAU*u;
    float r=1.-v;
    float seam=fract(5.*u+.283*zt)-.5;
    float waves=abs(r-.67-.085*seam)-.119;
    float field=smoothstep(.03,.065,-waves)*smoothstep(.05,.4,abs(seam));
    float rail=stroke(waves,.007)+.86*stroke(waves+.064,.004);
    float coil=stroke(r-.38-.087*sin(angle*7.-zt),.009);
    float ticks=stroke(fract(u*40.)-.5,.094)*(1.-smoothstep(.056,.076,abs(r-.871)));
    return vec3(rail+coil+ticks,stroke(r-.12,.009),.38*field+.47*flare(r,.132));
  }
  if(insignia==805.){
    vec2 q=wheel(u*TAU)*(1.-v);
    vec2 cruciform=vec2(abs(q.x),abs(q.y-.14));
    float crossMark=min(max(cruciform.x-.045,abs(q.y)-.506),max(cruciform.y-.045,cruciform.x-.287));
    float sun=stroke(crossMark,.008)+.31*stroke(crossMark-.064,.004);
    float crown=stroke(abs(q.y)-.24, .004)*(1.-smoothstep(.04,.31,abs(q.x)));
    return vec3(sun,.71*ray(q-vec2(0.,.14),.037)+.15*crown,.33*flare(crossMark,.051));
  }
  if(insignia==820.||insignia==822.){
    // Neighbouring fissures light in order as the rupture travels, and
    // knit in reverse order when the regeneration effect plays.
    vec2 joints=vec2(16.*u,10.*v);
    float ridge=cell(joints+.43*noise2(joints*2.7+seed))-.5;
    float mask=smoothstep(.33,.79,age);
    float crack=stroke(ridge,.022)*mask;
    float seal=flare(1.-v-tear,.079);
    return vec3(.67*crack,1.49*crack*seal,.23*mask*flare(ridge,.09));
  }
  if(insignia==839.){
    vec2 q=vec2(fract(7.*u+.5)-.5,2.1*v-.78);
    float moon=length(q)-.21,shadow=length(q-vec2(.08,.069))-.18;
    float line=stroke(moon,.006)+.42*stroke(moon-.053,.003);
    float hush=stroke(q.y+.4-.068*cos(u*TAU*14.),.005);
    float light=smoothstep(0.,.05,-moon)*smoothstep(-.024,.028,shadow);
    return vec3(line+.37*hush,.57*ray(q-vec2(.026,.043),.011),.42*light);
  }
  if(insignia==850.){
    vec2 q=vec2(fract(8.*u+.5)-.5,v*1.97-.74);
    float theta=atan(q.y,q.x+.00001);
    float r=length(q);
    float star=r-.21-.069*cos(4.*theta);
    float seal=stroke(star,.006)+.63*stroke(star-.06,.004);
    float lace=stroke(r-.36,.004)+.38*stroke(r-.391,.005);
    float border=stroke(abs(q.y)-.47,.007);
    return vec3(seal+lace+border,ray(q,.014),.29*flare(star,.051));
  }
  return vec3(0.);
}
`;var O=`
varying vec3 pos,eye,direction;
varying vec2 tile;
varying float panelNo;
`,E=O+m+`
attribute vec4 info;
void main(){
  tile=uv;panelNo=info.x;
  pos=body(uv.x,uv.y,panelNo);
  vec4 view=modelViewMatrix*vec4(pos,1.);
  eye=-view.xyz;
  vec3 center=vec3(0.,hand==1.?2.98:.105,0.);
  direction=normalMatrix*(pos-center);
  gl_Position=projectionMatrix*view;
}`,Y=O+d+G+`
// Construct a tangent plane at a strike. A travelling hexagonal front
// temporarily energises only cells near the actual point of contact.
vec3 pulse(vec3 location,float t,float power){
  if(power<.001)return vec3(0.);
  vec3 q=pos-location;
  float dist=length(q);
  vec3 n=hand==5.?vec3(0.,0.,1.):normalize(location-vec3(0.,hand==1.?2.98:.105,0.));
  vec3 u=normalize(cross(n,vec3(0.,1.,0.)));
  vec2 panel=vec2(dot(q,u),dot(q,cross(n,u)));
  float propagation=7.6*max(t,0.);
  float hex=cell(panel*3.48)-.5;
  float front=dist-propagation;
  float touched=1.-smoothstep(-.05,.14,front);
  float line=flare(front+.19*hex,.102);
  float shine=stroke(hex,.064)*(.76*touched+1.6*flare(front,.21));
  float hot=exp(-dist*2.7);
  float ready=.71*power*(1.-smoothstep(1.43,2.1,dist));
  return ready*lit(.78)*(1.86*line+shine*2.05+hot*2.15+.49*touched);
}
// Widening satin highlights constrained to the shell. Their tips follow
// the moving diamond knots, leaving a soft metallic brushstroke.
vec2 satin(float u,float v){
  float k=5.*(u+.059*zt)+1.4*v-.19*sin(4.1*v+.37*zt);
  float id=floor(k+.5),life=.36+.19*cos(2.*TAU*id/5.+2.*zt);
  float front=life-v;
  float start=fract(k+.5)-.5;
  float body=smoothstep(-.063,.017,front)*(1.-smoothstep(.043,.41,front));
  float width=.009+.124*body;
  float band=1.-smoothstep(.48,1.,abs(start)/width);
  float lining=.26*flare(abs(start)-width*.72,.0048)*body;
  float silk=body*band+lining;
  float glint=exp(-sq((front-.019)*21.)-sq(start*11.));
  return vec2(silk,glint);
}
void main(){
  float a=tile.x*TAU,v=tile.y;
  vec3 n=hand<1.5?normalize(direction):normalize(cross(dFdx(eye),dFdy(eye)));
  float edge=sat(1.-abs(dot(n,normalize(eye))));
  float glaze=sq(edge)*(.47+.53*edge);
  float cloud=noise2(pos.xz*1.14+vec2(.31*zt,-.27*zt)+pos.y*.91);
  float ripple=sin(a*4.+zt*6.)+.58*sin(a*7.-zt*4.);
  float cap=smoothstep(.909,1.05,openWard);
  float reveal=openWard-v+.028*ripple*(1.-cap)+.08*cap;
  float breaks=1.09-tear+(cloud-.5)*.11+.066*noise2(pos.xy*5.2)-v;
  float swept=min(reveal,breaks);
  float mask=smoothstep(-.012,.013,swept);
  float edgeLight=stroke(swept,.008)*1.59+.47*flare(swept,.027);
  float tip=1.-smoothstep(.78,.97,v);
  float flash=step(.02,tear);
  float engrave=0.,junction=0.,opaque=0.;
  float sweep=0.,spark=0.,shine=0.;
  vec3 base=mix(gem,metal,.61+.15*cloud);
  if(hand==0.){
    float longitude=tile.x*8.+zt*.184+seed;
    float wave=.35*sin(5.*v);
    float limb=fract(longitude+.5)-.5;
    float cord=abs(limb)-wave;
    vec2 node=vec2(limb,v*1.68-1.06);
    vec2 pearlNode=vec2(abs(limb)-.35,1.68*v-.523);
    float gemLine=min(abs(lozenge(node,vec2(.074,.042))),abs(lozenge(pearlNode,vec2(.086,.045))));
    float embroidery=stroke(cord,.0056)+.52*stroke(cord+.026,.0029);
    float seated=1.-smoothstep(.052,.15,length(pearlNode));
    engrave=tip*(.34*embroidery*(1.-seated)+.78*stroke(gemLine,.0063));
    junction=tip*(ray(pearlNode,.008)*.79+.86*ray(node,.007)+.15*seated);
    vec2 folded=satin(tile.x,v);
    sweep=folded.x;spark=folded.y;
    shine=.21*flare(v-.029,.086);
  }else if(hand==1.){
    vec2 q=vec2(fract(10.*tile.x+zt*.15+.5)-.5,v-.5);
    float meridian=stroke(q.x,.009);
    float belt=stroke(abs(q.y)-.126,.0024)+.74*stroke(q.y,.0034);
    float brace=stroke(abs(q.y)-.132*sin(q.x*TAU),.0025);
    float setting=lozenge(q,vec2(.168,.063));
    engrave=.97*belt+.33*meridian+.57*brace+stroke(setting,.008);
    junction=ray(q*vec2(1.,3.),.011)+.38*stroke(q.y-.221*sin(3.*a+zt),.0023);
    float band=sin(2.*a+zt*.83+v*9.);
    shine=.49*flare(band,.088)*tip+.067*pow(abs(band),6.);
    sweep=.77*exp(-sq((abs(q.y)-.09)*23.)-sq(q.x*4.));
  }else if(hand==2.){
    float lancet=fract(tile.x*8.+.5)-.5;
    vec2 q=vec2(abs(lancet),v);
    float archD=length(vec2(q.x+.52,max(0.,q.y-.224)*1.62))-.97;
    float inset=length(vec2(abs(q.x-.205)+.22,max(0.,q.y-.172)*1.41))-.39;
    vec2 bud=vec2(lancet,q.y*1.61-.967);
    float rose=length(bud)-.105-.035*cos(6.*atan(bud.y,bud.x+.0001));
    float ribs=stroke(abs(lancet)-.493,.012)+.5*stroke(abs(lancet)-.464,.005);
    float tracery=stroke(archD,.012)+.42*stroke(archD+.041,.006)+.56*stroke(inset,.007)+stroke(rose,.009);
    engrave=(ribs*.67+tracery)*tip;
    junction=ray(bud,.009)+.43*flare(rose,.044);
    shine=.32*flare(archD,.124)*tip+.21*flare(ribs-.82,.13);
    opaque=.094*tip*(1.+cos(30.*lancet));
    float ice=cell(vec2(lancet,v*2.)*5.4+1.12*cloud);
    sweep=stroke(ice-.493,.021)*pow(cloud,3.)*tip;
  }else if(hand==3.){
    float s=tile.x-.5,border=.5-abs(s);
    float vein=abs(s)-.109*sin(12.*v);
    float fine=fract(10.*v-2.6*abs(s)+.05*panelNo)-.5;
    float trail=fract(.37*zt+.13*panelNo);
    engrave=stroke(border,.008)+.36*stroke(s,.0045)+.22*stroke(fine,.011)*(1.-abs(s)*1.9);
    shine=.31*flare(border,.055)+.33*flare(v-.96,.061);
    junction=ray(vec2(s,2.76*(v-trail)),.025);
    sweep=exp(-sq(vein*8.)-sq((v-trail)*6.));
    opaque=.058;
    base=mix(gem,metal,.31+.53*v);
    mask*=smoothstep(-.005,.017,border);
  }else if(hand==4.){
    float face=fract(tile.x*6.+.5)-.5;
    vec2 q=vec2(face,v);
    float hex=cell(vec2(face,v*1.34)*6.);
    float border=.50-abs(face);
    float panel=lozenge(q-vec2(0.,.56),vec2(.295,.36));
    float burn=.54+.46*sin(23.*face+3.*zt+6.*v);
    float crack=stroke(hex-.49,.029)*pow(cloud,1.6);
    engrave=stroke(border-.02,.008)+stroke(v-.978,.007)+stroke(v-.92,.003)+stroke(panel,.005)+crack;
    junction=ray(q-vec2(0.,.56),.018)+stroke(panel+.094,.004);
    shine=.72*flare(border,.047)+.48*flare(v-.953,.043);
    opaque=.37+.12*cloud;
    base=mix(gem,metal,.15)*.29;
    sweep=burn*flare(hex-.49,.051)*cloud;
  }else{
    float radius=1.-v;
    vec2 q=vec2(fract(tile.x*12.+.43*zt+.5)-.5,radius-.743);
    float teeth=stroke(abs(q.x)-.416,.028)*(1.-smoothstep(.087,.132,abs(q.y)));
    float ridge=stroke(radius-.91,.007)+stroke(radius-.95,.0029)+stroke(radius-.54,.0057);
    float rosette=sin(a*8.-zt)*.22+.374-radius;
    float dart=lozenge(q,vec2(.31,.13));
    engrave=teeth*.53+ridge+.87*stroke(dart,.009)+stroke(rosette,.008);
    junction=ray(q,.012)+1.1*stroke(radius-.153,.008);
    shine=.74*flare(radius-.93,.046)+.32*flare(rosette,.041);
    sweep=exp(-radius*9.);
    opaque=.199;
    base=mix(gem,metal,sq(edge));
  }
  if(insignia>0.){
    vec3 glyph=emblem(tile.x,v,p);
    if(insignia==803.||insignia==839.||insignia==850.){
      engrave=glyph.x*tip;junction=glyph.y*tip;shine+=glyph.z*tip;
      sweep*=.17;spark*=.18;
    }else if(insignia==804.){
      engrave=glyph.x;junction=glyph.y;shine=glyph.z;
    }else{
      if(insignia==805.)engrave*=smoothstep(.47,.59,1.-v);
      engrave+=glyph.x;junction+=glyph.y;shine+=glyph.z;
    }
  }
  float back=(gl_FrontFacing!=(hand==5.))?1.:.53;
  vec3 contact=pulse(hitA,phaseA,forceA)+pulse(hitB,phaseB,forceB);
  vec3 light=base*(.058+.045*cloud+.35*glaze+shine);
  light+=lit(.43)*(.65*engrave+1.18*junction+.47*sweep);
  light+=lit(.76)*(.94*spark+.76*pow(edge,10.));
  light+=contact;
  float closure=exp(-sq((p-.373)*50.));
  light+=lit(.87)*closure*(.078+2.4*flare(v-.957,.064));
  light=light*mask+lit(.82)*edgeLight*(1.+flash*.45);
  float alpha=sat(.086+opaque+.19*edge+.50*sweep+.27*engrave+.39*glaze)*mask+.52*edgeLight;
  // Subpixel coverage at tangency suppresses stair-stepping against a dark sky.
  float coverage=hand<1.5?smoothstep(-.23,.89,(1.-edge)/max(.001,fwidth(edge)*1.61)):1.;
  gl_FragColor=vec4(light*(stylePower*back),sat(alpha*back))*restore*coverage;
`+p+"}";var $=`
varying vec4 strand;
varying float strength;
`,R=$+m+`
attribute vec4 info;
vec3 flight(float trail){
  float kind=info.x,turn=info.y,age=info.z;
  if(kind==0.){
    float lead=max(0.,p-trail*.105);
    float v=smoothstep(.15,.37,lead);
    float u=.33+lead*(5.6+.34*turn)+turn*.5;
    return body(u,sat(v),0.)+vec3(0.,.079,.001);
  }
  if(kind==1.){
    float phi=TAU*trail+age+zt*.77;
    vec2 d=wheel(phi);
    if(hand==1.){
      // Two precessing elliptical paths anchored over the levitating sphere.
      float tilt=turn*.88+.18*sin(zt);
      vec3 q=vec3(d.x*3.93,d.y*3.52*sin(tilt),d.y*3.52*cos(tilt));
      float a=zt*.32;
      vec2 w=mat2(cos(a),-sin(a),sin(a),cos(a))*q.xz;
      return vec3(w.x,2.98+q.y,w.y);
    }
    if(hand==5.)return vec3(3.12*d.x,2.93+2.86*d.y,turn*.62*sin(phi+zt));
    float positionY=mix(.1,5.3,trail);
    float radius=3.37-.49*trail;
    return vec3(radius*d.x,positionY,radius*d.y);
  }
  float k=kind==2.?phaseA:phaseB;
  vec3 target=kind==2.?hitA:hitB;
  vec3 course=normalize(kind==2.?vec3(-2.87,4.52,3.54):vec3(5.,3.72,4.48));
  if(hand==5.&&kind==3.&&k>=0.)course=vec3(-.72,.44,.55);
  float seconds=(hand==5.&&kind==3.&&k>0.?k:-k);
  return target+course*(max(0.,seconds)*24.+trail*3.);
}
void main(){
  float t=uv.x,k=info.x;
  vec3 at=flight(t);
  vec3 tangent=flight(t+.001)-at;
  vec3 axis=mat3(modelViewMatrix)*tangent;
  vec2 normal=normalize(vec2(-axis.y,axis.x)+vec2(.0000001));
  float width=.23,fade=1.;
  float area=smoothstep(0.,.038,t);
  if(k==0.){
    float inlet=smoothstep(.001,.043,p-.083*t);
    fade=inlet*(1.-smoothstep(.338,.424,p))*(info.y>0.?.18:1.);
    width=(.033+.21*area)*(1.-t)+.015;
  }else if(k==1.){
    width=.094;
    fade=smoothstep(.12,.314,p)*(1.-smoothstep(.801,.956,p));
    if(hand==2.)fade*=.42*sin(t*PI);
  }else{
    float local=k==2.?phaseA:phaseB;
    float release=hand==5.&&k==3.?.25:.063;
    fade=smoothstep(-.32,-.18,local)*(1.-smoothstep(0.,release,local));
    width=.027+.063*(1.-t);
  }
  vec4 view=modelViewMatrix*vec4(at,1.);
  view.xy+=normal*position.y*2.*width*length(modelMatrix[0].xyz);
  gl_Position=projectionMatrix*view;
  strand=vec4(k,t,position.y*2.,info.z);
  strength=fade;
}`,H=$+d+`
void main(){
  float kind=strand.x,t=strand.y,d=strand.z;
  float silk=1.-smoothstep(.42,.93,abs(d));
  float core=exp(-4.3*d*d);
  float thread=stroke(abs(d)-.43,.052);
  float eye=exp(-sq((t-.05)*13.));
  vec3 c=lit(.43*eye)*(silk*.76+core*.84+thread*.49+eye*core*2.7);
  float a=strength;
  if(kind==1.){
    float angle=t*TAU+strand.w;
    float bead=fract(18.*t+.5)-.5;
    float knot=exp(-sq(bead*15.));
    float lead=pow(.5+.5*cos(angle-zt*2.47),36.);
    c=lit(.68)*(.23*thread+core*(.41+1.95*knot+1.45*lead));
  }else{
    a*=(1.-t)*(1.-smoothstep(.78,1.,t));
    if(kind>1.)c=lit(.72)*(1.56*core+1.37*eye);
  }
  gl_FragColor=vec4(c*stylePower,a);
`+p+"}";var A=`
varying vec2 tile;
varying vec3 state;
`,J=A+m+`
attribute vec4 info;
void main(){
  float a=info.x,h=info.y,seed0=info.z,seed1=info.w;
  vec3 start=body(a,h,floor(seed0*16.));
  float delay=.012+.1*(1.-h)+.009*seed0;
  float flight=max(p-.801-delay,0.);
  float progress=flight*7.7;
  float size=(.105+.376*seed0)*smoothstep(0.,.062,progress)*(1.-smoothstep(.42,.91,progress));
  vec3 direction=normalize(vec3(start.x,.1,start.z));
  vec3 q=start+direction*progress*(.76+2.06*seed1);
  q.y+=progress*(2.76+3.46*seed0)-progress*progress*5.45;
  q.xz+=wind*.14*progress*progress;
  // Each panel tumbles in object space. Its centre is found on the same
  // parametric surface used for the intact ward, even while scrubbing.
  float tilt=seed0*TAU+progress*(4.+4.8*seed1),spin=a*TAU+progress*3.59;
  vec3 right=vec3(cos(spin),0.,sin(spin));
  vec3 up=vec3(sin(spin)*sin(tilt),cos(tilt),-cos(spin)*sin(tilt));
  q+=size*2.*(right*position.x+up*position.y*(1.+.62*seed1));
  float opacity=1.-smoothstep(.872,.985,p);
  tile=position.xy*2.;
  state=vec3(opacity*step(.0001,size),seed0,sin(spin-tilt));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
}`,K=A+d+`
void main(){
  float count=4.+floor(state.y*3.);
  vec2 q=tile;
  q.x+=q.y*(state.y-.5)*.49;
  float side=TAU/count;
  float angle=mod(atan(q.x,q.y+.00001)+side*.5,side)-side*.5;
  float d=cos(angle)*length(q)-.635;
  float border=stroke(d,.034);
  float plane=1.-smoothstep(-.046,.028,d);
  float facet=.42+.42*smoothstep(-.032,.032,angle);
  float reflection=.64+.36*state.z;
  vec3 color=mix(gem,metal,.45)*(.39+.46*reflection)*facet;
  color+=pearl*pow(sat(state.z),10.)*.92;
  color=color*plane+lit(.71)*(1.8*border+.28*flare(d,.083));
  gl_FragColor=vec4(color*state.x*stylePower,sat(.66*plane+.19*border)*state.x);
`+p+"}",Q=A+`
attribute vec4 info;
void main(){
  float k=info.x,angle=info.y,rand=info.z,x=info.w;
  vec2 d=wheel(angle);
  float width=.08,height=.08,tint=x,orient=0.,opacity=1.;
  vec3 at=vec3(0.);
  if(k==0.){
    float life=fract(zt*(.12+.23*x)+rand);
    float radius=1.86+1.94*x;
    vec2 polar=wheel(angle+.23*zt);
    vec2 drift=polar*radius+wind*sq(life)*.11;
    at=vec3(drift.x,.11+life*(1.4+3.53*x),drift.y);
    width=.025+.061*x*x;height=width;
    opacity=sin(life*PI)*smoothstep(.04,.31,p)*(1.-smoothstep(.82,.94,p));
    opacity*=.29+.57*sq(sin(zt*(3.+x)+angle));
  }else if(k<3.){
    float local=k==1.?phaseA:phaseB;
    float age=sat(local/(.22+rand*.46));
    float reach=age*(.73+2.46*rand);
    vec3 n=vec3(d.x,.88*d.y+.38,1.15*(x-.5));
    at=(k==1.?hitA:hitB)+n*reach;
    if(hand==3.)at=vec3(d.x*2.7,.3+5.23*rand,d.y*2.7)+n*reach;
    at.y+=.86*age-1.6*age*age;
    at.xz+=wind*.096*age*age;
    height=.043+(.198+rand*.33)*(1.-age)*x;
    width=.028+.035*x;orient=-angle;
    opacity=smoothstep(.002,.052,age)*(1.-smoothstep(.15,.83,age));
  }else if(k==3.){
    float dawn=smoothstep(.0,.121,p-rand*.031);
    float lift=smoothstep(.105,.188,p);
    float radius=1.29*(1.-lift);
    vec2 star=wheel(angle+.65*zt);
    at=vec3(radius*star.x,2.44+.77*star.y+.94*lift,radius*star.y*.43);
    width=.287;height=.34;orient=-angle-.65*zt;
    opacity=dawn*(1.-lift);
  }else if(k==4.){
    float arrival=smoothstep(.038,.175,p);
    at=vec3(0.,2.44+arrival*.97,0.);
    width=.76+.65*arrival;height=width;
    opacity=arrival*(1.-smoothstep(.182,.254,p));orient=zt*.36;
  }else if(k==5.){
    at=x<.5?hitA:hitB;
    width=x<.5?1.07:1.55;height=width*.63;
    opacity=x<.5?forceA:forceB;orient=.1;
  }else if(k==7.){
    float summit=hand==0.?3.725:hand==1.?5.61:hand==2.?5.716:hand==3.?3.45:hand==4.?3.91:2.93;
    at=vec3(0.,summit,hand==5.?.58:0.);
    width=2.63;height=.73;
    opacity=exp(-sq((p-.373)*50.));
  }else{
    float radius=hand==0.?3.41:hand==1.?1.82:hand==2.?2.89:hand==3.?3.09:hand==4.?3.07:1.96;
    at=vec3(d.x*radius,.174,d.y*radius);
    width=.74;height=.43;
    opacity=(.18+.28*sq(cos(zt+angle)))*smoothstep(.072,.24,p)*afterglow;
  }
  vec4 view=modelViewMatrix*vec4(at,1.);
  vec2 axis=wheel(orient);
  vec2 offset=mat2(axis.y,axis.x,-axis.x,axis.y)*(position.xy*vec2(width,height));
  view.xy+=2.*offset*length(modelMatrix[0].xyz);
  tile=position.xy*2.;state=vec3(k,opacity*restore,tint);
  gl_Position=projectionMatrix*view;
}`,X=A+d+`
float rod(vec2 a,vec2 b){
  vec2 line=b-a;
  vec2 delta=tile-a;
  return length(delta-line*sat(dot(delta,line)/dot(line,line)));
}
void main(){
  float kind=state.x,opacity=state.y,r=length(tile);
  float intensity=2.1*exp(-8.*r*r);
  if(kind==3.){
    vec2 base=vec2(0.,.72),left=vec2(-.49,-.54),right=vec2(.49,-.54);
    float shape=floor(4.*state.z);
    float line=min(rod(base,left),rod(base,right));
    if(shape==0.)line=min(line,rod(vec2(-.33,-.1),vec2(.33,-.1)));
    if(shape==1.)line=min(line,rod(left,right));
    if(shape==2.)line=min(rod(base,vec2(0.,-.77)),min(rod(left,-left),rod(right,-right)));
    if(shape==3.)line=min(rod(base,vec2(0.,-.77)),abs(lozenge(tile,vec2(.55,.74))));
    intensity=1.52*stroke(line,.077)+.44*flare(line,.144);
  }else if(kind>3.){
    intensity=1.79*exp(-5.3*r)+ray(tile,.023)+1.62*exp(-92.*r*r);
    intensity*=1.-smoothstep(.6,.993,r);
  }else if(kind==0.)intensity+=ray(tile,.039);
  gl_FragColor=vec4(lit(.48+.25*state.z)*intensity*stylePower,opacity);
`+p+"}";var ve=[[[-.44,3.18,1.81],[1.16,2.77,2.17]],[[-1.23,4.34,1.88],[1,2.62,2.37]],[[-.62,3.29,1.68],[.74,2.67,1.95]],[[0,2.4,0],[0,2.4,0]],[[-.44,2.68,2.91],[1.04,1.68,2.91]],[[-.82,3.59,.48],[0,2.93,.58]]],ge=.56,me=.8,ue={801:0,803:0,804:5,805:5,807:2,820:0,822:1,833:3,839:0,850:0};function Ve(g,a,o){return Z(g,a,ue[a.id]??0,!0,o)}function Ie(g,a,o){return Z(g,a,a.variant,!1,o)}function Z(g,a,o,h,{collisionPoints:ee=ve,firstHit:te=ge,secondHit:ae=me}={}){h&&a.size>1.16&&g.scale.setScalar(1.055/a.size);let oe=a.lod|0,se=[1,.75,.49,.33][oe],[re,ie]=ee[o],[le,ne,ce]=a.colors.map(e=>new t.Color(e)),V=(a.seed??a.id)*.01363%1,fe={natural:.78,stylized:1.04,toon:1.19}[a.style]??1,de={insignia:h?a.id:0,restore:1,gem:le,metal:ne,pearl:ce,seed:V,stylePower:fe,hand:o,hitA:new t.Vector3(...re),hitB:new t.Vector3(...ie),wind:new t.Vector2,zt:0,p:0,openWard:0,tear:0,afterglow:0,phaseA:0,phaseB:0,forceA:0,forceB:0},s=Object.fromEntries(Object.entries(de).map(([e,l])=>[e,{value:l}]));function u(e,l,r,c,z,i=!1){let B=W({uniforms:s,vertex:U+r,fragment:U+c,blending:i?t.NormalBlending:t.AdditiveBlending,premultipliedAlpha:i,forceSinglePass:!0,transparent:!0,depthWrite:!1,side:t.DoubleSide,colorspace:!1}),v=new t.Mesh(l,B);return v.name="Aureole / "+e,v.renderOrder=z,v.frustumCulled=!1,g.add(v),v}let b=e=>Math.ceil(e*se);function w(e,l=1,r=1){let c=new t.InstancedBufferGeometry().copy(new t.PlaneGeometry(1,1,l,r));return c.instanceCount=e.length/4,c.setAttribute("info",new t.InstancedBufferAttribute(new Float32Array(e),4)),c}let I=[];for(let e=0;e<(o===3?16:1);e++)I.push(e,0,0,0);let pe=u("Laminated light",w(I,o===3?b(18):12*b(16),b(o===3?36:78)),E,Y,4,!0);u("Ground engraving",new t.PlaneGeometry(12,12),L,D,2);let x=h&&a.loop,M=!h&&o!==3,y=[],f=[],T=[];x||y.push(0,0,0,0,0,1,0,0),[1,2,5].includes(o)&&y.push(1,1,0,0,1,-1,Math.PI,0),M&&y.push(2,0,0,0,3,0,0,0),y.length&&u("Silk trails",w(y,b(136)),R,H,5);let P=Math.min(1.7,Math.max(.06,a.density??1)),n=e=>t.MathUtils.euclideanModulo(Math.sin(e*37.53+V*3.1)*18362.33,1),q=Math.PI*2;for(let e=0;e<Math.ceil(P*210);e++)f.push(0,q*n(e+1),n(e+264),n(e+539));if(M||o===3)for(let e=1;e<=2;e++){let l=Math.ceil((e===1?98:245)*P);for(let r=0;r<l;r++)f.push(e,q*n(r+4*e),n(r+718),n(r+277))}if(!x){for(let e=0;e<8;e++)f.push(3,q*e/8,n(e+18),e%4*.26);f.push(4,0,0,0)}M&&f.push(5,0,0,0,5,0,0,1),x||f.push(7,0,0,0);let _=o===4?6:o===5?12:8;for(let e=0;e<_;e++)f.push(6,q*e/_,0,1);u("Glyphs and sparks",w(f),Q,X,8);let he=Math.ceil((o===2?112:76)*Math.sqrt(P));if(!x&&o!==3&&o!==5)for(let e=0;e<he;e++)T.push(e*.618034%1,.12+.73*n(e+131),n(e+341),n(e+659));let N=T.length&&u("Tumbling glass",w(T),J,K,6,!0),k=(e,l,r)=>t.MathUtils.smoothstep(e,l,r);return(e,l=0,r=0)=>{let c=e/a.duration,z=h&&!!a.wardRestore,i=x?.46:z?.957-.518*k(c,0,.82):c;s.restore.value=z?1-k(c,.816,1):1;let B=k(i,.18,.405),v=k(i,.804,.949),j=(i-te)*a.duration,F=(i-ae)*a.duration;s.zt.value=e,s.p.value=i,s.wind.value.set(l,r),s.openWard.value=B*1.12-.06,s.tear.value=v*1.26,s.afterglow.value=(1-k(i,.88,1))*s.restore.value,s.phaseA.value=j,s.phaseB.value=F,s.forceA.value=j<0||o===3||h?0:Math.exp(-5.3*j),s.forceB.value=F<0||o===3||h?0:Math.exp(-7.3*F),pe.visible=i>.183&&i<.95,N&&(N.visible=i>.801&&i<.986)}}export{Ve as a,Ie as b};
