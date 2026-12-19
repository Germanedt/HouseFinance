// Almacén de tokens (F0-15, ampliado en F0-18): el de refresco vive en el almacenamiento del
// navegador, porque debe sobrevivir a recargar la página ("Mantener la sesión abierta", F1-03).
// El de acceso se queda siempre en memoria (nunca aquí): lo gestiona el proveedor de F0-18.
const REFRESH_TOKEN_KEY = 'hf-refresh-token';

export function getStoredRefreshToken(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }
  return window.localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function setStoredRefreshToken(token: string): void {
  window.localStorage.setItem(REFRESH_TOKEN_KEY, token);
}

export function clearStoredRefreshToken(): void {
  window.localStorage.removeItem(REFRESH_TOKEN_KEY);
}
