import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { boundingZone } from '../core/areas';
import { setSiteOrigin } from '../core/constants';
import { emptySpec, sanitizeSpec, type ZoneSpec } from '../core/site-spec';
import { shareCopy } from '../core/share';
import { siteGround } from '../core/site-ground';
import { getTerrainBase } from '../core/terrain';
import { toLocal } from '../core/geo';
import { ElevationService } from './elevation.service';
import { FlightService } from './flight.service';
import { GeoService, type Footprint } from './geo.service';
import { autoAlignFlights, setHiddenSite, setTakeoff } from '../core/takeoff';
import { CalibrationStore } from '../state/calibration.store';
import { SiteLibraryService } from './site-library.service';
import { SiteService } from './site.service';
import { StudioService } from './studio.service';
import { ToastService } from './toast.service';

describe("SiteService: the pilot's path alignment", () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => {
    setSiteOrigin({ lat: 0, lon: 0 });
    setTakeoff({ x: 0, z: 0 });
    setHiddenSite(false);
  });

  it('a pin placed on the path survives Save and further edits (it used to jump back)', () => {
    const lib = TestBed.inject(SiteLibraryService);
    const spec = emptySpec({ lat: 45.46, lon: 9.19 }, 'Test bando');
    spec.id = 'test-1';
    lib.save(spec);
    const site = TestBed.inject(SiteService);
    const cal = TestBed.inject(CalibrationStore);
    site.useStored('test-1');
    TestBed.tick();
    const base = cal.calibration();

    cal.shift(5, 3); // what placing a pin does
    TestBed.tick();
    const pinned = cal.calibration();
    expect(pinned).not.toEqual(base);

    site.saveDraft(); // re-applies the spec
    TestBed.tick();
    expect(cal.calibration()).toEqual(pinned);

    site.editor.commitSite((s) => {
      s.name = 'renamed';
    });
    site.applyDraft();
    TestBed.tick();
    expect(cal.calibration()).toEqual(pinned); // an ordinary edit does not move the path either

    // and it is remembered with the bando: another session loads the same alignment
    cal.apply(base); // (the live store of a fresh session starts from something else)
    site.useStored('test-1');
    TestBed.tick();
    expect(cal.calibration()).toEqual(pinned);
    expect(lib.load('test-1')!.calibration).toEqual(pinned);
  });
  it('preserves a hidden GPS reference and pin shift across saving and loading without sharing it', () => {
    const lib = TestBed.inject(SiteLibraryService);
    const spec = emptySpec({ lat: 0, lon: 0 }, 'Hidden test');
    spec.id = 'hidden-reference-test';
    spec.privacy = 'hidden';
    spec.droneStart = { x: 40, z: -50 };
    lib.save(spec);
    const site = TestBed.inject(SiteService),
      cal = TestBed.inject(CalibrationStore),
      flights = TestBed.inject(FlightService);
    site.useStored(spec.id);
    TestBed.tick();
    const first = { lat: 45, lon: 9, alt: 0, t: 0 },
      second = { lat: 45.001, lon: 9, alt: 1, t: 1 };
    flights.add('test', [first, second]);
    TestBed.tick();
    cal.shift(0, 10);
    TestBed.tick();
    const saved = cal.calibration(),
      expected = toLocal(second.lat, second.lon, saved);
    expect(saved.reference).toEqual({ lat: first.lat, lon: first.lon });
    site.saveDraft();
    TestBed.tick();
    const roundTrip = sanitizeSpec(JSON.parse(JSON.stringify(lib.load(spec.id))))!;
    expect(roundTrip.calibration).toEqual(saved);
    expect(shareCopy(roundTrip, 'hidden', null).calibration).toBeUndefined();
    cal.reset();
    site.useStored(spec.id);
    TestBed.tick();
    expect(cal.calibration()).toEqual(saved);
    expect(toLocal(second.lat, second.lon, cal.calibration())).toEqual(expected);
  });

  it('keeps first-flight alignment available after a live feed, save and reload', () => {
    const lib = TestBed.inject(SiteLibraryService);
    const spec = emptySpec({ lat: 0, lon: 0 }, 'Hidden live-first test');
    spec.id = 'hidden-live-first';
    spec.privacy = 'hidden';
    spec.droneStart = { x: 40, z: -50 };
    lib.save(spec);
    const site = TestBed.inject(SiteService),
      flights = TestBed.inject(FlightService);
    site.useStored(spec.id);
    TestBed.tick();
    const points = [
      { lat: 45, lon: 9, alt: 0, t: 0 },
      { lat: 45.001, lon: 9, alt: 1, t: 1 },
    ];
    flights.add('live', points, null, { live: true });
    TestBed.tick();
    site.saveDraft();
    TestBed.tick();
    site.useStored(spec.id);
    TestBed.tick();
    expect(autoAlignFlights()).toBe(true);
    const flight = flights.add('recorded', points);
    expect(flight.loc[0]!.x).toBeCloseTo(40, 4);
    expect(flight.loc[0]!.z).toBeCloseTo(-50, 4);
  });

  it('generates multiple areas in one boundingZone request and honours fillGaps', async () => {
    const M_LAT = 111132;
    const areaA: ZoneSpec = { lat: 45.4642, lon: 9.19, halfE: 40, halfN: 40 };
    const areaB: ZoneSpec = { lat: 45.4642 - 200 / M_LAT, lon: 9.19, halfE: 40, halfN: 40 };
    const box = boundingZone([areaA, areaB]);
    const footprintAt = (lat: number, lon: number, name: string): Footprint => {
      const dLat = 5 / M_LAT;
      const dLon = 5 / (111320 * Math.cos((lat * Math.PI) / 180));
      return {
        name,
        dx: 10,
        dz: 10,
        headingDeg: 90,
        ring: [
          [lon - dLon, lat - dLat],
          [lon + dLon, lat - dLat],
          [lon + dLon, lat + dLat],
          [lon - dLon, lat + dLat],
        ],
      };
    };

    const geo = TestBed.inject(GeoService);
    const elevation = TestBed.inject(ElevationService);
    const studio = TestBed.inject(StudioService);
    const site = TestBed.inject(SiteService);
    const lib = TestBed.inject(SiteLibraryService);
    const areaSpy = vi.spyOn(geo, 'areaData').mockImplementation(async () => ({
      footprints: [
        footprintAt(areaA.lat, areaA.lon, 'North'),
        footprintAt(box.lat, box.lon, 'Gap'),
        footprintAt(areaB.lat, areaB.lon, 'South'),
      ],
      trees: [
        { x: 20, z: -100, h: 8, r: 2, kind: 'd' },
        { x: 20, z: 0, h: 8, r: 2, kind: 'd' },
        { x: 20, z: 100, h: 8, r: 2, kind: 'd' },
      ],
      roads: [],
      surfaces: [],
      waters: [],
      structures: [],
      partial: false,
    }));
    const elevSpy = vi.spyOn(elevation, 'fetchBase').mockRejectedValue(new Error('offline'));
    try {
      studio.create();
      studio.name.set('Split areas');
      studio.zone.set(areaA);
      studio.addArea();
      studio.zone.set(areaB);
      studio.fillGaps.set(false);
      await studio.generate();

      expect(areaSpy).toHaveBeenCalledTimes(1);
      expect(areaSpy).toHaveBeenCalledWith(
        expect.closeTo(box.lat, 6),
        expect.closeTo(box.lon, 6),
        expect.closeTo(box.halfE, 1),
        expect.closeTo(box.halfN, 1),
        0,
      );
      const noGaps = site.active();
      expect(noGaps.fillGaps).toBe(false);
      expect(noGaps.areas).toEqual([areaA, areaB]);
      expect(noGaps.buildings.map((b) => b.name)).toEqual(['North', 'South']);
      expect(noGaps.trees.map((t) => t.z)).toEqual([-100, 100]);
      expect(lib.load(noGaps.id)?.fillGaps).toBe(false);
      expect(lib.load(noGaps.id)?.areas).toEqual([areaA, areaB]);

      areaSpy.mockClear();
      studio.create();
      studio.name.set('Merged areas');
      studio.zone.set(areaA);
      studio.addArea();
      studio.zone.set(areaB);
      studio.fillGaps.set(true);
      await studio.generate();

      expect(areaSpy).toHaveBeenCalledTimes(1);
      const filled = site.active();
      expect(filled.fillGaps).toBe(true);
      expect(filled.areas).toEqual([areaA, areaB]);
      expect(filled.buildings.map((b) => b.name)).toEqual(['North', 'Gap', 'South']);
      expect(filled.trees.map((t) => t.z)).toEqual([-100, 0, 100]);
      expect(lib.load(filled.id)?.fillGaps).toBe(true);

      studio.edit(noGaps.id);
      expect(studio.fillGaps()).toBe(false);
      expect(studio.areas()).toEqual([areaA, areaB]);
      studio.edit(filled.id);
      expect(studio.fillGaps()).toBe(true);
    } finally {
      areaSpy.mockRestore();
      elevSpy.mockRestore();
    }
  });
});

describe('SiteService: Alt+click on the scene', () => {
  beforeEach(() => localStorage.clear());

  it('names the new bando "New bando" and asks no address service', async () => {
    const fetchSpy = vi.fn(async () => ({ ok: false, status: 500, json: async () => ({}) }));
    vi.stubGlobal('fetch', fetchSpy);
    const geo = TestBed.inject(GeoService);
    const elevation = TestBed.inject(ElevationService);
    const site = TestBed.inject(SiteService);
    const areaSpy = vi.spyOn(geo, 'areaData').mockResolvedValue({
      footprints: [],
      trees: [],
      roads: [],
      surfaces: [],
      waters: [],
      structures: [],
      partial: false,
    });
    const elevSpy = vi.spyOn(elevation, 'fetchBase').mockRejectedValue(new Error('offline'));
    try {
      await site.generateFromPoint(45.4642, 9.19);
      const asked = fetchSpy.mock.calls.map((c) => String((c as unknown[])[0]));
      expect(asked.filter((u) => u.includes('nominatim'))).toEqual([]);
      expect(site.active().name).toBe('New bando');
    } finally {
      areaSpy.mockRestore();
      elevSpy.mockRestore();
      vi.unstubAllGlobals();
    }
  });
});

describe('SiteService: real terrain base heights', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    setSiteOrigin({ lat: 0, lon: 0 });
    setTakeoff({ x: 0, z: 0 });
    setHiddenSite(false);
    TestBed.resetTestingModule();
  });

  it('keeps real terrain base heights in the registry so the serialised spec stays small', async () => {
    const tilePx = new Uint8ClampedArray(256 * 256 * 4);
    for (let y = 0; y < 256; y++) {
      for (let x = 0; x < 256; x++) {
        const k = (y * 256 + x) * 4;
        tilePx[k] = 128;
        tilePx[k + 1] = 100 + Math.floor(y / 8);
        tilePx[k + 2] = 0;
        tilePx[k + 3] = 255;
      }
    }
    const fetchTile = vi.fn(async () => ({ ok: true, status: 200, blob: async () => new Blob(['tile']) }));
    const decodeBitmap = vi.fn(async () => ({ width: 256, height: 256 }));
    vi.stubGlobal('fetch', fetchTile);
    vi.stubGlobal('createImageBitmap', decodeBitmap);
    vi.stubGlobal(
      'OffscreenCanvas',
      class {
        constructor(
          public width: number,
          public height: number,
        ) {}
        getContext() {
          return {
            drawImage: () => undefined,
            getImageData: () => ({ data: tilePx }),
          };
        }
      },
    );

    const lib = TestBed.inject(SiteLibraryService);
    const site = TestBed.inject(SiteService);
    const origin = { lat: 45.4642, lon: 9.19 };
    const spec = emptySpec(origin, 'Milan terrain test');
    spec.id = 'real-terrain-size';
    spec.zone = { lat: origin.lat, lon: origin.lon, halfE: 100, halfN: 100 };
    lib.save(spec);
    site.useStored(spec.id);

    const done = await site.loadRealGround();
    expect(TestBed.inject(ToastService).message(), 'what the pilot reads').toContain('Real ground loaded');
    expect(done).toBe(true);

    const loaded = site.active();
    const base = loaded.terrain?.base;
    expect(base?.source).toBe('aws-terrarium');
    expect(base?.data).toBeUndefined();
    expect(base?.datum).toBeGreaterThanOrEqual(100);
    expect(base?.datum).toBeLessThanOrEqual(132);

    const heights = getTerrainBase(base!.key);
    expect(heights).toBeInstanceOf(Float32Array);
    expect(heights!.length).toBe(241 * 241);
    expect(siteGround(loaded).at(0, 0)).toBeCloseTo(0, 3);

    const serialized = JSON.stringify(loaded);
    expect(serialized.length).toBeLessThan(4000);
    expect(serialized.length).toBeLessThan(heights!.byteLength / 50);
  });
});
