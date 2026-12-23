export interface Bounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface GeometryResult {
  property: keyof Bounds;
  expected: number;
  actual: number;
  difference: number;
  passed: boolean;
}

export function compareGeometry(
  expected: Bounds,
  actual: Bounds,
  tolerance = 2
): GeometryResult[] {
  return (Object.keys(expected) as (keyof Bounds)[]).map((property) => {
    const expectedValue = expected[property];
    const actualValue = actual[property];
    const difference = Math.abs(expectedValue - actualValue);

    return {
      property,
      expected: expectedValue,
      actual: actualValue,
      difference,
      passed: difference <= tolerance
    };
  });
}
