import { chromium, type Browser, type Page } from '@playwright/test';

export async function openApplication(baseUrl: string): Promise<{
  browser: Browser;
  page: Page;
}> {
  const response = await fetch(baseUrl).catch(() => undefined);
  if (!response?.ok) {
    throw new Error(`Application is not available at ${baseUrl}`);
  }

  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);

  return { browser, page };
}
