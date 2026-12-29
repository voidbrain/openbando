import * as THREE from 'three';
import { FLUSH_INSET } from '../core/flush-walls';
import { Vec3 } from '../core/math3d';
import { emptySpec, type SiteSpec } from '../core/site-spec';
import { buildSiteFromSpec } from './site-model';
import { pickModel } from './site-pick';

describe('greenhouse glass toggle', () => {
  it('leaves only the steel skeleton with no glass or roof colliders when glass is false', () => {
    const mk = (glass?: boolean): SiteSpec => {
      const s = emptySpec({ lat: 45.4642, lon: 9.19 }, 'Greenhouse');
      s.extent = 60;
      s.pads = [];
      s.buildings = [
        {
          id: 'gh',
          name: 'Greenhouse',
          pos: { x: 0, z: 0 },
          rotDeg: 0,
          length: 20,
          width: 10,
          frame: 'greenhouse',
          ...(glass === undefined ? {} : { glass }),
          levels: [
            {
              baseY: 0,
              height: 3,
              sides: { n: false, s: false, e: false, w: false },
              doors: {},
              partitions: [],
              roof: 'vault',
              roofRise: 0,
              vaultK: 0.7,
            },
          ],
        },
      ];
      return s;
    };
    const countMeshes = (o: THREE.Object3D): number => {
      let n = 0;
      o.traverse((x) => {
        if (x instanceof THREE.Mesh) n++;
      });
      return n;
    };
    const glazed = buildSiteFromSpec(mk(true), { bare: true });
    const bare = buildSiteFromSpec(mk(false), { bare: true });
    // vault crown is 0 + 5 * 0.7 = 3.5 m; roof colliders span y in [2.0, 3.5] along glazed stretches
    expect(countMeshes(glazed.roof)).toBe(3);
    expect(glazed.collider.hit(new Vec3(0, 2.8, 0))).toBe(true);
    expect(glazed.collider.hit(new Vec3(9.2, 2.8, 0))).toBe(true);
    expect(countMeshes(bare.roof)).toBe(0);
    expect(countMeshes(bare.group)).toBeGreaterThan(2); // steel ribs remain
    expect(bare.collider.solids).toHaveLength(0);
    expect(bare.collider.hit(new Vec3(0, 2.8, 0))).toBe(false);
    expect(bare.collider.hit(new Vec3(9.2, 2.8, 0))).toBe(false);
  });
});

describe('fixtures and shared walls', () => {
  it('shows fixtures in bare preview, selects the building on click, turns with it and deletes with it', () => {
    const s = emptySpec({ lat: 45.4642, lon: 9.19 }, 'Fixtures');
    s.extent = 120;
    s.pads = [];
    s.buildings = [
      {
        id: 'hall',
        name: 'Hall',
        pos: { x: 100, z: 0 },
        rotDeg: 90,
        length: 10,
        width: 6,
        levels: [
          {
            baseY: 0,
            height: 4,
            sides: { n: true, s: true, e: true, w: true },
            doors: {},
            partitions: [],
            roof: 'flat',
            roofRise: 0,
          },
        ],
        fixtures: [
          {
            id: 'f1',
            kind: 'container',
            name: 'Roof box',
            x: 10,
            z: 0,
            rotDeg: 30,
            height: 3,
            size: 2,
            length: 4,
          },
        ],
      },
    ];
    const preview = buildSiteFromSpec(s, { bare: true });
    const fixtureObj = preview.group.children.find((o) => o.userData['fixture'] === 0);
    expect(fixtureObj).toBeTruthy();
    expect(fixtureObj!.position.x).toBeCloseTo(100, 3);
    expect(fixtureObj!.position.z).toBeCloseTo(10, 3);
    expect(fixtureObj!.rotation.y).toBeCloseTo((-120 * Math.PI) / 180, 4);
    expect(fixtureObj!.userData['pick']).toEqual({ kind: 'building', id: 'hall' });
    // clicking the fixture (outside the building body) selects the building
    const ray = new THREE.Raycaster(new THREE.Vector3(100, 20, 10), new THREE.Vector3(0, -1, 0));
    expect(pickModel(ray, preview, s)).toEqual({ kind: 'building', id: 'hall' });
    expect(preview.collider.hit(new Vec3(100, 1.5, 10))).toBe(true);
    // deleting the building removes its fixture mesh and collider too
    const removed = buildSiteFromSpec({ ...s, buildings: [] }, { bare: true });
    expect(removed.group.children.some((o) => o.userData['fixture'] !== undefined)).toBe(false);
    expect(removed.collider.hit(new Vec3(100, 1.5, 10))).toBe(false);
  });

  it('thins only the later building above-ground shared wall by FLUSH_INSET while sharing polygonOffset', () => {
    const s = emptySpec({ lat: 45.4642, lon: 9.19 }, 'Flush walls');
    s.extent = 60;
    s.pads = [];
    const level = {
      baseY: 0,
      height: 3,
      sides: { n: true, s: true, e: true, w: true },
      doors: {},
      partitions: [],
      roof: 'flat' as const,
      roofRise: 0,
    };
    s.buildings = [
      { id: 'house', name: 'House', pos: { x: 0, z: 0 }, rotDeg: 0, length: 10, width: 8, levels: [{ ...level }] },
      {
        id: 'shed',
        name: 'Shed',
        pos: { x: 8, z: 0 },
        rotDeg: 0,
        length: 6,
        width: 8,
        color: '#c8bfb0',
        levels: [{ ...level }],
        basement: { height: 3 },
      },
    ];
    const model = buildSiteFromSpec(s, { bare: true });
    const findWall = (kind: 'building' | 'basement', id: string, localX: number): THREE.Mesh | undefined => {
      let found: THREE.Mesh | undefined;
      model.group.traverse((o) => {
        if (!(o instanceof THREE.Mesh) || !(o.geometry instanceof THREE.BoxGeometry)) return;
        const pick = o.parent?.userData['pick'] as { kind?: string; id?: string } | undefined;
        if (pick?.kind !== kind || pick.id !== id) return;
        if (o.geometry.parameters.depth === 8 && Math.abs(o.position.x - localX) < 0.01) found = o;
      });
      return found;
    };
    const houseEast = findWall('building', 'house', 5)!;
    const shedWest = findWall('building', 'shed', -3)!;
    const shedEast = findWall('building', 'shed', 3)!;
    const shedBasementWest = findWall('basement', 'shed', -3)!;
    expect((houseEast.geometry as THREE.BoxGeometry).parameters.width).toBeCloseTo(0.5, 5);
    expect((shedWest.geometry as THREE.BoxGeometry).parameters.width).toBeCloseTo(0.5 - 2 * FLUSH_INSET, 5);
    expect((shedEast.geometry as THREE.BoxGeometry).parameters.width).toBeCloseTo(0.5, 5);
    expect((shedBasementWest.geometry as THREE.BoxGeometry).parameters.width).toBeCloseTo(0.5, 5);
    const houseMat = houseEast.material as THREE.MeshStandardMaterial;
    const shedMat = shedWest.material as THREE.MeshStandardMaterial;
    expect(shedMat.polygonOffset).toBe(houseMat.polygonOffset);
    expect(shedMat.polygonOffsetFactor).toBe(houseMat.polygonOffsetFactor);
    expect(shedMat.polygonOffsetUnits).toBe(houseMat.polygonOffsetUnits);
  });
});
