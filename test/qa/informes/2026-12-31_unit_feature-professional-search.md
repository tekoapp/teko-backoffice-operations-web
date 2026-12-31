# Informe de pruebas: buscador global, profesionales y estados traducidos

| Dato          | Valor                                         |
| ------------- | --------------------------------------------- |
| Fecha         | 2026-12-31                                    |
| Rama / commit | feature/professional-search sobre 034703c     |
| Entorno       | Windows 11, local, Node 22.16.0, pnpm 12.29.0 |
| Comando       | `vitest run --coverage --maxWorkers=2`        |
| Ejecutor      | ejecución local automatizada                  |

## Unitarias

26 pasaron, 0 fallaron, 0 omitidos (5 archivos). Casos nuevos: consulta al BFF, armado del resultado, aporte en el
manifest con su permiso y traducción de estados según `<html lang>`.

Lint y typecheck en verde; build, build remoto y tamaño se validan en el CI.

## Desvíos y observaciones

Node local 22 (el repo pide 24). No se corrió Playwright ni se probó contra el BFF real.

## Veredicto

APROBADO CON OBSERVACIONES.
