# Vercel: proyectos y despliegue a producción (F0-13)

HouseFinance se despliega en **dos proyectos de Vercel independientes** desde el mismo
monorepo: uno para `apps/api` y otro para `apps/web`. Ninguno tiene entornos de vista previa:
**solo la rama `main` despliega**. Esta tarea es infraestructura que se hace a mano en el
panel de Vercel (y una sola vez); no hay código de HouseFinance que la sustituya, así que este
documento es su runbook.

> Antes de empezar, necesitas los secretos de `docs/supabase.md` (sección 3) ya creados en
> Supabase, y el repositorio en GitHub con `main` y `feature/F0` protegidas (F0-04).

## 1. Crear los dos proyectos

En [vercel.com](https://vercel.com), **Add New → Project**, e importa `Germanedt/HouseFinance`
dos veces (una por app):

| Proyecto           | Root Directory | Framework Preset |
| ------------------ | -------------- | ---------------- |
| `housefinance-api` | `apps/api`     | Other            |
| `housefinance-web` | `apps/web`     | Next.js          |

En **Settings → General** de cada uno:

- **Root Directory:** la de la tabla (Vercel detecta el monorepo de pnpm/Turborepo solo con
  esto, incluido el filtrado por `--affected` con su caché remota).
- **Node.js Version:** la de `.nvmrc` (22.x).
- **Function Region:** `fra1` (Frankfurt, Europa Central) — la misma región que el proyecto de
  Supabase, para no añadir latencia entre la API y la base de datos.

### Build de la API

`apps/api` todavía no expone un adaptador de servidor (llega en esta misma tarea): Vercel
necesita una función serverless que sirva `app` (la instancia de Hono exportada por
`apps/api/src/index.ts`). Pasos:

1. Añade la dependencia del adaptador: `pnpm --filter @hf/api add @hono/vercel`.
2. Crea `apps/api/api/index.ts`:

   ```ts
   import { handle } from '@hono/vercel';
   import { app } from '../src/index.js';

   export const GET = handle(app);
   export const POST = handle(app);
   export const PATCH = handle(app);
   export const DELETE = handle(app);
   ```

3. En **Settings → Build & Development** del proyecto `housefinance-api`, dejar el _Build
   Command_ y el _Output Directory_ por defecto (Vercel detecta las funciones de `api/` solas).

### Build de la web

Ya construye con `next build` (F0-15): no necesita nada adicional, Vercel detecta el preset
de Next.js solo.

## 2. Solo despliega `main`

En **Settings → Git** de **ambos** proyectos:

- **Production Branch:** `main`.
- **Deploy Hooks / Preview Deployments:** desactiva los despliegues de vista previa (no hay
  entorno de _staging_ ni de _preview_ en este proyecto — `docs/supabase.md` explica por qué:
  un único Supabase, sin entornos adicionales). En la pestaña _Git_, desmarca la casilla de
  desplegar en cada _pull request_ / rama que no sea `main`.

## 3. Variables de entorno

En **Settings → Environment Variables** de cada proyecto, entorno **Production** únicamente
(no hace falta _Preview_ ni _Development_, al no haber vistas previas):

- **`housefinance-api`:** `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`,
  `DATABASE_URL`, `CRON_SECRET`, `WEB_ORIGIN` (la URL de producción del proyecto
  `housefinance-web`, sin barra final). Todas con el origen que indica la tabla de
  `docs/supabase.md`.
- **`housefinance-web`:** `NEXT_PUBLIC_API_BASE_URL` (la URL de producción del proyecto
  `housefinance-api`, sin barra final).

`WEB_ORIGIN` y `NEXT_PUBLIC_API_BASE_URL` se cruzan entre los dos proyectos: hace falta crear
primero ambos proyectos (para conocer sus dos URLs de producción) y solo entonces rellenar
estas dos variables.

## 4. Migraciones antes de desplegar

El criterio de aceptación de F0-13 exige que, al fusionar en `main`, **primero se apliquen las
migraciones pendientes a Supabase y después se despliegue**. Hasta que exista un token de
Vercel con el que automatizarlo desde GitHub Actions (fuera del alcance de esta sesión: hace
falta crearlo a mano en el panel de Vercel y guardarlo como secreto), el orden se sigue así:

1. El pull request de integración de `feature/F0` en `main` se fusiona con la CI en verde.
2. Se aplican las migraciones pendientes (`docs/supabase.md`, sección 7: el workflow manual de
   GitHub Actions, o `pnpm --filter @hf/db db:migrate` con `MIGRATIONS_DATABASE_URL` desde un
   ordenador con acceso).
3. Solo entonces se despliega: en cada proyecto, **Deployments → Redeploy** sobre el último
   commit de `main` (o, si ya está activado el despliegue automático en `main`, comprobar que
   el que se disparó al fusionar corresponde a un commit posterior a las migraciones).

En una fase posterior se automatiza con un _workflow_ de GitHub Actions que, en un `push` a
`main`, aplica las migraciones y solo entonces llama al _Deploy Hook_ de cada proyecto.

## 5. Comprobar el despliegue

```sh
curl -s https://<url-de-housefinance-api>/v1/openapi.json | head -c 200
```

Debe devolver el documento OpenAPI (empieza por `{"openapi":"3.1.0"`). Y la web
(`https://<url-de-housefinance-web>`) debe cargar su página inicial sin errores en la consola.
