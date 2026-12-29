import { moduleSchema } from '@konnectere/contracts';
import { describe, expect, it } from 'vitest';
import { operacionModule } from './module';

describe('manifest operacionModule', () => {
  it('cumple el contrato: id, basePath, rutas relativas y permisos del módulo', () => {
    expect(() => moduleSchema.parse(operacionModule)).not.toThrow();
    expect(operacionModule).toMatchObject({ id: 'operacion', basePath: '/operacion' });
    const paths = operacionModule.routes.private.map((r) => r.path ?? '(index)');
    expect(paths.every((p) => !p.startsWith('/'))).toBe(true);
    expect((operacionModule.permissions ?? []).every((p) => p.startsWith('operacion:'))).toBe(true);
  });

  it('la navegación agrupa las pantallas bajo /operacion', () => {
    const [group] = operacionModule.navigation;
    expect(group?.path).toBe('/operacion');
    expect((group?.children ?? []).every((i) => i.path.startsWith('/operacion'))).toBe(true);
  });
});
