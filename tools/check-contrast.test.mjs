import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./check-contrast.mjs', import.meta.url));

const stylesWith = (accentInk) => `:root {
  --bg: #000000;
  --panel-solid: #000000;
  --control: #000000;
  --control-hover: #000000;
  --field: #000000;
  --panel: #000000;
  --overlay: #000000;
  --overlay-soft: #000000;
  --badge: #000000;
  --text: #ffffff;
  --dim: #ffffff;
  --warn: #ffffff;
  --danger: #ffffff;
  --accent: #000000;
  --accent-ink: ${accentInk};
}
`;

const runWith = (t, accentInk) => {
  const dir = mkdtempSync(join(tmpdir(), 'contrast-check-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, 'tools'));
  mkdirSync(join(dir, 'src'));
  mkdirSync(join(dir, 'design-system'));
  copyFileSync(script, join(dir, 'tools/check-contrast.mjs'));
  writeFileSync(join(dir, 'src/styles.scss'), stylesWith(accentInk));
  writeFileSync(join(dir, 'design-system/tokens.json'), JSON.stringify({ color: { tokens: [] } }));
  return spawnSync(process.execPath, [join(dir, 'tools/check-contrast.mjs')], { encoding: 'utf8' });
};

test('check-contrast.mjs enforces the AA 4.5:1 threshold (rejects 4.43:1, accepts 4.56:1)', (t) => {
  // #737373 on #000000 has WCAG contrast 4.43:1 (< 4.5:1); lowering the threshold below 4.5 would let this pass.
  const below = runWith(t, '#737373');
  assert.equal(below.status, 1);
  assert.match(below.stderr, /accent-ink on accent over #000000: 4\.43:1 < 4\.5:1/);

  // #757575 on #000000 has WCAG contrast 4.56:1 (>= 4.5:1).
  const above = runWith(t, '#757575');
  assert.equal(above.status, 0);
  assert.match(above.stdout, /37 shared text\/surface contrast pairs passed \(AA 4\.5:1\)/);
});

test('check-contrast.mjs passes on the repository styles at AA 4.5:1', () => {
  const res = spawnSync(process.execPath, [script], { encoding: 'utf8' });
  assert.equal(res.status, 0);
  assert.match(res.stdout, /\d+ shared text\/surface contrast pairs passed \(AA 4\.5:1\)/);
});
