/**
 * Suite: proveedor de usuarios del buscador global
 * Tipo: unitaria   Prioridad: P1
 * Precondiciones: cliente HTTP del módulo con `fetch` simulado; sin red.
 */
import { createFetchHttpClient } from '@konnectere/contracts';
import { describe, expect, it, vi } from 'vitest';
import { setHttpClient } from '../api/client';
import { operationsModule } from '../module';
import { userSearchProvider } from './search-provider';

const ana = {
  referenceId: 'u1',
  firstName: 'Ana',
  lastName: 'Ruiz',
  email: 'ana@example.test',
  status: 'ACTIVE',
};

describe('búsqueda de usuarios', () => {
  it('consulta el BFF con la señal de cancelación y arma los resultados', async () => {
    const fetchImpl = vi.fn(async (_input: RequestInfo | URL, _init?: RequestInit) =>
      Response.json({ data: [ana] }),
    );
    setHttpClient(
      createFetchHttpClient({
        baseUrl: 'http://bff.test/api/operations/v1',
        fetch: fetchImpl,
      }),
    );
    const { signal } = new AbortController();

    const results = await userSearchProvider.search('ana', { signal });

    expect(String(fetchImpl.mock.calls[0]?.[0])).toBe(
      'http://bff.test/api/operations/v1/users?search=ana',
    );
    expect(fetchImpl.mock.calls[0]?.[1]?.signal).toBe(signal);
    expect(results).toEqual([
      {
        id: 'u1',
        title: 'Ana Ruiz',
        subtitle: 'ana@example.test · Activo',
        copyText: 'ana@example.test',
      },
    ]);
  });

  it('viaja en el manifest con su permiso', () => {
    expect(operationsModule.palette.searchProviders).toContain(userSearchProvider);
    expect(userSearchProvider.permission).toBe('teko:user.read');
  });
});
