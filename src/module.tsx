import { defineModule, type KonnectereModule, type NavItem } from '@konnectere/contracts';
import { setHttpClient } from './api/client';
import {
  GENERATED_PERMISSIONS,
  generatedNavigation,
  generatedRoutes,
  initGenerated,
} from './generated';
import { operacionMessages } from './i18n/messages';
import { PlaceholderPage } from './pages/PlaceholderPage';
import { PAGE_PERMISSION } from './permissions';

export const BASE_PATH = '/operacion';
const DEFAULT_LOCALE = 'es';

/** Navegación del módulo: la entrada del grupo, con las pantallas generadas por `knx:crud` como hijas. */
function buildNavigation(locale: string): NavItem[] {
  const { es, ...others } = operacionMessages.messages;
  return [
    {
      id: 'operacion',
      label: (others[locale] ?? es)?.['nav.group'] ?? 'Operación',
      path: BASE_PATH,
      icon: 'briefcase',
      order: 100,
      permission: PAGE_PERMISSION,
      children: generatedNavigation(locale),
    },
  ];
}

/** Manifest del MFE `operacion` (basePath `/operacion`, BFF `/api/operacion/v1`). */
export const operacionModule: KonnectereModule = defineModule({
  id: 'operacion',
  displayName: 'Operación',
  version: __MODULE_VERSION__,
  basePath: BASE_PATH,
  permissions: [PAGE_PERMISSION, ...GENERATED_PERMISSIONS],
  navigation: buildNavigation(DEFAULT_LOCALE),
  routes: { private: [{ index: true, element: <PlaceholderPage /> }, ...generatedRoutes] },
  init(ctx) {
    setHttpClient(ctx.http);
    initGenerated(ctx);
    // El manifest se crea al importar (sin locale): al iniciar se re-etiqueta la navegación.
    operacionModule.navigation.splice(
      0,
      operacionModule.navigation.length,
      ...buildNavigation(ctx.i18n?.locale ?? DEFAULT_LOCALE),
    );
  },
});

export default operacionModule;
