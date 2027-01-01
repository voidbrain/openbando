import { signal, type Signal } from '@angular/core';
import type { Drag, EditorHost } from './editor-host';

/** A press that moves further than this (screen pixels) is a drag, as in the 3D view. */
const CLICK_PX = 4;

/** A fence or wall piece shorter than this (metres) is not drawn. */
const MIN_PIECE = 0.5;

/**
 * Drawing a line by click A, live preview, click B, for every line tool (Fence, Wall, Road, Water line, Tunnel, Bridge).
 * The line stays the editor's `drag`, so the tools' previews and commits are those of a press-drag-release: this only
 * decides whether a release finishes it, and keeps it following the pointer until the second click.
 */
export class LineGesture {
  constructor(
    private readonly h: EditorHost,
    /** What is being drawn and where; null while the active tool draws no lines. */
    private readonly context: Signal<string | null>,
  ) {}

  private readonly phase = signal<'press' | 'wait' | 'end'>('press');
  private at = { x: 0, y: 0 };
  private moved = false;
  private startedIn: string | null = null;

  /** A press starts a gesture on the plan or in the 3D view. */
  press(e: PointerEvent): void {
    this.phase.set('press');
    this.at = { x: e.clientX, y: e.clientY };
    this.moved = false;
    this.startedIn = this.context();
  }

  track(e: PointerEvent): void {
    if (Math.hypot(e.clientX - this.at.x, e.clientY - this.at.y) > CLICK_PX) this.moved = true;
  }

  /** Point A is set and the line follows the pointer, with no button held. */
  waiting(): boolean {
    return this.phase() === 'wait' && !!this.h.drag();
  }

  /** The line runs straight from A to the pointer (a road or a canal drawn by a drag follows the way instead). */
  straight(): boolean {
    return this.phase() !== 'press';
  }

  /** The second press: its release finishes the line at B. */
  end(): void {
    this.phase.set('end');
  }

  /** A release: true when it leaves the line waiting for its second click. Ctrl + click is a Mac's right click. */
  hold(d: Drag | null, e: PointerEvent): boolean {
    if (this.waiting()) return true;
    if (this.phase() !== 'press' || this.moved || e.ctrlKey || e.type === 'pointercancel') return false;
    if (!d || !this.startedIn || !['fenceDraw', 'wallDraw', 'bridgeDraw', 'under', 'layer'].includes(d.t)) return false;
    this.phase.set('wait');
    return true;
  }

  /**
   * A release finished the piece `d`: the editor's drag is over, except that a fence or an interior wall drawn by
   * clicks goes on, with the next piece waiting at the end of this one (at its start when the click landed on it
   * again and drew nothing). A drag, and every other line tool, start no chain.
   */
  chain(d: Drag | null): void {
    this.h.drag.set(null);
    if (this.phase() !== 'end' || !d || (d.t !== 'fenceDraw' && d.t !== 'wallDraw')) return;
    if (!this.startedIn || this.context() !== this.startedIn) return;
    const from = Math.hypot(d.b.x - d.a.x, d.b.z - d.a.z) >= MIN_PIECE ? d.b : d.a;
    this.h.drag.set({ t: d.t, a: { ...from }, b: { ...from } });
    this.phase.set('wait');
  }

  /** Drop the waiting line; false when there was none. */
  cancel(): boolean {
    if (!this.waiting()) return false;
    this.h.drag.set(null);
    return true;
  }

  /** Another tool, floor or building was picked: the waiting line belongs to the one before. */
  cancelIfLeft(): void {
    if (this.context() !== this.startedIn) this.cancel();
  }
}
