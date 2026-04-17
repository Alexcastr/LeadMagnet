# Roadmap de Desarrollo: LeadMagnet Dashboard
> Stack: Next.js 15 · TypeScript · Tailwind · shadcn/ui · TanStack Query v5 · Bun

---

## FASE 1: Setup y Configuración Inicial ✅
- [x] Inicializar proyecto Next.js con Bun:
  ```bash
  bunx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir
  ```
- [x] Limpiar código base de Next.js (eliminar contenido de `globals.css` excepto directivas Tailwind, limpiar `page.tsx`).
- [x] Inicializar **shadcn/ui**:
  ```bash
  bunx shadcn@latest init
  ```
  - Elegir estilo "New York", color base "Violet", CSS variables activadas.
- [x] Instalar dependencias core:
  ```bash
  bun add @tanstack/react-query @tanstack/react-query-devtools
  bun add @tanstack/react-table
  bun add react-hook-form @hookform/resolvers zod
  bun add zustand
  bun add lucide-react date-fns recharts
  bun add next-themes
  bun add react-markdown
  ```
- [x] Configurar **json-server** (Backend Mock):
  ```bash
  bun add -d json-server npm-run-all
  ```
  - Crear `db.json` en la raíz con **15 leads mockeados** variados:
    - Campos: `id`, `nombre`, `email`, `telefono`, `fuente` (`instagram` | `facebook` | `landing_page` | `referido` | `otro`), `producto_interes`, `presupuesto` (USD), `fecha_creacion`.
    - Distribuir fechas entre los últimos 30 días para poder probar filtros de fecha.
    - Variar presupuestos entre $0 y $5000 para que las métricas sean interesantes.
  - Configurar `package.json` scripts:
    ```json
    "dev": "next dev",
    "server": "json-server --watch db.json --port 3001",
    "dev:all": "run-p dev server"
    ```
  - > Con Bun: `bun run dev:all` levanta ambos procesos.

---

## FASE 2: Estructura, Layout y Tematización ✅
- [x] Definir estructura de carpetas bajo `src/`:
  ```
  src/
  ├── app/                    # Next.js App Router (rutas y layouts)
  │   └── api/ai-summary/     # Route Handler para IA
  ├── components/
  │   ├── ui/                 # Componentes shadcn (auto-generados)
  │   ├── features/           # Componentes de dominio (LeadTable, LeadForm, etc.)
  │   └── layout/             # AppShell, Sidebar, Navbar, ThemeToggle
  ├── hooks/                  # Custom hooks (useLeads, useLeadMutations, useFilters)
  ├── lib/                    # utils, queryClient, cn helper
  ├── services/               # api.ts — fetchers apuntando a json-server
  ├── stores/                 # Zustand stores (uiStore para sidebar/drawer state)
  └── types/                  # Lead, ApiResponse, FilterState, etc.
  ```
- [x] Definir tipos en `src/types/index.ts`:
  - `Lead`, `LeadFormData`, `LeadFilters`, `LeadSource` (enum de fuentes permitidas).
- [x] Implementar Theme (Claro/Oscuro):
  - Instalar y configurar `ThemeProvider` de `next-themes` en el layout raíz.
  - Ajustar `globals.css`: paleta Violeta (`violet-600`/`violet-900`) como primario, Coral/Naranja como acento.
  - Componente `<ThemeToggle>` con animación suave (icono Sol/Luna con `transition`).
- [x] Crear el **App Shell** (`src/components/layout/`):
  - **Desktop:** Sidebar fijo de 240px con íconos + labels. Marca "LeadMagnet" con logo SVG simple.
  - **Mobile:** Drawer que se abre con botón hamburguesa (usar `<Sheet>` de shadcn).
  - Navegación: `Dashboard` (LayoutDashboard icon) y `Leads` (Users icon).
  - Footer del sidebar: avatar placeholder + ThemeToggle.
- [x] Agregar componentes shadcn necesarios para las fases siguientes:
  ```bash
  bunx shadcn@latest add button input label select badge card table
  bunx shadcn@latest add dialog drawer sheet toast sonner
  bunx shadcn@latest add form skeleton separator avatar
  bunx shadcn@latest add alert-dialog popover calendar
  ```
- [x] Configurar **TanStack Query Provider** en el layout raíz (con `ReactQueryDevtools` solo en `development`).
- [ ] Verificar responsividad del shell en móvil (320px), tablet (768px) y desktop (1280px).

---

## FASE 3: Módulo de Leads — CRUD Completo ✅
- [x] **Servicios API** (`src/services/api.ts`):
  - Fetchers genéricos con manejo de errores tipados: `getLeads`, `getLeadById`, `createLead`, `updateLead`, `deleteLead`.
  - Parámetros de query para filtros server-side (json-server los soporta nativamente).
- [x] **Custom Hooks** (`src/hooks/`):
  - `useLeads(filters)`: `useQuery` con client-side filtering/sorting/pagination.
  - `useLeadMutations()`: `useMutation` para create/update/delete con `invalidateQueries` automático.
  - `useFilters()`: Estado de filtros con persistencia en Zustand + localStorage (`filtersStore`).
- [x] **Listado Principal — Tabla** (`src/components/features/leads/LeadTable.tsx`):
  - `@tanstack/react-table` para columnas configurables.
  - Columnas: nombre, email, fuente (Badge con color), producto_interés, presupuesto (formateado USD), fecha, acciones.
  - Columna `fuente` con Badge de color único por fuente (instagram=purple, facebook=blue, etc.).
  - Skeleton Loaders: filas ghost durante carga (`<Skeleton>` de shadcn).
  - **Estado vacío:** Ilustración con CTA "Agregar primer lead".
  - **Estado de error:** Alert con ícono y botón "Reintentar".
- [x] **Filtros y Búsqueda** (`LeadFiltersBar.tsx`):
  - Barra de búsqueda con debounce (300ms) por nombre o email.
  - `<Select>` filtro por fuente (con opción "Todas").
  - **Filtro por rango de fechas** con `<Popover>` + `<Calendar>` + `date-fns`.
  - Ordenamiento por fecha (más recientes / más antiguos).
  - Botón "Limpiar filtros" que resetea todo.
  - Estado de filtros persistido en localStorage via Zustand.
- [x] **Paginación** (`LeadPagination.tsx`):
  - Controles `Anterior / Siguiente` + selector de página.
  - Mostrar "X de Y leads" para contexto.
  - Tamaño de página configurable (10 / 25 / 50).
- [x] **Crear/Editar Lead — Sheet** (`LeadFormSheet.tsx`):
  - `<Sheet>` lateral (right side) con `<Form>` de shadcn + React Hook Form + Zod.
  - Schema Zod con validaciones exactas del enunciado.
  - Mismo componente para crear y editar (prop `lead?: Lead`).
  - Toast de éxito/error con Sonner.
  - Loading state en botón submit (spinner inline).
- [x] **Ver Detalle de Lead — Sheet** (`LeadDetailSheet.tsx`):
  - `<Sheet>` derecho con info formateada en secciones con íconos.
  - Badge de fuente con color, presupuesto formateado, fecha legible en español.
  - Botones "Editar" y "Eliminar" en el footer del Sheet.
- [x] **Eliminar Lead** (`DeleteLeadDialog.tsx`):
  - `<AlertDialog>` de confirmación antes de ejecutar la mutación.
  - Toast de confirmación post-eliminación.

---

## FASE 4: Dashboard y Estadísticas ✅
- [x] Página `/dashboard` como ruta por defecto (`/` redirige a `/dashboard`).
- [x] **Métricas Cards** (4 cards en grid 2x2 → 4x1 en desktop):
  - Total de leads (con ícono Users).
  - Promedio de presupuesto USD (con ícono TrendingUp).
  - Leads últimos 7 días (con delta vs semana anterior).
  - Fuente principal (la fuente con más leads).
- [x] **Gráficos con Recharts**:
  - Bar chart: Leads por fuente (con colores por fuente).
  - Area chart: Leads creados por día (últimos 30 días).
- [x] Calcular métricas desde datos cacheados por React Query (sin llamadas adicionales).
- [x] Skeleton loaders en cards y gráficos durante carga inicial.
- [x] Sección "Leads recientes" — mini-tabla con los últimos 5 leads + link "Ver todos".

---

## FASE 5: Integración de IA — Resumen Inteligente ✅
- [x] Route Handler `src/app/api/ai-summary/route.ts`:
  - Recibe array de leads + `provider` (groq | cerebras) vía POST.
  - **Groq** (`GROQ_API_KEY`, modelo `moonshotai/kimi-k2-instruct-0905`) y **Cerebras** (`CEREBRAS_API_KEY`, modelo `llama3.1-8b`).
  - Alternados en cada llamada: el cliente usa un contador `useRef` para pasar qué proveedor usar.
  - Prompt sistémico: analista de marketing OMC, responde análisis general + fuente principal + 3 recomendaciones.
  - Ambos proveedores usan la API OpenAI-compatible (sin SDKs extra, solo `fetch`).
  - Variables de entorno en `.env.example`.
- [x] UI "Resumen Inteligente" (`src/components/features/ai/AiSummary.tsx`):
  - Card en el Dashboard con filtro por fuente.
  - Botón "Generar resumen" con estado de carga (shimmer + spinner).
  - Muestra qué proveedor respondió (badge).
  - Render del resultado con `react-markdown`.
  - Estado de error con mensaje claro.

---

## FASE 6: Testing, Accesibilidad y Detalles Finos
- [x] **Tests** con Vitest + React Testing Library (38 tests, 5 suites):
  - Test 1: Schema Zod — validaciones del formulario (casos válidos e inválidos).
  - Test 2: Componente `<LeadTable>` — renderiza filas correctamente con datos mock.
  - Test 3: `filtersStore` — aplica y resetea filtros correctamente.
  - Test 4: Funciones de cálculo de métricas del dashboard.
  - Test 5 (bonus): Componente `<LeadFormSheet>` — submit, validación, modo edición.
- [ ] **Accesibilidad:**
  - `aria-label` en todos los modales, drawers y botones de ícono.
  - Contraste de colores WCAG AA (verificar con DevTools).
  - Navegación por teclado en tabla y formularios (Tab order correcto).
  - `role="status"` en skeleton loaders y estados de carga.
- [ ] Responsive final: probar en 320px, 375px, 768px, 1024px, 1440px.
- [ ] Micro-interacciones finales: hover en filas de tabla, transición de Drawer, animación de badge.

---

## FASE 7: Despliegue y Documentación
- [ ] **Adaptador para producción** (Vercel es serverless, json-server no persiste):
  - Crear `src/lib/data/leads.ts` con array estático de 15 leads como fallback.
  - En `services/api.ts`: si `process.env.NODE_ENV === 'production'`, usar los datos estáticos con lógica de filtrado local.
  - Documentar esto claramente en README.
- [ ] **Vercel Deploy:**
  - Configurar variables de entorno en Vercel (`ANTHROPIC_API_KEY`).
  - Crear `env.example` con todas las variables necesarias.
- [ ] **README.md completo:**
  - Demo GIF o screenshots (modo claro y oscuro).
  - Stack y justificación de decisiones técnicas.
  - Setup local: `bun install` + `bun run dev:all`.
  - Explicación de la arquitectura de datos (json-server en dev, datos estáticos en prod).
  - Cómo configurar la integración con Anthropic.

---

## Notas Técnicas Importantes

### Por qué estas elecciones
| Decisión | Alternativa | Razón |
|---|---|---|
| `@tanstack/react-table` | tabla manual | Sorting, filtering y paginación out of the box |
| `Sonner` sobre `Toast` básico | shadcn Toast | API más simple, mejor UX por defecto |
| URL params para filtros | localStorage | Permite compartir/bookmarkear vistas filtradas |
| Anthropic API | Groq/OpenAI | Ecosistema conocido, haiku es rápido y barato |
| `--src-dir` en Next.js | raíz | Separa código de config, más limpio |

### Fuentes de leads (valores exactos del enunciado)
```typescript
export const LEAD_SOURCES = ['instagram', 'facebook', 'landing_page', 'referido', 'otro'] as const;
```

### Convenciones de commits
```
feat: add lead creation form with zod validation
fix: correct date range filter logic
chore: add shadcn table and form components
```
