// The plain JavaScript tools the browser tests use: coverage (e2e/coverage.ts) and axe per route (e2e/axe-routes.e2e.ts).
declare module '*/axe-routes.mjs' {
  type RouteResult = { route: string; failing: unknown[]; reported: unknown[] };
  export function axeRoutes(
    routes: string[],
    driver: { open(route: string): Promise<void>; evaluate(expression: string): Promise<unknown> },
  ): Promise<RouteResult[]>;
  export function axeReport(results: RouteResult[]): { failed: boolean; text: string };
}
declare module '*/browser-coverage.mjs' {
  import type { Page } from '@playwright/test';
  export function startBrowserCoverage(page: Page): Promise<void>;
  export function stopBrowserCoverage(page: Page, dir: string, name: string): Promise<string>;
}
declare module '*/compact-browser-coverage.mjs' {
  export function compactBrowserCoverage(path: string): void;
}
