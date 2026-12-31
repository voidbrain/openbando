import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { emptySpec } from '../../core/site-spec';
import { DownloadService } from '../../services/download.service';
import { ExampleBandosService } from '../../services/example-bandos.service';
import { SiteService } from '../../services/site.service';
import { ToastService } from '../../services/toast.service';
import { StudioPanel } from './studio-panel';

/** The Bandos panel with an invented site and stand-in download and toast handlers. */
function setup(save: DownloadService['save']) {
  vi.spyOn(TestBed.inject(ExampleBandosService), 'load').mockResolvedValue(undefined);
  TestBed.inject(SiteService).active.set(emptySpec({ lat: 45.4642, lon: 9.19 }, 'Test site'));
  vi.spyOn(TestBed.inject(DownloadService), 'save').mockImplementation(save);
  const toasts: string[] = [];
  vi.spyOn(TestBed.inject(ToastService), 'show').mockImplementation((message) => {
    toasts.push(message);
  });
  const fixture = TestBed.createComponent(StudioPanel);
  fixture.detectChanges();
  const exportMesh = (): Promise<void> =>
    (fixture.componentInstance as unknown as { exportMesh(): Promise<void> }).exportMesh();
  return { exportMesh, fixture, toasts };
}

describe('StudioPanel 3D mesh export', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    TestBed.resetTestingModule();
  });

  it('shows the failure toast and no "Exported" toast when a save fails', async () => {
    const { exportMesh, fixture, toasts } = setup(() => {
      throw new Error('save failed');
    });
    try {
      await exportMesh();
      expect(toasts).toEqual([
        'The 3D files could not be written. Try again; if it keeps happening, free some space or use another browser.',
      ]);
      expect(toasts.some((m) => m.includes('Exported'))).toBe(false);
    } finally {
      fixture.destroy();
    }
  });

  it('still shows the "Exported" toast when the export succeeds', async () => {
    const saved: string[] = [];
    const { exportMesh, fixture, toasts } = setup((name) => {
      saved.push(name);
    });
    try {
      await exportMesh();
      expect(saved).toEqual(['Test-site.glb', 'Test-site.stl', 'Test-site.mesh.json']);
      expect(toasts).toEqual(['Exported Test-site.glb, Test-site.stl and Test-site.mesh.json.']);
    } finally {
      fixture.destroy();
    }
  });
});
