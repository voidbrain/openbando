import { describe, expect, it } from 'vitest';
import { emptySpec, sanitizeSpec, type SiteSpec } from './site-spec';

/** A site as a file would carry it, with one good building, wall and pad. */
function fileWith(patch: (s: Record<string, unknown>) => void): SiteSpec | null {
  const s = JSON.parse(JSON.stringify(emptySpec({ lat: 0, lon: 0 }, 'test'))) as Record<string, unknown>;
  s['buildings'] = [
    {
      id: 'b1',
      name: 'House',
      pos: { x: 0, z: 0 },
      rotDeg: 0,
      length: 8,
      width: 6,
      levels: [
        {
          baseY: 0,
          height: 3,
          sides: { n: true, s: true, e: true, w: true },
          doors: {},
          partitions: [],
          roof: 'flat',
          roofRise: 0,
        },
      ],
    },
  ];
  s['walls'] = [{ a: { x: 0, z: 0 }, b: { x: 4, z: 0 }, height: 2, thick: 0.3 }];
  s['pads'] = [{ x: 0, z: 0, w: 4, d: 4 }];
  patch(s);
  return sanitizeSpec(s);
}

describe('importing floors, walls and pads', () => {
  it('keeps a well-formed file as it is', () => {
    const out = fileWith(() => undefined)!;
    expect(out.buildings).toHaveLength(1);
    expect(out.walls).toHaveLength(1);
    expect(out.pads).toHaveLength(1);
    expect(out.buildings[0].levels.length).toBeGreaterThan(0);
  });
  it('drops a building without levels', () => {
    const out = fileWith((s) => {
      delete (s['buildings'] as Record<string, unknown>[])[0]['levels'];
    })!;
    expect(out.buildings).toHaveLength(0);
  });
  it('drops an inner wall written as { a, c }', () => {
    const out = fileWith((s) => {
      const lv = ((s['buildings'] as Record<string, unknown>[])[0]['levels'] as Record<string, unknown>[])[0];
      lv['partitions'] = [{ a: { x: 0, z: 0 }, c: { x: 1, z: 1 } }];
    })!;
    expect(out.buildings[0].levels[0].partitions).toEqual([]);
  });
  it('drops a free-standing wall without its ends', () => {
    const out = fileWith((s) => {
      (s['walls'] as unknown[]).push({ height: 2, thick: 0.3 }, { a: { x: 0, z: 0 }, height: 2, thick: 0.3 });
    })!;
    expect(out.walls).toHaveLength(1);
  });
  it('drops a pad that is null', () => {
    const out = fileWith((s) => {
      (s['pads'] as unknown[]).push(null);
    })!;
    expect(out.pads).toHaveLength(1);
  });
});
