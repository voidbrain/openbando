import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import published from '../../../public/library/catalog.json';
import { placeBlock } from '../core/blocks';
import { sanitizeCatalog } from '../core/catalog';
import { FENCE_MATERIALS, newFence } from '../core/fences';
import { Vec3 } from '../core/math3d';
import { emptySpec, type BuildingSpec, type SiteSpec, type StructureKind, type StructureSpec } from '../core/site-spec';
import { buildSiteFromSpec, type SiteModel } from './site-model';
import { STRUCTURE_DEFAULTS } from './structures';

const STRUCTURE_KINDS = Object.keys(STRUCTURE_DEFAULTS) as StructureKind[];

const slopedTerrain = () => ({
  cell: 2,
  half: { e: 140, n: 140 },
  strokes: [{ op: 'raise' as const, pts: [{ x: 0, z: 0 }], radius: 130, strength: 8, falloff: 'linear' as const }],
});

const baseSite = (sloped: boolean): SiteSpec => {
  const s = emptySpec({ lat: 45.4642, lon: 9.19 }, 'Builders contract');
  s.extent = 120;
  s.pads = [];
  s.trees = [];
  if (sloped) s.terrain = slopedTerrain();
  return s;
};

const makeStructure = (kind: StructureKind, y = 0): StructureSpec => {
  const d = STRUCTURE_DEFAULTS[kind];
  return {
    id: `st-${kind}`,
    kind,
    name: d.name,
    x: 0,
    z: 0,
    rotDeg: 30,
    ...(y ? { y } : {}),
    height: d.height,
    size: d.size,
    ...(d.length ? { length: d.length } : {}),
    ...(kind === 'shapes'
      ? { shapes: [{ prim: 'box' as const, at: { x: 0, y: 1, z: 0 }, size: { x: 2, y: 2, z: 2 }, color: '#888888' }] }
      : {}),
  };
};

function pickedMeshes(model: SiteModel, kinds: readonly string[]): THREE.Mesh[] {
  const out: THREE.Mesh[] = [];
  model.group.updateMatrixWorld(true);
  model.group.traverse((o) => {
    if (!(o instanceof THREE.Mesh) || !o.visible) return;
    for (let p: THREE.Object3D | null = o; p; p = p.parent) {
      const pick = p.userData['pick'] as { kind?: string } | undefined;
      if (pick?.kind && kinds.includes(pick.kind)) {
        out.push(o);
        return;
      }
    }
  });
  return out;
}

function meshYRange(meshes: readonly THREE.Mesh[]): { minY: number; maxY: number } {
  const box = new THREE.Box3();
  for (const m of meshes) box.expandByObject(m);
  return { minY: box.min.y, maxY: box.max.y };
}

function colliderYRange(model: SiteModel): { minY: number; maxY: number; count: number } {
  let minY = Infinity;
  let maxY = -Infinity;
  for (const b of model.collider.solids) {
    minY = Math.min(minY, b[2]);
    maxY = Math.max(maxY, b[3]);
  }
  for (const c of model.collider.trees) {
    minY = Math.min(minY, c[4] ?? 0);
    maxY = Math.max(maxY, c[3]);
  }
  return { minY, maxY, count: model.collider.solids.length + model.collider.trees.length };
}

function sampleSolidPoint(model: SiteModel): Vec3 {
  const b = model.collider.solids[0];
  if (b) return new Vec3((b[0] + b[1]) / 2, (b[2] + b[3]) / 2, (b[4] + b[5]) / 2);
  const c = model.collider.trees[0]!;
  return new Vec3(c[0], ((c[4] ?? 0) + c[3]) / 2, c[1]);
}

describe('geometry builders contract', () => {
  it('every wall builder, structure kind, fence material and block has colliders, picks, floor and slope lift', () => {
    // 1. Wall builders add level.baseY (rectangular, shaped rectilinear, non-rectilinear) and keep pick tags when merged.
    const upperLevel = {
      baseY: 4,
      height: 3,
      sides: { n: true, s: true, e: true, w: true },
      doors: { s: [{ kind: 'door' as const, c: 5, w: 2, h: 2, closed: true }] },
      partitions: [
        [
          { x: 2, z: 1 },
          { x: 8, z: 6 },
        ] as [{ x: number; z: number }, { x: number; z: number }],
      ],
      columns: [{ x: 3, z: 3, size: 0.5 }],
      roof: 'none' as const,
      roofRise: 0,
    };
    const wallCases: { name: string; building: BuildingSpec; probe: [number, number] }[] = [
      {
        name: 'rectangular walls',
        building: {
          id: 'rect',
          name: 'Rect',
          pos: { x: 0, z: 0 },
          rotDeg: 0,
          length: 10,
          width: 8,
          levels: [upperLevel],
        },
        probe: [0, -4],
      },
      {
        name: 'poly walls',
        building: {
          id: 'poly',
          name: 'Poly',
          pos: { x: 0, z: 0 },
          rotDeg: 0,
          length: 10,
          width: 8,
          footprint: [
            { x: -5, z: -4 },
            { x: 5, z: -4 },
            { x: 5, z: 0 },
            { x: 0, z: 0 },
            { x: 0, z: 4 },
            { x: -5, z: 4 },
          ],
          levels: [
            {
              ...upperLevel,
              doors: {},
              wallOpenings: [{ kind: 'window', x: 0, z: -4, w: 2, h: 1, sill: 1 }],
            },
          ],
        },
        probe: [-3, -4],
      },
      {
        name: 'diagonal walls',
        building: {
          id: 'diag',
          name: 'Diag',
          pos: { x: 0, z: 0 },
          rotDeg: 0,
          length: 10,
          width: 8,
          footprint: [
            { x: -5, z: -4 },
            { x: 5, z: -4 },
            { x: 3, z: 4 },
            { x: -5, z: 4 },
          ],
          levels: [{ ...upperLevel, doors: {} }],
        },
        probe: [4, 0],
      },
    ];
    for (const c of wallCases) {
      const s = baseSite(false);
      s.buildings = [c.building];
      const model = buildSiteFromSpec(s, { bare: true, merge: true });
      const meshes = pickedMeshes(model, ['building', 'column', 'wall']);
      expect(meshes.length, `${c.name}: pick-tagged meshes`).toBeGreaterThan(0);
      const meshY = meshYRange(meshes);
      expect(meshY.minY, `${c.name}: mesh starts at baseY`).toBeGreaterThanOrEqual(3.85);
      expect(meshY.maxY, `${c.name}: mesh reaches baseY + height`).toBeCloseTo(7, 2);
      const colY = colliderYRange(model);
      expect(colY.count, `${c.name}: has colliders`).toBeGreaterThan(0);
      expect(colY.minY, `${c.name}: collider minY >= baseY`).toBeGreaterThanOrEqual(3.99);
      expect(colY.maxY, `${c.name}: collider maxY = baseY + height`).toBeCloseTo(7, 2);
      expect(model.collider.hit(new Vec3(c.probe[0], 5.5, c.probe[1])), `${c.name}: solid on upper floor`).toBe(true);
      expect(model.collider.hit(new Vec3(c.probe[0], 1.5, c.probe[1])), `${c.name}: empty below baseY`).toBe(false);
    }

    // 2. Every StructureKind: collider, pick tag (including merged), raised floor (y = 4), and sloped ground lift.
    for (const kind of STRUCTURE_KINDS) {
      const flatSpec = baseSite(false);
      flatSpec.structures = [makeStructure(kind, 0)];
      const flat = buildSiteFromSpec(flatSpec, { bare: true, merge: true });
      const flatMeshes = pickedMeshes(flat, ['structure']);
      expect(flatMeshes.length, `${kind}: pick-tagged meshes`).toBeGreaterThan(0);
      const flatMeshY = meshYRange(flatMeshes);
      const flatColY = colliderYRange(flat);
      expect(flatColY.count, `${kind}: has collider`).toBeGreaterThan(0);
      const pt = sampleSolidPoint(flat);
      expect(flat.collider.hit(pt), `${kind}: collider hits sample point`).toBe(true);

      const raisedSpec = baseSite(false);
      raisedSpec.structures = [makeStructure(kind, 4)];
      const raised = buildSiteFromSpec(raisedSpec, { bare: true, merge: true });
      const raisedMeshY = meshYRange(pickedMeshes(raised, ['structure']));
      const raisedColY = colliderYRange(raised);
      expect(raisedMeshY.minY, `${kind}: mesh lifts by floor y`).toBeCloseTo(flatMeshY.minY + 4, 2);
      expect(raisedMeshY.maxY, `${kind}: mesh top lifts by floor y`).toBeCloseTo(flatMeshY.maxY + 4, 2);
      expect(raisedColY.minY, `${kind}: collider lifts by floor y`).toBeCloseTo(flatColY.minY + 4, 2);
      expect(raisedColY.maxY, `${kind}: collider top lifts by floor y`).toBeCloseTo(flatColY.maxY + 4, 2);
      expect(raised.collider.hit(new Vec3(pt.x, pt.y + 4, pt.z)), `${kind}: raised collider hits`).toBe(true);
      expect(raised.collider.hit(new Vec3(pt.x, flatColY.minY + 0.2, pt.z)), `${kind}: nothing below floor`).toBe(
        false,
      );

      const slopedSpec = baseSite(true);
      slopedSpec.structures = [makeStructure(kind, 0)];
      const sloped = buildSiteFromSpec(slopedSpec, { merge: true });
      const sy = sloped.ground.at(0, 0);
      expect(sy, `${kind}: sloped ground elevation`).toBeGreaterThan(7);
      const slopedMeshY = meshYRange(pickedMeshes(sloped, ['structure']));
      const slopedColY = colliderYRange(sloped);
      expect(slopedMeshY.minY, `${kind}: mesh lifts on slope`).toBeCloseTo(flatMeshY.minY + sy, 2);
      expect(slopedMeshY.maxY, `${kind}: mesh top lifts on slope`).toBeCloseTo(flatMeshY.maxY + sy, 2);
      expect(slopedColY.minY, `${kind}: collider lifts on slope`).toBeCloseTo(flatColY.minY + sy, 2);
      expect(slopedColY.maxY, `${kind}: collider top lifts on slope`).toBeCloseTo(flatColY.maxY + sy, 2);
      expect(sloped.collider.hit(new Vec3(pt.x, pt.y + sy, pt.z)), `${kind}: sloped collider hits`).toBe(true);
      expect(sloped.collider.hit(new Vec3(pt.x, flatColY.minY + 0.2, pt.z)), `${kind}: clear below slope`).toBe(false);
    }

    // 3. Every FenceMaterial: collider, pick tag (including merged), and follows sloped ground.
    for (const mat of FENCE_MATERIALS) {
      const fence = newFence({ x: 0, z: 0 }, { x: 10, z: 0 }, mat);
      const flatSpec = baseSite(false);
      flatSpec.walls = [fence];
      const flat = buildSiteFromSpec(flatSpec, { bare: true, merge: true });
      const flatMeshes = pickedMeshes(flat, ['fence']);
      expect(flatMeshes.length, `fence ${mat}: pick-tagged meshes`).toBeGreaterThan(0);
      const flatMeshY = meshYRange(flatMeshes);
      const flatColY = colliderYRange(flat);
      expect(flatColY.count, `fence ${mat}: has collider`).toBeGreaterThan(0);

      const slopedSpec = baseSite(true);
      slopedSpec.walls = [fence];
      const sloped = buildSiteFromSpec(slopedSpec, { merge: true });
      const gA = sloped.ground.at(0, 0);
      const gB = sloped.ground.at(10, 0);
      const minG = Math.min(gA, gB);
      const maxG = Math.max(gA, gB);
      expect(maxG - minG, `fence ${mat}: ground actually slopes`).toBeGreaterThan(0.5);
      const slopedMeshY = meshYRange(pickedMeshes(sloped, ['fence']));
      const slopedColY = colliderYRange(sloped);
      expect(slopedMeshY.minY, `fence ${mat}: mesh minY lifted`).toBeGreaterThanOrEqual(flatMeshY.minY + minG - 0.05);
      expect(slopedMeshY.minY, `fence ${mat}: mesh minY within slope`).toBeLessThanOrEqual(
        flatMeshY.minY + maxG + 0.05,
      );
      expect(slopedMeshY.maxY, `fence ${mat}: mesh maxY lifted`).toBeGreaterThanOrEqual(flatMeshY.maxY + minG - 0.05);
      expect(slopedMeshY.maxY, `fence ${mat}: mesh maxY within slope`).toBeLessThanOrEqual(
        flatMeshY.maxY + maxG + 0.05,
      );
      expect(slopedColY.minY, `fence ${mat}: collider minY lifted`).toBeGreaterThanOrEqual(flatColY.minY + minG - 0.05);
      expect(slopedColY.maxY, `fence ${mat}: collider maxY lifted`).toBeGreaterThanOrEqual(flatColY.maxY + minG - 0.05);
      expect(sloped.collider.hit(new Vec3(0, gA + 0.5, 0)), `fence ${mat}: solid on slope`).toBe(true);
      expect(sloped.collider.hit(new Vec3(0, 0.5, 0)), `fence ${mat}: clear below slope`).toBe(false);
    }

    // 4. Every non-pattern catalogue block: collider, pick tag (merged), and lifts onto sloped ground.
    const { blocks } = sanitizeCatalog(published);
    const placeable = blocks.filter((b) => b.kind !== 'pattern');
    expect(placeable.length).toBeGreaterThan(0);
    for (const block of placeable) {
      const flatSpec = baseSite(false);
      expect(placeBlock(flatSpec, block, {}, { x: 0, z: 0 }, 0).placed, `${block.id}: placed`).toBeGreaterThan(0);
      const flat = buildSiteFromSpec(flatSpec, { bare: true, merge: true });
      const flatMeshes = pickedMeshes(flat, ['building', 'structure', 'fence']);
      expect(flatMeshes.length, `${block.id}: pick-tagged meshes`).toBeGreaterThan(0);
      const flatMeshY = meshYRange(flatMeshes);
      const flatColY = colliderYRange(flat);
      expect(flatColY.count, `${block.id}: has collider`).toBeGreaterThan(0);

      const slopedSpec = baseSite(true);
      placeBlock(slopedSpec, block, {}, { x: 0, z: 0 }, 0);
      const sloped = buildSiteFromSpec(slopedSpec, { merge: true });
      const lifts: number[] = [
        ...slopedSpec.buildings.map((b) => sloped.ground.building.get(b.id) ?? 0),
        ...(slopedSpec.structures ?? []).map((st) => sloped.ground.at(st.x, st.z)),
        ...(slopedSpec.walls ?? []).flatMap((w) => [sloped.ground.at(w.a.x, w.a.z), sloped.ground.at(w.b.x, w.b.z)]),
      ];
      const minLift = Math.min(...lifts);
      const maxLift = Math.max(...lifts);
      expect(minLift, `${block.id}: lifted on sloped ground`).toBeGreaterThan(4);
      const slopedMeshY = meshYRange(pickedMeshes(sloped, ['building', 'structure', 'fence']));
      const slopedColY = colliderYRange(sloped);
      expect(slopedMeshY.minY, `${block.id}: mesh minY lifted`).toBeGreaterThanOrEqual(flatMeshY.minY + minLift - 0.1);
      expect(slopedMeshY.minY, `${block.id}: mesh minY within lifts`).toBeLessThanOrEqual(
        flatMeshY.minY + maxLift + 0.1,
      );
      expect(slopedMeshY.maxY, `${block.id}: mesh maxY lifted`).toBeGreaterThanOrEqual(flatMeshY.maxY + minLift - 0.1);
      expect(slopedMeshY.maxY, `${block.id}: mesh maxY within lifts`).toBeLessThanOrEqual(
        flatMeshY.maxY + maxLift + 0.1,
      );
      expect(slopedColY.minY, `${block.id}: collider minY lifted`).toBeGreaterThanOrEqual(
        flatColY.minY + minLift - 0.1,
      );
      expect(slopedColY.maxY, `${block.id}: collider maxY lifted`).toBeGreaterThanOrEqual(
        flatColY.maxY + minLift - 0.1,
      );
    }
  }, 30_000); // It builds everything there is: on a busy machine that takes more than the usual five seconds.
});
