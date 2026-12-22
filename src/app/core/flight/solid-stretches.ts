import { Vec3 } from '../math3d';
import type { Flight } from '../models';
import type { SiteCollider } from '../sim/collider';

/** A part of the replay where the path is inside a solid of the model; seconds from the first fix (the replay's time). */
export interface SolidStretch {
  from: number;
  to: number;
  /** The moment to look at: inside a solid, nearest to the middle. */
  at: number;
}

/** Metres between two checks: less than a thin wall with the drone's clearance on both sides (2 × 0.15 m). */
const STEP = 0.25;
/** Stretches closer than this are one moment for the pilot, seconds. */
const JOIN_S = 1;

/**
 * Where the replayed path passes through something solid (F-041): the GPS drifted there, or the model has no opening
 * where there is one. It says where to look, not which way to move. The path is checked between the fixes too: a fast
 * drone crosses a wall from one fix to the next. Pure.
 */
export function solidStretches(f: Pick<Flight, 'pts' | 'loc'>, world: Pick<SiteCollider, 'hit'>): SolidStretch[] {
  const runs: number[][] = []; // the times inside a solid, one list per stretch
  const t0 = f.pts[0]?.t ?? 0;
  const check = (p: Vec3, t: number): void => {
    if (!world.hit(p)) return;
    const run = runs.at(-1);
    if (run && t - run.at(-1)! < JOIN_S) run.push(t);
    else runs.push([t]);
  };
  f.loc.forEach((b, i) => {
    const a = f.loc[i - 1],
      t = f.pts[i]!.t - t0;
    if (a) {
      const before = f.pts[i - 1]!.t - t0;
      const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z) / STEP);
      for (let k = 1; k < n; k++) {
        const u = k / n;
        check(new Vec3(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, a.z + (b.z - a.z) * u), before + (t - before) * u);
      }
    }
    check(b, t);
  });
  return runs.map((run) => {
    const from = run[0]!,
      to = run.at(-1)!,
      middle = (from + to) / 2;
    return { from, to, at: run.reduce((best, t) => (Math.abs(t - middle) < Math.abs(best - middle) ? t : best)) };
  });
}
