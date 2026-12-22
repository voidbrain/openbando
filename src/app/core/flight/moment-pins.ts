/**
 * Pins at moments of a flight (B-017): GPS drifts by several metres over a flight, in a direction that changes, so no
 * single shift or turn of the path fits it everywhere. The pilot stops the replay where the video shows clearly where the
 * drone is and puts it there; each pin is the offset, in model metres, at its moment. The start is a pin of its own with
 * no offset (the take-off is already placed: on the pad, or by the start pin), unless a pin is within half a second of it;
 * between two pins the offset blends linearly, after the last it holds. Pure.
 */
export interface MomentPin {
  /** Seconds from the flight's first fix (the replay's time). */
  t: number;
  dx: number;
  dz: number;
  /** Height offset, metres (F-040); absent in pins saved before it: 0. */
  dy?: number;
}

/** An offset at a moment: across the ground and in height. */
export interface PinOffset {
  dx: number;
  dy: number;
  dz: number;
}

/**
 * The offset the pins give at time `t`. No pins: none. The height blends only through the pins that carry one: a pin
 * saved without a height (across the ground only) keeps the height the others give there (F-040-T01).
 */
export function pinOffset(pins: readonly MomentPin[], t: number): PinOffset {
  if (!pins.length) return { dx: 0, dy: 0, dz: 0 };
  const [dx, dz] = blend(
    pins.map((p) => ({ t: p.t, v: [p.dx, p.dz] })),
    t,
    2,
  );
  const [dy] = blend(
    pins.flatMap((p) => (p.dy === undefined ? [] : [{ t: p.t, v: [p.dy] }])),
    t,
    1,
  );
  return { dx: dx!, dy: dy!, dz: dz! };
}

/** Values at moments, blended linearly at `t`: the take-off (0) first unless a moment is within half a second of it. */
function blend(at: readonly { t: number; v: number[] }[], t: number, n: number): number[] {
  const start = at.some((p) => p.t <= 0.5) ? [] : [{ t: 0, v: Array<number>(n).fill(0) }]; // the take-off stays where it was placed
  const sorted = [...start, ...at].sort((a, b) => a.t - b.t);
  const first = sorted[0]!,
    last = sorted.at(-1)!;
  if (t <= first.t) return first.v;
  if (t >= last.t) return last.v;
  const i = sorted.findIndex((p) => p.t > t),
    a = sorted[i - 1]!,
    b = sorted[i]!;
  const u = (t - a.t) / (b.t - a.t);
  return a.v.map((x, k) => x + (b.v[k]! - x) * u);
}

/**
 * Pin the moment `t` so the drone stands at `at` there: the new pin's offset is what is still missing after the pins
 * already in place (`from` is where the path puts the drone at `t` with them). A pin within half a second of another
 * replaces it.
 */
export function addPin(
  pins: readonly MomentPin[],
  t: number,
  from: { x: number; y?: number; z: number },
  at: { x: number; y?: number; z: number },
): MomentPin[] {
  const now = pinOffset(pins, t);
  // a height given on both sides moves the drone up or down too (F-040), and is kept even when it is back to 0
  // (F-040-T01); a click on the ground keeps the height
  const height = from.y !== undefined && at.y !== undefined;
  const dy = height ? now.dy + at.y! - from.y! : now.dy;
  const pin: MomentPin = { t, dx: now.dx + at.x - from.x, dz: now.dz + at.z - from.z, ...(height || dy ? { dy } : {}) };
  return [...pins.filter((p) => Math.abs(p.t - t) >= 0.5), pin].sort((a, b) => a.t - b.t);
}

/** Pins as saved (a JSON list), kept only when well formed. */
export function sanitizePins(raw: unknown): MomentPin[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (p): p is MomentPin =>
        !!p && typeof p === 'object' && [p.t, p.dx, p.dz].every((v) => typeof v === 'number' && Number.isFinite(v)),
    )
    .map((p) => ({
      t: p.t,
      dx: Math.max(-500, Math.min(500, p.dx)),
      dz: Math.max(-500, Math.min(500, p.dz)),
      ...(typeof p.dy === 'number' && Number.isFinite(p.dy) ? { dy: Math.max(-200, Math.min(200, p.dy)) } : {}),
    }))
    .sort((a, b) => a.t - b.t);
}
