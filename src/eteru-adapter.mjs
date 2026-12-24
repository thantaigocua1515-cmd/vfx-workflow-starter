/**
 * Minimal lifecycle bridge to the existing game FxKit scheduler.
 * No actual Eteru source or Three.js import; supply a reviewed exported factory.
 * The host owns scene/renderer/timing and moves the impact position if needed.
 */
export function spawnEteruLayer({
  fx, createEffect, worldPosition, life, quality = 'medium',
  lod = { high: 0, medium: 1, low: 2 }, onError = () => {},
}) {
  let effect, item, disposed = false, failed = false, lastAge = 0;
  const report = (error) => {
    try { onError(error); } catch { /* visual reporting must not break gameplay */ }
  };
  const disposeOnce = () => {
    if (disposed) return;
    disposed = true;
    try { effect?.dispose?.(); } catch (error) { report(error); }
  };
  const fail = (error) => {
    if (failed) return;
    failed = true;
    if (item) item.life = 0;
    try {
      if (effect?.group) {
        effect.group.visible = false;
        effect.group.removeFromParent?.();
      }
    } catch { /* scheduler will clear */ }
    disposeOnce();
    report(error);
  };
  // Fail closed before registering with the host.
  try {
    if (!fx || typeof fx.spawn !== 'function' || typeof fx.group?.worldToLocal !== 'function') {
      throw new TypeError('Expected FxKit-compatible host');
    }
    if (!Number.isFinite(life) || life <= 0 || life > 120) throw new RangeError('Invalid lifetime');
    if (!worldPosition || ![worldPosition.x, worldPosition.y, worldPosition.z].every(Number.isFinite) || typeof worldPosition.clone !== 'function') {
      throw new TypeError('Expected a finite world-space position');
    }
    if (!Number.isInteger(lod[quality]) || lod[quality] < 0 || lod[quality] > 3) {
      throw new RangeError('Invalid quality/LOD');
    }
    if (typeof createEffect !== 'function') throw new TypeError('Missing real export factory');
    effect = createEffect();
    if (!effect?.group?.position?.copy || typeof effect.update !== 'function' || typeof effect.dispose !== 'function') {
      throw new TypeError('Unexpected Eteru module interface');
    }
    // Force a local coordinate conversion without mutating the caller's vector.
    effect.group.position.copy(fx.group.worldToLocal(worldPosition.clone()));
    effect.setLOD?.(lod[quality]);
    effect.update(0);
    item = fx.spawn({
      obj: effect.group, life,
      tick(age) {
        if (failed || disposed) return;
        if (!Number.isFinite(age) || age < lastAge) {
          fail(new RangeError('Non-monotonic or invalid VFX age'));
          return;
        }
        if (age === lastAge) return; // FxKit invokes tick(0) on registration
        lastAge = age;
        try { effect.update(Math.min(age, life)); } catch (error) { fail(error); }
      },
      end: disposeOnce,
    });
    return {
      item,
      // FxKit removes the obj on the next tick; immediately hide/dispose on cancel.
      cancel() {
        if (disposed) return;
        item.life = 0;
        effect.group.visible = false;
        try { effect.group.removeFromParent?.(); } catch { /* scheduler will clear */ }
        disposeOnce();
      },
    };
  } catch (error) {
    fail(error);
    return null;
  }
}
