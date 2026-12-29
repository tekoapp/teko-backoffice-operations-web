import type { Permission } from '@konnectere/contracts';

/** Permiso de la pantalla de entrada del módulo (lo vuelven a validar el BFF y el core). */
export const PAGE_PERMISSION: Permission = 'teko:dashboard.read';
