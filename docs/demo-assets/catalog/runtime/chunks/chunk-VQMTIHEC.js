/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as Ie,b as Oe}from"./chunk-2YMK3GJC.js";import{a as _e}from"./chunk-EBVVJZJG.js";import{a as Pe,n as Te}from"./chunk-WCF6RCN4.js";import*as g from"three";function Re(be,z,qe,ie,xe,w,V){let x=z.variant??z.id-3001,O=(z.lod||0)<2&&z.quality!=="eco",{sin:k,cos:C,PI:G,max:W,min:ae,abs:X,atan2:ne}=Math,$=G*2,L=[],ce=[],le=[],fe=[],Y=[],K=new g.Object3D,ee=new g.Vector3,te=new Map,A=(e,t,c)=>g.MathUtils.smoothstep(e,t,c),E=(e,t,c)=>W(1e-5,A(e,t,t+6)*(1-A(e,c-11,c))),r=-1;function B(e){r=Y.length;let t=new g.Object3D;Y.push(t.matrix),fe.push(c=>{e(t,c),t.updateMatrix()})}function oe(e,t,c,p,u,d,b=1,P=1,Z=1,D=0,de=0,N=0){te.has(e)||te.set(e,t());let me=te.get(e),ye=me.attributes.position;K.position.set(p,u,d),K.rotation.set(D,de,N),K.scale.set(b,P,Z),K.updateMatrix();let ke=L.length/3;for(let j=0;j<ye.count;j++)ee.fromBufferAttribute(ye,j).applyMatrix4(K.matrix),L.push(ee.x,ee.y,ee.z),ce.push(r,c),me.index||le.push(ke+j);if(me.index)for(let j of me.index.array)le.push(ke+j)}let S=(...e)=>oe("box",()=>new g.BoxGeometry(1,1,1),...e),se=(...e)=>oe("band",()=>new g.CylinderGeometry(1,1,1,O?12:7),...e),T=(...e)=>oe("stud",()=>new g.IcosahedronGeometry(1,0),...e),H=(e,t,c,p=0,u=0,d=0)=>oe("rim"+e+t,()=>new g.TorusGeometry(e,t,O?7:4,O?72:36),c,p,u,d);function ze(){se(4,-.92,0,0,.056,1.8,.056,0,0,G/2);for(let e of[-1.76,-1.62,-.51,-.39])se(1,e,0,0,.083,.073,.083,0,0,G/2);oe("head",()=>new g.CylinderGeometry(.002,.17,.58,4),0,-.29,0,0,1,1,1,0,0,-G/2);for(let e of[-1,1])if(S(2,-.33,e*.054,.063,.48,.027,.039,0,0,-e*.2),S(1,-1.42,e*.108,0,.47,.093,.017,0,0,-e*.18),O)for(let t=0;t<6;t++)S(2,-1.65+t*.059,e*(.16-t*.012),.012,.013,.112,.017,0,0,-e*.52)}if(x===1&&(B((e,t)=>{let c=A(t,14,31),p=ae(1,W(0,(t-32)/19));e.position.set(-4+4*c+2.34*p,3.9-1.66*c-2.16*p+4.4*p*(1-p),.4*(1-c)+.06+4*p*(1-p)),e.rotation.z=t<31?-.392:ne(2.24-8.8*p,2.34),e.scale.setScalar(.87*E(t,9,83))}),ze()),x===24)for(let e of[-1,1]){B((t,c)=>{let p=A(c,7,25),u=A(c,41,57);t.position.set(e*(3.25-2.97*p+(e>0?2.54*u:1.04*u)),2.12+p*.1+(e>0?.51:-.67)*u,.27),t.rotation.set(-.36,e<0?.29:G-.29,.17*e-e*u*.56),t.scale.setScalar(E(c,2,88))}),S(4,-.47,0,0,1.09,.71,.67);for(let t=0;t<4;t++){let c=-1.24+t*.268;se(0,c,0,0,.63-t*.059,.28,.59-t*.05,0,0,G/2),se(1,c-.132,0,0,.66-t*.059,.046,.62-t*.05,0,0,G/2);for(let p of[-1,1])T(2,c,.03,p*(.592-.05*t),.063,.063,.057),T(0,c,p*.54,0,.13,.31-t*.057,.091,.13,.26,.41)}for(let t=0;t<4;t++){let c=.32-.222*t;S(0,.045,c,.08,.42,.192,.79),S(1,.216,c,.08,.079,.153,.65),T(0,.082,c,.425,.153,.107,.116),T(2,.221,c,.435,.047,.044,.036)}S(1,-.092,.216,.486,.46,.206,.24,0,.15,-.67)}if(x===44){B((e,t)=>{e.position.set(-2.85+5.7*W(0,ae(1.33,(t-31)/22)),2.1,.94),e.scale.setScalar(1.21*E(t,4,71))}),ze(),B((e,t)=>{e.position.set(-2.82,2.11,-.06),e.scale.setScalar(E(t,0,65)),e.rotation.x=-.8}),S(4,-.51,0,0,2.41,.21,.33);for(let e of[-1,1]){for(let t=0;t<6;t++){let c=(t+.5)/6;S(t%3===0?1:4,-.73+.66*k(c*G),0,e*c*1.89,.23,.22,.464,0,e*.77*C(c*G))}T(1,-.72,0,e*1.9,.14,.13,.16)}for(let[e,t]of[[1,45],[2.34,52]])for(let c of[-1,1]){B((p,u)=>{let d=A(u,t,t+23);p.position.set(e+.87*d,2.1+c*(.87+.47*d)-d*.64,0),p.rotation.set(.16*c,.64+.35*d,-d*.92*c),p.scale.setScalar(E(u,3,83))}),S(0,0,0,0,.24,1.72,1.38);for(let p of[-.61,.61]){S(1,0,.02,p,.29,1.74,.083);for(let u of[-.68,.7])T(2,-.16,u,p,.061,.061,.061)}S(1,0,c*.76,0,.28,.09,1.42)}}if(x===77){B((e,t)=>e.scale.setScalar(E(t,0,94)));for(let e=0;e<16;e++){let t=e*2.39,c=1-e/17;T(e%3?5:3,C(t)*(.32+c*.56),.19+.57*(1-c),.38+k(t)*.67,.43+c*.49,.48+1.23*c,.69,t*.15,.46,-.27*C(t))}T(5,0,.71,.22,1.01,2.24,1.46,0,.48,-.17)}let Ae=new Set([41,43,46,82]);if(x>=30&&x<=39||Ae.has(x)){let e=V.filter(t=>x===43?t.t===4:x===46?t.t===18:x===41||x===82||t.kind===1);for(let t of e.slice(0,7)){let{t:c,dt:p,fn:u}=t;if(B((d,b)=>{let P=W(0,ae(1,(b-c)/p)),Z=u(P),D=u(ae(.999,P)+.001);d.position.set(...Z),d.rotation.set(.24*b,.36,ne(D[1]-Z[1],D[0]-Z[0])),d.scale.setScalar(E(b,c-1,c+p+10)*(x===41?.81:1))}),x===41||x===82)ze();else if(x===46)T(3,0,0,0,.69,.74,.59);else{let d=x===43?.5:.31;T(0,0,0,0,d,d,d),H(d*.95,.034,1);for(let b=0;b<8;b++){let P=b*G/4;T(x===43?2:1,C(P)*d,k(P)*d,0,.15,.06,.062,0,0,P)}}}}if(x===47||x===48)for(let e of x===48?[-1,1]:[-1]){if(B((t,c)=>{let p=A(c,34,57);t.position.set(e*1.56*(1-p),x===47?1:1.62+.62*p,.11),t.rotation.set(.04,.27*e,.129*c*e),t.scale.setScalar(E(c,0,x===47?38:68))}),x===47){se(4,0,0,0,.96,1.31,.96,G/2);for(let t of[-.61,.62])H(.94,.057,1,0,0,t)}else{H(1.33,.102,0),H(1.23,.047,1);for(let t=0;t<12;t++){let c=t*$/12;S(4,.59*C(c),.59*k(c),0,1.27,.063,.13,0,0,c),T(0,1.43*C(c),1.43*k(c),0,.41,.13,.064,0,0,c+.36)}}T(1,0,0,.13,.26,.26,.35)}if(x===91){for(let e=0;e<5;e++){let t=2.06-.078*e;B((p,u)=>{let d=A(u,43,59);p.position.set(0,2.24-.38*d,0),p.rotation.set(e+.11*k(u*.06+e)+d*.57,0,.21*e+.41*d,"ZXY"),p.scale.setScalar(E(u,4+4*e,78-1.5*e))}),H(t,.049,1),H(t-.088,.017,2);let c=O?44:22;for(let p=0;p<c;p++){let u=$*p/c,d=C(u),b=k(u);S(p%4?1:2,d*(t-.11),b*(t-.11),0,p%4?.13:.24,.038,.045,0,0,u),p%11===0&&T(1,d*t,b*t,0,.142,.142,.142)}}B((e,t)=>{e.position.set(0,2.24,0),e.rotation.z=t*.056,e.scale.setScalar(E(t,13,69))}),H(.69,.069,1),H(.57,.019,2),T(0,0,0,0,.46,.46,.46);for(let e=0;e<12;e++){let t=$*e/12;T(e%2?1:2,.77*C(t),.77*k(t),0,e%2?.28:.65,.106,.1,0,0,t)}}for(let[e,t,c,p,u]of w.slice(0,6))if(x!==24){B((d,b)=>{d.position.set(t[0],t[1],t[2]-.34),d.rotation.y=(x===1?-.61:.16)+.31*A(b,e+26,e+50),d.rotation.z=u,d.scale.setScalar(c*E(b,e,e+53))}),se(0,0,0,0,.94,.13,.94,G/2),H(.9,.061,1),H(.704,.017,2),H(.31,.038,1),T(1,0,0,.11,.286,.286,.22);for(let d=0;d<p*2;d++){let b=$*d/(p*2);S(d%2?1:2,.552*C(b),.552*k(b),.078,.41,.026,.034,0,0,b),T(1,.812*C(b),.812*k(b),.08,.054,.054,.061)}}for(let[e,t,c]of xe.filter(p=>p[1][1]<.3).slice(0,9)){B((p,u)=>{let d=E(u,e,e+46);p.position.set(t[0],.022,t[2]),p.scale.set(c*d,c*d*(.5+.52*A(u,e,e+6)*(1-A(u,e+8,e+19))),c*d)});for(let p=0;p<(O?27:13);p++){let u=p*2.39996,d=.41+p%8/7;T(p%4?5:3,d*C(u),.024,d*k(u),.32,.08+.14*X(C(7*u)),.41,u*.09,u,.24*k(u))}}if(!Y.length)return;let re=new g.BufferGeometry;re.setAttribute("position",new g.Float32BufferAttribute(L,3)),re.setAttribute("metalPart",new g.Float32BufferAttribute(ce,2)),re.setIndex(le);for(let e of te.values())e.dispose();let pe=Te({uniforms:{...qe,frames:{value:Y.concat(Array(24-Y.length).fill(new g.Matrix4))}},side:g.DoubleSide,transparent:!0,forceSinglePass:!0,depthWrite:!0,vertex:ie+`
      attribute vec2 metalPart;
      uniform mat4 frames[24];
      void main(){
        vec4 mv=modelViewMatrix*frames[int(metalPart.x)]*vec4(position,1.);
        v=vec4(mv.xyz,metalPart.y);
        localStone=position;
        gl_Position=projectionMatrix*mv;
      }`,fragment:ie+`
      void main(){
        vec3 n=normalize(cross(dFdx(v.xyz),dFdy(v.xyz))+1.e-8);
        vec2 uv=localStone.xy+localStone.z*vec2(.71,.32);
        float grain=noise2(uv*16.);
        float detail=noise2((uv+grain*.053)*vec2(79.,123.));
        float burnish=noise2(uv*vec2(4.,96.));
        float key=sat(dot(n,normalize(vec3(-.62,.73,.41))));
        float fresnel=pow(1.-abs(n.z),2.6);
        float rim=sat(dot(n,normalize(vec3(.71,.76,.32))));
        float spec=pow(sat(dot(n,normalize(vec3(-.53,.61,.77)))),12.);
        vec3 base=vec3(.108,.151,.22);
        if(v.w==1.)base=vec3(.48,.232,.053);
        if(v.w==2.)base=tip*.62+accent*.43;
        if(v.w==3.)base=vec3(.24,.138,.07);
        if(v.w==4.)base=vec3(.161,.064,.021);
        if(v.w==5.)base=vec3(.06,.072,.097);
        vec3 col=base*(.29+1.4*key+.56*rim)*(.56+.42*grain+.39*detail);
        if(v.w<3.)col+=mix(base,tip,.5)*(.033+.48*pow(rim,5.)+.54*fresnel+1.66*spec)*(.39+.75*burnish);
        else col+=accent*.25*rim*rim*detail+vec3(.06)*grain*grain;
        if(v.w==2.)col+=tip*.59;
        if(mode==3.)col=floor(col*8.+.39)/8.;
        gl_FragColor=vec4(col,ending());
      }`}),M=new g.Mesh(re,pe);return M.name="Frontier · forged parts",M.frustumCulled=!1,M.renderOrder=4,be.add(M),e=>{for(let t of fe)t(e)}}import*as U from"three";function nt(be,z,qe,{prism:ie=!1,psy:xe=!1}={}){let{sin:w,cos:V,hypot:x,PI:O,max:k,min:C,imul:G,round:W,abs:ae}=Math,X=2*O,ne=z.variant??z.id-3001,$=!ie&&!xe,L=$&&z.element==="Water",ce=[],le=[],fe=[],Y=k(0,C(3,z.lod|0)),K=z.style==="toon",ee=z.style==="stylized",te=z.style==="natural",A=Y<2&&z.quality!=="eco",E=(z.density??1)*(K?.56:ee?.74:te?.92:1)*(z.quality==="eco"?.72:1),r=_e(z.seed),B=Ie(),{C:oe,G:S,H:se,L:T,R:H,A:ze,B:Ae,both:re,many:pe,plus:M,ring:e,face:t,mix:c,bend:p}=B,u=()=>({position:[],coord:[],launch:[],event:[],index:[]}),d=u(),b=u(),P=u(),Z=(n,f,o,i,a)=>{n.position.push(f[0],k(.032,f[1]),f[2]),n.coord.push(...o),n.launch.push(...i),n.event.push(...a)};function D(n,f,o,i,a=0,s=23,l=42){$&&o>.065&&a<5&&a!==2&&fe.push({t:n,dt:f,w:o,fn:i,kind:a}),L&&(a===0||a===4)&&(a=5,o*=2.6,s=34);let v=l<=16?[1,1,.78,.62]:[1.64,1.22,.78,.47],m=k(3,W(l*v[Y])),y=r(),h=i(0),R=h;for(let _=0;_<=m;_++){let q=_/m,I=_<m?i((_+1)/m):h,F=d.position.length/3,he=[I[0]-R[0],I[1]-R[1],I[2]-R[2],a];for(let Q of[-1,1])Z(d,h,[q,Q,y],he,[n,f,o,s]);_<m&&d.index.push(F,F+1,F+2,F+2,F+1,F+3),R=h,h=I}}let de=(n,f,o,i=0,a=0,s=.36,l=.17,v=18,m=0)=>D(n,v,l,p(f,o,[i,a,s]),m,m===1?36:23),N=(n,f,o,i=.12,a=13,s=0)=>D(n,a,i,l=>c(f,o,l),s,26,12),me=(n,f,o,i=0,a=20,s=.12,l=0)=>D(n,a,s,v=>{let m=v*X;return M(f,o*V(m),o*w(m)*w(i),o*w(m)*V(i))},l,31,66),ye=(n,f,o,i,a,s=1.7,l=30,v=.11,m=0,y=0)=>{D(n,l,v,h=>e(c(f,o,h),y+h*X*s,i+(a-i)*h),m,32,W(46*k(1,Math.abs(s))))};function ke(n,f,o,i=1){let a=[];for(let s=0;s<=16;s++){let l=s===0||s===16?0:i;a.push(M(c(f,o,s/16),(r()-.5)*l*.66,(r()-.5)*l*.48,(r()-.5)*l*.44))}if(D(n,10,.055*i,s=>a[C(16,W(s*16))],3,21,16),Y<2)for(let s=3;s<=14;s+=4){let l=a[s],v=M(l,r()*1.25-.625,r()*.8-.52,r()-.5);de(n+s*.6,l,v,.19,-.13,.14,.026,8,3)}}function j(n,f,o,i,a=0,s=34){let l=b.position.length/3,v=r(),m=r();for(let[y,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])Z(b,f,[y,h,v],[...o,m],[n,s,i,a]);b.index.push(l,l+1,l+2,l,l+2,l+3)}function ge(n,f,o,i,a=0,s=54){let l=r(),v=P.position.length/3,m=a===4?4:a===3?3:a===1?6:5;for(let y=0;y<m;y++){let h=X*y/m+O*.25;for(let q of[0,1]){let I=a===4?1:(q?a===1?.44:.51:.93)*(.72+r()*.42),F=a===4?q:q?.74+r()*.2:r()*.09;Z(P,f,[V(h)*I,F,w(h)*I],[...o,l],[n,s,i,a])}let R=v+y*2,_=v+(y+1)%m*2;P.index.push(R,_,R+1,_,R+1,_+1),y>0&&y<m-1&&P.index.push(v,R,_,v+1,R+1,_+1)}if(a!==4){let y=v+m*2;Z(P,f,[.08,1.14,-.11],[...o,l],[n,s,i,a]);for(let h=0;h<m;h++)P.index.push(y,v+2*h+1,v+2*((h+1)%m)+1)}}let Ve=(n,f,o,i=.43,a=49)=>ge(n,f,o,i,ie?3:xe?4:1,a);function ve(n,f,o=[0,.34,0],i=1,a=14){for(let s=0;s<k(2,W(a*E));s++){let l=r()*X,v=r()*i;j(n+r()*5,M(f,.17*V(l),.12,.17*w(l)),M(o,v*V(l),r()*.87*i,v*w(l)),(.21+.55*r())*i,1,25+r()*24)}}function Se(n,f=S,o=1,i=[0,0,0]){$&&ce.push([n,f,o]);let a=f[1]<.3;j(n-.6,f,[0,0,0],o*.94,2,17),j(n,f,[0,0,0],o*1.52,a?3:4,24);let s=W((a?72:62)*E*o);for(let l=0;l<s;l++){let v=r()*X,m=r()*2-1,y=Math.sqrt(1-m*m),h=(1+r()*6.2)*o,R=M(i,V(v)*y*h,(a?Math.abs(m)+.22:m+.35)*h,w(v)*y*h);j(n+r()*3.5,f,R,.008+r()*.023,0,12+r()*24),l%5===0&&ge(n+r()*3,f,R.map(_=>.74*_),(.03+.091*r())*o,0,30+r()*24)}ve(n,f,i.map(l=>.21*l),.84*o,a?16:6)}function Ee(n,f,o,i=1){let a=Array.from({length:15},(s,l)=>M(c(f,o,l/14),i*.23*(r()-.5),0,i*.32*(r()-.5)));D(n,13,.057*i,s=>a[W(s*14)],2,49,14);for(let s=2;s<13;s+=4)ve(n+s,a[s],[0,.27,0],.67*i,5),Y<2&&N(n+s,a[s],M(a[s],.64*i*(r()-.5),0,.8*i*(r()-.5)),.029,9,2)}function Be(n,f=S,o=1){Se(n,f,o),pe(7,i=>Ee(n+2,f,e(f,i+.22*r(),o*(.98+r())),.82*o))}function Le(n,f=oe,o=1.64,i=6,a=0){$&&le.push([n,f,o,i,a]),pe(i,(s,l)=>{let v=t(f,s+a,o,-.21),m=t(f,s+X/i+a,o,-.21);N(n+2*l,v,m,.059,10,1),N(n+l,f,v,.107,12,4),de(n+l+6,v,m,0,0,.7,.105,11,4)}),j(n+6,f,[0,0,0],o,4,36)}function Ge(n,f,o,i=1){N(n,f,o,.38*i,13),pe(7,a=>de(n,f,o,.66*V(a)*i,.75*w(a)*i,.47*w(a),.043*i,17,3)),Se(n+15,o,i)}let We=(n,f,o,i=1.05,a=25)=>D(n,a,.082,s=>{let l=c(f,o,s),v=s*4*O,m=i*w(O*s);return M(l,.1*m*V(v),m*w(v),m*V(v))},1,31,76),$e=(n,f,o,i,a=1)=>pe(3,s=>ye(n,f,M(f,0,o),.23,i,a*1.6,38,.14,0,s));function He(n,f,o,i=20){N(n,f,o,.09,i,2);for(let a=0;a<7;a++)ve(n+i*a/7,c(f,o,a/7),[0,.62,0],.7,5)}if((qe||Oe)(ne,{...B,path:D,arc:de,line:N,circle:me,spiral:ye,zap:ke,puff:j,solid:ge,rock:Ve,dust:ve,hit:Se,fissure:Ee,burst:Be,wall:Le,roar:Ge,lasso:We,eddy:$e,slide:He,panel:(n,f,o=3)=>{(ne!==44||!$)&&ge(n,f,[0,o,0],.82,1,60)},random:r}),$){let n=z.element==="Earth",f=z.element==="Fire";for(let{t:o,dt:i,w:a,fn:s,kind:l}of fe.slice(0,A?36:20)){let v=s(0),m=s(1),y=x(...m.map((q,I)=>q-v[I])),h=k(4,W(E*(L?57:f?26:l===1?10:17))),R=r()*X;for(let q=0;q<h;q++){let I=(q+r())/h,F=s(I),Q=s(C(1,I+.02)).map((we,Ce)=>we-F[Ce]),Ze=1/k(.005,x(...Q)),Je=r()*2.2+.65,Fe=Q.map((we,Ce)=>we*Ze*Je+(r()-.5)*(L?4.6:2.1)+(Ce===1?L?2.54:f?2.1:1.13:0));j(o+I*i,F,Fe,(.013+.023*r())*(L?1.57:1),L?5:0,15+r()*18),q%5===0&&j(o+I*i,F,Fe.map(we=>we*.18),.18+.31*r(),1,18+r()*17),n&&q%6===0&&ge(o+I*i,F,Fe,.046+.077*r(),0,26)}if(y<.7||l===1)continue;let _=L?.65:f?.48:.12+a*.91;D(o+1,i*1.07,_,q=>M(s(q),0,.09*w(q*8+R),-.047),L?5:6,28,30);for(let q=0;q<(L?5:A?2:1);q++){let I=R+q*2.39;D(o+r()*4,i+r()*2,.019+r()*.048,F=>{let he=F*8+I,Q=_*(.32+.24*w(F*O))*w(F*O);return M(s(F),V(he)*Q,w(he)*Q,V(he)*Q)},L?5:7,28,28)}}for(let[o,i,a]of ce){if(i[1]<.3){j(o,i,[0,0,0],a*2.23,6,47);for(let s=0;s<(A?10:5);s++){let l=s*2.39996;ve(o+2,e(i,l,a*.58),[1.9*V(l),.25,1.9*w(l)],a*.69,3)}}for(let s=0;s<(A?16:8);s++){let l=s*2.4,v=a*(.72+r()*1.34),m=v*V(l),y=i[1]<.3?ae(v*w(l)):v*w(l);D(o+r()*3,9+r()*8,.02+.07*r(),h=>M(i,h*m,h*y+.38*w(O*h),.62*h*w(l*7)),7,16,12)}}ne===77&&re(o=>{for(let i=0;i<7;i++){let a=i*.34+o*.32;D(23+i*1.64,34,.64-i*.052,s=>[o*(.12+3.41*s+.6*w(O*s)),2.29*(1-s)+.28+w(O*s)*(1.14+.95*w(a+4*s)+.18*o),1.33*s+.31*i+.53*w(s*X+a)],5,39,59);for(let s=0;s<W(31*E);s++){let l=r(),v=o*(1.2+r()*2.93);j(25+i+l*22,[o*(.22+l*2.43),2.13-l*1.62,1.12+l],[v,1.86+r()*4.25,r()*2],.013+.063*r(),5,42)}}ve(39,[o*1.67,.24,1.21],[o*1.6,1.13,.34],1.29,28),j(49,[o*2,.13,1.34],[0,0,0],2.42,3,44)})}let J=n=>({value:n}),[Ue,Xe,Ye]=z.colors.map(n=>new U.Color(n)),ue={dusk:J(Ue),accent:J(Xe),tip:J(Ye),gust:J(new U.Vector2),time:J(0),phase:J(0),strength:J(z.turbulence??1),mode:J(te?0:K?3:ee?2:1),family:J(ie?1:xe?2:0)},Me=`
    #define FORCE_DETAIL ${A?1:0}
    uniform vec3 dusk,accent,tip;
    uniform float time,phase,strength,mode,family;
    uniform vec2 gust;
    varying vec4 v,l;
    varying vec3 localStone;
    float hash12(vec2 p){
      vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
      a+=dot(a,a.yzx+33.33);
      return fract((a.x+a.y)*a.z);
    }
    float noise2(vec2 p){
      vec2 f=fract(p),k=floor(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hash12(k),hash12(k+vec2(1,0)),f.x),mix(hash12(k+vec2(0,1)),hash12(k+1.),f.x),f.y);
    }
    ${Pe}
    float ending(){return 1.-smoothstep(86.,100.,phase);}
    mat2 rotate2(float a){float co=cos(a),si=sin(a);return mat2(co,si,-si,co);}
    vec3 metal(float f){return mix(dusk,accent,sat(f*1.6)) + tip*pow(sat(f),5.);}
    vec3 hue(float f,float offset){
      vec3 pal=metal(f);
      if(family>1.5)pal=mix(pal,.56+.52*cos(6.283*(f+.22*offset+time*.21+vec3(.0,.32,.67))),.53);
      if(family==1.)pal=mix(pal,mix(accent,tip,step(.66,f)),.27);
      return max(vec3(0.),pal);
    }
  `,De=$&&Re(be,z,ue,Me,ce,le,fe);function je(n,f,o,i,a,s=!1){if(!n.index.length)return;let l=new U.BufferGeometry;for(let y of["position","coord","launch","event"])l.setAttribute(y,new U.Float32BufferAttribute(n[y],y==="coord"||y==="position"?3:4));l.setIndex(n.index);let v=Te({uniforms:ue,side:U.DoubleSide,transparent:!0,depthWrite:s,forceSinglePass:!0,vertex:Me+`
      attribute vec3 coord;
      attribute vec4 launch,event;
      void main(){
        float age=(phase-event.x)/max(.001,event.y);
        vec3 p=position;
        `+o+`
        gl_Position=projectionMatrix*mv;
        // A ribbon interpolates age across each triangle. Clip only entire
        // particles; moving a single ribbon vertex would stretch its trail.
        ${n===d?"":"if(age<0.||age>1.)gl_Position=vec4(3.,3.,1.,1.);"}
      }`,fragment:Me+`
      void main(){
        `+i+`
        if(opacity<.003)discard;
        gl_FragColor=vec4(col,sat(opacity)*ending());
      }`}),m=new U.Mesh(l,v);m.name=f,m.renderOrder=a,m.frustumCulled=!1,be.add(m)}return je(P,"Frontier · material fragments",`
    float f=sat(age),id=launch.w,size=event.z;
    vec3 axis=launch.xyz;
    vec3 q=coord;
    localStone=coord;
    if(event.w<.5){
      float dt=f*event.y*.025;
      q.y=(q.y-.5)*(1.61+id);
      q.xz=rotate2(id*5.79+dt*9.)*q.xz;
      q.yz=rotate2(dt*4.68+id*8.)*q.yz;
      p+=axis*dt;
      p.y-=5.64*dt*dt;
      if(p.y<.0)p.y=.12*abs(p.y);
      p.xz+=gust*.015*dt;
      p+=q*size*(1.-smoothstep(.58,1.,f));
    }else{
      vec3 k=normalize(axis+vec3(.001,.001,0.));
      vec3 h=normalize(cross(k,abs(k.z)<.88?vec3(0,0,1):vec3(1,0,0)));
      vec3 b=cross(h,k);
      float u=smoothstep(0.,.29,f)*(1.-smoothstep(.71,1.,f));
      if(event.w>3.5){
        q.y=(q.y-.5)*1.41;
        q.yz=rotate2(id*2.7+time*1.1)*q.yz;
        q.xz=rotate2(id*2.4+time*.94)*q.xz;
        p+=q*size*u+axis*(u+.04*sin(7.*time+id));
      }else{
        p+=(q.y*axis+(h*q.x+b*q.z)*size)*u;
      }
    }
    vec4 mv=modelViewMatrix*vec4(p,1.);
    v=vec4(p,f);l=vec4(event.w,id,q.y,q.x);
  `,`
    vec3 n=normalize(cross(dFdx(v.xyz),dFdy(v.xyz))+vec3(.0000001));
    float face=.51+.47*dot(n,normalize(vec3(.29,.83,.44)));
    // Bind fracture and colour detail to a shard's unrotated coordinates.
    vec2 uv=localStone.xy+localStone.z*vec2(.47,.68)+l.y*5.;
    float grain=noise2(uv*8.);
    #if FORCE_DETAIL
      float dust=noise2(uv*32.+grain);
      grain=mix(grain,dust,.36);
    #endif
    float edge=pow(1.-abs(n.z),4.);
    float outline=smoothstep(.72,1.08,l.z);
    float hot=.5*exp(-5.*v.w)+.78*outline+.17*edge;
    vec3 col=mix(vec3(.055,.041,.032),dusk,.48)*(.3+face*grain*2.7)+hue(hot,l.y)*hot;
    #if FORCE_DETAIL
      float seam=abs(noise2(uv*4.+grain*.61)-.53);
      float vein=1.-smoothstep(.005,.028+fwidth(seam),seam);
      col+=(accent*.56+tip*.18)*vein*(.13+outline+.8*exp(-6.*v.w));
      col*=.83+.41*dust;
    #endif
    if(family>.5||mode>1.5)col=hue(.1+face*.49+.21*hot,l.y)*(.45+face+outline)+tip*outline*.79;
    if(family==1.){
      float tone=face*.63+.26*l.z+.18*l.y;
      vec3 base=mix(dusk,accent,.19+.76*smoothstep(.12,.67,tone));
      base=mix(base,tip,.74*step(.763,l.y)*smoothstep(.26,.65,tone));
      float glint=1.-smoothstep(.0,.038,abs(l.z+l.w*.3+fract(v.w*1.41+l.y)-1.12));
      base*=.87+.28*smoothstep(.35,.52,grain);
      col=base*(.52+tone+.31*step(.47,tone))+tip*(1.71*outline+.39*glint);
    }
    if(family>1.5){
      vec3 tint=hue(.17+.5*face,l.y*3.1);
      vec3 cube=abs(localStone-vec3(0.,.5,0.))*vec3(1.414,2.,1.414);
      float ridge=max(min(cube.x,cube.y),min(cube.z,max(cube.x,cube.y)));
      float rim=smoothstep(.93-fwidth(ridge),1.,ridge)*step(3.5,l.x);
      col=tint*(.16+.86*face)*(.8+.34*grain)+tip*(.58*edge+.23*outline+.87*rim);
    }
    if(mode>2.5)col=mix(dusk,accent,step(.46,face))+.51*tip*step(.77,face);
    float opacity=smoothstep(.0,.024,v.w)*(1.-smoothstep(.91,1.,v.w));
  `,3,!0),je(d,"Frontier · ribbons and chains",`
    age=(phase-event.x-event.y*coord.x)/event.w;
    float f=sat(age),s=coord.z;
    float w=event.z*coord.y*(1.-.43*f);
    if(mode<2.&&launch.w!=1.)w*=1.33;
    if(mode==3.)w*=1.33;
    if(mode==2.)w*=1.16;
    if(mode==0.)w*=.83;
    if(launch.w!=2.){
      p.xz+=gust*.026*f*f;
      p.y+=f*.18*strength*sin(9.*coord.x+s*19.+time);
    }
    vec4 mv=modelViewMatrix*vec4(p,1.);
    vec3 tangent=mat3(modelViewMatrix)*launch.xyz;
    vec2 side=vec2(-tangent.y,tangent.x);
    mv.xy+=w*length(modelViewMatrix[0].xyz)*side/max(.0001,length(side));
    v=vec4(coord,age);l=vec4(launch.w,w,event.y,event.z);
  `,`
    float u=v.x,x=v.y,s=v.z,f=sat(v.w);
    if(v.w<-.028||v.w>=1.)discard;
    vec2 p=vec2(12.*u-time*4.,x*4.+s*33.);
    float noise=noise2(p);
    #if FORCE_DETAIL
      noise=mix(noise,noise2(p*vec2(2.4,3.8)+noise),.32);
    #endif
    float signedDist=x+strength*(noise-.5)*.25;
    float width=abs(signedDist);
    float aa=min(.42,.52*fwidth(signedDist));
    float life=smoothstep(-.028,.002,v.w)*(1.-smoothstep(.27,1.,f));
    float head=exp(-19.*f);
    float center=exp(-6.*width/(1.+aa*2.)) / (1.+aa);
    float masks=1.-smoothstep(.16,.96,width);
    float fade=smoothstep(0.,.12,u)*(1.-smoothstep(.84,1.,u));
    float glare=masks*(.21+.53*noise)+center+head*.34;
    vec3 col=hue(glare,s)*(1.+2.06*center+head)+accent*.46*exp(-29.*abs(width-.54));
    float opacity=life*masks*(.68+noise)*(.23+.77*fade);
    if(l.x==1.){
      float d=length(vec2((fract(u*19.)-.5)*2.,x));
      float bevel=abs(d-.65);
      float chain=1.-smoothstep(.12,.29+min(.24,fwidth(d)),bevel);
      col=mix(dusk,mix(tip,accent,.54),chain)*(.34+noise)+tip*(head+chain*exp(-12.*abs(bevel-.11)));
      opacity=life*masks*(.62+chain);
    }else if(l.x==2.){
      col=mix(vec3(.013,.009,.007),accent*1.42,exp(-8.*width)*(1.-smoothstep(.0,.64,f)));
      opacity=life*(1.-smoothstep(.41,.94,width));
    }else if(l.x==3.){
      col=hue(glare,s)*2.21+tip*center;
    }else if(l.x==4.){
      col=mix(dusk,accent*(.8+head),.17+noise*.54+center*.38);
      opacity=life*masks;
    }
    #if FORCE_DETAIL
      // Separate bright capillaries move at the two margins. The narrow
      // filament fades into the broader scattering lobe as pixels shrink.
      if(l.x==0.||l.x>2.5){
        float hair=width-.47-.14*sin(16.*u+s*13.-time*6.)-.26*(noise-.5);
        float fiber=exp(-abs(hair)*39./(1.+6.*aa))/(1.+5.*aa);
        float flake=noise2(vec2(u*19.-time*3.,x*21.+s*39.));
        float cut=1.-smoothstep(.31,.88,f+.38*width-.32*flake);
        col+=(accent*.53+tip*(.26+flake))*fiber*(.4+fade);
        opacity*=.41+.36*cut+.4*flake;
        opacity+=life*masks*fiber*.58;
      }
    #endif
    if(family==1.)col+=tip*smoothstep(.69,.85,noise)*.61;
    if(family==0.&&l.x==0.)col*=.72;
    if(family>1.5)col+=hue(s,u)*(.23+.2*sin(23.*x+time*9.)*(1.-sat(3.*aa)));
    if(l.x==5.){
      vec2 uv=vec2(8.*u-time*3.,x*1.62+s*19.);
      float eddy=noise2(uv);
      float sheet=noise2(uv*vec2(2.4,3.8)+eddy*3.1+time);
      float lace=noise2(uv*vec2(4.,13.)+sheet*1.9);
      float rim=abs(width-.53-.52*(eddy-.5));
      float bubbles=smoothstep(.43,.88,sheet*.64+lace*.54)*exp(-6.*rim);
      float cap=exp(-19.*rim)*(.34+.68*sheet);
      col=mix(dusk*.81,accent*.79,sheet*.54+.35*eddy)+tip*(bubbles+.47*cap+.23*head);
      opacity=life*masks*(.48+.38*sheet+.69*cap);
    }else if(l.x==6.){
      float torn=noise2(vec2(u*5.-time,x*2.+s*9.)+noise*.92);
      col=mix(dusk,accent,.19+.42*noise)*(.71+torn);
      opacity=life*fade*masks*smoothstep(.19,.79,torn)*.77;
    }else if(l.x==7.){
      col=mix(accent,tip,.36+center)*1.62;
      opacity=life*masks*fade*(.56+.61*noise);
    }
    if(mode==0.){
      col=mix(col,vec3(.86,.76,.65),.34)*.83;
      opacity*=.41+.6*noise;
    }else if(mode==2.){
      float bristles=pow(.5+.5*sin(x*26.+noise*7.),4.);
      opacity*=.68+.54*bristles;col+=accent*bristles*.44;
    }else if(mode==3.){
      col=mix(dusk,mix(accent,tip,step(width,.19)),step(width,.64));
      opacity=life*(1.-smoothstep(.79,.88,width));
    }
  `,6),je(b,"Frontier · pressure sparks and ash",`
    float f=sat(age),s=coord.z,role=event.w;
    float dt=f*event.y*.026;
    float size=event.z;
    if(role<.5||role==5.){
      p+=launch.xyz*dt;
      p.y-=dt*dt*4.12;
      if(p.y<.0)p.y=-p.y*.19;
      p.xz+=gust*dt*dt*.03;
    }else if(role<1.5){
      p+=launch.xyz*(1.-exp(-3.*f));
      p.xz+=gust*f*f*.103;
      p.y=max(.064,p.y+.33*f);
      size*=.48+f;
    }else if(role>2.5){
      size*=.18+.91*(1.-pow(1.-f,3.));
      if(role<3.5||role==6.)p.xz+=coord.xy*size;
    }
    vec4 mv=modelViewMatrix*vec4(p,1.);
    float scale=length(modelViewMatrix[0].xyz);
    vec2 q=coord.xy;
    if(role<.5||role==5.){
      vec2 velocity=(mat3(modelViewMatrix)*(launch.xyz-vec3(0.,dt*8.24,0.))).xy;
      vec2 axis=normalize(velocity+vec2(.0001));
      mv.xy+=(vec2(axis.y,-axis.x)*q.x*size+q.y*axis*(.02+.016*length(velocity)))*scale;
    }else if(role<2.5||role==4.)mv.xy+=size*scale*q;
    v=vec4(q,s,f);l=vec4(role,launch.w,0.,0.);
  `,`
    float d=length(v.xy),f=v.w,s=v.z;
    vec3 col=hue(.61+s*.35,s);
    float opacity=1.-smoothstep(.22,1.,f);
    if(l.x==6.){
      float rough=noise2(v.xy*11.+s*8.)-.5;
      float a=atan(v.y,v.x+.00001)*1.751+.38*rough;
      float crack=abs(fract(a)-.5)*d;
      float taper=1.-smoothstep(.57,.97,d+rough*.25);
      float heat=exp(-109.*crack)*(1.-smoothstep(.04,.68,f));
      col=vec3(.012,.008,.006)+accent*1.8*heat;
      opacity=taper*(.38+.76*exp(-41.*crack))*(1.-smoothstep(.54,1.,f));
    }else if(l.x==5.){
      float rim=exp(-13.*abs(d-.74));
      col=accent*.55+tip*(.65*rim+1.6*exp(-7.*length(v.xy-vec2(.26,.33))));
      opacity*=1.-smoothstep(.51,.91,d);
    }else if(l.x<.5){
      col*=1.23+2.7*(1.-f);
      opacity*=1.-smoothstep(.03,.93,d);
    }else if(l.x<1.5){
      vec2 p=rotate2(s*5.+.41*time)*v.xy+63.*s;
      float cloud=noise2(3.*p+f);
      #if FORCE_DETAIL
        cloud=.51*cloud+.29*noise2(7.*p-f+cloud)+.2*noise2(18.*p+cloud*.8+f);
      #endif
      opacity*=smoothstep(.0,.16,f)*smoothstep(.01,.65,1.-d+.84*(cloud-.5))*.46;
      col=mix(dusk,accent,.08+.39*cloud)*(.42+.51*cloud)+vec3(.056);
      if(mode==3.)opacity=step(.24,opacity)*.61;
    }else if(l.x<2.5){
      float streak=exp(-87.*abs(v.y))*exp(-3.*abs(v.x));
      opacity*=exp(-4.83*d)+.68*streak;
      col=(2.51+4.31*exp(-7.*d))*hue(.82,s);
      #if FORCE_DETAIL
        vec2 ray=v.xy/max(.002,d);
        float spray=pow(noise2(ray*15.+s*7.),4.)*exp(-5.*d);
        opacity+=spray*(1.-f)*.7;
      #endif
    }else{
      float w=abs(d-.79+.14*(noise2(v.xy*9.+s*7.)-.5));
      col=hue(.31+.57*exp(-24.*w),s);
      opacity*=(.28*exp(-9.*w)+.75*exp(-59.*w))*(1.-f);
      #if FORCE_DETAIL
        float lace=abs(d-.68+.13*(noise2(v.xy*16.+s+f)-.5));
        float veil=exp(-24.*lace)*(1.-f);
        col+=accent*.73*veil;opacity+=.31*veil;
      #endif
    }
    if(mode==3.&&l.x<.5)opacity=step(.3,opacity);
    opacity*=1.-smoothstep(.81,1.,d);
  `,8),(n,f=0,o=0)=>{ue.time.value=n,ue.phase.value=100*k(0,C(1,n/z.duration)),De&&De(ue.phase.value),ue.gust.value.set(f,o)}}export{nt as a};
