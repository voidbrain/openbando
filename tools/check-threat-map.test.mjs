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

/** Runs the checker on a root with one test file, one open record (F-901), one archived record (F-902)
 * and one closed record that stays in its place (F-903), as docs/backlog/closure.md says from F-154-T02. */
function check(t, map) {
  const root = mkdtempSync(join(tmpdir(), 'threat-map-'));
  t.after(() => rmSync(root, { recursive: true }));
  const files = {
    'src/limits.spec.ts': '',
    'docs/work/records/F-901.json': '{ "id": "F-901" }',
    'docs/work/records/F-903.json': '{ "id": "F-903", "status": "closed", "closed": "2026-01-02" }',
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

// It passed until the map was written; from F-056-T02 the map exists, so losing it is a failure.
test('a repository without a map fails and says so', (t) => {
  const { status, output } = check(t, null);
  assert.equal(status, 1, output);
  assert.match(output, /no threat map/i);
});

/** Each evidence cell alone in a map: it must fail, naming `problem`. */
function fails(t, cells, problem) {
  for (const cell of cells) {
    const { status, output } = check(t, `${HEAD}| Cost abuse | limits | ${cell} |\n`);
    assert.equal(status, 1, `${cell}: ${output}`);
    assert.match(output, problem, cell);
  }
}

test('a gap whose closed record stays in docs/work/records fails', (t) => {
  fails(t, ['gap F-903', '`src/limits.spec.ts`, gap F-903', '[F-903](../work/records/F-903.md)'], /Cost abuse: .*F-903/);
});

test('a cited test that does not exist fails however it is written', (t) => {
  fails(
    t,
    [
      '`src/limits.spec.ts`, `src/gone.spec.ts:12`',
      'gap F-901, `node --test src/gone.spec.ts`',
      'gap F-901 and src/gone.spec.ts',
      'gap F-901, [the test](../../src/gone.spec.ts)',
      'gap F-901, [src/limits.spec.ts](../../src/gone.spec.ts#L3)',
    ],
    /Cost abuse: .*src\/gone\.spec\.ts/,
  );
});

test('an existing test counts with a line number, without backticks and as a link', (t) => {
  for (const cell of [
    '`src/limits.spec.ts:12`',
    'see src/limits.spec.ts.',
    '[limits](../../src/limits.spec.ts#L3)',
    '[`limits.spec.ts`](../../src/limits.spec.ts)',
  ]) {
    const { status, output } = check(t, `${HEAD}| Cost abuse | limits | ${cell} |\n`);
    assert.equal(status, 0, `${cell}: ${output}`);
  }
});

test("another repository's record is no evidence here, whatever its number", (t) => {
  fails(t, ['gap coordinator:F-901', 'gap project-harness:F-901-T01'], /Cost abuse: .*neither/);
  const { status, output } = check(t, `${HEAD}| Cost abuse | limits | gap openbando:F-901-T01, see coordinator:F-016 |\n`);
  assert.equal(status, 0, output);
});

test('every row of every evidence table is read: indented, without outer bars, under a lower-case heading', (t) => {
  const good = `${HEAD}| Cost abuse | limits | gap F-901 |\n`;
  for (const rows of [
    '  | Prompt injection | none | nothing |\n',
    'Prompt injection | none | nothing\n',
    '\n| Risk | evidence |\n|---|---|\n| Prompt injection | nothing |\n',
    '\nRisk | **Evidence**\n:-- | --:\nPrompt injection | nothing\n',
    '| Prompt injection |\n',
  ]) {
    const { status, output } = check(t, good + rows);
    assert.equal(status, 1, `${rows}: ${output}`);
    assert.match(output, /Prompt injection: .*neither/, rows);
  }
});
