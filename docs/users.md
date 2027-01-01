# Usuarios

Ruta `/operations/users`, permiso `teko:user.read`. Busca por nombre o correo (`GET /api/operations/v1/users`, desde
2 caracteres, hasta 10 resultados).

- **Restablecer MFA** (permiso `teko:user-mfa.reset`): para quien perdió su segundo factor. Pide un motivo (10 a 500
  caracteres) y llama a `POST /api/operations/v1/users/:referenceId/mfa/reset`. El core cierra las sesiones de la
  persona, le avisa por correo y deja actor y motivo en la auditoría.
- Un rechazo del core (sin MFA activo, cuenta propia o de staff) se muestra en el diálogo.
- El buscador global sigue copiando el correo al elegir un usuario.
