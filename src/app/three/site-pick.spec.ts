import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { emptySpec, type BuildingSpec } from '../core/site-spec';
import { buildSiteFromSpec } from './site-model';
import { pickKey, pickModel } from './site-pick';
describe('main-page and editor picking', () => {
  it('resolves the building id through merged scene meshes and excludes a hidden roof', () => {
    const s = emptySpec();
    s.pads = [];
    s.buildings = [
      {
        id: 'shed',
        name: 'Shed',
        pos: { x: 0, z: 0 },
        rotDeg: 0,
        length: 10,
        width: 8,
        levels: [
          {
            baseY: 0,
            height: 4,
            sides: { n: true, s: true, e: true, w: true },
            doors: {},
            partitions: [],
            roof: 'gable',
            roofRise: 2,
          },
        ],
      } satisfies BuildingSpec,
    ];
    const model = buildSiteFromSpec(s, { merge: true });
    const ray = new THREE.Raycaster(new THREE.Vector3(0, 20, 0), new THREE.Vector3(0, -1, 0));
    expect(pickModel(ray, model, s)).toEqual({ kind: 'building', id: 'shed' });
    model.setRoofHidden(true);
    expect(pickModel(ray, model, s)).toEqual({ kind: 'building', id: 'shed' }); // the floor is still selectable
  });
  it('selects instanced trees by their original spec index', () => {
    const s = emptySpec();
    s.pads = [];
    s.trees = [
      { x: 10, z: 0, r: 2, h: 8, kind: 'c' },
      { x: -10, z: 0, r: 2, h: 8, kind: 'd' },
    ];
    const model = buildSiteFromSpec(s);
    expect(
      pickModel(new THREE.Raycaster(new THREE.Vector3(-10, 30, 0), new THREE.Vector3(0, -1, 0)), model, s),
    ).toEqual({ kind: 'tree', i: 1 });
  });
  it('does not select a buried tunnel through the intact hill above it', () => {
    const s = emptySpec();
    s.pads = [];
    s.terrain = {
      cell: 1,
      half: { e: 60, n: 60 },
      strokes: [{ op: 'hill', pts: [{ x: 0, z: 0 }], radius: 20, strength: 10 }],
    };
    s.underground = [
      {
        id: 'u',
        name: 'Tunnel',
        outline: [
          { x: -15, z: -2 },
          { x: 15, z: -2 },
          { x: 15, z: 2 },
          { x: -15, z: 2 },
        ],
        floor: 0,
        ceiling: 3,
        shape: 'vault',
        wall: 0.3,
      },
    ];
    const model = buildSiteFromSpec(s);
    expect(
      pickModel(new THREE.Raycaster(new THREE.Vector3(0, 30, 0), new THREE.Vector3(0, -1, 0)), model, s),
    ).toBeNull();
  });
  it('picks the take-off pad (the last pad), not another pad, in the merged view (F-035)', () => {
    const s = emptySpec();
    s.pads = [
      { x: 20, z: 0, w: 6, d: 6 },
      { x: -20, z: 0, w: 6, d: 6 },
    ];
    s.droneStart = { x: -20, z: 0 };
    const model = buildSiteFromSpec(s, { merge: true });
    const down = (x: number) => new THREE.Raycaster(new THREE.Vector3(x, 20, 1.5), new THREE.Vector3(0, -1, 0));
    expect(pickModel(down(-20), model, s)).toEqual({ kind: 'pad' });
    expect(pickModel(down(20), model, s)).toBeNull();
  });
  it.each([false, true])('keeps the take-off pad on top of a raised greenhouse (F-021), terrain: %s', (terrain) => {
    const s = emptySpec();
    if (terrain) s.terrain = { cell: 1, half: { e: 60, n: 60 }, strokes: [] };
    s.buildings = [
      {
        id: 'g',
        name: 'Raised greenhouse',
        pos: { x: 0, z: 0 },
        rotDeg: 0,
        length: 40,
        width: 20,
        frame: 'greenhouse',
        glass: false,
        ribSpacing: 20,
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
      } satisfies BuildingSpec,
    ];
    s.pads = [{ x: 8, z: 0, w: 8, d: 8 }];
    s.droneStart = { x: 8, z: 0 };
    const model = buildSiteFromSpec(s, { merge: true });
    const down = (x: number) => new THREE.Raycaster(new THREE.Vector3(x, 30, 0.5), new THREE.Vector3(0, -1, 0));
    expect(pickModel(down(8), model, s)).toEqual({ kind: 'pad' }); // the start marker
    expect(pickModel(down(11), model, s)).toEqual({ kind: 'pad' }); // the slab around it
    expect(pickModel(down(-8), model, s)).toEqual({ kind: 'building', id: 'g' });
  });
});

describe('the plan key of a 3D pick (F-042)', () => {
  const spec = emptySpec();
  spec.structures = [{ id: 's1' }, { id: 's2' }] as typeof spec.structures;
  spec.underground = [{ id: 'u1' }] as typeof spec.underground;
  it('names what is under the pointer as the plan does', () => {
    expect(pickKey({ kind: 'building', id: 'shed' }, spec)).toBe('building:shed');
    expect(pickKey({ kind: 'basement', id: 'shed' }, spec)).toBe('building:shed');
    expect(pickKey({ kind: 'structure', id: 's2' }, spec)).toBe('structure:1');
    expect(pickKey({ kind: 'underground', id: 'u1' }, spec)).toBe('under:0');
    expect(pickKey({ kind: 'column', id: 'shed', li: 0, i: 2 }, spec)).toBe('col:2');
    expect(pickKey({ kind: 'wall', id: 'shed', li: 0, i: 1 }, spec)).toBe('wall:1');
    expect(pickKey({ kind: 'tree', i: 4 }, spec)).toBe('tree:4');
    expect(pickKey({ kind: 'pad' }, spec)).toBe('pad');
  });
  it('has no key for an element deleted while its mesh is still drawn', () => {
    expect(pickKey({ kind: 'structure', id: 'gone' }, spec)).toBeNull();
    expect(pickKey({ kind: 'underground', id: 'gone' }, spec)).toBeNull();
  });
});
