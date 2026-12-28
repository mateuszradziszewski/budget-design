import type { Page } from '@playwright/test';

/**
 * Fixed browser clock used for every inventory capture. Kept in sync with the
 * wallet usage intervals and screenshot states in seed/dataset.ts and
 * manifest.ts.
 */
export const FIXED_CLOCK_INSTANT = '2026-12-16T10:00:00.000Z';

/**
 * Install deterministic rendering controls before navigating to a screen:
 * frozen clock, blocked web fonts (system fonts only), and reduced motion.
 */
export async function applyDeterminism(page: Page): Promise<void> {
  await page.clock.install({ time: new Date(FIXED_CLOCK_INSTANT) });

  await page.route('**/*.{woff,woff2,ttf,otf,eot}', (route) => route.abort());
  await page.route('https://fonts.googleapis.com/**', (route) => route.abort());
  await page.route('https://fonts.gstatic.com/**', (route) => route.abort());
  await page.emulateMedia({ reducedMotion: 'reduce' });
}

/**
 * Disable CSS animations and transitions for the navigated document so
 * captures never include mid-transition frames. Call after page.goto().
 */
export async function injectAnimationStyles(page: Page): Promise<void> {
  await page.addStyleTag({
    content: `
      *, *::before, *::after {
        animation-duration: 0s !important;
        animation-delay: 0s !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0s !important;
        transition-delay: 0s !important;
        scroll-behavior: auto !important;
      }
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: 0s !important;
          transition-duration: 0s !important;
        }
      }
    `,
  });
}
