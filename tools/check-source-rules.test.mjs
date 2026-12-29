// Breaks each source rule and sees the refusal; beside it, the form the rule allows (F-100-T04).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { RULES, breaches } from './check-source-rules.mjs';

const SCENE = 'src/app/services/scene.service.ts';
const TOUR = 'src/app/services/tour.service.ts';
const BOX = 'src/app/ui/box.ts';
const FAR = ['12', '3456'].join('.'); // in pieces: check:private reads this file too
const STATIC = 'r.shadowMap.enabled = true; r.shadowMap.autoUpdate = false;';

/** [rule, file, refused, file of the allowed form, allowed] */
const CASES = [
  ['calibration', BOX, 'spec.calibration = c;', 'src/app/services/site.service.ts', 'spec.calibration = c;'],
  ['calibration', BOX, 'spec.calibration.rot = 3;', BOX, 'if (spec.calibration === c) go();'],
  ['lint-disable', BOX, '/* eslint-disable no-console */', BOX, '// eslint-disable-next-line no-console -- the only log'],
  ['lint-disable', BOX, '// eslint-disable-next-line no-console', BOX, 'a(); // eslint-disable-line no-console -- why'],
  ['lint-disable', BOX, '<!-- eslint-disable-next-line x -->', BOX, '<!-- eslint-disable-next-line x -- why -->'],
  ['style-unit', BOX, '<p [style.height]="h()">', BOX, '<p [style.height.px]="h()">'],
  ['style-unit', BOX, "'[style.width]': 'w()'", BOX, `'[style.width]': 'w() + "px"'`],
  ['video-seek', BOX, 'video.currentTime = 3;', 'src/app/services/video.service.ts', 'v.currentTime = 3;'],
  ['video-seek', TOUR, 'video.currentTime = 0;', TOUR, 'film.currentTime = 0;'],
  ['guide-wait', TOUR, 'requestAnimationFrame(next);', TOUR, 'await this.sleep(20);'],
  ['static-shadows', BOX, 'r.shadowMap.enabled = true;', BOX, `${STATIC} r.shadowMap.needsUpdate = true;`],
  ['static-shadows', BOX, 'r.shadowMap.autoUpdate = true;', BOX, 'r.shadowMap.needsUpdate = true;'],
  ['static-shadows', BOX, STATIC, BOX, `${STATIC} r.shadowMap.needsUpdate = true;`],
  ['camera-ground', SCENE, 'site.collider.groundAt(x, z)', SCENE, 'site.collider.cameraGroundAt(x, z)'],
  ['local-listener', 'tools/a.mjs', 'server.listen(8080)', 'tools/a.mjs', "server.listen(8080, '127.0.0.1')"],
  ['local-listener', 'tools/a.mjs', 'server.listen(port, () => 1)', 'tools/a.mjs', 'server.listen(port, host, () => 1)'],
  ['local-listener', 'tools/a.py', "'--ws-host', default='0.0.0.0'", 'tools/a.py', "'--ws-host', default='127.0.0.1'"],
  ['local-listener', 'tools/a.ts', "env['RACE_HOST'] ?? '::'", 'tools/a.ts', "env['RACE_HOST'] ?? '127.0.0.1'"],
  ['neutral-place', 'src/a.spec.ts', `{ lat: ${FAR}, lon: 65.4321 }`, 'src/a.spec.ts', '{ lat: 45.4642, lon: 9.19 }'],
  ['storage-write', BOX, "localStorage.setItem('bando', text);", 'src/app/services/storage.service.ts', 'localStorage.setItem(k, v);'],
  ['native-dialog', BOX, "confirm('Delete it?')", BOX, "confirm(tr('Delete it?'))"],
  ['native-dialog', BOX, 'window.prompt(`Name ${n}`)', BOX, 'window.prompt(tr(`Name ${n}`))'],
  ['effect-guard', BOX, 'effect(() => { if (r) r.spin = this.spin(); });', BOX, 'effect(() => { const on = this.spin(); if (r) r.spin = on; });'],
  ['effect-guard', BOX, 'effect(() => { if (!this.r) return; this.r.set(this.a.b()); });', BOX, 'effect(() => { const b = this.a.b(); if (!this.r) return; this.r.set(b); });'],
  ['effect-guard', BOX, 'effect(() => { if (r) { r.spin = this.spin(); } });', BOX, 'effect(() => { if (this.on()) r.spin = this.spin(); });'],
  ['library-ready', 'src/app/app.config.ts', 'provideAppInitializer(async () => { inject(LibraryStore).init(); })', 'src/app/app.config.ts', 'provideAppInitializer(async () => { await inject(LibraryStore).init(); })'],
  ['neutral-place', 'e2e/a.e2e.ts', `'${FAR}, 65.4321'`, 'e2e/a.e2e.ts', "'1.0010, 1.0010'"],
];

for (const [name, file, bad, where, good] of CASES)
  test(`${name}: refuses ${bad}`, () => {
    assert.deepEqual(
      breaches(file, `\n${bad}\n`).map((b) => [b.name, b.line]),
      [[name, name === 'library-ready' ? 1 : 2]],
    );
    assert.deepEqual(breaches(where, `${good}\n`), []);
  });

test('every rule has a case', () => {
  assert.deepEqual([...new Set(CASES.map(([name]) => name))].sort(), RULES.map((r) => r.name).sort());
});
