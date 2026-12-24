/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
var P=[["Heart of the Tide","Two koi lift water ribbons from a whirlpool. Their wakes wind around a pearl, then fall with it. The splash folds back into the same current.","021a3d 008dae ccfcff",10.4,[[0,"Whirlpool"],[1.23,"Lift"],[2.62,"Weave"],[3.54,"High turn"],[4.59,"Gathering"],[6.1,"Pearl"],[6.88,"Plunge"],[7.29,"Cavity"],[7.85,"Rebound"],[8.91,"Return"]],[6.88,7.29,7.85]],["Estuary Gate","Two entwined currents form a suspended arch. Foam peels off its crest and dissolves into spray.","042338 248a95 d6fff9",6.5,[[0,"Arch"],[1.625,"Weave"],[3.25,"Plait"],[4.875,"Release"]]],["Eye of the Deep","Three breaking crests circle the eye of a vortex, revealing caustic patterns underneath.","052044 2672ad d7efff",7.2,[[0,"First crest"],[2.4,"Second crest"],[4.8,"Third crest"]]],["Weight of a Drop","A silver droplet condenses in midair. After the first splash, the pressure lifts fragments of stone.","071c36 607eb7 f5f8ff",5.2,[[0,"Gathering"],[1.31,"Suspension"],[1.76,"Fall"],[2.09,"Impact"],[2.65,"Rupture"],[3.68,"Rubble"]],[1.76,2.09,2.65]],["Lagoon Knot","Turquoise ribbons pass each other at three different heights. The outer current trails a braid of fine spray.","002b37 199c96 f9ffe3",7,[[0,"Bend"],[1.75,"Interlace"],[3.5,"Narrows"],[5.25,"Return"]]],["Squall Crown","A ragged chalice erupts from still water. A second impulse lifts six streams above the first wave.","051d34 347f98 d7fff9",3.65,[[0,"Tension"],[.24,"Surface break"],[.72,"Crown"],[1.23,"Apex"],[2.18,"Rain"]],[.1,.24,.72]]];function T(){return P.map(([s,r,f,d,v,l],t)=>{let i=v.map(([e,o])=>[e/d,o]),a={id:4767+t,cat:"water-choreography",kind:"current",variant:t,short:s,name:r,colors:f.split(" ").map(e=>"#"+e),duration:d,size:1,energy:1,loop:!l,mods:[],element:"Water",scaleTag:"epic",inspiration:"Water Choreography",phases:i,contacts:[]},h={0:{rig:"whirlpool-dolly",lightY:"whirlpool",lightPulse:!0,repeatFullLight:!0,shots:[[0,"Vortex"],[2.34/10.4,"Lift"],[3.47/10.4,"High bank"],[4.64/10.4,"Inward spiral"],[6.07/10.4,"Pearl close-up"],[7.29/10.4,"Waterline"],[7.85/10.4,"Pullback"]]},2:{pool:!0,lightY:.86},5:{peak:!0}};if(h[t]&&(a.shotProfile=h[t]),t===0&&(a.previewAt=3.72,a.repeatOpacity=!0),l){let[e,o,n]=l.map(p=>p/d);a.cine={rig:"current",launch:e,hit:o,wave:n,origin:[0,t===5?.45:2.55,0],focus:[0,.66,0]},a.contacts=[{at:o,type:"splash",power:t===5?.73:.89,span:.3,x:0,y:-1},{at:n,type:t===5?"wave":"quake",power:t===5?.83:1.04,span:.44,x:.08,y:.91}]}return a})}var A=`
  vec3 breaker(float u,float v,float arm,float layer){
    float h=v*2.-1.,a=u*TAU,side=arm-1.;
    float k=stage.x,open=stage.y,after=stage.z,fall=stage.w;
    float rot=orbit.x,hand=orbit.y,size=orbit.z,warp=orbit.w;
    float s=sin(beat+seed+arm*2.7),arc=sin(PI*u);
    float chop=sin(17.*u+beat+seed)+.5*sin(39.*u-beat*1.7+arm)+.26*sin(84.*u+beat*3.);
    float lip=(.08+.14*v)*chop*chaos;
    float jagged=lip+.14*layer+.044*sin(7.*h+beat);
    vec3 p=vec3(0.);
    if(mode==6.){
      // A sloping sink with a ragged lip and an inverted central jet.
      float angle=a+side*2.09+3.*v+beat*.51;
      float radius=(.28+3.46*v)*(1.-.84*k)+.47*abs(side)*v;
      radius+=after*(.26+v*v*1.64);
      float y=.17+v*v*(1.46+lip+.43*side)*open+after*4.85*(1.-v);
      vec2 q=dir(angle)*(radius+jagged*.51);
      p=vec3(q.x,y,q.y);
    }else if(mode==7.){
      float curl=v*(1.47+2.56*k)+.19*chop;
      float height=arc*(.55+1.86*open+.49*side);
      p=vec3(-3.71+k*5.49+side*.83-height*sin(curl)+lip,
        .11+height*(1.-cos(curl))+lip,(u-.5)*7.35+.64*s+v*side*.44);
      p.x+=1.36*fall;p.y*=1.-fall;
    }else if(mode==8.){
      float angle=a+beat+1.8*v;
      float radius=.28+.73*v*v+.23*lip;
      float rise=after*(4.16+side*.59+chop*.45);
      p=vec3(side*1.69+cos(angle)*radius+.74*side*v*after,
         .09+v*(.38*k+rise)+lip,side*.62+sin(angle)*radius+v*v*1.18*after);
    }else if(mode==9.){
      float cut=side==0.?1.:side;
      float r=(u-.5)*8.;
      p=vec3(r,.26+(3.12+h*.83+lip)*arc+cut*.71*r*.44+side*.45,
          cut*(3.74*(1.-k)-1.81*fall)+r*.45*cut+v*.49+arc*s*.36);
      p.y*=1.-fall;
    }else if(mode==10.){
      float theta=u*(8.1+warp*2.67)+beat*.62+side*.38;
      float radius=(.16+u*2.46+.47*h+.26*side+lip)*open;
      p=vec3(radius*cos(theta),2.73+radius*sin(theta),3.7*(u-.5)+h*.47+.4*side);
      p.y*=1.-.96*fall;p.x+=1.13*fall*side;
    }else if(mode==11.){
      float x=(u-.5)*7.8;
      float line=sin(32.*u+arm)+.32*sin(59.*u+seed);
      p=vec3(x+.47*h+.24*chop,.28+v*(4.53+.66*line)+1.78*(1.-k),
         1.53*side+.6*sin(8.*u+beat+arm)+.22*h);
      p.y*=1.-fall;
    }else if(mode==12.){
      float span=2.*u-1.,wing=abs(span);
      float flap=cos(beat*1.21+arm*.44);
      p=vec3(span*(4.17-.89*h*h),.37+3.1*open+wing*wing*flap*1.68+
        .82*arc*sin(v*PI)+lip+.24*side,(v-.5)*3.11+2.46*wing*wing+side*.51+3.1*k-2.67);
      p.y*=1.-fall;
    }else{
      float local=phase-(.38+.17*arm);
      float splash=bell(sat((local+.24)/.42));
      float angle=a*(.79+.08*warp)+side*1.2+beat*.43+v*1.67;
      float radius=.12+v*1.55+lip;
      p=vec3(side*2.43+radius*cos(angle)+splash*v,
        .12+v*splash*(4.28+chop*.46)+lip,side*.82+radius*sin(angle));
    }
    p.y=max(.034,p.y*size+jagged*.37);
    p.x*=hand;
    p.xz=mat2(dir(rot),dir(rot+PI*.5))*p.xz;
    p.xz+=breeze*sq(p.y)*.002+chaos*(noiseAt(p.xz*1.52+vec2(p.y,beat))-.5)*(.13+.11*v);
    return p;
  }
`;function H(s,r,f,d,v){let l=f/r.duration,{launch:t,hit:i,wave:a}=r.cine,h=c=>Math.min(1,Math.max(0,c)),e=(c,u)=>{let g=h((l-c)/(u-c));return g*g*(3-2*g)},o=(l-i)*r.duration,n=(l-a)*r.duration,p=c=>{let u=Math.sin((r.seed??r.id)*.712+c*17.12)*8912.32;return u-Math.floor(u)},w=e(i,i+.075)*(1-e(a+.045,.97)),y=(r.variant===7?.64:0)+(p(1)-.5)*1.32;s.orbit.value.set(y,p(2)<.5?-1:1,.82+.31*p(3),p(4)),s.seconds.value=f,s.phase.value=l,s.beat.value=f*(1.08+p(5)*.81),s.stage.value.set(e(t,i),e(0,t+.14),w,e(i-.047,a+.091)),s.surge.value.set(o,n,0,0),s.breeze.value.set(d,v),s.lumens.value=(o<0?0:.89*Math.exp(-o*8))+(n<0?0:.76*Math.exp(-n*5)),s.wet.value=e(0,.044)*(1-e(.79,1));let b=[6,8,13].includes(r.variant),x=e(0,.09)*(1-e(b?a+.08:i,b?.98:a+.116)),k=o<0?0:1-e(i+.057,i+1.13/r.duration),m=n<0?0:1-e(a+.115,1);return[0,x,0,k,m,m]}export{T as a,A as b,H as c};
