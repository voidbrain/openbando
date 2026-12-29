import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { setSiteOrigin } from '../core/constants';
import { toLocalAt } from '../core/geo';
import type { Privacy } from '../core/share';
import { emptySpec, type SiteSpec } from '../core/site-spec';
import { SimRecorder } from '../core/sim/recorder';
import { createDroneState } from '../core/sim/drone-physics';
import { setHiddenSite } from '../core/takeoff';
import { emptyGrid, setTerrainBase } from '../core/terrain';
import { SiteLibraryService } from './site-library.service';
import { SiteService } from './site.service';

/** An invented place in the open sea: no real bando. */
const LAT = 1.23456;
const LON = 2.34567;
const PLACE = /inventata|borgo|finto|1\.23|2\.34/i;

function bando(name: string): SiteSpec {
  const s = emptySpec({ lat: LAT, lon: LON }, name);
  s.id = 'example-borgo-finto';
  s.derivedFrom = { example: 'bandos/borgo-finto.json', release: 2 };
  s.zone = { lat: LAT, lon: LON, halfE: 50, halfN: 50 };
  s.areas = [{ lat: LAT, lon: LON, halfE: 50, halfN: 50 }];
  s.geoCorners = { p1: { lat: LAT, lon: LON }, p2: { lat: LAT, lon: LON } };
  s.calibration = { rot: 0, dx: 0, dz: 0, reference: { lat: LAT, lon: LON } };
  s.structures = [
    { id: 'a', kind: 'bridge', name: 'Via Inventata', x: 0, z: 0, rotDeg: 0, height: 5, size: 7, length: 17 },
    { id: 'b', kind: 'silo', name: 'Silo Borgo Finto', x: 9, z: 0, rotDeg: 0, height: 9, size: 3, nameFromMap: true },
  ];
  return s;
}

const house = (): SiteSpec['buildings'][number] => ({
  id: 'h',
  name: 'h',
  pos: { x: 20, z: 20 },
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
});

describe('a hidden export never tells the place (B-065)', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => {
    setSiteOrigin({ lat: 0, lon: 0 });
    setHiddenSite(false);
  });

  const names = ['Via Inventata 12, Borgo Finto', `${LAT}, ${LON}`];
  const ways: [string, Privacy, boolean][] = [
    ['Export hidden on a placed bando', 'hidden', false],
    ['Export hidden on a hidden bando', 'hidden', true],
    ['Export on a hidden bando', 'exact', true],
  ];
  for (const name of names)
    for (const [way, privacy, hidden] of ways)
      it(`${way}, named "${name}"`, async () => {
        const s = bando(name);
        if (hidden) s.privacy = 'hidden';
        TestBed.inject(SiteLibraryService).save(s);
        const f = (await TestBed.inject(SiteService).exportShared(s.id, privacy))!;
        expect(f.hidden).toBe(true);
        expect(f.name).not.toMatch(PLACE);
        expect(f.name).not.toMatch(/1-23|2-34/); // the digits of a name made of coordinates, as a file name
        expect(f.text).not.toMatch(PLACE);
      });

  /** Every value that could tie two files together: ids, names, terrain keys and times, anywhere in the file. */
  function links(o: unknown, key = ''): string[] {
    if (Array.isArray(o)) return o.flatMap((v) => links(v, key));
    if (o && typeof o === 'object') return Object.entries(o).flatMap(([k, v]) => links(v, k));
    const tie = /^(id|inst|name|key|building|example)$|At$/.test(key);
    return tie && (typeof o === 'string' || typeof o === 'number') ? [`${o}`] : [];
  }

  it('shares no id, time or name with an exact export of the same bando, and imports beside it', async () => {
    const s = bando(names[0]!);
    const block = { id: 'local/via-inventata', v: 1, inst: 'i-1', params: {}, at: { x: 0, z: 0 }, rot: 0 };
    const shop = { ...house(), id: 'b-borgo-1', name: 'Bottega Borgo' }; // from the map, saved before names were marked
    s.buildings = [
      shop,
      {
        ...shop,
        id: 'b-borgo-2',
        name: 'Molino Finto',
        block,
        fixtures: [{ ...s.structures![1]!, id: 'fix-1', name: 'Camino Inventata', block }],
      },
    ];
    s.structures!.push({ ...s.structures![1]!, id: 'c', name: 'Torre Borgo', nameFromMap: undefined, block });
    s.walls = [{ a: { x: 0, z: 0 }, b: { x: 5, z: 0 }, height: 2, thick: 0.2, block }];
    s.trees = [{ x: 9, z: 9, h: 4, r: 1, kind: 'd', block }];
    const outline = [
      { x: 0, z: 0 },
      { x: 5, z: 0 },
      { x: 5, z: 5 },
    ];
    s.underground = [
      { id: 'ug-borgo', name: 'Rifugio Finto', outline, floor: -5, ceiling: -2, shape: 'box', wall: 0.3 },
    ];
    s.takeoffOn = { building: 'b-borgo-2', level: 1 };
    TestBed.inject(SiteLibraryService).save(s);
    const site = TestBed.inject(SiteService);
    const exact = links(JSON.parse((await site.exportShared(s.id, 'exact'))!.text));
    const file = (await site.exportShared(s.id, 'hidden'))!;
    const hidden = links(JSON.parse(file.text));
    expect(exact).toContain('Molino Finto'); // the walk sees them
    expect(exact).toContain('i-1');
    expect(hidden.filter((v) => exact.includes(v))).toEqual([]);
    expect(file.text).not.toMatch(/inventata|borgo|finto/i);

    expect(site.importJson(file.text)).toBe(true);
    const got = site.active();
    expect(got.buildings.map((b) => b.name)).toEqual(['Building 1', 'Building 2']);
    expect(got.structures!.map((x) => x.name)).toEqual(['Bridge', 'Silo', 'Silo']);
    expect(got.underground!.map((u) => u.name)).toEqual(['Underground 1']);
    const ids = [
      ...got.buildings,
      ...got.buildings.flatMap((b) => b.fixtures ?? []),
      ...got.structures!,
      ...got.underground!,
    ];
    expect(new Set(ids.map((x) => x.id)).size).toBe(7);
    expect(got.takeoffOn).toEqual({ building: got.buildings[1]!.id, level: 1 }); // still on the same roof
    expect(TestBed.inject(SiteLibraryService).load(s.id)!.name).toBe(names[0]); // the original stays
  });

  it('an exact export keeps the name and the example it came from', async () => {
    const s = bando(names[0]!);
    TestBed.inject(SiteLibraryService).save(s);
    const f = (await TestBed.inject(SiteService).exportShared(s.id, 'exact'))!;
    expect(f.name).toBe('via-inventata-12-borgo-finto.bando.json');
    const back = JSON.parse(f.text) as SiteSpec;
    expect(back.name).toBe(names[0]);
    expect(back.derivedFrom).toEqual(s.derivedFrom);
  });

  it('a simulator log flown on a hidden bando aligned to a real flight holds only positions near 0, 0', () => {
    const rec = new SimRecorder();
    const drone = createDroneState();
    drone.p.set(30, 5, -40);
    rec.start();
    // as the first real flight leaves it: its first fix, the reference, lies on the pad at the model's centre
    const [x, z] = toLocalAt({ lat: 0, lon: 0 }, LAT, LON, { rot: 0, dx: 0, dz: 0 });
    rec.tick(0.3, drone, 0.5, { rot: 0, dx: -x, dz: -z, reference: { lat: LAT, lon: LON } });
    const fixes = [
      ...rec
        .toCsv()
        .split('\n')
        .slice(1)
        .map((l) => l.split(',').slice(2, 4).map(Number)),
      ...(JSON.parse(rec.toJson()) as { lat: number; lon: number }[]).map((p) => [p.lat, p.lon]),
    ];
    expect(fixes.length).toBeGreaterThan(4);
    for (const [lat, lon] of fixes) {
      expect(lat).toBeCloseTo(40 / 111132, 5); // 40 m north of the model's centre
      expect(lon).toBeCloseTo(30 / 111320, 5); // 30 m east
    }
    // the flight added to the replay still sits where the bando's own alignment puts it
    expect(rec.toGeoSamples()[0]!.lat).toBeGreaterThan(1);
  });

  it('the same for a bando aligned before references were kept, whose shift alone holds the place', () => {
    setHiddenSite(true);
    const rec = new SimRecorder();
    const [x, z] = toLocalAt({ lat: 0, lon: 0 }, LAT, LON, { rot: 0, dx: 0, dz: 0 });
    rec.start();
    rec.tick(0.3, createDroneState(), 0.5, { rot: 0, dx: -x, dz: -z });
    for (const p of JSON.parse(rec.toJson()) as { lat: number; lon: number }[]) {
      expect(p.lat).toBeCloseTo(0, 5);
      expect(p.lon).toBeCloseTo(0, 5);
    }
  });

  it('keeps only the exact expected keys on a hidden copy, dropping calibration and GPS reference', async () => {
    const block = { id: 'local/via-inventata', v: 1, inst: 'i-keys', params: {}, at: { x: 0, z: 0 }, rot: 0 };
    const makeFull = (hidden: boolean): SiteSpec => {
      const s = bando(names[0]!);
      if (hidden) s.privacy = 'hidden';
      s.buildings = [
        {
          ...house(),
          id: 'b-keys',
          name: 'Bottega Borgo',
          nameFromMap: true,
          block,
          fixtures: [{ ...s.structures![1]!, id: 'fix-keys', name: 'Camino Borgo', block }],
        },
      ];
      s.walls = [{ a: { x: 0, z: 0 }, b: { x: 5, z: 0 }, height: 2, thick: 0.2, block }];
      s.trees = [{ x: 9, z: 9, h: 4, r: 1, kind: 'd', block }];
      s.roads = [
        {
          pts: [
            { x: -10, z: 0 },
            { x: 10, z: 0 },
          ],
          width: 4,
          kind: 'road',
        },
      ];
      s.surfaces = [
        {
          pts: [
            { x: 0, z: 0 },
            { x: 6, z: 0 },
            { x: 6, z: 6 },
          ],
          kind: 'gravel',
        },
      ];
      s.waters = [
        {
          pts: [
            { x: -6, z: -6 },
            { x: -2, z: -6 },
            { x: -2, z: -2 },
          ],
          depth: 1.5,
        },
      ];
      s.underground = [
        {
          id: 'ug-keys',
          name: 'Rifugio Borgo',
          outline: [
            { x: 0, z: 0 },
            { x: 5, z: 0 },
            { x: 5, z: 5 },
          ],
          floor: -5,
          ceiling: -2,
          shape: 'box',
          wall: 0.3,
        },
      ];
      s.takeoffOn = { building: 'b-keys', level: 1 };
      s.terrain = {
        cell: 1,
        half: { e: 20, n: 20 },
        base: { source: 'aws-terrarium', key: 'k-keys', fetchedAt: 1, datum: 18 },
        strokes: [],
      };
      setTerrainBase('k-keys', new Float32Array(emptyGrid(s.terrain).h.length).fill(1.5));
      return s;
    };

    const expectedKeys = [
      'bearingDeg',
      'buildings',
      'calibCorners',
      'createdAt',
      'droneStart',
      'extent',
      'genScale',
      'groundColor',
      'id',
      'name',
      'origin',
      'pads',
      'privacy',
      'roads',
      'seed',
      'structures',
      'surfaces',
      'takeoffOn',
      'terrain',
      'trees',
      'underground',
      'version',
      'walls',
      'waters',
    ];

    const lib = TestBed.inject(SiteLibraryService);
    const site = TestBed.inject(SiteService);
    for (const [hidden, mode] of [
      [false, 'hidden'],
      [true, 'exact'],
    ] as const) {
      const s = makeFull(hidden);
      lib.save(s);
      const file = (await site.exportShared(s.id, mode))!;
      const out = JSON.parse(file.text) as Record<string, unknown>;
      expect(Object.keys(out).sort()).toEqual(expectedKeys);
      expect(out['origin']).toEqual({ lat: 0, lon: 0 });
      expect(Object.keys((out['terrain'] as { base: Record<string, unknown> }).base).sort()).toEqual([
        'data',
        'datum',
        'fetchedAt',
        'key',
        'source',
      ]);
      const buildings = out['buildings'] as (Record<string, unknown> & { fixtures: Record<string, unknown>[] })[];
      expect(Object.keys(buildings[0]!).sort()).toEqual([
        'fixtures',
        'id',
        'length',
        'levels',
        'name',
        'pos',
        'rotDeg',
        'width',
      ]);
      expect(Object.keys(buildings[0]!.fixtures[0]!).sort()).toEqual([
        'height',
        'id',
        'kind',
        'name',
        'rotDeg',
        'size',
        'x',
        'z',
      ]);
      const structures = out['structures'] as Record<string, unknown>[];
      expect(Object.keys(structures[1]!).sort()).toEqual(['height', 'id', 'kind', 'name', 'rotDeg', 'size', 'x', 'z']);
      const walls = out['walls'] as Record<string, unknown>[];
      expect(Object.keys(walls[0]!).sort()).toEqual(['a', 'b', 'height', 'thick']);
      const trees = out['trees'] as Record<string, unknown>[];
      expect(Object.keys(trees[0]!).sort()).toEqual(['h', 'kind', 'r', 'x', 'z']);
    }
  });
});
