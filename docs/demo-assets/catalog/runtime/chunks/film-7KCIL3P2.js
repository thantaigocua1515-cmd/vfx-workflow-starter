/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import{a as K}from"./chunk-TBNQO6U6.js";import{a as V}from"./chunk-OTWDEXDG.js";import"./chunk-LBMHEBDW.js";import{d as E}from"./chunk-2ITEJF5K.js";import{E as N}from"./chunk-K76UQU77.js";import"./chunk-RRLCB7T7.js";var F=`
  uniform vec3 impactRay;
  vec3 impactLens(vec2 uv,vec3 light){
    if(impactRay.z<.001||alphaMode>.5)return light;
    vec2 ray=uv-impactRay.xy;
    float r=length(ray*vec2(inv.y/inv.x,1.));
    float k=impactRay.z*smoothstep(.07,.53,r);
    vec2 v=ray*(.058*k);
    vec3 streak=texture2D(image,uv-v*.25).rgb+texture2D(image,uv-v*.50).rgb
               +texture2D(image,uv-v*.75).rgb+texture2D(image,uv-v).rgb;
    return mix(light,streak*.25,.74*k);
  }
`,X=`
  uniform float resolve,lensBlur,air;
  uniform vec3 planes;
  uniform sampler2D zScene;
  float luma(vec3 x){
    // Compress HDR only for the edge metric. Keep light energy linear.
    float p=max(0.,dot(x,vec3(.25,.62,.13)));
    return sqrt(p/(1.+p));
  }
  vec4 reconstruct(vec2 uv,vec4 center){
    if(economy>.5||resolve<.001)return center;
    vec2 dx=vec2(inv.x,0.),dy=vec2(0.,inv.y);
    vec4 n=texture2D(image,uv+dy),s=texture2D(image,uv-dy);
    vec4 e=texture2D(image,uv+dx),w=texture2D(image,uv-dx);
    float a=luma(n.rgb),b=luma(s.rgb),c=luma(e.rgb),d=luma(w.rgb),m=luma(center.rgb);
    float low=min(m,min(min(a,b),min(c,d))),high=max(m,max(max(a,b),max(c,d)));
    float edge=smoothstep(.024,.135,high-low);
    vec4 blur=(n+s+e+w)*.25;
    // Follow the local tangent across high-contrast diagonals. Limit the
    // kernel at ridges, where a full one-pixel blend would erase filaments.
    vec2 axis=vec2(b-a,c-d);
    vec2 t=inv*axis/(.022+max(abs(axis.x),abs(axis.y)));
    vec4 along=.5*(texture2D(image,uv-.67*t)+texture2D(image,uv+.67*t));
    float peak=abs(.25*(a+b+c+d)-m)/max(.001,high-low);
    float thin=smoothstep(.41,.89,peak);
    vec4 aa=mix(along,blur,.31+.45*thin);
    return mix(center,aa,edge*resolve*(.72-.33*thin));
  }
  vec3 depthLens(vec2 uv,vec3 c,vec3 cloud){
    if(economy>.5||alphaMode>.5||lensBlur<.001)return c;
    float z=texture2D(zScene,uv).r;
    float dist=planes.x*planes.y/max(.0001,planes.y-z*(planes.y-planes.x));
    float coc=clamp((abs(dist-planes.z)-2.36)/max(1.,dist),0.,1.);
    float radius=min(3.,.0029/inv.y)*coc*lensBlur;
    float distant=smoothstep(.5,11.,dist-planes.z);
    float hold=(1.-smoothstep(.085,.51,luma(c)))*(1.-smoothstep(.05,.4,luma(cloud)));
    vec2 axis=inv*radius;
    vec3 outOfFocus=.25*(texture2D(image,uv+axis*vec2(.82,.43)).rgb+
      texture2D(image,uv-axis*vec2(.82,.43)).rgb+
      texture2D(image,uv+axis*vec2(-.43,.82)).rgb+
      texture2D(image,uv-axis*vec2(-.43,.82)).rgb);
    c=mix(c,outOfFocus,hold*min(.86,coc*1.63)*min(1.,lensBlur*1.86));
    // Retain a tinted black point behind bright objects, so the sky and
    // the near relief remain separated in a night shot.
    float density=hold*distant*min(lensBlur,1.)*.39;
    return mix(c,c*.48+vec3(.0018,.0032,.0052),density);
  }
  vec3 scatter(vec2 uv,vec3 bright){
    if(air<.001||economy>.5||mode>1.5)return vec3(0.);
    // The blurred light pyramid is a low-resolution integral of sources.
    // Two shifted baselines catch fine streaks as well as broad veils.
    vec2 dir=vec2(1.,.017)*inv*(1./inv.y);
    vec3 sum=(texture2D(m2,uv+dir*.028).rgb+texture2D(m2,uv-dir*.028).rgb)*.096;
    sum+=(texture2D(m3,uv+dir*.088).rgb+texture2D(m3,uv-dir*.088).rgb)*.051;
    sum+=(texture2D(m3,uv+dir*.14).rgb+texture2D(m3,uv-dir*.14).rgb)*.02;
    return air*(min(sum,vec3(.68))*.31+bright*.073);
  }
`;var J=`
  uniform sampler2D image;
  uniform vec2 inv;
  uniform float threshold;
  void main(){
    vec2 k=inv*vec2(-1.,1.);
    vec3 c=.25*(texture2D(image,screenUV+inv).rgb+texture2D(image,screenUV-inv).rgb
               +texture2D(image,screenUV+k).rgb+texture2D(image,screenUV-k).rgb);
    if(threshold>0.)c*=smoothstep(.41*threshold,1.52*threshold,max(c.r,max(c.g,c.b)));
    gl_FragColor=vec4(clamp(c,0.,16.),1.);
  }`,oe=`
  // The bright side of a contour receives the ink's complementary accent.
  // Limit this to actual edges, retaining the color inside solid fills.
  vec3 lacquer(vec2 p,vec3 rgb,vec3 gleam,float l,float edge,float extra,float trace){
    float black=1.-smoothstep(.0,.37,l);
    float mid=smoothstep(.04,.31,l)*(1.-smoothstep(.37,.85,l));
    float high=smoothstep(.39,.92,l);
    // The ink cast is darkest opposite the light, with warmer bounced
    // color closer to the floor. All material hues remain editable.
    vec3 blue=vec3(.029,.024,.094);
    vec3 opal=mix(vec3(.33,.86,1.),vec3(1.,.51,.27),smoothstep(.0,.92,accent.r-accent.b));
    vec3 glow=mix(opal,accent,.54);
    vec3 ink=vec3(.031,.018,.083)+.021*glow;
    float inkWeight=1.-smoothstep(.15,.64,l);
    vec3 well=rgb*mix(vec3(1.),vec3(.85,.96,1.06),inkWeight)+blue*black;
    well+=mix(vec3(.016,.006,.029),vec3(.001,.022,.03),p.y)*inkWeight;
    well+=accent*black*pow(1.-p.y,3.)*.063;
    vec3 paper=mix(well,rgb,high);
    paper+=.045*mid*vec3(.27,.58,.82);
    float tint=clamp(dot(gleam,vec3(.8,1.,.74)),0.,1.);
    float luminous=smoothstep(.23,.93,l+.29*tint);
    paper=mix(paper,glow*max(max(paper.r,paper.g),paper.b),.22*luminous*(1.-high));
    paper+=glow*(.26*extra+.13*trace)*luminous;
    float rim=trace*mid*(1.-tint*.38);
    paper+=.078*rim*mix(opal,accent,.37);
    paper+=.13*high*high*mix(glow,vec3(1.),.48);
    paper=mix(paper,ink,min(.93,edge*outline*(.82-.35*luminous)));
    return paper;
  }
  // Randomized tapered brush streaks converge on the projected contact.
  // No approach or charge generates lines until the director reports a hit.
  float streaks(vec2 uv){
    vec2 d=(uv-anchor)*vec2(inv.y/inv.x,1.);
    float r=length(d);
    float a=atan(d.y,d.x+.00001)*.15915494+.5;
    float lane=a*147.;
    float k=floor(lane);
    vec3 h=fract(k*vec3(.1031,.1030,.0973));
    h+=dot(h,h.yzx+33.33);
    vec3 pick=fract((h.xxy+h.yzz)*h.zyx);
    float drift=sin(phase*(32.+pick.x*16.)+pick.z*18.);
    float offset=.207+pick.y*.33+drift*.096;
    float u=clamp((r-offset)*3.1,0.,1.);
    float fade=smoothstep(.0,.51,u);
    float bend=abs(fract(lane)-.5+.23*(pick.x-.5)*fade);
    float width=(.027+.107*pick.z)*fade*(.85+.15*drift);
    float aa=clamp(16.*inv.y/max(.04,r),.002,.156);
    return (1.-smoothstep(width-aa,width+aa,bend))*fade*(.032+pick.z*.39);
  }
  vec3 lensLight(vec2 uv,vec3 broad){
    if(air<.001||economy>.5)return vec3(0.);
    vec2 axis=vec2(1.,.09)*inv/inv.y;
    vec3 shine=(texture2D(m2,uv+axis*.026).rgb+texture2D(m2,uv-axis*.026).rgb)*.062;
    shine+=(texture2D(m3,uv+axis*.086).rgb+texture2D(m3,uv-axis*.086).rgb)*.029;
    return air*(shine+broad*.071);
  }
`,L=i=>`
  uniform sampler2D image,m1,m2,m3,zScene;
  uniform vec2 inv,anchor;
  uniform vec3 planes,accent;
  uniform float resolve,lensBlur,air,exposure,glare,hot,phase,alphaMode,impact,rush,fringe;
  uniform float sat,grade,vignette,outline,bands,economy,fadeBlack,whiteout,impactInk;
  float brightness(vec3 c){
    float l=max(0.,dot(c,vec3(.238,.685,.077)));
    return sqrt(l/(1.+l));
  }
  float peak(vec3 c){return max(c.r,max(c.g,c.b));}
  ${F}
  ${i?oe:""}
  void main(){
    vec2 uv=screenUV;
    vec3 broad=texture2D(${i?"m3":"m1"},uv).rgb;
    if(hot>.001){
      float glow=min(1.,peak(broad));
      vec2 p=uv*vec2(48.,21.)-phase*vec2(1.7,4.2);
      uv+=vec2(sin(p.x+sin(p.y*4.)),cos(p.y*2.+cos(p.x)))*.0029*hot*glow;
    }
    if(impact>.001){
      vec2 ray=uv-anchor;
      float ring=length(ray)-.24;
      uv-=ray*impact*.019/(1.+91.*ring*ring);
    }
    vec4 front=texture2D(image,uv);
    vec2 pixel=inv*clamp(.00114/inv.y,.94,1.55);
    vec2 dx=vec2(pixel.x,0.),dy=vec2(0.,pixel.y);
    vec4 a=texture2D(image,uv-dx),b=texture2D(image,uv+dx);
    vec4 c=texture2D(image,uv-dy),d=texture2D(image,uv+dy);
    vec4 nearMean=(a+b+c+d)*.25;
    vec2 slope=vec2(brightness(b.rgb)-brightness(a.rgb),brightness(d.rgb)-brightness(c.rgb));
    float grad=length(slope);
    float l=brightness(front.rgb),surround=brightness(nearMean.rgb);
    // Reassign the outer ink of isolated sparks to their light, so
    // individual subpixel emissions retain a visible penumbra in motion.
    float soft=smoothstep(.16,.33,surround-l)*(1.-smoothstep(.08,.27,l));
    float aa=resolve*max(soft*.163,smoothstep(.035,.23,grad)*(.47-.26*smoothstep(.11,.34,abs(l-surround))));
    if(lensBlur>.001&&economy<.5&&alphaMode<.5){
      float z=texture2D(zScene,uv).r;
      float distanceZ=planes.x*planes.y/max(.0001,planes.y-z*(planes.y-planes.x));
      float coc=clamp((abs(distanceZ-planes.z)-2.)/max(1.,distanceZ),0.,1.);
      aa=max(aa,min(.89,coc*lensBlur)*(1.-smoothstep(.085,.51,l)));
    }
    front=mix(front,nearMean,aa);
    vec3 light=front.rgb;
    vec3 halo=.42*broad;
    ${i?`
      vec3 tight=texture2D(m1,uv).rgb;
      vec3 middle=texture2D(m2,uv).rgb;
      halo=tight*.17+middle*.14+broad*.18+lensLight(uv,broad);
      if(fringe>.001){
        // A two-color glint is attached to the lit side of an edge.
        vec2 tx=inv*vec2(2.8,-1.7)*fringe;
        vec2 offset=vec2(texture2D(image,uv+tx).r,texture2D(image,uv-tx).b);
        light.rb=mix(light.rb,offset,.72*smoothstep(.11,.45,grad));
      }
    `:""}
    halo*=glare*(1.+.62*impact);
    light=impactLens(uv,light);
    float alpha=1.;
    if(alphaMode>.5){
      alpha=clamp(max(front.a,max(1.-exp(-peak(halo)*1.46),peak(light)*.4)),0.,1.);
    }else{
      float falloff=smoothstep(.15,.78,length(uv-.5));
      light*=1.-.25*vignette*falloff*falloff;
    }
    light=max(vec3(0.),(light+halo)*(exposure/max(.0001,alpha)));
    // Hue-preserving shoulder for emission. Blend toward white only near
    // the brightest core, keeping the outer layers vivid after quantizing.
    float hi=peak(light);
    vec3 outColor=${i?`
      mix(light*(1.14/(1.+.78*hi)),vec3(1.),smoothstep(1.75,7.,hi)*.84);
    `:`
      min(light,vec3(.49))+.51*(1.-exp(-max(vec3(0.),light-.49)*1.96));
    `}
    gl_FragColor=vec4(max(vec3(.0),outColor),alpha);
    #include <colorspace_fragment>
    vec3 rgb=clamp(gl_FragColor.rgb,0.,1.);
    float value=max(.0001,peak(rgb));
    float level=value*max(2.,bands);
    float knee=clamp(.39*fwidth(level),.044,.44);
    float tone=(floor(level)+smoothstep(.5-knee,.5+knee,fract(level)))/max(2.,bands);
    float darkSide=smoothstep(-.046,.113,surround-l)*(1.-soft*.94);
    ${i?`
      float edge=smoothstep(.09,.35,grad+.72*max(0.,surround-l))*darkSide;
      float gleam=smoothstep(.08,.38,grad)*smoothstep(-.12,.07,l-surround);
      float rim=smoothstep(.065,.24,slope.x-.67*slope.y)*(1.-darkSide);
      if(rush>.001&&alphaMode<.5){
        float velocity=rush*smoothstep(.22,.6,length(uv-.5));
        rgb=mix(rgb,mix(accent,rgb,.36),gleam*velocity*.57);
      }
      rgb*=mix(value,tone,.51+.24*smoothstep(.27,.52,value))/value;
      rgb=lacquer(uv,rgb,broad,value,edge,gleam,rim);
      if(impact>.018&&alphaMode<.5){
        float ink=streaks(uv)*min(1.,impact*1.72);
        rgb=mix(rgb,mix(accent,vec3(1.),.66),ink);
      }
    `:`
      rgb*=mix(value,tone,.89)/value;
      rgb=mix(vec3(dot(rgb,vec3(.21,.72,.07))),rgb,1.22);
      float edge=smoothstep(.113,.31,grad+.45*max(0.,surround-l));
      float opacity=.81*edge*(.12+.88*darkSide);
      rgb=mix(rgb,vec3(.048,.033,.097),min(.96,opacity*outline));
    `}
    float grey=dot(rgb,vec3(.2126,.7152,.0722));
    vec3 graded=mix(vec3(grey),rgb,sat);
    vec3 result=clamp((graded-.44)*grade+.44,0.,1.);
    result=mix(result,vec3(1.),clamp(whiteout,0.,1.));
    result=mix(result,vec3(step(.52,dot(result,vec3(.2126,.7152,.0722)))),clamp(impactInk,0.,1.));
    gl_FragColor=vec4(result*(1.-clamp(fadeBlack,0.,1.))*alpha,alpha);
  }`;import*as a from"three";function ge(i){let U=i.extensions?.has("EXT_color_buffer_float")||!1,I=(r=!1)=>new a.WebGLRenderTarget(1,1,{type:U?a.HalfFloatType:a.UnsignedByteType,format:a.RGBAFormat,depthBuffer:r,stencilBuffer:!1,minFilter:a.LinearFilter,magFilter:a.LinearFilter,generateMipmaps:!1}),v=I(!0),m=Array.from({length:4},()=>I());v.depthTexture=new a.DepthTexture(1,1,a.UnsignedIntType);let A=E(i,v),z=new a.Vector2,$=new a.OrthographicCamera(-1,1,1,-1,0,1),B=new a.BufferGeometry;B.setAttribute("position",new a.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));let x=new a.Mesh(B);x.frustumCulled=!1;let e=r=>({value:r}),b=(r,l)=>new a.ShaderMaterial({vertexShader:`varying vec2 screenUV;
      void main(){screenUV=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 screenUV;
`+l,uniforms:r,depthTest:!1,depthWrite:!1,blending:a.NoBlending}),h=b({image:e(null),inv:e(new a.Vector2),threshold:e(.62)},`
    uniform sampler2D image;
    uniform vec2 inv;
    uniform float threshold;
    void main(){
      vec2 uv=screenUV;
      vec3 c=texture2D(image,uv).rgb*.25;
      c+=.125*(texture2D(image,uv+inv*vec2(1.,1.)).rgb+texture2D(image,uv+inv*vec2(-1.,1.)).rgb+
               texture2D(image,uv+inv*vec2(1.,-1.)).rgb+texture2D(image,uv-inv).rgb);
      c+=.0625*(texture2D(image,uv+inv*vec2(2.,0.)).rgb+texture2D(image,uv-inv*vec2(2.,0.)).rgb+
                texture2D(image,uv+inv*vec2(0.,2.)).rgb+texture2D(image,uv-inv*vec2(0.,2.)).rgb);
      float y=max(max(c.r,c.g),c.b);
      if(threshold>0.)c*=smoothstep(threshold*.55,threshold*1.72,y);
      gl_FragColor=vec4(min(c,vec3(16.)),1.);
    }`),q=b(h.uniforms,J),y=b({image:e(v.texture),zScene:e(v.depthTexture),impactRay:e(new a.Vector3),planes:e(new a.Vector3),resolve:e(1),air:e(0),lensBlur:e(0),m1:e(m[0].texture),m2:e(m[1].texture),m3:e(m[2].texture),m4:e(m[3].texture),inv:e(new a.Vector2),exposure:e(1),glare:e(.75),hot:e(0),phase:e(0),alphaMode:e(0),mode:e(0),impact:e(0),rush:e(0),fringe:e(0),softness:e(0),facets:e(0),sat:e(1),grade:e(1),vignette:e(1),outline:e(0),bands:e(5),economy:e(0),whiteout:e(0),bloomSpike:e(0),exposureBoost:e(1),impactInk:e(0),fadeBlack:e(0)},`
    uniform sampler2D image,m1,m2,m3,m4;
    uniform vec2 inv;
    uniform float exposure,glare,hot,phase,alphaMode,mode,impact,rush,fringe,softness,facets,sat,grade,vignette,outline,bands,economy,whiteout,bloomSpike,exposureBoost,impactInk,fadeBlack;
    float hash21(vec2 p){
      vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
      p3+=dot(p3,p3.yzx+33.33);
      return fract((p3.x+p3.y)*p3.z);
    }
    float noise(vec2 p){
      vec2 f=fract(p),i=floor(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),f.x),mix(hash21(i+vec2(0.,1.)),hash21(i+1.),f.x),f.y);
    }
    vec3 wide(sampler2D tex,vec2 uv,float radius){
      vec2 r=inv*radius;
      return .25*(texture2D(tex,uv+r).rgb+texture2D(tex,uv-r).rgb+
                   texture2D(tex,uv+vec2(-r.x,r.y)).rgb+texture2D(tex,uv+vec2(r.x,-r.y)).rgb);
    }
    ${X}
    ${F}
    vec3 film(vec3 c){
      c=max(vec3(0.),c*exposure);
      // A soft shoulder preserves the chroma of the hottest portions.
      const float knee=.49;
      vec3 color=min(vec3(knee),c)+(1.-knee)*(1.-exp(-max(vec3(0.),c-knee)/(1.-knee)));
      return max(vec3(0.),color*1.024-.0038);
    }
    void main(){
      vec2 uv=screenUV;
      if(impact>.001){
        vec2 d=uv-.5;
        float r=length(d);
        uv-=d*impact*.013*exp(-16.*abs(r-.26));
      }
      vec3 farField=economy>.5?texture2D(m4,uv).rgb:wide(m4,uv,14.);
      if(hot>.001){
        float magnitude=clamp(dot(farField,vec3(1.,.5,.15)),0.,1.);
        vec2 p=uv*vec2(49.,22.)-vec2(.73,3.8)*phase;
        vec2 v=vec2(noise(p),noise(p*1.9+21.33))-.5;
        uv+=v*.006*hot*magnitude;
      }
      vec4 front=reconstruct(uv,texture2D(image,uv));
      vec3 light=front.rgb;
      if(mode<.5 && fringe>.001){
        vec2 shift=(uv-.5)*inv*fringe*10.;
        light.rb=mix(light.rb,vec2(texture2D(image,uv+shift).r,texture2D(image,uv-shift).b),.73);
      }
      if(mode>.5 && mode<1.5 && softness>.001){
        vec3 softLight=wide(image,uv,1.3+1.5*softness);
        light=mix(light,softLight,softness*.63);
      }
      if(hot>.001){
        vec2 dx=vec2(inv.x*.94,0.),dy=vec2(0.,inv.y*.94);
        vec3 soft=(texture2D(image,uv+dx).rgb+texture2D(image,uv-dx).rgb+
                   texture2D(image,uv+dy).rgb+texture2D(image,uv-dy).rgb)*.25;
        float variance=abs(soft.r-light.r);
        light=mix(light,soft,.39*smoothstep(.02,.38,farField.r)*(1.-smoothstep(.7,1.8,variance)));
      }
      vec3 halo=economy>.5?.21*texture2D(m1,uv).rgb+.29*farField:.108*wide(m1,uv,1.45)+.11*wide(m2,uv,3.1)+.127*wide(m3,uv,6.45)+.152*farField;
      light=depthLens(uv,light,farField);
      halo+=scatter(uv,farField);
      halo*=glare*(1.+.42*impact);
      // Preserve focus at the optical axis. Sample only the outer frame
      // during pursuit, leaving the charged core and the tip sharply defined.
      if(economy<.5 && alphaMode<.5 && rush+impact>.015){
        vec2 d=uv-.5;
        float speed=min(1.,rush+.62*impact);
        vec2 v=d*(dot(d,d)*.38+.015)*speed;
        vec3 streaks=(texture2D(image,uv-v*.28).rgb+texture2D(image,uv-v*.58).rgb+
          texture2D(image,uv-v*.82).rgb+texture2D(image,uv-v).rgb)*.25;
        light=mix(light,streaks,smoothstep(.04,.31,dot(d,d))*.61*speed);
        halo+=streaks*.046*speed;
      }
      light=impactLens(uv,light);
      float alpha=1.;
      if(alphaMode>.5){
        float e=max(max(halo.r,halo.g),halo.b);
        alpha=clamp(max(front.a,1.-exp(-e*1.4)),0.,1.);
        alpha=max(alpha,min(1.,.4*max(light.r,max(light.g,light.b))));
        light=film((light+halo)/max(alpha,.0001));
      }else{
        float falloff=smoothstep(.17,.79,length(uv-.5));
        light=film((light+halo)*(1.-.23*vignette*falloff*falloff));
        light+=.0023*(hash21(gl_FragCoord.xy)-.5);
      }
      gl_FragColor=vec4(max(light,vec3(0.)),alpha);
      #include <colorspace_fragment>
      if(mode>1.5||outline>.001){
        vec3 col=gl_FragColor.rgb;
        vec3 cx=texture2D(image,uv+vec2(inv.x*1.35,0.)).rgb;
        vec3 cy=texture2D(image,uv+vec2(0.,inv.y*1.35)).rgb;
        float edge=length(abs(cx-front.rgb)+abs(cy-front.rgb));
        if(mode>1.5){
          col=pow(max(vec3(.0),col),vec3(.94,1.04,1.06));
          vec3 blocks=floor(col*8.+.5)/8.;
          col=mix(col,blocks,facets);
          col+=.071*outline*smoothstep(.13,.41,edge);
        }else{
          col=mix(col,vec3(.055,.041,.08),min(1.,.51*outline)*smoothstep(.15,.83,edge));
        }
        gl_FragColor.rgb=clamp(col,0.,1.);
      }
      float grey=dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722));
      vec3 graded=mix(vec3(grey),gl_FragColor.rgb,sat);
      gl_FragColor.rgb=clamp((graded-.44)*grade+.44,0.,1.)*alpha;
      if(whiteout>.001)gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.),clamp(whiteout,0.,1.))*alpha;
      if(impactInk>.001){
        float ang=atan(uv.y-.5,uv.x-.5);
        float streaks=noise(vec2(ang*26.,length(uv-.5)*4.-phase*18.));
        float luma=dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722));
        float bw=smoothstep(.34,.46,luma+streaks*.35);
        gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(bw),clamp(impactInk,0.,1.))*alpha;
      }
      if(fadeBlack>.001)gl_FragColor.rgb*=(1.-clamp(fadeBlack,0.,1.));
    }`),T={...y.uniforms,anchor:e(new a.Vector2(.5,.5)),accent:e(new a.Color)},j=b(T,L(!0)),P=b(T,L(!1)),n=new a.Vector3;function W(r,l,u){return n.fromArray(u).multiplyScalar((r.scale??1)*(r.size??1)),n.x*=r.girth??1,n.z*=r.girth??1,n.y*=r.stretch??1,n.y+=r.height??0,n.project(l),n.z>=-1&&n.z<=1&&Math.abs(n.x)<1.07&&Math.abs(n.y)<1.07}function Q(r,l,u,t){let M=T.accent.value,f=T.anchor.value;if(M.set(r.colors?.[1]??9095167).convertLinearToSRGB(),f.set(.5,.5),t<=.001)return;let k=r.duration||1,s=r.repeat??r.loop?u%k/k:Math.min(1,u/k),p;for(let d of K(r))d.at<=s&&d.point&&(p=d.point);p??=r.cine?.focus,p&&W(r,l,p)&&f.set(.5+n.x*.5,.5+n.y*.5)}function Y(r,l,u,t,M=!1,f=0,k=0,s={},p){i.getDrawingBufferSize(z);let d=z.x,G=z.y;v.setSize(d,G),i.setRenderTarget(v),A.render(r,l);let g=p?.apply(v,l)??v;y.uniforms.image.value=g.texture;let D=t.style==="cartoon"||t.style==="toon",w=t.style==="ink",S=D||w;x.material=S?q:h;let C=t.quality==="eco",O=D?1:w?C?2:3:C?2:4;for(let c=0;c<O;c++){let R=m[c],H=D?4:2;R.setSize(Math.max(1,Math.floor(g.width/H)),Math.max(1,Math.floor(g.height/H))),h.uniforms.image.value=g.texture;let Z=w?.72:1;h.uniforms.inv.value.set(Z/g.width,Z/g.height),h.uniforms.threshold.value=c===0?U?.64:.52:0,i.setRenderTarget(R),i.render(x,$),g=R}let o=y.uniforms;o.inv.value.set(1/d,1/G),o.exposure.value=(t.exposure??1)*(s.exposureBoost??1),o.glare.value=(t.bloom??.75)+(s.bloomSpike??0),o.whiteout.value=s.whiteout??0,o.bloomSpike.value=s.bloomSpike??0,o.exposureBoost.value=s.exposureBoost??1,o.impactInk.value=s.impactInk??0,o.fadeBlack.value=s.fadeBlack??0,o.economy.value=+C,o.planes.value.set(l.near,l.far,Math.max(3,Math.hypot(l.position.x,l.position.y-2.25,l.position.z))),o.resolve.value=t.resolve??.94,o.air.value=t.air??.65,o.lensBlur.value=t.lensBlur??.74;for(let c=0;c<4;c++)o["m"+(c+1)].value=m[Math.min(c,O-1)].texture;o.mode.value=w?4:D?3:{natural:1,stylized:2}[t.style]||0;let _=N(t),ae=t.element==="Fire"||_.fiery||!!t.fieryFilm||t.cat===8||t.mods?.includes("flame");if(o.hot.value=_.steady||t.shieldMode==="still"?0:(ae?1:.22)*(t.heat??1),o.impact.value=f,o.rush.value=k,o.impactRay.value.set(.5,.5,0),s.blur>.001&&s.contact&&W(t,l,s.contact)&&o.impactRay.value.set(.5+n.x*.5,.5+n.y*.5,s.blur),o.fringe.value=(t.fringe??0)+.33*f,o.softness.value=t.softness??0,o.facets.value=t.facets??0,o.sat.value=t.saturation??1,o.grade.value=t.contrast??1,o.outline.value=t.outline??(o.mode.value>1?1:0),o.bands.value=t.levels??5,o.vignette.value=t.vignette??1,o.phase.value=u,o.alphaMode.value=M?1:0,S){let c=V(t,Math.max(0,u*(t.energy??1)*(t.rate??1)));o.phase.value=c,Q(t,l,c,f)}if(_.cycle&&t.loop){let c=u*(t.energy??1)*(t.rate??1);o.phase.value=Math.sin(2*Math.PI*(S?V(t,c):c)/t.duration)}x.material=D?P:w?j:y,i.setRenderTarget(null),i.render(x,$)}function ee(){A.dispose();for(let r of[B,v,...m,h,q,y,P,j])r.dispose()}function te(r,l,u){let t=i.getRenderTarget();try{i.setRenderTarget(v),i.compile(r,l,u)}finally{i.setRenderTarget(t)}}return{draw:Y,dispose:ee,prepare:te}}export{ge as createFilm};
