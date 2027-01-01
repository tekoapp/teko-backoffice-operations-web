# Informe de pruebas: pantalla de usuarios y restablecimiento de MFA

| Dato          | Valor                                                                  |
| ------------- | ---------------------------------------------------------------------- |
| Fecha         | 2027-01-01                                                             |
| Rama / commit | feature/user-mfa-reset sobre 91ab533                                   |
| Entorno       | Windows 11, local, Node 22.16.0                                        |
| Comando       | `vitest run --coverage --maxWorkers=2` · `playwright test --workers=1` |
| Ejecutor      | ejecución local automatizada                                           |

## Unitarias

32 pasaron, 0 fallaron, 0 omitidos (6 archivos). Cobertura: líneas 98.66%, ramas 80.82%. Casos nuevos: búsqueda mínima,
restablecimiento con motivo, motivo corto, rechazo del core, sin permiso de restablecer y sin permiso de lectura.

## E2E (API y sesión simuladas)

4 pasaron, 0 fallaron. Caso nuevo `e2e/users.spec.ts`: restablecimiento de punta a punta con accesibilidad básica.
Revisión visual local con la marca del backoffice en claro, oscuro y móvil.

## Desvíos y observaciones

Node local 22 (el repo pide 24). No se probó contra el BFF real.

## Veredicto

APROBADO CON OBSERVACIONES.
