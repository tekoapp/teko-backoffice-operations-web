/**
 * Suite: proveedor de profesionales del buscador global
 * Tipo: unitaria   Prioridad: P1
 * Precondiciones: cliente HTTP del módulo con `fetch` simulado; sin red.
 */
import { createFetchHttpClient } from '@konnectere/contracts';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { setHttpClient } from '../api/client';
import { statusLabel } from '../i18n/status-label';
import { operationsModule } from '../module';
import { professionalSearchProvider } from './search-provider';

const ana = {
  referenceId: 'p1',
  firstName: 'Ana',
  lastName: 'Ruiz',
  email: 'ana@example.test',
  status: 'APPROVED',
  categoryName: 'Plomería',
};

afterEach(() => {
  document.documentElement.lang = '';
});

describe('búsqueda de profesionales', () => {
  it('consulta el BFF y muestra categoría y estado traducido', async () => {
    const fetchImpl = vi.fn(async (_input: RequestInfo | URL, _init?: RequestInit) =>
      Response.json({ data: [ana] }),
    );
    setHttpClient(
      createFetchHttpClient({ baseUrl: 'http://bff.test/api/operations/v1', fetch: fetchImpl }),
    );
    const { signal } = new AbortController();

    const results = await professionalSearchProvider.search('ana', { signal });

    expect(String(fetchImpl.mock.calls[0]?.[0])).toBe(
      'http://bff.test/api/operations/v1/professionals?search=ana',
    );
    expect(results).toEqual([
      {
        id: 'p1',
        title: 'Ana Ruiz',
        subtitle: 'ana@example.test · Plomería · Aprobado',
        copyText: 'ana@example.test',
      },
    ]);
  });

  it('viaja en el manifest con su permiso', () => {
    expect(operationsModule.palette.searchProviders).toContain(professionalSearchProvider);
    expect(professionalSearchProvider.permission).toBe('teko:professionals.read');
  });

  it('traduce según <html lang> y deja tal cual un estado desconocido', () => {
    document.documentElement.lang = 'en-US';

    expect(statusLabel('user', 'INACTIVE')).toBe('Inactive');
    expect(statusLabel('user', 'OTHER')).toBe('OTHER');
  });
});
