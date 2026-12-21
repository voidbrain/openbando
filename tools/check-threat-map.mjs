// The threat map (docs/security/threats.md): every row of a table with an "Evidence" column cites, in that column, a
// test file in backticks (`….spec.ts`, `….test.mjs`, `….e2e.ts`) or a gap record (F-056). Fails on a row with neither,
// a test file that does not exist and a gap record that is not open: a closed record leaves docs/work/records for the
// archive. `node tools/check-threat-map.mjs [root]`. F-056.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const MAP = 'docs/security/threats.md';
const root = process.argv[2] ?? process.cwd();

/** The map's rows as { risk, evidence }: the first cell and the Evidence cell. */
function evidenceRows(text) {
  const rows = [];
  let column = null; // the Evidence column of the current table; null outside a table, -1 in a table without one
  for (const line of text.split('\n')) {
    if (!line.startsWith('|')) {
      column = null;
      continue;
    }
    const cells = line
      .split(/(?<!\\)\|/)
      .slice(1)
      .map((cell) => cell.trim());
    if (column === null) column = cells.indexOf('Evidence');
    else if (column >= 0 && !/^:?-+:?$/.test(cells[0])) rows.push({ risk: cells[0], evidence: cells[column] ?? '' });
  }
  return rows;
}

function rowProblems({ risk, evidence }) {
  const tests = [...evidence.matchAll(/`([^`\s]+\.(?:spec|test|e2e)\.\w+)`/g)].map((m) => m[1]);
  const gaps = [...evidence.matchAll(/\b[FB]-\d{3,}/g)].map((m) => m[0]);
  if (!tests.length && !gaps.length) return [`${risk}: neither a cited test nor a gap record`];
  return [
    ...tests.filter((file) => !existsSync(join(root, file))).map((file) => `${risk}: test ${file} does not exist`),
    ...gaps
      .filter((id) => !existsSync(join(root, 'docs/work/records', `${id}.json`)))
      .map((id) => `${risk}: gap record ${id} is not open (closed or unknown)`),
  ];
}

if (!existsSync(join(root, MAP))) {
  console.log(`No threat map yet (${MAP}): nothing to check.`);
} else {
  const rows = evidenceRows(readFileSync(join(root, MAP), 'utf8'));
  const problems = rows.length ? rows.flatMap(rowProblems) : ['no row in a table with an Evidence column'];
  if (problems.length) {
    console.error(problems.map((problem) => `${MAP}: ${problem}`).join('\n'));
    process.exitCode = 1;
  } else console.log(`Threat map: ${rows.length} row(s), each with an existing test or an open gap record.`);
}
