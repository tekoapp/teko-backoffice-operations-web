import { defineMessages, type Messages } from '@konnectere/ui';

const es = {
  'nav.group': 'Operación',
  'page.title': 'Panel',
  'page.description': 'El panel de operación se construye en la próxima etapa.',
} satisfies Messages;

const en: Record<keyof typeof es, string> = {
  'nav.group': 'Operations',
  'page.title': 'Dashboard',
  'page.description': 'The operations dashboard is built in the next stage.',
};

/** Catálogo del módulo: el namespace es su `id`, así el shell re-traduce el menú al cambiar de idioma. */
export const operationsMessages = defineMessages('operations', { es, en });
