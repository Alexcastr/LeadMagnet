# Design: Migrar json-server → Next.js API Routes + Vercel KV

**Fecha:** 2026-04-17  
**Estado:** Aprobado

## Problema

La app desplegada en Vercel falla en `/leads` porque `http://localhost:3001` (json-server) no existe en producción. Los usuarios ven "Error al cargar los leads" y deben correr `npx json-server` manualmente.

## Solución

Reemplazar json-server con Next.js API Routes respaldadas por Vercel KV (Redis). Un solo comando `vercel dev` para desarrollo local.

---

## Arquitectura

```
Browser
  └─ fetch("/api/leads")
       └─ Next.js API Route  (src/app/api/leads/route.ts)
            └─ Vercel KV     (Redis, clave: "leads")
```

**Local dev:** `vercel dev` inyecta `KV_REST_API_URL` y `KV_REST_API_TOKEN` automáticamente desde el proyecto linkeado en Vercel. Sin json-server.

**Producción (Vercel):** Las env vars del KV ya están disponibles en el proyecto.

---

## Storage

- **Clave KV:** `leads` → `Lead[]` serializado como JSON
- **Auto-seed:** Si `kv.get("leads")` retorna `null` (primera vez), se inicializa con los 22 leads de `db.json` hardcodeados en el servidor
- **IDs nuevos:** `crypto.randomUUID()` (nativo Node.js, sin dependencias extra)
- **Validación:** Reusar `leadSchema` de `src/lib/leadSchema.ts` en las API routes

---

## API Routes

### `src/app/api/leads/route.ts`

| Método | Lógica | Respuesta |
|--------|--------|-----------|
| GET | `kv.get("leads")` — si null, seed y retornar | `200 Lead[]` |
| POST | Validar con Zod → generar id + fecha_creacion → append → `kv.set` | `201 Lead` |

### `src/app/api/leads/[id]/route.ts`

| Método | Lógica | Respuesta |
|--------|--------|-----------|
| GET | Buscar en array por id | `200 Lead` ó `404` |
| PUT | Validar Zod → reemplazar en array → `kv.set` | `200 Lead` |
| DELETE | Filtrar array → `kv.set` | `204` |

**Manejo de errores:**
- `try/catch` en todos los handlers
- Errores de validación Zod → `400 { error, details }`
- Lead no encontrado → `404 { error }`
- Fallo de KV → `500 { error }`

---

## Cambios de Código

### Archivos nuevos
- `src/app/api/leads/route.ts`
- `src/app/api/leads/[id]/route.ts`

### Archivos modificados

**`src/services/api.ts`**  
Cambiar `BASE_URL = "http://localhost:3001"` → `BASE_URL = ""` (URLs relativas: `/api/leads`)

**`package.json`**  
- Remover scripts: `server`, `dev:all`  
- Agregar script: `"dev:vercel": "vercel dev"`  
- Agregar dependencia: `@vercel/kv`

---

## Setup Requerido (una sola vez)

1. `vercel link` (si no está linkeado)
2. Crear KV database en Vercel Dashboard → Settings → Storage
3. `vercel env pull .env.local` para obtener `KV_REST_API_URL` y `KV_REST_API_TOKEN` localmente
4. `npm install @vercel/kv`

---

## Lo que NO cambia

- `src/hooks/useLeads.ts` — sin cambios
- `src/hooks/useLeadMutations.ts` — sin cambios
- `src/types/index.ts` — sin cambios
- `src/lib/leadSchema.ts` — sin cambios (se reutiliza en las routes)
- Todo el frontend / componentes — sin cambios

---

## Datos iniciales (seed)

Los 22 leads de `db.json` se hardcodean en el servidor como constante `SEED_LEADS`. Se cargan automáticamente la primera vez que se llama `GET /api/leads` y el KV está vacío.
