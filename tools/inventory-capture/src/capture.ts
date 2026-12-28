import { mkdir } from 'node:fs/promises';
import { dirname, isAbsolute, resolve } from 'node:path';
import { chromium } from '@playwright/test';
import { applyDeterminism, injectAnimationStyles } from './determinism';
import type { CaptureTarget, Viewport } from './manifest';

export interface CaptureOptions {
  /** Frontend base URL (for example http://localhost:5173). */
  baseUrl: string;
  /** Absolute path to budget-design/. */
  designRoot: string;
  /** Optional staging directory; when omitted captures write under designRoot/inventory. */
  outDir?: string;
  targets: readonly CaptureTarget[];
  viewports: readonly Viewport[];
}

export interface CaptureResult {
  target: CaptureTarget;
  viewport: Viewport;
  outputPath: string;
}

function normalizeBaseUrl(baseUrl: string): string {
  return baseUrl.replace(/\/+$/, '');
}

function resolveOutputPath(
  options: CaptureOptions,
  target: CaptureTarget,
  viewport: Viewport,
): string {
  const relative = target.output.replaceAll('{viewport}', viewport.name);
  const root = options.outDir
    ? isAbsolute(options.outDir)
      ? options.outDir
      : resolve(process.cwd(), options.outDir)
    : resolve(options.designRoot, 'inventory');
  return resolve(root, relative);
}

export async function captureScreens(
  options: CaptureOptions,
  onCaptured?: (result: CaptureResult) => void,
): Promise<CaptureResult[]> {
  const results: CaptureResult[] = [];

  for (const viewport of options.viewports) {
    const browser = await chromium.launch();
    try {
      const context = await browser.newContext({
        baseURL: normalizeBaseUrl(options.baseUrl),
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: 1,
        colorScheme: 'light',
        locale: 'en-US',
        timezoneId: 'UTC',
      });

      try {
        for (const target of options.targets) {
          const page = await context.newPage();
          page.setDefaultTimeout(10000);
          try {
            await applyDeterminism(page);
            await target.beforeNavigate?.(page);
            await page.goto(target.route, { waitUntil: 'domcontentloaded' });
            await injectAnimationStyles(page);

            await target.prepare(page, viewport);
            if (target.settle === 'networkidle') {
              await page.waitForLoadState('networkidle');
            }

            // Remove transient focus/hover/scroll state, unless an open menu
            // depends on the current focus and scroll position.
            if (!target.keepFocusAndScroll) {
              await page.evaluate(() => {
                if (document.activeElement instanceof HTMLElement) {
                  document.activeElement.blur();
                }
              });
              if (target.cleanup) {
                await target.cleanup(page, viewport);
              } else {
                await page.evaluate(() => window.scrollTo(0, 0));
              }
            }
            await page.mouse.move(viewport.width - 2, viewport.height - 2);

            const outputPath = resolveOutputPath(options, target, viewport);
            await mkdir(dirname(outputPath), { recursive: true });
            await page.screenshot({
              path: outputPath,
              fullPage: false,
              animations: 'disabled',
              caret: 'hide',
              scale: 'css',
            });

            // For Submitting states, the command route is held to show the
            // loading state. Wait for the route handler to respond so the
            // command never reaches the backend when the page closes.
            if (target.waitForCommandResponse) {
              try {
                await page.waitForResponse('**/api/commands', { timeout: 10000 });
              } catch {
                // No pending command response to wait for.
              }
            }

            const result: CaptureResult = { target, viewport, outputPath };
            results.push(result);
            onCaptured?.(result);
          } finally {
            await page.close();
          }
        }
      } finally {
        await context.close();
      }
    } finally {
      await browser.close();
    }
  }

  return results;
}
