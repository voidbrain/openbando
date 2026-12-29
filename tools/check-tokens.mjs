#!/usr/bin/env node
// the design system says every colour of the app (AGENTS: "keeping it in step"), and nothing that is gone
//   node tools/check-tokens.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const css = readFileSync(new URL('../src/styles.scss', import.meta.url), 'utf8');
const catalog = JSON.parse(readFileSync(new URL('../design-system/tokens.json', import.meta.url), 'utf8'));
const tokens = Object.fromEntries([...css.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]));
const listed = new Set(catalog.color.tokens.map(t => t.name));
for (const [name, value] of Object.entries(tokens)) if (/^(#|rgba?\()/.test(value) && !listed.has(name)) throw new Error(`Not in design-system/tokens.json: --${name}`);
const editor = readFileSync(new URL('../src/app/ui/studio/bando-editor.ts', import.meta.url), 'utf8');
const list = editor.slice(editor.indexOf('protected readonly tools'));
const tools = [...list.slice(0, list.indexOf('\n  ];')).matchAll(/\bid: '([\w-]+)',\s*icon: '([\w-]+)',\s*group: '([\w-]+)',[\s\S]*?color: '([^']+)'/g)].map(([, id, icon, group, color]) => ({id, icon, group, color}));
const entries = [...list.slice(0, list.indexOf('\n  ];')).matchAll(/^ {4}\{$/gm)].length;
if (!entries || tools.length !== entries) throw new Error(`${entries - tools.length} editor tool(s) without an id, icon, group and colour`);
const icons = readFileSync(new URL('../src/app/ui/studio/tool-icon.ts', import.meta.url), 'utf8');
for (const [i, t] of tools.entries()) {
  if (!new RegExp(`^  '?${t.icon}'?: `, 'm').test(icons)) throw new Error(`Editor tool ${t.id}: no icon ${t.icon} in tool-icon.ts`);
  if (tools.findIndex(o => o.color.toLowerCase() === t.color.toLowerCase()) !== i) throw new Error(`Editor tool ${t.id}: its colour belongs to another tool`);
  if (catalog.color.tokens.find(c => c.name === `tool-${t.id}`)?.value !== t.color) throw new Error(`Editor tool ${t.id}: its colour is not tool-${t.id} of design-system/tokens.json`);
}
for (const {name} of catalog.color.tokens) if (name.startsWith('tool-') && !tools.some(t => name === `tool-${t.id}`)) throw new Error(`design-system/tokens.json: ${name} is no tool of the editor`);
const source = execFileSync('git', ['grep', '-hE', '#[0-9a-fA-F]{3,8}|rgba?\\(', '--', 'src/app', 'src/styles.scss', ':!*.spec.ts'], {cwd: fileURLToPath(new URL('..', import.meta.url)), encoding: 'utf8', maxBuffer: 2 ** 26}).replace(/\s/g, '').toLowerCase();
for (const {name, value} of catalog.color.tokens) if (!tokens[name] && !source.includes(value.replace(/\s/g, '').toLowerCase())) throw new Error(`design-system/tokens.json: ${name} is in no file of the app`);
console.log(`Design tokens: ${catalog.color.tokens.length} colours and ${tools.length} editor tools agree.`);
