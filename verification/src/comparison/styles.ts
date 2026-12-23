export type StyleComparisonResult = {
  property: string;
  expected: string;
  actual: string;
  passed: boolean;
};

/**
 * Initial exact-value comparison. Add property-specific normalization
 * only where the criteria explicitly define it.
 */
export function compareStyles(
  expected: Record<string, string>,
  actual: Record<string, string>
): StyleComparisonResult[] {
  return Object.entries(expected).map(([property, expectedValue]) => {
    const actualValue = actual[property] ?? '';
    return {
      property,
      expected: expectedValue,
      actual: actualValue,
      passed: expectedValue === actualValue
    };
  });
}
