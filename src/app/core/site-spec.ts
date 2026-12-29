/**
 * The site specification: a plain, serialisable description of everything the 3D model is built from — buildings with
 * their dimensions / orientation / openings / rooms, trees and scenery. Nothing here knows about three.js or Google
 * Maps; {@link ../three/site-model} turns a spec into geometry and {@link ../services/site.service} stores specs.
 *
 * Local frame (same as before): X across the main building (+X = east side), Z along it (+Z = south end),
 * origin = centre of the main building. All values in metres unless noted.
 */

import { sanitizeTerrain, type TerrainSpec } from './terrain';
import { sanitizeLayers } from './layers';
import { sanitizeShapes, type ShapeSpec } from './shapes';
import type { BlockRef } from './blocks';
import type { FenceMaterial } from './fences';
import { BASEMENT_COORD_LIMIT, validOutline } from './footprint';
import { MAX_COURTYARDS, MAX_PIECES, cleanRings, keepValidRings, type BasementRing } from './basement-rings';
import { migrateCompassDoors } from './basement';

export interface Vec2 {
  x: number;
  z: number;
}

/** A door or window punched in a wall. `c` = centre along the wall, `w` = width, `h` = height above ground. */
export interface OpeningSpec {
  kind: 'door' | 'window';
  c: number;
  w: number;
  /** Height of the opening itself. */
  h: number;
  /** Windows: height of the bottom edge above the floor (doors always start at the floor). Default 75 % of the wall. */
  sill?: number;
  /** Closed (a door leaf / window pane is there, and solid). Default: open, i.e. just the hole. */
  closed?: boolean;
}

/**
 * An opening in a shaped (non-rectangular) building: the centre point on a wall, in building-centred metres. The wall
 * is found geometrically, so openings survive reshaping the footprint as long as their wall still exists.
 */
export interface WallOpening {
  kind: 'door' | 'window';
  x: number;
  z: number;
  w: number;
  h: number;
  sill?: number;
  closed?: boolean;
}

/** Every roof shape, the one list the spec type, the AI command, its schema and the editor's menu follow (F-037). */
export const ROOF_KINDS = ['gable', 'gambrel', 'vault', 'flat'] as const;
export type RoofKind = (typeof ROOF_KINDS)[number];

/** One storey of a building: a slab at `baseY`, walls up to `baseY + height`, roof on top, interior partitions. */
/** A rectangular opening in a floor slab; on the ground floor `water` fills it with a basin instead. */
export interface VoidSpec {
  x0: number;
  z0: number;
  x1: number;
  z1: number;
  water?: boolean;
}

export interface ColumnSpec {
  x: number;
  z: number;
  /** Side (square) or diameter (round), metres. */
  size: number;
  round?: boolean;
}

export type StructureKind =
  | 'chimney'
  | 'silo'
  | 'tank'
  | 'water_tower'
  | 'lattice_tower'
  | 'bridge'
  | 'stairs'
  | 'ramp'
  | 'tower_crane'
  | 'container'
  | 'car'
  | 'truck'
  | 'excavator'
  | 'shapes';

/**
 * A free-standing structure that is not a building: towers (chimney, silo, storage tank, water tower, lattice mast
 * / pylon) and bridges. Towers stand at (x, z); a bridge is centred there and runs along its rotation.
 */
export interface StructureSpec {
  id: string;
  kind: StructureKind;
  name: string;
  x: number;
  z: number;
  /** Rotation about Y in degrees (same convention as buildings). */
  rotDeg: number;
  /** Raised by this many metres (a container on a container, stairs on the first floor). Default 0. */
  y?: number;
  /** Towers: total height. Bridge: deck top above the ground. Stairs / ramp: total rise. Vehicles, container: body height. */
  height: number;
  /** Chimney / silo / tank / water tower: radius. Lattice tower / crane mast: half-width. Bridge, stairs, ramp, container, vehicles: width. */
  size: number;
  /** Bridge, stairs, ramp, container, vehicles: length along its direction. Tower crane: length of the jib. */
  length?: number;
  /** Bridge only: flat beam on piers, or an arch below the deck. */
  style?: 'beam' | 'arch';
  color?: string;
  /** Kind 'shapes': the primitives it is made of (local metres, see core/shapes.ts). */
  shapes?: ShapeSpec[];
  /** Placed from a library block. */
  block?: BlockRef;
  /** Its name came from the map data (a road, a business): a copy shared without its place drops it. */
  nameFromMap?: true;
}

/** A free-standing wall or fence on the site (not part of a building). */
export interface WallSpec {
  a: Vec2;
  b: Vec2;
  height: number;
  thick: number;
  color?: string;
  /** What it is made of (see core/fences.ts); absent = a masonry wall. */
  material?: FenceMaterial;
  /** Placed from a library block. */
  block?: BlockRef;
}

export interface LevelSpec {
  /** Floor / ceiling slab at this height (the ground floor sits at 0). */
  baseY: number;
  /** Wall height of this level. */
  height: number;
  /** Walls to draw (and make solid) on each side of the footprint. */
  sides: Record<'n' | 's' | 'e' | 'w', boolean>;
  /** Openings per side, positions measured along that side (from its min corner). */
  doors: Partial<Record<'n' | 's' | 'e' | 'w', OpeningSpec[]>>;
  /** Openings of a shaped building ({@link BuildingSpec.footprint}); rectangular buildings use `doors`. */
  wallOpenings?: WallOpening[];
  /** Per-footprint-edge wall visibility, used by edited basement previews. */
  wallEdges?: boolean[];
  /** Runtime-only, derived basements: courtyard rings in this floor's frame (no floor inside, walls around them). */
  courtyards?: { ring: Vec2[]; walls?: boolean[] }[];
  /** Runtime-only, derived basements: the separate pieces' rings in this floor's frame (drawn on the plan). */
  pieces?: Vec2[][];
  /** Interior partition walls (solid, no openings): segment endpoints in building-local metres. */
  partitions: [Vec2, Vec2][];
  /**
   * 'gable' = pitched roof over the long axis, 'gambrel' = a barn roof (two slopes a side, the lower one steep),
   * 'vault' = barrel vault(s), 'flat' = parapet slab.
   */
  roof: RoofKind | 'none';
  /** Turn the roof a quarter: the ridge / barrels run across the building instead of along it. */
  roofTurn?: boolean;
  /** Repeat the roof module this many times (3 side-by-side gables, 4 barrels ...). Default 1. */
  roofCount?: number;
  /** Flat strip between the two halves of an even-numbered barrel roof, in metres. */
  roofCenterStrip?: number;
  /** Holes in this floor (a stairwell, an atrium) or, on the ground floor, a water basin. Building-local, from the min corner. */
  voids?: VoidSpec[];
  /** Columns standing on this floor, from its slab up to the next one. Building-local, from the min corner. */
  columns?: ColumnSpec[];
  /** Extra rise of the roof above the wall head (ridge / vault rise). */
  roofRise: number;
  /** Barrel vaults: how many across the width. */
  vaultCount?: number;
  /** Vault squash factor (height / radius) — 0.58 for the big shed roofs. */
  vaultK?: number;
  roofColor?: string;
}

export interface BuildingSpec {
  id: string;
  name: string;
  /** Centre of the footprint in site coordinates. */
  pos: Vec2;
  /** Rotation of the footprint about Y, degrees (0 = axes aligned with the site frame). */
  rotDeg: number;
  /** Footprint size: length along local X, depth along local Z. */
  length: number;
  width: number;
  levels: LevelSpec[];
  /**
   * Outline of a shaped building (L, T, U, H ...): a rectilinear polygon in building-centred metres. Absent = plain
   * rectangle of `length` × `width`. Shaped buildings get flat roofs and per-edge walls (see wallOpenings).
   */
  footprint?: Vec2[];
  color?: string;
  floorColor?: string;
  /** Greenhouse-style thin steel frame instead of masonry walls (walls ignored). */
  frame?: 'greenhouse';
  /** A greenhouse without its glass: only the steel skeleton is left (default: glazed, with a torn stretch). */
  glass?: boolean;
  /** Optional measured greenhouse rib pitch in metres; absent keeps the original evenly spaced frame. */
  ribSpacing?: number;
  /** Optional frame profile; absent keeps the original ellipse. */
  archShape?: 'parabola';
  /** How ruined it is, 0 (intact, the default) to 1 (a shell): broken walls, no roof from 0.35 (see core/ruin.ts). */
  ruin?: number;
  /** A different ruin level for some walls (building-local sides, as in `LevelSpec.sides`), 0..1: one fallen facade. */
  ruinWalls?: Partial<Record<'n' | 's' | 'e' | 'w', number>>;
  /** An open shell: no roof and no upper floors left, whatever `ruin` says about the walls. */
  roofless?: boolean;
  /** Battlements (merlons) along the top of the walls. */
  crenels?: boolean;
  /**
   * Structures that belong to the building (a roof ladder, a chimney on it): in its own frame (x, z from its centre,
   * `rotDeg` added to the building's), so they move, turn and go with it and show in its inspector preview.
   */
  fixtures?: StructureSpec[];
  /** A basement under the ground floor, `height` metres deep inside (see core/underground.ts basementVolume). */
  basement?: {
    height: number;
    outline?: Vec2[];
    wallEdges?: boolean[];
    sides?: Partial<Record<'n' | 's' | 'e' | 'w', boolean>>;
    partitions?: [Vec2, Vec2][];
    doors?: LevelSpec['doors'];
    wallOpenings?: WallOpening[];
    columns?: ColumnSpec[];
    voids?: VoidSpec[];
    /** Holes through the basement (drawn, ground kept) and further perimeters (not drawn yet); F-002, core/basement-rings.ts. */
    courtyards?: BasementRing[];
    pieces?: BasementRing[];
  };
  /** Placed from a library block. */
  block?: BlockRef;
  /** Its name came from the map data (a shop, a hospital): a copy shared without its place drops it. */
  nameFromMap?: true;
}

export interface TreeSpec {
  x: number;
  z: number;
  h: number;
  r: number;
  kind: 'd' | 'c';
  /** Placed from a library block. */
  block?: BlockRef;
}

export interface PadSpec {
  x: number;
  z: number;
  w: number;
  d: number;
  /** Rotation about Y in degrees (roads along a map bearing); default 0. */
  rotDeg?: number;
  color?: string;
}

export type RoadKind = 'road' | 'track' | 'path' | 'rail';
export type SurfaceKind = 'grass' | 'asphalt' | 'concrete' | 'gravel' | 'dirt' | 'sand' | 'rubble';

/** A road, track, path or railway: a centre line laid on the ground, `width` metres wide (it levels the ground across). */
export interface RoadSpec {
  pts: Vec2[];
  width: number;
  kind: RoadKind;
  surface?: SurfaceKind;
}

/** What the ground is made of inside an outline (drives its colour; visual only). */
export interface SurfaceSpec {
  pts: Vec2[];
  kind: SurfaceKind;
}

/** A pond, canal or basin: the ground inside is dug `depth` metres below the water, the water sits just below the lowest bank. */
export interface WaterSpec {
  pts: Vec2[];
  depth: number;
  /** Water level relative to the lowest bank, metres (default -0.3). */
  level?: number;
}

/**
 * Something under the ground: a tunnel, culvert, underpass, bunker or basement. A prism: an outline on the plan, an inside
 * floor and ceiling height, and a wall / slab thickness. The terrain is cut wherever it passes through the inside, so
 * the openings (portals) appear by themselves where the ground is between the floor and the ceiling.
 */
export interface UndergroundSpec {
  id: string;
  name: string;
  outline: Vec2[];
  floor: number;
  ceiling: number;
  shape: 'box' | 'pipe' | 'vault';
  wall: number;
  /** Water in the bottom (culverts), metres; 0 / absent = dry. */
  water?: number;
  /** Runtime-only holes in a generated basement floor, in site coordinates. */
  floorHoles?: Vec2[][];
  /** Runtime-only basement courtyards: outside the volume (the ground is kept, nothing is cut), in site coordinates. */
  holes?: Vec2[][];
  /** Runtime-only openings in a box room ceiling, in site coordinates. */
  ceilingHoles?: Vec2[][];
}

/** A rectangular map area: centre and half extents (metres) east-west / north-south. */
export interface ZoneSpec {
  lat: number;
  lon: number;
  halfE: number;
  halfN: number;
  /** The frame was turned this many degrees (clockwise): only what lies inside the turned rectangle is used. */
  rotDeg?: number;
}

export interface SiteSpec {
  /** How the pilot aligned the logged paths with this site (pins, compass): kept with the bando so Save / edits do not undo it. */
  calibration?: { rot: number; dx: number; dz: number; reference?: { lat: number; lon: number } };
  /** Free-standing walls / fences. */
  walls?: WallSpec[];
  /** Towers and bridges. */
  structures?: StructureSpec[];
  version: 1;
  id: string;
  name: string;
  createdAt: number;
  /** Geographic centre of the model (drives the map background, geocoding and GPS calibration). */
  origin: { lat: number; lon: number };
  /** Heading of the model's +X axis, degrees clockwise from true north (set by "Point north" or the map alignment). */
  bearingDeg: number;
  /** The map zone the model was generated from (centre + half extents in metres, east/north), so it can be re-edited. */
  zone?: ZoneSpec;
  /** A bando shared without its place ('hidden'); absent = the exact place. Copies, duplicates and exports keep it. */
  privacy?: 'hidden';
  /** Copied from an example: which one (its file) and its release then; the Bandos list says when a newer one is out. */
  derivedFrom?: { example: string; release: number };
  /** When several map areas were combined: each of them (`zone` then covers them all); `fillGaps` kept what lies between. */
  areas?: ZoneSpec[];
  fillGaps?: boolean;
  /** Overall multiplier applied to every dimension when generating (kept so regeneration is reproducible). */
  genScale: number;
  groundColor: string;
  buildings: BuildingSpec[];
  pads: PadSpec[];
  trees: TreeSpec[];
  /** Deterministic seed of the tree scatter. */
  seed: number;
  /** Radius of the grass plane around the site. */
  extent: number;
  /** Take-off pad position in site metres (scaled with the model). */
  droneStart: Vec2;
  /** The take-off pad stands on a floor of a building (`level` = its index) or on its flat roof (`level` = levels.length) instead of the ground. Absent = the ground (older bandos). */
  takeoffOn?: { building: string; level: number };
  /** Roads, tracks, paths and railways laid on the ground (older bandos have their roads as rotated `pads`). */
  roads?: RoadSpec[];
  /** Ground materials (grass, asphalt, gravel ...) inside outlines. */
  surfaces?: SurfaceSpec[];
  /** Ponds, canals, basins. */
  waters?: WaterSpec[];
  /** Tunnels, culverts, bunkers, basements. */
  underground?: UndergroundSpec[];
  /** Ground shape (real elevation + the pilot's strokes). Absent = flat ground at y = 0. */
  terrain?: TerrainSpec;
  /** Two landmarks used to fit logged GPS paths onto the model (model corners ↔ real corners). */
  calibCorners: { p1: { x: number; z: number }; p2: { x: number; z: number } };
  /** The same two landmarks as real coordinates, so calibration survives loading a stored site. */
  geoCorners?: { p1: { lat: number; lon: number }; p2: { lat: number; lon: number } };
}

/** Rectangular room inside a building, building-local metres (before rotation). */
export interface RoomRect {
  x0: number;
  z0: number;
  x1: number;
  z1: number;
}

export const ROOM_TOL = 1.2;

/** Rooms a vertical slice at local coordinate `v` passes through (used by the indoor x-ray). */
export function roomsAt(b: BuildingSpec, level: number, v: number): RoomRect[] {
  const l = b.levels[level];
  if (!l) return [];
  const out: RoomRect[] = [];
  const add = (r: RoomRect): void => {
    if (r.x1 - r.x0 > ROOM_TOL && r.z1 - r.z0 > ROOM_TOL) out.push(r);
  };
  // cut every partition pair plus the outer shell
  const xs = [0, b.length, ...l.partitions.flatMap(([a, c]) => [a.x, c.x])].sort((p, q) => p - q);
  for (let i = 0; i < xs.length - 1; i++) {
    if (xs[i] === xs[i + 1]) continue;
    for (const seg of l.partitions) {
      const [a, c] = seg;
      const vertical = Math.abs(a.x - c.x) < 0.01;
      const lo = Math.min(a.z, c.z),
        hi = Math.max(a.z, c.z);
      if (vertical && a.x >= xs[i] - 0.01 && a.x <= xs[i + 1] + 0.01 && lo <= v && hi >= v) {
        // split this strip at the crossing horizontal walls
        const cuts = l.partitions
          .filter(
            ([p, q]) =>
              Math.abs(p.z - q.z) < 0.01 &&
              p.z > lo + 0.01 &&
              p.z < hi - 0.01 &&
              Math.min(p.x, q.x) <= xs[i + 1] &&
              Math.max(p.x, q.x) >= xs[i],
          )
          .map(([p]) => p.z)
          .sort((p, q) => p - q);
        let prev = lo;
        for (const cu of [...cuts, hi]) {
          add({ x0: xs[i], z0: prev, x1: xs[i + 1], z1: cu });
          prev = cu;
        }
      }
    }
  }
  return out;
}

// ---- generation from a location (Google Maps click / geocoded address) -------------------------------

export interface LocationInfo {
  label: string;
  lat: number;
  lon: number;
  /** Best guess of the dominant building footprint, metres (from OSM data when available). */
  footprintLength?: number;
  footprintWidth?: number;
  /** Orientation of that footprint, degrees clockwise from north. */
  footprintHeading?: number;
}

/** Park-Miller generator: the tree layout depends on its exact sequence, so it is part of the spec definition. */
export function createRandom(seed = 7): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

export function uid(prefix = 'site'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

/** The start marker (where the drone takes off when no pad is under it): its side in metres and colour, in 2D and 3D. */
export const START_MARKER = { size: 4, color: '#e8c65a' } as const;

/**
 * The take-off pad: the last pad with the drone's start on it (inside its turned rectangle, half a metre of slack), or
 * -1 when the drone starts off every pad; then the start marker alone is the take-off spot. Not simply the last pad:
 * in several examples the last pad is a slab far from the start (F-021).
 */
export function takeoffPadIndex(s: Pick<SiteSpec, 'pads' | 'droneStart'>): number {
  const { x, z } = s.droneStart;
  for (let i = s.pads.length - 1; i >= 0; i--) {
    const p = s.pads[i]!,
      a = ((p.rotDeg ?? 0) * Math.PI) / 180;
    const u = (x - p.x) * Math.cos(a) + (z - p.z) * Math.sin(a),
      v = -(x - p.x) * Math.sin(a) + (z - p.z) * Math.cos(a);
    if (Math.abs(u) <= p.w / 2 + 0.5 && Math.abs(v) <= p.d / 2 + 0.5) return i;
  }
  return -1;
}

/**
 * Move the take-off spot to `to`: the drone's start and, when it stands on one, the take-off pad with it (keeping its
 * offset from the start). One mutation for `SiteEditor.commitSite` or a gesture.
 */
export function moveTakeoff(s: SiteSpec, to: Vec2): void {
  const pad = s.pads[takeoffPadIndex(s)];
  if (pad) {
    pad.x += to.x - s.droneStart.x;
    pad.z += to.z - s.droneStart.z;
  }
  s.droneStart = { x: to.x, z: to.z };
}

/**
 * A blank canvas at `origin`: no buildings, just a take-off pad on open ground. This is what the app starts with —
 * every model comes from generating a site from a real location (OSM data) or from the user's own edits.
 */
export function emptySpec(origin: { lat: number; lon: number } = { lat: 0, lon: 0 }, name = 'Empty site'): SiteSpec {
  return {
    version: 1,
    id: uid(),
    name,
    createdAt: Date.now(),
    origin: { lat: origin.lat, lon: origin.lon },
    bearingDeg: 0,
    genScale: 1,
    groundColor: '#789b52',
    buildings: [],
    pads: [{ x: -14, z: 0, w: 12, d: 12, color: '#a9aaa0' }],
    trees: [],
    seed: 7,
    extent: 220,
    droneStart: { x: -14, z: 0 },
    calibCorners: { p1: { x: -60, z: -60 }, p2: { x: 60, z: 60 } },
  };
}

/** Keep only the fields we understand (localStorage content may be old or corrupt). */
const cleanStructures = (list: readonly StructureSpec[]): StructureSpec[] =>
  list
    .filter((x) => x && typeof x.kind === 'string')
    .map((x) => (x.kind === 'shapes' ? { ...x, shapes: sanitizeShapes(x.shapes) } : x));

/** A building's fixtures in site coordinates (their frame turned and moved with the building). */
export function fixturesInSite(b: BuildingSpec): StructureSpec[] {
  const a = (b.rotDeg * Math.PI) / 180,
    c = Math.cos(a),
    s = Math.sin(a);
  return (b.fixtures ?? []).map((f) => ({
    ...f,
    x: b.pos.x + f.x * c - f.z * s,
    z: b.pos.z + f.x * s + f.z * c,
    rotDeg: (((f.rotDeg + b.rotDeg) % 360) + 360) % 360,
  }));
}

function cleanBasement(raw: BuildingSpec['basement']): BuildingSpec['basement'] {
  if (!raw || !Number.isFinite(raw.height)) return undefined;
  const point = (p: Vec2): boolean =>
    !!p &&
    Number.isFinite(p.x) &&
    Number.isFinite(p.z) &&
    Math.abs(p.x) <= BASEMENT_COORD_LIMIT &&
    Math.abs(p.z) <= BASEMENT_COORD_LIMIT;
  const outline =
    Array.isArray(raw.outline) && raw.outline.every(point) && validOutline(raw.outline)
      ? raw.outline.map((p) => ({ x: p.x, z: p.z }))
      : undefined;
  const wallEdges =
    outline &&
    Array.isArray(raw.wallEdges) &&
    raw.wallEdges.length === outline.length &&
    raw.wallEdges.every((v) => typeof v === 'boolean')
      ? [...raw.wallEdges]
      : undefined;
  const sides = raw.sides
    ? Object.fromEntries((['n', 's', 'e', 'w'] as const).map((k) => [k, raw.sides?.[k] !== false]))
    : undefined;
  const partitions = Array.isArray(raw.partitions)
    ? raw.partitions
        .filter((w) => Array.isArray(w) && w.length === 2 && w.every(point))
        .slice(0, 100)
        .map(
          ([a, b]) =>
            [
              { x: a.x, z: a.z },
              { x: b.x, z: b.z },
            ] as [Vec2, Vec2],
        )
    : undefined;
  const validOpening = (o: OpeningSpec): boolean =>
    !!o &&
    (o.kind === 'door' || o.kind === 'window') &&
    Number.isFinite(o.c) &&
    Number.isFinite(o.w) &&
    Number.isFinite(o.h) &&
    o.w > 0 &&
    o.h > 0 &&
    (o.sill === undefined || Number.isFinite(o.sill));
  const doors: LevelSpec['doors'] = {};
  for (const k of ['n', 's', 'e', 'w'] as const) {
    const list = raw.doors?.[k];
    if (Array.isArray(list))
      doors[k] = list
        .filter(validOpening)
        .slice(0, 100)
        .map((o) => ({ ...o }));
  }
  const wallOpenings = Array.isArray(raw.wallOpenings)
    ? raw.wallOpenings
        .filter(
          (o) =>
            !!o &&
            point(o) &&
            (o.kind === 'door' || o.kind === 'window') &&
            Number.isFinite(o.w) &&
            o.w > 0 &&
            Number.isFinite(o.h) &&
            o.h > 0 &&
            (o.sill === undefined || Number.isFinite(o.sill)),
        )
        .slice(0, 100)
        .map((o) => ({ ...o }))
    : undefined;
  const columns = Array.isArray(raw.columns)
    ? raw.columns
        .filter((c) => !!c && point(c) && Number.isFinite(c.size) && c.size > 0 && c.size <= 50)
        .slice(0, 500)
        .map((c) => ({ ...c }))
    : undefined;
  const voids = Array.isArray(raw.voids)
    ? raw.voids
        .filter(
          (v) =>
            !!v &&
            [v.x0, v.z0, v.x1, v.z1].every((n) => Number.isFinite(n) && Math.abs(n) <= BASEMENT_COORD_LIMIT) &&
            v.x1 > v.x0 &&
            v.z1 > v.z0,
        )
        .slice(0, 100)
        .map((v) => ({ ...v, water: false }))
    : undefined;
  const courtyards = cleanRings(raw.courtyards, MAX_COURTYARDS),
    pieces = cleanRings(raw.pieces, MAX_PIECES);
  return {
    height: Math.min(12, Math.max(2, raw.height)),
    ...(outline ? { outline } : {}),
    ...(wallEdges ? { wallEdges } : {}),
    ...(sides ? { sides } : {}),
    ...(partitions ? { partitions } : {}),
    ...(Object.keys(doors).length ? { doors } : {}),
    ...(wallOpenings ? { wallOpenings } : {}),
    ...(columns ? { columns } : {}),
    ...(voids ? { voids } : {}),
    ...(courtyards ? { courtyards } : {}),
    ...(pieces ? { pieces } : {}),
  };
}

const isObject = (v: unknown): boolean => !!v && typeof v === 'object';
const isPoint = (p: Vec2): boolean => isObject(p) && Number.isFinite(p.x) && Number.isFinite(p.z);

/** Inner walls of a floor: only pairs of points stay; anything else in the file is dropped. */
function cleanPartitions(raw: unknown): [Vec2, Vec2][] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((w) => Array.isArray(w) && w.length === 2 && isPoint(w[0]) && isPoint(w[1]))
    .map(([a, b]) => [{ ...a }, { ...b }] as [Vec2, Vec2]);
}

export function sanitizeSpec(raw: unknown): SiteSpec | null {
  if (!raw || typeof raw !== 'object') return null;
  const s = raw as Partial<SiteSpec>;
  if (typeof s.id !== 'string' || !Array.isArray(s.buildings) || !s.origin || typeof s.origin.lat !== 'number')
    return null;
  const pads = Array.isArray(s.pads)
    ? (s.pads as PadSpec[]).filter((p) => isObject(p) && [p.x, p.z, p.w, p.d].every(Number.isFinite))
    : [];
  return {
    version: 1,
    id: s.id,
    name: typeof s.name === 'string' ? s.name : 'Site',
    createdAt: typeof s.createdAt === 'number' ? s.createdAt : Date.now(),
    origin: { lat: s.origin.lat, lon: typeof s.origin.lon === 'number' ? s.origin.lon : 0 },
    calibration:
      s.calibration &&
      [s.calibration.rot, s.calibration.dx, s.calibration.dz].every((v) => typeof v === 'number' && isFinite(v))
        ? {
            rot: s.calibration.rot,
            dx: s.calibration.dx,
            dz: s.calibration.dz,
            ...(s.calibration.reference &&
            Number.isFinite(s.calibration.reference.lat) &&
            Number.isFinite(s.calibration.reference.lon) &&
            Math.abs(s.calibration.reference.lat) <= 90 &&
            Math.abs(s.calibration.reference.lon) <= 180
              ? { reference: { lat: s.calibration.reference.lat, lon: s.calibration.reference.lon } }
              : {}),
          }
        : undefined,
    zone:
      s.zone && [s.zone.lat, s.zone.lon, s.zone.halfE, s.zone.halfN].every((v) => typeof v === 'number' && isFinite(v))
        ? {
            lat: s.zone.lat,
            lon: s.zone.lon,
            halfE: s.zone.halfE,
            halfN: s.zone.halfN,
            ...(typeof s.zone.rotDeg === 'number' && isFinite(s.zone.rotDeg) && s.zone.rotDeg
              ? { rotDeg: s.zone.rotDeg }
              : {}),
          }
        : undefined,
    areas: Array.isArray(s.areas)
      ? s.areas
          .filter((a) => a && [a.lat, a.lon, a.halfE, a.halfN].every((v) => typeof v === 'number' && isFinite(v)))
          .slice(0, 12)
          .map((a) => ({
            lat: a.lat,
            lon: a.lon,
            halfE: a.halfE,
            halfN: a.halfN,
            ...(typeof a.rotDeg === 'number' && isFinite(a.rotDeg) && a.rotDeg ? { rotDeg: a.rotDeg } : {}),
          }))
      : undefined,
    fillGaps: typeof s.fillGaps === 'boolean' ? s.fillGaps : undefined,
    // 'rounded' (place ~1 km) is no longer offered: files saved with it open as hidden
    privacy: (s.privacy as string) === 'hidden' || (s.privacy as string) === 'rounded' ? 'hidden' : undefined,
    derivedFrom: sanitizeDerived(s.derivedFrom),
    bearingDeg: typeof s.bearingDeg === 'number' ? s.bearingDeg : 0,
    genScale: typeof s.genScale === 'number' ? s.genScale : 1,
    groundColor: typeof s.groundColor === 'string' ? s.groundColor : '#789b52',
    buildings: (
      s.buildings.filter(
        (b) =>
          b &&
          typeof b.length === 'number' &&
          Array.isArray(b.levels) &&
          b.levels.length > 0 &&
          b.levels.every(isObject),
      ) as BuildingSpec[]
    ).map((b) => {
      const { basement, ...rest } = b;
      const clean = cleanBasement(basement);
      const valid = clean && keepValidRings({ ...rest, basement: clean } as BuildingSpec);
      const kept = valid && migrateCompassDoors({ ...rest, basement: valid } as BuildingSpec);
      return {
        ...rest,
        levels: rest.levels.map((l) => ({ ...l, partitions: cleanPartitions(l.partitions) })),
        ...(kept ? { basement: kept } : {}),
        ...(Array.isArray(b.fixtures) ? { fixtures: cleanStructures(b.fixtures) } : {}),
      };
    }),
    pads,
    walls: Array.isArray(s.walls)
      ? (s.walls as WallSpec[]).filter(
          (w) => isObject(w) && isPoint(w.a) && isPoint(w.b) && Number.isFinite(w.height) && Number.isFinite(w.thick),
        )
      : [],
    // a 'shapes' structure carries primitives from files or AI output: they are checked and capped like the rest
    structures: Array.isArray(s.structures) ? cleanStructures(s.structures as StructureSpec[]) : [],
    trees: Array.isArray(s.trees) ? (s.trees as TreeSpec[]) : [],
    seed: typeof s.seed === 'number' ? s.seed : 7,
    extent: typeof s.extent === 'number' ? s.extent : 500,
    droneStart: s.droneStart && typeof s.droneStart.x === 'number' ? s.droneStart : { x: 0, z: 0 },
    takeoffOn:
      s.takeoffOn &&
      typeof s.takeoffOn.building === 'string' &&
      Number.isInteger(s.takeoffOn.level) &&
      s.takeoffOn.level > 0
        ? { building: s.takeoffOn.building, level: s.takeoffOn.level }
        : undefined,
    terrain: sanitizeTerrain(s.terrain),
    ...sanitizeLayers({ ...s, pads }),
    calibCorners: s.calibCorners ?? { p1: { x: -100, z: -100 }, p2: { x: 100, z: 100 } },
    geoCorners:
      s.geoCorners && typeof s.geoCorners.p1?.lat === 'number' && typeof s.geoCorners.p2?.lat === 'number'
        ? {
            p1: { lat: s.geoCorners.p1.lat, lon: s.geoCorners.p1.lon },
            p2: { lat: s.geoCorners.p2.lat, lon: s.geoCorners.p2.lon },
          }
        : undefined,
  };
}

/** Deep copy of a spec (the editor mutates a draft; commit replaces the active spec with a clone). */
export function cloneSpec(spec: SiteSpec): SiteSpec {
  return JSON.parse(JSON.stringify(spec)) as SiteSpec;
}

/** A spec's `derivedFrom`, checked (absent when it is not well formed). */
function sanitizeDerived(raw: unknown): SiteSpec['derivedFrom'] {
  const d = raw as { example?: unknown; release?: unknown } | null | undefined;
  if (!d || typeof d.example !== 'string' || !/^bandos\/[a-z0-9-]{1,64}\.json$/.test(d.example)) return undefined;
  return {
    example: d.example,
    release: typeof d.release === 'number' && isFinite(d.release) ? Math.max(1, Math.round(d.release)) : 1,
  };
}
