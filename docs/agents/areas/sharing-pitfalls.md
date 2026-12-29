# Sharing and privacy: pitfalls

Area notes for OpenBando ([index](../areas.md)). Read before you change this area; the rules and lessons here are as binding as AGENTS.md. More: [sharing bandos](sharing.md).

### Moved from AGENTS.md, Known pitfalls and Testing the joins (2026-11-23, F-050)

- Calibration goes through the store: the rule is in AGENTS.md, Architecture (it applies to flight code too).

### Storage, the AI proxy, deploy and ground styles

- Ground styles: `SiteModel.setGroundStyle('natural' | 'height' | 'wire')` recolours the terrain mesh from `heightColor` / toggles wireframe; the editor's "ground" picker also draws the height map under the 2D plan. The 3D editor view reports `hover` ground points in draw mode (height readout, `SiteViewRenderer.setCursor` brush ring).
- Storage: `LibraryStore.health` counts writes the browser refused (IndexedDB errors and aborts, localStorage quota) and says why (`storageProblem`); the app tells the pilot once per kind, and the Bandos panel shows the way out (Back up all). Never swallow a failed write silently.
- `tools/ai-proxy.php` refuses to run with the placeholder or a short token (`OPENBANDO_AI_TOKEN` / `OPENBANDO_AI_KEY` can come from the environment), and with a key but no `$FORCE_MODEL` (`OPENBANDO_AI_MODEL`). Both PHP proxies keep their counters in a private folder outside the web root and refuse a request they cannot count. Their tests run a copy against a local stand-in (`tools/ai-proxy.test.mjs`, `tools/overpass-proxy.test.mjs`); without PHP they are skipped, except in CI for the AI proxy.
- Deploy runs fast CI checks first (`workflow_call` with `e2e: false`: unit, types, translations, examples, build). Pull requests run the complete Playwright suite in four shards and the focused racing/editor job. Browser tests do not block the deploy workflow directly; the full PR #124 browser suite passed on 28 October (see `docs/BACKLOG.md` for evidence and remaining checks).
