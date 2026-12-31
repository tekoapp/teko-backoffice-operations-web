import type { Permission } from '@konnectere/contracts';

/**
 * Aporte opcional del manifest al buscador global del shell (Ctrl/Cmd + K). Es un campo extra: un shell que no lo
 * conozca lo ignora. El contrato está documentado en el README del shell (`teko-backoffice-shell`).
 */
export interface PaletteContribution {
  /** Sinónimos por `id` de entrada de navegación. */
  keywords?: Readonly<Record<string, readonly string[]>>;
  actions?: readonly PaletteAction[];
  searchProviders?: readonly PaletteSearchProvider[];
}

export interface PaletteAction {
  id: string;
  /** Texto por defecto; `labelKey` (del catálogo del módulo) lo traduce. */
  label: string;
  labelKey?: string;
  path: string;
  permission?: Permission | Permission[];
  icon?: string;
  keywords?: readonly string[];
}

export interface PaletteResult {
  id: string;
  title: string;
  subtitle?: string;
  /** Pantalla de detalle, si existe. */
  path?: string;
  /** Sin `path`, al elegir el resultado se copia este texto. */
  copyText?: string;
}

export interface PaletteSearchProvider {
  id: string;
  label: string;
  labelKey?: string;
  permission?: Permission | Permission[];
  search(query: string, options: { signal: AbortSignal }): Promise<PaletteResult[]>;
}
