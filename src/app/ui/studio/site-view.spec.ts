import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { emptySpec, moveTakeoff, type SiteSpec } from '../../core/site-spec';
import { SiteView } from './site-view';

/** The 3D view with a stand-in renderer (no WebGL here) that records which take-off spots are drawn, each in `showMs`. */
function setup(showMs = 0) {
  vi.useFakeTimers();
  let spent = 0;
  vi.spyOn(performance, 'now').mockImplementation(() => Date.now() + spent);
  const spec = emptySpec();
  const fixture = TestBed.createComponent(SiteView);
  fixture.componentRef.setInput('spec', spec);
  fixture.detectChanges();
  const drawn: number[] = [];
  const idle = (): void => undefined;
  const renderer = {
    show: (s: SiteSpec) => {
      drawn.push(s.droneStart.x);
      spent += showMs;
    },
    setSelection: idle,
    setDrawLine: idle,
    setMeasures: idle,
    setPaths: idle,
    dispose: idle,
  };
  (fixture.componentInstance as unknown as { r: typeof renderer }).r = renderer;
  const moveTo = (x: number): void => {
    const next = structuredClone(spec);
    moveTakeoff(next, { x, z: 0 });
    fixture.componentRef.setInput('spec', next);
    fixture.detectChanges();
  };
  return { drawn, moveTo };
}

describe('the 3D view while an element is dragged', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('rebuilds during a drag that never pauses, not only once it ends (F-021)', () => {
    const { drawn, moveTo } = setup();
    // one second of pointer moves, 20 ms apart
    for (let i = 1; i <= 50; i++) {
      moveTo(i);
      vi.advanceTimersByTime(20);
    }
    expect(drawn.length).toBeGreaterThan(3);
    vi.advanceTimersByTime(1000);
    expect(drawn.at(-1)).toBe(50); // the last position is always drawn
  });

  it('on a slow site rests as long as a rebuild took, and an edit after a pause does not wait for it (F-021)', () => {
    const { drawn, moveTo } = setup(900);
    moveTo(1);
    vi.advanceTimersByTime(60);
    expect(drawn).toEqual([1]);
    moveTo(2); // right after a 900 ms rebuild: the page gets as long to itself
    vi.advanceTimersByTime(800);
    expect(drawn).toEqual([1]);
    vi.advanceTimersByTime(100);
    expect(drawn).toEqual([1, 2]);
    vi.advanceTimersByTime(5000);
    moveTo(3); // one edit after a pause
    vi.advanceTimersByTime(60);
    expect(drawn).toEqual([1, 2, 3]);
  });
});
