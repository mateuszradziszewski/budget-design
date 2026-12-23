import type { Locator } from '@playwright/test';

export async function inspectBounds(locator: Locator) {
  const bounds = await locator.boundingBox();
  if (!bounds) {
    return { status: 'NOT_VERIFIABLE' as const, reason: 'Element is missing or not visible.' };
  }
  return { status: 'AVAILABLE' as const, bounds };
}

export async function inspectComputedStyles(locator: Locator) {
  return locator.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      color: style.color,
      backgroundColor: style.backgroundColor,
      fontFamily: style.fontFamily,
      fontSize: style.fontSize,
      fontWeight: style.fontWeight,
      lineHeight: style.lineHeight,
      borderRadius: style.borderRadius,
      borderWidth: style.borderWidth,
      boxShadow: style.boxShadow
    };
  });
}
