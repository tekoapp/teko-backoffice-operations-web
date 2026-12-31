import { defineModule, type KonnectereModule, type NavItem } from '@konnectere/contracts';
import { setHttpClient } from './api/client';
import {
  GENERATED_PERMISSIONS,
  generatedNavigation,
  generatedRoutes,
  initGenerated,
} from './generated';
import { operationsMessages } from './i18n/messages';
import { DashboardPage } from './dashboard/DashboardPage';
import type { PaletteContribution } from './palette';
import { userSearchProvider } from './users/search-provider';
import { professionalSearchProvider } from './professionals/search-provider';
import { PAGE_PERMISSION, PAYMENTS_AUDIT_PERMISSION } from './permissions';

export const BASE_PATH = '/operations';
const DEFAULT_LOCALE = 'es';

/** Navegación del módulo: la entrada del grupo, con las pantallas generadas por `knx:crud` como hijas. */
function buildNavigation(locale: string): NavItem[] {
  const { es, ...others } = operationsMessages.messages;
  return [
    {
      id: 'operations',
      label: (others[locale] ?? es)?.['nav.group'] ?? 'Operación',
      path: BASE_PATH,
      icon: 'activity',
      order: 100,
      permission: PAGE_PERMISSION,
      children: generatedNavigation(locale),
    },
  ];
}

/** Manifest del MFE `operations` (basePath `/operations`, BFF `/api/operations/v1`). */
const palette: PaletteContribution = {
  keywords: {
    operations: ['panel', 'dashboard', 'resumen', 'actividad', 'colas', 'métricas', 'overview'],
  },
  searchProviders: [userSearchProvider, professionalSearchProvider],
};

const manifest: KonnectereModule = defineModule({
  id: 'operations',
  displayName: 'Operación',
  version: __MODULE_VERSION__,
  basePath: BASE_PATH,
  permissions: [PAGE_PERMISSION, PAYMENTS_AUDIT_PERMISSION, ...GENERATED_PERMISSIONS],
  navigation: buildNavigation(DEFAULT_LOCALE),
  routes: { private: [{ index: true, element: <DashboardPage /> }, ...generatedRoutes] },
  init(ctx) {
    setHttpClient(ctx.http);
    initGenerated(ctx);
    // El manifest se crea al importar (sin locale): al iniciar se re-etiqueta la navegación.
    manifest.navigation.splice(
      0,
      manifest.navigation.length,
      ...buildNavigation(ctx.i18n?.locale ?? DEFAULT_LOCALE),
    );
  },
});

/** El manifest con su aporte al buscador global. */
export const operationsModule: KonnectereModule & { palette: PaletteContribution } = Object.assign(
  manifest,
  {
    palette,
  },
);

export default operationsModule;
