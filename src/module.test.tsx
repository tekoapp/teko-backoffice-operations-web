import {
  createEventBus,
  createFetchHttpClient,
  moduleSchema,
  type ModuleContext,
} from '@konnectere/contracts';
import { describe, expect, it } from 'vitest';
import { getHttpClient } from './api/client';
import { operationsModule } from './module';

const context = (locale: string): ModuleContext => ({
  http: createFetchHttpClient({ moduleId: 'operations' }),
  env: {},
  events: createEventBus(),
  session: { current: () => null, can: () => false, subscribe: () => () => undefined },
  i18n: { locale },
});

describe('manifest operationsModule', () => {
  it('cumple el contrato: id, basePath y rutas relativas', () => {
    expect(() => moduleSchema.parse(operationsModule)).not.toThrow();
    expect(operationsModule).toMatchObject({ id: 'operations', basePath: '/operations' });
    const paths = operationsModule.routes.private.map((r) => r.path ?? '(index)');
    expect(paths.every((p) => !p.startsWith('/'))).toBe(true);
  });

  it('protege la entrada del menú con teko:dashboard.read', () => {
    const [item] = operationsModule.navigation;

    expect(item).toMatchObject({ path: '/operations', permission: 'teko:dashboard.read' });
    expect(operationsModule.permissions).toContain('teko:dashboard.read');
  });

  it('el panel y los usuarios son entradas independientes, cada una con su permiso', () => {
    expect(
      operationsModule.navigation.map(({ path, permission, children }) => ({
        path,
        permission,
        children: children?.length ?? 0,
      })),
    ).toEqual([
      { path: '/operations', permission: 'teko:dashboard.read', children: 0 },
      { path: '/operations/users', permission: 'teko:user.read', children: 0 },
    ]);
  });

  it('al iniciar usa el cliente HTTP con base /api/operations/v1', async () => {
    await operationsModule.init?.(context('es'));

    expect(getHttpClient().baseUrl).toBe('/api/operations/v1');
  });

  it.each([
    ['es', 'Operación'],
    ['en', 'Operations'],
    ['pt', 'Operación'],
  ])('al iniciar etiqueta el menú según el idioma %s', async (locale, label) => {
    await operationsModule.init?.(context(locale));

    expect(operationsModule.navigation[0]?.label).toBe(label);
  });
});
