# teko-backoffice-operations-web

Micro frontend del grupo **Operación** del backoffice de TekoApp (basePath `/operations`, permiso de entrada `teko:dashboard.read`).
Se publica como `@tekoapp/teko-backoffice-operations-web` en GitHub Packages (debe quedar privado, ver "Publicación") y lo compone `teko-backoffice-shell`.
Su pantalla es el **Panel** (`/operations`): colas pendientes, actividad y, con `teko:payments-audit.read`, resumen y
tendencia de pagos. Ver [docs/dashboard.md](docs/dashboard.md).

## Piezas

- `src/module.tsx`: manifest (navegación, rutas, permisos).
- `src/api/client.ts`: cliente HTTP con base `/api/operations/v1` (core-bff).
- `src/i18n/messages.ts`: textos es/en (namespace `operations`).
- `src/dashboard/`: pantalla del Panel, consultas y tipos del contrato.
- `src/users/`: pantalla de usuarios (búsqueda y restablecer MFA) y su aporte al buscador. Ver [docs/users.md](docs/users.md).
- `src/generated/`: salida de `pnpm knx:crud` (marcador vacío hasta usarlo).

## Correr en local

Requiere Node 24 (`.nvmrc`) y pnpm 12.29.0. No necesita token: no instala nada de GitHub Packages.

```bash
pnpm install --frozen-lockfile
pnpm typecheck && pnpm lint && pnpm format:check && pnpm test && pnpm build
pnpm dev   # remote de Module Federation en http://localhost:5174
```

## Pruebas e2e

`pnpm e2e` compila el harness (`e2e/harness`, un host mínimo que monta el módulo), lo sirve en el puerto 5310
(`E2E_PORT` lo cambia) y corre Playwright con sesión y API simuladas. La primera vez: `pnpm exec playwright install chromium`.
No corre en CI.

Para verlo dentro del shell antes de publicarlo: `pnpm build && pnpm pack` y, en el shell, apuntar temporalmente la
dependencia `@tekoapp/operations-web` al `.tgz` (sin commitear).

## Publicación

`release.yml` publica con semantic-release: `develop` -> `beta`, `qa` -> `next`, `master` -> `latest`. Mientras no
exista un tag `v*` no publica nada (lo controla `scripts/has-release-tag.mjs`): así la primera versión es la `0.1.0`
que fija el shell y no una `1.0.0` automática.

Primera publicación, en este orden:

1. En la organización `tekoapp` (Settings -> Packages), permitir crear solo paquetes privados. Un paquete que se hace
   público no puede volver a ser privado.
2. Pushear `master`, `qa` y `develop`. El job de release termina con un aviso y sin publicar.
3. Desde `master`, publicar a mano (el token necesita `write:packages`) y etiquetar:

```bash
pnpm install --frozen-lockfile && pnpm build
env "npm_config_//npm.pkg.github.com/:_authToken=$(gh auth token)" pnpm publish --no-git-checks
git tag v0.1.0 && git push origin v0.1.0
```

4. Verificar que el paquete sea privado (`publishConfig.access` no lo decide en GitHub Packages):
   `gh api /orgs/tekoapp/packages/npm/teko-backoffice-operations-web --jq .visibility`.
5. En "Manage Actions access" del paquete, dar lectura al repo `teko-backoffice-shell`.

A partir de ahí semantic-release continúa desde `v0.1.0`.

## GitHub Actions

| Variable                                                                 | Apaga (con `false`)                               | Sin definir                     |
| ------------------------------------------------------------------------ | ------------------------------------------------- | ------------------------------- |
| `ACTIONS_ENABLED`                                                        | todos los jobs                                    | encendido                       |
| `ACTIONS_ON_PRIVATE`                                                     | (con `true` permite correr si el repo es privado) | en privado no corre nada        |
| `SECURITY_SCAN_ENABLED`                                                  | gitleaks, Trivy, jscpd, CodeQL, dependency-review | encendido                       |
| `RELEASE_ENABLED`                                                        | release y publicación del paquete                 | encendido                       |
| `MFE_NOTIFY_ENABLED`                                                     | **al revés**: solo con `true` avisa al shell      | apagado                         |
| `MFE_SHELL_REPO`                                                         | (no apaga) repo del shell a avisar                | `tekoapp/teko-backoffice-shell` |
| `SECURITY_CODEQL`, `SECURITY_DEPENDENCY_REVIEW`, `SECURITY_SARIF_UPLOAD` | con `true` los activa en privado                  | solo en público                 |

Secretos: `GH_TOKEN` (opcional; sin él el release no commitea `CHANGELOG.md`/`package.json`), `MFE_DISPATCH_TOKEN`
(Contents: write sobre el shell, solo si se enciende el aviso). La publicación usa `GITHUB_TOKEN`.

Con el plan Free de GitHub, las variables y los secretos de organización no llegan a repos privados. Al pasar este
repo a privado, para volver a encender el CI hay que cargar en el propio repo `ACTIONS_ON_PRIVATE=true` y los secretos que se usen (`GH_TOKEN`, `MFE_DISPATCH_TOKEN`) (o
subir de plan). El apagado por defecto no depende de esa carga.
