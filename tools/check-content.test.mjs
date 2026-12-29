// Breaks each content rule and sees the refusal, then breaks each generated page and sees CI's own command refuse it.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { appendFileSync, copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { nameRefused, numberKept, placeLeft, reportKept, saysWhere } from './check-content.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const json = (v) => JSON.stringify(v);

test('a changed example or block needs a higher number', () => {
  const [bando, block] = ['library/bandos/a.json', 'library/blocks/a.json'];
  assert.match(numberKept(bando, json({ release: 2, x: 1 }), json({ release: 2, x: 2 })), /"release"/);
  assert.match(numberKept(block, json({ version: 1, x: 1 }), json({ version: 1, x: 2 })), /"version"/);
  assert.equal(numberKept(bando, json({ release: 2, x: 1 }), json({ release: 3, x: 2 })), null);
  assert.equal(numberKept(block, '{"version":1}', '{ "version": 1 }'), null);
});

test('an old audit report is neither deleted nor rewritten; a note may be added', () => {
  const f = 'docs/audits/2026-01-01.md';
  assert.match(reportKept(f, 'a\nb', null), /never deleted/);
  assert.match(reportKept(f, 'a\nb', 'a\nc'), /keeps its text/);
  assert.equal(reportKept(f, 'a\nb', 'a\nnote\nb'), null);
});

test('a bando without its place holds nothing of the place', () => {
  const clean = { privacy: 'hidden', origin: { lat: 0, lon: 0 }, terrain: { base: { source: 'embedded', key: 'embedded:x' } } };
  assert.deepEqual(placeLeft(json(clean)), []);
  assert.deepEqual(placeLeft(json({ ...clean, privacy: undefined })), ['it is not marked hidden']);
  assert.deepEqual(placeLeft(json({ ...clean, origin: { lat: 1, lon: 0 } })), ['a coordinate']);
  assert.deepEqual(placeLeft(json({ ...clean, zone: {} })), ['the area chosen on the map']);
  assert.deepEqual(placeLeft(json({ ...clean, terrain: { base: { source: 'aws-terrarium', key: 'k' } } })), ['the terrain key']);
  assert.deepEqual(placeLeft(json({ ...clean, buildings: [{ nameFromMap: true }] })), ['"nameFromMap"']);
});

test('a picture or a film that says where it was taken is refused', () => {
  const exif = (tag) => {
    const b = Buffer.alloc(32);
    b.write('Exif\0\0II', 0, 'latin1');
    b.writeUInt32LE(8, 10); // the first directory starts 8 bytes into the TIFF part, which begins at 6
    b.writeUInt16LE(1, 14);
    b.writeUInt16LE(tag, 16);
    return b;
  };
  assert.equal(saysWhere(exif(0x8825)), true);
  assert.equal(saysWhere(exif(0x010f)), false); // the camera's maker
  assert.equal(saysWhere(Buffer.from('udta©xyz', 'latin1')), true);
});

test('point clouds and unknown example data are refused by name', () => {
  assert.ok(nameRefused('docs/yard.laz'));
  assert.ok(nameRefused('tools/examples/data/yard.json'));
  assert.equal(nameRefused('tools/examples/data/chiari-e-forti.osm.json'), null);
});

// CI runs these two halves: write the page again, then refuse a difference. Here in a clone with one line changed.
const ci = readFileSync(join(root, '.github/workflows/ci.yml'), 'utf8');
const GENERATED = [
  ['docs/agents/element-map.md', 'node tools/build-element-map.mjs && git diff --exit-code -- docs/agents/element-map.md docs/guide/clip-sources.json'],
  ['docs/guide/clip-sources.json', 'node tools/build-element-map.mjs && git diff --exit-code -- docs/agents/element-map.md docs/guide/clip-sources.json'],
  ['docs/guide/README.md', 'node tools/build-guide.mjs && git diff --exit-code -- docs/guide'],
  ['library/bandos/playground.json', 'npm run examples && git diff --exit-code -- library/bandos public/library'],
  ['public/library/catalog.json', 'npm run examples && git diff --exit-code -- library/bandos public/library'],
];
let copy = '';
before(() => {
  copy = mkdtempSync(join(tmpdir(), 'openbando-generated-'));
  execFileSync('git', ['clone', '-q', '--shared', root, copy]);
  // the files as they are here, also those not committed yet
  const changed = execFileSync('git', ['diff', '--name-only', '--diff-filter=AM', '-z', 'HEAD'], { cwd: root, encoding: 'utf8' });
  for (const f of changed.split('\0').filter(Boolean)) {
    mkdirSync(dirname(join(copy, f)), { recursive: true });
    copyFileSync(join(root, f), join(copy, f));
  }
  symlinkSync(join(root, 'node_modules'), join(copy, 'node_modules'));
  appendFileSync(join(copy, '.git/info/exclude'), 'node_modules\n');
});
after(() => rmSync(copy, { recursive: true, force: true }));
const git = (...args) =>
  execFileSync('git', ['-c', 'user.name=test', '-c', 'user.email=test@example.org', ...args], { cwd: copy, stdio: 'pipe' });

for (const [file, command] of GENERATED)
  test(`CI refuses ${file} when it is changed by hand`, () => {
    assert.ok(ci.includes(`run: ${command}\n`), 'the command is no longer in ci.yml');
    const run = () => spawnSync('sh', ['-c', command], { cwd: copy, stdio: 'pipe' }).status;
    git('add', '-A');
    git('commit', '-qm', 'as it is', '--allow-empty', '--no-verify');
    assert.equal(run(), 0, 'the page is up to date to start with');
    appendFileSync(join(copy, file), '\n \n');
    git('commit', '-qam', 'by hand', '--no-verify');
    assert.notEqual(run(), 0);
  });
