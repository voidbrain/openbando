import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

/** Runs --check in a small repository: one template, and a baseline of 2 buttons and 1 input. */
const check = (t, template) => {
  const cwd = mkdtempSync(join(tmpdir(), 'bricks counts '));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  mkdirSync(join(cwd, 'src/app'), { recursive: true });
  mkdirSync(join(cwd, 'docs'));
  writeFileSync(join(cwd, 'src/app/a.html'), template);
  writeFileSync(join(cwd, 'docs/controls-baseline.json'), '{ "Buttons, all": 2, "Inputs, all": 1 }');
  // A GIT_DIR or GIT_INDEX_FILE of the caller would point git at the caller's repository.
  const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !name.startsWith('GIT_')));
  execFileSync('git', ['init', '-q'], { cwd, env });
  execFileSync('git', ['add', '.'], { cwd, env });
  return spawnSync(process.execPath, [fileURLToPath(new URL('./bricks-counts.mjs', import.meta.url)), '--check'], {
    cwd,
    env,
    encoding: 'utf8',
  });
};
const button = '<button (click)="a > b">Go</button>';

test('the counts of the baseline pass, and a Bricks part is not counted', (t) => {
  const { status, stdout } = check(t, `${button}${button}<input type="text" /><bx-button>Go</bx-button><bx-input />`);
  assert.equal(status, 0);
  assert.match(stdout, /2 buttons, 1 inputs/i);
});

test('one more hand-built button fails and names the Bricks part', (t) => {
  const { status, stderr } = check(t, `${button}${button}${button}<input type="text" />`);
  assert.equal(status, 1);
  assert.match(stderr, /Buttons, all: 3, baseline 2: use bx-button/);
  assert.doesNotMatch(stderr, /Inputs/);
});

test('one more hand-built input fails', (t) => {
  const { status, stderr } = check(t, `${button}${button}<input type="text" /><input type="number" />`);
  assert.equal(status, 1);
  assert.match(stderr, /Inputs, all: 2, baseline 1/);
});

test('a lower count fails until the baseline is lowered with it', (t) => {
  const { status, stderr } = check(t, `${button}<input type="text" />`);
  assert.equal(status, 1);
  assert.match(stderr, /Buttons, all went down to 1 \(baseline 2\): lower it in docs\/controls-baseline\.json/);
});
