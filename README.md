# HouseFinance · Finanzas del hogar

App móvil-first para consolidar a mano las finanzas del hogar: créditos, servicios, préstamos a terceros, tarjetas, recibos, pagos, cobros e ingresos. Su objetivo es saber cada mes qué toca pagar, qué está atrasado y cómo va el balance.

> **Estado:** en desarrollo del MVP. El código llegará fase a fase siguiendo el plan de implementación.

## Qué hace el MVP

- **Obligaciones:** créditos, servicios, préstamos por cobrar y tarjetas de crédito, con su periodicidad y su día de vencimiento.
- **Recibos:** se generan solos cada mes. Se pagan o se cobran con su capital e intereses, y el pago se puede anular.
- **Aportes y ajustes:** pagos extra a capital y ajuste de lo dispuesto en la tarjeta.
- **Ingresos:** salario, regalos y otros ingresos del mes.
- **Actores:** personas, bancos y empresas que participan en cada registro.
- **Inicio y Hoy:** el balance del mes, la agenda de pagos, lo atrasado y el aviso para registrar el ingreso fijo.

## Stack

| Pieza      | Tecnología                                                                  |
| ---------- | --------------------------------------------------------------------------- |
| Monorepo   | pnpm + Turborepo                                                            |
| Web        | Next.js 16 (App Router), Tailwind CSS, shadcn/ui, next-intl, TanStack Query |
| API        | Hono con `@hono/zod-openapi` (OpenAPI 3.1)                                  |
| Datos      | Supabase (Postgres y Auth, Frankfurt) con Drizzle ORM                       |
| Despliegue | Vercel (web, API y cron)                                                    |
| Calidad    | TypeScript estricto, ESLint, Prettier, Vitest, Playwright y GitHub Actions  |

La arquitectura sigue **Clean Architecture** y **SOLID**: el dominio no depende de nada y las dependencias apuntan siempre hacia dentro.

```
apps/
  web/            Presentación (Next.js): solo conoce contracts y ui
  api/            Entrada HTTP (Hono) y composición
packages/
  domain/         Entidades, objetos de valor y reglas de negocio
  application/    Casos de uso y puertos
  db/             Esquema Drizzle, migraciones y repositorios
  contracts/      Esquemas Zod de la API y cliente tipado
  ui/             Componentes y tokens de diseño
  config/         tsconfig, ESLint y Prettier compartidos
```

## Convenciones

- **Idioma:** el código, los contratos, los campos y los valores van en inglés; la documentación y los temas funcionales, en español.
- **Dinero** en céntimos enteros y **fechas** sin zona horaria (`YYYY-MM-DD`).
- **La API nunca devuelve textos**, solo códigos de error. La web los traduce con next-intl.

## Ramas y versiones

| Rama                  | Uso                                                      | Se integra en  |
| --------------------- | -------------------------------------------------------- | -------------- |
| `main`                | Fases completas; es lo que se despliega                  | —              |
| `feature/F<n>`        | Una por fase del plan (`feature/F3`)                     | `main`         |
| `feature/F<n>-US<nn>` | Una por historia o tarea del backlog (`feature/F3-US09`) | `feature/F<n>` |

- Todo entra por pull request, con la CI en verde y fusión _merge commit_. No se hace push directo a `main` ni a las ramas de fase.
- Los elementos de una fase se desarrollan de uno en uno y en el orden del backlog.
- Al integrar cada fase se etiqueta `main`: de `v0.1.0` (fase 0) a `v0.8.0` (fase 7). La fase 8 cierra el MVP con la **`v1.0.0`**.

| Fase | Módulo                              | Versión    |
| ---- | ----------------------------------- | ---------- |
| 0    | Cimientos                           | v0.1.0     |
| 1    | Sesión                              | v0.2.0     |
| 2    | Actores                             | v0.3.0     |
| 3    | Obligaciones                        | v0.4.0     |
| 4    | Recibos, pagos, cobros y job diario | v0.5.0     |
| 5    | Aportes y ajustes                   | v0.6.0     |
| 6    | Ingresos                            | v0.7.0     |
| 7    | Inicio, Hoy y avisos                | v0.8.0     |
| 8    | Cierre del MVP                      | **v1.0.0** |

## Puesta en marcha

### Requisitos

- Node.js 22.12 o superior (fijado en [`.nvmrc`](./.nvmrc) y en `engines` de [`package.json`](./package.json); con [nvm](https://github.com/nvm-sh/nvm), `nvm use`).
- pnpm 10 o superior (el repositorio fija `pnpm@10.28.0` en `packageManager`; con [Corepack](https://nodejs.org/api/corepack.html), `corepack enable` lo instala solo).
- Un proyecto de Supabase (Postgres y Auth) para desarrollar contra él. Cómo crearlo, sus variables y cómo crear un usuario a mano (no hay registro público) están en [`docs/supabase.md`](./docs/supabase.md).

### Instalación

```sh
git clone https://github.com/Germanedt/HouseFinance.git
cd HouseFinance
pnpm install
```

### Variables de entorno

Cada app tiene su propio `.env.example`, sin valores reales. Cópialo a `.env` y rellénalo:

```sh
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
```

- **`apps/api/.env`:** credenciales de Supabase, las dos cadenas de conexión a Postgres (`DATABASE_URL` para la API, `MIGRATIONS_DATABASE_URL` para las migraciones), `CRON_SECRET` y `WEB_ORIGIN`. Detalladas en `docs/supabase.md`.
- **`apps/web/.env`:** solo `NEXT_PUBLIC_API_BASE_URL`, la URL de `apps/api` en local o en producción.

Los secretos reales nunca se suben al repositorio: en producción viven en los secretos de GitHub Actions y en las variables de entorno de los proyectos de Vercel.

### Comandos de Turborepo

Desde la raíz, cada uno corre en todos los paquetes afectados (con caché de Turborepo):

| Comando                             | Qué hace                                                         |
| ----------------------------------- | ---------------------------------------------------------------- |
| `pnpm build`                        | Compila todos los paquetes y apps, respetando el orden de capas. |
| `pnpm typecheck`                    | `tsc --noEmit` en todo el monorepo.                              |
| `pnpm lint`                         | ESLint en todo el monorepo (reglas de capas incluidas).          |
| `pnpm test`                         | Vitest de cada paquete, con su informe de cobertura.             |
| `pnpm format` / `pnpm format:check` | Formatea con Prettier, o solo comprueba que ya lo está.          |

Para correr uno solo en un paquete: `pnpm --filter @hf/web test` (o `@hf/api`, `@hf/domain`…). Las pruebas de integración de `@hf/db` (contra un Postgres temporal, nunca Supabase) se lanzan con `pnpm turbo run test:integration` y necesitan `TEST_DATABASE_URL`; la CI las ejecuta así en cada pull request con un contenedor de servicio de GitHub Actions.

### Arrancar en local

```sh
pnpm --filter @hf/web dev   # http://localhost:3000
```

`apps/api` todavía no tiene servidor de desarrollo propio: expone `app` (la instancia de Hono) para que F0-13 la sirva con el adaptador de Vercel. Hasta entonces se prueba con sus propias pruebas (`pnpm --filter @hf/api test`), que llaman a las rutas con `app.request(...)` sin levantar ningún puerto.

### Mapa del monorepo

```
apps/
  web/              Presentación (Next.js App Router); solo conoce @hf/contracts y @hf/ui
    src/app/          Rutas: grupos (public) y (private), páginas y layouts
    src/components/   Componentes compartidos entre features (p. ej. BottomNav)
    src/utils/        Formato de dinero y fechas (F0-17)
    src/session/      Tokens: acceso en memoria, refresco en localStorage (F0-18)
    src/providers/    TanStack Query y su fábrica de claves de caché (F0-18)
    src/i18n/, messages/  Configuración y catálogo de next-intl (F0-16)
  api/              Entrada HTTP (Hono) y composición; nunca conoce @hf/ui
packages/
  domain/           Entidades, objetos de valor y reglas de negocio puras (sin librerías)
  application/      Casos de uso y los puertos que implementa la infraestructura
  db/               Esquema Drizzle, migraciones y repositorios (implementa los puertos)
  contracts/        Esquemas Zod de la API, códigos de error y el cliente tipado que usa la web
  ui/               Componentes de diseño (shadcn/ui) y tokens; sin lógica de negocio
  config/           tsconfig, ESLint (incluidas las reglas de capas) y Prettier compartidos
docs/
  supabase.md       Proyecto de Supabase, variables de entorno y migraciones
  vercel.md         Proyectos de Vercel y despliegue a producción (F0-13)
```

Las dependencias solo apuntan hacia dentro, hacia el dominio (tabla completa en la skill de estándares de código). Un paquete que importe lo que su capa no permite —por ejemplo, `apps/web` importando `@hf/db`— falla en `pnpm lint`.

### Documentos del proyecto

El plan de implementación, el backlog y las reglas de negocio y de contratos que guían este código viven en los documentos del proyecto, fuera del repositorio:

- **Entendimiento del negocio** (`mvp-entendimiento-negocio.md`): reglas de negocio del MVP.
- **Stack tecnológico** (`stack-tecnologico.md`): decisiones técnicas, capas y la política de ramas.
- **Contratos de la API** (`contratos-api.md`): glosario funcional → código, endpoints, esquemas y catálogo de errores.
- **Backlog del MVP** (`backlog-mvp.md`): el plan de implementación completo, fase a fase.

## Despliegue

`apps/api` y `apps/web` se despliegan como dos proyectos de Vercel independientes, con las funciones en Frankfurt y sin entornos de vista previa: solo `main` despliega. Es trabajo de infraestructura que se hace a mano en el panel de Vercel; el runbook completo —crear los proyectos, sus variables de entorno y el orden (migraciones antes que despliegue)— está en [`docs/vercel.md`](./docs/vercel.md).

## Seguridad

Los secretos (claves de Supabase, `CRON_SECRET`…) **nunca** se suben al repositorio. Se guardan en los secretos de GitHub Actions y en las variables de entorno de Vercel. Cada app tiene un `.env.example` sin valores reales.
