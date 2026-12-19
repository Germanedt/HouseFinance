import { afterEach, describe, expect, it } from 'vitest';
import { clearAccessToken, getAccessToken, setAccessToken } from './accessTokenStore.js';

describe('accessTokenStore', () => {
  afterEach(() => {
    clearAccessToken();
  });

  it('no tiene token por defecto', () => {
    expect(getAccessToken()).toBeNull();
  });

  it('guarda y devuelve el token', () => {
    setAccessToken('token-123');
    expect(getAccessToken()).toBe('token-123');
  });

  it('borra el token', () => {
    setAccessToken('token-123');
    clearAccessToken();
    expect(getAccessToken()).toBeNull();
  });
});
