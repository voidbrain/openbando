#!/usr/bin/env node
// OpenBando's content rules (F-100-T04): shared examples and blocks, private places, pictures, audit reports and the
// mascot. A finding names the file and what to do, never the value: it could be a private place.
//   node tools/check-content.mjs            compares with origin/main; without it (no such branch) that part is skipped
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** A shared example or block that changed says so with a higher number: its copies ask for it. Null when all is well. */
export function numberKept(file, before, now) {
  const key = file.startsWith('library/bandos/') ? 'release' : file.startsWith('library/blocks/') ? 'version' : '';
  if (!key || !before || !now || before === now) return null;
  const [a, b] = [JSON.parse(before), JSON.parse(now)];
  // layout only (the formatter): nothing a copy should hear about
  if (JSON.stringify(a) === JSON.stringify(b) || (b[key] ?? 0) > (a[key] ?? 0)) return null;
  return `changed: raise its "${key}", so copies hear about it`;
}

/** A report of an audit is history: it stays, and a later remark is added to it. */
export function reportKept(file, before, now) {
  if (!file.startsWith('docs/audits/') || !file.endsWith('.md') || before === null) return null;
  if (now === null) return 'an audit report is never deleted or renamed';
  const left = new Map();
  for (const l of now.split('\n')) left.set(l, (left.get(l) ?? 0) + 1);
  for (const l of before.split('\n')) {
    if (!left.get(l)) return 'an old audit report keeps its text: add a note, do not rewrite it';
    left.set(l, left.get(l) - 1);
  }
  return null;
}

/** What a bando shared without its place still says about the place. */
export function placeLeft(text) {
  const spec = JSON.parse(text);
  const found = new Set();
  if (spec.privacy !== 'hidden') found.add('it is not marked hidden');
  if (spec.zone || spec.areas || spec.boundingZone) found.add('the area chosen on the map');
  if (spec.calibration?.reference) found.add('the GPS reference');
  const walk = (v) => {
    if (Array.isArray(v)) return v.forEach(walk);
    if (!v || typeof v !== 'object') return;
    for (const [k, x] of Object.entries(v)) {
      if (/^(?:lat|lon|lng|latitude|longitude)$/i.test(k) && x !== 0) found.add('a coordinate');
      if (/^(?:nameFromMap|address|osmId|sourceUrl)$/.test(k) && x) found.add(`"${k}"`);
      walk(x);
    }
  };
  walk(spec);
  const base = spec.terrain?.base;
  if (base && (base.source !== 'embedded' || !String(base.key).startsWith('embedded:'))) found.add('the terrain key');
  return [...found];
}

/** Whether a picture or a film says where it was taken. */
export function saysWhere(bytes) {
  const s = bytes.toString('latin1');
  if (/©xyz|com\.apple\.quicktime\.location|GPSL(?:at|ong)itude|\0loci/.test(s)) return true;
  for (const m of s.matchAll(/Exif\0\0|eXIf|EXIF[\s\S]{4}/g)) {
    const at = m.index + m[0].length;
    const little = s.slice(at, at + 2) === 'II';
    if (!little && s.slice(at, at + 2) !== 'MM') continue;
    const u16 = (o) => (little ? bytes.readUInt16LE(at + o) : bytes.readUInt16BE(at + o));
    const ifd = little ? bytes.readUInt32LE(at + 4) : bytes.readUInt32BE(at + 4);
    for (let i = 0, n = u16(ifd); i < n; i++) if (u16(ifd + 2 + 12 * i) === 0x8825) return true;
  }
  return false;
}

const POINTS = /\.(?:las|laz|ply|e57|pcd|xyz|pts|splat|spz|ksplat)$/i;
const PICTURE = /\.(?:jpe?g|png|webp|heic|avif|tiff?|gif|mp4|mov|webm|m4v)$/i;
/** The survey data the examples are built from; the originals of the two private bandos never come here. */
const DATA = ['bardwell-house.hidden.json', 'chiari-e-forti.osm.json', 'chiari-e-forti.water.overpass.json'];

/** What a tracked file may not be, by its name alone. */
export function nameRefused(file) {
  if (POINTS.test(file)) return 'a point cloud shows a real place: keep it out of the repository';
  if (file.startsWith('tools/examples/data/') && !DATA.includes(file.slice('tools/examples/data/'.length)))
    return 'unknown example data: name it in tools/check-content.mjs once it is known to hold no private place';
  return null;
}

export const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');

function main() {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 2 ** 28 });
  const read = (f) => readFileSync(join(root, f));
  const found = [];
  const say = (file, what) => what && found.push(`${file}: ${what}`);
  const files = git('ls-files', '-z').split('\0').filter(Boolean);
  for (const f of files) {
    say(f, nameRefused(f));
    if (PICTURE.test(f) && saysWhere(read(f))) say(f, 'it says where it was taken: remove its GPS metadata');
    if (/(?:-no-place|\.hidden)\.json$/.test(f)) for (const what of placeLeft(read(f).toString())) say(f, `still holds ${what}`);
  }
  if (read('docs/mascot/timeline.sha256').toString().trim() !== hash(read('public/mascot/timeline.json')))
    say('public/mascot/timeline.json', 'changed: run python tools/mascot/build.py, so poses and GIF follow it');
  let base = '';
  try {
    base = git('merge-base', 'origin/main', 'HEAD').trim();
  } catch {
    console.log('Content: no origin/main here, so versions and old reports are not compared.');
  }
  if (base) {
    const rows = git('diff', '--name-status', '--no-renames', '-z', base, '--', 'library', 'docs/audits').split('\0');
    for (let i = 0; i + 1 < rows.length; i += 2) {
      const [state, f] = [rows[i], rows[i + 1]];
      if (state === 'A') continue;
      const before = git('show', `${base}:${f}`);
      const now = state === 'D' ? null : read(f).toString();
      say(f, f.endsWith('.json') ? numberKept(f, before, now) : reportKept(f, before, now));
    }
  }
  for (const line of found) console.log(line);
  console.log(found.length ? `${found.length} breach(es) of the content rules.` : `Content: ${files.length} files keep the rules.`);
  process.exitCode = found.length ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
