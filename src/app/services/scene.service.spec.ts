import { TestBed } from '@angular/core/testing';
import * as THREE from 'three';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SceneHost } from '../three/scene-host';
import { ViewStore } from '../state/view.store';
import { SceneService } from './scene.service';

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
