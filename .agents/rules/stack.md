# Stack

TypeScript 7 (o 6.x en paquetes con tooling incompatible, ver ADR de stack), ESLint 10 + typescript-eslint,
Vitest 5, Zod 4, React 19 + React Router 8 + Vite 8 (front), NestJS 12 + ioredis (BFF), Prisma/PostgreSQL 18,
Redis 8, Keycloak (IdP de ejemplo en dev). Estilos con Tailwind 4 y componentes de `@konnectere/ui` (Radix).
Gestor: pnpm 12. Runtime: Node 24. Contenedores: Docker multi-stage; k8s con kustomize.
Librerías konnectere desde npmjs (alias `@konnectere/*`); los MFE propios se publican como
`@tekoapp/teko-backoffice-*-web` en GitHub Packages.
