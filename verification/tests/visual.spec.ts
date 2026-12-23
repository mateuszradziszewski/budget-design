import { describe, expect, it } from 'vitest';
import { evaluateDifferenceRatio } from '../src/comparison/screenshots.js';

describe('evaluateDifferenceRatio', () => {
  it('passes when the difference is strictly below one percent', () => {
    expect(evaluateDifferenceRatio(9, 1000).passed).toBe(true);
  });

  it('fails at exactly one percent', () => {
    expect(evaluateDifferenceRatio(10, 1000).passed).toBe(false);
  });
});
