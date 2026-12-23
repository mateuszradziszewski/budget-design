/**
 * Screenshot comparison adapter.
 *
 * Implement with a maintained image-diff dependency. Keep the overall
 * differing-pixel ratio distinct from per-pixel color sensitivity.
 */
export interface ScreenshotComparisonResult {
  differingPixels: number;
  totalPixels: number;
  differenceRatio: number;
  passed: boolean;
}

export function evaluateDifferenceRatio(
  differingPixels: number,
  totalPixels: number,
  maximumRatio = 0.01
): ScreenshotComparisonResult {
  if (totalPixels <= 0) {
    throw new Error('Screenshot must contain at least one pixel.');
  }

  const differenceRatio = differingPixels / totalPixels;
  return {
    differingPixels,
    totalPixels,
    differenceRatio,
    passed: differenceRatio < maximumRatio
  };
}
