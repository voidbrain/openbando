import * as THREE from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import { emptySpec, type SiteSpec } from '../core/site-spec';
import { siteGround } from '../core/site-ground';
import { takeoffHeight } from '../core/takeoff-place';
import { exportSiteMesh } from './mesh-export';
import { buildSiteFromSpec } from './site-model';

/** An invented site at the neutral test place (Milan centre), with the take-off pad off the centre. */
function site() {
  const s = emptySpec({ lat: 45.4642, lon: 9.19 }, 'Test site');
  s.droneStart = { x: 3, z: -2 };
  return s;
}

describe('exportSiteMesh', () => {
  it('writes a glb, a Z-up STL whose extent in metres matches the model around the take-off pad, and the sidecar', async () => {
    const spec = site();
    const out = await exportSiteMesh(spec);

    const magic = new TextDecoder().decode(new Uint8Array(out.glb, 0, 4));
    expect(magic).toBe('glTF');

    const geo = new STLLoader().parse(
      out.stl.buffer.slice(out.stl.byteOffset, out.stl.byteOffset + out.stl.byteLength) as ArrayBuffer,
    );
    geo.computeBoundingBox();
    const got = geo.boundingBox!;
    const ref = new THREE.Box3();
    const model = buildSiteFromSpec(spec).group;
    model.updateMatrixWorld(true);
    model.traverseVisible((o) => {
      if (o instanceof THREE.Mesh) ref.union(new THREE.Box3().setFromObject(o, true));
    });
    expect(got.isEmpty()).toBe(false);
    // x east stays; north (−z) becomes +y; up (y) becomes +z; the take-off pad's ground point is the origin.
    expect(got.min.x).toBeCloseTo(ref.min.x - 3, 3);
    expect(got.max.x).toBeCloseTo(ref.max.x - 3, 3);
    expect(got.min.y).toBeCloseTo(-(ref.max.z + 2), 3);
    expect(got.max.y).toBeCloseTo(-(ref.min.z + 2), 3);
    expect(got.min.z).toBeCloseTo(ref.min.y, 3);
    expect(got.max.z).toBeCloseTo(ref.max.y, 3);

    expect(out.sidecar.units).toBe('metres');
    expect(out.sidecar.scale).toBe(1);
    expect(out.sidecar.origin).toEqual({
      kind: 'take-off pad',
      siteX: 3,
      siteY: 0,
      siteZ: -2,
      heightM: 0,
      padHeightM: 0,
    });
    // the mesh origin itself, not the site's centre: 2 m north and 3 m east of it
    expect(out.sidecar.geo!.lat).toBeCloseTo(45.4642 + 2 / 111132, 8);
    expect(out.sidecar.geo!.lon).toBeCloseTo(9.19 + 3 / (111320 * Math.cos((45.4642 * Math.PI) / 180)), 7);
    expect(out.sidecar.geo!.bearingDeg).toBe(0);
    expect(out.sidecar.files.map((f) => f.axes)).toEqual([
      'Y up, +X east, +Z south (glTF)',
      'Z up, +X east, +Y north (MuJoCo, Gazebo)',
    ]);
    expect(out.sidecar.files.map((f) => f.name)).toEqual(['Test-site.glb', 'Test-site.stl']);
    expect(out.names.json).toBe('Test-site.mesh.json');
  });

  it('leaves the geographic anchor out for a bando whose place is hidden', async () => {
    const spec = { ...site(), privacy: 'hidden' as const };
    const out = await exportSiteMesh(spec);
    expect(out.sidecar.geo).toBeUndefined();
    expect(JSON.stringify(out.sidecar)).not.toContain('45.4642');
  });

  it.each(['Via Inventata 12, Borgo Finto', '1.23456, 2.34567'])(
    'never tells the name "%s" of a bando whose place is hidden, in the files or their names (B-065)',
    async (name) => {
      const spec = { ...site(), name, privacy: 'hidden' as const };
      const out = await exportSiteMesh(spec);
      const text = new TextDecoder('latin1');
      const all = [
        text.decode(out.glb),
        text.decode(out.stl),
        JSON.stringify(out.sidecar),
        ...Object.values(out.names),
      ];
      expect(all.join('\n')).not.toMatch(/inventata|borgo|finto|1.23456|2.34567|45\.4642/i);
      expect(out.sidecar.site).toBe('Hidden bando');
    },
  );

  /** An invented hill under the take-off pad, about 6 m high. */
  function hill(): SiteSpec {
    const s = site();
    s.terrain = {
      cell: 1,
      half: { e: 40, n: 40 },
      strokes: [{ op: 'hill', pts: [{ x: 3, z: -2 }], radius: 25, strength: 6 }],
    };
    return s;
  }

  /** The lowest surface of the STL straight above or below its origin: the ground there. */
  function groundAtOrigin(stl: DataView<ArrayBuffer>): number {
    const mesh = new THREE.Mesh(
      new STLLoader().parse(stl.buffer),
      new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }),
    );
    const hits = new THREE.Raycaster(new THREE.Vector3(0.01, 0.02, 500), new THREE.Vector3(0, 0, -1)).intersectObject(
      mesh,
    );
    return Math.min(...hits.map((h) => h.point.z));
  }

  it('puts the ground under the pad at 0 on a hill, also when the pad stands on a roof', async () => {
    const spec = hill();
    const top = siteGround(spec).start;
    expect(top).toBeGreaterThan(4);
    const out = await exportSiteMesh(spec);
    expect(Math.abs(groundAtOrigin(out.stl))).toBeLessThan(0.15);
    expect(out.sidecar.origin).toEqual({
      kind: 'take-off pad',
      siteX: 3,
      siteY: top,
      siteZ: -2,
      heightM: 0,
      padHeightM: 0,
    });

    const roof = hill();
    roof.buildings = [
      {
        id: 'b1',
        name: 'Test shed',
        pos: { x: 3, z: -2 },
        rotDeg: 0,
        length: 10,
        width: 8,
        levels: [
          {
            baseY: 0,
            height: 3,
            sides: { n: true, s: true, e: true, w: true },
            doors: {},
            partitions: [],
            roof: 'flat',
            roofRise: 0.4,
          },
        ],
      },
    ];
    roof.takeoffOn = { building: 'b1', level: 1 };
    const onRoof = await exportSiteMesh(roof);
    expect(Math.abs(groundAtOrigin(onRoof.stl))).toBeLessThan(0.15); // the ground, not the roof the pad stands on
    expect(onRoof.sidecar.origin.siteY).toBeCloseTo(siteGround(roof).start, 6);
    expect(onRoof.sidecar.origin.padHeightM).toBeCloseTo(takeoffHeight(roof), 6); // where a drone starts
    expect(onRoof.sidecar.origin.padHeightM).toBeGreaterThan(3);
  });

  it('turns the axes and the anchor with the bearing: 0 is +X to the east, clockwise from there', async () => {
    const spec = { ...site(), bearingDeg: 90 }; // +X south, +Z west
    const out = await exportSiteMesh(spec);
    expect(out.sidecar.files.map((f) => f.axes)).toEqual([
      'Y up, +X to compass 180°, +Z to compass 270° (glTF)',
      'Z up, +X to compass 180°, +Y to compass 90° (MuJoCo, Gazebo)',
    ]);
    // the pad is at x 3, z -2: 3 m south and 2 m east of the centre
    expect(out.sidecar.geo!.lat).toBeCloseTo(45.4642 - 3 / 111132, 8);
    expect(out.sidecar.geo!.lon).toBeCloseTo(9.19 + 2 / (111320 * Math.cos((45.4642 * Math.PI) / 180)), 7);
  });

  it('a bando whose place is hidden does not tell its bearing', async () => {
    const axes = async (bearingDeg: number) =>
      (await exportSiteMesh({ ...site(), privacy: 'hidden', bearingDeg })).sidecar.files.map((f) => f.axes);
    expect(await axes(37)).toEqual(await axes(0));
    expect((await axes(37)).join()).not.toMatch(/compass|east|north|south/);
  });
});
