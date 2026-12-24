/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as Bo,b as qo}from"./chunk-CUZXXIUU.js";import{a as go,b as xo,c as No}from"./chunk-NLYQLGHP.js";import{a as wo}from"./chunk-EBVVJZJG.js";import{n as yo}from"./chunk-WCF6RCN4.js";import{g as Lo,h as Go}from"./chunk-K76UQU77.js";import"./chunk-RRLCB7T7.js";import{Group as zt}from"three";import*as et from"three";import*as w1 from"three";var{sin:d1,cos:B1,PI:C1}=Math,vo=2*C1,U1=(P,T,_)=>w1.MathUtils.smoothstep(P,T,_),Co=(P,T=0,_=0,V=0)=>{let x=new w1.Group;return P.add(x),x.position.set(T,_,V),x};function Uo(P,T){let{mesh:_,batch:V,fine:x,start:J,shade:A,glow:U}=Bo(P,T),O=T.reliquaryMode,D=O==="cup"||O==="cup-star",W=O==="cup-star",c1=O==="tribute",L=Co(P),t1=x?64:32,s1=(K,C,e1="bronze",S=0)=>{let I=new w1.LatheGeometry(C.map(([R,N])=>new w1.Vector2(R,N)),t1);if(S){let R=I.attributes.position;for(let N=0;N<R.count;N++){let F=vo*Math.floor(N/C.length)/t1,B=1+S*Math.sin(C1*(N%C.length)/(C.length-1))*Math.cos(F*16);R.setXYZ(N,R.getX(N)*B,R.getY(N),R.getZ(N)*B)}I.computeVertexNormals()}return _(K,I,e1)},o1=(K,C,e1,S,I="bronze")=>{let R=_(K,new w1.TorusGeometry(e1,S,6,t1),I,C);return R.rotation.x=C1/2,R},H=(K,C,e1,S="jewel")=>{let I=_(K,new w1.OctahedronGeometry(1),S,C);return I.scale.set(e1,e1*1.72,e1),I},a1=V(qo(0,T.id),"light",x?320:100),n1=V(qo(0,T.seed),"bronze",150,L),f1=s1(L,[[0,0],[.86,0],[.89,.07],[.83,.13],[.73,.14],[.68,.22],[.36,.34],[.24,.42],[.15,.62],[.1,1.08],[.17,1.18],[.29,1.27]]);o1(L,.145,.755,.022,"light"),o1(L,.33,.41,.054);let i1;if(D){s1(L,[[.25,1.24],[.31,1.39],[.38,1.52],[.79,1.76],[1,2.01],[1.04,2.35],[1.16,2.58],[1.11,2.58],[.97,2.27],[.81,1.98],[0,1.61]],"dark",.069),s1(L,[[.18,1.18],[.3,1.3],[.35,1.46],[.72,1.7],[.91,1.85],[1,2],[.88,1.97]],"bronze",.046),o1(L,2.55,1.14,.067),o1(L,2.59,1.12,.021,"light"),o1(L,2.06,1.02,.054),o1(L,2.38,1.063,.041),H(L,.91,.205);let K=_(L,new w1.CylinderGeometry(1.055,.9,.09,t1),"plasma",2.45);for(let I of[-1,1]){let R=[[1,1.83],[1.38,1.98],[1.61,2.53],[1.45,2.82],[1.17,2.69],[1.3,2.52]],N=new w1.CatmullRomCurve3(R.map(([F,B])=>new w1.Vector3(F*I,B,0)));_(L,new w1.TubeGeometry(N,34,.083,7,!1),"bronze"),H(L,2.49,.104,"light").position.x=I*1.3}let C=H(L,2.8,.34,"plasma"),e1=V(new w1.SphereGeometry(1,7,5),"light",450,L),S=V(new w1.OctahedronGeometry(1),"light",12,L);i1=(I,R,N)=>{L.position.y=.12+.48*U1(I,0,.26)-.39*U1(I,.72,.95)+.072*d1(R*2.35),L.rotation.y=.27*d1(R*1.52),K.position.y=2.24+.29*U1(I,.08,.56);for(let h=0;h<16;h++){let d=h*vo/16;n1.add(1.03*B1(d),2.235,1.03*d1(d),.108,.185,.108,0,-d),n1.add(.71*B1(d),1.729,.71*d1(d),.078,.36,.078,0,-d,-.89)}e1.begin(),S.begin();let F=U1(I,.08,.49)*(1-U1(I,.68,.97)),B=U1(I,.31,.71),Z=2.62+1.23*B;if(C.position.y=Z,C.scale.setScalar(W?.57*F:.255*F),C.rotation.set(R,R*1.7,.32),W)for(let h=0;h<10;h++){let d=h*C1/5+R*.63;S.add(.76*B1(d)*B,Z+.76*d1(d)*B,.12*d1(3*d),.108*F,(h%2?.26:.86)*F,.098,0,0,d-C1/2)}let $=L.position.y,{arc:l1,ribbon:j,hor:X,polar:q,flare:M}=N,k=[0,$+2.55,0],v=[0,$+Z,0];if(W)for(let h=0;h<5;h++){let d=R*.63+h*vo/5;j(g=>X(k,(1-g)*1.13,d-g*3.71,(Z-2.55)*g),.112*F,3.8,R+h);let y=q(v,1.62*B,d);M(y,.47*F,F),j(g=>q(v,1.54*B*g,d+.67*(1-g),.14*d1(C1*g)),.129*F,1.6,R+h)}for(let h=0;h<9;h++){let d=h*2.4+.22*d1(4*R+h)-L.rotation.y,f=U1(I,.23,.61),y=U1(I,.67,.982),g=b=>{let c=y+(f-y)*b;return X(k,1.09+c*(.67+.34*d1(9*h)),d+.14*c*d1(h+7*c),.45*c-(2.92+$)*c*c)};j(g,(W?.051:.127)*(f-y),2.28,R+h);let z=g(1);if(f>.99){let b=(R*1.18+h*.371)%1,c=U1(I,.611,.731);l1([z[0],.128,z[2]],.083+.48*b,0,vo,.039,d1(b*C1)*(1-y)*c,C1/2)}}U.add(0,$+Z,.39,F*(W?2.54:1.55)),U.add(0,$+2.67,.62,1.97*F,.73*F);for(let h=0;h<9;h++){let d=h*2.4+.22*d1(4*R+h);for(let f=0;f<(x?42:19);f++){let y=(f/(x?42:19)+R*.91+h*.13)%1,g=1.09+y*(.67+.34*d1(9*h))+.039*d1(31*y+h),z=d+.14*y*d1(h+y*7),b=(.047+.017*d1(17*y+3*R+h))*(1-y*.68)*U1(I,.24+.31*y,.41+.32*y)*(1-U1(I,.66+.16*y,.94+.06*y));e1.add(g*B1(z),2.55+.45*y-(2.92+$)*y*y,g*d1(z),b,b*(1+4*y),b)}}for(let h=0;h<46;h++){let d=(R*.68+h*.619)%1,f=h*4.44+d*3.4,y=(1-d)*(.92+.36*d1(h)),g=.056*(.7+.3*d1(6*h))*d1(C1*d)**.43*(1-U1(I,.44,.74));e1.add(y*B1(f),5.05-2.49*d*d,y*d1(f),g,g*(1+d*2),g)}}}else{f1.scale.y=1.26,s1(L,[[.24,1.43],[.16,1.75],[.12,2.96],[.26,3.36],[.14,3.42],[0,4.52]],"dark",.09);for(let F of[1.61,2.97,3.1,3.35])o1(L,F,.192,.041);let K=Co(L,0,3.46),C=_(L,new w1.TorusGeometry(.35,.068,7,36),"bronze",3.46);C.position.z=.2,H(L,3.46,.21,"light").position.z=.27;let e1=[],S=new w1.CylinderGeometry(1,1,1,12),I=V(S,"bronze",32,L);for(let F of[-1,1]){let B=new w1.CatmullRomCurve3([[0,0],[.43,.17],[1.34,.04],[2.12,.14],[2.27,.36]].map(([$,l1])=>new w1.Vector3(F*$,l1,0)));_(K,new w1.TubeGeometry(B,24,.096,7,!1),"bronze");let Z=Co(K,F*2.12,.13);e1.push(Z),s1(Z,[[0,-1.92],[.28,-1.88],[.68,-1.71],[.85,-1.52],[.81,-1.52],[.54,-1.72],[0,-1.81]],"bronze",.055),o1(Z,-1.52,.83,.035,"light");for(let $=0;$<3;$++){let l1=$*vo/3+C1*.5,j=new w1.LineCurve3(new w1.Vector3,new w1.Vector3(.82*B1(l1),-1.52,.82*d1(l1)));_(Z,new w1.TubeGeometry(j,2,.017,5,!1),"bronze")}if(!c1){let $=H(Z,-1.18,F<0?.39:.254,F<0?"jewel":"plasma");$.rotation.z=.29*F}}let R=(F,B,Z,$=0)=>{let l1=F?1:-1,j=K.rotation.z,X=j+e1[F].rotation.z;return[l1*2.12*B1(j)-.13*d1(j)+B*B1(X)-Z*d1(X),3.46+l1*2.12*d1(j)+.13*B1(j)+B*d1(X)+Z*B1(X),$]},N=V(new w1.OctahedronGeometry(1),"plasma",96,L);i1=(F,B,Z)=>{let{ribbon:$,flare:l1,arc:j,stroke:X,sub:q}=Z,M=c1?U1(F,.189,.819):U1(F,.31,.63),k=Math.max(0,F-(c1?.71:.63)),v=(c1?1:-1)*(.288-.596*M+.117*d1(42*k)*Math.exp(-9*k));L.rotation.y=.27*d1(B*.86);let h=([d,f,y])=>[d*B1(L.rotation.y)+y*d1(L.rotation.y),f,y*B1(L.rotation.y)-d*d1(L.rotation.y)];K.rotation.z=v,I.begin(),N.begin();for(let d=0;d<2;d++){let f=d?1:-1,y=e1[d];y.rotation.z=-v+.047*d1(B*4.28+f)+f*.063*d1(23*k)*Math.exp(-9*k);let g=h(R(d,0,-1.15));U.add(...g,1.14,1.14);for(let c=0;c<3;c++)for(let e=1;e<=15;e++){let i=e/15,o=c*vo/3+C1*.5;n1.add(...R(d,.82*i*B1(o),-1.52*i,.82*i*d1(o)),.037,.061,.035,0,B+c)}let z=U1(F,.23+.24*d,.43+.24*d);if(j([g[0],.133,g[2]],.56+z,0,vo,.067,.79*d1(C1*z),C1/2),c1)continue;let b=U1(F,.17,.63);for(let c=0;c<4;c++)$(i=>{let o=B*(d?2.36:-.79)+c*C1*.5+i*3.4,l=(d?.33:.54)*d1(C1*i);return h(R(d,l*B1(o),-1.71+i*(d?.47+b*1.77:1.07),l*d1(o)))},d?.077+.092*b:.069,2.52,B+c);if(d){for(let e=0;e<84;e++){let i=(B*.77+e*.618)%1,o=e*2.43+i*3.6,l=.33*(1-i),s=.066*d1(C1*i);N.add(...R(d,l*B1(o),-1.59+i*2.13*b,l*d1(o)),s,s*3.4,s,0,o,.13*d1(e))}l1(g,1.03+b*.83,.88);let c=h(R(d,0,-1.71+.47+b*1.77));X(23,.084*b,.76,e=>q(c,-c[0]*e,.88*d1(C1*e)+(3.46-c[1])*e,-c[2]*e))}}if(c1)for(let d=0;d<19;d++){let f=.08+.029*d,y=U1(F,f,f+.281),g=(d%3-1)*.233,z=.24*d1(d*12.32),b=Math.floor(d/3),c=R(0,g,-1.72+.049*(6-b),z),e=R(1,g,-1.72+.049*b,z),i=s=>[c[0]+s*(e[0]-c[0]),c[1]+s*(e[1]-c[1])+d1(C1*s)*(2.21+.53*d1(d*31)),z+.33*d1(C1*s)],o=i(y);I.add(...o,.147,.049,.147,.21*d1(y*C1)+4*C1*y,d,3*C1*y);let l=Math.max(0,y-.24);y>0&&y<1&&X(17,.047*d1(y*C1),.89,s=>h(i(y*(1-s)+l*s)),.88),l1(h(e),.61,Math.exp(-((F-f-.281)**2)*3151))}}}return(K,C,e1,S)=>{let I=K/T.duration;if(J(K,I),a1.begin(),n1.begin(),i1(I,K,S),A.add(.08,.046,0,3.32,2.47,1,-C1/2),!D)for(let N of[-1,1])A.add(2*N,.04,0,2.6,1.94,1,-C1/2);let R=Math.min(x?285:75,Math.round(185*T.density));for(let N=0;N<R;N++){let F=(K*(.22+.087*B1(N))+N*.618)%1,B=N*17.53+F*(1.14+d1(N)),Z=(D?.96:1.84)+.4*d1(N*4.15+F*6)+F*.8,$=(.012+.009*d1(73*N))*d1(C1*F);a1.add(Z*B1(B)+C*.063*F,.14+4.43*F,Z*d1(B)+e1*.07*F,$,$*(2.4+d1(N)),$,F,N,B*.15)}}}import*as A1 from"three";function Oo(P,T){let{sin:_,cos:V,PI:x}=Math,J=2*x,A=A1.MathUtils.clamp(T.lod|0,0,3),U=A<2,O={natural:1,stylized:2,toon:3}[T.style]||0,D=j=>({value:j}),[W,c1,L]=T.colors.map(j=>new A1.Color(j)),t1={ink:D(W),amethyst:D(c1),honey:D(L),t:D(0),life:D(0),h:D(2.45),lock:D(0),power:D(0),flare:D(0),openFan:D(0),burst:D(0),styleId:D(O),lod:D(A),wind:D(new A1.Vector2),noiseLevel:D(T.turbulence??1)},s1=`
    uniform vec3 ink,amethyst,honey;
    uniform vec2 wind;
    uniform float t,life,h,lock,power,flare,openFan,burst,styleId,lod,noiseLevel;
    const float TAU=6.28318530718;
    const vec3 ice=vec3(.21,.89,1.);
    const vec3 gold=vec3(1.,.51,.115);
    float cloud(vec2 p){
      vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
    }
    vec2 polar(float a){return vec2(cos(a),sin(a));}
    vec3 palette(float i){
      vec3 c=i<.5?vec3(.96,.034,.174):i<1.5?vec3(1.,.284,.036):i<2.5?vec3(1.,.76,.132):
        i<3.5?vec3(.009,.96,.43):i<4.5?vec3(.008,.388,1.):vec3(.391,.042,1.);
      return mix(c,mix(amethyst,honey,.27),.15)+.09*ink;
    }
    vec3 grade(vec3 col){
      if(styleId==1.)return mix(col,vec3(dot(col,vec3(.25,.65,.1))),.29)*.81;
      if(styleId==2.)return col*1.14;
      if(styleId==3.)return floor(col*6.+.34)/6.;
      return col;
    }
  `;function o1(j,X,q,M,k,v=!1){let h=yo({uniforms:t1,side:A1.DoubleSide,transparent:!0,forceSinglePass:!0,depthWrite:v,blending:v?A1.NormalBlending:A1.AdditiveBlending,chunks:["sat","hash21_a"],vertex:s1+q,fragment:s1+M.replace("FINAL","")}),d=new A1.Mesh(X,h);return d.name="Royal prism / "+j,d.renderOrder=k,d.frustumCulled=!1,P.add(d),d}let H=[],a1=[],n1=[];function f1(j,X,q,M){H.push(j[0],j[1],j[2]),a1.push(X,j[3]??0,j[4]??0),n1.push(q,M)}function i1(j,X,q,M=0){f1(j,M,0,0),f1(X,M,1,0),f1(q,M,0,1)}function K(j,X,q,M,k=0){i1(j,X,q,k),i1(q,M,j,k)}let C=(j,X,q,M=0,k=0)=>[X*V(j),q,X*_(j),M,k];function e1(j,X){for(let q=0;q<j;q++)X(q*J/j,(q+1)*J/j,q)}e1(10,(j,X,q)=>{let k=C(j,.88,.18),v=C(X,.88,.18);i1([0,-1.62,0],k,v);let h=C(j+.1*x,.64,.82),d=C(j,.39,1.22),f=C(X,.39,1.22);i1(k,v,h),i1(k,h,C(j-.1*x,.64,.82)),i1(d,h,f),i1(d,C(j-.1*x,.64,.82),h),i1(d,f,[0,1.72,0])});function S(j,X,q,M,k=1,v=J,h=0){let d=Math.ceil([96,72,48,36][A]*v/J),f=(y,g)=>{let z=X+[0,q*.13,q*.13,0][g],b=j+q*[-.5,-.35,.35,.5][g];return[V(y)*z,b*V(M)-z*_(y)*_(M),b*_(M)+z*_(y)*V(M),y,g/3]};for(let y=0;y<d;y++)for(let g=0;g<3;g++){let z=h+v*y/d,b=h+v*(y+1)/d;K(f(z,g),f(b,g),f(b,g+1),f(z,g+1),k)}}S(.22,.965,.16,0),S(.313,.966,.032,0,2),S(.123,.966,.032,0,2),S(.07,.908,.063,0),e1(10,(j,X,q)=>{let M=q%2===0,k=C(j,.97,.18),v=C(j,M?1.13:1,M?.99:.67),h=C(j,1.093,.393),d=C(j-.131,.968,.34),f=C(j+.131,.968,.34);for(let z of[f,d])i1(k,h,z,1),i1(z,h,v,1);i1(d,f,C(j,.953,-.15),1);for(let z=0;z<4;z++){let b=j+z*.5*x,c=b+.5*x,e=v[1],i=o=>[v[0]+.069*V(o),e,v[2]+.069*_(o)];i1(i(b),i(c),[v[0],e+.13,v[2]],3),i1(i(b),i(c),[v[0],e-.09,v[2]],3)}let y=(z,b)=>C(j+(X-j)*z,.98+.021*_(x*z),.335+.29*(1-_(x*z))+b),g=U?12:6;for(let z=0;z<g;z++)K(y(z/g,0),y(z/g,.036),y((z+1)/g,.036),y((z+1)/g,0),2);if(M){let z=C(j,.552,-.65);for(let b of[-1,1]){let c=C(j+.13*b,.834,-.19);i1(k,c,C(j,.916,-.22),1),i1(z,c,C(j,.916,-.22),1)}}});for(let j=0;j<2;j++){let X=j?.94:-.94,q=j?x*.14:x*1.06;S(.01,1.55,.064,X,4,x*1.59,q),U&&S(.01,1.62,.023,X,4,x*1.47,q+.12)}let I=new A1.BufferGeometry;I.setAttribute("position",new A1.Float32BufferAttribute(H,3)),I.setAttribute("finish",new A1.Float32BufferAttribute(a1,3)),I.setAttribute("edge",new A1.Float32BufferAttribute(n1,2));let R=o1("Lapped crystal and filigree",I,`
    attribute vec3 finish;attribute vec2 edge;
    varying vec3 q,eye,coords;
    varying vec2 bary;
    void main(){
      vec3 p=position;
      if(finish.x>.5){
        float a=finish.x>3.5?-1.31*t+.023*sin(3.*t):-.37*t;
        p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;
        p*=1.+(1.-lock)*.17;
        if(finish.x<3.5)p.y+=.67*(1.-lock);
      }
      coords=finish;
      bary=edge;
      q=p;
      vec4 v=modelViewMatrix*vec4(p,1.);
      eye=normalize(-v.xyz)*mat3(modelViewMatrix);
      gl_Position=projectionMatrix*v;
    }
  `,`
    varying vec3 q,eye,coords;
    varying vec2 bary;
    vec3 sky(vec3 d){
      float y=d.y*.5+.5;
      float goldCut=exp(-abs(.56*d.x+d.y+.27)*36.);
      float stripe=exp(-abs(.94*d.z+.41*d.y-.21)*14.);
      float skylight=pow(sat(dot(normalize(vec3(-.64,.74,-.31)),d)),19.);
      return mix(ink*.28,amethyst*.62,y*y)+ice*(stripe*.87+skylight*1.3)+honey*goldCut;
    }
    // Intersect a decagonal bicone analytically. The exit and reflected
    // directions sample a studio light field at three wavelengths.
    vec3 trace(vec3 v,vec3 n){
      vec3 p=q*.978;
      vec3 d=refract(-v,n,.613);
      vec3 color=vec3(0.);
      float amount=.79;
      for(int pass=0;pass<3;pass++){
        if(pass>0&&lod>1.)break;
        float dist=20.;
        vec3 hit=vec3(0.,1.,0.);
        for(int i=0;i<10;i++){
          float a=(float(i)+.5)*.62831853;
          vec3 plane=vec3(cos(a),-.465,sin(a));
          float denominator=dot(plane,d);
          if(denominator>.0001){
            float stepLen=(.755-dot(plane,p))/denominator;
            if(stepLen>.0001&&stepLen<dist){dist=stepLen;hit=plane;}
          }
          plane.y=.477;
          denominator=dot(plane,d);
          if(denominator>.0001){
            float stepLen=(.952-dot(plane,p))/denominator;
            if(stepLen>.0001&&stepLen<dist){dist=stepLen;hit=plane;}
          }
        }
        hit=normalize(hit);
        dist=min(dist,2.1);
        p+=d*dist;
        float caustic=exp(-7.*length(p.xz-.11*polar(p.y*4.+t)));
        vec3 exitRay=reflect(d,hit);
        vec3 split=vec3(sky(exitRay+.054*hit).r,sky(exitRay).g,sky(exitRay-.068*hit).b);
        vec3 refraction=refract(d,-hit,1.61);
        if(dot(refraction,refraction)>.1)split+=sky(refraction)*.51;
        color+=amount*(split+caustic*mix(ice,honey,.51)*power*2.7)*exp(-vec3(.32,.44,.11)*dist);
        amount*=.47;
        p*=.991;
        d=exitRay;
      }
      return color;
    }
    void main(){
      vec3 n=normalize(cross(dFdx(q),dFdy(q)));
      vec3 v=normalize(eye);
      if(dot(n,v)<0.)n=-n;
      vec3 refl=reflect(-v,n),L=normalize(vec3(-.58,.81,.39));
      float fres=pow(1.-sat(dot(v,n)),3.);
      float hot=pow(sat(dot(refl,L)),45.);
      float border=min(min(bary.x,bary.y),1.-bary.x-bary.y);
      float rim=1.-smoothstep(.0,max(.001,1.1*fwidth(border)),border);
      vec3 col;
      if(coords.x<.5){
        vec3 interior=trace(v,n);
        float beam=exp(-abs(q.x)*9.)*exp(-q.z*q.z*.8);
        float f=1.-smoothstep(.47,1.47,abs(q.y));
        col=mix(ink*.41+interior*(.39+.61*power),sky(refl),.083+.49*fres);
        col+=mix(ice,amethyst,.61)*(.079+fres*.32+beam*power*f*.51)+honey*(hot+rim*.21);
        vec2 prismUV=vec2(q.x*.74+q.z,q.y)+refl.xy*.57;
        float vein=abs(sin(17.*prismUV.x+11.*prismUV.y+3.*cloud(prismUV*6.+.26*t)));
        float facet=pow(sat(.48+.52*sin(5.*refl.x+2.6*refl.y+1.1*t)),3.);
        col*=.38+.59*facet;
        col+=mix(ice,honey,facet)*pow(1.-vein,13.)*.32*power;
        float aurora=exp(-abs(q.y-.49*q.x+.33+.12*sin(t*4.))*16.);
        col+=mix(amethyst,ice,facet)*aurora*power*.46;
        col+=pow(sat(dot(v,normalize(vec3(.17,-q.y,.61)))),22.)*power*ice*.23;
        if(styleId==3.)col=mix(col,ink,.68*rim);
      }else{
        float row=coords.z;
        float groove=abs(fract(coords.y*10.1859)-.5);
        float etch=1.-smoothstep(.018,.074,abs(groove-.32*abs(row-.51)*2.));
        float bar=pow(sat(.5+.5*cos(refl.x*12.+refl.z*7.-t*.71)),7.);
        float bright=pow(sat(refl.y*.5+.5),2.);
        vec3 alloy=mix(gold,honey,.16);
        col=alloy*(.23+.46*sat(dot(n,L))+.52*bright+bar*.36)+vec3(1.,.76,.45)*(hot+fres*.22);
        if(coords.x>1.5)col+=gold*.33;
        if(coords.x>2.5&&coords.x<3.5)col=ice*(.37+fres+.39*power)+amethyst*.69+hot;
        if(coords.x<1.5&&row>.29&&row<.71)col*=1.-.77*etch;
      }
      col+=flare*.19*mix(ice,honey,.41);
      gl_FragColor=vec4(grade(col),life);FINAL
    }
  `,6,!0);function N(j,X=1,q=1){let M=new A1.InstancedBufferGeometry().copy(new A1.PlaneGeometry(2,2,X,q));return M.instanceCount=j,M.setAttribute("layer",new A1.InstancedBufferAttribute(Float32Array.from({length:j},(k,v)=>v),1)),M}let F=`
    float unfold(float id){
      float delay=.084*abs(id-2.5);
      return smoothstep(1.86+delay,2.52+delay,t);
    }
    float released(float id){
      float delay=.061*abs(id-2.5);
      float p=sat((t-3.23-delay)/.58);
      return p*p;
    }
    vec3 blade(float id,float f,float x){
      float side=id<3.?-1.:1.;
      float row=abs(id-2.5)-.5;
      float g=unfold(id),fly=released(id);
      float angle=(.91-.525*row)*g+.72*(1.-g)+.034*sin(t*3.+row*2.);
      float bow=sin(3.14159*f);
      float width=(.19+.078*bow)*smoothstep(.0,.11,f)*(1.-pow(f,2.25));
      float dist=.78+(2.98+.27*row)*f*g+6.6*fly;
      float y=.17*row-.14-.51*bow*g+width*x;
      float z=1.-abs(x);
      float bevel=.17*z+.04*smoothstep(.72,.79,abs(x))-.058*smoothstep(.8,1.,abs(x));
      float depth=.38-.35*row+sin(f*3.14)*.23+.46*f*g+1.79*fly;
      vec2 xy=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*vec2(dist,y);
      return vec3(side*xy.x,h+.22+xy.y,depth+bevel*sin(f*3.14159));
    }
  `;o1("Spectral fluted blades",N(6,[40,34,26,18][A],U?16:8),F+`
    attribute float layer;
    varying vec4 data;
    varying vec3 view;
    void main(){
      float f=uv.x,s=position.y,g=unfold(layer);
      vec3 p=blade(layer,f,s);
      vec4 mv=modelViewMatrix*vec4(p,1.);
      view=mv.xyz;
      data=vec4(f,s,layer,g*(1.-smoothstep(.58,1.,released(layer))));
      gl_Position=projectionMatrix*mv;
    }
  `,`
    varying vec4 data;varying vec3 view;
    void main(){
      float f=data.x,s=data.y,x=abs(s);
      if(data.w<.008)discard;
      vec3 n=normalize(cross(dFdx(view),dFdy(view)));
      vec3 v=normalize(-view);
      vec3 reflection=reflect(-v,n);
      float angle=reflection.y*.78+reflection.x;
      float caustic=pow(abs(sin(angle*3.9-2.1*f+t*.82)),9.);
      float fres=pow(1.-abs(dot(n,v)),2.);
      float edge=smoothstep(.81,.9,x);
      float cut=smoothstep(.51,.68,x)*(1.-smoothstep(.79,.82,x));
      float wave=sin(f*57.+4.*sin(4.2*f-2.4*t)+7.*s);
      float catchLight=pow(sat(.48+.52*wave),7.);
      float spine=exp(-19.*x);
      vec3 dye=palette(data.z);
      float v0=.087+.65*sat(.5+.5*angle)+.59*caustic+.37*catchLight;
      vec3 col=dye*(v0+fres*.54+edge*.43);
      col+=mix(dye,vec3(1.),.37)*(spine*.92+edge*1.07+cut*.53+.21*caustic);
      float guard=abs(f-.16-.057*x);
      float stripe=exp(-182.*guard)+exp(-183.*abs(guard-.031));
      float engraving=exp(-42.*abs(x-.24*abs(sin(f*52.))))*step(f,.52);
      col+=gold*(stripe+engraving*.74);
      gl_FragColor=vec4(grade(col),data.w*life*(.81+.16*x));FINAL
    }
  `,7,!0),o1("Dispersed light sheets",N(18,[44,36,22,18][A]),F+`
    attribute float layer;
    varying vec4 line;
    void main(){
      float id=mod(layer,6.),row=floor(layer/6.);
      float f=uv.x,g=unfold(id);
      float width=row<.5?.71:row<1.5?.108:.053;
      float offset=row<.5?0.:row<1.5?.31:-.29;
      vec3 p=blade(id,f,0.);
      vec2 d=(mat3(modelViewMatrix)*(blade(id,f+.003,0.)-p)).xy;
      d/=max(.001,length(d));
      vec4 mv=modelViewMatrix*vec4(p,1.);
      float spread=sin(f*3.14159);
      float size=length(modelViewMatrix[0].xyz);
      float s=position.y;
      mv.xy+=vec2(-d.y,d.x)*(width*s+offset+.054*sin(11.*f+t*4.+id))*size*spread;
      line=vec4(f,s,layer,g*(1.-released(id)));
      gl_Position=projectionMatrix*mv;
    }
  `,`
    varying vec4 line;
    void main(){
      float id=mod(line.z,6.),row=floor(line.z/6.);
      float blend=pow(max(0.,1.-abs(line.y)),2.);
      float fog=cloud(vec2(line.x*8.-t*2.,line.y*3.+t));
      float a=blend*line.w*sin(line.x*3.14159)*(.25+.55*fog);
      vec3 c=palette(id);
      if(row>.5)c=mix(c,vec3(1.),.24)*1.3;
      gl_FragColor=vec4(grade(c),a*life);FINAL
    }
  `,9),o1("Light column",N(13,U?52:24),`
    attribute float layer;
    varying vec4 beam;
    void main(){
      float f=uv.x,s=position.y;
      float angle=layer*1.963+f*7.-t*4.31;
      float drift=.19*smoothstep(.27,1.,f)+.12*sin(f*3.14159);
      float k=mod(layer,3.);
      float coating=layer<.5?.69:layer<1.5?.135:.031;
      vec3 p=vec3(0.,.081+f*(h-.55)*smoothstep(.38,1.26,t),.0);
      if(layer>1.5)p.xz+=polar(angle)*drift*(.46+.41*k);
      if(layer>6.5){
        float id=layer-7.,side=id<3.?-1.:1.;
        float row=abs(id-2.5)-.5;
        p=vec3(side*(.55+f*.79),h-.29+f*(1.46-row*.43),.42);
        coating=.076;
      }
      vec4 mv=modelViewMatrix*vec4(p,1.);
      mv.x+=s*coating*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*mv;
      beam=vec4(f,s,layer,coating);
    }
  `,`
    varying vec4 beam;
    void main(){
      float f=beam.x,s=beam.y;
      float gas=cloud(vec2(7.*s+sin(t*3.),f*17.-t*6.));
      float d=abs(s);
      float a=pow(max(0.,1.-d),2.);
      vec3 c=mix(amethyst,ice,.41);
      float amount=smoothstep(.2,1.1,t)*(1.-smoothstep(3.52,4.07,t));
      if(beam.z<.5){a*=.54*gas;}
      else if(beam.z<1.5)c=mix(honey,ice,.42)*2.1;
      else if(beam.z<6.5)c=mix(honey,ice,gas);
      else{c=palette(beam.z-7.);amount=openFan*(1.-smoothstep(3.26,3.55,t));a*=sin(f*3.14159);}
      gl_FragColor=vec4(grade(c),life*a*amount*(.68+gas*.32));FINAL
    }
  `,8),o1("Aperture haze",N(6),`
    attribute float layer;
    varying vec3 q;
    void main(){
      vec3 p=vec3(0.,h,-.65);
      vec2 extent=vec2(2.93,2.72);
      if(layer==1.){p=vec3(0.,h-1.42,.51);extent=vec2(1.41);}
      if(layer==2.){p=vec3(0.,h+.22,1.06);extent=vec2(2.56,.087);}
      if(layer==3.){p=vec3(0.,h+1.37,.32);extent=vec2(.78);}
      if(layer==4.){p=vec3(0.,.17,.52);extent=vec2(1.48,.24);}
      if(layer==5.){p=vec3(0.,h,.84);extent=vec2(.97+burst*3.69);}
      vec4 mv=modelViewMatrix*vec4(p,1.);
      mv.xy+=position.xy*extent*length(modelViewMatrix[0].xyz);
      q=vec3(position.xy,layer);
      gl_Position=projectionMatrix*mv;
    }
  `,`
    varying vec3 q;
    void main(){
      float d=length(q.xy),a=atan(q.y,q.x+.00001);
      if(d>1.) discard;
      float v=pow(max(0.,1.-d),2.);
      vec3 col=amethyst;
      if(q.z<.5){
        float shaft=cloud(vec2(cos(a),sin(a))*4.+t*.73);
        col=mix(ice,amethyst,.77)*(.51+shaft*.63);
        v+=exp(-abs(d-.74)*84.)*.36*lock;
        v+=exp(-abs(d-.78)*166.)*.54*lock*pow(abs(sin(a*32.-t)),5.);
      }else if(q.z<1.5){
        col=mix(ice,honey,.56);
        v*=power*(.51+1.13*exp(-d*11.))+flare;
      }else if(q.z<2.5){
        col=honey;
        v*=.28*lock+flare*.65;
      }else if(q.z<3.5){
        col=ice;
        v*=.37+flare;
      }else if(q.z<4.5){
        col=mix(ice,amethyst,.72);
        v*=.84;
      }else{
        col=mix(ice,amethyst,.55);
        v=exp(-abs(d-.91)*31.)*burst*(1.-burst)*2.6+v*flare*.38;
      }
      gl_FragColor=vec4(grade(col),v*life);FINAL
    }
  `,10),o1("Focal plane",new A1.PlaneGeometry(2,2),`
    varying vec2 q;
    void main(){
      q=position.xy;
      vec3 p=vec3(q.x*3.1,.088,q.y*3.1);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }
  `,`
    varying vec2 q;
    void main(){
      float r=length(q),a=atan(q.y,q.x+.00001);
      float d=r*(1.46-.49*lock);
      float ring=exp(-abs(d-.54)*152.)+exp(-abs(d-.48)*166.);
      float writing=pow(abs(sin(a*32.-t)),8.)*exp(-abs(d-.51)*94.);
      float wake=exp(-abs(r-.92*burst)*72.)*(1.-burst);
      float alpha=ring*.68+writing+.41*exp(-r*4.2)+wake;
      gl_FragColor=vec4(grade(mix(amethyst,honey,.57)),alpha*life);FINAL
    }
  `,4);let B=Math.max(54,Math.round((T.density??1)*[1250,919,566,324][A])),Z=N(B),$=wo(T.seed??2733);Z.setAttribute("particle",new A1.InstancedBufferAttribute(Float32Array.from({length:4*B},$),4)),o1("Prismatic dust",Z,F+`
    attribute vec4 particle;
    varying vec4 mist;
    varying vec3 color;
    void main(){
      vec4 v=particle;
      float age=fract(v.x+t*(.16+.26*v.z));
      float a=v.y*TAU+t*.74;
      vec3 p,vel;
      float strength=sin(age*3.14159);
      float size=.003+pow(v.z,3.)*.017;
      float glow=0.;
      color=mix(ice,honey,v.w);
      if(v.w<.33){
        float rad=(.47+2.42*v.x)*(.68+.33*sin(age*3.14159));
        p=vec3(rad*cos(a),age*4.67,rad*sin(a));
        vel=vec3(-sin(a),1.4,cos(a));
        glow=step(.93,v.z);
      }else if(v.w<.71){
        float id=floor(v.y*6.);
        p=blade(id,age,(v.x-.5)*3.1);
        p+=vec3(cos(a),sin(a),v.z)*(.12+.46*v.z);
        vel=p-vec3(0.,h,0.);
        strength*=unfold(id)*(1.-released(id));
        color=palette(id)*1.69;
      }else{
        float impact=v.x>.42?3.9:1.26;
        age=sat((t-impact-.15*v.z)/(1.31+v.z*.24));
        vec3 dir=vec3(cos(a),sin(a),v.z-.56);
        float speed=1.61+v.y*2.9;
        p=vec3(0.,h,0.)+dir*(.66+age*speed);
        p.y+=1.36*age-3.91*age*age;
        vel=dir*speed+vec3(0.,1.36-7.82*age,0.);
        strength=smoothstep(.0,.08,age)*(1.-smoothstep(.2,1.,age));
        size*=1.51;
      }
      p.xz+=wind*.19*age*age+noiseLevel*.096*sin(vec2(v.y,v.z)*57.+t*3.);
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec2 d=(mat3(modelViewMatrix)*vel).xy;d/=max(.001,length(d));
      float scale=length(modelViewMatrix[0].xyz);
      mv.xy+=(d*position.x*mix(2.24,1.,glow)+vec2(-d.y,d.x)*position.y)*size*scale*(1.+3.*glow);
      gl_Position=projectionMatrix*mv;
      mist=vec4(position.xy,strength*smoothstep(.0,.21,p.y),glow);
    }
  `,`
    varying vec4 mist;varying vec3 color;
    void main(){
      float d=length(mist.xy);
      if(d>1.)discard;
      float ray=min(abs(mist.x),abs(mist.y));
      float a=mix(exp(-3.2*d*d),exp(-5.*d)+exp(-23.*ray-2.7*d),mist.w);
      gl_FragColor=vec4(grade(color)*1.94,a*mist.z*life);FINAL
    }
  `,11);let l1=A1.MathUtils.smoothstep;return(j,X=0,q=0,M)=>{let k=j*5.2/(T.duration||5.2),v=(u,r)=>l1(k,u,r),h=v(.02,.84),d=v(4.21,5.13),f=v(1.16,1.42),y=f*(1-v(3.88,4.52)),g=1.16+1.24*h+.109*_(k*2.24)+.19*f-.66*d,z=(u,r)=>Math.exp(-((k-u)**2)/(r*r)),b=.13+.87*h-.76*d+.072*z(1.37,.19);t1.wind.value.set(X,q),t1.life.value=v(.01,.4)*(1-v(4.38,5.19)),t1.t.value=k,t1.h.value=g,t1.lock.value=v(.81,1.72),t1.power.value=y,t1.openFan.value=v(1.69,2.4),t1.burst.value=v(3.88,4.98),t1.flare.value=z(1.26,.15)+.37*z(1.72,.1)+.67*z(3.9,.18);let{arc:c,hor:e,flare:i,ribbon:o,seed:l}=M,s=v(.63,1.26)*(1-v(1.98,2.77)),n=v(3.9,4.76),a=[0,g,0];for(let u=0;u<6;u++){let r=u*J/6+l*.12+.51*k;o(t=>e([0,.12,0],(1-t)*1.36+.39,r+t*4.18,t*g),.107*s,3.56,k+u),o(t=>e(a,.39+t*3.91*n,r+.31*t,_(t*4+u)*n*1.3),.19*_(n*x),2.8,k+u)}for(let[u,r]of[[1.26,1.37],[3.9,2.33]]){let t=v(u,u+.87);i(a,2.43,z(u,.13)),c([0,.14,0],.62+r*t,0,J,.126,_(t*x),x/2)}R.position.y=g,R.rotation.set(.078*V(k*2.3),k*.72+h*1.41+v(3.4,4.91)*1.82,.095*_(k*1.89)),R.scale.setScalar(b)}}import*as M1 from"three";import*as po from"three";function Do(P,T){Object.assign(T,{age:{value:-1},strength:{value:0},radius:{value:1},grain:{value:0}});let _=yo({uniforms:T,transparent:!0,side:po.DoubleSide,forceSinglePass:!0,depthWrite:!1,fragmentChunks:["hash21_sin"],vertex:`
      varying vec2 ground;
      void main(){
        ground=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,.078,position.y,1.);
      }`,fragment:`
      uniform vec3 spark,low,gold,shine;
      uniform float now,phase,age,strength,life,radius,grain;
      varying vec2 ground;
      float dust(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec2 p=ground-spark.xz;
        float r=length(p),a=atan(p.y,p.x+.00001);
        float n=dust(p*3.+grain)*.65+dust(p*8.)*.26+dust(p*24.)*.09;
        float z=clamp(age,0.,1.4);
        float wave=(1.-exp(-3.3*z))*radius*1.72;
        float dist=r+.23*(n-.5)+.086*sin(a*7.+grain)+.04*sin(17.*a+z*4.)-wave;
        float far=1.-smoothstep(.21,1.3,z);
        float roll=exp(-abs(dist)*6.)*(.25+.75*n);
        float edge=exp(-abs(dist)*31.)*smoothstep(.23,.72,n);
        float pressure=strength*smoothstep(.0,.038,z)*far;
        float rays=pow(abs(sin(a*19.+grain+3.*n)),6.)*exp(-abs(dist+.33)*2.1);
        float bounce=exp(-r*r*.74)*(.3+.23*sin(now*2.)+.54*n);
        float shade=exp(-dot(ground,ground)*.29)*.64;
        vec3 col=low*.027+gold*bounce*.42;
        col+=pressure*(gold*(1.22*roll+rays)+shine*edge);
        float alpha=shade+.28*bounce+pressure*(roll+edge+rays);
        gl_FragColor=vec4(col,life*min(.92,alpha)*(1.-smoothstep(4.8,6.,length(ground))));
      }`}),V=new po.Mesh(new po.PlaneGeometry(12,12),_);V.name="Vault · ground response",V.frustumCulled=!1,V.renderOrder=1,P.add(V)}function Wo({uni:P,random:T,sub:_,hor:V,polar:x,flare:J,stroke:A,line:U,tube:O,each:D,detail:W,k:c1},L,t1,s1,o1){let H=o1==="cut",a1=o1==="quake"||o1==="blast",n1=o1==="splash"||o1==="wave",f1=a1?1.26:n1?.91:H?.83:.68;if(P.spark.value.set(...L),P.age.value=t1,P.strength.value=f1,P.radius.value=s1,t1<0||t1>1.5)return;let{min:i1,max:K,sin:C,cos:e1,exp:S,PI:I}=Math,R=($,l1,j)=>po.MathUtils.smoothstep($,l1,j),N=S(-t1*6.4),F=1-S(-t1*4.31),B=1-R(t1,.14,1.13),Z=(T(83)-.5)*.81;J(L,s1*(1.32+F)*f1,1.75*N);for(let $ of[-1,1]){let l1=Z+($<0?I:0);A(9,.16*N,1.16,j=>x(L,s1*j*(.4+1.23*F),l1),.93)}if(B){D(W?31:15,($,l1)=>{let j=T(l1*3),X=T(l1+113),q=.39+X*.71,M=i1(1,K(0,(t1-.096*j)/q));if(!M||M===1)return;let k=H?Z+I*(l1%2)+.84*(j-.5):$+.32*j,v=s1*(.59+1.41*j)*f1,h=.18+X*X*(n1?2.16:a1?1.94:.87),d=g=>{let z=v*g,b=H?x(L,z,k,.91*g*(X-.5)):V(L,z,k+.13*g);return b[1]=K(.085,b[1]+4*g*(1-g)*h-L[1]*g*g),b},f=d(M),y=d(K(0,M-.06));if(U(y,f,.025+X*.04,B*(1-M)*1.48),l1%3===0&&J(f,.24*(1-M),.82),a1||n1){let g=(.021+j*.067)*(1-R(M,.7,1));O(f,_(f,g*e1(M*21),g*(.84+C(M*27)),g),g,g*.37,n1?1.45:.34,5,M*17)}});for(let $=0;$<5;$++){let l1=1.257*$+Z,j=T($+79),X=s1*F;A(22,(.13+.14*j)*B,.87*B,q=>{let M=l1+q*(.62+j*.71),k=X*(1+.18*j+.053*C(13*M+c1+.8*t1));return H?x(L,k,M,.43*C(M*2)):V(L,k,M,.28*C(3*M)*F+.24*B)},.97)}}}function Eo(P,T){let{sin:_,min:V,max:x}=Math,J=2*Math.PI,A=T.variant??0,U=T.style==="cinematic",O=T.style==="toon",D=T.style==="stylized",W=T.style==="natural",c1=x(0,V(3,T.lod|0)),L=[52,38,26,18][c1],t1=c1<2,s1=T.density??1,o1=b=>({value:b}),[H,a1,n1]=T.colors.map(b=>new M1.Color(b)),f1={low:o1(H),gold:o1(a1),shine:o1(n1),now:o1(0),periodic:o1(T.loop?1:0),phase:o1(0),life:o1(1),spark:o1(new M1.Vector3),force:o1(new M1.Vector2),noise:o1(T.turbulence??1),mode:o1(O?3:D?2:W?1:0)};Do(P,f1);let i1=`
    uniform vec3 low,gold,shine,spark;
    uniform vec2 force;
    uniform float now,age,strength,periodic,phase,life,noise,mode;
    vec3 tint(float v){return mix(mix(low,gold,smoothstep(.01,.57,v)),shine,smoothstep(.47,1.12,v));}
  `;function K(b,c,e,i,o=!1){let l=yo({uniforms:f1,transparent:!0,side:M1.DoubleSide,forceSinglePass:!0,depthWrite:i===5,blending:o?M1.AdditiveBlending:M1.NormalBlending,chunks:["sat","hash11_vault"],vertex:i1+c,fragment:i1+e.replace("FINAL","")}),s=new M1.Mesh(b,l);return s.name="Vault · "+(i===11?"sparks":i===8?"filigree":i===4?"halo":b===e1?"relief":"globe"),P.add(s),s.renderOrder=i,s.frustumCulled=!1,s}let C=new M1.BufferGeometry,e1=new M1.BufferGeometry,S=[8704,7168,6144,5632][c1],I=(A===48?[65536,51072,26880,20736]:[45312,38912,26368,23808])[c1],R=new Float32Array(S*6),N=new Float32Array(S*6),F=new Float32Array(S*8),B=new Uint16Array(S*6),Z=new Float32Array(I*3),$=new Float32Array(I*2);function l1(b,c,e,i){b.setAttribute(c,new M1.BufferAttribute(e,i).setUsage(M1.DynamicDrawUsage))}l1(C,"position",R,3),l1(C,"tangent3",N,3),l1(C,"amount",F,4),l1(e1,"position",Z,3),l1(e1,"shading",$,2);for(let b=0;b<S;b++){let c=2*b;B.set([c,c+1,c+2,c+2,c+1,c+3],6*b)}C.setIndex(new M1.BufferAttribute(B,1));let j=K(C,`
    attribute vec3 tangent3; attribute vec4 amount; varying vec4 style;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);
      vec2 dir=(mat3(modelViewMatrix)*tangent3).xy;
      vec2 normal=vec2(-dir.y,dir.x)/max(.00001,length(dir));
      bool flare=amount.w<0.;
      float width=amount.y*(flare?1.:(mode==3.?1.18:mode==2.?1.48:mode==1.?.64:1.));
      mv.xy+=normal*width*length(modelViewMatrix[0].xyz);
      style=amount;
      gl_Position=projectionMatrix*mv;
    }
  `,`
    varying vec4 style;
    void main(){
      float d=abs(style.x),s=style.z,f=style.w;
      float wiggle=.5+.5*sin(s*36.-now*4.+3.*sin(s*16.+now*3.));
      float ripple=.5+.5*sin(s*161.+now*10.)*noise;
      float w=clamp(d+.076*wiggle+.047*ripple,.0,1.);
      float intensity=exp(-5.3*w*w);
      float a=pow(max(0.,1.-d),1.2);
      float v=.58+intensity*.39+.13*wiggle;
      vec3 col=tint(v)*(1.26+intensity*1.63);
      if(mode==0.){col+=shine*exp(-d*39.)*2.14; a*=.75+.23*ripple;}
      if(mode==1.){col=mix(low,col,.48);a*=.64+.32*wiggle;}
      if(mode==2.){a*=.73+.27*cos(d*14.+s*7.);col+=tint(.46)*.51;}
      if(mode==3.){a=step(d,.53);col=mix(gold,shine,step(d,.17));}
      if(f<0.){
        float rad=length(vec2(style.x,2.*s-1.));
        a=pow(max(0.,1.-rad),3.)+.18*exp(-abs(2.*s-1.)*80.-abs(style.x)*3.2);
        col=mix(gold,shine,exp(-8.*rad))*(.47+2.7*exp(-rad*14.));
        if(mode==3.)a=floor(a*4.)*.25;
      }
      a*=abs(f)*life*.88;
      if(a<.002) discard;
      gl_FragColor=vec4(col,min(1.,a));FINAL
    }
  `,8,!0),X=K(e1,`
    attribute vec2 shading; varying vec3 local,view; varying vec2 tone;
    void main(){local=position;vec4 p=modelViewMatrix*vec4(position,1.);view=p.xyz;tone=shading;gl_Position=projectionMatrix*p;}
  `,`
    varying vec3 local,view;varying vec2 tone;
    void main(){
      float a=tone.y*life;
      if(a<.012)discard;
      vec3 n=normalize(cross(dFdx(view),dFdy(view))+vec3(0.,0.,.0000001));
      vec3 v=normalize(-view),l=normalize(vec3(-.53,.81,.65));
      float rim=pow(1.-sat(dot(v,n)),2.);
      float broad=pow(sat(dot(normalize(v+l),n)),14.);
      float hot=pow(sat(dot(reflect(-l,n),v)),44.);
      float engrave=smoothstep(.88,.96,sin(local.y*97.+sin(local.x*32.)+9.*local.z));
      float br=.19+.26*dot(n,l)+tone.x*.5+.14*broad;
      if(mode==3.)br=floor(br*3.)/3.;
      vec3 col=tint(br)*(.36+.83*tone.x)+shine*(hot*1.8+broad*.2+rim*.27);
      if(mode==0.)col+=gold*(engrave*.05+rim*.16);
      // Faceted enamel and relief pick up a moving strip of sky and the
      // light from the actual collision. The back face stays in shadow.
      vec3 r=reflect(-v,n);
      float strip=pow(sat(.5+.5*cos(r.x*5.+r.y*8.+.33*sin(now))),14.);
      float reflection=.11+.69*smoothstep(-.46,.83,r.y)+.41*strip;
      float pointLight=exp(-length(local-spark)*1.44)*strength*exp(-abs(age)*5.);
      if(tone.x>1.){
        float glass=pow(sat(.5+.5*sin(r.x*6.-r.y*3.+tone.x*7.+local.y*1.6)),4.);
        col=mix(low*.27,gold,.19+.48*glass+.23*rim);
        col+=shine*(.82*strip+.36*rim+hot+.17*broad)+gold*pointLight;
        if(tone.x>1.8){
          float ridge=sin(14.*local.y+7.*local.x+3.*sin(4.*local.z+now));
          col+=gold*(.18+smoothstep(.82,.99,ridge)*.29)+shine*(.33*rim+.18*strip);
          a*=.54+.29*rim;
        }
      }else if(tone.x>=0.&&mode!=3.){
        vec3 alloy=mix(low*.28,gold*.59,clamp(tone.x,.0,1.));
        col=mix(col*.5,alloy*reflection,.53)+shine*(.39*strip+.074*broad+.23*rim+.93*hot);
        col+=gold*(.27*rim+.081*engrave+pointLight)+shine*.12*pointLight;
      }
      if(mode==1.)col*=.72+.1*engrave;
      if(mode==2.)col=mix(col,tint(tone.x),.43);
      if(mode==3.)col=mix(col,low*.15,step(.49,rim));
      if(tone.x<0.){
        float polish=-tone.x;
        vec3 steel=mix(vec3(.09,.134,.18),shine*.48+vec3(.39,.425,.51),polish);
        vec3 reflection=reflect(-v,n);
        float sky=smoothstep(-.31,.53,reflection.y);
        float band=pow(abs(sin(reflection.x*4.+reflection.y*1.6+now*.5)),17.);
        float pattern=sin(local.y*52.+8.*sin(local.x*6.+local.y*4.)+sin(local.x*31.+local.z*5.));
        col=steel*(.11+sky*.27+polish*.21+polish*band*.5+.019*pattern)+hot*shine+rim*gold*.24;
        col=mix(col,low,.11);
        if(mode==3.)col=floor(col*8.)/8.;
      } else col*=.74;
      gl_FragColor=vec4(col,a); FINAL
    }
  `,5);if(t1){let b=K(e1,`
      varying float shade;
      void main(){
        float height=max(0.,position.y);
        vec2 p=position.xz+height*vec2(.31,-.23);
        shade=.21*exp(-height*.64);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,.083,p.y,1.);
      }
    `,`
      varying float shade;
      void main(){gl_FragColor=vec4(.001,.002,.006,life*shade);FINAL}
    `,2);b.name="Vault · projected shadow"}let q=new M1.InstancedBufferGeometry().copy(new M1.PlaneGeometry(2,2)),M=Math.max(42,Math.round((U?418:O?117:243)*s1)),k=wo(T.seed??2701);q.instanceCount=M,q.setAttribute("props",new M1.InstancedBufferAttribute(Float32Array.from({length:4*M},k),4)),K(q,`
    attribute vec4 props;
    varying vec2 coord;varying vec2 light;
    void main(){
      float x=props.x,y=props.y,z=props.z,w=props.w;
      float eventAge=age;float particleAge=fract(x+mix(now*(.16+.29*z),phase*(1.+floor(z*2.)),periodic));
      vec3 p,vel;
      float a=6.283*y+particleAge*(1.9+z)+now*mix(.4,1.,periodic);
      float rad=(.33+1.97*w)*(.7+.43*sin(particleAge*3.14));
      float f=sin(particleAge*3.14159);
      float width=.004+.018*pow(w,3.);
      if(z<.71&&strength>.01){
        particleAge=sat((eventAge-.081*x)/(.74+.47*z));
        a=6.2831853*y;
        vec3 axis=vec3(cos(a),sin(a),z*2.-.56);
        float speed=(.91+2.88*w)*strength;
        p=spark+axis*speed*particleAge+vec3(0.,2.31*particleAge-3.98*particleAge*particleAge,0.);
        vel=axis*speed+vec3(0.,2.31-7.96*particleAge,0.);
        f=smoothstep(.0,.08,particleAge)*(1.-smoothstep(.15,.98,particleAge));
        p.y=max(.092,p.y);width*=1.33;
      }else{
        p=vec3(rad*cos(a),.12+4.71*particleAge,rad*sin(a))+.36*vec3(spark.x,0.,spark.z);f*=.54;
        vel=vec3(-rad*sin(a),1.7,rad*cos(a));
      }
      p.xz+=force*particleAge*particleAge*.13+noise*.048*vec2(sin(now*4.+y*29.),cos(x*79.+now*5.));
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec2 dir=(mat3(modelViewMatrix)*vel).xy;dir/=max(.01,length(dir));
      mv.xy+=(dir*position.y*(mode==3.?1.4:2.2+x*2.5)+vec2(-dir.y,dir.x)*position.x)*width*length(modelViewMatrix[0].xyz)*(mode==3.?2.:1.);
      gl_Position=projectionMatrix*mv;
      coord=position.xy;light=vec2(f,.36+.67*w);
    }
  `,`
    varying vec2 coord;varying vec2 light;
    void main(){
      float d=abs(coord.x)+coord.y*coord.y;
      float a=mode==3.?step(d,.91):exp(-3.2*d);
      gl_FragColor=vec4(tint(light.y)*3.1,light.x*a*life);FINAL
    }
  `,11,!0);let v=new Set([34,70,71,72,75,78,97]),h=A===72,d=v.has(A),f,y;if(d){f1.shadow=o1(h?1:0);let b=`
      uniform float shadow;
      float stoneNoise(vec3 p){
        vec3 a=floor(p),b=fract(p);
        b=b*b*(3.-2.*b);
        float n=dot(a,vec3(1.,57.,113.));
        return mix(mix(mix(hash(n),hash(n+1.),b.x),mix(hash(n+57.),hash(n+58.),b.x),b.y),
          mix(mix(hash(n+113.),hash(n+114.),b.x),mix(hash(n+170.),hash(n+171.),b.x),b.y),b.z);
      }
    `;f=K(new M1.SphereGeometry(1,[80,56,40,28][c1],[48,36,26,18][c1]),`
      varying vec3 local,eye,normalV;
      void main(){
        local=position;normalV=normalMatrix*normal;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        eye=-mv.xyz;gl_Position=projectionMatrix*mv;
      }
    `,b+`
      varying vec3 local,eye,normalV;
      void main(){
        vec3 p=normalize(local),n=normalize(normalV),v=normalize(eye);
        float cloud=stoneNoise(p*3.4)+.48*stoneNoise(p*8.6)+.28*stoneNoise(p*19.4);
        float strata=stoneNoise(p*38.1)+.57*stoneNoise(p*88.3);
        float scar=pow(1.-abs(sin(cloud*13.+p.y*6.)),4.)*strata;
        vec2 rough=vec2(dFdx(strata),dFdy(strata));
        vec3 dent=normalize(n+vec3(rough*(shadow>.5?.76:.17),0.));
        float angle=sat(dot(v,n));
        float edge=pow(1.-angle,3.);
        vec3 L=normalize(vec3(-.92,.36,-.31+.8*(1.-shadow)));
        float light=sat(dot(dent,L));
        float rim=sat(dot(n,normalize(vec3(-.95,.23,-.33))));
        vec3 color;
        if(shadow>.5){
          float ridge=pow(rim,2.4);
          vec3 surface=vec3(.004,.003,.008)+mix(low,gold,.12)*(.03+.19*light)*cloud;
          surface+=low*.21*scar+vec3(.073,.021,.024)*strata*light;
          color=surface+gold*(.18*ridge+edge*(.47+rim))*(.44+cloud*.62);
          color+=shine*pow(1.-angle,8.)*(.25+.64*ridge);
          color+=gold*scar*pow(light,4.)*.52;
        }else{
          float sheen=pow(sat(dot(normalize(v+L),dent)),45.);
          color=mix(low,gold,.17+.36*light+.19*cloud);
          color+=shine*(sheen+.28*edge)+gold*(.06*scar+.38*edge);
        }
        if(mode==3.)color=floor(color*9.)/9.;
        if(mode==1.)color*=.76;
        if(mode==2.)color+=gold*.33*edge;
        gl_FragColor=vec4(color,life);FINAL
      }
    `,5),h&&(y=K(new M1.PlaneGeometry(2,2),`
      varying vec2 uv0;
      void main(){
        uv0=position.xy;
        vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.);
        mv.xy+=uv0*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*mv;
      }
    `,b+`
      varying vec2 uv0;
      void main(){
        vec2 u=uv0;
        float r=length(u),a=atan(u.y,u.x+.00001);
        vec3 q=vec3(u/max(.001,r),now*.43);
        float shape=stoneNoise(q*3.4)+.53*stoneNoise(q*7.77)+.31*stoneNoise(q*19.9);
        float sun=stoneNoise(vec3(u*8.7,now*.44))+.41*stoneNoise(vec3(u*22.,now*.91));
        float radius=.529+.006*shape;
        float d=r-radius;
        float halo=exp(-abs(d)*9.)*pow(max(0.,shape),2.);
        float threads=pow(abs(sin(72.*a+shape*17.+now)),9.)*halo;
        float upper=exp(-abs(d)*68.)+exp(-abs(d-.048*shape)*116.)*.59;
        vec3 c=gold*(halo*.54+threads*.32+upper*.92)+shine*exp(-abs(d)*149.)*1.41;
        c+=mix(low,gold,sun)*(.6+sun)*(1.-smoothstep(-.02,.0,d));
        c+=gold*exp(-abs(u.y+.072)*57.)*exp(-abs(d)*5.)*.46;
        float opacity=(1.-smoothstep(.76,1.,r))*life;
        if(mode==3.)c=floor(c*6.)/6.;
        if(mode==1.)c*=.75;
        gl_FragColor=vec4(c,opacity);FINAL
      }
    `,4,!0))}function g(b,c){f.position.set(...b),f.scale.setScalar(c),f.rotation.y=T.loop?J*f1.phase.value:f1.now.value*.26,f.rotation.z=.21*_(f1.now.value)}function z(b,c){C.setDrawRange(0,b*6),e1.setDrawRange(0,c),C.index.clearUpdateRanges(),C.index.addUpdateRange(0,b*6),C.index.needsUpdate=!0;for(let e of[C,e1])for(let i of Object.values(e.attributes)){let o=(e===C?b*2:c)*i.itemSize;i.clearUpdateRanges(),o>0&&(i.addUpdateRange(0,o),i.needsUpdate=!0)}j.visible=b>0,X.visible=c>0}return{uni:f1,steps:L,detail:t1,globe:g,corona:y,capacity:S,triCap:I,lines:C,stone:e1,positions:R,offset:N,amount:F,indices:B,verts:Z,types:$,upload:z}}function Ho({tri:P,line:T,tube:_,gem:V,flare:x,stroke:J,sub:A,lerp:U,polar:O,hor:D,each:W,detail:c1,steps:L,random:t1}){let{sin:s1,cos:o1,PI:H,max:a1,min:n1,hypot:f1}=Math,i1=2*H,K=(q,M)=>[q[1]*M[2]-q[2]*M[1],q[2]*M[0]-q[0]*M[2],q[0]*M[1]-q[1]*M[0]],C=q=>{let M=f1(...q)||1;return q.map(k=>k/M)},e1=(q,M)=>[M[0]-q[0],M[1]-q[1],M[2]-q[2]],S=(q,M,k)=>A(q,k*M[0],k*M[1],k*M[2]),I=(q,M,k,v,h)=>{P(q,M,k,h),P(q,k,v,h)};function R(q,M,k=.62,v=c1?22:13,h=c1?6:4,d=[0,0,1]){if(M<=2e-4)return;let f,y=q(0),g=y;for(let z=0;z<=v;z++){let b=z===v?g:q((z+1)/v),c=C(e1(y,b)),e=K(c,d);f1(...e)<1e-5&&(e=K(c,[0,1,0])),e=C(e),d=C(K(e,c));let i=[];for(let o=0;o<h;o++){let l=i1*o/h;i.push(S(S(g,e,M*o1(l)),d,M*s1(l)))}if(f)for(let o=0;o<h;o++){let l=(o+1)%h;I(f[o],f[l],i[l],i[o],k)}f=i,y=g,g=b}}function N(q,M,k,v=0,h=i1,d=0,f=.65){if(M<.002||Math.abs(h)<.002)return;let y=g=>A(q,M*o1(v+h*g),M*s1(v+h*g)*o1(d),M*s1(v+h*g)*s1(d));R(y,k,f,a1(5,Math.ceil(L*Math.abs(h)/i1)),c1?6:4,[0,-s1(d),o1(d)]),J(L,.33*k,.68,g=>A(y(g),0,-k*s1(d),k*o1(d)))}function F(q,M,k,v=0,h=.48,d=n1(.32,k*.67)){if(n1(M,k,d)<.001)return;let f=(e,i,o)=>A(q,e*o1(v)-i*s1(v),e*s1(v)+i*o1(v),o),y=(e,i,o)=>{let l=n1(e,i)*.29;return[[-e+l,-i],[e-l,-i],[e,-i+l],[e,i-l],[e-l,i],[-e+l,i],[-e,i-l],[-e,-i+l]].map(([s,n])=>f(s,n,o))},g=n1(.08,M*.18,k*.26),z=y(M,k,d*.69),b=y(M,k,-d),c=y(M-g,k-g,d);for(let e=0;e<8;e++){let i=(e+1)%8;I(b[e],b[i],z[i],z[e],h*.72),I(z[e],z[i],c[i],c[e],.82),P(c[e],c[i],f(0,0,d+.009),h),P(b[i],b[e],f(0,0,-d),h*.55)}if(M>.23&&k>.052)for(let e of[-1,1]){let i=e*(k-g)*.74;T(f(-M*.8,i,d+.012),f(M*.8,i,d+.012),n1(.022,.11*k),.7)}}function B(q,M,k,v=0,h=0,d=.69,f=!0){if(k<5e-4)return;let y=C(e1(q,M)),g=C(K(y,Math.abs(y[2])>.94?[0,1,0]:[0,0,1])),z=K(g,y),b=S(g,g,o1(h)-1);g=S(b,z,s1(h));let c=K(g,y),e,i=c1?10:6;for(let o=0;o<=i;o++){let l=o/i,s=s1(H*l),n=k*s*(.63+.67*l),a=S(U(q,M,l),g,v*s),u=S(a,c,-n*.23),r=[S(u,g,-n),S(a,c,n*.45),S(u,g,n)];e&&(I(e[0],r[0],r[1],e[1],d*.74),I(e[1],r[1],r[2],e[2],d),I(e[0],e[2],r[2],r[0],d*.46),f&&T(e[1],r[1],n1(.024,k*.23),.83)),e=r}}function Z(q,M,k=0,v=1,h=6){if(M<.002)return;let d=O(q,M*1.25*v,k+H/2),f=O(q,-M*v,k+H/2),y=g=>O(q,.71*M*o1(g),k,.71*M*s1(g));W(h,(g,z)=>{let b=y(g),c=y(g+i1/h);P(b,c,d,1.22+.33*t1(z)),P(c,b,f,1.08+.31*t1(z+1)),z%2===0&&T(b,d,n1(.035,.12*M),.72)}),x(d,.56*M,.84)}function $(q,M,k,v,h=.8,d=L){if(M<=1e-4||h<=.001)return;let f,y=q(0),g=y,z=b=>v+k*b+.17*s1(8*b+v);for(let b=0;b<=d;b++){let c=b/d,e=b===d?g:q((b+1)/d),i=C(e1(y,e)),o=C(K(i,[.03,0,1])),l=K(o,i),s=z(c),n=M*Math.sqrt(a1(0,4*c*(1-c)))*(.92+.079*s1(c*19+v)),a=S(S([0,0,0],o,n*o1(s)),l,n*s1(s)),u=[S(g,a,-1),S(g,l,n*.38),S(g,a,1)];f&&(I(f[0],f[1],u[1],u[0],1.86),I(f[1],f[2],u[2],u[1],2.08),T(u[2],f[2],n1(.047,M*.28),h),T(u[0],f[0],n1(.028,M*.15),h*.61)),f=u,y=g,g=e}J(d,M*.43,h*.65,q,.94)}function l1(q,M,k,v=9,h=1){W(v,(d,f)=>{let y=M*(.83+.24*t1(f)),g=.59+.59*t1(f+33),z=(e,i)=>{let o=d+k+.53*g*e+1.79*i*h*s1(H*e*.81)/v,l=.57*o1(d*3+k)*e+e*(1-h)+.39*s1(H*e)+.17*i*i*e-.18*e**4;return O(q,y*e*(1-.19*i*i),o,M*l)},b=c1?13:7;for(let e=0;e<b;e++){let i=e/b,o=(e+1)/b;for(let l of[-1,-.5,0,.5]){let s=.41+.28*(1-l*l)+.27*i;I(z(i,l),z(o,l),z(o,l+.5),z(i,l+.5),s)}T(z(i,-1),z(o,-1),.027*M,.87),T(z(i,1),z(o,1),.021*M,.63),T(z(i,0),z(o,0),.019*M,.84)}let c=z(1,0);x(c,.19*M,.71)}),V(A(q,0,0,.24*M),.19*M)}function j(q,M,k,v,h,d){if(k<.001)return;let f=z=>{let b=s1(H*z);return A(U(q,M,z),-h*v*b*.26,-v*b,.29*b+.08*b*s1(d+z*7))},y=(z,b)=>{let c=k*Math.pow(a1(0,s1(H*z)),.64)*(.8+.24*z);return A(f(z),-h*b*c*.32,b*c,-c*(.41+.34*b))},g=c1?20:9;for(let z=0;z<g;z++){let b=z/g,c=(z+1)/g;for(let e of[-1,1]){let i=e>0?.47:.79;I(f(b),y(b,e),y(c,e),f(c),i),c1&&z>1&&z<g-2&&T(f(b-.074),y(c,e),.011,.51)}}J(g,k*.16,.98,f,.77),J(g,k*.21,.92,z=>y(z,1),.81)}function X(q,M,k,v=0){if(k<.02)return;let h=d=>A(q,0,d*k);_(q,h(1),M,M*.83,.32,10,v);for(let d of[.06,.19,.84,.97])_(h(d-.026),h(d+.026),M*1.26,M*1.26,.78,10,v);W(5,d=>T(D(h(.1),M,d+v),D(h(.91),M*.87,d+v),M*.09,.62)),Z(h(1.02),M*.87,0,1.48)}return{rail:R,hoop:N,plate:F,leaf:B,crystal:Z,ribbon:$,bloom:l1,column:X,quad:I,feather:j}}function Xo({sub:P,lerp:T,polar:_,hor:V,line:x,arc:J,stroke:A,flare:U,gem:O,tube:D,spike:W,rail:c1,plate:L,hoop:t1,leaf:s1,crystal:o1,ribbon:H,each:a1,sides:n1,random:f1,detail:i1,steps:K}){let{sin:C,cos:e1,PI:S,min:I,max:R}=Math,N=2*S;function F(k,v,h=0,d=0){if(v<.012)return;let f=(g,z,b=0)=>P(k,g*e1(z),g*C(z)*e1(d)-b*C(d),g*C(z)*C(d)+b*e1(d));t1(k,v,.047*v,h,N,d,.47),J(k,v*.797,h,N,.023,.82,d);let y=v<.55?6:12;a1(y,(g,z)=>{let b=g+h,c=f(.85*v,b),e=f(.98*v,b);if(x(c,e,.026,.87),x(c,f(.91*v,b+.083),.014,.82),z%2===0&&(x(f(v*.765,b),f(v*.765,b+N/3),.016,.63),O(f(.939*v,b,.071*v),v*.049,.84),v>.62&&J(k,1.08*v,b-.36,.72,.046,.82,d,.91)),i1&&v>.65)for(let i=1;i<=4;i++)x(f(.89*v,b+i*.104),f((.956-.04*(i%2))*v,b+i*.104),.016,.7)}),U(k,v*.97,.32)}function B(k,v,h,d=16){if(v<.02)return;t1(k,v*.795,v*.083,0,N,0,.47),t1(k,v*.578,v*.033,0,N,0,.71);let f=P(k,0,0,.096*v);J(f,v*.759,0,N,.026,.77),a1(d,(y,g)=>{let z=y+h,b=_(k,v*.801,z),c=_(k,v*.986,z);D(b,c,v*1.72/d,v*1.17/d,.51,5,S*.21),g%2===0&&(c1(e=>_(k,v*(.14+.62*e),z+.37*C(S*e)),.037*v,.58,9,4),x(_(f,.63*v,z),_(f,.829*v,z),.029,.83),O(_(f,v*.68,z),.04*v))}),D(P(k,0,0,-.17),P(k,0,0,.19),.25*v,.19*v,.42,12),o1(P(k,0,0,.19),v*.174,h,1.06,8)}function Z(k,v,h=.44,d=.125,f=0,y=22){let g=z=>P(T(k,v,z),0,-C(z*S)*h,.18*C(z*S*2+f)*C(S*z));A(y,.13,.14,g);for(let z=0;z<y;z++){let b=g(z/y),c=g((z+1)/y),e=T(b,c,.5),i=Math.atan2(c[1]-b[1],c[0]-b[0]),o=l=>{let s=d*C(l*N)*(z%2?.42:.74),n=e1(N*l),a=T(b,c,.5+.51*n);return P(_(a,d*.35*n,i),-C(i)*s,e1(i)*s,d*C(l*N)*(z%2?.88:.21))};c1(o,d*.204,.59,i1?10:7,4),i1&&A(8,d*.159,.79,l=>P(o(l),0,0,d*.18)),z%5===0&&U(e,.19,.49)}}function $(k,v,h=.06,d=0){if(h<.001)return;let f=y=>{let g=C(y*S);return P(T(k,v,y),g*(.22*C(y*37+d*11)+.089*C(y*138-d*17)),g*.14*e1(y*67-d*13),g*.17*C(y*57+d*6))};A(47,h*3.14,.32,f,.69),A(47,h,1.18,f,.47);for(let y=0;y<5;y++){let g=.15+.128*y;A(10,.47*h,.63,z=>P(f(g+z*.21),z*(f1(y+44)-.5)*1.37,.11*C(z*7)*z,.43*z),.94)}U(v,6*h)}function l1(k,v,h,d=0){let f=P(k,.26*v*h*C(d*2),0,.23);n1(y=>{let g=z=>P(k,(z-.5)*v*2,y*v*.55*h*C(S*z),.14*C(S*z));c1(g,v*.044,.62,K),A(K,v*.051,.94,z=>P(g(z),0,0,.05),.78),a1(11,(z,b,c)=>{b>0&&s1(g(c),P(g(c),(c-.5)*.51,y*v*(.15+.19*C(c*S)),.08),.049*v,y*.079,.32,.71)})}),t1(f,.405*v*h,.051*v*h,0,N,0,.84),a1(24,(y,g)=>x(_(f,.19*v*h,y),_(f,(.31+.079*f1(g))*v*h,y+.19),.039,.92)),o1(f,v*.187*h,d*.25,1.56),U(P(f,0,0,.21),.81*v*h,.98)}function j(k,v,h,d=0){if(!(v<.02)){for(let f of[-.16,0,.13])t1(P(k,0,v*f),v,v*(f===0?.12:.049),0,N,S/2,.67);a1(10,(f,y)=>{let g=f+.34*d,z=V(k,v,g),b=(.56+.64*h)*(y%2?.61:1)*v,c=V(k,v*(1.55-.61*h),g,b);s1(z,c,v*.23,.061*v,-g+S/2,.86),o1(c,v*.079,0,1.24),c1(e=>V(k,v*(1+.14*C(S*e)),g+N/10*e,.23*v+.18*v*e1(N*e)),v*.042,.57,9),O(V(k,1.14*v,g,.046*v),v*.089)})}}function X(k,v,h=1){let d=(f,y)=>P(k,h*(f*e1(v)-y*C(v)),h*(f*C(v)+y*e1(v)));D(d(0,-1.82),k,.078*h,.126*h,.29,9);for(let f=0;f<8;f++)D(d(0,-1.72+f*.16),d(0,-1.67+f*.16),.123*h,.12*h,.76,9);L(k,.73*h,.343*h,v,.26),n1(f=>{L(d(.65*f,0),.132*h,.41*h,v,.72),L(d(.41*f,0),.039*h,.371*h,v,.78)}),o1(P(k,0,0,.33*h),.183*h,v)}function q(k,v,h){B(k,v,h*.5,24),t1(k,.996*v,.031*v);let d=P(k,0,0,.17);a1(60,(f,y)=>{let g=y%5===0;x(_(d,v*.95,f),_(d,v*(g?.793:.91),f),g?.046:.018,g?1.12:.59),g&&O(_(d,v*.745,f),.034*v)});for(let[f,y]of[[-2*h,.77],[-h,.52]])s1(d,_(d,v*y,f),.062*v,0,.13,.88);U(d,v*.79,.42)}function M(k,v,h,d,f){let y=(g,z)=>[k+g*d+.13*g*C(f+z*7),v+h*z-.36*g*g,.46*g*e1(g*8+f+z*4)];for(let g=0;g<13;g++){let z=g/12;A(23,.026,g%3?.64:1,b=>y(z,b),.22),g!==12&&H(b=>y(z+.04,b),.1,1.62,f+z*2,.48,18)}}return{seal:F,gear:B,chain:Z,bolt:$,eye:l1,crown:j,hammer:X,timepiece:q,curtain:M}}var{sin:q1,cos:$1,abs:Yt,PI:V1,min:Zt,max:yt,exp:Fo}=Math,E1=2*V1;function Yo(P){let{k:T,random:_,seed:V,sub:x,polar:J,hor:A,lerp:U,each:O,sides:D,o:W,stroke:c1,line:L,arc:t1,flare:s1,gem:o1,tube:H,tri:a1,u:n1,ring:f1,sword:i1,anchor:K,tablet:C,pin:e1,pedestal:S,low:I,up:R,left:N,pulse:F,pivot:B,rail:Z,plate:$,hoop:l1,leaf:j,crystal:X,ribbon:q,cycle:M,bloom:k,column:v,seal:h,gear:d,chain:f,bolt:y,eye:g,crown:z,t:b,h:c,w:e,v:i,z:o,a:l,b:s,c:n,lag:a,kick:u}=P;switch(T){case 0:{let r=[0,.74+1.94*l-.18*s+.12*u,0],t=.64+.71*l;h(I,1.98,-e,V1/2),z(r,t,s,b),D(p=>{let m=x(r,p*t,0,0),w=U(m,[p*2.56,.39,.2],n);f([p*2.89,.25,-.72],w,.12+.38*s,.093,b,15),X(w,.16,p*.29)}),F(r);break}case 1:{D(r=>{let t=[-3.1*r,.59,-.34],p=[(2.07+s)*r,3.8+.67*s,.45];f(t,p,1.42*(1-s)+.09+.13*u,.173,b,29);for(let m of[t,p])l1(m,.31,.069,.4,5.25,.39*r),X(x(m,0,.24),.146)}),h(W,1.57-.54*s+.17*u,.41*e),X(W,.87-.32*s,.31*i),F(W);break}case 2:{D(r=>{let t=[r*(1.93-.54*s+.49*n),2.48,.33*r*i];X(t,.76,r*.29*o),h(t,1.01,e*r,.39*r),q(p=>[r*(2.37*q1(V1*p)+1.42*n),2.51+q1(E1*p)*1.51*(1-.32*s),r*.72*$1(E1*p)+.19*i],.24-.12*n,4.7*r,e+r),s1(x(t,0,.84),.55)}),F(W);break}case 3:{let r=[.33*i,1.19+2.32*l-.46*s-.88*n+.14*u,.26*o];K(r,1.01),f(I,x(r,0,-.7),.12,.129,b,13);let t=n1(c,.21,B)*(1-n1(c,.49,.79));D(p=>y(x(r,p*(1.74+.31*q1(b)),2.35),x(r,0,1),.115*t,b+p)),y(r,I,.146*t,b),f1(I,.58+1.71*n,e),F(I,2);break}case 4:{O(3,(r,t)=>{let p=(t-1)*1.92,m=n1(c,.31+.15*t,.44+.15*t),w=[p,2.52+.21*q1(b+t)-1.81*m,0];f([p,5.05,0],x(w,.31*m,.57),.22,.11,b,14),$(w,.59,.5,.18*m),l1(x(w,.49*m,.48),.43,.083,-.12+m,V1*1.17,.54*m),X(x(w,0,0,.37),.19+.13*m),q(G=>x(w,.49*q1(G*7+b+t)*G,3.54*G*m,.37*$1(G*6+b)),.31*m,3.2,b+t)}),F(W);break}case 5:{let r=[-2.65+5.14*s-4.23*n,2.38+.53*i,.36*o];f(N,r,.44+.38*o,.111,b,19),D(t=>j(r,x(r,.91,.39*t),.146,.23*t,.26,.81)),O(3,(t,p)=>q(m=>[6.9*m-3.45,1.03+.41*p+(.36+.61*s)*q1(7*m+e+p),p*.42-.66+.34*$1(e+5*m)],.41,2.63,b+p)),F([2.62,2.15,0],1.61);break}case 6:{f([-2,.55,.13],[2,.55,.13],-.82,.13,b,19),f1(I,1.92,e),D(r=>{let t=p=>A(I,.57+.31*q1(V1*p),r*(p*6.28+e),3.22*s*p);Z(t,.096*s,.42),O(7,(p,m,w)=>j(t(w),A(t(w),1.01*s,p+e,.47*s),.24*s,.3*s,p))}),k([0,.52+3.19*s,0],.24+1.17*n1(c,.36,.78),e,11,s),F([0,3.69,0]);break}case 7:{let r=p=>[-2.91+5.82*p,3.29-q1(V1*p)*(1.23+.32*i),.34*q1(5*p+e)];D(p=>{v([p*2.91,.1,0],.24,3.64+.16*i),f([-2.91,3.29,.56*p],[2.91,3.29,.56*p],1.23+.32*i,.143,b,24)}),O(15,(p,m)=>$(r(m/14),.205,.113,.2*q1(m+e),.48,.49));let t=p=>x(r(.5+.5*$1(e-p*1.38)),0,.39);e1(t(0),.29),q(t,.211,2.72,b),s1(t(0),1.69,1.53),D(p=>{c1(41,.044,.88,w=>x(r(w),0,.19,.41*p));let m=x(r(p>0?1:0),0,.67);X(m,.31,.14*i),s1(m,1.31,.45+.64*(1+p*o)*.5)});break}case 8:{let r=m=>[-2.51+5.02*m,2.49-.33*$1(9*E1*m),.32*q1(9*E1*m)];D(m=>q(w=>[5.46*w-2.73,2.47+m*(.29-.18*n)+.09*q1(w*9+b),.09*m],.18,2.71,e)),c1(113,.043,1,m=>r(m*s));let t=r(s);j(x(t,.68,1.96),t,.087,.013,.15,.87);let p=x(t,.68,1.96);l1(p,.145,.028),q(m=>x(U(p,N,m),0,.41*q1(m*9+e)*q1(m*V1),.64*q1(m*V1)),.079,3,b),F(t);break}case 9:{let r=t=>A(I,1.91-t*.98,t*14+V,1.44*t);Z(r,.119,.45,72),c1(86,.11,1,t=>r(t*s)),e1(r(s),.26),O(13,t=>{let p=A(I,2.21,t);j(p,A(I,2.71-2.24*n,t+.34,1.02+2.26*n),.25,-.47,t,.89)}),F(r(1));break}case 11:{D(t=>{let p=[t*.91,1.41,0];C(p,1.06,t*(.56-.34*s));for(let m=0;m<4;m++)$(x(p,0,.32+m*.041,.12),.943,.046,t*(.62-.36*s+.057*m),.65);q(m=>[t*(1.62*m+.19*q1(6*m+e)),1.78+1.74*m*s,.47*q1(m*5+b)],.103*s,3,e)});let r=[0,1.67+1.59*s,0];O(9,(t,p)=>{let m=G=>J(r,s*(1.11+.47*q1(5*G)),G,.4*$1(3*G+b)),w=t+.52*b;e1(m(w),.113*s),L(m(w),m(w+E1/9),.026*s)}),l1(r,1.88*s,.051,0,E1,.46*i),h(r,.63*s,-e,.31),F(r);break}case 12:{let r=Fo(-((c-.292)**2)*284)+Fo(-((c-.68)**2)*271),t=p=>{let m=p*E1,w=.066+.024*r;return x(W,16*w*q1(m)**3,w*(13*$1(m)-5*$1(2*m)-2*$1(3*m)-$1(4*m)),.16*$1(m*3))};O(12,(p,m)=>{let w=p+.24*i,G=J(W,1.43+.51*r,w,.29*$1(p*3+e));$(G,.398,.181,w+V1/2+.92*r),j(G,J(W,2+.53*r,w+.32),.127,.16,w),X(x(G,0,0,.18),.097,w)}),Z(t,.101,.84,52),c1(55,.13,1,t),X(W,.45+.25*r,.28*i),s1(W,2.18,r),F(W);break}case 13:{let r=[1.36*i,2.43+i*i*.41,.36*o],t=[r[0]+i*1.44,.15,.29*o];f([0,5.46,0],x(r,0,.81),.14,.095,b,13),X(r,.77,.31*i,1.08,9);for(let p of[-1,1])l1(x(r,0,p*.53),.53,.084,0,E1,V1/2);O(6,p=>Z(m=>A(r,.52+.19*q1(V1*m),p,-.53+1.06*m),.046,.56,10)),O(9,(p,m)=>{let w=A(t,1.21,p);L(r,w,.21,.11),q(r1=>U(r,w,r1),.21,1.6,b+p,.11,19);let G=M(c*3+m*.618);o1(U(r,w,G),.071*q1(V1*G))}),s1(r,1.33),s1(t,1.59,.48),t1(t,1.27,0,E1,.071,.66,V1/2);break}case 14:{let r=[0,2.54,-1.45+1.45*s+.91*n];i1(r,V1+.31*i,1.14),l1(W,2.02,.126),O(14,(t,p)=>{let m=n1(c,B,B+.18+.176*_(p)),w=J(W,1.51+1.1*m,t+m*.24,(.3+_(p))*m),G=U(W,w,m);a1(G,J(w,.58,t+V1/2+m),J(w,-.58,t+V1/2+m),1.23+.34*_(p)),L(G,w,.021,.64),X(w,.139+m*.061,t+m*3)}),F(W);break}case 15:{S(.92,.12);let r=[0,1.46,0];H(I,r,.18,.61,.41,14),l1(r,.68,.079,0,E1,V1/2),O(5,(t,p)=>q(m=>A(r,.49+.26*m*q1(e+m*7),t+b+5*m,2.14*s*m),.19*s,3.51,b+p)),g([0,3.63,0],1.83,n1(c,.28,.61),b),F([0,3.63,0]);break}case 16:{let r=n1(c,.09,.68),t=A(I,1.89,E1*r,1.16);H(I,t,.08,.159,.59,9),O(6,(p,m)=>q(w=>A(t,.33*(1-w),p+w*6-b*2,1.46*w),.142,3,b+m)),t1(I,1.91,0,E1*r,.14,1,V1/2),O(21,(p,m,w)=>{let G=n1(r,w,w+.08);q(r1=>A(I,1.93+.18*q1(6*r1+b*3),p+r1*.27,r1*(.76+.31*q1(4*b+m))*G),.16*G,2,b+m)}),F(A(I,1.9,E1*n1(B,.09,.68)));break}case 17:{let r=[1.94,2.02,2.16,2.35,3.46,3.98,4.27,4.36],t=[1.43,1.44,1.29,1.16,1.02,.83,.47,.12];for(let m=1;m<r.length;m++)H([0,r[m-1],0],[0,r[m],0],t[m-1],t[m],.53,26);for(let m of[1,3,5,6])l1([0,r[m],0],t[m],.063,0,E1,V1/2);O(12,m=>j(A([0,2.34,0],1.17,m),A([0,3.78,0],.94,m),.146,.19,m));let p=[1.13*q1(e)*Fo(-yt(0,a)*5),1.82,0];H(R,p,.062,.088,.36),o1(p,.32),O(5,(m,w)=>{let G=n1(a,.052*w,.59+.052*w);t1([0,1.89-1.74*G,0],1.27+2.26*G,0,E1,.09,q1(V1*G),V1/2)}),F([1.13,1.92,0]);break}case 18:{let r=[0,3.71-2.83*s+1.35*n+.16*u,0];S(1.98,.14),l1(x(r,0,.94),.96,.171),d(r,.71,e*.4),$(r,1.16,.33),H(x(r,0,-.31),x(r,0,-.54),.9,1.17,.46,14),h([0,.389,0],1.74*n1(c,.48,.67),.32*e,V1/2),F([0,.38,0],1.97);break}case 19:{D(r=>{X([r*(.43+.94*s),1.34-.28*s,0],.83,-r*.63*s);let t=p=>[r*q1(p*6)*.46,1.22+2.91*p*s,.23*$1(p*7)];Z(t,.086*s,.51),O(7,(p,m,w)=>j(t(w),A(t(w),1.07*s,p,.51*s),.21*s,.29*s,p))}),k([0,1.22+s*2.91,0],.16+1.03*n,.37*b),F([0,1.41,0]);break}}}var{sin:x1,cos:eo,abs:bt,PI:v1,min:Kt,max:Qt,exp:$t}=Math,mo=2*v1;function Zo(P){let{random:T,k:_,sub:V,polar:x,hor:J,lerp:A,each:U,sides:O,o:D,floor:W,line:c1,arc:L,flare:t1,gem:s1,tube:o1,globe:H,u:a1,sword:n1,pin:f1,pedestal:i1,cycle:K,low:C,up:e1,pulse:S,pivot:I,rail:R,plate:N,hoop:F,leaf:B,crystal:Z,ribbon:$,column:l1,seal:j,gear:X,chain:q,bolt:M,hammer:k,timepiece:v,t:h,h:d,w:f,v:y,z:g,a:z,b,c,d:e}=P;switch(_){case 20:{v(D,2.27,-f);for(let i of[-1,1])X(V(D,i*1.04,-.46,-.22),.571,i*f*2,12);B(V(D,0,0,.25),x(D,1.56,6*f,.25),.061,.12,.15),L(D,2.44,f,5.74,.073,.95,0,.65),j(V(D,0,0,.31),.48,-f,.28);break}case 21:{let i=v1*b,o=(l,s=0,n=0)=>V(D,s*eo(i)-l*x1(i),l*eo(i)+s*x1(i),n);for(let l of[-1,1]){let s=o(1.86*l);N(s,1.13,.124,i,.51,.51);for(let a of[-1,1])o1(o(-1.85,.89*l,.31*a),o(1.85,.89*l,.31*a),.084,.086,.51,8);let n=o(l*.17);o1(s,o(l*1.32),.73,.67,1.34,14),o1(o(l*1.32),n,.67,.085,1.51,14),o1(n,D,.085,.081,.79,9)}U(85,(l,s,n)=>{let a=1.69-3.38*K(n+d*2.7),u=.23*a*a,r=o(a,.72*u*eo(l),.18+.43*bt(a)+.07*x1(l));f1(r,.041*x1(v1*K(n+d*2.7)))}),S(D);break}case 22:{F(D,2.19,.079);let i=2.1*h;B(D,x(D,2.12,i),.14,.11,.08,.91),U(12,(o,l,s)=>{let n=a1(d,.1+s*.51,.42+s*.43),a=x(D,1.89-1.42*n,o+n*4+y*.28,.51*n*x1(o+h)),u=x(D,.34,o+3*n);N(a,.151,.208,o+n,.57),s1(V(a,0,0,.19),.067),$(r=>V(A(a,u,r),.29*x1(v1*r)*eo(o),.29*x1(v1*r)*x1(o),.36*x1(v1*r)),.118*n,2.31,h+o)}),Z(D,.43,-h),S(D);break}case 23:{let i=a1(d,.06,.33),o=a1(d,.61,.81);v(D,1.53,v1*(i+o)),U(26,(l,s,n)=>{let a=1.31+T(s)*2.59,u=[(n-.49)*6.21,5.16-(5.16-a)*i-(a-.37)*o,1.37*x1(l*4)];Z(u,.12+.17*T(s+61),l+i*2+o*4,1.49),c1(u,V(u,0,.39*x1(v1*o)),.067),s%4===0&&L([u[0],.14,u[2]],.78*c,0,mo,.041,1-c,v1/2)}),S(C,2.2);break}case 24:{N([0,4.91,0],2.65,.132),U(9,(i,o,l)=>{let s=[(l-.45)*5.11,4.89,.81*x1(3*l)],n=2.2+1.79*l,a=r=>x(s,n,-v1*.5+.61*x1((f-r)*(2+o)),.39*eo((f-r)*(2+o))),u=a(0);o1(s,u,.019,.019,.69,6),c1(s,u,.022),F(s,.116,.032),Z(u,.29+.067*x1(o*3),.19*x1(f)),t1(u,1.07),$(r=>a(.19*r),.094,1.2,o+f)});break}case 25:{let i=o=>-1.64+2.86*(a1(o,.061,.49)-a1(o,.49,.87));for(let o=5;o>=0;o--){let l=d-.024*o,s=i(l),n=a=>x(D,2.02+.061*o,i(l-.23*a),.081*o-.44*a);o||n1(D,s-v1/2,1.17),$(n,.32-.038*o,2.54,h+.17*o,.91-.12*o),t1(n(0),.57,.96-.11*o)}S(x(D,2.02,i(I)));break}case 26:{O(i=>{let o=[i*1.74,2.51,0];v(o,1.31,f*i);let l=V(o,-3.48*b*i,i*.36*x1(v1*b),.33);B(l,x(l,1.14,f*2),.093,0,.21),f1(l,.17),$(s=>V(A(o,l,s),0,i*.47*x1(v1*s),.26*x1(6*s)),.15*x1(v1*b),2,f)}),M([-1.74,2.51,0],[1.74,2.51,0],.093*z*(1-c),h),S(D);break}case 27:{let i=Math.floor(d*12)+a1(K(d*12),.45,.82);X([-.88,2.43,0],1.61,i*mo/24,24),X([1.62,2.43,0],1.06,v1/16-i*mo/16,16);let o=[-.88+.24*eo(f*12),4.12+.32*(.5+.5*x1(f*12)),0];N([-.88,5.04,0],1.07,.154),B([-.88,5.07,0],o,.25,.18,0,.61),f1(o,.14);let l=.5-.5*x1(f*12);t1(o,1.31,.94*l),U(9,(s,n)=>c1(o,x(o,l*(.37+.39*T(n)),s),.054,l)),q([2.31,4.99,-.17],[2.28,3.21,-.19],.19,.093,h,11);break}case 28:{let i=o=>x([0,4.58,0],2.51,-v1/2+.92*x1(f*2-o*1.3),.54*eo(f*2-o*1.3));q([0,4.58,0],i(0),.12,.084,h,14),U(10,(o,l,s)=>{let n=i(s);L(n,.92,0,mo,.079,1-.94*s,.38*eo(h+s)),l||(F(n,.88,.082),Z(n,.54,f),j(n,.66,-f))}),$(i,.21,4.1,f);break}case 29:{let i=[0,1.37,0];i1(1.83,.17),j(i,2.17,f,1.18),B(i,[.32,2.85,.44],.33,.16,.28);let o=x(i,3.98,.36+1.22*b);$(l=>V(A(o,i,l),.19*x1(v1*l),0,.41*x1(v1*l)),.239,2.57,h),c1(o,i,.116,.93),t1(o,.96),U(13,(l,s)=>s1(J(i,2.13,l),.077)),S(i);break}case 30:{O(l=>{let s=[l*(1.22+1.72*c),2.43,-.36];N(s,2.23,1.18,v1/2,.27);for(let n of[-1.52,0,1.52])N(V(s,0,n,.27),1.16,.114);for(let n of[-.93,.93])N(V(s,n,0,.33),2.09,.084,v1/2)}),X(D,1.52*(1-.82*c),f),F(D,1.78*(1-.82*c),.095);let i=[0,2.41,1.63-.93*z],o=x(i,1.08,v1/2+v1*b);F(o,.464,.107,0,mo,.24*f),N(i,1.04,.086,v1/2+v1*b),B(x(i,-.99,v1/2+v1*b),x(i,-1.13,v1/2+v1*b+.41),.13),c1(C,e1,.23*c),S(D);break}case 33:{let i=[0,1.08,0],o=[-1.34+1.34*eo(b*1.74),1.73+1.34*x1(b*1.74),0];N(i,1.49,.62,0,.33,.79),N(o,1.5,.183,b*1.74,.43,.83),O(s=>N(V(i,s*1.09,0,.81),.61,.12,v1/2)),X(V(i,0,0,.86),.47,-f,10);let l=[0,1.19+2.37*c+.49*x1(v1*c),0];Z(l,.79,f*.27,1.34,9),U(4,(s,n)=>$(a=>J(A(i,l,a),.79*x1(v1*a),s+h+5*a),.16*c,4,h+n)),S(V(i,0,.64));break}case 34:{let i=3.31+.46*y;U(14,(o,l,s)=>{let n=(s-.46)*2;B(C,[2.46*n,1.25+1.27*eo(n*1.58),-1.34+.63*n*n],.42,n*.31,n,1.3+.14*x1(o)),B(C,[2.46*n,.41+.23*eo(n*2),1.47-.71*n*n],.36,n*.21,-n,1.31)}),U(5,(o,l)=>$(s=>J(C,.39+.26*x1(s*9+f),o+f+s*5,(i-.52)*s),.19,3.79,f+l)),H([0,i,0],.84),F([0,i,0],1.09,.035,0,mo,1.18+y*.37),t1([0,i,.77],.84);break}case 35:{let i=[0,1.13,0],o=l=>x(i,2.21,v1*l);R(o,.153,.49,36),O(l=>l1([2.21*l,.1,0],.192,1.07)),U(12,(l,s,n)=>{let a=o(n);Z(a,.166,v1*n-v1/2),M(a,o(n+1/12),.095*a1(b,n,n+.08)*(1-c),s+h)}),M(o(.5),W,.167*a1(d,.39,.45)*(1-a1(d,.51,.81)),h),S(C,2.22);break}case 36:{O(i=>U(5,(o,l,s)=>{let n=a1(d,.16+s*.08,.48+s*.17),a=[i*(.35+s*3.47+n*1.54),2.37+.18*x1(l+h),-.41*l];N(a,2.32,.37,v1/2,.31);for(let u of[-1,0,1])Z(V(a,0,u*1.32,.38),.21,0,1.76)})),U(4,(i,o)=>$(l=>J(C,(.92-.55*l)*b,i+h+l*5,l*4.62),.26*b,3,h+o)),c1(C,e1,.25*b,.93),S(D);break}case 37:{O(i=>k([i*(2.94-2.46*b+1.51*c),2.38,0],i*v1/2,1.12)),Z(D,.42*(1-c),h),U(21,(i,o)=>{let l=c*(.48+.52*T(o)),s=J(D,l*3.36,i,1.52*x1(l*v1)-1.86*c);o1(s,V(s,0,.089*c),.19*c,.19*c,.82,10),L(s,.163*c,0,mo,.036,.87,v1/2)}),S(D,1.97);break}case 38:{let i=l=>[1.49-2.83*l,4.11-1.02*l+.29*x1(l*v1),.51*l];U(15,(l,s,n)=>F(i(n),.12+.82*n,.103,0,mo,v1*.321,.61)),R(i,.173,.51),U(5,(l,s)=>{let n=a=>J(i(a),.12+.78*a,6.1*a+l,.39*a*x1(6*a+l));R(n,.049,.65),B(n(.83),V(n(1),.29*eo(l),-.46,.36*x1(l)),.154,.18,l)});let o=l=>J([-1.26+l*3.1,3.1-l*l*2.83,0],.49,h+l*7);$(o,.237,4.2,h),t1(o(1),1.17,b),U(31,(l,s,n)=>{let a=K(n+d*1.33),u=J([-1.32+a*3.1,3.1-a*a*2.8,0],.63,h+a*7),r=x1(v1*a)*z;B(u,J(u,.46*r,s+h,.41*r),.158*r,.13,s),s1(u,.093*r)}),S(C);break}case 39:{U(12,(o,l,s)=>{let n=a1(d,.12+.26*s,.43+.28*s),a=A(J(D,1.29,o),[(s-.49)*5.6,.34+3.63*s,.1],n);N(a,.55,.185,(1-n)*v1/2,.44,.49),Z(V(a,0,0,.53),.124,o),B(a,V(a,.17,.81*(1-n),.13),.174*(1-n),.1,o)});let i=o=>[-2.73+5.23*o,.73+3.62*o+.16*x1(o*24*v1),.28];f1(i(c),.27),$(o=>i(c*o),.18*c,5,h);break}}}var{sin:u1,cos:Y1,abs:Po,PI:z1,min:oe,max:te,exp:ee}=Math,R1=2*z1;function Jo(P){let{k:T,sub:_,polar:V,hor:x,lerp:J,each:A,sides:U,o:O,floor:D,line:W,arc:c1,flare:L,gem:t1,tube:s1,tri:o1,u:H,ring:a1,sword:n1,pin:f1,pedestal:i1,cycle:K,low:C,up:e1,pulse:S,pivot:I,rail:R,plate:N,hoop:F,leaf:B,crystal:Z,ribbon:$,bloom:l1,column:j,seal:X,gear:q,chain:M,bolt:k,hammer:v,curtain:h,t:d,h:f,w:y,v:g,z,a:b,b:c,c:e,kick:i}=P;switch(T){case 40:{let o=[-.27,1.51,0];i1(1.47,.11),N([0,.81,0],.86,.52,0,.32,.52),N([0,1.22,0],1.61,.154),B([1.51,1.17,0],[2.38,1.31,0],.23);let l=n=>[-1.28+n,4.34-2.42*n,.15*u1(n*z1)],s=c-.74*e-.031*i;v(l(s),.63*(1-c)-.53*e),n1([0,1.51+e*1.52,0],z1*.5*(1-e),1.04),$(n=>_(l(s*(1-n*.62)),.51,0,0),.25*(1-e),1.81,d),S(o,1.94);break}case 41:{let o=a=>[-2.84+3.53*a,4.83-4.21*a+.96*u1(a*z1),.43*u1(a*z1)],l=o(c),s=9.42*c+.34*e,n=(a,u)=>_(l,a*Y1(s)-u*u1(s),a*u1(s)+u*Y1(s));s1(n(0,-1.69),n(0,.39),.082,.141,.49,9);for(let a of[-1,1]){let u=r=>n(a*(.73+.54*u1(r*z1)),(r-.5)*1.74);R(u,.096,.92),A(9,(r,t,p)=>B(l,u(p),.188,.094*a,.39*a,.72))}t1(_(l,0,0,.23),.21),$(a=>o(c*(1-.64*a)),.39*(1-e),4,d),S(o(1),2.51);break}case 42:{let o=H(f,.14,.53),l=H(f,.53,.594),s=H(f,.53,.78),n=o-l+.18*u1(51*(f-.53))*H(f,.53,.59)*(1-H(f,.59,.78)),a=[-1.81,2.52,0],u=[-2.31-.82*n,2.52,0];U(m=>{let w=G=>_(a,-(.5+.73*n)*G*G+.31*u1(z1*G),m*(2.14-.31*n)*G,.17*u1(z1*G));R(w,.084,.79),B(w(.03),w(.77),.158,-.23*m,.21,.76),B(w(.81),_(w(1),.29,m*.27),.111,-.1*m),W(w(1),u,.032,.88),t1(w(1),.086)});let r=[-2.31-.82*o+5.69*s,2.52,0],t=_(r,1.24);s1(r,t,.043,.036,.68,8),B(_(t,-.32),t,.109,0,0,.87),A(7,(m,w)=>$(G=>[r[0]-G*(.36+3.46*s),2.52+.46*G*u1(m+6*G-d),.46*G*Y1(m+6*G-d)],.061*o*(1-e),3,d+w));let p=m=>_([3.8,2.52,0],.37*Y1(m*R1),(.87+.39*e)*u1(m*R1),.91*Y1(m*R1));R(p,.077,.68,39),A(9,(m,w,G)=>Z(p(G),.113,1.26)),S(t,1.66);break}case 43:{a1(C,1.91,y);let o=[-.28+1.84*c,3.7-1.68*c,0],l=[1.56,2.02,0],s=_(o,-3.21,2.43);s1(s,o,.074,.114,.52,8),B(_(o,-.64,.52),o,.251,.06,.24,.87),A(14,n=>{let a=x(l,1.49-1.31*c,n+.28,.57*e),u=x(C,1.77,n);R(r=>_(J(u,a,r),.47*Y1(n)*u1(z1*r),0,.41*u1(n)*u1(z1*r)),.073,.47),B(J(u,a,.71),a,.143,.29,n)}),S(l);break}case 44:{q(O,1.84,y),X(_(O,0,0,.23),1.46,-y);let o=_(O,0,0,.38),l=[-3.52,5.11,.82];W(l,J(l,o,c),.154,1),$(s=>V(o,.14+e*s*3.06,-.61+1.64*s,.88*s),.31*e,2.11,d),c1(o,1.71+e,.22,2.65*e,.28,.96,.46,.91),S(o);break}case 45:{let o=H(f,.18,.51),l=H(f,.49,.67),s=[0,3.28-.72*l+.18*i,0];n1(s,z1+(1-o)*z1/2,1.22),U(a=>{let u=[a*.82*e,.389,0];F(u,1.94,.057,z1/2+(a<0?0:z1),z1,z1/2,.79),A(9,(r,t,p)=>Z(x(u,1.91,(p-.5)*z1+(a<0?z1:0)),.091)),$(r=>_(u,a*r*2.9*e,.26*u1(z1*r),.16*u1(r*9)),.164*e,1.67,d)});let n=a=>[2.17*u1(z1*(1-a)/2),3.28-2.17*Y1(z1*(1-a)/2)-.72*l,0];$(a=>n(o*(1-a*.6)),.27*(1-l),2,y),S([0,.389,0],2.41);break}case 46:{U(n=>h(n*(.14+.91*e),.62,3.93,2.61*n,y));let o=n=>[-2.61+5.22*n,2.94-1.01*n,.56*u1(n*z1)],l=o(.5*(c+e));s1(_(l,-.82,-1.72),_(l,.23,.78),.083,.095,.46,9);let s=n=>_(l,1.59*n,.78-1.27*n*n);R(s,.092,.73),B(s(0),s(1),.173,-.34,.4),$(n=>o(.5*(c+e)*(1-n)),.38,3,d),S(o(.5));break}case 47:{let o=[0,.18+2.67*c,0];s1(C,o,.13,.087,.58,9),F(o,.59,.099);for(let l of[-1,0,1]){let s=_(o,l*.72,.31);B(o,s,.138,.26*l),B(s,_(s,l*.18,1.48-.34*Po(l)),.162,-l*.34,.16);let n=H(f,.18+.12*(l+1),.49+.12*(l+1));A(3,(a,u)=>$(r=>[(r-.5)*6.11,.46+(.74+l*.33)*u1(7*r+y+l)+n*(1.56+.71*l)+.11*u,.57*l+.41*Y1(r*6+d+u*.4)],.33*n,3.82,d+u*.37))}S(C,2.1);break}case 48:{let o=s=>[5.71*s-2.93,1.61+1.57*s*u1(6.7*s-12*f)+1.08*c,.56*u1(7*s-y)];R(o,.067,.71,59),A(31,(s,n,a)=>F(o(a),.119,.032,s,R1,s+.31*d));let l=o(1);A(6,(s,n)=>k(l,_(l,.89*Y1(s),1.71*u1(s),.51*u1(3*s)),.071*c*(1-e),d+n)),S([2.78,1.61+1.57*u1(6.7-12*I)+1.08,0]);break}case 49:{U(o=>{let l=[o*(2.23*(1-c)+.34*e),2.18+.61*u1(z1*c),.19*o],s=o*(.17+1.16*c-.81*e),n=_(l,-.79*u1(s),.79*Y1(s));n1(n,s,.81),$(a=>V(l,1.96,s+z1/2+o*a*1.72,.61*a),.191,3.3*o,d)}),S([0,2.18,0],2.03);break}case 50:{let o=s=>x(C,.51+2.59*s,s*(R1*1.68+2.71*c),.24);A(29,(s,n,a)=>{let u=o(a),r=.31+.76*(1-a)+.21*u1(s*4+y);N(_(u,0,.46*r),r,.196,z1/2+.24*u1(s*3+y)),Z(_(u,0,1.43*r),.086)});let l=s=>_(o(s),0,1.79-1.11*s);$(s=>l(s*c),.176,4,y),L(l(c),1.14,1.33),A(6,(s,n)=>{let a=x(D,2.93,s+.37*c);j(a,.21,.43+1.07*c)}),j(D,.41,1.83*c),S(C);break}case 51:{Z(O,.87,.31*g),A(3,o=>{let l=a=>V(O,2.51-.93*c,a+y*.21,.44*u1(3*o+d)),s=l(o),n=l(o+R1/3);M(s,O,.76*(1-c),.127,d,11),$(a=>_(J(s,n,a),0,.49*u1(z1*a)*(1-c),.37*u1(z1*a)),.197,2,d+o),Z(s,.366,o+d),F(s,.57,.046,0,R1,.46*Y1(o+y))}),S(O);break}case 52:{U(o=>{A(6,(l,s,n)=>{let a=u=>[o*(2.19+.23*u1(u*z1*2+d+n)-u*u*2.19*c),.12+u*(2.17+2.12*c),n-.42+.29*u1(7*u+d)];$(a,.288+.073*u1(l),4.12,d+l),f1(a(.69+.26*u1(d+l)),.076)}),a1([2.15*o,.12,0],.84,y)}),Z([0,4.29,0],.37*c,.21*g),S([0,4.29,0]);break}case 53:{let o=u=>x(O,2.61,u+y*.54),l=Math.floor(5*f),s=K(f*5);A(5,(u,r)=>{let t=o(u),p=.41*u1(d+u),m=w=>_(t,.81*Y1(w),.81*u1(w)*Y1(p),.81*u1(w)*u1(p));F(t,.87,.094,0,R1,p),A(12,(w,G)=>{o1(_(t,0,0,-.116),m(w),m(w+R1/12),1.18+.07*u1(G)),G%2===0&&t1(m(w),.073)}),j([t[0],.14,t[2]],.098,1.51)});let n=u=>_(o(u*R1/5),0,0,.16),a=J(n(l),n(l+1),s);W(n(l),n(l+1),.084,u1(z1*s)),f1(a,.34),L(a,1.98,1.31);break}case 54:{A(12,(o,l)=>{let s=x(C,1.93-c*1.14,o+d*.38);j(s,.104,3.81,o),l%3===0&&k(_(s,0,1.52),O,.074,d+l)});for(let o of[.37,4.19])F([0,o,0],1.94-c*1.14,.085,0,R1,z1/2);k(e1,C,.11,d),Z(O,.77-.39*c,d),S(O);break}case 55:{A(5,o=>{let l=x(D,1.83,o),s=3.78+.27*g;j(l,.201,s);let n=a=>x(l,.27+.21*(1-a),o+a*14+d,s*a);R(n,.073,.61,36),A(9,(a,u,r)=>B(n(r),x(n(r),.44,a+y,.28),.117,.12,a)),B(_(l,0,s),_(e1,0,.27*g),.171,.37,o)}),l1(_(e1,0,.27*g),1.27,d,8);break}case 56:{let o=s=>[(s-.5)*6.13,2.13+u1(s*6)*.56,.81*Y1(s*7)];A(15,(s,n)=>{let a=n/14,u=H(f,.73*a-.12,.73*a+.17),r=o(a);N(_(r,0,-.72-(1-u)*1.3),.244,.173*u,.26*(1-u),.54,.48),n%3===0&&j([r[0],.17,r[2]],.14,(r[1]-.94)*u)});let l=H(f,.05,.91);f1(o(l),.34),L(o(l),1.61,.91),$(s=>o(l*(1-.41*s)),.26,4,d);break}case 57:{U(o=>j([2.61*o,.16,0],.281,4.41)),A(11,(o,l)=>{let n=[(l-5)*.417,.13+2.53*(1-c)+.22*Po(i),0];s1(n,_(n,0,3.41),.067,.091,.47,8),B(_(n,0,.61),n,.185,.021,.22),Z(_(n,0,3.53),.14)});for(let o=0;o<4;o++)N([0,.86+.79*o+2.53*(1-c)+.22*Po(i),0],2.42,.09);S([0,.13,0],2.17);break}case 58:{A(14,(o,l,s)=>{let n=J([(s-.5)*5.92,.17+2.64*s,0],x(C,1.84,o+y,4.33*s),c);N(n,.45,.153,d*s*c,.47,.29),Z(_(n,0,.21),.132,o)}),A(3,o=>$(l=>x(C,1.87,o+R1*l+y,4.34*l*c),.242*c,3,d+o));break}case 59:{j(D,.46,4.73),A(3,o=>{let l=s=>x(C,1.57+.27*g,o+s*10+y,4.16*s);$(l,.166,5,y+o),A(10,(s,n,a)=>{let u=K(a+f);t1(l(u),.183*u1(z1*u))})});for(let o of[.47,4.59])F([0,o,0],1.54+.27*g,.089,0,R1,z1/2);break}}}var{sin:y1,cos:ro,abs:xt,PI:_1,min:se,max:ae,exp:Ko}=Math,ko=2*_1;function Qo(P){let{uni:T,detail:_,steps:V,random:x,k:J,sub:A,polar:U,hor:O,lerp:D,each:W,sides:c1,o:L,floor:t1,stroke:s1,line:o1,arc:H,flare:a1,gem:n1,tube:f1,globe:i1,u:K,ring:C,anchor:e1,tablet:S,star:I,low:R,up:N,pulse:F,rail:B,plate:Z,hoop:$,leaf:l1,crystal:j,ribbon:X,column:q,quad:M,seal:k,gear:v,bolt:h,eye:d,t:f,h:y,w:g,v:z,z:b,wx:c,wz:e,a:i,b:o,c:l,d:s}=P;switch(J){case 61:{W(7,(u,r)=>{let t=U(L,1.51*l,u+.42,.37*l*ro(u*3));$(t,1.81,.139,u,.817,.41*l,.66),H(t,1.57,u,.811,.054,1,.41*l),j(U(t,1.69,u+.39),.144,u)}),I(L,1.37*(1-.83*l),g*.26);let n=u=>[-2.15+4.31*u,4.63-4.25*u,.37],a=.5*o+.5*l;X(u=>n(u*a),.19,1.56,f),o1(n(0),n(a),.098,1),F(L);break}case 62:{let n=r=>[-2.41+4.82*r,2.52+.34*y1(r*18)+.14*y1(r*52),.49],a=n(o);Z(L,2.63*i,.719,0,.37),c1(r=>{let t=A(L,r*2.52*i,0,.27);f1(A(t,0,-.96),A(t,0,.96),.165,.166,.74,12),n1(A(t,0,.96),.139)}),s1(117,.061,1,r=>n(r*o));let u=A(a,.99,1.84,.17);f1(a,u,.056,.011,.74,7),c1(r=>W(14,(t,p,m)=>{let w=D(a,u,.19+m*.79),G=y1(_1*m)*.48;l1(w,A(w,.26+r*G,.51-r*G*.47,.11*y1(p)),.092,.082*r,.46*r)})),F(n(1));break}case 63:{c1(n=>{let a=u=>U(L,1.81,-_1*.5+n*u*2.89*o,.37*y1(_1*u));B(a,.086*o,.61,39),W(13,(u,r,t)=>{let p=a(t),m=a(t+.12);for(let w of[-1,1])l1(p,A(m,.39*n*w*o,.14*o,.14*w*o),.157*o,.17*w*o,.64*w);r%2===0&&n1(A(p,0,0,.12),.067*o)})}),I(L,1.08+.27*y1(4*f),g),j(L,.43,f*.41),F(L);break}case 64:{$(L,1.82,.122),H(L,1.49,g,ko,.049,.89),W(7,(n,a,u)=>{let r=K(y,.08+.56*u,.34+.56*u),t=U(L,2.98-1.16*r,n+.46*y1(_1*r),.71*y1(_1*r));k(t,.461,f+a),j(t,.19,.64*f),a1(t,.71,Ko(-((y-.34-.56*u)**2)*461))}),I(L,1.39*o,-g),F(L);break}case 65:{c1(n=>{let a=[n*(1.12+o*.61),2.71-.82*l,.17*n];S(a,1.12,n*o*.65);let u=r=>A(U(a,(r-.5)*1.61,.64*n*o),0,0,.53);W(8,(r,t,p)=>{let m=u(p),w=O(R,1.4,r),G=K(y,.35+p*.17,.74+p*.17),r1=A(D(m,w,G),.34*y1(G*7),.76*y1(G*_1),0);j(r1,.097,r+f),o1(r1,A(r1,.066,.24),.036)})}),h([0,4.34,0],R,.11*o*(1-l),f),F(L);break}case 66:{W(21,(n,a,u)=>{let r=_1*.5+(u-.48)*2.71*(1-o),t=p=>U(R,4.86*p,r+.19*y1(p*_1)*(1-o),.79*y1(_1*p)*ro(n));X(t,.157*(1-.91*o),1.6,f+n),a%3===0&&j(t(1),.177*(1-.81*o),r-_1/2)}),o1(R,N,.24*o,.79),k(R,1.66,f,_1/2),F(R,2.17);break}case 67:{W(22,(n,a,u)=>{let r=U([a%2?1.54:-1.54,2.43,0],1.26,n+f,.54*ro(n+f)),t=D(r,U(L,1.91,n+.13*f),o),p=A(t,0,.25,.19);Z(t,.151,.083,n),o1(t,p,.038),o1(p,A(p,a%2?.13:-.13,.061),.041),n1(p,.049)}),k(L,.21+1.49*o,f),c1(n=>X(a=>U([1.54*n*(1-o),2.43,0],1.31+.46*o,f*n+5.23*a,.56*ro(f+a*6.28)),.128,4,g*n)),F(L);break}case 68:{j([0,2.47,0],2.03,0,1.01,8),W(8,(u,r)=>{let t=u+g,p=O(L,1.64,t);l1(r%2?N:R,p,.111,.16,t),n1(p,.091)});let a=.21+.63*(1-Ko(-((b+1)**2)*14));d([0,2.52,1.68],1.29,a,f),$([0,2.52,1.12],1.72,.056,0,ko,.27*z);break}case 69:{W(9,(a,u,r)=>{let t=K(y,.03+.45*r,.27+.45*r),p=[(r-.45)*5.92,4.22-3.71*t,.48*ro(a)];j(p,.441,.31*y1(a)),C([p[0],.139,p[2]],.67*t,f),o1(p,A(p,0,.76*y1(_1*t)),.066)}),Z([0,.31,0],2.96,.14,-.11+.22*o);let n=[0,.68+l*1.65,.91];v(n,.28+1.07*l,g),k(A(n,0,0,.19),.97*l,g),F(R);break}case 70:{W(5,(n,a)=>{let u=n+.74*z,r=1.44+a*.221;$(L,r,.047,0,ko,u,.59);let t=m=>A(L,r*ro(m),r*y1(m)*ro(u),r*y1(m)*y1(u)),p=t(g+n);j(p,.19+.04*ro(a),g+n),a1(p,.73),X(m=>t(g+n-1.52*m),.113,3,g+n)}),I(L,1.14+.073*z,f),f1(U(L,-2.61,1.61+.62*z),U(L,2.61,1.61+.62*z),.049,.057,.69,9),i1(L,.6);break}case 71:{let n=[0,.24+2.33*o,0];i1(n,1.06),$(n,1.42,.09),W(29,(a,u,r)=>{let t=_1*r,p=U(n,1.41,t);l1(p,U(n,1.62+(u%2?.78:1.26)*o,t),.085,.15*y1(3*a+g),.33,.81),u%3===0&&n1(p,.089)}),W(4,(a,u)=>X(r=>[(r-.5)*7,.37+.12*y1(9*r+f+u),1.28+.32*u],.111,3,g+u)),F(n);break}case 72:{let n=K(y,.06,.47),a=K(y,.65,.95),u=[.25-2.85*(1-n)+2.53*a,2.57+.064*z,.19];i1(u,1.65),P.corona.position.set(-.19,2.51,-.14),P.corona.scale.setScalar(3.21);let r=[-.19,2.51,-.14];W(_?16:9,(t,p)=>{let m=.27*ro(f*.78+p),w=.5+.4*ro(t+_1);s1(V,.067+.017*ro(p),w,G=>{let r1=y1(_1*G),h1=1.69+r1*(.086+.34*y1(p*19+f*.67)**2);return A(U(r,h1,t+f*.23+G*(.74+m),.14*r1),c*.014*r1,.034*y1(13*G+p),e*.023*r1)},.96)}),H(r,1.81,_1*.61+f*.18,1.93,.11,.73,.11,.97),H(r,1.87,_1*1.54-f*.26,.86,.055,.9,-.08,.96),a1(A(r,-1.69,.13),.79,.89),T.spark.value.set(-1.77,2.55,-.03),W(7,(t,p)=>{X(w=>U(r,1.73+.43*y1(_1*w),t+.37*f+w*.72,.46*y1(f+w*7)),.13,4,f+p)});break}case 73:{W(15,(n,a,u)=>{let r=[(u-.47)*5.76,3.11+2.07*xt(u-.47),.17];I(r,.31,.71+f*.36);let t=D(r,[0,3.11,0],o);o1(r,t,.04),a1(t,.67)}),h([0,3.11,0],t1,.178*K(y,.39,.49)*(1-l),f),F(R,2.14);break}case 74:{c1(n=>{let a=U(L,n*2.19*(1-o),g,.21*n);j(a,.73*(1-l),n*g),X(u=>U(L,n*2.19*(1-o*u),g-1.97*(1-u),.31*n),.241*(1-l),3.7,f)}),W(26,(n,a)=>{let u=K(y,.54,.976),r=O(L,u*(1.93+1.24*x(a)),n,(1.27*y1(n*3)-.23)*y1(_1*u)-2.34*u**2);j(r,.301*y1(u*_1),n+u*6),o1(r,A(r,0,.39*y1(_1*u),0),.043,y1(_1*u))}),F(L,2.02);break}case 75:{e1(L,1.43),i1(U(L,2.02,g),.57),W(4,(n,a)=>{X(u=>U(L,2.11-a*.15+.14*y1(u*9+f),g-u*4.21,.41*y1(u*7+a)),.219,5,f+a),X(u=>[(u-.5)*6.47,.35+.27*y1(7*u+f+a),.61*a],.163,3,f+a)});break}case 76:{c1(a=>q([2.44*a,.17,0],.144,4.54));let n=(a,u)=>[(a-.5)*4.88,.59+u*3.48+.38*y1(a*_1)*z,2.21*y1(a*_1)*y1(u*_1)*y1(g+.17*c)+.12*y1(a*21+f*3)*y1(u*_1)];W(19,(a,u,r)=>{s1(V,.029,.71,t=>n(t,r)),s1(23,.029,.81,t=>n(r,t));for(let t=0;t<20;t++)M(n(r,t/20),n(r+1/19,t/20),n(r+1/19,(t+1)/20),n(r,(t+1)/20),1.93)}),c1(a=>B(u=>n(u,a>0?1:0),.067,.6));break}case 78:{let n=u=>[-2.23+2.7*u,5.1-4.47*u,.37*y1(_1*u)],a=n(o);i1(a,.79-.43*o),W(16,(u,r)=>{let t=K(y,.18+.14*x(r),.66),p=O(a,.91+1.87*t,u+f,.57*y1(u*4)+2.26*t-2.37*l);j(p,.41*(1-t*.86),u+f),X(m=>D(p,n(o*(1-.74*m)),m),.181*(1-l),5,f+r)}),a1(a,1.23),F([.47,.26,0],2.65);break}case 79:{let n=[-1.32+2.61*o,4.22-3.01*o,0];o1([-1.9,5.03,0],[2.12,.18,0],.147),v(n,1.38,f*1.85),$(n,1.83,.057),W(12,(a,u)=>{let r=U(n,1.62,a+g);j(r,.137,a);let t=U(n,1.62,a+g+ko/12);o1(r,t,.023),n1(D(r,t,.5),.059)}),F(n);break}}}var{sin:b1,cos:H1,abs:wt,PI:j1,min:re,max:ie,exp:le}=Math,uo=2*j1;function $o(P){let{steps:T,random:_,k:V,sub:x,polar:J,hor:A,lerp:U,each:O,sides:D,o:W,floor:c1,stroke:L,line:t1,arc:s1,flare:o1,gem:H,tube:a1,spike:n1,tri:f1,globe:i1,u:K,ring:C,sword:e1,anchor:S,pin:I,pedestal:R,cycle:N,low:F,up:B,pulse:Z,pivot:$,rail:l1,plate:j,hoop:X,leaf:q,crystal:M,ribbon:k,bloom:v,column:h,seal:d,gear:f,bolt:y,eye:g,crown:z,hammer:b,curtain:c,t:e,h:i,w:o,v:l,z:s,a:n,b:a,c:u,kick:r}=P;switch(V){case 80:{O(14,(t,p)=>{let m=A(c1,2.14,t),w=A([0,2.21*a+.16*r,0],2.42-2.27*a,t+.18);q(m,w,.344,.79*H1(t),-t+.39,1.22+.26*_(p));let G=U(m,w,.47);n1(G,A(G,.39,t,.69),.153)}),M([0,2.27,0],.89-.51*u,e*.21),O(5,(t,p)=>k(m=>A([0,2.18,0],.67+m*1.16,t+m*3+e,m*1.83*u),.17*u,2,e+p)),Z([0,2.21,0]);break}case 81:{O(18,(t,p,m)=>{let w=(m-.47)*5.83,G=K(i,m*.48,.31+.34*m),r1=(2.68+1.03*_(p))*G,h1=[w,.13+r1,.36*b1(p)],S1=[w,.08,h1[2]];a1(S1,h1,.314*G,.19*G,1.19+.44*_(p),6,p),M(h1,.31*G,.26*H1(p),1.81),q(S1,x(h1,.49*b1(t),-.46*G,.41),.219*G,.17,t,1.43)}),k(t=>[-2.8+5.66*t,.25+2.61*a+.28*b1(t*7+e),.29],.196*a,4,e),Z([.11,2.81,0]);break}case 82:{let t=K(i,.13,.56),p=t+.23*r,m=(G,r1)=>A([0,3.54-2.38*p*(1-r1*r1),0],2.86*r1,G);O(14,G=>{l1(h1=>m(G,h1),.025,.61,17,4);let r1=m(G,1);M(r1,.186,-.38*H1(G)),t1(r1,x(r1,0,.81,.21),.034)}),O(9,(G,r1,h1)=>L(65,.043,.92,S1=>m(S1*uo,(h1+.07)*(.97-.053*b1(14*j1*S1)**2))));let w=[0,5.09-3.68*t-.53*r,0];M(w,.427,.24*l,.93+.56*b1(j1*t)),o1(w,.93),Z([0,1.36,0]);break}case 83:{R(2.16,.13),j([0,1.55,0],.17,1.21,.04,.62,.57),D(t=>{let p=t*(2.49-1.91*a+.12*r);j([p,1.43,0],1.27,.291,j1/2),f([p+t*.46,1.59,-.34],.71,e*t,12),a1([p,1.46,0],[3.1*t,1.46,0],.16,.19,.59,9),O(7,(m,w,G)=>q([p,.46+2.13*G,0],[p-.43*t,.53+2.13*G,0],.131,.031,.18))}),Z([0,1.39,0]);break}case 84:{let t=[2.21*s,2.11+l,.38];O(5,(p,m)=>{let w=J(W,2.13,p+e,.53*H1(2*p+e));X(w,.624,.086,0,uo,.46*b1(e+p)),O(10,(r1,h1)=>{let S1=oo=>x(w,.57*H1(oo),.57*b1(oo)*H1(.46*b1(e+p)),.57*b1(oo)*b1(.46*b1(e+p)));f1(x(w,0,0,.21),S1(r1),S1(r1+uo/10),1.23+.21*b1(h1))}),t1(w,t,.071*a,.91);let G=U(w,t,N(m*.13+i*3));o1(G,.72*a,b1(N(m*.13+i*3)*j1))}),M(t,.41,.38*l),o1(t,1.57*a),Z(t);break}case 85:{let t=m=>[-3.14+6.28*m,.14,.27*b1(53*m)+.17*H1(29*m)],p=K(i,.05,.79);L(117,.162,.98,m=>t(m*p)),O(24,(m,w,G)=>{let r1=t(G),h1=K(p,G-.08,G+.03)*(1-K(p,G+.13,G+.55)),S1=A(r1,.49,m,.32);t1(r1,S1,.073*h1),k(oo=>A(r1,.34*oo*b1(oo*7+e),m+oo*7+2*e,oo*h1*(2.11+1.92*_(w))),.221*h1,4,e+w),M(x(S1,0,.54*h1),.28*h1,m)}),Z(t(K($,.05,.79)),2.41);break}case 86:{O(16,(t,p)=>{let m=A(F,1.58,t),w=A([0,3.64*a,0],.29+u*1.91,t+.31*e);q(m,w,.244,.44*H1(t),t),n1(U(m,w,.57),A(U(m,w,.69),.32,t),.146)}),v([0,3.11*a,0],.14+1.72*u,e,12,.31+.69*u),Z([0,3.16,0]);break}case 87:{let t=1.89-1.19*a+.09*r,p=m=>x(W,m&1?t:-t,m&2?t:-t,m&4?t:-t);for(let m=0;m<8;m++){M(p(m),.247,e*.27+m);for(let w of[1,2,4])if(!(m&w)){let G=p(m),r1=p(m^w);a1(G,r1,.076,.076,.48,7),k(h1=>x(U(G,r1,h1),.23*b1(j1*h1)*b1(e+m),.29*b1(j1*h1)*H1(e+w),.24*b1(h1*7)),.128,3,e+w)}}M(W,.67,-e),O(3,(m,w)=>k(G=>A(W,.51+.16*b1(9*G+e),m+G*6+e,(G-.5)*1.24),.108*a,4,e+w)),d(W,.61,-o,.21),Z(W);break}case 88:{D(t=>{let p=m=>[3*t*(1-m)**3,.28+4.41*m*m,.52*b1(m*7+o)];O(5,(m,w,G)=>{let r1=N(i*1.75+G),h1=p(r1);s1(h1,.54+r1*.58,0,uo,.11,b1(j1*r1),j1*.5*r1),I(x(h1,.57*H1(7*r1+e),0,.57*b1(7*r1+e)),.136*b1(j1*r1))}),O(4,(m,w)=>k(G=>A(p(G),.47+.21*G,m+G*13+e),.19,3,e+w))}),Z(F);break}case 89:{let t=[0,4.91-3.89*a,.37+.37*a];S(t,1.07),O(5,(p,m)=>{let w=G=>A(c1,.37+2.11*G,p+G*7+e*1.41,.2+3.89*G*G*(1-.63*u));k(w,.29,5,e+m),L(T,.048,.87,w),O(7,(G,r1,h1)=>H(w(h1),.069))}),C(F,2.52,o),Z([0,1.02,0],2.11);break}case 90:{R(1.71,.15),j([0,1.23,0],1.24,.31,0,.41,.79),O(9,(t,p,m)=>{let w=(p-4)*.31,G=a*(3.25-1.13*wt(w));h([w,1.32,-.71],.167,G)}),D(t=>{j([t*1.13,.91,0],.76,.18,j1/2),q([t*1.18,1.34,.66],[t*1.68,2.69,.67],.27,.41*t)}),z([0,3.64+.26*b1(e),.27],1.01*n,a,e),Z([0,3.87,0]);break}case 91:{D(t=>{h([2.31*t,.08,0],.133,4.48),c(t*2.31,2.37,1.94,-1.47*t,e);let p=K(i,.31+.09*t,.54+.069*t)*(1-K(i,.71,.88));y([2.31*t,4.53,0],[t*u,.29,0],.138*p,e+t),y([2.31*t,4.53,0],[.97*t,5.67,0],.079*p,e)}),Z(F,2.32);break}case 92:{e1(W,0,1.31),O(5,(t,p)=>{let m=w=>A(W,(.2+3.16*w)*(1-.96*a),t+7*w+e*1.59,(w-.5)*1.86);k(m,.27*(1-.76*a),4,e+p),O(18,(w,G,r1)=>{let h1=m(r1),S1=(.041+.089*_(p*18+G))*(1-.76*a);M(x(h1,0,.21*b1(e+G)*(1-a)),S1,t)})}),t1(x(W,0,-1.2,.11),x(W,0,2.31,.11),.116*u),Z(W);break}case 93:{g([0,2,0],1.87,a,e),O(11,t=>{let p=A([0,4.41,0],1.68,t+e*.48);q(p,x(p,0,-1.23,.18),.271,.27*H1(t),t,1.38),M(p,.24,t)}),X([0,4.52,0],1.67,.11,0,uo,j1/2),Z([0,2.13,0]);break}case 94:{O(3,(t,p)=>v(W,(2.21-p*.52)*(.21+.79*K(i,.06+p*.093,.48+p*.13)),o*(p%2?-1:1)+p*.55,9+p,.19+.81*a)),O(21,(t,p,m)=>{let w=N(i+m),G=J(W,3.29*(1-w),t+e*1.51,.94*H1(t+o));q(G,x(G,.33*H1(e+p),.51,.26),.146*b1(j1*w),.19,t+e)}),d(x(W,0,0,1.07),.64*a,-e),Z(W);break}case 95:{O(8,(t,p,m)=>{let w=[.27*b1(p+e),.24+m*5.1*K(i,.21*m,.46+.32*m),.23*H1(e-p)],G=e*(p%2?-1:1),r1=1.22-m*.53;a1(w,x(w,0,.41),r1,r1-.076,.44,9,G),a1(x(w,0,.41),x(w,0,.43),r1-.076,0,.29,9,G),X(w,r1,.064,G,5.71,j1/2),O(9,h1=>{let S1=A(w,r1-.01,h1+G,.23);H(S1,.071),t1(x(S1,0,.17),x(S1,0,-.17),.043,.89)}),s1(x(w,0,.49),r1*.91,G,5.91,.083,.9,j1/2)}),Z(F);break}case 96:{D(t=>{let p=w=>J(x(W,t*1.16),1.16,(t>0?j1:0)+t*uo*w),m=w=>x(W,t*(1.17*w+.91*w*w),.23*b1(w*j1)+1.55*w,.33*b1(3*w));X(x(W,t*1.16),1.16,.093,o,uo*(1-a)),O(14,(w,G,r1)=>{let h1=K(i,.11+.22*r1,.43+.23*r1),S1=U(p(r1),m(r1),h1),oo=.13*b1(4*r1+e*3)+.19*b1(6*r1+e*1.6),_o=x(W,t*(1.31+2.49*r1+.31*b1(j1*r1)),-1.63+4.38*r1+oo,-.84*b1(j1*r1));P.feather(S1,U(p(r1+.086),_o,h1),(.168+.061*b1(j1*r1))*h1,.29+.39*r1,t,e+G*.79)}),l1(w=>m(w*a),.087*a,.59,19),L(21,.067*a,1,w=>x(m(w*a),0,0,.074)),O(7,(w,G,r1)=>{let h1=m(r1*a);M(x(h1,0,0,.13),.128*a,t*.53),q(h1,x(h1,t*.57*a,-.41*a,.33*a),.156*a,.106,t*.17)}),k(w=>x(m(a*(1-w)),t*(.18+w*.42),.41*b1(j1*w),-.19),.089*a,3,o)}),X(W,.54,.051),M(x(W,0,0,.19),.37,e*.31),I(W,.29),Z(W);break}case 97:{let t=a-.77*u;D(p=>b([p*(2.86-1.91*t),1.36,0],p*j1*.5,.92)),i1([0,1.34,0],.58-.18*a+.31*u),R(1.18,.21),z([0,2.17,0],1.24*a,u,e),O(11,(p,m)=>k(w=>A([0,1.51,0],.43+.64*b1(j1*w),p+w*4+e*2,w*(2.21+.86*_(m))*a),.218*a,4,e+m)),Z([0,1.31,0],2.34);break}case 98:{O(10,(t,p)=>{let m=A(c1,2.42,t),w=2.66*K(i,.014*p,.31+.014*p);h(m,.14,w);let G=r1=>A(x(m,0,w,0),-2.42*(1-H1(r1*j1*.5)),t,(5.19-w)*b1(r1*j1*.5));l1(r1=>G(r1*a),.092*a,.66,26),L(26,.043,.91,r1=>x(G(r1*a),0,.094,0)),M(G(a),.17*a,t)}),d(W,1.67*a,o),M([0,5.12,0],.41*a,o),O(6,t=>k(p=>A(F,1.52-1.37*p,t+p*4+e,4.56*p),.188*u,2,o+t)),t1(F,B,.21*u,.93),Z([0,5.19,0]);break}case 99:{e1([0,2.14+.52*n,0],j1*(1-a),1.26),D(t=>{c(2.44*t,.89,3.16,-1.31*t,e),h([2.47*t,.11,0],.164,4.39),k(p=>x(U([2.44*t,3.84,0],W,p),0,.42*b1(p*j1),.62*b1(p*7)),.26*a,3,t+e)}),z([0,4.36-.61*a,0],1.03,.22+a*.65,e),t1(F,B,.39*u,.66),d(F,1.89*a,e,j1*.5),O(8,(t,p)=>k(m=>A(F,(1.81-1.36*m)*u,t+m*4+e,4.21*m*u),.16*u,4,e+p)),Z(W,2.64);break}}}var kt=[Yo,Zo,Jo,Qo,$o],{sin:O1,cos:lo,abs:Ro,PI:zo,min:ot,max:tt}=Math,no=2*zo;function Mo(P,T){let _=T.reliquaryMode?Uo(P,T):T.variant===32?Oo(P,T):null,V=T.variant??0,{uni:x,detail:J,steps:A,globe:U,corona:O,capacity:D,triCap:W,positions:c1,offset:L,amount:t1,indices:s1,verts:o1,types:H,upload:a1}=Eo(P,T),n1=Q=>{let Y=O1(Q*118.31+(T.seed??T.id)%104729*.07887)*43758.5453;return Y-Math.floor(Y)},f1=n1(0)*no,i1=T.seed!=null&&T.seed!==T.id,K=i1?(n1(51)-.5)*.51:0;P.rotation.y=i1?(n1(91)-.5)*.74:0,x.grain.value=f1;let C=0,e1=0,S=0,I=0,R=0,N=0,F=(Q,Y,E)=>et.MathUtils.smoothstep(Q,Y,E),B=(Q,Y=0,E=0,g1=0)=>[Q[0]+Y,Q[1]+E,Q[2]+g1],Z=(Q,Y,E,g1=0)=>B(Q,Y*lo(E),Y*O1(E),g1),$=(Q,Y,E,g1=0)=>B(Q,Y*lo(E),g1,Y*O1(E)),l1=(Q,Y,E)=>[Q[0]+(Y[0]-Q[0])*E,Q[1]+(Y[1]-Q[1])*E,Q[2]+(Y[2]-Q[2])*E],j=(Q,Y)=>{for(let E=0;E<Q;E++)Y(E*no/Q,E,E/Q)},X=Q=>{Q(-1),Q(1)},q=[0,2.52,0],M=[0,.065,0];function k(Q,Y,E,g1,T1=0){if(Ro(E)<.002||Y<=1e-5)return;if(C+Q+2>=D)throw Error("Vault stroke budget exceeded: "+V);let F1=g1(0),P1=F1;for(let p1=0;p1<=Q;p1++){let N1=p1===Q?P1:g1((p1+1)/Q),J1=C*6,io=C*8,D1=p1/Q,K1=Y*(1-T1+T1*4*D1*(1-D1));for(let m1=0;m1<2;m1++){let k1=m1?1:-1,L1=J1+m1*3,Q1=io+m1*4;c1[L1]=P1[0],c1[L1+1]=P1[1],c1[L1+2]=P1[2],L[L1]=N1[0]-F1[0],L[L1+1]=N1[1]-F1[1],L[L1+2]=N1[2]-F1[2],t1[Q1]=k1,t1[Q1+1]=k1*K1,t1[Q1+2]=D1,t1[Q1+3]=E}if(p1<Q){let m1=C*6,k1=C*2;s1[m1]=k1,s1[m1+1]=k1+1,s1[m1+2]=k1+2,s1[m1+3]=k1+2,s1[m1+4]=k1+1,s1[m1+5]=k1+3}else s1.fill(2*C,C*6,C*6+6);C++,F1=P1,P1=N1}}let v=(Q,Y,E=.034,g1=.83)=>k(1,E,g1,T1=>T1?Y:Q),h=(Q,Y,E=0,g1=no,T1=.035,F1=.8,P1=0,p1=0)=>k(tt(6,Math.ceil(A*Ro(g1)/no)),T1,F1,N1=>{let J1=E+N1*g1;return B(Q,Y*lo(J1),Y*O1(J1)*lo(P1),Y*O1(J1)*O1(P1))},p1);function d(Q,Y,E=1){k(1,Y,-E,g1=>B(Q,0,(g1*2-1)*Y))}function f(Q,Y,E=1){d(Q,Y*4,.94*E),g(B(Q,0,-Y*1.34),B(Q,0,Y*1.34),.013,.018,Y,E)}function y(Q,Y,E,g1,T1=.7,F1=5,P1=0){if(E+g1<2e-4)return;if(e1+F1*6>W)throw Error("Vault mesh budget exceeded: "+V);let p1=Y[0]-Q[0],N1=Y[1]-Q[1],J1=Y[2]-Q[2],io=Math.hypot(p1,N1,J1);if(io<1e-4)return;p1/=io,N1/=io,J1/=io;let D1=Math.hypot(p1,N1),K1=D1>.001?-N1/D1:1,m1=D1>.001?p1/D1:0,k1=-J1*m1,L1=J1*K1,Q1=p1*m1-N1*K1,ao,G1,co,X1=(I1,ho,bo,gt)=>{let jo=e1*3;o1[jo]=I1[0]+ho*bo,o1[jo+1]=I1[1]+ho*gt,o1[jo+2]=I1[2]+ho*co,H[2*e1]=T1,H[2*e1+1]=1,e1++},W1=I1=>{let ho=lo(I1),bo=O1(I1);ao=K1*ho+k1*bo,G1=m1*ho+L1*bo,co=Q1*bo};for(let I1=0;I1<F1;I1++)W1(P1+I1*no/F1),X1(Q,E,ao,G1),X1(Y,g1,ao,G1),W1(P1+(I1+1)*no/F1),X1(Y,g1,ao,G1),X1(Y,g1,ao,G1),X1(Q,E,ao,G1),W1(P1+I1*no/F1),X1(Q,E,ao,G1)}function g(Q,Y,E,g1,T1,F1=.7){let P1=l1(Q,Y,.44);y(Q,P1,E,T1,F1,6,T.loop?S:S*.61),y(P1,Y,T1,g1,F1*.94,6,T.loop?S:S*.61)}function z(Q,Y,E=.14,g1=.76){y(Q,Y,E,.001,g1,5,S),v(Q,Y,E*.55,.36)}function b(Q,Y,E,g1){if(e1+3>W)throw Error("Vault mesh budget exceeded: "+V);for(let T1 of[Q,Y,E])o1.set(T1,e1*3),H[e1*2]=g1,H[e1*2+1]=1,e1++}let c={uni:x,corona:O,detail:J,steps:A,random:n1,seed:f1,k:V,sub:B,polar:Z,hor:$,lerp:l1,each:j,sides:X,o:q,floor:M,stroke:k,line:v,arc:h,flare:d,gem:f,tube:y,spike:z,solid:g,tri:b,globe:U,u:F};Object.assign(c,Ho(c)),Object.assign(c,Xo(c));let{plate:e,hoop:i,leaf:o,rail:l,ribbon:s,crystal:n,bloom:a}=c,u=(Q,Y,E=0)=>{h(Q,Y,0,no,.11,.41,zo/2),h(Q,Y*.88,E,5.1,.035,.9,zo/2),Y>.2&&i(Q,.973*Y,.026*Y,0,no,zo/2)};function r(Q,Y,E=1){let g1=V%3,T1=.25*O1(S*1.77+V),F1=lo(Y),P1=O1(Y),p1=(m1,k1,L1=0)=>{let Q1=m1*lo(T1)-L1*O1(T1);return B(Q,E*(Q1*F1-k1*P1),E*(Q1*P1+k1*F1),E*(m1*O1(T1)+L1*lo(T1)))},N1=g1===2?1.13:g1===1?.93:1,J1=[[-1,0,.98],[-.76,.66,.63],[-.38,.86,.92],[-.27,.52,.09],[.27,.52,.78],[.38,.86,.36],[.76,.66,.99],[1,0]],io=[[-.95,.148],[-.76,.242],[-.56,.216],[-.49,g1===1?.155:.196],[.97,.153],[1.44,.119],[1.78,0]],D1=(m1,k1)=>{o1.set(m1,e1*3),H[e1*2]=-k1,H[e1*2+1]=1,e1++};X(m1=>{let k1;for(let[G1,co]of io){let X1=J1.map(([W1,I1])=>p1(W1*N1*co,G1,I1*co*.42*m1));if(k1)for(let W1=0;W1<7&&e1+6<=W;W1++){let I1=J1[W1][2];D1(k1[W1],I1),D1(X1[W1],I1),D1(X1[W1+1],I1),D1(X1[W1+1],I1),D1(k1[W1+1],I1),D1(k1[W1],I1)}k1=X1}let L1=p1(.59*m1,-.66),Q1=p1(.42*m1,-.87),ao=p1(.29*m1,-.92);y(p1(0,-.96),ao,.137*E,.102*E,.49,6),y(ao,Q1,.106*E,.071*E,.72,6),y(Q1,L1,.103*E,0,.79,5),y(ao,p1(.32*m1,-.63),.081*E,.009*E,.82,4),y(Q1,p1(.51*m1,-1.07),.073*E,.001*E,.62,5),v(p1(.13*m1,-.96,.14),p1(.39*m1,-.89,.09),.018*E,.93),f(p1(.41*m1,-.86,.079),.044*E,.8);for(let G1=0;G1<4;G1++){let co=io[G1+2],X1=io[G1+3];v(p1(co[1]*N1*m1,co[0]),p1(X1[1]*N1*m1,X1[0]),.016*E,.55)}if(J)for(let G1=0;G1<7;G1++){let co=-1.57+G1*.079;v(p1(-.056,co,.049*m1),p1(.056,co+.059,.05*m1),E*.012,.57)}}),y(p1(0,-1.69),p1(0,-.96),.065*E,.086*E,-.15,8);for(let m1 of[-1.63,-1.56,-1.15,-1.08])y(p1(0,m1),p1(0,m1+.031),.09*E,.09*E,.61,9);y(p1(0,-1.89),p1(0,-1.73),.001*E,.13*E,.55,6),y(p1(0,-1.73),p1(0,-1.62),.13*E,.053*E,.81,6),y(p1(0,-1.16),p1(0,-.92),0,.211*E,.44,6),y(p1(0,-.92),p1(0,-.53),.211*E,.002*E,.68,6),f(p1(0,-1.74,.117),.054*E),f(p1(0,-.91,.198),.108*E);let K1=(m1,k1)=>p1(m1*N1,k1,.047-k1*.011);if(v(K1(0,.39),p1(0,1.58,.027),.021*E,.6),J)for(let m1=0;m1<6;m1++){let k1=-.52+.148*m1,L1=m1%2?1:-1;v(K1(0,k1),K1(.035*L1,k1+.047),.015*E,.9),v(K1(.035*L1,k1+.047),K1(0,k1+.109),.014*E,.9),v(K1(-.033*L1,k1+.089),K1(.028*L1,k1+.037),.013*E,.9)}d(p1(0,1.78),.32*E,.52+.34*O1(S*5))}function t(Q,Y){y(B(Q,0,-.8*Y),B(Q,0,.78*Y),.12*Y,.06*Y,.68),e(B(Q,0,.4*Y),Y*.42,.068*Y),h(B(Q,0,Y),Y*.18,0,no,.056,1),X(E=>{let g1=B(Q,0,-.76*Y),T1=B(Q,.64*E*Y,-.4*Y);y(g1,T1,.13*Y,.06*Y,.75),z(B(T1,-.18*Y*E,-.07*Y),B(T1,.057*E*Y,.24*Y),.135*Y)})}function p(Q,Y,E){e(Q,Y,.54*Y,E,.34);for(let g1=0;g1<5;g1++){let T1=B(Q,-.12*O1(E)*(g1-2),.12*lo(E)*(g1-2),.41*Y);v(Z(T1,-Y*.78,E),Z(T1,Y*(.55+.18*O1(g1)),E),.023)}}let m=Q=>Q-Math.floor(Q),w=[0,.41,0],G=[0,4.84,0],r1=[-2.32,2.5,0],h1=[2.32,2.5,0],S1=(Q,Y)=>{f(Q,Y),v(B(Q,-Y*2),B(Q,Y*2),Y*.14,1.08)},oo=(Q,Y,E)=>j(5,g1=>o(Q,Z(Q,Y,g1+E),Y*.164,.08*Y,.36,.91)),_o=(Q,Y)=>{let E=[0,Y,0];y(E,B(E,0,.19),Q,Q*.91,.38,16),y(B(E,0,.19),B(E,0,.2),Q*.91,0,.27,16),u(B(E,0,.21),Q*.86,S)},to=go(V),Io=xo[V];function ut(Q,Y=1.5){if(Io)Wo(c,Q,(I-to)*T.duration,Y,Io[1]);else{x.spark.value.set(...Q);let E=Math.exp(-((I-to)**2)*119);d(Q,Y*(1+E*.54),E*1.12)}}let ht=kt[Math.floor(V/20)];return Object.assign(c,{ring:u,sword:r,anchor:t,tablet:p,pin:S1,star:oo,pedestal:_o,cycle:m,low:w,up:G,left:r1,right:h1,pulse:ut,pivot:to}),(Q,Y=0,E=0)=>{I=T.loop?m(Q/T.duration):ot(1,tt(0,Q/T.duration)),S=T.loop?no*I:Q,R=Y,N=E;let g1=T.loop?1:F(I,0,.127)*(1-F(I,.825,1));x.life.value=g1,x.now.value=S,x.phase.value=I,x.force.value.set(R,N),x.spark.value.set(0,2.47,0),x.strength.value=0,x.age.value=-1,C=e1=0;let T1=no*I,F1=F(I,to*.42,to),P1=F(I,to,ot(.94,to+.283));Object.assign(c,{t:S,h:I,w:T1,v:O1(T1),z:lo(T1),wx:R,wz:N,a:F(I,.025,to*.58),b:F1+K*F1*(1-F1),c:P1-K*P1*(1-P1),d:F(I,.73,.96),lag:I-to,kick:I<to?0:O1((I-to)*36)*Math.exp(-12*(I-to))}),_?_(S,R,N,c):ht(c),a1(C,e1)}}function nt(){let P,T,_;return(V,x,J,A,U)=>{let O=[x.id,x.seed,x.style,x.density,x.turbulence,...x.colors].join("|");O!==P&&(T?.traverse(H=>{H.geometry?.dispose(),H.material?.dispose()}),T=new zt,_=Mo(T,{...x,lod:3}),P=O),_(J,A,U),T.updateMatrixWorld();let D=V.globalAlpha,[W,c1,L]=x.colors,t1=[],s1=[],o1=(H,a1,n1,f1)=>[a1*H[0]+n1*H[4]+f1*H[8]+H[12],a1*H[1]+n1*H[5]+f1*H[9]+H[13]-.26*(a1*H[2]+n1*H[6]+f1*H[10]+H[14]),a1*H[2]+n1*H[6]+f1*H[10]+H[14]];T.traverse(H=>{if(!H.isMesh||!H.visible||H.isInstancedMesh)return;let{geometry:a1}=H;if(a1.isInstancedBufferGeometry||a1.type==="PlaneGeometry")return;let n1=H.matrixWorld.elements,f1=a1.attributes,i1=f1.position.array,K=S=>o1(n1,i1[3*S],i1[3*S+1],i1[3*S+2]);if(f1.amount){let S=f1.amount.array;for(let I=0;I<a1.drawRange.count/6;I++)a1.index.array[6*I]!==a1.index.array[6*I+1]&&s1.push([K(I*2),K(I*2+2),Math.abs(S[8*I+1]),S[8*I+3]]);return}let C=Math.min(a1.drawRange.count,a1.index?.count??f1.position.count),e1=S=>a1.index?a1.index.array[S]:S;for(let S=0;S<C;S+=3){let I=K(e1(S)),R=K(e1(S+1)),N=K(e1(S+2)),F=R[0]-I[0],B=R[1]-I[1],Z=R[2]-I[2],$=N[0]-I[0],l1=N[1]-I[1],j=N[2]-I[2],X=F*l1-B*$,q=B*j-Z*l1,M=Z*$-F*j;if(Math.abs(X)<4e-5)continue;let k=f1.shading?.array[S*2]??.69,v=Math.abs((-.43*q+.71*M+.46*X)/Math.hypot(q,M,X))+.21*Math.abs(k);t1.push([I,R,N,I[2]+R[2]+N[2],v])}}),V.globalCompositeOperation="source-over",t1.sort((H,a1)=>H[3]-a1[3]);for(let[H,a1,n1,,f1]of t1)V.beginPath(),V.moveTo(H[0],H[1]),V.lineTo(a1[0],a1[1]),V.lineTo(n1[0],n1[1]),V.closePath(),V.fillStyle=f1>.969?L:f1>.54?c1:W,V.fill();V.globalCompositeOperation="lighter";for(let[H,a1,n1,f1]of s1)if(f1<0){let i1=(H[0]+a1[0])/2,K=(H[1]+a1[1])/2;if(n1<.001)continue;let C=V.createRadialGradient(i1,K,0,i1,K,n1);C.addColorStop(0,L),C.addColorStop(.24,c1+"65"),C.addColorStop(1,W+"00"),V.fillStyle=C,V.globalAlpha=D*Math.min(.71,-f1),V.fillRect(i1-n1,K-n1,2*n1,2*n1)}else V.globalAlpha=D*Math.min(.83,f1*.67),V.lineWidth=Math.max(.009,n1*.59),V.strokeStyle=f1>.9?L:c1,V.beginPath(),V.moveTo(H[0],H[1]),V.lineTo(a1[0],a1[1]),V.stroke()}}function st(P,T,_,V=0,x=0){let{sin:J,cos:A,PI:U,min:O,max:D}=Math,W=2*U,c1=_*5.2/(T.duration||5.2);if(c1<=0||c1>=5.2)return;let[L,t1,s1]=T.colors,o1=["#ff467c","#ff9040","#ffe568","#38ffcc","#34b5ff","#b561ff"],H=T.style==="cinematic",a1=T.style==="toon",n1=(T.lod??0)<2,f1=c=>D(0,O(1,c)),i1=(c,e)=>{let i=f1((c1-c)/(e-c));return i*i*(3-2*i)},K=(c,e)=>Math.exp(-((c1-c)**2)/(e*e)),C=P.globalAlpha*i1(.01,.4)*(1-i1(4.38,5.19)),e1=i1(.02,.84),S=i1(4.21,5.13),I=i1(.81,1.72),R=i1(1.16,1.42),N=1.16+1.24*e1+.109*J(c1*2.24)+.19*R-.66*S,F=.13+.87*e1-.76*S+.072*K(1.37,.19),B=K(1.26,.15)+.37*K(1.72,.1)+.67*K(3.9,.18),Z=i1(3.88,4.98),$=c=>{let e=J(c*13.47+(T.seed??2733)*.1)*35714.379;return e-Math.floor(e)};P.save();function l1(c,e=1){P.fillStyle=c,P.globalAlpha=C*f1(e),P.fill()}function j(c,e=1,i=.02){P.strokeStyle=c,P.globalAlpha=C*f1(e),P.lineWidth=i,P.stroke()}function X(c,e,i,o,l,s,n,a=.02){P.beginPath(),P.ellipse(c,e,i,o,l,0,W),j(s,n,a)}function q(c){P.beginPath();for(let e of c)P.lineTo(...e)}function M(c,e,i,o,l){if(i<=.002||l<=0)return;let s=P.createRadialGradient(c,e,0,c,e,i);s.addColorStop(0,"#ffffff"),s.addColorStop(.14,o),s.addColorStop(1,o+"00"),P.beginPath(),P.arc(c,e,i,0,W),l1(s,l)}function k(c,e,i,o,l){let s=P.createLinearGradient(c,e,i,o);for(let n=0;n<l.length;n++)s.addColorStop(n/(l.length-1),l[n]);return s}let v=k(-1,0,1,.05,["#855028","#f7a940","#ffefae","#ae6332","#ffe492","#b55e2c"]);P.globalCompositeOperation="lighter",M(0,N,2.52,t1,.26+.21*B),X(0,N,2.1,2.1,0,t1,.37*I,.018),Z>0&&X(0,N,.71+Z*3.67,.71+Z*3.67,0,"#9cebff",Z*(1-Z)*2,.032);for(let c of[.48,.54])X(0,.15,3.1*c,.5*c,0,s1,.67);let h=i1(.24,1.21)*(1-i1(3.52,4.07)),d=(N-1.42)*i1(.38,1.26);if(h>.001){let c=k(-.31,0,.31,0,[t1+"00",t1,"#f1ffff",t1,t1+"00"]);q([[-.31,.1],[.31,.1],[.18,d],[-.18,d]]),l1(c,.44*h),q([[0,.12],[0,d]]),j("#fff7d9",h,.048),M(0,.13,.61,t1,.82*h)}for(let c=0;c<6;c++){let e=c<3?-1:1,i=Math.abs(c-2.5)-.5,o=i1(1.86+.084*(i+.5),2.52+.084*(i+.5)),l=f1((c1-3.23-.061*(i+.5))/.58)**2;if(o<.01||l>.99)continue;let s=(.91-.525*i)*o+.72*(1-o)+.034*J(c1*3+i*2),n=(t,p)=>{let m=.78+(2.98+.27*i)*t*o+6.6*l,w=.17*i-.14-.51*J(U*t)*o+(.19+.078*J(U*t))*(1-t**2.25)*O(1,t*9)*p;return[e*(m*A(s)-w*J(s)),N+.22+m*J(s)+w*A(s)]},a=o*(1-l),u=t=>Array.from({length:n1?33:15},(p,m)=>n(m/(n1?32:14),t)),r=o1[c];q(u(0)),j(r,a*.13,.68),q(u(1).concat(u(-1).reverse())),l1(r,a*.72),j(r,a,.039),q(u(1).concat(u(.32).reverse())),l1("#feffff",a*.47),q(u(0)),j("#e7ffff",a,.026),q(u(-1.28)),j(r,a*.51,.015),n1&&(q(Array.from({length:34},(t,p)=>n(.12+p*.017,.31*J(p*.86)))),j("#ffefbb",a*.84,.016)),M(...n(.98,0),.21,r,.7*a)}P.globalCompositeOperation="source-over",P.save(),P.translate(0,N),P.scale(F,F),P.rotate(.095*J(c1*1.89));let f=c1*.72+e1*1.41+i1(3.4,4.91)*1.82,y=(c,e,i)=>[e*A(c),i-.09*e*J(c)];for(let c=0;c<10;c++){let e=f+c*W/10,i=e+W/10;if(J((e+i)*.5)<0)continue;let o=y(e,.88,.18),l=y(i,.88,.18),s=y((e+i)*.5,.64,.82),n=y(e,.39,1.22),a=y(i,.39,1.22),u=.5+.5*A(e*2.4+f),r=(t,p)=>{q(t),P.closePath(),l1(p,.98),j("#bcdaff",.51,.012)};r([o,l,[0,-1.62]],k(o[0],o[1],0,-1.62,[L,u>.47?t1:"#4c6ec7",u>.71?"#eafbff":"#8bbfff",L])),r([o,l,s],u>.55?t1:L),r([o,s,n,y(e-.1*U,.64,.82)],k(n[0],n[1],o[0],o[1],[t1,L])),r([n,s,a],u>.51?"#5ea1e9":t1),r([n,a,[0,1.72]],k(0,.97,0,1.72,[L,t1,"#cafaff"]))}P.translate(0,.67*(1-I));let g=(c,e,i)=>[e*A(c),i-e*.13*J(c)];for(let c=0;c<10;c++){let e=f-c1*.37+c*W/10;if(J(e)<0)continue;let i=g(e,c%2?1:1.13,c%2?.67:.99);q([g(e-.17,.97,.22),i,g(e+.17,.97,.22)]),l1(v),q([g(e,.98,.18),i]),j("#ffe7a4",.92,.025),M(...i,.115,"#53d4ff",.96),c%2===0&&(q([g(e-.15,.97,.16),g(e,.55,-.65),g(e+.15,.97,.16)]),l1(v))}let z=c=>Array.from({length:33},(e,i)=>g(U*i/32,.97,c));q(z(.32).concat(z(.115).reverse())),l1(v),j("#ffe098",.96,.024);for(let c=0;c<22;c++){let e=c*U/22;q([g(e,.97,.14),g(e+.061,.97,.28)]),j("#662c19",.77,.018)}P.restore(),P.globalCompositeOperation="lighter";for(let c of[-1,1])X(0,N,1.62*F,.52*F,c*(.83+.24*J(c1)),s1,.68,.017);M(0,N-1.42,.84,s1,R*(1-S)*.73+B),M(0,N+1.28,.6,"#74eeff",.52*e1);let b=Math.max(16,Math.round((H&&n1?340:124)*(T.density??1)));for(let c=0;c<b;c++){let e=($(c)+c1*.29)%1,i=$(c+101)*W+c1*.74,o=.47+2.42*$(c+5),l=4.67*e;c%3===0&&(e=f1((c1-(c%2===0?1.26:3.9))/1.31),o=.58+3.16*e,l=N+o*J(i)+1.36*e-3.91*e*e);let s=o*A(i)+.131*(V+.2*x)*e*e,n=(.009+.019*$(c+8))*J(e*U);n<.001||l<0||(P.beginPath(),P.ellipse(s,l,n,n*(a1?1:1.76),i,0,W),l1(c%2?s1:"#a9ecff",.72))}P.restore()}function at(P,T,_,V,x,J){if(T.markStyle==="vault-prism")return st(P,T,_,V,x);let A=J.state.get("vault");A||J.state.set("vault",A=nt()),A(P,T,_,V,x)}var{sin:Z1,cos:fo,PI:Vo,max:Mt,min:So,exp:ct}=Math,To=2*Vo,it=new Set([3,5,9,16,18,23,29,35,40,41,45,47,50,57,69,73,78,81,85,89,91]),Tt=new Set([0,5,6,9,10,16,18,29,34,45,47,50,51,53,54,55,58,66,77,80,82,85,86,87,89,95]),rt=new Set([3,7,10,13,23,24,29,31,40,64,32,34,37,41,42,45,47,55,57,59,60,66,70,71,73,75,77,78,79,81,88,89,91,94,97,92,96,98,99]),At=new Set([23,29,40,45,57,73,79,81,89,91]),_t=new Set([45,79]),jt=new Set([23,40,57,64,81]),so=(P,T,_)=>{let V=Mt(0,So(1,(P-T)/(_-T)));return V*V*(3-2*V)};function lt(P,T){let _=go(P),V=so(T,.42*_,_),x=so(T,_,So(.94,_+.283)),J=T*To;switch(P){case 5:return[-2.65+5.14*V-4.23*x,2.38+.53*Z1(J)];case 7:return[2.91*fo(J),3.29-fo(.5*Vo*fo(J))*(1.23+.32*Z1(J))];case 8:return[-2.51+5.02*V,2.49];case 13:return[1.36*Z1(J),2.43+.41*Z1(J)**2];case 16:return[1.89*fo(To*so(T,.09,.68)),1.57];case 18:return[0,3.71-2.83*V+1.35*x];case 32:return[0,1.16+1.24*so(T,.004,.161)+.19*so(T,.22,.273)];case 41:return[-2.84+3.53*V,4.83-4.21*V];case 42:return[-1.07-.82*so(T,.14,.53)+5.69*so(T,.53,.78),2.52];case 56:return[(T-.5)*6.1,2.13+.56*Z1(T*6)];case 62:return[-2.41+4.82*V,2.52+.39*Z1(V*18)];case 71:return[0,.24+2.33*V];case 78:return[-2.23+2.7*V,5.1-4.47*V];case 84:return[2.21*fo(J),2.1+Z1(J)];case 89:return[0,4.91-3.87*V];default:return[0,it.has(P)?1.06:2.46]}}function ft(P,T){let _=P.variant,V=go(_),x=To*T,J=so(T,.01,V),A=so(T,V-.03,So(.99,V+.29)),U=so(T,.73,1),O=P.loop?.5-.5*fo(x):J*(1-U),D=(_%2?1:-1)*(.18+.21*Z1(_*2.7)**2)*(P.loop?Z1(x):Z1(x-1.42)),W=Tt.has(_),L=(W?.47:.19)+(W?.22:.083)*fo(x+.57),[t1,s1]=lt(_,T),o1=At.has(_)?2.84:it.has(_)?1.93:2.48,H=o1+(s1-o1)*.32+(P.loop?.09*Z1(x):.13*O),a1=P.loop?O:J-.92*A-.08*U,n1=(rt.has(_)?12.94:11.35)-(rt.has(_)?.91:1.43)*a1+(_t.has(_)?.74:jt.has(_)?.62:0),f1=37.8,i1=n1*fo(L),K=[.24*t1,H,0];return{eye:[K[0]+i1*Z1(D),H+n1*Z1(L),i1*fo(D)],aim:K,lens:f1,bank:.023*Z1(x),rush:xo[_]?.19*J*(1-A):0,half:n1*Math.tan(f1*Vo/360)}}function dt(P,T){let _=P.variant,V=go(_),[x,J]=lt(_,T),A=P.loop?1:so(T,0,.13)*(1-so(T,.81,1)),U=(T-V)*P.duration,O=P.loop?.5-.5*fo(To*T):ct(-U*U*2.9),D=xo[_]&&U>=0?ct(-6*U):0;return{point:[x,J,.42],power:(8+11*O+29*D)*A,reach:10.4}}var{sin:pt,PI:mt,min:qt,max:Ct}=Math,Ao=(P,T,_)=>{let V=qt(1,Ct(0,(P-T)/(_-T)));return V*V*(3-2*V)},Ft=P=>P.markStyle==="vault-prism"?[[0,"Above the core"],[1.26/5.2,"Contact"],[1.72/5.2,"Crown orbit"],[3.26/5.2,"Blade pursuit"],[3.9/5.2,"Explosion view"]]:(P.phases??No(P.variant,P.loop)).map(([T],_)=>[T,["Establish","Track","Focus","Withdraw"][_]]);function Pt(P,T,_,V,x,J,A){if(P.markStyle!=="vault-prism")return;let U=_*5.2,O=Ao(U,.87,1.6)*(1-Ao(U,3.26,3.94));T.yaw+=.34*A*pt(mt*Ao(U,1.26,3.26)),T.aim+=.71*A*O,T.zoom-=.16*A*O,T.rush=.46*A*pt(mt*Ao(U,3.26,3.9))}function Vt(P,T,_,V,x){if(P.markStyle!=="vault-prism")return null;let J=V(x(T,0,1.26))*(1-V(x(T,3.26,4.35)));return{zoom:.121*_*J,yaw:.05*_*J}}var vt={story:!0,rail:!0,shots:Ft,frame:ft,light:dt,move:Pt,push:Vt};var Ue=Go({key:"vault",kinds:[Lo({kind:"vault",render:Mo,look:{cycle:!0},flat:at,camera:vt,loopRestart:!0,windClock:(P,T)=>P.loop?Math.sin(2*Math.PI*T*(P.energy??1)*(P.rate??1)/P.duration):T})]});export{Ue as default};
