import { signal } from '@angular/core';
import type { Drag, EditorHost } from './editor-host';
import { LineGesture } from './line-gesture';

const at = (clientX: number, clientY = 0, more: object = {}): PointerEvent =>
  ({ clientX, clientY, ctrlKey: false, type: 'pointerup', ...more }) as PointerEvent;

describe('LineGesture', () => {
  const fence: Drag = { t: 'fenceDraw', a: { x: 0, z: 0 }, b: { x: 0, z: 0 } };
  const setup = (drag: Drag = fence) => {
    const context = signal<string | null>('fence');
    const host = { drag: signal<Drag | null>(null) };
    const line = new LineGesture(host as unknown as EditorHost, context);
    line.press(at(100));
    host.drag.set(drag);
    return { line, host, context };
  };

  it('keeps the line after a click, until the second press ends it', () => {
    const { line, host } = setup();
    line.track(at(103));
    expect(line.hold(host.drag(), at(103))).toBe(true);
    expect(line.waiting()).toBe(true);
    line.press(at(300));
    line.end();
    expect(line.waiting()).toBe(false);
    expect(line.straight()).toBe(true);
    expect(line.hold(host.drag(), at(300))).toBe(false);
  });

  it('lets a drag finish on its release, even one that comes back to where it started', () => {
    const { line, host } = setup();
    line.track(at(140));
    line.track(at(100));
    expect(line.hold(host.drag(), at(100))).toBe(false);
  });

  it('does not wait after a Ctrl + click, a cancelled press, or a press that drags something else', () => {
    for (const [drag, e] of [
      [fence, at(100, 0, { ctrlKey: true })],
      [fence, at(100, 0, { type: 'pointercancel' })],
      [{ t: 'fenceEnd', i: 0, end: 1 }, at(100)],
    ] as [Drag, PointerEvent][]) {
      const { line, host } = setup(drag);
      expect(line.hold(host.drag(), e)).toBe(false);
    }
  });

  it('drops a waiting line when it is cancelled or its tool is left, not a line being dragged', () => {
    const { line, host, context } = setup();
    expect(line.cancel()).toBe(false);
    line.hold(host.drag(), at(100));
    line.cancelIfLeft();
    expect(host.drag()).not.toBeNull();
    context.set('road');
    line.cancelIfLeft();
    expect(host.drag()).toBeNull();
    expect(line.cancel()).toBe(false);
  });
});
