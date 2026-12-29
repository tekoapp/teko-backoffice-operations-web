import {
  createEventBus,
  createFetchHttpClient,
  moduleSchema,
  type ModuleContext,
} from '@konnectere/contracts';
import { describe, expect, it } from 'vitest';
import { getHttpClient } from './api/client';
import { operacionModule } from './module';

const context = (locale: string): ModuleContext => ({
  http: createFetchHttpClient({ moduleId: 'operacion' }),
  env: {},
  events: createEventBus(),
  session: { current: () => null, can: () => false, subscribe: () => () => undefined },
  i18n: { locale },
});

describe('manifest operacionModule', () => {
  it('cumple el contrato: id, basePath y rutas relativas', () => {
    expect(() => moduleSchema.parse(operacionModule)).not.toThrow();
    expect(operacionModule).toMatchObject({ id: 'operacion', basePath: '/operacion' });
    const paths = operacionModule.routes.private.map((r) => r.path ?? '(index)');
    expect(paths.every((p) => !p.startsWith('/'))).toBe(true);
  });

  it('protege la entrada del menú con teko:dashboard.read', () => {
    const [item] = operacionModule.navigation;

    expect(item).toMatchObject({ path: '/operacion', permission: 'teko:dashboard.read' });
    expect(operacionModule.permissions).toContain('teko:dashboard.read');
  });

  it('al iniciar usa el cliente HTTP con base /api/operacion/v1', async () => {
    await operacionModule.init?.(context('es'));

    expect(getHttpClient().baseUrl).toBe('/api/operacion/v1');
  });

  it.each([
    ['es', 'Operación'],
    ['en', 'Operations'],
    ['pt', 'Operación'],
  ])('al iniciar etiqueta el menú según el idioma %s', async (locale, label) => {
    await operacionModule.init?.(context(locale));

    expect(operacionModule.navigation[0]?.label).toBe(label);
  });
});
