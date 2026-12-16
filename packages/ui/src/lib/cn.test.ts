import { describe, expect, it } from 'vitest';
import { cn } from './cn.js';

describe('cn', () => {
  it('joins truthy class names and drops falsy ones', () => {
    function classFor(active: boolean): string | false {
      return active && 'b';
    }
    expect(cn('a', classFor(false), undefined, 'c')).toBe('a c');
  });

  it('resolves conflicting Tailwind classes, last wins', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4');
  });
});
