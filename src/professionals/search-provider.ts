import { getHttpClient } from '../api/client';
import { statusLabel } from '../i18n/status-label';
import type { PaletteSearchProvider } from '../palette';

interface ProfessionalMatch {
  referenceId: string;
  firstName: string;
  lastName: string;
  email: string;
  status: string;
  categoryName: string;
}

/**
 * Profesionales por nombre, correo o documento para el buscador global (`GET /api/operations/v1/professionals`).
 * Todavía no hay pantalla de detalle: al elegir un resultado se copia su correo.
 */
export const professionalSearchProvider: PaletteSearchProvider = {
  id: 'operations-professionals',
  label: 'Profesionales',
  labelKey: 'palette.professionals',
  permission: 'teko:professionals.read',
  async search(query, { signal }) {
    const { data } = await getHttpClient().get<{ data: ProfessionalMatch[] }>('/professionals', {
      query: { search: query },
      signal,
      // El error se muestra dentro del grupo: sin aviso global (cabecera que el shell consume y no envía).
      headers: { 'X-Knx-Silent': '1' },
    });
    return data.map((professional) => ({
      id: professional.referenceId,
      title: `${professional.firstName} ${professional.lastName}`.trim(),
      subtitle: [
        professional.email,
        professional.categoryName,
        statusLabel('professional', professional.status),
      ].join(' · '),
      copyText: professional.email,
    }));
  },
};
