import { afterEach, describe, expect, it } from 'vitest';
import {
  clearStoredRefreshToken,
  getStoredRefreshToken,
  setStoredRefreshToken,
} from './tokenStorage.js';

describe('tokenStorage', () => {
  afterEach(() => {
    clearStoredRefreshToken();
  });

  it('returns null when nothing is stored', () => {
    expect(getStoredRefreshToken()).toBeNull();
  });

  it('stores and reads back the refresh token', () => {
    setStoredRefreshToken('refresh-123');
    expect(getStoredRefreshToken()).toBe('refresh-123');
  });

  it('clears the stored token', () => {
    setStoredRefreshToken('refresh-123');
    clearStoredRefreshToken();
    expect(getStoredRefreshToken()).toBeNull();
  });
});
