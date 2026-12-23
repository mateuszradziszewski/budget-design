import { describe, expect, it } from 'vitest';
import { compareStyles } from '../src/comparison/styles.js';

describe('compareStyles', () => {
  it('requires exact style values', () => {
    const results = compareStyles(
      { color: 'rgb(0, 0, 0)' },
      { color: 'rgb(1, 0, 0)' }
    );
    expect(results[0]?.passed).toBe(false);
  });
});
