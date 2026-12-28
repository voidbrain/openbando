// Makes one raw browser coverage file (tools/browser-coverage.mjs, stopBrowserCoverage) small enough to upload from CI.
// The dev server puts each script's source map inside the script, with every source's text: without this each test's file
// carries the whole app twice. The map moves to `sourceMap` without the texts, and the dev server's own scripts (Vite's
// client and the prebuilt libraries, all served under /@…) are left out: they are not the app's sources.
import { readFileSync, writeFileSync } from 'node:fs';

const INLINE = '//# sourceMappingURL=data:application/json;base64,';

export function compactBrowserCoverage(path) {
  const entries = JSON.parse(readFileSync(path, 'utf8')).filter((e) => !new URL(e.url).pathname.startsWith('/@'));
  for (const e of entries) {
    const at = e.source?.lastIndexOf(INLINE) ?? -1;
    if (at < 0) continue;
    e.sourceMap = JSON.parse(Buffer.from(e.source.slice(at + INLINE.length).trim(), 'base64').toString('utf8'));
    delete e.sourceMap.sourcesContent;
    e.source = e.source.slice(0, at); // the comment is the last line: every offset before it stays
  }
  writeFileSync(path, JSON.stringify(entries));
}
