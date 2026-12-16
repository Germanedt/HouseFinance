import { describe, expect, it } from 'vitest';
import { buttonVariants } from './Button.js';

describe('buttonVariants', () => {
  it('defaults to the primary variant and the default size', () => {
    expect(buttonVariants()).toContain('bg-primary');
    expect(buttonVariants()).toContain('h-11');
  });

  it('switches classes with the danger variant', () => {
    expect(buttonVariants({ variant: 'danger' })).toContain('bg-danger');
  });

  it('keeps the 44px touch target on the icon size', () => {
    expect(buttonVariants({ size: 'icon' })).toContain('w-11');
  });
});
