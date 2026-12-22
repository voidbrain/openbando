/**
 * Sharing a bando. A shared copy keeps its exact place or hides it; a bando whose place is already hidden is always
 * shared hidden (its origin is 0, 0: an "exact" copy would claim a place that is not its own). Hidden, the things that
 * give the place away go (every name, often an address or a shop; the example it was copied from; the map area, the GPS
 * landmarks, the pilot's alignment, the height above sea level), and so does what would tie the file to an exact one of
 * the same bando (ids, creation time, library blocks); and the real ground, which could
 * otherwise be downloaded again only from the coordinates, travels inside the file. A flight loaded into such a bando
 * starts on its take-off pad. Pure.
 */
import { cloneSpec, uid, type SiteSpec, type StructureKind, type StructureSpec, type Vec2 } from './site-spec';

export type Privacy = 'exact' | 'hidden';

/** Heights in decimetres as little-endian Int16, base64: 600 × 600 m at 1 m ≈ 1 MB of text. */
export function encodeHeights(h: Float32Array): string {
  const out = new Int16Array(h.length);
  for (let i = 0; i < h.length; i++) out[i] = Math.max(-32768, Math.min(32767, Math.round(h[i]! * 10)));
  const bytes = new Uint8Array(out.buffer);
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

/** The inverse of {@link encodeHeights}; null when the text is not `n` heights. */
export function decodeHeights(text: string, n: number): Float32Array | null {
  let bin: string;
  try {
    bin = atob(text);
  } catch {
    return null;
  }
  if (bin.length !== n * 2) return null;
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const v = new Int16Array(bytes.buffer);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) out[i] = v[i]! / 10;
  return out;
}

/** The plain name of a structure kind, for a copy that must not tell its place. */
const GENERIC_NAME: Record<StructureKind, string> = {
  bridge: 'Bridge',
  stairs: 'Steps',
  chimney: 'Chimney',
  silo: 'Silo',
  tank: 'Tank',
  water_tower: 'Water tower',
  lattice_tower: 'Lattice tower',
  ramp: 'Ramp',
  tower_crane: 'Tower crane',
  container: 'Container',
  car: 'Car',
  truck: 'Truck',
  excavator: 'Excavator',
  shapes: 'Structure',
};

/**
 * The copy to put in a file. `heights` = the real ground registered for this bando (if any): a hidden copy carries it,
 * an exact copy does not need to (the receiver downloads it from the coordinates).
 */
export function shareCopy(spec: SiteSpec, privacy: Privacy, heights: Float32Array | null): SiteSpec {
  const s = cloneSpec(spec);
  if (privacy === 'exact' && spec.privacy !== 'hidden') {
    delete s.privacy;
    return s;
  }
  s.privacy = 'hidden';
  s.name = 'Hidden bando';
  s.id = uid();
  delete s.derivedFrom;
  s.origin = { lat: 0, lon: 0 };
  delete s.zone;
  delete s.areas;
  delete s.geoCorners;
  delete s.calibration;
  s.createdAt = Date.now();
  // Every name goes, the pilot's own included: bandos saved before map names were marked cannot tell them apart. New ids:
  // the old ones are in every exact copy, and some hold a name. A ruin follows its building's id, so it crumbles elsewhere.
  const fresh = (prefix: string, i: number): string => `${uid(prefix)}-${i}`;
  const plain = (st: StructureSpec, i: number): void => {
    st.id = fresh('s', i);
    st.name = GENERIC_NAME[st.kind] ?? 'Structure';
    delete st.nameFromMap;
    delete st.block; // a block's id can hold a name, and its placement id is in every copy
  };
  const ids = new Map<string, string>();
  s.buildings.forEach((b, i) => {
    const id = fresh('b', i);
    ids.set(b.id, id);
    b.id = id;
    b.name = b.frame ? 'Greenhouse' : `Building ${i + 1}`;
    delete b.nameFromMap;
    delete b.block;
    b.fixtures?.forEach(plain);
  });
  s.structures?.forEach(plain);
  s.walls?.forEach((w) => delete w.block);
  s.trees.forEach((t) => delete t.block);
  s.underground?.forEach((u, i) => {
    u.id = fresh('ug', i);
    u.name = `Underground ${i + 1}`;
  });
  if (s.takeoffOn) {
    const building = ids.get(s.takeoffOn.building);
    if (building) s.takeoffOn.building = building;
    else delete s.takeoffOn;
  }
  if (s.terrain?.base) {
    if (heights)
      s.terrain.base = {
        source: 'embedded',
        key: `embedded:${uid('t')}`,
        fetchedAt: 0,
        datum: 0,
        data: encodeHeights(heights),
      };
    else delete s.terrain.base; // nothing to carry: the shape of the strokes stays, on flat ground
  }
  return s;
}

/** How far to move a flight so that its first fix (model metres) lands on the take-off pad. */
export function alignShift(first: Vec2, start: Vec2): { dx: number; dz: number } {
  return { dx: start.x - first.x, dz: start.z - first.z };
}
