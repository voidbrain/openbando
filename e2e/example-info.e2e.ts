import { expect, test } from './coverage';
import AxeBuilder from '@axe-core/playwright';

test('example descriptions stay compact and work with hover, keyboard and tap', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('openbando-welcome', JSON.stringify({ completed: true })));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('app-welcome-panel footer .primary').click();
  const card = page.locator('app-studio-panel .card.ex').first();
  const info = card.getByRole('button', { name: 'About this bando' });
  const tip = card.getByRole('tooltip');
  await expect(info).toBeVisible();
  await expect(tip).toBeHidden();
  await expect(card.locator('.about')).toHaveCount(0);
  await info.hover();
  await expect(tip).toBeVisible();
  await tip.hover();
  await expect(tip).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(tip).toBeHidden();
  await info.focus();
  await expect(tip).toBeVisible();
  await info.press('Escape');
  await expect(tip).toBeHidden();
  await info.click();
  await expect(tip).toBeVisible();
  await expect(info).toHaveAttribute('aria-describedby', (await tip.getAttribute('id')) ?? '');
  const a11y = await new AxeBuilder({ page })
    .include('app-studio-panel')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  expect(a11y.violations).toEqual([]);
});

test('example card titles show only the bando name, without place-hidden status', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('openbando-welcome', JSON.stringify({ completed: true })));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('app-welcome-panel footer .primary').click();
  const catalog = (await (await page.request.get('/library/bandos.json')).json()) as {
    bandos: { name: string; privacy?: string }[];
  };
  const cards = page.locator('app-studio-panel .card.ex');
  await expect(cards).toHaveCount(catalog.bandos.length);
  for (let i = 0; i < catalog.bandos.length; i++) {
    const entry = catalog.bandos[i]!;
    const card = cards.nth(i);
    const title = await card.locator('.example-name > b').innerText();
    expect(title).toBe(entry.name);
    expect(title).not.toMatch(/place hidden|\([^)]*\)/i);
    if (entry.privacy === 'hidden') await expect(card.locator('.title .dim')).toContainText('place hidden');
  }
});
