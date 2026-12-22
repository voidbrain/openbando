import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { STLExporter } from 'three/examples/jsm/exporters/STLExporter.js';
import type { SiteSpec } from '../core/site-spec';
import { buildSiteFromSpec } from './site-model';

/** The JSON written beside the mesh files: what a simulator needs to place them (F-064). */
export interface MeshSidecar {
  format: 'openbando-mesh';
  version: 1;
  site: string;
  units: 'metres';
  scale: number;
  /** The mesh origin: the ground point under the take-off pad, in the site's own metres (x east, z south). */
  origin: { kind: 'take-off pad'; siteX: number; siteZ: number; heightM: 0 };
  /** Where the site lies on Earth (absent for a bando whose place is hidden). +X points `bearingDeg` clockwise from true north. */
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
  const flat = flatten(model.group);
  const shift = new THREE.Matrix4().makeTranslation(-spec.droneStart.x, 0, -spec.droneStart.z);
  flat.children.forEach((c) => (c as THREE.Mesh).geometry.applyMatrix4(shift));
  const glb = (await new GLTFExporter().parseAsync(flat, { binary: true })) as ArrayBuffer;
  // Y up, x east, z south → Z up, x east, y north: (x, y, z) → (x, −z, y).
  const zUp = new THREE.Matrix4().makeRotationX(Math.PI / 2);
  flat.children.forEach((c) => (c as THREE.Mesh).geometry.applyMatrix4(zUp));
  flat.updateMatrixWorld(true);
  const stl = new STLExporter().parse(flat, { binary: true }) as DataView<ArrayBuffer>;
  flat.children.forEach((c) => (c as THREE.Mesh).geometry.dispose());

  // a hidden bando's name is often its address: the same neutral name as its shared copy (core/share.ts, B-065)
  const site = spec.privacy === 'hidden' ? 'Hidden bando' : spec.name;
  const base = site.replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '') || 'bando';
  const names = { glb: `${base}.glb`, stl: `${base}.stl`, json: `${base}.mesh.json` };
  const sidecar: MeshSidecar = {
    format: 'openbando-mesh',
    version: 1,
    site,
    units: 'metres',
    scale: 1,
    origin: { kind: 'take-off pad', siteX: spec.droneStart.x, siteZ: spec.droneStart.z, heightM: 0 },
    ...(spec.privacy === 'hidden'
      ? {}
      : { geo: { lat: spec.origin.lat, lon: spec.origin.lon, heightM: 0 as const, bearingDeg: spec.bearingDeg } }),
    files: [
      { name: names.glb, axes: 'Y up, +X east, +Z south (glTF)' },
      { name: names.stl, axes: 'Z up, +X east, +Y north (MuJoCo, Gazebo)' },
    ],
  };
  return { glb, stl, sidecar, names };
}
