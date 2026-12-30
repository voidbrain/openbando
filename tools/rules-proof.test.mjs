// The rules a command of CI holds (docs/rules-enforced.json): each is broken in a clone of this project, and the very
// command of .github/workflows/ci.yml must refuse it (F-100-T04). The clone starts clean: every command passes there first.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { appendFileSync, copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const ci = readFileSync(join(root, '.github/workflows/ci.yml'), 'utf8');
let copy = '';
const at = (f) => join(copy, f);
const git = (...args) =>
  execFileSync('git', ['-c', 'user.name=test', '-c', 'user.email=test@example.org', '-c', 'core.hooksPath=/dev/null', ...args], {
    cwd: copy,
    stdio: 'pipe',
  });
const run = (command) => {
  // CI's own variables stay out: a check may read the pull request from them
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(?:GITHUB_|GH_|CI$|NODE_TEST)/.test(k)));
  const r = spawnSync('sh', ['-c', command], { cwd: copy, encoding: 'utf8', env });
  return { status: r.status, out: `${r.stdout}${r.stderr}` };
};

before(() => {
  copy = mkdtempSync(join(tmpdir(), 'openbando-rules-'));
  execFileSync('git', ['clone', '-q', '--shared', root, copy]);
  // the files as they are here, also those not committed yet
  const list = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean);
  for (const f of [...list('diff', '--name-only', '--diff-filter=AM', '-z', 'HEAD'), ...list('ls-files', '-o', '--exclude-standard', '-z')]) {
    mkdirSync(dirname(at(f)), { recursive: true });
    copyFileSync(join(root, f), at(f));
  }
  symlinkSync(join(root, 'node_modules'), at('node_modules'));
  appendFileSync(at('.git/info/exclude'), 'node_modules\n');
  git('add', '-A');
  git('commit', '-qm', 'as it is', '--allow-empty');
  // CI checks out no branch named main, so a clone of it has none to compare with
  git('update-ref', 'refs/remotes/origin/main', 'HEAD');
});
after(() => rmSync(copy, { recursive: true, force: true }));

const passes = new Map();
/** Break one rule, commit it, and see `command` refuse it with `says`; then put the clone back. */
const refuses = (command, breach, says) => {
  assert.ok(ci.includes(`run: ${command}\n`), `ci.yml no longer runs: ${command}`);
  if (!passes.has(command)) passes.set(command, run(command));
  assert.equal(passes.get(command).status, 0, `it passes to start with: ${passes.get(command).out.slice(-600)}`);
  try {
    breach();
    git('add', '-A');
    git('commit', '-qm', 'the breach');
    const r = run(command);
    assert.notEqual(r.status, 0, 'the breach went through');
    if (says) assert.match(r.out, says);
  } finally {
    git('reset', '-q', '--hard', 'ORIG');
  }
};
before(() => git('tag', 'ORIG'));
const edit = (file, change) => writeFileSync(at(file), change(readFileSync(at(file), 'utf8')));
const ELEMENTS = 'node tools/build-element-map.mjs && git diff --exit-code -- docs/agents/element-map.md docs/guide/clip-sources.json';
const GUIDE = 'node tools/build-guide.mjs && git diff --exit-code -- docs/guide';
const EXAMPLES = 'npm run examples && git diff --exit-code -- library/bandos public/library';

for (const [file, command] of [
  ['docs/agents/element-map.md', ELEMENTS],
  ['docs/guide/clip-sources.json', ELEMENTS],
  ['docs/guide/README.md', GUIDE],
  ['library/bandos/playground.json', EXAMPLES],
  ['public/library/catalog.json', EXAMPLES],
])
  test(`a generated page changed by hand: ${file}`, () => refuses(command, () => appendFileSync(at(file), '\n \n')));

test('a shortcut that Help does not name', () =>
  refuses(ELEMENTS, () => edit('src/app/services/shortcuts.service.ts', (s) => s.replace(/case '\w+':/, "case 'F13':\n      $&"))));
test('a guide of the design system that names a class that is gone', () =>
  refuses(ELEMENTS, () =>
    edit('design-system/components/' + execFileSync('ls', [at('design-system/components')], { encoding: 'utf8' }).split('\n')[0], (s) =>
      s.replace(/^Source: .+$/m, 'Source: `ui/panel/panel.ts (.gone-class)`'),
    ),
  ));
test('a guide step that points at no control', () =>
  refuses(ELEMENTS, () => edit('src/app/core/tour.ts', (s) => s.replace("hover: ['generate']", "hover: ['gone-mark']")), /gone-mark/));

test('Angular in core/', () =>
  refuses('npm run check:conventions', () => writeFileSync(at('src/app/core/new-part.ts'), "import { inject } from '@angular/core';\nexport const x = inject;\n"), /new-part/));
test('a native select more', () =>
  refuses('npm run check:conventions', () => edit('src/app/ui/studio/bando-editor.html', (s) => `<select><option>one</option></select>\n${s}`), /hand-built/));
test('a new literal colour', () =>
  refuses('npm run check:conventions', () => writeFileSync(at('src/app/ui/new-box.ts'), "export const ink = '#123456';\n"), /new-box/));
test('a file over the budget that grows', () =>
  refuses('npm run check:source-sizes', () => appendFileSync(at('src/app/ui/studio/bando-editor.ts'), '//\n'.repeat(3)), /bando-editor\.ts/));

test('the editor: a colour used by two tools, and a tool the design system does not know', () => {
  const tokens = 'npm run check:tokens';
  refuses(tokens, () => edit('src/app/ui/studio/bando-editor.ts', (s) => s.replace("color: '#38d6ff'", "color: '#e6eee9'")), /another tool/);
  refuses(tokens, () => edit('src/app/ui/studio/bando-editor.ts', (s) => s.replace("color: '#38d6ff'", "color: '#38d6fe'")), /tokens\.json/);
  refuses(tokens, () => edit('src/styles.scss', (s) => s.replace('--bg:', '--new-ink: #123456;\n  --bg:')), /--new-ink/);
});

test('a real place in a tracked file', () =>
  // in pieces: this file is read by the same check
  refuses('npm run check:private', () => writeFileSync(at('docs/yard.md'), `The yard: { lat: ${['48', '85837'].join('.')}, lng: ${['2', '29448'].join('.')} }\n`), /yard\.md/));
test('an integration without its required facts', () =>
  refuses('npm run check:integrations', () =>
    edit('.harness.json', (s) => JSON.stringify({ ...JSON.parse(s), integrations: { schemaVersion: 1, recommendations: [{ id: 'no-such-server' }] } }))));
test('maintenance evidence that was changed after its review', () =>
  refuses('npm run check:maintenance', () => appendFileSync(at('AGENTS.md'), '\n- A new rule without its review.\n')));
test('a shared tool of the harness changed here', () =>
  refuses('npm run check:rules', () => appendFileSync(at('tools/guard.mjs'), '// ours\n'), /tools\/guard\.mjs/));
test('a text without its Italian', () =>
  refuses('npm run check:i18n', () => edit('src/app/ui/studio/bando-editor.html', (s) => `<p>Quite a new sentence here</p>\n${s}`), /Quite a new sentence/));

test('a folder whose coverage drops', () => {
  assert.ok(ci.includes('run: node tools/coverage-table.mjs --check --github\n'));
  const none = Object.fromEntries(['lines', 'statements', 'branches', 'functions'].map((k) => [k, { total: 100, covered: 0, skipped: 0, pct: 0 }]));
  mkdirSync(at('coverage/openbando'), { recursive: true });
  writeFileSync(at('coverage/openbando/coverage-summary.json'), JSON.stringify({ total: none, [at('src/app/core/geo.ts')]: none }));
  const r = run('node tools/coverage-table.mjs --check --github');
  assert.notEqual(r.status, 0);
  assert.match(r.out, /::error title=Coverage::.*src\/app\/core\//);
});
test('a recording older than what it shows is named, and never blocks', () => {
  const r = run('node tools/check-media.mjs');
  assert.equal(r.status, 0);
  edit('docs/guide/media.json', (s) => s.replace(/"commit": "\w+"/g, `"commit": "${execFileSync('git', ['rev-parse', 'ORIG'], { cwd: copy, encoding: 'utf8' }).trim()}"`));
  appendFileSync(at('src/app/core/tour.ts'), '\n// changed\n');
  git('commit', '-qam', 'after the recording');
  const late = run('node tools/check-media.mjs');
  git('reset', '-q', '--hard', 'ORIG');
  assert.equal(late.status, 0);
  assert.match(late.out, /Guide clips[\s\S]*src\/app\/core\/tour\.ts/);
});
