/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
function K(W,z){let{C:i,G:t,H:l,L:g,R:S,A:k,B:w,both:d,many:s,plus:c,ring:p,face:P,mix:b,path:v,arc:u,line:Q,circle:M,spiral:U,zap:B,puff:A,solid:V,rock:T,dust:N,hit:C,fissure:O,burst:X,roar:H,eddy:q,slide:Z,sin:n,cos:f,PI:h,tau:E,random:y}=z;function m(e,o,r,a){v(e,o,r,a,4,32,63),d(F=>v(e+1,o,r*.19,L=>c(a(L),r*F*.52,r*F*(.42+.45*n(L*6)),.03),0,29,53))}function R(e,o,r,a=0){s(3,(F,L)=>m(e+L*4,19,.17,I=>{let D=E*I+F,x=r*(.79+.1*L+.061*n(7*D+F)+.024*f(26*D));return c(o,x*f(D),x*n(D)*f(a),x*n(D)*n(a))}))}let G=(e,o,r,a=.41,F=52)=>T(e,o,r.map((L,I)=>L-o[I]),a,F),J={A:e=>{R(e,i,1.87),s(12,o=>u(e+4,p(t,o,.94),p(l,o,.53),.53*f(o),0,.41*n(o),.106,21,4))},B:e=>s(14,(o,r)=>{let a=p(t,o,1.72+.43*y());T(e+.48*r,a,[.41*f(o),.86+1.79*y(),.43*n(o)],.24+.27*y()),N(e+r*.51,a,[0,.4,0],.49,4)}),C:e=>d(o=>s(5,(r,a)=>u(e+a,[3.79*o,1.07+a*.58,0],[.19*o,1.67+a*.3,0],-.21*o,.31,.52,.13,19))),D:e=>{s(6,o=>v(e,25,.15,r=>P(i,o+r*5.36,(1-r)*2.59,n(o)*r))),A(e+14,i,[0,0,0],1.28,4,31)},E:e=>{d(o=>m(e,18,.21,r=>c(b(g,S,r),0,o*1.36*n(h*r),.6*n(h*r)))),R(e+5,c(i,0,0,.63),1.01)},F:e=>s(9,(o,r)=>m(e+r,20,.14,a=>c(l,.67*(r-4)+.22*f(6*a+o),-4.47*a,n(o+a)))),G:e=>{s(10,o=>u(e,P(i,o,2.52),i,.4*f(o),-.25,.71,.18,14,4)),C(e+15,i,.81)},H:e=>{m(e,19,.53,o=>c(b(g,S,o),0,.28*n(o*11),0)),C(e+19,S,.73,[3,0,0])},I:e=>s(3,(o,r)=>{A(e+5*r,i,[0,0,0],1.47+r*.78,4,29),M(e+4*r,i,.62+.71*r,h/2,13,.117)}),J:e=>{H(e,t,l,1.02),s(6,o=>G(e+2,p(t,o,1.26),p(l,o,.87,-.71),.24,29))},K:e=>s(4,o=>m(e,27,.119,r=>p(b(t,l,r),o+r*7.58,.63+1.79*r))),L:e=>m(e,28,.26,o=>c(i,2.8*n(E*o),1.4*n(2*E*o),.98*f(E*o))),M:e=>s(15,(o,r)=>T(e+Math.floor(r/5)*3,c(t,.98*(r%5-2),0),[0,.62+Math.floor(r/5)*1.21,.13*n(o)],.48,47)),N:e=>d(o=>v(e,22,.169,r=>c(b(g,S,r),0,o*(.42+.32*f(r*21))*n(45*r),o*.32),3,24,90)),O:e=>{s(13,(o,r)=>G(e+r*.63,p(t,o,.82),p(i,o,2.12,.7*n(o)),.3)),M(e+5,i,2.13,.37,23,.115)},P:e=>{R(e,g,.9),H(e+4,g,[1.34,2.24,0],1.27)},Q:e=>{O(e,k,w,1.79),d(o=>O(e+7,t,[1.61*o,.09,-2.62*o],1.2))},R:e=>{s(13,o=>u(e,i,P(i,o,3.54),.43*n(o),-.26*f(o),1.24,.177,19)),C(e,i,1.19)},S:e=>{s(7,o=>u(e,p(t,o,1.96),l,.9*f(o),.26,.9*n(o),.149,24)),C(e+23,l,.78)},T:e=>s(6,(o,r)=>M(e+r*2,c(i,0,0,-2.96+1.09*r),1.24+.11*r,h/2,15,.158)),U:e=>{s(7,o=>B(e+y()*5,P(i,o,2.57),i,1.8)),C(e+12,i,.83)},V:e=>d(o=>m(e,23,.41,r=>c(b(t,l,r),o*2.35*n(h*r),0,.53*f(E*r)))),W:e=>m(e,24,.33,o=>P(l,h+.21+(h-.42)*o,3.67,.43*n(h*o))),X:e=>d(o=>m(e+2*o,17,.29,r=>c(b(t,l,r),o*5.41*(.5-r),0,.63*n(h*r)))),Y:e=>s(7,(o,r)=>u(e+r,p(l,o,.94,.87),p(t,o,1.76),-.7*f(o),0,.6*n(o),.19,16,4)),Z:e=>{u(e,S,i,0,-.74,.47,.21,11),R(e+7,i,.86),u(e+11,i,S,0,.89,.54,.27,13)},a:e=>s(9,o=>v(e,23,.12,r=>p(t,o,2.47*f(h*r/2),3.7*n(h*r/2)))),b:e=>d(o=>s(5,(r,a)=>T(e+1.6*a,[2.28*o,.09,0],[o*.21*n(r),.48+a*.86,.32*f(r)],.44,49))),c:e=>{N(e,i,[0,.19,0],1.66,35),s(9,(o,r)=>N(e+.68*r,p(t,o,1.8),[0,1.81,0],.59,6))},d:e=>{d(o=>U(e,i,t,2.97,.18,1.74,24,.29,4,o*h/2)),N(e+19,t,[0,.31,0],1.34,24)},e:e=>{B(e,g,l,1.37),B(e+7,l,S,1.27),B(e+14,S,t,1.47)},f:e=>s(5,(o,r)=>m(e+2*r,17,.19,a=>c(b(g,S,a),-.48*f(o),.66*(r-2)+.55*n(6*a+o),.56*n(o)))),g:e=>X(e,t,1.35),h:e=>s(18,(o,r)=>G(e+r*.55,t,P(i,o,1.78+.38*y(),y()-.5),.13+.28*y())),i:e=>{Z(e,k,w),s(6,(o,r)=>C(e+3*r,b(k,w,r/5),.69))},j:e=>d(o=>m(e,26,.29,r=>p(b(k,S,r),r*9.46+o*h/2,1.19,r*1.56))),k:e=>d(o=>v(e,23,.234,r=>p(b(t,l,r),r*9.36*o,1.63*Math.abs(2*r-1)+.28))),l:e=>s(10,o=>m(e,19,.19,r=>P(i,o+r*1.23,.31+r*1.98,.52*n(r*h)))),m:e=>{s(5,(o,r)=>{let a=c(k,.27*r,0,r*.43-.86);G(e+r,a,c(g,0,f(o),n(o)),.31,26),u(e+r+6,c(g,0,f(o),n(o)),w,0,1.64,.72*n(o),.12,18)}),C(e+25,w,1.12)},n:e=>m(e,27,.16,o=>c(b(g,S,o),0,1.18*f(o*7*h),n(o*7*h))),o:e=>{R(e,c(l,0,-.51),1.42,1.26),A(e+6,l,[0,0,0],1.64,2,31)},p:e=>{C(e,i,1.57),R(e,i,2.11)},q:e=>{G(e,t,i,1.02,44),s(3,o=>M(e,i,1.42,o,17,.123))},r:e=>s(6,(o,r)=>u(e+2*r,p(i,o,2.8),t,.26,-1.62,.74,.19,20,4)),s:e=>{A(e,i,[0,0,0],1.82,2,18),A(e+8,i,[0,0,0],1.19,4,22),m(e,21,.14,o=>c(b(g,S,o),0,1.85*n(o*22)*Math.exp(-65*(o-.5)**2),0))},t:e=>d(o=>m(e,26,.175,r=>c(b(t,l,r),1.52*n(h*3*r+o*.5),0,o*f(r*8)))),u:e=>{B(e,l,t,2.36),d(o=>m(e+6,18,.16,r=>c(b(t,l,r),o*.57*n(r*h)+.17*f(26*r),0)))},v:e=>s(16,(o,r)=>V(e+.75*r,p(l,o,2.11),[-1.42,y()-2,.21],.21+.19*y(),0,44)),w:e=>{H(e,l,t,1.26),R(e+14,t,2.43,h/2)},x:e=>d(o=>{u(e,[o*3.1,.07,0],i,-.81*o,.29,.12,.17),B(e+7,i,[o*2.96,4.52,0],1.47)}),y:e=>s(14,o=>u(e+y()*6,i,p(l,o,2.55),-.38,1.11,.42,.086,23)),z:e=>{s(9,o=>B(e+y()*5,p(t,o,1.87),i,1.12)),A(e+9,i,[0,0,0],1.76,2,21)}};for(let e of W.split(" "))J[e[0]](Number(e.slice(1)))}function _(){let W={p:["Arcane","321045 fd42be 64ffff"],b:["Lightning","251649 43cdff fffc85"],g:["Nature","0f3828 6deb63 ffea69"],m:["Metal","101c46 c160ef adffed"],s:["Shadow","110730 8b57ff ff6488"],k:["Cosmos","231758 777bff 4afae2"],e:["Earth","49223c ff725a ffd882"],w:["Air","131450 21efb4 fdd0ff"],l:["Light","60273d ffe454 ffe6da"],r:["Fire","4a124c ff354e ffeb5f"]},z={A:"Aura flash",B:"Pavement lift",C:"Side pressure",D:"Gravity point",E:"Eye opening",F:"Paint cascade",G:"Compression",H:"Translation",I:"Impulse ripple",J:"Upthrow",K:"Vortex",L:"Thought loop",M:"Block wall",N:"Tremor",O:"Orbit",P:"Palm pulse",Q:"Fault",R:"Repulsion",S:"Ascent",T:"Tunnel",U:"Discharge",V:"Divide",W:"Pendulum",X:"Crossing",Y:"Descent",Z:"Reflection",a:"Dome",b:"Towers",c:"Cloud",d:"Black well",e:"Spark leap",f:"Brush strokes",g:"Fracture",h:"Levitation",i:"Quake",j:"Wind surge",k:"Torsion",l:"Aperture",m:"Launch",n:"Spring",o:"Halo",p:"Explosion",q:"Cube",r:"Ebb",s:"Heartbeat",t:"Distortion",u:"Rip",v:"Avalanche",w:"Immersion",x:"Strain",y:"Dispersion",z:"Charge"};return`p32|Emotional Threshold|s3 A11 B19 l31 U42 p54
s39|Mind’s Eye|o4 E10 l23 D32 G43 p58
k33|Zero Gravity|Q4 B10 h21 O33 R51
w34|Breath of Silence|c4 a12 A23 j33 r49
r29|Anger Spark|e3 N12 s20 U32 J42 p58
b28|Echo of Fear|N5 W10 E21 X32 I48
p36|Spiral of Emotions|A4 K11 L21 n36 l48 y58
s37|Sudden Numbness|s4 G9 q19 h28 d39 w54
l30|Clarity of Thought|f4 o11 A20 S34 R51
g33|Relief|B4 c11 s18 a27 F39 y56
e32|Flying Street|Q4 M11 H20 m36 g53
k36|City in Orbit|i3 b11 O21 K30 J46 v59
m34|Defensive Formation|M3 a13 x21 C33 Z49
e29|Cobblestone Strike|B4 P15 m23 G35 g49
k36|Sun of Debris|Q5 h10 O17 D32 o41 p54
m33|Freight Lift|q4 J12 S20 Y38 i54
e35|Fallen Viaduct|b4 M12 Q23 V36 v51
w30|Shard Dance|h4 W11 t19 k32 m48
e37|Basement Level|g4 d12 B22 w33 i45 c56
p32|Kinetic Cushion|J3 B11 a17 Y28 I43 R55
s37|Spatial Hunger|u4 d13 O23 G33 D46 p61
k40|Red Gravity|o4 h11 S19 D30 w45 g59
p35|Great Attraction|C4 x11 L19 G33 J43 y61
s36|Singularity Valley|b5 Q9 d21 C35 p49
k34|Stellar Tide|f4 O10 K23 t34 r51
w31|Pole Shift|N3 U10 Z21 Y34 S46
m30|Center of Mass|q3 B12 C21 h29 H46
s38|Maze of Weight|M4 T12 L23 d32 R48 u58
k35|Retrograde Orbit|o3 O11 X20 k33 w45 I57
l34|Constellation|h4 e10 z17 o30 S42 y59
b29|Repelling Palm|s3 P10 H19 Z33 R50
p26|Phantom Elbow|x4 t10 X21 J30 G49
r31|Straight Punch|A4 n10 P22 m31 p45
e32|Giant Heel|J5 o11 Y21 w30 i45 g56
w28|Leg Sweep|j4 W8 Q21 B31 R46
m30|Lever|x3 q11 W18 m32 Z52
l29|Wrist Barrier|P4 l13 a19 G31 I47
r33|Racing Pulse|s4 n12 s23 X29 P41 p56
b32|Lightning in Hand|C3 e11 z18 U31 P43 Z57
p26|Distant Grip|L4 C12 G21 H33 g51
g38|Spilled Paint|c5 F11 f23 t33 I46 y59
p33|Funhouse Mirror|E4 Z12 t21 X36 u49
w34|Air Brush|f3 j12 F20 k35 S49
l37|Chromatic Rain|o4 c11 e22 F31 Y42 I57
s34|Ink Shadow|f4 u10 E22 d34 G49
g32|Crown Sketch|N4 f10 b20 a28 o41 y54
r34|Emotional Lava|i4 A10 f18 F28 g40 p55
p36|Memory Ribbon|s3 L10 t21 n33 W46 r59
b30|Neon Noise|N3 z10 f16 U31 X47
k40|Portrait of the Sky|c4 o10 F18 l31 E40 S52
w31|Silence Tube|r3 T10 G24 P33 c51
p37|Protection Sphere|s4 a11 l19 x29 C41 Z57
m32|Mind Vault|q4 M9 z24 G36 R49
s34|Well Cover|d4 B11 a20 w33 g51
b36|Discharge Cage|b4 z13 e24 U32 l43 J56
k33|Vacuum Pipe|T4 n12 m22 D35 y52
l32|Circle of Refuge|I3 x12 A18 C33 a43 o56
m35|Deadlock|M4 C12 q20 P33 X42 g55
s38|Spatial Pocket|u3 T10 q19 h33 G42 w58
w33|Reflected Wave|j4 P13 Z24 I30 H44 r56
b28|Short Fuse|e4 N10 z18 s30 p43
p30|Interwoven Thoughts|L4 k12 X23 t37 g49
l37|Golden Synapse|o4 e10 L18 S31 I47 R58
s34|Neuralgia|x3 N11 u24 U33 W47
m32|Paving Induction|Q4 z11 B21 e32 m47
b34|Relay|b4 H12 e20 T33 P51
r29|Burnout|A4 z11 X23 G33 i47
k35|Two Minds|W4 L10 C19 E30 Z44 V57
b32|Cloudless Thunder|l3 U11 Y23 g38 H49
p36|Memory Flash|s4 E9 f21 z33 l41 p57
e37|Seismic Wave|i4 Q11 M24 j34 v49 I58
w32|Overpressure|c3 n11 k21 G33 R46
g35|Typhoon Wall|j4 K13 B19 O34 c49
r33|Storm Tongue|z4 U12 f18 H31 V48
e31|Divided Street|Q4 i11 V20 b30 H45
w34|Updrafts|r4 j9 S20 h28 k42 y58
m36|Landslide|M4 b12 t22 v34 Q48 i58
g33|Boulder Shower|h4 o11 Y19 v29 B42 p55
s38|Dream Epicenter|E3 N11 d19 i31 R46 F56
k35|Inverted World|B3 J10 O19 X30 D42 g57
s36|Perception Crack|E4 u15 V24 F38 Z52
p32|Ambiguity|t4 L12 E21 G33 R48
b34|Signal From Below|d4 z10 N21 S30 e44 o58
w34|First Awakening|s4 c11 A19 B27 J41 F55
g35|Mirror Grove|f5 b11 Z23 O34 y47
l38|Hypnotic Wheel|o4 K11 l20 E31 t45 r56
m32|Door Torn Free|q4 x12 u21 H34 p51
r30|Street Frenzy|B4 m12 s23 P31 v44 g56
p36|Broken Loop|L4 n12 t19 X29 u42 J53
s37|Signal Loss|N3 z11 E20 W31 d43 r58
k41|Weight of a City|b4 B11 S20 M29 D41 v57
g39|Calm Restored|i4 c11 j18 a30 o43 y56
m38|Steel Solstice|q3 O11 b20 C33 X44 m57
r39|Burning Psyche|s4 z9 A17 U29 K41 p56
w38|Warped Horizon|f4 t11 W21 V32 T44 R59
l40|Dawn of Awareness|I4 L10 o21 E30 S44 F57
s42|Hour of Silence|r4 G12 d22 O32 l45 u57
p40|Soul Color|A4 f11 s20 F28 E42 y58
b42|Storm Nexus|N3 K11 x18 h26 U39 z46 p59
p44|Past the Limit|s3 A10 B17 D26 l39 V47 R58`.split(`
`).map((t,l)=>{let[g,S,k]=t.split("|"),[w,d]=W[g[0]],s=k.split(" ").map(p=>z[p[0]]).join(" · "),c={id:4001+l,cat:"psychic-force",kind:"psyche",short:S,name:s,variant:l,script:k,duration:Number(g.slice(1))/10,loop:!1,size:1,energy:1,mods:[],element:w,inspiration:"Psychic Force",scaleTag:Number(g.slice(1))>=35?"epic":"medium",colors:d.split(" ").map(p=>"#"+p)};return l===72&&(c.typhoon=!0),c})}export{K as a,_ as b};
