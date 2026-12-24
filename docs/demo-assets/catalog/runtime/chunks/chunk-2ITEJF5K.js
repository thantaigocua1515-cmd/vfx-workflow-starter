/*! Eteru-ThreeJS-VFX v2026.12.12 by SunneV | SPDX-License-Identifier: Apache-2.0 | Generated from 6af30f2c5433464b511f92b1e987928dd4b7fa85 | See demo-assets/licenses/NOTICE.txt and eteru-LICENSE.txt. */
import*as s from"three";var g=new WeakMap,D=new WeakSet,S=/void\s+main\s*\(\s*(?:void)?\s*\)/,x=`
uniform highp sampler2D uParticleDepth;
uniform vec4 uParticleProjection;
uniform float uSoftDistance;
float particleDistance(float raw) {
  #ifdef USE_REVERSED_DEPTH_BUFFER
    float z=raw;
  #else
    float z=raw*2.-1.;
  #endif
  vec4 p=uParticleProjection;
  return (p.y-z*p.w)/(p.x-z*p.z);
}
float particleContact(){
  if(uSoftDistance<=0.)return 1.;
  float z=texelFetch(uParticleDepth,ivec2(gl_FragCoord.xy),0).r;
  #ifdef USE_REVERSED_DEPTH_BUFFER
    if(z<=0.)return 1.;
  #else
    if(z>=1.)return 1.;
  #endif
  float gap=particleDistance(z)-particleDistance(gl_FragCoord.z);
  return smoothstep(0.,uSoftDistance,gap);
}
`;function v(a,t,e,r){return g.get(a)?.sample(t,e,r)??!1}function y(a){a.traverse(t=>{let e=t.material,r=t.geometry;if(!e?.isShaderMaterial||D.has(e)||!e.transparent||e.depthWrite||!e.depthTest||e.uniforms.uParticleDepth||!S.test(e.fragmentShader)||!e.fragmentShader.includes("gl_FragColor")||e.fragmentShader.includes("gl_FragDepth"))return;let c=t.isPoints||r?.isInstancedBufferGeometry&&r.attributes.position?.count<=8,p=e.userData.softDistance??(c?.12:0);if(!(p>0))return;let f={value:null},d={value:new s.Vector4},n={value:0};D.add(e);let i=e.premultipliedAlpha?"gl_FragColor":"gl_FragColor.a",u=e.onBeforeCompile,l=e.customProgramCacheKey();e.customProgramCacheKey=()=>l+"|particleDepth|"+i,e.onBeforeCompile=function(o,h){u.call(this,o,h),o.uniforms={...o.uniforms,uParticleDepth:f,uParticleProjection:d,uSoftDistance:n},o.fragmentShader=x+o.fragmentShader.replace(S,"void particleSurface()")+`
void main(){particleSurface();`+i+`*=particleContact();}
`};let T=e.onBeforeRender;e.onBeforeRender=function(o,h,m,...P){T.call(this,o,h,m,...P),n.value=v(o,m,f,d)?p:0}})}function w(a,t){let e,r=!1,c=new Set;function p(n,i,u){if(a.getRenderTarget()!==t||!t.depthTexture||a.capabilities.logarithmicDepthBuffer)return!1;r||(e??=new s.WebGLRenderTarget(1,1,{depthTexture:new s.DepthTexture(1,1,t.depthTexture.type)}),e.setSize(t.width,t.height),a.initRenderTarget(e),a.copyTextureToTexture(t.depthTexture,e.depthTexture),a.setRenderTarget(t),r=!0);let l=n.projectionMatrix.elements;return u.value.set(l[10],l[14],l[11],l[15]),i.value=e.depthTexture,c.add(i),!0}let f={sample:p};function d(n,i){r=!1,g.set(a,f);try{a.render(n,i)}finally{g.delete(a);for(let u of c)u.value=null;c.clear()}}return{render:d,dispose:()=>e?.dispose()}}export{x as a,v as b,y as c,w as d};
