import { test as base } from '@playwright/test';

export { expect, type Locator, type Page } from '@playwright/test';

/**
 * Playwright's `test`, which also saves what each test ran in the app when E2E_COVERAGE is set (CI's e2e shards):
 * the coverage job merges the shards into the Browser and Combined tables (F-039).
 */
export const test = base.extend({
  page: async ({ page }, use, testInfo) => {
    if (!process.env['E2E_COVERAGE']) return use(page);
    // import(), not a static import: Playwright compiles this file to CommonJS, where the tool's import.meta fails
    const { startBrowserCoverage, stopBrowserCoverage } = await import('../tools/browser-coverage.mjs');
    const { compactBrowserCoverage } = await import('../tools/compact-browser-coverage.mjs');
    await startBrowserCoverage(page);
    await use(page);
    // a page lost with its test (a crash, a timeout) has nothing left to read: the test's own failure is the news
    if (!page.isClosed()) compactBrowserCoverage(await stopBrowserCoverage(page, 'coverage/browser', testInfo.testId));
  },
});
