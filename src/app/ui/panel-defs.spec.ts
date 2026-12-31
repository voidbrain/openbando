import { describe, expect, it } from 'vitest';
import { PANEL_BY_ID, PANELS, cascadeIndex, firstBox, type PanelId } from './panel-defs';

describe('panels on a narrow screen (B-074)', () => {
  it.each(PANELS.map((p) => [p.id, p] as const))('%s opens fully inside a 390 px screen', (_id, def) => {
    for (const cascade of [0, 26, 52]) {
      const b = firstBox(def, cascade, 390);
      expect(b.left).toBeGreaterThanOrEqual(0);
      expect(b.left + b.width).toBeLessThanOrEqual(390);
    }
  });
  it('keeps the anchored place on a wide screen', () => {
    expect(
      firstBox(
        PANELS.find((p) => p.id === 'radio')!,
        0,
        1280,
      ),
    ).toEqual({ left: 280, width: 280 });
    expect(
      firstBox(
        PANELS.find((p) => p.id === 'speed')!,
        0,
        1280,
      ),
    ).toEqual({ left: 1280 - 12 - 170, width: 170 });
  });
});

const layout = (on: Partial<Record<PanelId, { z?: number; x?: number }>>) =>
  Object.fromEntries(
    PANELS.map((p) => [
      p.id,
      { visible: p.id in on, x: on[p.id]?.x ?? null, y: on[p.id]?.x ?? null, z: on[p.id]?.z ?? 10 },
    ]),
  ) as Parameters<typeof cascadeIndex>[1];

describe('panels opened at the same place', () => {
  it('step aside in the order they were opened', () => {
    const l = layout({ vpOrbit: { z: 12 }, vpChase: { z: 11 }, vpTop: { z: 14 } });
    expect(cascadeIndex('vpChase', l)).toBe(0);
    expect(cascadeIndex('vpOrbit', l)).toBe(1);
    expect(cascadeIndex('vpTop', l)).toBe(2);
  });
  it('a dragged or hidden panel does not count, nor one at another place', () => {
    const l = layout({ vpOrbit: { z: 12, x: 300 }, vpChase: { z: 13 }, speed: { z: 11 } });
    expect(cascadeIndex('vpChase', l)).toBe(0);
    expect(cascadeIndex('vpFpv', l)).toBe(0);
  });
});

describe('removed Map north panel', () => {
  it('has no panel with the id compass (north is shown by the fixed camera-compass widget)', () => {
    const ids: readonly string[] = PANELS.map((p) => p.id);
    expect(ids).not.toContain('compass');
    expect('compass' in PANEL_BY_ID).toBe(false);
    expect(PANELS.some((p) => /map north/i.test(p.title))).toBe(false);
  });
});
