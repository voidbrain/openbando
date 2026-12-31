// Across the join: a script as the dev server sends it (inline source map), its V8 coverage, compacted, then read by the
// harness tool into the browser and combined summaries. Two files stand for two e2e shards.
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { transformSync } from 'esbuild';
import { build } from './browser-coverage.mjs';
import { compactBrowserCoverage } from './compact-browser-coverage.mjs';

const SOURCE = 'export function a() {\n  return 1;\n}\nexport function b() {\n  return 2;\n}\n';

test('shards of inline-mapped coverage merge into the browser and combined summaries', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'coverage-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const dir of ['src/app/core', 'coverage/browser']) mkdirSync(join(root, dir), { recursive: true });
  writeFileSync(join(root, 'src/app/core/x.ts'), SOURCE);
  const { code } = transformSync(SOURCE, { loader: 'ts', sourcemap: 'inline', sourcefile: 'src/app/core/x.ts' });

  /** The script with only `ran` called, as Chromium reports it. */
  const shard = (name, ran) => {
    const range = (fn, count) => {
      const startOffset = code.indexOf(`function ${fn}(`);
      return { ranges: [{ startOffset, endOffset: code.indexOf('}', startOffset) + 1, count }] };
    };
    const functions = [
      { ranges: [{ startOffset: 0, endOffset: code.length, count: 1 }] },
      ...['a', 'b'].map((fn) => range(fn, fn === ran ? 1 : 0)),
    ];
    const path = join(root, 'coverage/browser', `${name}.json`);
    const vendor = { url: 'http://localhost:4300/@fs/deps/three.js', source: 'x', functions: [] };
    writeFileSync(path, JSON.stringify([{ url: 'http://localhost:4300/main.js', source: code, functions }, vendor]));
    compactBrowserCoverage(path);
    return readFileSync(path, 'utf8');
  };
  const lines = (r) => [r.browser.covered, r.browser.total, r.combined.covered, r.combined.total];
  // the unit run executed nothing here, and counts only the two returns as lines
  writeFileSync(join(root, 'coverage/lcov.info'), 'SF:src/app/core/x.ts\nDA:2,0\nDA:5,0\nend_of_record\n');
  const cfg = { folders: ['src/app/core/'], browser: {}, combined: {} };

  const raw = shard('one', 'a');
  assert.ok(!raw.includes('sourcesContent') && !raw.includes('base64') && !raw.includes('three.js'));
  const one = build(root, cfg);
  assert.deepEqual([one.unmatched, one.unmapped], [[], []]);
  assert.deepEqual(lines(one).slice(2), [1, 2]);
  assert.ok(one.browser.covered < one.browser.total);

  shard('two', 'b');
  const both = build(root, cfg);
  assert.deepEqual(lines(both).slice(2), [2, 2]);
  assert.equal(both.browser.covered, both.browser.total);
});
