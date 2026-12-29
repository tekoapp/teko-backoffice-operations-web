# Informe de pruebas: teko-backoffice-operations-web (Panel)

| Dato          | Valor                                                      |
| ------------- | ---------------------------------------------------------- |
| Fecha         | 2026-12-29                                                 |
| Rama / commit | feat/dashboard / d7b8089                                   |
| Entorno       | Windows 11, local, Node 24.24.0, pnpm 12.29.0, sin Docker  |
| Comandos      | `pnpm test`, `pnpm e2e` y el resto de la puerta de calidad |
| Ejecutor      | agente implementador                                       |

## Puerta de calidad

lint (0 advertencias), typecheck, format:check, build, build:remote, check:size (8,07 KB gzip de 50) y
verify:forbidden en verde.

## Unitarias y de componentes (Vitest + MSW)

Totales: 21 pasaron, 0 fallaron, de 21 (3 archivos; líneas 100%, ramas 88%).

## E2E (Playwright, módulo montado en harness, API y sesión simuladas)

| Caso                                                          | Resultado |
| ------------------------------------------------------------- | --------- |
| Con auditoría de pagos: colas, actividad, pagos y a11y básica | pasó      |
| Solo permiso del panel: no muestra ni pide los pagos          | pasó      |
| Sin permiso: acceso denegado por URL directa                  | pasó      |

## Defectos

Ninguno abierto.

## Observaciones

- No se probó contra el core-bff real: queda para el e2e cruzado.
- La a11y es la red mínima del kit (sin axe).

## Veredicto

APROBADO CON OBSERVACIONES.
