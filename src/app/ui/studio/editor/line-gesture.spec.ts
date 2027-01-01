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

  describe('chain', () => {
    const wall: Drag = { t: 'wallDraw', a: { x: 0, z: 0 }, b: { x: 0, z: 0 } };
    /** A click at A, then a second click whose release ends the piece at `b`. */
    const second = (drag: Drag, b: { x: number; z: number }) => {
      const s = setup(drag);
      s.line.hold(s.host.drag(), at(100));
      s.line.press(at(300));
      s.line.end();
      const d = { ...drag, b } as Drag;
      s.host.drag.set(d);
      return { ...s, d };
    };

    it('starts the next fence or wall piece at the end of the one just drawn, and keeps it waiting', () => {
      for (const drag of [fence, wall]) {
        const { line, host, d } = second(drag, { x: 5, z: 2 });
        host.drag.set(null);
        line.chain(d);
        expect(host.drag()).toEqual({ t: drag.t, a: { x: 5, z: 2 }, b: { x: 5, z: 2 } });
        expect(line.waiting()).toBe(true);
        expect(line.straight()).toBe(true);
      }
    });

    it('goes on from the last end when the click lands on it again, adding no piece', () => {
      const { line, host, d } = second(fence, { x: 0.2, z: 0 });
      host.drag.set(null);
      line.chain(d);
      expect(host.drag()).toEqual({ t: 'fenceDraw', a: { x: 0, z: 0 }, b: { x: 0, z: 0 } });
      expect(line.waiting()).toBe(true);
    });

    it('starts no chain after a press-drag-release, for other tools, or once the tool was left', () => {
      const dragged = setup();
      dragged.line.track(at(140));
      dragged.host.drag.set(null);
      dragged.line.chain({ ...fence, b: { x: 5, z: 0 } });
      expect(dragged.host.drag()).toBeNull();

      const road = second({ t: 'layer', pts: [{ x: 0, z: 0 }] }, { x: 5, z: 0 });
      road.host.drag.set(null);
      road.line.chain(road.d);
      expect(road.host.drag()).toBeNull();

      const left = second(fence, { x: 5, z: 0 });
      left.host.drag.set(null);
      left.context.set('road');
      left.line.chain(left.d);
      expect(left.host.drag()).toBeNull();
    });

    it('ends on the second click after the chain started, and a cancel drops only the waiting piece', () => {
      const { line, host, d } = second(fence, { x: 5, z: 0 });
      host.drag.set(null);
      line.chain(d);
      line.press(at(400));
      line.end();
      expect(line.waiting()).toBe(false);
      host.drag.set({ t: 'fenceDraw', a: { x: 5, z: 0 }, b: { x: 9, z: 0 } });
      host.drag.set(null);
      line.chain({ t: 'fenceDraw', a: { x: 5, z: 0 }, b: { x: 9, z: 0 } });
      expect(host.drag()).toEqual({ t: 'fenceDraw', a: { x: 9, z: 0 }, b: { x: 9, z: 0 } });
      expect(line.cancel()).toBe(true);
      expect(host.drag()).toBeNull();
    });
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
