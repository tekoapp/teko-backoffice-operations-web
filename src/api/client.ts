import type { HttpClient } from '@konnectere/contracts';

let current: HttpClient | undefined;

/** La fija `init(ctx)`: cliente del shell con base `/api/operacion/v1` (cookie de sesión y CSRF incluidos). */
export function setHttpClient(client: HttpClient): void {
  current = client;
}

export function getHttpClient(): HttpClient {
  if (!current) throw new Error('El módulo operacion no está inicializado');
  return current;
}
