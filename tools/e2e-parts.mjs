// B-081-T01: the browser tests run in four parts (CI jobs e2e (1) to e2e (4)), shared by their time in e2e/parts.json
// (a part lists test files without `.e2e.ts`). A test file in no part, or in two, fails the check; `node tools/e2e-parts.mjs <n>`
// prints the files of part n for `playwright test`.
import { readFileSync, readdirSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/** Problems in the split: a file in no part, in two, or a name with no file. `files` are names without `.e2e.ts`. */
export function partProblems(files, parts) {
  const owners = new Map();
  for (const [part, names] of Object.entries(parts)) {
    for (const name of names) owners.set(name, [...(owners.get(name) ?? []), part]);
  }
  const problems = [];
  for (const file of files) {
    const own = owners.get(file) ?? [];
    if (own.length === 0) problems.push(`${file}.e2e.ts belongs to no part`);
    else if (own.length > 1) problems.push(`${file}.e2e.ts belongs to parts ${own.join(' and ')}`);
  }
  for (const name of owners.keys()) {
    if (!files.includes(name)) problems.push(`e2e/parts.json names ${name}, which is not a test file`);
  }
  return problems;
}

function load() {
  const parts = JSON.parse(readFileSync('e2e/parts.json', 'utf8'));
  const files = readdirSync('e2e')
    .filter((f) => f.endsWith('.e2e.ts'))
    .map((f) => f.slice(0, -'.e2e.ts'.length));
  return { parts, files };
}

function main(arg) {
  const { parts, files } = load();
  const problems = partProblems(files, parts);
  if (problems.length) {
    console.error(`Browser test parts: ${problems.join('; ')}.`);
    return 1;
  }
  if (arg === undefined || arg === '--check') {
    console.log(`${files.length} browser test files, each in one of ${Object.keys(parts).length} parts.`);
    return 0;
  }
  if (!parts[arg]) {
    console.error(`No part ${arg} in e2e/parts.json.`);
    return 1;
  }
  console.log(parts[arg].map((n) => `e2e/${n}.e2e.ts`).join(' '));
  return 0;
}

const direct = (() => {
  try {
    return realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[1] ?? '');
  } catch {
    return false;
  }
})();
if (direct) process.exitCode = main(process.argv[2]);
