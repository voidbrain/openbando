// The plain JavaScript coverage tools e2e/coverage.ts uses.
declare module '*/browser-coverage.mjs' {
  import type { Page } from '@playwright/test';
  export function startBrowserCoverage(page: Page): Promise<void>;
  export function stopBrowserCoverage(page: Page, dir: string, name: string): Promise<string>;
}
declare module '*/compact-browser-coverage.mjs' {
  export function compactBrowserCoverage(path: string): void;
}
