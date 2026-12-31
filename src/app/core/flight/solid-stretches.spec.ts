import { describe, expect, it } from 'vitest';
import { Vec3 } from '../math3d';
import { SiteCollider, type SolidBox } from '../sim/collider';
import { solidStretches } from './solid-stretches';

/** A straight flight along x at 2 m up, one fix per second, `speed` metres apart. */
const flight = (fixes: number, speed = 1) => ({
  pts: Array.from({ length: fixes }, (_, i) => ({ lat: 0, lon: 0, alt: 0, t: 100 + i })),
  loc: Array.from({ length: fixes }, (_, i) => new Vec3(i * speed, 2, 0)),
});
const wall = (x0: number, x1: number): SolidBox => [x0, x1, 0, 4, -5, 5, false];
const site = (...solids: SolidBox[]) => new SiteCollider(solids);

describe('stretches of a replay inside a solid (F-041)', () => {
  it('finds none on a clear path or with no fixes', () => {
    expect(solidStretches(flight(20), site([5, 8, 3, 4, -5, 5, false]))).toEqual([]);
    expect(solidStretches(flight(0), site(wall(5, 8)))).toEqual([]);
  });

  it('gives the replay times where the path enters and leaves, and the moment to look at between them', () => {
    const [s, ...rest] = solidStretches(flight(20), site(wall(5, 8)));
    expect(rest).toEqual([]);
    expect(s!.from).toBeGreaterThan(4.6);
    expect(s!.from).toBeLessThan(5.1);
    expect(s!.to).toBeGreaterThan(7.9);
    expect(s!.to).toBeLessThan(8.4);
    expect(s!.at).toBeCloseTo(6.5, 0);
  });

  it('finds a thin wall that a fast drone crosses between two fixes', () => {
    const [s] = solidStretches(flight(5, 15), site(wall(22, 22.2)));
    expect(s!.at).toBeCloseTo(22.1 / 15, 1);
  });

  it('joins stretches less than a second apart and keeps the others separate', () => {
    const found = solidStretches(flight(30), site(wall(5, 6), wall(6.8, 8), wall(15, 16)));
    expect(found).toHaveLength(2);
    expect(found[0]!.to).toBeGreaterThan(7.9);
    expect(found[1]!.from).toBeGreaterThan(14.6);
  });

  it('puts the moment inside a solid also when two walls are joined', () => {
    const world = site(wall(5, 5.4), wall(6.2, 6.6));
    const [s] = solidStretches(flight(12), world);
    expect(world.hit(new Vec3(s!.at, 2, 0))).toBe(true);
  });

  it('follows the end of the flight', () => {
    const [s] = solidStretches(flight(7), site(wall(5, 20)));
    expect(s!.to).toBe(6);
  });

  // B-084: the way to a stray fix far away is hundreds of kilometres long; only its part near the solids can hit one
  it('stays quick when a fix is far away, and finds the same moments', () => {
    const f = flight(40);
    f.loc[20] = new Vec3(1_100_000, 80_000, 700_000);
    let checks = 0;
    class Counting extends SiteCollider {
      override hit(p: Vec3): boolean {
        checks++;
        return super.hit(p);
      }
    }
    const found = solidStretches(f, new Counting([wall(5, 8), wall(30, 33)], [[14, 0, 1, 6]]));
    expect(checks).toBeLessThan(2000);
    expect(found.map((s) => Math.round(s.at))).toEqual([7, 14, 32]);
  });

  it('finds a wall on the way to a fix far away and none in one it passes above', () => {
    const f = flight(2);
    f.loc[1] = new Vec3(4000, 2, 0);
    expect(solidStretches(f, site(wall(1000, 1010)))).toHaveLength(1);
    expect(solidStretches(f, site([1000, 1010, 0, 1, -5, 5, false]))).toEqual([]);
  });
});
