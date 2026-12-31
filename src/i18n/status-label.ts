import { operationsMessages } from './messages';

/**
 * Estado del core traducido, para textos que se arman fuera de React (buscador global). El idioma es el que el
 * `I18nProvider` del shell deja en `<html lang>`; un estado sin traducción se muestra tal cual.
 */
export function statusLabel(entity: 'user' | 'professional', status: string): string {
  const { es, ...others } = operationsMessages.messages;
  const locale = document.documentElement.lang.split('-')[0] ?? '';
  const key = `status.${entity}.${status}`;
  return (others[locale] ?? es)?.[key] ?? status;
}
