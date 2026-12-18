// Almacén del token de acceso (F0-18): vive solo en memoria, nunca en `localStorage` ni en
// ninguna otra forma de almacenamiento persistente, para que una fuga del dispositivo (XSS
// incluido) no deje una copia del token utilizable tras cerrar la pestaña. Al recargar la
// página se pierde, y `RefreshSession` (fase 1) lo reconstruye a partir del token de refresco
// guardado en `tokenStorage.ts`.
let accessToken: string | null = null;

export function getAccessToken(): string | null {
  return accessToken;
}

export function setAccessToken(token: string): void {
  accessToken = token;
}

export function clearAccessToken(): void {
  accessToken = null;
}
