import { describe, expect, it } from 'vitest';
import { compareGeometry } from '../src/comparison/geometry.js';

describe('compareGeometry', () => {
  it('passes values within the global two-pixel tolerance', () => {
    const results = compareGeometry(
      { x: 10, y: 20, width: 100, height: 40 },
      { x: 12, y: 19, width: 101, height: 42 }
    );
    expect(results.every((result) => result.passed)).toBe(true);
  });

  it('fails values outside the tolerance', () => {
    const results = compareGeometry(
      { x: 10, y: 20, width: 100, height: 40 },
      { x: 13, y: 20, width: 100, height: 40 }
    );
    expect(results.find((result) => result.property === 'x')?.passed).toBe(false);
  });
});
