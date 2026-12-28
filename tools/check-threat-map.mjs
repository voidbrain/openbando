// The threat map (docs/security/threats.md): every row of a table with an "Evidence" column cites, in that column, a
// test file (`src/limits.spec.ts`, also with a line number or as a link) or a gap record of this repository (F-056).
// Fails on a row with neither, on a cited test file that does not exist, and on a gap record that is not open: closed in
// its place or gone to the archive. A missing map fails too. `node tools/check-threat-map.mjs [root]`. F-056.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const MAP = 'docs/security/threats.md';
const root = process.argv[2] ?? process.cwd();
const RULER = /^\s*\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)*\|?\s*$/;

const cellsOf = (line) =>
  line
    .trim()
    .replace(/^\||(?<!\\)\|$/g, '')
    .split(/(?<!\\)\|/)
    .map((cell) => cell.trim());

/** The map's rows as { risk, evidence }: the first cell and the Evidence cell. A table runs to the next empty line. */
function evidenceRows(text) {
  const lines = text.split(/\r?\n/);
  const rows = [];
  for (let i = 0; i + 1 < lines.length; i++) {
    if (!lines[i].includes('|') || !RULER.test(lines[i + 1])) continue;
    const column = cellsOf(lines[i]).findIndex((cell) => /^\W*evidence\W*$/i.test(cell));
    for (i += 2; i < lines.length && lines[i].trim(); i++) {
      const cells = cellsOf(lines[i]);
      if (column >= 0) rows.push({ risk: cells[0], evidence: cells[column] ?? '' });
    }
  }
  return rows;
}

/** The test files a cell cites, from the root. A link counts by its target, which is relative to the map. */
function citedTests(cell) {
  const paths = [];
  const rest = cell.replace(/\[[^\]]*\]\(([^)\s]*)[^)]*\)/g, (_, target) => {
    paths.push(join(MAP, '..', target));
    return ' ';
  });
  paths.push(...rest.split(/[\s`'",;()<>]+/));
  return paths.map((path) => /^.*\.(?:spec|test|e2e)\.[a-z]+/.exec(path)?.[0]).filter(Boolean);
}

/** The gap records of this repository a cell cites; `coordinator:F-016` is another repository's. */
const citedGaps = (cell) =>
  new Set([...cell.matchAll(/(?<![\w:-])(?:openbando:)?([FB]-\d{3,})/g)].map((match) => match[1]));

function isOpen(id) {
  const file = join(root, 'docs/work/records', `${id}.json`);
  return existsSync(file) && JSON.parse(readFileSync(file, 'utf8')).status !== 'closed';
}

function rowProblems({ risk, evidence }) {
  const tests = citedTests(evidence);
  const gaps = [...citedGaps(evidence)];
  if (!tests.length && !gaps.length) return [`${risk}: neither a cited test nor a gap record of this repository`];
  return [
    ...tests.filter((file) => !existsSync(join(root, file))).map((file) => `${risk}: test ${file} does not exist`),
    ...gaps.filter((id) => !isOpen(id)).map((id) => `${risk}: gap record ${id} is not open (closed or unknown)`),
  ];
}

if (!existsSync(join(root, MAP))) {
  console.error(`No threat map: ${MAP} is missing.`);
  process.exitCode = 1;
} else {
  const rows = evidenceRows(readFileSync(join(root, MAP), 'utf8'));
  const problems = rows.length ? rows.flatMap(rowProblems) : ['no row in a table with an Evidence column'];
  if (problems.length) {
    console.error(problems.map((problem) => `${MAP}: ${problem}`).join('\n'));
    process.exitCode = 1;
  } else console.log(`Threat map: ${rows.length} row(s), each with an existing test or an open gap record.`);
}
