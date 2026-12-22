import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { setSiteOrigin } from '../core/constants';
import { toLocalAt } from '../core/geo';
import type { Privacy } from '../core/share';
import { emptySpec, type SiteSpec } from '../core/site-spec';
import { SimRecorder } from '../core/sim/recorder';
import { createDroneState } from '../core/sim/drone-physics';
import { setHiddenSite } from '../core/takeoff';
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
});
