import AxeBuilder from '@axe-core/playwright';
import { type Page } from './coverage';

/** axe on the page as it is now (WCAG 2 A and AA); the 3D canvases and the map tiles are left out. */
export async function axe(page: Page): Promise<string[]> {
  // panels slide in (opacity is never animated); wait for the entrance so element boxes are final before axe measures them
  await page
    .waitForFunction(
      () =>
        !document
          .getAnimations()
          .some(
            (a) => a.playState === 'running' && 'animationName' in a && String(a.animationName).includes('panel-in'),
          ),
      null,
      { timeout: 15_000 },
    )
    .catch(() => undefined);
  const r = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .exclude('canvas')
    .exclude('.leaflet-tile-pane')
    .analyze();
  return r.violations.map(
    (v) =>
      `${v.id} (${v.impact}): ${v.help} · ${v.nodes
        .slice(0, 3)
        .map((n) => n.target.join(' '))
        .join(' | ')}`,
  );
}
