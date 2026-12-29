#!/usr/bin/env node
// OpenBando's own source rules (F-100-T04): a line that breaks a rule of AGENTS.md or docs/agents/areas/ is refused by
// file and line. The matched text is never printed: a coordinate in it could be a private place.
//   node tools/check-source-rules.mjs
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const app = (f) => f.startsWith('src/app/') && /\.(ts|html)$/.test(f) && !f.endsWith('.spec.ts');
const test = (f) => (f.startsWith('src/') && f.endsWith('.spec.ts')) || (f.startsWith('e2e/') && f.endsWith('.ts'));
const linted = (f) => /\.(ts|mjs|js|html)$/.test(f) && /^(src|e2e|tools)\//.test(f) && !f.startsWith('tools/prototypes/');
const tool = (f) => /^tools\/.*\.(ts|mjs|py)$/.test(f) && !f.startsWith('tools/prototypes/');
const only = (...files) => (f) => files.includes(f);
const except =
  (rule, ...files) =>
  (f) =>
    rule(f) && !files.includes(f);

// places a test may use, in degrees: Milan centre, the open sea, 0/0, and a public landmark (the Sydney Opera House)
const NEUTRAL = [
  [45.4642, 9.19, 0.05],
  [1, 1, 0.05],
  [1.23456, 2.34567, 0.01],
  [0, 0, 1],
  [-33.8568, 151.2153, 0.01],
];
const neutral = (lat, lon) => NEUTRAL.some(([a, b, d]) => Math.abs(lat - a) <= d && Math.abs(lon - b) <= d);

/** Each rule: the files it holds in, what breaks it (a pattern, narrowed by `when`), and what to do instead. */
export const RULES = [
  {
    name: 'calibration',
    files: except(app, 'src/app/services/site.service.ts'),
    pattern: /\.calibration(?:\.\w+)?\s*=(?![=>])/g,
    say: 'set the calibration through its store: the next edit would undo this',
  },
  {
    name: 'lint-disable',
    files: linted,
    // a directive is a comment that starts with the word: prose and patterns that name it are not
    pattern: /(?:\/\/|\/\*|<!--)[ \t]*eslint-disable(-next-line|-line)?\b([^\n]*)/g,
    when: (m) => !m[1] || !/\s--\s+\S/.test(m[2].replace(/(?:\*\/|-->).*$/, '')),
    say: 'disable a lint rule on its own line only, with the reason after --',
  },
  {
    name: 'style-unit',
    files: app,
    // a host or template binding: its expression names a unit, or is a …Css() helper that returns one
    pattern: /\[style\.(?:height|width|top|left|right|bottom)\]['"]?\s*[=:]\s*(?:"([^"]*)"|'([^']*)')/g,
    when: (m) => !/px|%|rem|auto|Css\(\)/.test(m[1] ?? m[2]),
    say: 'a size without a unit is ignored: bind [style.….px]',
  },
  {
    name: 'video-seek',
    files: except(app, 'src/app/services/video.service.ts', 'src/app/services/video-scanner.ts'),
    pattern: /(\w+)!?\.currentTime\s*[-+]?=(?!=)/g,
    when: (m, file) => !(file === 'src/app/services/tour.service.ts' && m[1] === 'film'), // a Welcome film, not the flight's video
    say: 'seek through VideoService.seekVideo',
  },
  {
    name: 'guide-wait',
    files: only('src/app/services/tour.service.ts'),
    pattern: /\brequestAnimationFrame\s*\(/g,
    say: 'the guide waits with sleep: frames stop in a background tab',
  },
  {
    name: 'static-shadows',
    files: app,
    pattern: /shadowMap\.(?:autoUpdate\s*=\s*true|enabled\s*=\s*true)/g,
    when: (m, _file, text) =>
      m[0].includes('autoUpdate') ||
      !/shadowMap\.autoUpdate\s*=\s*false/.test(text) ||
      !/shadowMap\.needsUpdate\s*=\s*true/.test(text),
    say: 'Studio shadows are static: autoUpdate = false, and needsUpdate = true when the scene is rebuilt',
  },
  {
    name: 'camera-ground',
    files: only('src/app/services/scene.service.ts', 'src/app/three/site-view.ts', 'src/app/three/camera-rig.ts'),
    pattern: /collider[?!]?\.groundAt\b/g,
    say: 'a camera takes its ground from SiteCollider.cameraGroundAt',
  },
  {
    name: 'local-listener',
    files: tool,
    // a listener without a host, or one whose default host is not this computer
    pattern:
      /\.listen\(\s*[\w.]+\s*(?:\)|,\s*(?:\(|async|function|['"]0\.0\.0\.0))|--ws-host['"],\s*default=(?!['"]127\.0\.0\.1['"])|RACE_HOST['"]?\]?\s*(?:\?\?|\|\|)(?!\s*['"]127\.0\.0\.1['"])/g,
    say: 'a listener binds to 127.0.0.1 by default',
  },
  {
    name: 'neutral-place',
    files: test,
    // not a number added to another one just before it
    pattern: /(?<![\w.]|[-+*/] )(-?\d{1,2}\.\d{4,})\s*,\s*(?:(?:lon|lng|longitude)['"]?\s*:\s*)?(-?\d{1,3}\.\d+)(?![\w.])/g,
    when: (m) => !neutral(Number(m[1]), Number(m[2])),
    say: 'test coordinates are neutral: Milan centre, or open sea at 1°N 1°E',
  },
];

/** [{ line, name, say }] for one file's text. */
export function breaches(file, text) {
  return RULES.filter((r) => r.files(file)).flatMap((r) =>
    [...text.matchAll(r.pattern)]
      .filter((m) => !r.when || r.when(m, file, text))
      .map((m) => ({ line: text.slice(0, m.index).split('\n').length, name: r.name, say: r.say })),
  );
}

function main() {
  const root = fileURLToPath(new URL('..', import.meta.url));
  // the harness's copied tools are the harness's to change, and are not linted here
  const copied = new Set(Object.keys(JSON.parse(readFileSync(join(root, '.harness.json'), 'utf8')).copied));
  const own = ['tools/check-source-rules.mjs', 'tools/check-source-rules.test.mjs']; // they hold the patterns and the breaches
  const files = execFileSync('git', ['ls-files', '-z', 'src', 'e2e', 'tools'], { cwd: root, encoding: 'utf8' })
    .split('\0')
    .filter((f) => f && !copied.has(f) && !own.includes(f) && RULES.some((r) => r.files(f)) && existsSync(join(root, f)));
  let n = 0;
  for (const file of files)
    for (const b of breaches(file, readFileSync(join(root, file), 'utf8'))) {
      n++;
      console.log(`${file}:${b.line}: ${b.name}: ${b.say}`);
    }
  console.log(n ? `${n} breach(es) of the source rules.` : `Source rules: ${RULES.length} hold in ${files.length} files.`);
  process.exitCode = n ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
