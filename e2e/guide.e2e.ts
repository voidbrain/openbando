import { expect, test, type Page } from './coverage';
import { SNIPPETS } from '../src/app/core/tour';

/** What went wrong on the page: uncaught errors, console errors (not failed downloads of map tiles) and tour warnings. */
function watch(page: Page): string[] {
  const problems: string[] = [];
  page.on('pageerror', (e) => problems.push(`error: ${e.message}`));
  page.on('console', (m) => {
    const t = m.text();
    if (m.type() === 'error' && !/Failed to load resource|ERR_|net::/.test(t)) problems.push(`console: ${t}`);
    if (m.type() === 'warning' && t.startsWith('tour')) problems.push(`tour: ${t}`);
  });
  return problems;
}

// every step must play on its own, from a first visit (opened from Welcome's Guide me)
for (const s of SNIPPETS.filter((x) => x.section !== 'showcase')) {
  test(`guide step plays alone: ${s.title}`, async ({ page }) => {
    const problems = watch(page);
    await page.goto('/');
    await page.getByRole('button', { name: 'Guide me', exact: true }).click(); // from Welcome
    await page.getByRole('button', { name: `Play: ${s.title}`, exact: true }).click();
    const bar = page.locator('app-tour-overlay .bar');
    await expect(bar).toBeVisible();
    const clock = bar.getByRole('img', { name: 'Step time remaining (estimated for guides)', exact: true });
    await expect(clock).toBeVisible();
    const offset = Number(await clock.locator('.clock-left').getAttribute('stroke-dashoffset'));
    expect(offset).toBeGreaterThanOrEqual(0);
    expect(offset).toBeLessThan(1);
    try {
      await expect(bar).toBeHidden({ timeout: 240_000 }); // software WebGL in a headless browser is slow
    } catch (e) {
      // where it stuck: the beat, its caption and what the page said, so a timeout explains itself
      const state = await bar.innerText().catch(() => '(no caption)');
      const action = await bar.getAttribute('data-action').catch(() => null);
      await test.info().attach('stuck', {
        body: `beat: ${state}\naction: ${action ?? '(none)'}\n\n${problems.join('\n')}`,
        contentType: 'text/plain',
      });
      throw new Error(
        `"${s.title}" did not finish. Caption bar: ${state.replace(/\s+/g, ' ')} · action: ${action ?? '(none)'} · page: ${problems.join(' | ') || 'no errors'}`,
        { cause: e },
      );
    }
    expect(problems).toEqual([]);
  });
}
