import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { emptySpec, moveTakeoff, type SiteSpec } from '../../core/site-spec';
import { SiteView } from './site-view';

describe('the 3D view while an element is dragged', () => {
  afterEach(() => vi.useRealTimers());

  it('rebuilds during a drag that never pauses, not only once it ends (F-021)', () => {
    vi.useFakeTimers();
    const spec = emptySpec();
    const fixture = TestBed.createComponent(SiteView);
    fixture.componentRef.setInput('spec', spec);
    fixture.detectChanges();
    // no WebGL here: a stand-in renderer records which take-off spots are drawn
    const drawn: number[] = [];
    const idle = (): void => undefined;
    const renderer = {
      show: (s: SiteSpec) => drawn.push(s.droneStart.x),
      setSelection: idle,
      setDrawLine: idle,
      setMeasures: idle,
      setPaths: idle,
      dispose: idle,
    };
    (fixture.componentInstance as unknown as { r: typeof renderer }).r = renderer;
    // one second of pointer moves, 20 ms apart
    for (let i = 1; i <= 50; i++) {
      const next = structuredClone(spec);
      moveTakeoff(next, { x: i, z: 0 });
      fixture.componentRef.setInput('spec', next);
      fixture.detectChanges();
      vi.advanceTimersByTime(20);
    }
    expect(drawn.length).toBeGreaterThan(3);
    vi.advanceTimersByTime(1000);
    expect(drawn.at(-1)).toBe(50); // the last position is always drawn
  });
});
