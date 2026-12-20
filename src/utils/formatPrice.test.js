import { describe, it, expect } from 'vitest';
import { formatPrice } from './formatPrice';

describe('formatPrice', () => {
  it('shows the rupee sign and the amount', () => {
    expect(formatPrice(650)).toContain('₹');
    expect(formatPrice(650)).toContain('650');
  });

  it('uses Indian digit grouping', () => {
    expect(formatPrice(125000)).toContain('1,25,000');
  });

  it('shows no decimals', () => {
    expect(formatPrice(99)).not.toContain('.');
  });
});