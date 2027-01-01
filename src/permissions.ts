import type { Permission } from '@konnectere/contracts';

/** Permiso de la pantalla de entrada del módulo (lo vuelven a validar el BFF y el core). */
export const PAGE_PERMISSION: Permission = 'teko:dashboard.read';

/** Habilita el resumen y la tendencia de pagos del panel. */
export const PAYMENTS_AUDIT_PERMISSION: Permission = 'teko:payments-audit.read';

/** Habilita la pantalla de usuarios. */
export const USER_READ_PERMISSION: Permission = 'teko:user.read';

/** Habilita restablecer la verificación en dos pasos de un usuario. */
export const MFA_RESET_PERMISSION: Permission = 'teko:user-mfa.reset';
