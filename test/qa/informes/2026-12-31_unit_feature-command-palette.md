# Informe de pruebas: buscador global, usuarios

| Dato          | Valor                                         |
| ------------- | --------------------------------------------- |
| Fecha         | 2026-12-31                                    |
| Rama / commit | feature/command-palette sobre 591fcf3         |
| Entorno       | Windows 11, local, Node 22.16.0, pnpm 12.29.0 |
| Comando       | `vitest run --maxWorkers=2`                   |
| Ejecutor      | ejecución local automatizada                  |

## Unitarias

Casos nuevos: consulta al BFF con señal de cancelación, armado del resultado y aporte en el manifest con su permiso.

| Archivo                              | Casos | Pasaron | Fallaron |
| ------------------------------------ | ----- | ------- | -------- |
| scripts/has-release-tag.test.mjs     | 4     | 4       | 0        |
| src/dashboard/DashboardPage.test.tsx | 11    | 11      | 0        |
| src/module.test.tsx                  | 6     | 6       | 0        |
| src/users/search-provider.test.ts    | 2     | 2       | 0        |

Totales: 23 pasaron, 0 fallaron, 0 omitidos, de 23 (4 archivos).

Lint, typecheck, build y `verify:forbidden` en verde.

## Veredicto

APROBADO.
