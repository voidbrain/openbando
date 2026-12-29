import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const check = (t, styles) => {
  const dir = mkdtempSync(join(tmpdir(), 'css vars ')); // a space in the path, as in a real folder
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, 'a.scss'), styles);
  return spawnSync(process.execPath, [fileURLToPath(new URL('./check-css-vars.mjs', import.meta.url)), dir], {
    encoding: 'utf8',
  });
};

test('a var() that is declared nowhere and has no fallback fails, with its place', (t) => {
  const { status, stderr } = check(t, ':root { --known: 4px; }\n.a { gap: var(--known); }\n.b { gap: var(--lost); }\n');
  assert.equal(status, 1);
  assert.match(stderr, /a\.scss:3: var\(--lost\)/);
  assert.doesNotMatch(stderr, /--known/);
});

test('a declared var() and one with a fallback pass', (t) => {
  const { status, stdout } = check(t, ':root { --known: 4px; }\n.a { gap: var(--known) var(--lost, 2px); }\n');
  assert.equal(status, 0);
  assert.match(stdout, /^2 var\(\) uses in 1 files/);
});
