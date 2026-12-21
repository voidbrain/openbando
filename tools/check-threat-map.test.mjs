// The threat-map checker on invented maps, each in its own temporary repository root (F-056-T01).
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const TOOL = fileURLToPath(new URL('./check-threat-map.mjs', import.meta.url));
const HEAD = '# Threats\n\n| Risk | Control | Evidence |\n|---|---|---|\n';

/** Runs the checker on a root with one test file, one open record (F-901) and one archived record (F-902). */
function check(t, map) {
  const root = mkdtempSync(join(tmpdir(), 'threat-map-'));
  t.after(() => rmSync(root, { recursive: true }));
  const files = {
    'src/limits.spec.ts': '',
    'docs/work/records/F-901.json': '{ "id": "F-901" }',
    'docs/archive/backlog-2026.md': '## Closed 2026-01-02\n\n### F-902\n',
  };
  if (map !== null) files['docs/security/threats.md'] = map;
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), text);
  }
  const run = spawnSync(process.execPath, [TOOL, root], { encoding: 'utf8' });
  return { status: run.status, output: run.stdout + run.stderr };
}

test('a map whose rows cite an existing test or an open gap record passes', (t) => {
  const { status, output } = check(
    t,
    `${HEAD}| Prompt injection | limits | \`src/limits.spec.ts\` |\n| Cost abuse | none yet | gap F-901 |\n`,
  );
  assert.equal(status, 0, output);
  assert.match(output, /2 row\(s\)/);
});

test('a row with neither a test nor a gap record fails', (t) => {
  const { status, output } = check(t, `${HEAD}| Prompt injection | limits | \`src/limits.ts\` looks fine |\n`);
  assert.equal(status, 1, output);
  assert.match(output, /Prompt injection: .*neither/);
});

test('a cited test file that does not exist fails, even beside an open gap', (t) => {
  const { status, output } = check(t, `${HEAD}| Key exposure | server side | \`src/gone.spec.ts\`, gap F-901 |\n`);
  assert.equal(status, 1, output);
  assert.match(output, /Key exposure: .*src\/gone\.spec\.ts/);
});

test('a gap that cites a closed record fails, even beside an existing test', (t) => {
  const { status, output } = check(t, `${HEAD}| Cost abuse | none yet | \`src/limits.spec.ts\`, gap F-902 |\n`);
  assert.equal(status, 1, output);
  assert.match(output, /Cost abuse: .*F-902/);
});

test('a map without any evidence row fails', (t) => {
  const { status, output } = check(t, '# Threats\n\nNothing yet.\n');
  assert.equal(status, 1, output);
  assert.match(output, /no row/);
});

test('a repository without a map passes and says so', (t) => {
  const { status, output } = check(t, null);
  assert.equal(status, 0, output);
  assert.match(output, /no threat map/i);
});
