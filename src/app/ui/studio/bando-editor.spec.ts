import type { WritableSignal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { setSiteOrigin } from '../../core/constants';
import { listOpenings } from '../../core/openings';
import { emptySpec } from '../../core/site-spec';
import { setHiddenSite, setTakeoff } from '../../core/takeoff';
import { SiteLibraryService } from '../../services/site-library.service';
import { StudioService } from '../../services/studio.service';
import { pickKey, type SitePick } from '../../three/site-pick';
import { BandoEditor } from './bando-editor';
import type { Pick } from './editor/editor-host';

type CtxItem = {
  label: string;
  act?: () => void;
  danger?: boolean;
  disabled?: boolean;
  sep?: boolean;
  head?: boolean;
};
type CtxFn = (this: BandoEditor, pk: string, p: { x: number; z: number }) => CtxItem[];

describe('BandoEditor context menu (ctxItems)', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  afterEach(() => {
    setSiteOrigin({ lat: 0, lon: 0 });
    setTakeoff({ x: 0, z: 0 });
    setHiddenSite(false);
    TestBed.resetTestingModule();
  });

  it('returns a non-empty menu with actions for every pick kind, SitePick, measure and ground', () => {
    const spec = emptySpec({ lat: 45.4642, lon: 9.19 }, 'Context menu site');
    spec.id = 'ctx-site';
    spec.buildings = [
      {
        id: 'b1',
        name: 'Hall',
        pos: { x: 0, z: 0 },
        rotDeg: 0,
        length: 20,
        width: 12,
        basement: { height: 3 },
        levels: [
          {
            baseY: 0,
            height: 4,
            sides: { n: true, s: true, e: true, w: true },
            doors: { s: [{ kind: 'door', c: 10, w: 2, h: 2.2 }] },
            partitions: [
              [
                { x: 2, z: 2 },
                { x: 8, z: 2 },
              ],
            ],
            voids: [{ x0: 4, z0: 4, x1: 6, z1: 6 }],
            columns: [{ x: 10, z: 6, size: 0.6 }],
            roof: 'flat',
            roofRise: 0,
          },
        ],
      },
    ];
    spec.trees = [{ x: 20, z: 0, h: 8, r: 2, kind: 'd' }];
    spec.structures = [{ id: 'st1', kind: 'chimney', name: 'Stack', x: -20, z: 0, rotDeg: 0, height: 15, size: 1.5 }];
    spec.walls = [{ a: { x: 0, z: 20 }, b: { x: 10, z: 20 }, height: 2, thick: 0.3 }];
    spec.roads = [
      {
        pts: [
          { x: -20, z: 25 },
          { x: 20, z: 25 },
        ],
        width: 5,
        kind: 'road',
      },
    ];
    spec.surfaces = [
      {
        pts: [
          { x: 25, z: 0 },
          { x: 35, z: 0 },
          { x: 35, z: 10 },
        ],
        kind: 'gravel',
      },
    ];
    spec.waters = [
      {
        pts: [
          { x: -35, z: 0 },
          { x: -25, z: 0 },
          { x: -25, z: 10 },
        ],
        depth: 2,
      },
    ];
    spec.underground = [
      {
        id: 'u1',
        name: 'Tunnel',
        outline: [
          { x: 0, z: -25 },
          { x: 10, z: -25 },
          { x: 10, z: -20 },
          { x: 0, z: -20 },
        ],
        floor: -4,
        ceiling: -1,
        shape: 'box',
        wall: 0.3,
      },
    ];

    TestBed.inject(SiteLibraryService).save(spec);
    TestBed.inject(StudioService).edit(spec.id);

    const fixture = TestBed.createComponent(BandoEditor);
    const editor = fixture.componentInstance;
    const ctxItems = Reflect.get(editor, 'ctxItems') as CtxFn;
    const pickSignal = Reflect.get(editor, 'pick') as WritableSignal<Pick>;
    const indoorSignal = Reflect.get(editor, 'indoor') as WritableSignal<boolean>;

    try {
      const openingId = listOpenings(spec.buildings[0]!, 0)[0]!.id;
      const pickCases: Record<NonNullable<Pick>['t'], { pk: string; header: string }> = {
        building: { pk: 'building:b1', header: 'Hall' },
        pad: { pk: 'pad', header: 'Take-off pad' },
        tree: { pk: 'tree:0', header: 'Tree' },
        opening: { pk: `opening:${openingId}`, header: 'Door / window' },
        wall: { pk: 'wall:0', header: 'Interior wall' },
        fence: { pk: 'fence:0', header: 'Fence' },
        void: { pk: 'void:0', header: 'Void' },
        column: { pk: 'col:0', header: 'Column' },
        structure: { pk: 'structure:0', header: 'Structure' },
        road: { pk: 'road:0', header: 'Road' },
        surface: { pk: 'surface:0', header: 'Gravel' },
        water: { pk: 'water:0', header: 'Water' },
        under: { pk: 'under:0', header: 'Tunnel' },
      };

      for (const [pickType, { pk, header }] of Object.entries(pickCases)) {
        const items = ctxItems.call(editor, pk, { x: 2, z: 3 });
        expect(items.length, pk).toBeGreaterThan(1);
        expect(items[0], pk).toEqual({ label: header, head: true });
        expect(
          items.some((it) => typeof it.act === 'function'),
          pk,
        ).toBe(true);
        expect(pickSignal()?.t, pk).toBe(pickType);
      }

      const sitePicks: Record<SitePick['kind'], SitePick> = {
        building: { kind: 'building', id: 'b1' },
        basement: { kind: 'basement', id: 'b1' },
        structure: { kind: 'structure', id: 'st1' },
        underground: { kind: 'underground', id: 'u1' },
        column: { kind: 'column', id: 'b1', li: 0, i: 0 },
        wall: { kind: 'wall', id: 'b1', li: 0, i: 0 },
        fence: { kind: 'fence', i: 0 },
        tree: { kind: 'tree', i: 0 },
        road: { kind: 'road', i: 0 },
        surface: { kind: 'surface', i: 0 },
        water: { kind: 'water', i: 0 },
        pad: { kind: 'pad' },
      };
      for (const [kind, sitePick] of Object.entries(sitePicks)) {
        const pk = pickKey(sitePick, spec);
        expect(pk, kind).not.toBeNull();
        const items = ctxItems.call(editor, pk!, { x: 2, z: 3 });
        expect(items.length, kind).toBeGreaterThan(1);
        expect(items[0]?.head, kind).toBe(true);
        expect(items[0]?.label, kind).not.toBe('Ground');
        expect(
          items.some((it) => typeof it.act === 'function'),
          kind,
        ).toBe(true);
      }

      const measItems = ctxItems.call(editor, 'meas:0', { x: 2, z: 3 });
      expect(measItems[0]).toEqual({ label: 'Measure', head: true });
      expect(measItems.map((it) => it.label)).toEqual(['Measure', 'Delete this measure', 'Clear all measures']);

      const groundItems = ctxItems.call(editor, '', { x: 2, z: 3 });
      expect(groundItems[0]).toEqual({ label: 'Ground', head: true });
      expect(groundItems.some((it) => it.label === 'New building here')).toBe(true);

      indoorSignal.set(true);
      const floorItems = ctxItems.call(editor, '', { x: 2, z: 3 });
      expect(floorItems[0]).toEqual({ label: 'Floor G', head: true });
      expect(floorItems.some((it) => it.label === 'Draw a wall')).toBe(true);
    } finally {
      fixture.destroy();
    }
  });
});
