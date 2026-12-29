import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { RaceService } from './race.service';
import { FlightService } from './flight.service';
import { FrameLoopService } from './frame-loop.service';
import { PlaybackService } from './playback.service';
import { setSiteOrigin, DEFAULT_SITE_ORIGIN } from '../core/constants';
import { setAutoAlign, setActiveGround, setHiddenSite } from '../core/takeoff';
import { racePose } from '../core/racing/race';
import { emptySpec } from '../core/site-spec';
import { CalibrationStore } from '../state/calibration.store';
import { SiteLibraryService } from './site-library.service';
import { SiteService } from './site.service';
describe('racing across loaded/shared flights', () => {
  beforeEach(() => {
    localStorage.clear();
    setSiteOrigin({ lat: 45.4642, lon: 9.19 });
    setAutoAlign(false);
    setActiveGround(null);
  });
  afterEach(() => {
    TestBed.resetTestingModule();
    setSiteOrigin(DEFAULT_SITE_ORIGIN);
  });
  it('replays two pilots together without moving the single-flight clock and round-trips their shared coordinates', () => {
    const race = TestBed.inject(RaceService),
      flights = TestBed.inject(FlightService),
      playback = TestBed.inject(PlaybackService);
    TestBed.tick();
    const a = flights.add('A', [
      { lat: 45.4642, lon: 9.19, alt: 0, t: 0 },
      { lat: 45.4642, lon: 9.1901, alt: 2, t: 2 },
    ]);
    const b = flights.add('B', [
      { lat: 45.4642, lon: 9.19, alt: 0, t: 0 },
      { lat: 45.4642, lon: 9.1901, alt: 2, t: 2 },
    ]);
    TestBed.tick();
    race.set(b.id, { offset: 1, closed: true });
    race.useGate(a.id);
    race.start();
    playback.time = 0.5;
    TestBed.inject(FrameLoopService).runOnce(1, 1, 0);
    expect(race.time).toBe(1);
    expect(playback.time).toBe(0.5);
    expect(racePose(race.tracks()[0]!, race.time)!.x).toBeGreaterThan(racePose(race.tracks()[1]!, race.time)!.x);
    const pack = JSON.parse(JSON.stringify(race.pack()));
    flights.clear();
    race.importPack(pack);
    expect(race.tracks()).toHaveLength(2);
    expect(race.tracks()[1]!.offset).toBe(1);
    expect(race.tracks()[0]!.points[1].x).toBe(a.loc[1]!.x);
    expect(() => race.importPack({ ...pack, frame: 'race-wrong:1000' })).toThrow();
    expect(race.tracks()).toHaveLength(2);
  });
  it('keeps two live feeds independent, hides stale ghosts and retains recordings on disconnect', () => {
    const race = TestBed.inject(RaceService);
    TestBed.tick();
    for (const id of ['a', 'b']) {
      race.livePoint(id, id, { x: 0, y: 1, z: 0, t: 0 });
      race.livePoint(id, id, { x: id === 'a' ? 5 : 10, y: 1, z: 0, t: 1 });
    }
    expect(race.tracks().map((t) => racePose(t, 0)!.x)).toEqual([5, 10]);
    expect(race.stale('a', performance.now() + 6000)).toBe(true);
    race.finishLive('a');
    expect(race.tracks().find((t) => t.id === 'a')!.live).toBe(false);
    expect(race.tracks()).toHaveLength(2);
    race.siteKey.set('race-next');
    TestBed.tick();
    expect(race.tracks()).toHaveLength(0);
  });
  it('exports only the exact local-metre keys from a hidden bando with a GPS reference', () => {
    try {
      const lib = TestBed.inject(SiteLibraryService);
      const site = TestBed.inject(SiteService);
      const cal = TestBed.inject(CalibrationStore);
      const flights = TestBed.inject(FlightService);
      const race = TestBed.inject(RaceService);
      const spec = emptySpec({ lat: 1.2345, lon: 2.3456 }, 'Hidden race site');
      spec.id = 'hidden-race-site';
      spec.privacy = 'hidden';
      spec.calibration = { rot: 0, dx: 0, dz: 0, reference: { lat: 1.23456, lon: 2.34567 } };
      lib.save(spec);
      expect(site.useStored(spec.id)).toBe(true);
      TestBed.tick();
      expect(cal.calibration().reference).toEqual({ lat: 1.23456, lon: 2.34567 });
      const flight = flights.add('Pilot A', [
        { lat: 1.23456, lon: 2.34567, alt: 0, t: 0 },
        { lat: 1.23466, lon: 2.34577, alt: 2, t: 2 },
      ]);
      TestBed.tick();
      race.useGate(flight.id);
      const text = JSON.stringify(race.pack());
      const exported = JSON.parse(text) as {
        gate: Record<string, unknown> | null;
        tracks: (Record<string, unknown> & { points: Record<string, unknown>[] })[];
      };
      expect(Object.keys(exported).sort()).toEqual(['format', 'frame', 'gate', 'tracks', 'version']);
      expect(exported.gate).not.toBeNull();
      expect(Object.keys(exported.gate!).sort()).toEqual([
        'height',
        'minDistance',
        'minSeconds',
        'nx',
        'nz',
        'width',
        'x',
        'y',
        'z',
      ]);
      expect(exported.tracks).toHaveLength(1);
      expect(Object.keys(exported.tracks[0]!).sort()).toEqual([
        'closed',
        'color',
        'id',
        'live',
        'name',
        'offset',
        'points',
        'visible',
      ]);
      for (const point of exported.tracks[0]!.points) {
        expect(Object.keys(point).sort()).toEqual(['t', 'x', 'y', 'z']);
      }
      expect(text).not.toMatch(/reference|1\.23456|2\.34567|"(?:lat|lon)"/);
    } finally {
      setHiddenSite(false);
    }
  });
  it('clears external tracks when the site geometry or model scale changes', () => {
    const lib = TestBed.inject(SiteLibraryService);
    const site = TestBed.inject(SiteService);
    const cal = TestBed.inject(CalibrationStore);
    const race = TestBed.inject(RaceService);
    const spec = emptySpec({ lat: 45.4642, lon: 9.19 }, 'Race yard');
    spec.id = 'race-yard';
    spec.buildings = [
      {
        id: 'hall',
        name: 'Hall',
        pos: { x: 0, z: 0 },
        rotDeg: 0,
        length: 20,
        width: 10,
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
      },
    ];
    lib.save(spec);
    expect(site.useStored(spec.id)).toBe(true);
    TestBed.tick();

    const importedPack = () => ({
      format: 'openbando-race' as const,
      version: 1 as const,
      frame: race.frame(),
      gate: { x: 0, y: 5, z: 0, nx: 1, nz: 0, width: 12, height: 10, minSeconds: 5, minDistance: 30 },
      tracks: [
        {
          id: 'guest-1',
          name: 'Guest',
          color: '#38bdf8',
          offset: 0,
          visible: true,
          closed: false,
          live: false,
          points: [
            { x: 0, y: 2, z: 0, t: 0 },
            { x: 10, y: 2, z: 0, t: 2 },
          ],
        },
      ],
    });

    race.importPack(importedPack());
    expect(race.tracks()).toHaveLength(1);
    expect(race.gate()).not.toBeNull();

    site.editor.commitSite((s) => {
      s.buildings[0]!.length += 4;
    });
    site.applyDraft();
    TestBed.tick();
    expect(race.tracks()).toHaveLength(0);
    expect(race.gate()).toBeNull();

    race.importPack(importedPack());
    expect(race.tracks()).toHaveLength(1);
    cal.setModelScale(1.25);
    TestBed.tick();
    expect(race.tracks()).toHaveLength(0);
    expect(race.gate()).toBeNull();
  });
});
