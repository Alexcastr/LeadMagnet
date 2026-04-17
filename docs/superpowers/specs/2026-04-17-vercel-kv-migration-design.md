# Design: Migrar json-server → Next.js API Routes + Upstash Redis

**Fecha:** 2026-04-17  
**Estado:** Aprobado

## Problema

La app desplegada en Vercel falla en `/leads` porque `http://localhost:3001` (json-server) no existe en producción. Los usuarios ven "Error al cargar los leads" y deben correr `npx json-server` manualmente.

## Solución

Reemplazar json-server con Next.js API Routes respaldadas por Upstash Redis (via Vercel Storage marketplace). Un solo comando `vercel dev` para desarrollo local.

> **Nota:** Vercel KV fue deprecado. El reemplazo oficial es Upstash Redis via el marketplace de Vercel Storage. El paquete a usar es `@upstash/redis`.

---

## Setup en Vercel (una sola vez, ANTES del deploy)

1. Vercel Dashboard → **Storage** → **Browse Storage** → **Upstash** → crear database Redis
2. Conectar la database al proyecto `lead-magnet` → Vercel auto-agrega las env vars
3. Localmente: `vercel env pull .env.local` para bajar las credenciales
4. `vercel link` si el proyecto no está linkeado aún

**Env vars que Vercel agrega automáticamente:**
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`

---

## Arquitectura

```
Browser
  └─ fetch("/api/leads")
       └─ Next.js API Route  (src/app/api/leads/route.ts)
            └─ Upstash Redis  (clave: "leads")
```

**Local dev:** `vercel dev` inyecta `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN` automáticamente desde el proyecto linkeado. Sin json-server.

**Producción (Vercel):** Las env vars de Upstash ya están disponibles tras el setup.

---

## Storage

- **Clave Redis:** `leads` → `Lead[]` serializado como JSON
- **Auto-seed:** Si `redis.get("leads")` retorna `null` (primera vez), se inicializa con los 22 leads de `db.json` hardcodeados como constante en el servidor
- **IDs nuevos:** `crypto.randomUUID()` (nativo Node.js, sin dependencias extra)
- **Validación:** Reusar `leadSchema` de `src/lib/leadSchema.ts` en las API routes

---

## API Routes

### `src/app/api/leads/route.ts`

| Método | Lógica | Respuesta |
|--------|--------|-----------|
| GET | `redis.get("leads")` — si null, seed y retornar | `200 Lead[]` |
| POST | Validar con Zod → generar id + fecha_creacion → append → `redis.set` | `201 Lead` |

### `src/app/api/leads/[id]/route.ts`

| Método | Lógica | Respuesta |
|--------|--------|-----------|
| GET | Buscar en array por id | `200 Lead` ó `404` |
| PUT | Validar Zod → reemplazar en array → `redis.set` | `200 Lead` |
| DELETE | Filtrar array → `redis.set` | `204` |

**Manejo de errores:**
- `try/catch` en todos los handlers
- Errores de validación Zod → `400 { error, details }`
- Lead no encontrado → `404 { error }`
- Fallo de Redis → `500 { error }`

---

## Cambios de Código

### Archivos nuevos
- `src/app/api/leads/route.ts`
- `src/app/api/leads/[id]/route.ts`
- `src/lib/redis.ts` — cliente singleton de Upstash Redis

### Archivos modificados

**`src/services/api.ts`**  
Cambiar `BASE_URL = "http://localhost:3001"` → `BASE_URL = ""` (URLs relativas: `/api/leads`)

**`package.json`**  
- Remover scripts: `server`, `dev:all`
- Agregar script: `"dev:vercel": "vercel dev"`
- Agregar dependencia: `@upstash/redis`
- Mover `json-server` y `npm-run-all` a devDependencies (o eliminar)

---

## Lo que NO cambia

- `src/hooks/useLeads.ts` — sin cambios
- `src/hooks/useLeadMutations.ts` — sin cambios
- `src/types/index.ts` — sin cambios
- `src/lib/leadSchema.ts` — sin cambios (se reutiliza en las routes)
- Todo el frontend / componentes — sin cambios

---

## Datos iniciales (seed)

Los 22 leads de `db.json` se hardcodean en el servidor como constante `SEED_LEADS` dentro de `src/app/api/leads/route.ts`. Se cargan automáticamente la primera vez que se llama `GET /api/leads` y Redis está vacío.
