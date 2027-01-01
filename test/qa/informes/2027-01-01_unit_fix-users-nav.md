# Informe de pruebas: la entrada de usuarios no oculta el panel

| Dato          | Valor                           |
| ------------- | ------------------------------- |
| Fecha         | 2027-01-01                      |
| Rama / commit | fix/users-nav sobre eebcb4c     |
| Entorno       | Windows 11, local, Node 22.16.0 |
| Comando       | `vitest run --maxWorkers=2`     |
| Ejecutor      | ejecución local automatizada    |

## Unitarias

33 pasaron, 0 fallaron, 0 omitidos (6 archivos).

## Defectos

Con «Usuarios» como hija de «Operación», el shell ocultaba el grupo entero a quien no tuviera `teko:user.read`. Lo
detectó la suite de composición del shell. Corregido: son dos entradas independientes.

## Veredicto

APROBADO.
