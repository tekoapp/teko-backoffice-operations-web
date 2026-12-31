import { getHttpClient } from '../api/client';
import { statusLabel } from '../i18n/status-label';
import type { PaletteSearchProvider } from '../palette';

interface UserMatch {
  referenceId: string;
  firstName: string;
  lastName: string;
  email: string;
  status: string;
}

/**
 * Usuarios por nombre o correo para el buscador global (`GET /api/operations/v1/users`). Todavía no hay pantalla de
 * detalle de usuario: al elegir un resultado se copia su correo.
 */
export const userSearchProvider: PaletteSearchProvider = {
  id: 'operations-users',
  label: 'Usuarios',
  labelKey: 'palette.users',
  permission: 'teko:user.read',
  async search(query, { signal }) {
    const { data } = await getHttpClient().get<{ data: UserMatch[] }>('/users', {
      query: { search: query },
      signal,
      // El error se muestra dentro del grupo: sin aviso global (cabecera que el shell consume y no envía).
      headers: { 'X-Knx-Silent': '1' },
    });
    return data.map((user) => ({
      id: user.referenceId,
      title: `${user.firstName} ${user.lastName}`.trim(),
      subtitle: `${user.email} · ${statusLabel('user', user.status)}`,
      copyText: user.email,
    }));
  },
};
