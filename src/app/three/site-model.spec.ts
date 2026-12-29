import villetta from '../../../public/library/bandos/villetta-no-place.json';
import { meshHeightAt } from '../core/terrain';
import { sanitizeSpec } from '../core/site-spec';
import { expandShapes, shapeSolids } from '../core/shapes';
import * as THREE from 'three';
import { emptySpec, type BuildingSpec, type SiteSpec } from '../core/site-spec';
import { FLUSH_INSET } from '../core/flush-walls';
import { buildSiteFromSpec, buildUnderground } from './site-model';
import { pickModel } from './site-pick';
import { Vec3 } from '../core/math3d';

/** A small but complete site: ground 528 m wide (extent 240), two buildings, a few pads, a tower and a bridge. */
const spec = (): SiteSpec => {
  const s = emptySpec({ lat: 45.46, lon: 9.19 }, 'Test site');
  s.extent = 240;
  const level = {
    baseY: 0,
    height: 4,
    sides: { n: true, s: true, e: true, w: true },
    doors: {},
    partitions: [],
    roof: 'gable' as const,
    roofRise: 2,
  };
  s.buildings = [
    { id: 'a', name: 'A', pos: { x: 0, z: 0 }, rotDeg: 0, length: 40, width: 14, levels: [{ ...level }] },
    { id: 'b', name: 'B', pos: { x: 60, z: 20 }, rotDeg: 30, length: 18, width: 10, levels: [{ ...level }] },
  ];
  s.pads = [
    { x: 0, z: 30, w: 30, d: 8, color: '#555' },
    { x: 40, z: -30, w: 12, d: 12 },
    { x: -50, z: 10, w: 20, d: 20, rotDeg: 20 },
  ];
  s.structures = [
    { id: 't', kind: 'chimney', name: 'C', x: -30, z: -30, rotDeg: 0, height: 30, size: 1.8 },
    { id: 'br', kind: 'bridge', name: 'B', x: 20, z: 60, rotDeg: 0, height: 5, size: 7, length: 30 },
  ];
  return s;
};

/**
 * Regression: the meadow patches were once given a draw order BEFORE the ground, so the ground painted over all of them and
 * the terrain looked flat. The ground must come first, then the patches in creation order.
 */
describe('site model terrain', () => {
  const meshes = (): THREE.Mesh[] => {
    const out: THREE.Mesh[] = [];
    buildSiteFromSpec(spec()).group.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) out.push(o as THREE.Mesh);
    });
    return out;
  };

  it('has the 300 meadow patches of the original', () => {
    expect(meshes().filter((m) => m.geometry.type === 'CircleGeometry').length).toBe(300);
  });

  it('draws the ground before every patch, and the patches in creation order', () => {
    const all = meshes();
    const ground = all.find(
      (m) => m.geometry.type === 'BoxGeometry' && (m.geometry as THREE.BoxGeometry).parameters.width === 528,
    );
    const patches = all.filter((m) => m.geometry.type === 'CircleGeometry');
    expect(ground).toBeTruthy();
    for (const p of patches) expect(p.renderOrder).toBeGreaterThan(ground!.renderOrder);
    for (let i = 1; i < patches.length; i++)
      expect(patches[i]!.renderOrder).toBeGreaterThan(patches[i - 1]!.renderOrder);
  });

  it('patches ignore the depth buffer, so they can neither flicker nor show through concrete, and still receive shadows', () => {
    for (const m of meshes().filter((x) => x.geometry.type === 'CircleGeometry')) {
      const mat = m.material as THREE.MeshStandardMaterial;
      expect(mat.depthWrite).toBe(false);
      expect(mat.depthTest).toBe(false);
      expect(mat.polygonOffset).toBe(false); // polygon offset scales with the viewing slope and leaks patches over concrete at low angles
      expect(m.receiveShadow).toBe(true);
    }
  });

  it('draws every concrete / building mesh after every patch, so the patches are always covered', () => {
    const all = meshes();
    const lastPatch = Math.max(...all.filter((m) => m.geometry.type === 'CircleGeometry').map((m) => m.renderOrder));
    const others = all.filter(
      (m) =>
        m.geometry.type !== 'CircleGeometry' &&
        !(m.geometry.type === 'BoxGeometry' && (m.geometry as THREE.BoxGeometry).parameters.width === 528),
    );
    expect(others.length).toBeGreaterThan(20);
    for (const m of others) expect(m.renderOrder).toBeGreaterThan(lastPatch);
  });

  it('builds the same site every time (the tree layout comes from a fixed seed)', () => {
    const a = buildSiteFromSpec(spec()).trees;
    const b = buildSiteFromSpec(spec()).trees;
    expect(a.dec.length).toBe(b.dec.length);
    expect(a.dec[10]).toEqual(b.dec[10]);
  });
});

describe('open and closed doors and windows', () => {
  it('an open door is a hole you can fly through; a closed one is solid; a closed window is solid too', async () => {
    const { buildSiteFromSpec } = await import('./site-model');
    const { emptySpec } = await import('../core/site-spec');
    const { Vec3 } = await import('../core/math3d');
    const mkSpec = (closed: boolean, kind: 'door' | 'window'): ReturnType<typeof emptySpec> => {
      const s = emptySpec({ lat: 0, lon: 0 }, 't');
      s.buildings = [
        {
          id: 'b',
          name: 'B',
          pos: { x: 0, z: 0 },
          rotDeg: 0,
          length: 20,
          width: 10,
          levels: [
            {
              baseY: 0,
              height: 4,
              sides: { n: true, s: true, e: true, w: true },
              roof: 'flat',
              roofRise: 0,
              partitions: [],
              doors: { s: [{ kind, c: 10, w: 2, h: 2.2, closed: closed || undefined }] },
            },
          ],
        },
      ];
      return s;
    };
    const through = new Vec3(0, 1.0, 5); // in the south wall, at the door
    expect(buildSiteFromSpec(mkSpec(false, 'door'), { bare: true }).collider.hit(through)).toBe(false);
    expect(buildSiteFromSpec(mkSpec(true, 'door'), { bare: true }).collider.hit(through)).toBe(true);
    const win = new Vec3(0, 3.5, 5); // the default sill is 3 m, so 3.5 m is inside the window
    expect(buildSiteFromSpec(mkSpec(false, 'window'), { bare: true }).collider.hit(win)).toBe(false);
    expect(buildSiteFromSpec(mkSpec(true, 'window'), { bare: true }).collider.hit(win)).toBe(true);
  });
});

describe('outer walls', () => {
  it('each of the four walls covers its whole side, on a building that is not square', async () => {
    const { buildSiteFromSpec } = await import('./site-model');
    const { emptySpec } = await import('../core/site-spec');
    const s = emptySpec({ lat: 0, lon: 0 }, 't');
    s.buildings = [
      {
        id: 'b',
        name: 'B',
        pos: { x: 0, z: 0 },
        rotDeg: 0,
        length: 30,
        width: 12,
        levels: [
          {
            baseY: 0,
            height: 4,
            sides: { n: true, s: true, e: true, w: true },
            roof: 'flat',
            roofRise: 0,
            partitions: [],
            doors: { s: [{ kind: 'door', c: 15, w: 2, h: 2.2 }], w: [{ kind: 'door', c: 6, w: 2, h: 2.2 }] },
          },
        ],
      },
    ];
    const solids = buildSiteFromSpec(s, { bare: true }).collider.solids.filter(
      (b) => (b[2] === 0 && b[3] === 4) || (b[2] === 0 && Math.abs(b[3] - 4) < 0.01) || b[2] === 2.2,
    );
    const covered = (axis: 'x' | 'z', at: number): number => {
      const pieces = solids.filter((b) =>
        axis === 'x'
          ? b[4] < at + 0.3 && b[5] > at - 0.3 && b[1] - b[0] > b[5] - b[4]
          : b[0] < at + 0.3 && b[1] > at - 0.3 && b[5] - b[4] > b[1] - b[0],
      );
      return pieces.reduce((n, b) => n + (axis === 'x' ? b[1] - b[0] : b[5] - b[4]), 0);
    };
    expect(covered('x', -6)).toBeCloseTo(30, 1); // north: the whole length
    expect(covered('x', 6)).toBeGreaterThan(27); // south: whole length minus the 2 m door
    expect(covered('z', 15)).toBeCloseTo(12, 1); // east: the whole width
    expect(covered('z', -15)).toBeGreaterThan(9.5); // west: whole width minus the door
  });
});

describe('roofs sit on top of the walls', () => {
  it('a gambrel bends at its knee: steep below, shallow above, under a roof-high collider', async () => {
    const THREE = await import('three');
    const { buildSiteFromSpec, GAMBREL_KNEE } = await import('./site-model');
    const { emptySpec } = await import('../core/site-spec');
    const s = emptySpec({ lat: 0, lon: 0 }, 't');
    s.buildings = [
      {
        id: 'b',
        name: 'B',
        pos: { x: 0, z: 0 },
        rotDeg: 0,
        length: 20,
        width: 10,
        levels: [
          {
            baseY: 0,
            height: 4,
            sides: { n: true, s: true, e: true, w: true },
            roof: 'gambrel',
            roofRise: 4,
            partitions: [],
            doors: {},
          },
        ],
      },
    ];
    const model = buildSiteFromSpec(s, { bare: true });
    // the roof's outline across the ridge (z), at the knee height
    const pts: { y: number; z: number }[] = [];
    model.roof.updateMatrixWorld(true);
    model.roof.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      const pos = o.geometry.getAttribute('position'),
        v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld);
        pts.push({ y: v.y, z: v.z });
      }
    });
    const kneeY = 4 + 4 * GAMBREL_KNEE.rise,
      kneeZ = 5 - 5 * GAMBREL_KNEE.inset;
    expect(pts.some((p) => Math.abs(p.y - kneeY) < 0.01 && Math.abs(Math.abs(p.z) - kneeZ) < 0.01)).toBe(true);
    // steeper below the knee than above it
    const lower = (kneeY - 4) / (5.3 - kneeZ),
      upper = (8 - kneeY) / kneeZ;
    expect(lower).toBeGreaterThan(upper * 2);
    expect(model.collider.solids.some((b) => Math.abs(b[2] - 4) < 0.01 && Math.abs(b[3] - 8) < 0.01)).toBe(true);
  });

  it('a gable starts at the wall top and its apex is `rise` above it; a vault and a flat roof too', async () => {
    const THREE = await import('three');
    const { buildSiteFromSpec } = await import('./site-model');
    const { emptySpec } = await import('../core/site-spec');
    for (const [roof, up] of [
      ['gable', 3],
      ['gambrel', 3],
      ['vault', 5.8],
      ['flat', 0.3],
    ] as const) {
      const s = emptySpec({ lat: 0, lon: 0 }, 't');
      s.buildings = [
        {
          id: 'b',
          name: 'B',
          pos: { x: 0, z: 0 },
          rotDeg: 0,
          length: 20,
          width: 10,
          levels: [
            {
              baseY: 0,
              height: 4,
              sides: { n: true, s: true, e: true, w: true },
              roof,
              roofRise: 3,
              partitions: [],
              doors: {},
            },
          ],
        },
      ];
      const box = new THREE.Box3().setFromObject(buildSiteFromSpec(s, { bare: true }).roof);
      expect(box.min.y, `${roof} starts at the wall top`).toBeCloseTo(4, 1);
      expect(box.max.y - 4, `${roof} height above the walls`).toBeCloseTo(up, 1);
    }
  });

  it('every building, roof and structure carries a pick tag for the 3D editor', async () => {
    const { buildSiteFromSpec } = await import('./site-model');
    const { emptySpec } = await import('../core/site-spec');
    const s = emptySpec({ lat: 0, lon: 0 }, 't');
    s.buildings = [
      {
        id: 'b',
        name: 'B',
        pos: { x: 0, z: 0 },
        rotDeg: 0,
        length: 10,
        width: 8,
        levels: [
          {
            baseY: 0,
            height: 3,
            sides: { n: true, s: true, e: true, w: true },
            roof: 'gable',
            roofRise: 2,
            partitions: [],
            doors: {},
          },
        ],
      },
    ];
    s.structures = [{ id: 'st1', kind: 'chimney', name: 'C', x: 20, z: 0, rotDeg: 0, height: 20, size: 1.5 }];
    s.walls = [{ a: { x: -20, z: 0 }, b: { x: -10, z: 0 }, height: 2, thick: 0.3 }];
    const picks: string[] = [];
    buildSiteFromSpec(s, { bare: true }).group.traverse((o) => {
      const p = o.userData['pick'] as { kind: string } | undefined;
      if (p) picks.push(p.kind);
    });
    expect(picks.sort()).toEqual(['building', 'building', 'fence', 'structure']); // the walls group, the roof group, the fence, the chimney
  });
});

/** Regression: a wall with several openings put its pieces at the wrong lengths, so slabs stuck out past the building. */
describe('walls with several openings', () => {
  it('stay inside the building outline', () => {
    const s = emptySpec({ lat: 45, lon: 12 }, 'T');
    s.buildings = [
      {
        id: 'b',
        name: 'B',
        pos: { x: 0, z: 0 },
        rotDeg: 0,
        length: 30,
        width: 12,
        levels: [
          {
            baseY: 0,
            height: 5,
            sides: { n: true, s: true, e: true, w: true },
            doors: {
              n: [
                { kind: 'door', c: 5, w: 3, h: 4 },
                { kind: 'door', c: 15, w: 3, h: 4 },
                { kind: 'window', c: 25, w: 3, h: 1.5, sill: 1 },
              ],
            },
            partitions: [],
            roof: 'flat',
            roofRise: 0,
          },
        ],
      },
    ];
    s.trees = [];
    s.pads = [];
    const box = new THREE.Box3().setFromObject(buildSiteFromSpec(s, { bare: true }).group);
    expect(box.min.x).toBeGreaterThan(-15.6);
    expect(box.max.x).toBeLessThan(15.6);
    expect(box.min.z).toBeGreaterThan(-6.6);
    expect(box.max.z).toBeLessThan(6.6);
  });
});

describe('site model on a terrain', () => {
  const hilly = (): SiteSpec => {
    const s = spec();
    s.terrain = {
      cell: 1,
      half: { e: 120, n: 120 },
      strokes: [
        { op: 'hill', pts: [{ x: 60, z: 20 }], radius: 40, strength: 8 },
        { op: 'hill', pts: [{ x: -30, z: -30 }], radius: 20, strength: 5 },
      ],
    };
    s.walls = [{ a: { x: 40, z: -10 }, b: { x: 80, z: -10 }, height: 2, thick: 0.3 }];
    s.trees = [{ x: 70, z: 40, h: 8, r: 2, kind: 'd' }];
    return s;
  };

  it('a fence follows the slope: its top stays `height` above the ground all along, not level with the highest point', async () => {
    const { siteGround } = await import('../core/site-ground');
    const s = hilly();
    const m = buildSiteFromSpec(s);
    const ground = siteGround(s);
    let rise = 0;
    for (const x of [42, 50, 58, 66, 74]) {
      const g = ground.at(x, -10);
      rise = Math.max(rise, g - ground.at(42, -10));
      expect(m.collider.hit(new Vec3(x, g + 1.8, -10)), `inside at x ${x}`).toBe(true);
      expect(m.collider.hit(new Vec3(x, g + 2.6, -10)), `nothing over it at x ${x}`).toBe(false);
    }
    expect(rise).toBeGreaterThan(0.6); // the wall climbs more than the 0.6 m margin above: a level top would fail
  });

  it('a post-and-rail fence: posts and three planks along the ground, solid for the drone', async () => {
    const { siteGround } = await import('../core/site-ground');
    const s = hilly();
    s.walls = [{ a: { x: 40, z: -10 }, b: { x: 52, z: -10 }, height: 1.25, thick: 0.12, material: 'rail' }];
    const m = buildSiteFromSpec(s);
    const meshes: THREE.Mesh[] = [];
    m.group.traverse((o) => {
      if (o instanceof THREE.Mesh && (o.userData['pick'] as { kind?: string } | undefined)?.kind === 'fence')
        meshes.push(o);
    });
    expect(meshes.filter((x) => x.geometry instanceof THREE.BoxGeometry)).toHaveLength(6); // posts every 2.4 m, ends included
    expect(meshes.filter((x) => !(x.geometry instanceof THREE.BoxGeometry))).toHaveLength(3); // the planks
    const g = siteGround(s).at(46, -10);
    expect(m.collider.hit(new Vec3(46, g + 0.6, -10))).toBe(true);
  });

  it('builds one terrain mesh and keeps the flat ground for sites without terrain', () => {
    const flatSite = buildSiteFromSpec(spec());
    expect(flatSite.ground.grid).toBeNull();
    const m = buildSiteFromSpec(hilly());
    expect(m.ground.grid).not.toBeNull();
    let terrain = 0;
    m.group.traverse((o) => {
      if (
        o instanceof THREE.Mesh &&
        o.geometry.getAttribute('color') &&
        o.geometry.index &&
        o.geometry.index.count > 100_000
      )
        terrain++;
    });
    expect(terrain).toBe(1);
  });

  it('lifts buildings, structures, walls and trees onto the ground, colliders included', () => {
    const m = buildSiteFromSpec(hilly());
    const by = m.ground.building.get('b')!;
    expect(by).toBeGreaterThan(2);
    let building: THREE.Object3D | null = null;
    m.group.traverse((o) => {
      if ((o.userData['pick'] as { id?: string } | undefined)?.id === 'b' && o.parent === m.group) building = o;
    });
    expect((building as THREE.Object3D | null)?.position.y).toBeCloseTo(by);
    // the building's walls are solid above its pad, not at y = 0
    expect(m.collider.hit(new Vec3(60, by + 2, 20 - 5))).toBe(true);
    expect(m.collider.hit(new Vec3(60, 1, 20 - 5))).toBe(false);
    // chimney on its own hill: solid well above the old ground level
    const cy = m.ground.at(-30, -30);
    expect(m.collider.hit(new Vec3(-30, cy + 25, -30))).toBe(true);
    // tree: solid above its own ground, not below it
    const ty = m.ground.at(70, 40);
    expect(m.collider.hit(new Vec3(70, ty + 3, 40))).toBe(true);
    expect(m.collider.groundAt(70, 40)).toBeCloseTo(ty);
  });
});

describe('site model ground layers', () => {
  it('draws roads, surfaces and water, flat or on a terrain', () => {
    for (const withTerrain of [false, true]) {
      const s = spec();
      s.roads = [
        {
          pts: [
            { x: -80, z: 50 },
            { x: 0, z: 60 },
            { x: 80, z: 50 },
          ],
          width: 6,
          kind: 'road',
        },
      ];
      s.surfaces = [
        {
          pts: [
            { x: 70, z: -70 },
            { x: 100, z: -70 },
            { x: 100, z: -40 },
            { x: 70, z: -40 },
          ],
          kind: 'sand',
        },
      ];
      s.waters = [
        {
          pts: [
            { x: -100, z: -100 },
            { x: -70, z: -100 },
            { x: -70, z: -70 },
            { x: -100, z: -70 },
          ],
          depth: 2,
        },
      ];
      if (withTerrain) s.terrain = { cell: 1, half: { e: 120, n: 120 }, strokes: [] };
      const m = buildSiteFromSpec(s);
      let water = 0;
      m.group.traverse((o) => {
        if ((o.userData['pick'] as { kind?: string } | undefined)?.kind === 'water') water++;
      });
      expect(water).toBe(1);
      expect(m.collider.waterAt(-85, -85)).not.toBeNull();
      if (withTerrain) expect(m.ground.at(-85, -85)).toBeLessThan(m.collider.waterAt(-85, -85)!);
    }
  });
});

it('builds a raised greenhouse floor as a solid platform', () => {
  const s = emptySpec();
  s.extent = 20;
  s.pads = [];
  s.buildings = [
    {
      id: 'raised',
      name: 'Raised greenhouse',
      pos: { x: 0, z: 0 },
      rotDeg: 0,
      length: 10,
      width: 6,
      frame: 'greenhouse',
      glass: false,
      levels: [
        {
          baseY: 0.35,
          height: 3,
          sides: { n: true, s: true, e: true, w: true },
          doors: {},
          partitions: [],
          roof: 'vault',
          roofRise: 3,
          vaultK: 1,
        },
      ],
    },
  ];
  const model = buildSiteFromSpec(s);
  expect(model.collider.hit(new Vec3(0, 0.2, 0))).toBe(true);
  expect(model.collider.hit(new Vec3(0, 1, 0))).toBe(false);
  // a drone above the platform stands on it, clear of the solid (F-021)
  const rest = model.collider.groundAt(0, 0, 1);
  expect(rest).toBeGreaterThan(0.35);
  expect(model.collider.hit(new Vec3(0, rest, 0))).toBe(false);
  expect(model.collider.groundAt(12, 0, 1)).toBe(0);
});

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

describe('site model underground', () => {
  it('draws only the slab at the vault floor while retaining the arch above', () => {
    // Exercise the actual vault geometry without constructing an entire site and its meadow.
    const group = buildUnderground({
      id: 'vault',
      name: 'Vault',
      outline: [
        { x: -10, z: -4 },
        { x: 10, z: -4 },
        { x: 10, z: 4 },
        { x: -10, z: 4 },
      ],
      floor: 0,
      ceiling: 4.5,
      shape: 'vault',
      wall: 0.6,
    });
    group.updateMatrixWorld(true);
    const down = new THREE.Raycaster(new THREE.Vector3(2, 1, 0.5), new THREE.Vector3(0, -1, 0));
    const floor = down.intersectObject(group, true).filter((hit) => Math.abs(hit.point.y) < 0.001);
    expect(floor).toHaveLength(1);
    const up = new THREE.Raycaster(new THREE.Vector3(2, 1, 0.5), new THREE.Vector3(0, 1, 0));
    expect(up.intersectObject(group, true).length).toBeGreaterThan(0);
  });
  it('cuts the terrain at a tunnel mouth, builds its walls, and the drone floor inside is the tunnel floor', () => {
    const s = spec();
    s.buildings = [];
    s.structures = [];
    // The smaller grid still contains the complete hill and both tunnel ends.
    s.terrain = {
      cell: 1,
      half: { e: 55, n: 100 },
      strokes: [{ op: 'hill', pts: [{ x: 0, z: -60 }], radius: 35, strength: 10 }],
    };
    const outline = [
      { x: -45, z: -62 },
      { x: 45, z: -62 },
      { x: 45, z: -58 },
      { x: -45, z: -58 },
    ];
    const terrainArea = (model: ReturnType<typeof buildSiteFromSpec>): number => {
      let area = 0;
      model.group.traverse((o) => {
        if (!(o instanceof THREE.Mesh) || !o.geometry.getAttribute('color')) return;
        const g = o.geometry,
          p = g.getAttribute('position'),
          count = g.index?.count ?? p.count;
        for (let i = 0; i < count; i += 3) {
          const ids = [0, 1, 2].map((j) => (g.index ? g.index.getX(i + j) : i + j));
          const [a, b, c] = ids as [number, number, number];
          area +=
            Math.abs(
              (p.getX(b) - p.getX(a)) * (p.getZ(c) - p.getZ(a)) - (p.getZ(b) - p.getZ(a)) * (p.getX(c) - p.getX(a)),
            ) / 2;
        }
      });
      return area;
    };
    const before = terrainArea(buildSiteFromSpec(s));
    s.underground = [{ id: 'u', name: 'Tunnel', outline, floor: -0.5, ceiling: 3, shape: 'box', wall: 0.4 }];
    const m = buildSiteFromSpec(s);
    expect(terrainArea(m)).toBeLessThan(before); // the portals are holes in the ground
    let found = false;
    m.group.traverse((o) => {
      if ((o.userData['pick'] as { kind?: string } | undefined)?.kind === 'underground') found = true;
    });
    expect(found).toBe(true);
    expect(m.collider.groundAt(0, -60)).toBeGreaterThan(8); // on top of the hill
    expect(m.collider.groundAt(0, -60, 1)).toBeCloseTo(-0.5); // inside the tunnel
    expect(m.collider.hit(new Vec3(0.3, 1.5, -58))).toBe(true); // its wall
    expect(m.collider.hit(new Vec3(0.3, 1.5, -60))).toBe(false); // its inside
  });
});

describe('site model basements', () => {
  it('a basement cuts the ground under the building, has walls, and the drone inside stands on its floor', () => {
    const s = spec();
    s.structures = [];
    s.terrain = { cell: 1, half: { e: 120, n: 120 }, strokes: [] };
    s.buildings = [s.buildings[0]!];
    s.buildings[0]!.basement = { height: 3 };
    const m = buildSiteFromSpec(s);
    expect(m.ground.cut?.some((v) => v === 1)).toBe(true);
    expect(m.collider.groundAt(0, 0, -1)).toBeCloseTo(-3); // inside the basement
    expect(m.collider.groundAt(60, 60, -1)).toBeCloseTo(0); // outside: the terrain
    expect(m.collider.hit(new Vec3(19.9, -1.5, 0))).toBe(true); // its east wall (the building is 40 long)
    expect(m.collider.hit(new Vec3(0, -1.5, 0))).toBe(false); // its inside
  });
});

describe('ruined buildings', () => {
  it('a ruin loses its roof and part of its walls; the same building crumbles the same way', () => {
    const count = (ruin?: number): { roofs: number; solids: number } => {
      const s = spec();
      s.structures = [];
      s.buildings = [
        {
          ...s.buildings[0]!,
          levels: [s.buildings[0]!.levels[0]!, { ...s.buildings[0]!.levels[0]!, baseY: 4 }],
          ...(ruin ? { ruin } : {}),
        },
      ];
      const m = buildSiteFromSpec(s);
      let roofs = 0;
      m.roof.traverse((o) => {
        if (o instanceof THREE.Mesh) roofs++;
      });
      return { roofs, solids: m.collider.solids.length };
    };
    const intact = count(),
      ruined = count(0.7);
    expect(intact.roofs).toBeGreaterThan(0);
    expect(ruined.roofs).toBe(0);
    expect(ruined.solids).toBeGreaterThan(intact.solids); // the walls are in pieces now
    expect(count(0.7)).toEqual(ruined);
  });
});

describe('building colour', () => {
  it('the walls take the building colour', () => {
    const s = spec();
    s.structures = [];
    s.buildings = [{ ...s.buildings[0]!, color: '#123456' }];
    const m = buildSiteFromSpec(s);
    const colours = new Set<number>();
    m.group.traverse((o) => {
      if (o instanceof THREE.Mesh && o.material instanceof THREE.MeshStandardMaterial)
        colours.add(o.material.color.getHex());
    });
    expect(colours.has(new THREE.Color('#123456').getHex())).toBe(true);
  });
});

describe('open shells and battlements', () => {
  const build = (extra: Partial<BuildingSpec>) => {
    const s = spec();
    s.structures = [];
    const b0 = s.buildings[0]!;
    s.buildings = [
      {
        ...b0,
        levels: [
          { ...b0.levels[0]!, roof: 'none' },
          { ...b0.levels[0]!, baseY: 4, roof: 'flat' },
        ],
        ...extra,
      },
    ];
    const m = buildSiteFromSpec(s);
    let roofs = 0;
    m.roof.traverse((o) => {
      if (o instanceof THREE.Mesh) roofs++;
    });
    return { roofs, solids: m.collider.solids.length };
  };
  it('an open shell has no roof and no upper slab, but all its walls', () => {
    const whole = build({}),
      shell = build({ roofless: true });
    expect(whole.roofs).toBeGreaterThan(0);
    expect(shell.roofs).toBe(0);
    expect(shell.solids).toBe(whole.solids - 1); // only the roof's collider is gone
  });
  it('battlements add merlons on top of the walls', () => {
    expect(build({ crenels: true }).solids).toBeGreaterThan(build({}).solids + 8);
  });
});

describe('ruin by wall', () => {
  it('one wall can fall while the others stand, and loses its battlements', () => {
    const count = (extra: Partial<BuildingSpec>): number => {
      const s = spec();
      s.structures = [];
      s.buildings = [
        { ...s.buildings[0]!, levels: [{ ...s.buildings[0]!.levels[0]!, roof: 'flat' }], crenels: true, ...extra },
      ];
      return buildSiteFromSpec(s).collider.solids.length;
    };
    const intact = count({ roofless: true }),
      fallen = count({ roofless: true, ruinWalls: { s: 0.8 } });
    expect(fallen).not.toBe(intact); // the south wall is broken at the top and has lost merlons
    expect(count({ roofless: true, ruinWalls: { s: 0.8 } })).toBe(fallen); // the same every time
    expect(count({ ruinWalls: { s: 0.8 } })).toBe(count({})); // under a roof the walls stand whole
  });
});

describe('barrel vault ends', () => {
  it('each barrel is closed by its end walls, and an open end stays open', () => {
    const caps = (sides: { n: boolean; s: boolean; e: boolean; w: boolean }): number => {
      const s = spec();
      s.structures = [];
      const l = {
        ...s.buildings[0]!.levels[0]!,
        roof: 'vault' as const,
        roofTurn: true,
        roofCount: 3,
        vaultK: 0.58,
        sides,
      };
      s.buildings = [{ ...s.buildings[0]!, levels: [l] }];
      let n = 0;
      buildSiteFromSpec(s).roof.traverse((o) => {
        if (o instanceof THREE.Mesh && o.geometry instanceof THREE.ExtrudeGeometry) n++;
      });
      return n;
    };
    expect(caps({ n: true, s: true, e: true, w: true })).toBe(6); // 3 barrels × 2 ends
    expect(caps({ n: true, s: true, e: false, w: true })).toBe(3); // the east end is open
  });
});

describe('building fixtures', () => {
  it('a fixture stands in the building frame, turns with it and selects the building', () => {
    const s = spec();
    s.structures = [];
    const b0 = s.buildings[0]!;
    s.buildings = [
      {
        ...b0,
        pos: { x: 100, z: 0 },
        rotDeg: 90,
        fixtures: [{ id: 'f', kind: 'silo', name: 'Ladder', x: 10, z: 0, rotDeg: 0, height: 8, size: 0.5 }],
      },
    ];
    const m = buildSiteFromSpec(s);
    m.group.updateMatrixWorld(true);
    // the fixture is a group of its own, tagged with the building (not with a structure)
    const tagged: THREE.Vector3[] = [];
    m.group.traverse((o) => {
      const p = o.userData['pick'] as { kind: string; id: string } | undefined;
      if (p?.kind === 'building' && p.id === b0.id && o.parent === m.group)
        tagged.push(o.getWorldPosition(new THREE.Vector3()));
    });
    const at = tagged.find((v) => Math.hypot(v.x - 100, v.z - 10) < 1) ?? null;
    // turned a quarter: local +x (10 m) points to site +z
    expect(at).not.toBeNull();
    expect(at!.x).toBeCloseTo(100, 0);
    expect(at!.z).toBeCloseTo(10, 0);
  });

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
});

describe('road overlap rendering', () => {
  for (const terrain of [false, true])
    it(`orders crossing roads and drapes their full width (terrain=${terrain})`, () => {
      const s = emptySpec();
      if (terrain)
        s.terrain = {
          cell: 1,
          half: { e: 30, n: 30 },
          strokes: [{ op: 'hill', pts: [{ x: 0, z: 0 }], radius: 25, strength: 8 }],
        };
      s.roads = [
        {
          kind: 'road',
          width: 8,
          pts: [
            { x: -20, z: 0 },
            { x: 20, z: 0 },
          ],
        },
        {
          kind: 'path',
          width: 2,
          pts: [
            { x: 0, z: -20 },
            { x: 0, z: 20 },
          ],
        },
        {
          kind: 'track',
          width: 4,
          pts: [
            { x: -20, z: -10 },
            { x: 20, z: 10 },
          ],
        },
      ];
      const check = () => {
        const m = buildSiteFromSpec(s);
        const roads = m.group.children.filter((o) => o.userData['roadKind']) as THREE.Mesh[];
        expect(roads.map((r) => r.userData['roadKind'])).toEqual(['path', 'track', 'road']);
        for (let i = 0; i < roads.length; i++) {
          const r = roads[i]!,
            mat = r.material as THREE.MeshStandardMaterial;
          expect(mat.polygonOffset).toBe(true);
          expect(mat.depthWrite).toBe(false); // overlap cannot reject the higher-class road
          expect(mat.depthTest).toBe(terrain); // hills still occlude roads
          if (terrain) expect(r.renderOrder).toBeGreaterThan(0); // after the terrain depth pass
          if (i) expect(r.renderOrder).toBeGreaterThan(roads[i - 1]!.renderOrder);
          const p = r.geometry.getAttribute('position');
          for (let j = 0; j < p.count; j++)
            expect(p.getY(j)).toBeCloseTo(meshHeightAt(m.ground.grid, p.getX(j), p.getZ(j)) + 0.06, 4);
        }
        return roads.map((r) => Array.from(r.geometry.getAttribute('position').array));
      };
      const first = check();
      s.roads.reverse();
      expect(check()).toEqual(first);
    });
});

describe('Villetta measured frame and ladder', () => {
  it('places four barrel roofs around the one-metre central strip', () => {
    const s = sanitizeSpec(villetta)!;
    const store = s.buildings.find((b) => b.name === 'Main store')!;
    store.pos = { x: 0, z: 0 };
    store.rotDeg = 0;
    const m = buildSiteFromSpec({ ...s, buildings: [store] }, { bare: true });
    const barrels: THREE.Mesh[] = [];
    const strips: THREE.Mesh[] = [];
    m.group.traverse((o) => {
      if (o instanceof THREE.Mesh && o.userData['roofBarrel']) barrels.push(o);
      if (o instanceof THREE.Mesh && o.userData['roofCenterStrip']) strips.push(o);
    });
    expect(barrels).toHaveLength(4);
    expect(strips).toHaveLength(1);
    expect(new THREE.Box3().setFromObject(strips[0]!).getSize(new THREE.Vector3()).z).toBeCloseTo(1);
    const centres = barrels.map((b) => b.position.z).sort((a, b) => a - b);
    const width = (store.width - 1) / 4;
    expect(centres[2]! - centres[1]! - width).toBeCloseTo(1);
    expect(store.levels[0]!.height + (width / 2) * store.levels[0]!.vaultK!).toBeCloseTo(8);
  });
  it('builds the parabolic ribs at the measured pitch and crown, including the last end', () => {
    const s = sanitizeSpec(villetta)!;
    const b = s.buildings.find((b) => b.frame === 'greenhouse')!;
    b.pos = { x: 0, z: 0 };
    b.rotDeg = 0;
    const m = buildSiteFromSpec({ ...s, buildings: [b] }, { bare: true });
    const ribs: THREE.Mesh[] = [];
    m.group.traverse((o) => {
      if (o instanceof THREE.Mesh && o.userData['greenhouseRib']) ribs.push(o);
    });
    expect(ribs.length).toBe(Math.ceil(b.length / 4.61) + 1);
    expect(ribs[1]!.position.x - ribs[0]!.position.x).toBeCloseTo(4.61);
    expect(ribs.at(-1)!.position.x).toBeCloseTo(b.length / 2);
    const path = (ribs[0]!.geometry as THREE.TubeGeometry).parameters.path;
    const crown = (20.289 / 2) * 1.1; // ratio 1.1 (the owner, 2026-10-30; was 9.3 m estimated from below)
    expect(path.getPoint(0.5).y).toBeCloseTo(crown, 1);
    expect(path.getPoint(0.25).y).toBeCloseTo(crown * 0.75, 1);
    expect(ribs.every((r) => r.scale.y === ribs[0]!.scale.y)).toBe(true); // bare steel is not randomly torn down
  });
  it('keeps the blue cage open and starts it 2 m above the floor', () => {
    const s = sanitizeSpec(villetta)!;
    const f = s.buildings.find((b) => b.name === 'Main store')!.fixtures![0]!;
    expect(f.block).toMatchObject({ id: 'abando/cage-ladder', v: 2, params: { h: 9 } });
    const shapes = expandShapes(f.shapes!);
    expect(shapes.every((p) => p.prim === 'box')).toBe(true); // no solid cylinder or hood blocking the bore
    const col = shapeSolids(shapes, 0, 0, 0);
    expect(col.boxes.some((b) => b[0] < 0 && b[1] > 0 && b[4] < 0 && b[5] > 0 && b[2] < 4 && b[3] > 4)).toBe(false);
    const cage = shapes.filter((p) => Math.hypot(p.at.x, p.at.z) > 0.44 && p.at.z > -0.39);
    expect(cage.length).toBeGreaterThan(20);
    for (const p of cage) if (p.prim === 'box') expect(p.at.y - p.size.y / 2).toBeGreaterThanOrEqual(1.98);
  });
});

describe('buildings snapped flush (B-035)', () => {
  it('draws no two wall boxes in the same place', () => {
    const s = emptySpec();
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
      { id: 'house', name: 'House', pos: { x: 0, z: 0 }, rotDeg: 20, length: 10, width: 8, levels: [level] },
      {
        id: 'shed',
        name: 'Shed',
        pos: { x: 8 * Math.cos(Math.PI / 9), z: 8 * Math.sin(Math.PI / 9) },
        rotDeg: 20,
        length: 6,
        width: 8,
        levels: [level],
      },
    ];
    const model = buildSiteFromSpec(s);
    model.group.updateMatrixWorld(true);
    const boxes: string[] = [];
    model.group.traverse((o) => {
      if (!(o instanceof THREE.Mesh) || !(o.geometry instanceof THREE.BoxGeometry)) return;
      const b = new THREE.Box3().setFromObject(o);
      boxes.push([b.min.x, b.min.y, b.min.z, b.max.x, b.max.y, b.max.z].map((v) => v.toFixed(3)).join(' '));
    });
    expect(boxes.length).toBeGreaterThan(8);
    expect(new Set(boxes).size).toBe(boxes.length);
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
