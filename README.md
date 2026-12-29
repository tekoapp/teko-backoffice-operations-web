# teko-backoffice-operacion-web

Micro frontend del grupo **Operación** del backoffice de TekoApp (basePath `/operacion`, permiso de entrada `teko:dashboard.read`).
Se publica como `@tekoapp/teko-backoffice-operacion-web` en GitHub Packages (debe quedar privado, ver "Publicación") y lo compone `teko-backoffice-shell`.
Hoy tiene una pantalla provisoria; las pantallas del grupo se suman en `src/`.

## Piezas

- `src/module.tsx`: manifest (navegación, rutas, permisos).
- `src/api/client.ts`: cliente HTTP con base `/api/operacion/v1` (core-bff).
- `src/i18n/messages.ts`: textos es/en (namespace `operacion`).
- `src/generated/`: salida de `pnpm knx:crud` (marcador vacío hasta usarlo).

## Correr en local

Requiere Node 24 (`.nvmrc`) y pnpm 12.29.0. No necesita token: no instala nada de GitHub Packages.

```bash
pnpm install --frozen-lockfile
pnpm typecheck && pnpm lint && pnpm format:check && pnpm test && pnpm build
pnpm dev   # remote de Module Federation en http://localhost:5174
```

Para verlo dentro del shell antes de publicarlo: `pnpm build && pnpm pack` y, en el shell, apuntar temporalmente la
dependencia `@tekoapp/operacion-web` al `.tgz` (sin commitear).

## Publicación

`release.yml` publica con semantic-release: `develop` -> `beta`, `qa` -> `next`, `master` -> `latest`. La primera
versión (`0.1.0`, la que fija el shell) se publica a mano y se etiqueta `v0.1.0` para que semantic-release continúe
desde ahí:

```bash
pnpm build
env "npm_config_//npm.pkg.github.com/:_authToken=$(gh auth token)" pnpm publish --no-git-checks
git tag v0.1.0 && git push origin v0.1.0
```

La visibilidad del paquete no la fija el código: GitHub Packages ignora `publishConfig.access`. Después de la primera
publicación:

1. Verificar que sea privado:
   `gh api /orgs/tekoapp/packages/npm/teko-backoffice-operacion-web --jq .visibility`. Si no lo es, cambiarlo en la
   configuración del paquete.
2. En "Manage Actions access" del paquete, dar lectura al repo `teko-backoffice-shell`.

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
