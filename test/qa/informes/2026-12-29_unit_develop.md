# Informe de pruebas: teko-backoffice-operations-web

| Dato          | Valor                                                     |
| ------------- | --------------------------------------------------------- |
| Fecha         | 2026-12-29                                                |
| Rama / commit | develop / 12f27fc                                         |
| Entorno       | Windows 11, local, Node 24.24.0, pnpm 12.29.0, sin Docker |
| Comando       | `vitest run --reporter=json`                              |
| Ejecutor      | agente implementador                                      |

## Unitarias

Totales: 9 pasaron, 0 fallaron, 0 omitidos, de 9.
Typecheck, format check y build en verde. Lint: sin errores ni advertencias.

| Archivo                            | Casos | Pasaron | Fallaron |
| ---------------------------------- | ----- | ------- | -------- |
| src/module.test.tsx                | 6     | 6       | 0        |
| src/pages/PlaceholderPage.test.tsx | 3     | 3       | 0        |

## Defectos

Ninguno abierto.

## Observaciones

- Sin e2e propio: el recorrido en navegador se prueba desde el shell.

## Veredicto

APROBADO CON OBSERVACIONES: todo en verde en la última corrida; pendiente lo listado arriba.

## Segunda corrida: correcciones de revisión

Rama / commit: develop / 2e61f03. Mismo entorno que la corrida anterior.

Cambio verificado: las librerías de konnectere pasan a `@konnectere/*` en npmjs y se ajusta la documentación.

install --frozen-lockfile desde limpio en verde; build:remote y presupuesto de tamaño en verde; typecheck, format check y build en verde. `pnpm audit --prod`: sin vulnerabilidades conocidas.

Totales: 9 pasaron, 0 fallaron, de 9 (2 archivos; líneas 100%). Lint: sin errores ni advertencias.

Veredicto: APROBADO CON OBSERVACIONES. Siguen abiertas las observaciones de la primera corrida.

## Tercera corrida: segunda revisión

Rama / commit: develop / 021cafc. Windows 11, Node 24.24.0, pnpm 12.29.0, sin Docker.

Clon limpio con `--frozen-lockfile`: typecheck, lint (0 errores, 0 advertencias), format check, build, `build:remote`, presupuesto de tamaño,
`verify:forbidden` y `pnpm audit` (nivel alto) en verde.

Totales: 13 pasaron, 0 fallaron, de 13 (3 archivos; líneas 100%).

Cambio verificado: `release.yml` no publica sin un tag `v*`.

- `scripts/has-release-tag.test.mjs` (4 casos, nuevos): 2 fallaron antes del cambio y los 4 pasan después.
- Con semantic-release en modo de prueba sobre un repositorio temporal: sin tag calcula `1.0.0`; con `v0.1.0` no
  publica en ninguna de las tres ramas, y un `feat` posterior en `develop` calcula `0.2.0-beta.1`.
- El workflow no se ejecutó en GitHub Actions.

Veredicto: APROBADO.

## Cuarta corrida: nombres en inglés

Rama / commit: develop / a54ed09. Windows 11, Node 24.24.0, pnpm 12.29.0, sin Docker.

Cambio verificado: módulos, rutas, paquetes e identificadores pasan a inglés.

typecheck, lint (0 errores, 0 advertencias), format check, build, build:remote, presupuesto de tamaño y verify:forbidden en verde.

Totales: 13 pasaron, 0 fallaron, de 13 (3 archivos; líneas 100%).

Veredicto: APROBADO.
