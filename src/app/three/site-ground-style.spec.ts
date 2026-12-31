import { afterEach, describe, expect, it, vi } from 'vitest';
import { emptySpec, type SiteSpec } from '../core/site-spec';
import { emptyGrid, setTerrainBase } from '../core/terrain';
import { buildSiteFromSpec } from './site-model';

let bandos = 0;

/** A bando at the neutral test place; `base` says whether its ground was measured there. */
function bando(base: boolean, privacy?: SiteSpec['privacy']): SiteSpec {
  const s = emptySpec({ lat: 45.4642, lon: 9.19 }, 'Ground style');
  // a sculpted hill: without it a bando that has no real ground has no grid to draw on. Each case has its own size,
  // because the picture of the same place and grid is reused
  const half = 20 + 4 * bandos++;
  s.terrain = {
    cell: 2,
    half: { e: half, n: half },
    strokes: [{ op: 'raise', pts: [{ x: 0, z: 0 }], radius: 8, strength: 2 }],
  };
  if (base) {
    s.terrain.base = { source: 'aws-terrarium', key: 'k-style', fetchedAt: 1, datum: 18 };
    setTerrainBase('k-style', new Float32Array(emptyGrid(s.terrain).h.length).fill(1));
  }
  if (privacy) s.privacy = privacy;
  return s;
}

/** The addresses of the pictures asked for while the ground is drawn as satellite. */
function requests(s: SiteSpec): string[] {
  const asked: string[] = [];
  vi.stubGlobal(
    'Image',
    class {
      onerror: (() => void) | null = null;
      set src(url: string) {
        asked.push(url);
        queueMicrotask(() => this.onerror?.());
      }
    },
  );
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
    fillRect: () => undefined,
  } as unknown as CanvasRenderingContext2D);
  buildSiteFromSpec(s).setGroundStyle('satellite');
  return asked;
}

describe('the satellite ground', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('asks for tiles for a bando with a place and real ground', () => {
    expect(requests(bando(true)).length).toBeGreaterThan(0);
  });
  it('asks for none for a hidden place', () => {
    expect(requests(bando(true, 'hidden'))).toEqual([]);
  });
  it('asks for none without real ground', () => {
    expect(requests(bando(false))).toEqual([]);
  });
});
