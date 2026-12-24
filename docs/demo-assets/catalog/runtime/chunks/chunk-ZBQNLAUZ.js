/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
function _(B,K){let{C:o,G:n,H:c,L:p,R:h,A:d,B:u,both:b,many:s,plus:l,ring:C,face:g,mix:M,path:L,arc:A,line:t,circle:v,spiral:P,zap:z,puff:I,solid:O,rock:y,dust:Z,hit:w,fissure:x,burst:J,wall:Q,roar:W,eddy:Y,slide:N,sin:G,cos:D,PI:R,tau:V,random:S}=K,k=[-2.86,4.35,-.3],H=[2.86,4.35,-.3],f=(e,r,a,i=.48,m=37)=>y(e,r,a.map((F,E)=>F-r[E]),i,m);function T(e,r,a,i=.17){for(let m=1;m<r.length;m++)t(e+(m-1)*a,r[m-1],r[m],i,a),I(e+m*a,r[m],[0,0,0],i*3,2,17)}let U=(e,r,a,i,m)=>s(i,(F,E)=>{let X=C(r,F,a);f(e+1.5*E,X,C(r,F+.18,a*1.18,m*(E%2?.72:1)),.24)}),q={A:e=>{Q(e,o,2.1,3,R/2),T(e,[c,d,u,c],6,.21)},B:e=>{N(e,d,n,10),w(e+10,n,.88,[0,3,0])},C:e=>{U(e,o,1.08,14,1.85),v(e,o,1.21,.1,18,.21)},D:e=>s(4,(r,a)=>{let i=C(n,r,2.65);t(e,i,c,.16,18),f(e+a,i,c,.59)}),E:e=>W(e,[0,2.1,-3],[0,2.28,3.8],1.53),F:e=>b(r=>s(7,(a,i)=>f(e+i,o,[r*(3.52-.21*i),4.75-.61*i,-.5+.25*i],.42))),G:e=>{J(e,n,1.12),f(e,n,c,.86),U(e,n,.74,8,2.3)},H:e=>{for(let r=-3;r<=3;r++)t(e+r+3,l(n,.69*r,0),l(c,.69*r,0),.079,17,4),t(e+5,l(p,0,.62*r),l(h,0,.62*r),.097,17)},I:e=>{f(e,n,[0,5.51,0],.52,49),t(e,n,[0,5.9,0],.17,14),w(e+13,c,.73)},J:e=>{for(let r=-2;r<=2;r++)t(e+2*Math.abs(r),l(p,-1,.32*r),l(h,.68,.32*r),r?.081:.46,14);w(e+14,h,.9,[2,0,0])},K:e=>s(8,(r,a)=>{f(e+a,g(o,r,.56),g(o,r+.65,2.08),.34),L(e+a,20,.14,i=>g(o,r+i*1.5,.85+i*1.31))}),L:e=>{T(e,[k,p,o,n,u],5,.22),s(6,(r,a)=>f(e+a*2,l(k,.58*a,0),l(d,.57*a,1.6-.23*a),.36))},M:e=>{J(e,n,1.27),b(r=>x(e+3,n,[r*3.4,.09,r*1.5],1.35))},N:e=>{N(e,d,u),s(10,(r,a)=>{let i=M(d,u,a/9);f(e+2*a,i,l(i,.42,.71+S()*1.27),.4)})},O:e=>{s(9,r=>t(e,g(o,r,2.72),o,.24,16,4)),w(e+17,o,.95)},P:e=>b(r=>s(4,(a,i)=>y(e+3*i,[r*(2.45-i*.49),.07,-.44],[r*.54,3.87-.78*i,i*.2],.54))),Q:e=>{W(e,h,p,.75),s(6,(r,a)=>y(e+a*2,[2.8-a,1.87,.1],[-1.28,1.81,.16],.35))},R:e=>b(r=>s(3,(a,i)=>{let m=[(1.3+.64*i)*r,.1,0];y(e+i,m,[-r*.81,1.63,.37],.37),A(e+9+i,m,c,.7*r,.72,1,.1)})),S:e=>s(9,(r,a)=>{let i=C(n,r,1.95);t(e+a,l(i,.8,5.9),i,.17,14),w(e+14+a,i,.39)}),T:e=>b(r=>{f(e,l(o,3*r,0),o,1.05),t(e,l(o,3.45*r,0),o,.23)}),U:e=>s(26,(r,a)=>O(e+S()*7,n,[D(r)*4,4+S()*4,G(r)*4],.1+.2*S(),0,39)),V:e=>b(r=>{T(e,[n,o,[3.5*r,4,0]],8,.3),f(e+6,o,[3*r,3.3,.15],.53)}),W:e=>s(11,(r,a)=>{let i=g(n,.28+.26*a,3.85);f(e+a,n,i,.27),t(e+a,n,i,.077,17)}),X:e=>{t(e,k,u,.39,15),t(e+4,H,d,.39,15),w(e+10,o,.7)},Y:e=>{t(e,n,o,.49,9),s(5,(r,a)=>t(e+9,o,l(c,1.42*(a-2),0),.16,12))},Z:e=>{z(e,k,n,1.38),z(e+4,n,H,1.24),z(e+7,H,p,1.06)},a:e=>b(r=>P(e,n,c,1.81,.21,1.43,28,.2,0,r*R/2)),b:e=>{f(e,n,o,.93),f(e,c,o,.93),T(e,[n,h,c,p,n],5,.14)},c:e=>Y(e,n,3.28,1.73,-1),d:e=>s(32,(r,a)=>{let i=C(c,r,2.47*S());f(e+a*.51,i,l(i,-.47,-1.62*S()-.64),.22,23),I(e+a*.48,i,[-1.2,-2.62,.01],.067)}),e:e=>s(8,r=>z(e+S()*9,o,g(o,r,2.63),1.11)),f:e=>{t(e,[-4,1.03,0],[4,1.03,0],.26,16),b(r=>t(e+3,[4*r,1.21,0],[0,1.24,0],.07,10))},g:e=>{w(e,o,1.6),s(10,r=>f(e,g(o,r,.46),g(o,r,2.11),.33,26))},h:e=>b(r=>{let a=l(o,0,0,1.2*r);s(4,(i,m)=>{let F=g(a,i+R/4,1.77);t(e+2*m,F,g(a,i+3*R/4,1.77),.154,9),r<0&&t(e+4,F,l(F,0,0,2.4),.14,12)})}),i:e=>s(6,(r,a)=>{let i=C(n,r,1.83);y(e+a,i,[0,3.21,0],.44),t(e+a,i,l(i,0,3.91),.067,11)}),j:e=>T(e,[d,c,u,p,H],6,.19),k:e=>b(r=>L(e,26,.21,a=>g(o,a*V,1.48+a*.44,2.82*r*(.5-a)))),l:e=>{v(e,o,1.94,R/2,19,.17),s(13,r=>t(e+5,g(o,r,1.94),g(o,r+.62,.84),.13,11,4))},m:e=>{T(e,[u,o,k,p,h],6,.31),f(e+9,o,k,.41)},n:e=>b(r=>L(e,26,.15,a=>l(M(p,h,a),0,r*G(a*V)*1.46,r*D(a*V)))),o:e=>{s(9,r=>t(e,C(n,r,2.24),c,.109,17)),P(e,n,c,2.24,.11,-1,22,.12)},p:e=>{W(e,p,h,1.15),f(e,p,h,.69,27)},q:e=>{P(e,c,n,.5,2.1,-1.65,23,.18),Z(e+21,n,[0,1.32,0],1.91,31)},r:e=>T(e,[d,k,H,u,d],5,.095),s:e=>{s(8,r=>t(e,C(c,r,2.88),o,.14,16)),I(e+15,o,[0,0,0],1.62,2,25)},t:e=>s(7,(r,a)=>{let i=l(d,.67*a,.53*a);t(e+a*2,i,l(i,.69,0),.19,7),f(e+a*2,i,l(i,.31,.81),.34)}),u:e=>s(22,(r,a)=>{let i=g(o,r,.38+1.23*S());f(e+S()*5,i,l(i,.91*D(r),G(r),.73),.31,26),I(e+a*.14,i,[3*D(r),4*G(r),2],.07)}),v:e=>{W(e,c,n,1.07),f(e,c,n,.87,25)},w:e=>s(7,(r,a)=>A(e+a,p,u,S()*.79,1.14+S()*1.23,G(r),.17,19,4)),x:e=>{N(e,d,u),s(8,(r,a)=>x(e+2*a,M(d,u,a/7),l(M(d,u,a/7),.76,0,2.12*(a%2?1:-1)),.9))},y:e=>{w(e,c,1.02),s(8,r=>f(e,c,C(c,r,1.71,-.51),.21,27))},z:e=>{w(e,n,1.26),P(e,n,n,.28,3.47,1.51,19,.19)}};for(let e of B.split(" "))q[e[0]](Number(e.slice(1)))}function j(){let B={f:["Fire","4a0759 ff3375 fff089"],a:["Fire","2f1369 ff6b23 59ffed"],s:["Light","661490 ffdf22 fff5f0"],p:["Arcane","29155f d326ff 48ffff"],b:["Lightning","521590 33f3ff ffd742"],i:["Ice","25156c 39baff abfff5"],c:["Ice","082971 1df8d3 ff8bfc"],w:["Water","150b67 5566ff 3dffdb"],m:["Metal","50134b ff2c99 a2fffa"],k:["Cosmos","231057 9265ff fff071"]},K={A:"Triangle flare",B:"Fuse",C:"Flame crown",D:"Pyramid",E:"Jet blast",F:"Wings",G:"Upthrust",H:"Ice grid",I:"Tall needle",J:"Rightward surge",K:"Blade spin",L:"Left cascade",M:"Sheet fracture",N:"Fire band",O:"Collapse",P:"Peaks",Q:"Backdraft",R:"Launch rack",S:"Falling tips",T:"Twin wedges",U:"Frost chips",V:"Split",W:"Fan",X:"Shear",Y:"Beam split",Z:"Short circuit",a:"Auger",b:"Diamond",c:"Heat swirl",d:"Glass rain",e:"Surge",f:"Horizon",g:"Core rupture",h:"Cube",i:"Pillars",j:"Ricochet",k:"Phase shift",l:"Iris",m:"Reverse cut",n:"Paired trails",o:"Cone",p:"Side blast",q:"Quench",r:"Edge ignition",s:"Focal point",t:"Stairs",u:"Shattered mirror",v:"Downstroke",w:"Droplet jet",x:"Rift",y:"Skyburst",z:"Pressure wave"};return`f32|Ignition Crown|B3 D13 C23 I30 y50 d59
a36|Solar Turbine|A4 K15 l25 E37 g52
p29|Great Moth|b5 F12 n27 X42 u57
f27|Tunnel Flash|x4 G11 o26 a33 y59
s30|Noon Edge|s3 Y19 v32 M48 z53
m25|Razor Mill|r4 K10 J29 p43 e57
b24|Spark Knot|Z4 n11 T21 e33 g52
a33|Split Thruster|B4 R10 N19 V33 F44 y58
p32|Plasma Flower|A5 l10 W22 C32 g49
k35|Stellar Fall|y5 S8 d21 O36 G52 z57
i33|Thermal Cage|M3 H11 h23 Q37 u51
c30|Cold Wedge|U4 t11 T23 v40 q52
w31|Block Storm|w4 h10 R25 i38 U57
i35|Mirror Bastion|r3 P8 H19 J35 u51 d58
c38|Ice Run|x5 t8 j24 I32 y54 U59
i32|Snow Prism|d3 D12 b19 s34 q51
w26|Tidal Wall|L4 w11 H23 O32 z48
b30|Live Frost|H3 U14 Z24 e37 X53
c34|Frozen Bloom|M4 I8 W18 F29 d46 q58
i33|Crystal Collapse|i3 b11 h19 v36 M49 U56
m28|Crimson Drift|J5 p17 j30 V43 r54
a30|Heat Ram|N4 T14 J25 z41 M53
f30|Triple Spur|R4 J12 L25 g38 Q52
m26|Return Knife|X4 m15 j32 K44 e57
b30|Neon Zigzag|B3 j11 Z19 r31 Y42 y59
p35|Wall Ride|H6 t11 k20 m34 x48 E55
f27|Hinge Turn|A4 m9 K23 V41 g56
s28|Comet Tail|y5 L7 Q16 c29 E46
a34|Raging Arc|n5 j16 G32 a38 F49
p31|Swallow Turn|F4 V9 m20 n33 s48 g63
k38|Sky Beacon|D3 o13 I25 y43 l50 d59
s34|Storm Lens|l3 s14 Z21 e33 E49
p35|Orbital Glass|u4 b11 K19 k32 d46 O56
b32|Pulsar|e5 l13 o25 Y37 E50
k37|Antistar|S4 c14 O25 b36 X45 g59
p33|Dimensional Sill|r4 h13 k25 F41 p54
s36|Dawn Ring|f4 l12 s24 I38 y56
k40|Zenith Gate|i3 V9 D18 a34 k44 y58
m32|Satellite Crash|h6 u15 S24 v36 x52 z60
b30|Core Fission|b3 Z10 T18 Y32 g45 F55
w31|Jet Cooler|N4 w13 c25 q38 U53
c36|Pressure Test|M4 h9 s21 w37 u49 z57
a35|Hot Valve|K3 N13 Z23 c35 G46 Q55
i32|Cold Nebula|U5 n9 k22 O38 d51
w34|Arc Extinguisher|C3 G11 w18 J31 q48 M58
c28|Glacial Tube|t4 H8 a21 L32 U53
w35|Cooling Well|x4 o14 S23 w36 c49 q58
i30|Twin Dam|P5 i10 f23 T36 H49
b31|Capacitor|h5 e14 n19 Z31 I42 z58
c36|Water Grind|w4 K13 b22 m35 V48 d58
f34|Ember Stack|G4 i12 c21 C34 E47 y59
a31|Furnace Keel|r4 T11 o24 v33 Q49
f38|Cathedral of Fire|P3 i9 D20 W32 I43 d58
m32|Grid Breaker|H3 J12 m19 X29 u42 p54
a33|Underground Forge|M4 N9 r18 G32 W45 C56
f28|Red Spotlight|s4 o11 A24 E34 C51
m35|Vertical Rotor|B5 a10 I18 K24 F38 y52
f31|Ember Staircase|r4 t10 J23 L36 Q48
s34|Crown Hammer|C3 b14 v26 z42 R52
a33|Kiln Breach|D5 Q13 O23 x39 G47 p57
b32|Cross Salvo|R4 n11 X27 Z39 g54
p29|Triangle Cipher|A4 r13 K20 l36 Y48
m30|Ammo Belt|f4 R9 p21 J29 j43 e58
s30|Spike Cascade|W3 S16 v28 i37 M53
b32|Electromagnet|i3 Z11 O25 E38 z53
m36|Turret Nest|t3 h12 R20 K31 Y43 d59
p28|Vacuum Lance|o4 a12 T26 p39 g53
k33|Satellite Rain|l3 y12 S16 h28 d40 z55
s30|Crescent Volley|n4 W10 L23 j36 V51
b36|High Voltage|P4 Z10 Y23 e38 I47 y61
p40|Light Dispersion|f4 s10 D19 b28 Y39 F54
k34|Mirror Maze|h3 i10 k18 j30 u47 d56
m32|Folded Horizon|f4 m11 t23 v38 M52
s36|Solar Mosaic|b3 D10 A22 l28 W40 s52
p33|Meridians|n4 k13 o21 a35 g49
b28|Flux Diamond|b5 H10 e25 V36 X52
k35|Folding Star|K4 W14 O23 T35 b43 y57
s30|Oblique Cut|t3 r12 X21 v32 J46
i33|Fine Faceting|H4 l11 m24 b35 u50 U59
m34|Seam Blade|N3 f14 T22 V37 x51 Q59
w34|Cloudburst Wheel|L4 d12 K18 w33 M48 q57
c30|Under the Ice|H4 M10 c16 o29 G44 U57
i36|Eastern Glacier|P3 J12 i22 t33 S44 v53
w34|Neon Falls|f3 n12 d20 L32 w47 z55
b29|Grid Jump|H4 j10 G22 k34 E49
c38|Ice Curtain|y3 d6 P13 H22 u39 w49 q61
i32|Glass Corkscrew|b5 a14 U23 I32 Z45 u54
f34|Chamber Rupture|h4 C13 x24 s35 g51 Q59
m33|Thermal Plating|N3 A9 H17 p32 e45 T54
a36|Scorched Mirror|f5 Q12 u23 O31 D41 C54
k40|Orbit End|k3 c10 S20 O30 G42 Y54
p37|Light Volcano|x4 P11 g23 a30 W45 d58
m34|Steel Wing Snap|F4 X14 T23 r35 K43 p57
b39|Spectrum Accelerator|A5 K13 n21 e31 E45 z61
a36|Reverse Engine|R3 Q13 V22 N35 J47 M56
f40|Wildfire|B4 N11 x19 C27 F39 G47 y61
c40|Permafrost|w3 q12 P22 b30 V41 I50 d62
s39|Golden Hour|f4 l10 Y22 W30 C44 s55
p40|First Refraction|A3 b11 k19 T28 Z37 Y48 g61
f43|Final Spark|B4 r11 D17 O28 G40 F47 y61`.split(`
`).map((n,c)=>{let[p,h,d]=n.split("|"),[u,b]=B[p[0]],s=d.split(" ").map(l=>K[l[0]]).join(" · ");return{id:3701+c,cat:"neon-geometry",kind:"prism",short:h,name:s,variant:c,script:d,duration:Number(p.slice(1))/10,loop:!1,size:1,energy:1,mods:[],element:u,inspiration:"Neon Geometry",scaleTag:Number(p.slice(1))>=34?"epic":"medium",colors:b.split(" ").map(l=>"#"+l)}})}export{_ as a,j as b};
