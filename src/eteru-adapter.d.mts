// Structural typing with generic host vector/object types; no second Three.js.
type V3<V> = { x: number; y: number; z: number; clone(): V };
type Group<V> = {
  position: { copy(v: V): unknown };
  visible: boolean;
  removeFromParent?(): unknown;
};
type FxItem = { life: number };
type FxHost<V, G> = {
  group: { worldToLocal(v: V): V };
  spawn(item: {
    obj: G;
    life: number;
    tick(age: number, t: number, dt: number): void;
    end(): void;
  }): FxItem;
};
type RenderedEffect<G> = {
  group: G;
  update(seconds: number): unknown;
  setLOD?(lod: number): unknown;
  dispose(): void;
};
export function spawnEteruLayer<V extends V3<V>, G extends Group<V>>(options: {
  fx: FxHost<V, G>;
  createEffect: () => RenderedEffect<G>;
  worldPosition: V;
  life: number;
  quality?: 'high' | 'medium' | 'low';
  lod?: {high: number; medium: number; low: number};
  onError?: (error: unknown) => void;
}): {item: FxItem; cancel(): void} | null;
