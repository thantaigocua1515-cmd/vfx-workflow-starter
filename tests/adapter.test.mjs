import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnEteruLayer } from '../src/eteru-adapter.mjs';

// Synthetic fixture: tests scheduling and cleanup, not rendering or Eteru export.
class Vec {
  constructor(x=0,y=0,z=0) { Object.assign(this,{x,y,z}); }
  clone() { return new Vec(this.x,this.y,this.z); }
  copy(v) { Object.assign(this,{x:v.x,y:v.y,z:v.z}); return this; }
}
function fixture(updateErrorAt=Infinity) {
  const group={position:new Vec(),visible:true,removeFromParent(){this.detached=true;}};
  const ages=[], lods=[];
  let disposes=0;
  const effect={group,update(t){if(t>=updateErrorAt)throw Error('fixture update failure'); ages.push(t);},
    setLOD(n){lods.push(n);},dispose(){disposes++;}};
  const items=[];
  const fx={
    group:{worldToLocal(v){v.x-=2;return v;}},
    spawn(o){const i={...o,age:0};items.push(i);i.tick(0,0,0);return i;},
    frame(dt){for(const i of [...items]){i.age+=dt;if(i.age>=i.life){items.splice(items.indexOf(i),1);i.end();}else i.tick(i.age,i.age/i.life,dt);}},
    clear(){for(const i of items.splice(0))i.end();}
  };
  const pos=new Vec(8,4,1), errors=[];
  const opts={fx,createEffect:()=>effect,worldPosition:pos,life:1,quality:'medium',onError:e=>errors.push(e)};
  return {fx,effect,opts,items,group,ages,lods,pos,errors,disposes:()=>disposes};
}
test('world position, LOD and absolute age; disposal at expiration',()=>{
  const f=fixture(), h=spawnEteruLayer(f.opts);
  assert(h);assert.equal(f.pos.x,8);assert.equal(f.group.position.x,6);assert.deepEqual(f.lods,[1]);
  f.fx.frame(.25);f.fx.frame(.25);f.fx.frame(.5);f.fx.clear();h.cancel();
  assert.deepEqual(f.ages,[0,.25,.5]);assert.equal(f.disposes(),1);assert.equal(f.items.length,0);
});
test('clear on lobby/reset disposes exactly once',()=>{
  const f=fixture(), h=spawnEteruLayer(f.opts);
  f.fx.frame(.1);f.fx.clear();h.cancel();f.fx.clear();
  assert.equal(f.disposes(),1);assert.equal(f.items.length,0);
});
test('cancel hides, detaches and disposes once',()=>{
  const f=fixture(), h=spawnEteruLayer(f.opts);
  h.cancel();h.cancel();assert.equal(f.group.visible,false);
  assert.equal(f.group.detached,true);f.fx.frame(.1);
  assert.equal(f.disposes(),1);assert.equal(f.items.length,0);assert.deepEqual(f.ages,[0]);
});
test('missing factory/invalid inputs fail closed before spawning',()=>{
  for (const bad of [{createEffect:null},{life:NaN},{worldPosition:new Vec(Infinity,0,0)},{quality:'foo'}]) {
    const f=fixture();assert.equal(spawnEteruLayer({...f.opts,...bad}),null);
    assert.equal(f.items.length,0);assert.equal(f.errors.length,1);
  }
});
test('factory or preflight update failure does not register or leak',()=>{
  const f=fixture(0);assert.equal(spawnEteruLayer(f.opts),null);assert.equal(f.disposes(),1);assert.equal(f.items.length,0);
  const g=fixture();assert.equal(spawnEteruLayer({...g.opts,createEffect:()=>{throw Error('test');}}),null);
  assert.equal(g.items.length,0);assert.equal(g.errors.length,1);
});
test('update failure is caught; stale scheduled item removed; fallback notified once',()=>{
  const f=fixture(.2), h=spawnEteruLayer(f.opts);
  f.fx.frame(.1);f.fx.frame(.2);assert.equal(f.group.visible,false);assert.equal(f.errors.length,1);
  assert.equal(f.disposes(),1);f.fx.frame(.1);h.cancel();assert.equal(f.items.length,0);assert.equal(f.disposes(),1);
});
test('non-monotonic or invalid age is rejected; duplicate age skipped',()=>{
  for(const bad of [NaN,0.05]) {
    const f=fixture();spawnEteruLayer(f.opts);f.fx.frame(.1);f.items[0].tick(.1);f.items[0].tick(bad);
    assert.deepEqual(f.ages,[0,.1]);assert.equal(f.errors.length,1);assert.equal(f.disposes(),1);f.fx.clear();
    assert.equal(f.disposes(),1);
  }
});
test('20 fixture casts with one host; all returned to baseline',()=>{
  const first=fixture();const host=first.fx;const fs=[];
  for(let i=0;i<20;i++){const f=fixture();fs.push(f);spawnEteruLayer({...f.opts,fx:host});host.frame(.25);host.frame(.75);}
  assert.equal(first.items.length,0);assert(fs.every(f=>f.disposes()===1));
});
