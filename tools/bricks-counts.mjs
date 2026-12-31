// F-060: counts OpenBando's hand-built UI parts and design tokens, for docs/agents/areas/bricks.md.
// Usage: node tools/bricks-counts.mjs [--files]   (--files also names the files behind each count)
//        node tools/bricks-counts.mjs --check     (holds buttons and inputs to docs/controls-baseline.json; in CI)
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const files = execFileSync('git', ['ls-files', 'src/app', 'src/styles.scss'], { encoding: 'utf8' })
  .trim()
  .split('\n')
  .filter((f) => /\.(ts|html|scss)$/.test(f) && !f.endsWith('.spec.ts'))
  .map((path) => ({ path, text: readFileSync(path, 'utf8') }));

// Attributes may hold ">" inside quotes: "a > b", "() => c".
const ATTRS = `(?:"[^"]*"|'[^']*'|[^>"'])*`;
const tag = (name) => new RegExp(`<${name}\\b(${ATTRS})>`, 'g');
const input = (...types) => {
  const type = new RegExp(`\\stype="(?:${types.join('|')})"`);
  return (text) => [...text.matchAll(tag('input'))].filter((m) => type.test(m[1])).length;
};
const count = (regex) => (text) => [...text.matchAll(regex)].length;

/** A button is an icon button when what it shows is a drawing, a glyph or one letter: no word, number or bound text. */
function isIcon(content) {
  const shown = content
    .replace(/<svg[\s\S]*?<\/svg>/g, '')
    .replace(/\{\{([\s\S]*?)\}\}/g, (_, code) => {
      const literals = code.match(/'[^']*'/g);
      return literals ? literals.join('') : 'bound text';
    })
    .replace(new RegExp(`<${ATTRS}>`, 'g'), '')
    .replace(/@[a-z ]+(\([^{]*)?\{/g, '');
  return !/[\p{L}\p{N}]{2}|\p{N}/u.test(shown);
}
const buttons = (keep) => (text) =>
  [...text.matchAll(new RegExp(`<button\\b(${ATTRS})>([\\s\\S]*?)</button>`, 'g'))].filter((m) => keep(m[1], m[2]))
    .length;
const isTab = (attrs) => /\srole="tab"/.test(attrs);

const PARTS = {
  'Buttons, all': count(tag('button')),
  '- text buttons': buttons((attrs, content) => !isTab(attrs) && !isIcon(content)),
  '- icon buttons': buttons((attrs, content) => !isTab(attrs) && isIcon(content)),
  '- tabs': buttons(isTab),
  'Toggle buttons (among the buttons)': buttons(
    (attrs) => !isTab(attrs) && /\[class\.on\]|aria-pressed/.test(attrs),
  ),
  'Segmented controls': count(/\sclass="seg"/g),
  'Inputs, all': count(tag('input')),
  '- text, url, search, password': input('text', 'url', 'search', 'password'),
  '- number': input('number'),
  '- checkbox': input('checkbox'),
  '- radio': input('radio'),
  '- range': input('range'),
  '- file': input('file'),
  '- color': input('color'),
  'Text areas': count(tag('textarea')),
  'Selects, native': count(tag('select')),
  'Pick menus': count(tag('app-pick-menu')),
  'Fold-outs (details)': count(tag('details')),
  'Toast host': count(/\sclass="toast"/g),
  Panels: count(tag('app-panel')),
  'Float boxes': count(tag('app-float-box')),
  'Right-click menu': count(/\sclass="ctx"/g),
  'Language menu': count(/\srole="menu"/g),
  'Tour tip box': count(/\sclass="tip"/g),
  Notices: count(/\sclass="notice\b/g),
  Spinners: count(/\sclass="spin\b/g),
  'Browser dialogs (confirm, prompt)': count(/(?<![\w.])(?:confirm|prompt)\(/g),
};

// F-058-T02: Bricks' role map lists no button and no input, so docs/ui-baseline.json does not hold them. This does.
if (process.argv.includes('--check')) {
  const baseline = JSON.parse(readFileSync('docs/controls-baseline.json', 'utf8'));
  const problems = [];
  const counted = Object.entries({ 'Buttons, all': 'bx-button', 'Inputs, all': 'bx-input or bx-checkbox' }).map(
    ([name, part]) => {
      const n = files.reduce((sum, f) => sum + PARTS[name](f.text), 0);
      const held = baseline[name];
      if (n < held) problems.push(`${name} went down to ${n} (baseline ${held}): lower it in docs/controls-baseline.json`);
      else if (n !== held)
        problems.push(`${name}: ${n}, baseline ${held}: use ${part} (docs/agents/areas/bricks.md), the count only goes down`);
      return `${n} ${name.replace(', all', '').toLowerCase()}`;
    },
  );
  if (problems.length) {
    console.error(problems.join('\n'));
    process.exit(1);
  }
  console.log(`Hand-built controls at their baseline: ${counted.join(', ')}.`);
  process.exit(0);
}

const showFiles = process.argv.includes('--files');
console.log('Hand-built parts in src/app');
for (const [name, countIn] of Object.entries(PARTS)) {
  const found = files.map((f) => [f.path, countIn(f.text)]).filter(([, n]) => n);
  console.log(`${String(found.reduce((sum, [, n]) => sum + n, 0)).padStart(5)}  ${name}`);
  if (showFiles) for (const [path, n] of found) console.log(`${String(n).padStart(11)}  ${path}`);
}

const catalog = JSON.parse(readFileSync('design-system/tokens.json', 'utf8'));
const names = (tokens) => tokens.map((t) => t.name);
const colours = names(catalog.color.tokens);
const tool = (n) => n.startsWith('tool-');
const GROUPS = {
  'Colour, chrome': colours.filter((n) => !tool(n)),
  'Colour, tools': colours.filter(tool),
  Type: [
    ...Object.keys(catalog.type.families),
    ...catalog.type.groups.flatMap((g) => names(g.styles)).filter((n) => n !== 'badge'),
  ],
  Spacing: names(catalog.spacing.tokens),
  Radius: names(catalog.radius.tokens),
  Shadow: names(catalog.shadow.tokens),
  'Z-index': names(catalog.zIndex.tokens),
};
console.log('\nDesign tokens (design-system/tokens.json): in the catalogue, declared in :root, var(--…) uses in src');
const styles = files.find((f) => f.path === 'src/styles.scss').text;
const used = files.flatMap((f) => [...f.text.matchAll(/var\(--([\w-]+)/g)].map((m) => m[1]));
for (const [group, tokens] of Object.entries(GROUPS)) {
  const declared = tokens.filter((n) => styles.includes(`  --${n}:`)).length;
  const uses = used.filter((n) => tokens.includes(n)).length;
  console.log([tokens.length, declared, uses].map((n) => String(n).padStart(5)).join('') + `  ${group}`);
}
