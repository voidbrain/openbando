import { TestBed } from '@angular/core/testing';
import * as THREE from 'three';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setSiteOrigin } from '../core/constants';
import { emptySpec, type BuildingSpec, type SiteSpec } from '../core/site-spec';
import { setAutoAlign, setHiddenSite, setTakeoff } from '../core/takeoff';
import { CalibrationStore } from '../state/calibration.store';
import { ViewStore } from '../state/view.store';
import { isVoidSpec, type SceneHost } from '../three/scene-host';
import type { SiteModel } from '../three/site-model';
import { XRay } from '../three/xray';
import { PANELS } from '../ui/panel-defs';
import { FlightService } from './flight.service';
import { SceneService } from './scene.service';
import { SiteService } from './site.service';

describe('SceneService lookAround', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
    TestBed.resetTestingModule();
  });

  it('switches chase to orbit, resets idle on input, returns after 2.5 s, and keeps Views choices', () => {
    vi.useFakeTimers();
    const scene = TestBed.inject(SceneService);
    const view = TestBed.inject(ViewStore);
    const subject = scene.subject().p;
    const cam = new THREE.PerspectiveCamera();
    cam.position.set(subject.x + 10, subject.y + 5, subject.z + 10);
    const host = {
      mainCamera: cam,
      paths: { group: new THREE.Group(), rebuild: () => undefined },
      drones: { syncSim: () => undefined, syncGhost: () => undefined },
      site: { collider: { cameraGroundAt: () => 0 } },
    } as unknown as SceneHost;
    scene.host = host;
    const step = (dt = 1 / 60): void => {
      (Reflect.get(scene, 'updateCameras') as (this: SceneService, dt: number) => void).call(scene, dt);
    };

    try {
      view.setCameraView('fpv');
      scene.lookAround();
      expect(view.cameraView()).toBe('fpv');

      view.setCameraView('chase');
      if (view.orbitFollow()) view.toggleOrbitFollow();
      expect(view.orbitFollow()).toBe(false);
      const startPos = cam.position.clone();
      scene.lookAround();
      expect(view.cameraView()).toBe('orbit');
      expect(view.orbitFollow()).toBe(true);
      expect(scene.mainOrbit.manual).toBe(false);
      step(0);
      expect(cam.position.distanceTo(startPos)).toBeLessThan(1e-6);

      vi.advanceTimersByTime(2000);
      step();
      expect(view.cameraView()).toBe('orbit');

      scene.noteInput();
      vi.advanceTimersByTime(2000);
      step();
      expect(view.cameraView()).toBe('orbit');

      vi.advanceTimersByTime(600);
      step();
      expect(view.cameraView()).toBe('chase');

      scene.lookAround();
      expect(view.cameraView()).toBe('orbit');
      view.setCameraView('top');
      step();
      vi.advanceTimersByTime(3000);
      step();
      expect(view.cameraView()).toBe('top');
      view.setCameraView('orbit');
      vi.advanceTimersByTime(3000);
      step();
      expect(view.cameraView()).toBe('orbit');
    } finally {
      scene.host = null;
    }
  });
});

describe('SceneService solidly', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    TestBed.resetTestingModule();
  });

  it('shows roofs and un-fades x-ray materials during the call, and restores both afterwards', () => {
    const scene = TestBed.inject(SceneService);
    const originalMaterial = new THREE.MeshStandardMaterial({ color: '#cccccc' });
    const wall = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 0.2), originalMaterial);
    wall.position.set(0, 0, -1);
    wall.updateMatrixWorld(true);
    const roof = new THREE.Group();
    roof.visible = false;
    const hiddenTrees = new Set<string>();
    const site = {
      roof,
      occluders: [wall],
      trees: {
        dec: [{ x: 0, z: -2, h: 2, r: 2 }],
        con: [],
        setHidden: (kind: 'd' | 'c', i: number, hide: boolean) => {
          const key = `${kind}${i}`;
          if (hide) hiddenTrees.add(key);
          else hiddenTrees.delete(key);
        },
      },
    } as unknown as SiteModel;
    const camera = new THREE.PerspectiveCamera();
    camera.updateMatrixWorld(true);
    const xray = new XRay(site);
    const target = new THREE.Vector3(0, 0, -5);
    xray.step(0.5, camera, [target], 1);
    xray.step(0.5, camera, [target], 1);
    xray.step(0.5, camera, [target], 1);
    const fadedMaterial = wall.material as THREE.MeshStandardMaterial;
    expect(fadedMaterial).not.toBe(originalMaterial);
    expect(fadedMaterial.transparent).toBe(true);
    expect(fadedMaterial.opacity).toBeCloseTo(0.12, 6);
    expect(hiddenTrees.has('d0')).toBe(true);

    scene.host = { site } as unknown as SceneHost;
    Reflect.set(scene, 'xray', xray);
    const solidly = Reflect.get(scene, 'solidly') as (this: SceneService, draw: () => void) => void;
    try {
      let called = false;
      solidly.call(scene, () => {
        called = true;
        expect(roof.visible).toBe(true);
        expect(wall.material).toBe(originalMaterial);
        expect((wall.material as THREE.MeshStandardMaterial).transparent).toBe(false);
        expect(hiddenTrees.has('d0')).toBe(false);
      });
      expect(called).toBe(true);
      expect(roof.visible).toBe(false);
      expect(wall.material).toBe(fadedMaterial);
      expect((wall.material as THREE.MeshStandardMaterial).transparent).toBe(true);
      expect(hiddenTrees.has('d0')).toBe(true);

      expect(() =>
        solidly.call(scene, () => {
          expect(roof.visible).toBe(true);
          expect(wall.material).toBe(originalMaterial);
          throw new Error('draw failed');
        }),
      ).toThrow('draw failed');
      expect(roof.visible).toBe(false);
      expect(wall.material).toBe(fadedMaterial);
      expect(hiddenTrees.has('d0')).toBe(true);
    } finally {
      xray.reset();
      scene.host = null;
      Reflect.set(scene, 'xray', null);
    }
  });
});

describe('SceneService turnPath', () => {
  beforeEach(() => {
    localStorage.clear();
    setSiteOrigin({ lat: 45.4642, lon: 9.19 });
    setTakeoff({ x: 0, z: 0 });
    setAutoAlign(false);
    setHiddenSite(false);
  });

  afterEach(() => {
    setSiteOrigin({ lat: 0, lon: 0 });
    setTakeoff({ x: 0, z: 0 });
    setAutoAlign(false);
    setHiddenSite(false);
    TestBed.resetTestingModule();
  });

  it('pivots the active flight path clockwise about its start without moving the start', () => {
    const scene = TestBed.inject(SceneService);
    const flights = TestBed.inject(FlightService);
    const cal = TestBed.inject(CalibrationStore);

    const initialCal = cal.calibration();
    scene.turnPath(45);
    expect(cal.calibration()).toEqual(initialCal);

    const origin = { lat: 45.4642, lon: 9.19 };
    const mLat = 111132;
    const mLon = 111320 * Math.cos((origin.lat * Math.PI) / 180);
    const startLat = origin.lat + 30 / mLat;
    const startLon = origin.lon + 20 / mLon;
    const flight = flights.add('turn-check', [
      { lat: startLat, lon: startLon, alt: 10, t: 0 },
      { lat: startLat + 100 / mLat, lon: startLon, alt: 10, t: 2 },
    ]);
    cal.shift(15, -25);
    TestBed.tick();

    const startBefore = { x: flight.loc[0]!.x, z: flight.loc[0]!.z };
    const endBefore = { x: flight.loc[1]!.x, z: flight.loc[1]!.z };
    expect(startBefore.x).toBeCloseTo(35, 2);
    expect(startBefore.z).toBeCloseTo(-55, 2);
    expect(endBefore.x - startBefore.x).toBeCloseTo(0, 2);
    expect(endBefore.z - startBefore.z).toBeCloseTo(-100, 2);

    const beforeCal = cal.calibration();
    scene.turnPath(0);
    expect(cal.calibration()).toEqual(beforeCal);

    scene.turnPath(90);
    TestBed.tick();
    expect(cal.rot()).toBeCloseTo(beforeCal.rot + 90, 6);
    expect(flight.loc[0]!.x).toBeCloseTo(startBefore.x, 4);
    expect(flight.loc[0]!.z).toBeCloseTo(startBefore.z, 4);
    expect(flight.loc[1]!.x - flight.loc[0]!.x).toBeCloseTo(100, 2);
    expect(flight.loc[1]!.z - flight.loc[0]!.z).toBeCloseTo(0, 2);

    scene.turnPath(-90);
    TestBed.tick();
    expect(cal.rot()).toBeCloseTo(beforeCal.rot, 6);
    expect(flight.loc[0]!.x).toBeCloseTo(startBefore.x, 4);
    expect(flight.loc[0]!.z).toBeCloseTo(startBefore.z, 4);
    expect(flight.loc[1]!.x - flight.loc[0]!.x).toBeCloseTo(0, 2);
    expect(flight.loc[1]!.z - flight.loc[0]!.z).toBeCloseTo(-100, 2);
  });
});

describe('first visit void world and autoOrbit', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    setSiteOrigin({ lat: 0, lon: 0 });
    setTakeoff({ x: 0, z: 0 });
    TestBed.resetTestingModule();
  });

  it('treats only an empty world as void and turns autoOrbit until stopped or a model loads', () => {
    const base = emptySpec({ lat: 0, lon: 0 }, 'Blank site');
    expect(isVoidSpec(base)).toBe(true);
    expect(PANELS.filter((p) => p.visible).map((p) => p.id)).toEqual(['welcome']);

    const shed: BuildingSpec = {
      id: 'b1',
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
          roof: 'flat',
          roofRise: 0,
        },
      ],
    };
    const nonVoid: SiteSpec[] = [
      { ...base, buildings: [shed] },
      { ...base, trees: [{ x: 4, z: 4, h: 6, r: 2, kind: 'd' }] },
      {
        ...base,
        structures: [{ id: 's1', kind: 'chimney', name: 'Stack', x: 5, z: 5, rotDeg: 0, height: 12, size: 1 }],
      },
      { ...base, walls: [{ a: { x: 0, z: 0 }, b: { x: 5, z: 0 }, height: 2, thick: 0.3 }] },
      { ...base, terrain: { cell: 1, half: { e: 60, n: 60 }, strokes: [] } },
    ];
    for (const spec of nonVoid) expect(isVoidSpec(spec)).toBe(false);

    const scene = TestBed.inject(SceneService);
    const site = TestBed.inject(SiteService);
    const view = TestBed.inject(ViewStore);
    const cam = new THREE.PerspectiveCamera();
    scene.host = {
      mainCamera: cam,
      paths: { group: new THREE.Group(), rebuild: () => undefined },
      drones: { syncSim: () => undefined, syncGhost: () => undefined },
      site: { collider: { cameraGroundAt: () => 0 } },
      setSite: () => ({
        group: new THREE.Group(),
        roof: new THREE.Group(),
        collider: { cameraGroundAt: () => 0 },
        setGroundStyle: () => undefined,
      }),
    } as unknown as SceneHost;
    const step = (dt: number): void => {
      (Reflect.get(scene, 'updateCameras') as (this: SceneService, dt: number) => void).call(scene, dt);
    };

    try {
      view.setCameraView('orbit');
      expect(scene.autoOrbit()).toBe(true);
      const th0 = scene.mainOrbit.th;
      step(2);
      expect(scene.mainOrbit.th).toBeCloseTo(th0 + 0.14, 6);

      scene.autoOrbit.set(false);
      const thStopped = scene.mainOrbit.th;
      step(2);
      expect(scene.mainOrbit.th).toBeCloseTo(thStopped, 6);

      site.showVoid();
      expect(scene.autoOrbit()).toBe(true);
      const thVoid = scene.mainOrbit.th;
      step(1);
      expect(scene.mainOrbit.th).toBeCloseTo(thVoid + 0.07, 6);

      site.showTemporary({ ...base, buildings: [shed] });
      expect(scene.autoOrbit()).toBe(false);
      const thLoaded = scene.mainOrbit.th;
      step(2);
      expect(scene.mainOrbit.th).toBeCloseTo(thLoaded, 6);
    } finally {
      scene.host = null;
    }
  });
});
