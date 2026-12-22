import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { STLExporter } from 'three/examples/jsm/exporters/STLExporter.js';
import { toGeoAt } from '../core/geo';
import type { SiteSpec } from '../core/site-spec';
import { takeoffHeight } from '../core/takeoff-place';
import { buildSiteFromSpec } from './site-model';

/** The JSON written beside the mesh files: what a simulator needs to place them (F-064). */
export interface MeshSidecar {
  format: 'openbando-mesh';
  version: 1;
  site: string;
  units: 'metres';
  scale: number;
  /**
   * The mesh origin: the ground under the take-off pad, also when the pad stands on a floor or a roof. `site*` = where
   * that point lies in the site's own metres; `heightM` = its height in the mesh files,
   * `padHeightM` = the pad's above it: a drone starts there.
   */
  origin: { kind: 'take-off pad'; siteX: number; siteY: number; siteZ: number; heightM: 0; padHeightM: number };
  /**
   * Where the mesh origin (not the site's centre) lies on Earth, absent for a bando whose place is hidden. `bearingDeg` as
   * the app uses it: 0 = +X to the east, clockwise from there. `heightM` is above the ground there, not above the sea.
   */
  geo?: { lat: number; lon: number; heightM: 0; bearingDeg: number };
  files: { name: string; axes: string }[];
}

export interface MeshExport {
  glb: ArrayBuffer;
  stl: DataView<ArrayBuffer>;
  sidecar: MeshSidecar;
  names: { glb: string; stl: string; json: string };
}

/** Each visible mesh of the model as a plain coloured mesh in world coordinates (instances expanded, no textures). */
function flatten(root: THREE.Object3D): THREE.Group {
  const out = new THREE.Group();
  root.updateMatrixWorld(true);
  const m = new THREE.Matrix4();
  root.traverseVisible((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    const src = Array.isArray(o.material) ? o.material[0] : o.material;
    const color = (src as { color?: THREE.Color } | undefined)?.color;
    const mat = new THREE.MeshStandardMaterial({ color: color ? color.clone() : 0x888888 });
    const n = o instanceof THREE.InstancedMesh ? o.count : 1;
    for (let i = 0; i < n; i++) {
      if (o instanceof THREE.InstancedMesh) o.getMatrixAt(i, m).premultiply(o.matrixWorld);
      else m.copy(o.matrixWorld);
      const g = (o.geometry as THREE.BufferGeometry).clone().applyMatrix4(m);
      out.add(new THREE.Mesh(g, mat));
    }
  });
  return out;
}

/** The site's 3D model as a glTF binary (Y up, as glTF requires) and a binary STL (Z up, for MuJoCo), plus the sidecar. */
export async function exportSiteMesh(spec: SiteSpec): Promise<MeshExport> {
  const model = buildSiteFromSpec(spec);
  const start = spec.droneStart;
  const groundY = model.ground.start;
  const flat = flatten(model.group);
  const shift = new THREE.Matrix4().makeTranslation(-start.x, -groundY, -start.z);
  flat.children.forEach((c) => (c as THREE.Mesh).geometry.applyMatrix4(shift));
  const glb = (await new GLTFExporter().parseAsync(flat, { binary: true })) as ArrayBuffer;
  // Y up, x east, z south → Z up, x east, y north: (x, y, z) → (x, −z, y).
  const zUp = new THREE.Matrix4().makeRotationX(Math.PI / 2);
  flat.children.forEach((c) => (c as THREE.Mesh).geometry.applyMatrix4(zUp));
  flat.updateMatrixWorld(true);
  const stl = new STLExporter().parse(flat, { binary: true }) as DataView<ArrayBuffer>;
  flat.children.forEach((c) => (c as THREE.Mesh).geometry.dispose());

  // a hidden bando's name is often its address: the same neutral name as its shared copy (core/share.ts, B-065)
  const hidden = spec.privacy === 'hidden';
  const site = hidden ? 'Hidden bando' : spec.name;
  const base = site.replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '') || 'bando';
  const names = { glb: `${base}.glb`, stl: `${base}.stl`, json: `${base}.mesh.json` };
  const bearing = spec.bearingDeg;
  const [lat, lon] = toGeoAt(spec.origin, start.x, start.z, { rot: -bearing, dx: 0, dz: 0 });
  const compass = (deg: number): string => `to compass ${Math.round((((deg + bearing) % 360) + 360) % 360)}°`;
  const [east, south, north] = bearing ? [compass(90), compass(180), compass(0)] : ['east', 'south', 'north'];
  const sidecar: MeshSidecar = {
    format: 'openbando-mesh',
    version: 1,
    site,
    units: 'metres',
    scale: 1,
    origin: {
      kind: 'take-off pad',
      siteX: start.x,
      siteY: groundY,
      siteZ: start.z,
      heightM: 0,
      padHeightM: takeoffHeight(spec),
    },
    ...(hidden ? {} : { geo: { lat, lon, heightM: 0 as const, bearingDeg: bearing } }),
    files: [
      {
        name: names.glb,
        axes: hidden ? "Y up, +X and +Z the site's own axes (glTF)" : `Y up, +X ${east}, +Z ${south} (glTF)`,
      },
      {
        name: names.stl,
        axes: hidden
          ? 'Z up, +X as in the .glb, +Y its -Z (MuJoCo, Gazebo)'
          : `Z up, +X ${east}, +Y ${north} (MuJoCo, Gazebo)`,
      },
    ],
  };
  return { glb, stl, sidecar, names };
}
