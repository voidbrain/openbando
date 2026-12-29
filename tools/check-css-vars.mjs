import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Every var(--name) in src must name a custom property declared somewhere in src
// (styles.scss :root, a component rule, or setProperty) or carry a fallback.
// `node tools/check-css-vars.mjs [folder]`: another folder than src, for the test.
const files = [];
const walk = dir => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (/\.(ts|html|scss)$/.test(entry.name)) files.push(path);
  }
};
walk(process.argv[2] ?? fileURLToPath(new URL('../src', import.meta.url)));

const declared = new Set();
const uses = [];
for (const file of files) {
  const text = readFileSync(file, 'utf8');
  for (const [, name] of text.matchAll(/(?:^|[\s;{"'`])--([\w-]+)\s*:/g)) declared.add(name);
  for (const [, name] of text.matchAll(/setProperty\(\s*['"`]--([\w-]+)/g)) declared.add(name);
  for (const match of text.matchAll(/var\(\s*--([\w-]+)\s*([,)])/g)) {
    const line = text.slice(0, match.index).split('\n').length;
    uses.push({file, line, name: match[1], fallback: match[2] === ','});
  }
}
const missing = uses.filter(use => !use.fallback && !declared.has(use.name));
if (missing.length) {
  for (const use of missing) console.error(`${use.file}:${use.line}: var(--${use.name}) is declared nowhere and has no fallback`);
  throw new Error(`${missing.length} undeclared CSS variable use(s); declare the token in src/styles.scss`);
}
console.log(`${uses.length} var() uses in ${files.length} files all name a declared token or carry a fallback.`);
