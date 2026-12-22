import * as THREE from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import { emptySpec } from '../core/site-spec';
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
    expect(out.sidecar.origin).toEqual({ kind: 'take-off pad', siteX: 3, siteZ: -2, heightM: 0 });
    expect(out.sidecar.geo).toEqual({ lat: 45.4642, lon: 9.19, heightM: 0, bearingDeg: spec.bearingDeg });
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
});
