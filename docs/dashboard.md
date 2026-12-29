# Panel de operación

Ruta `/operations`, permiso `teko:dashboard.read`. Consume `/api/operations/v1/panel/*` del core-bff.

| Bloque            | Endpoint           | Permiso adicional          |
| ----------------- | ------------------ | -------------------------- |
| Colas pendientes  | `counters`         | lo filtra el BFF           |
| Actividad         | `dashboard`        | ninguno                    |
| Pagos (resumen)   | `payments-summary` | `teko:payments-audit.read` |
| Pagos (tendencia) | `payments-trends`  | `teko:payments-audit.read` |

- Sin el permiso de auditoría no se muestran los pagos **ni se piden**.
- De los contadores se muestra solo lo que trae la respuesta.
- `refundRequestsPending` enlaza a `/finance`. El módulo asume que finanzas está instalado (el shell del backoffice lo
  trae): el contrato de módulos todavía no permite preguntar qué hay instalado.
- Cada bloque carga y falla por separado; un 403 se explica sin ofrecer reintento.
- Los montos se muestran sin moneda porque el resumen no la informa. Las fechas usan `Etc/GMT+3`.
- Los tipos de `src/dashboard/types.ts` siguen `openapi/operations.openapi.json` del core-bff.
