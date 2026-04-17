# LeadMagnet Dashboard

Frontend CRM ligero para gestionar leads de embudos de marketing, visualizar metricas y generar resumenes con IA.

## Instalacion

Requisitos:
- Bun 1.2+
- Node.js 20+
- npm 10+

Pasos:

```bash
bun install
```


## Tecnologias elegidas y por que

- Next.js (App Router) + React + TypeScript: base solida para UI moderna, tipado estricto y despliegue simple en Vercel.
- Tailwind CSS + shadcn/ui: velocidad de desarrollo y componentes accesibles.
- TanStack Query: cache, sincronizacion y manejo de estado de servidor.
- Zustand: estado local liviano para UI.
- React Hook Form + Zod: formularios robustos con validacion.
- json-server: backend mock rapido para pruebas de frontend sin montar API real.
- Vitest + Testing Library: pruebas unitarias e integracion de componentes.

## Funcionalidades del proyecto

### 1) Dashboard
- Visualizacion de metricas clave de leads (total, promedio de presupuesto, variacion semanal y fuente principal).
- Graficos de distribucion por fuente y evolucion de leads en el tiempo.
- Seccion de leads recientes con acceso rapido al modulo completo.
- Bloque de pulso del funnel para detectar concentracion y riesgo por canal.

### 2) Gestion de Leads (CRUD)
- Listado tabular de leads con acciones rapidas (ver, editar, eliminar, email, llamada).
- Creacion y edicion de leads mediante formularios validados con Zod.
- Confirmacion antes de eliminar para evitar acciones accidentales.
- Vista de detalle por lead con informacion completa y acciones contextuales.

### 3) Filtros, busqueda y paginacion
- Busqueda por texto con debounce.
- Filtros por fuente y rango de fechas.
- Ordenamiento por fecha (recientes/antiguos).
- Paginacion configurable para navegar grandes volumentes de datos.
- Persistencia de filtros con Zustand + LocalStorage para mantener contexto entre recargas.

### 4) Resumen Inteligente con IA
- Generacion de analisis automatico sobre los leads cargados.
- Alternancia de proveedor IA entre Groq y Cerebras.
- Modos de salida: Ejecutivo, Comercial y Operativo.
- Filtro por fuente antes de generar el resumen.
- Opcion de copiar resultado y render markdown para lectura clara.

### 5) UX, accesibilidad y estado de carga
- Interfaz responsive (mobile, tablet y desktop).
- Theme claro/oscuro.
- Skeleton loaders para mejorar percepcion de rendimiento.
- Estados vacios y estados de error con feedback claro para el usuario.

### 6) Calidad y entrega continua
- Suite de tests unitarios e integracion de componentes.
- Linting con ESLint.
- CI con GitHub Actions para ejecutar lint y tests en PRs y en main.

## Como correr el proyecto

### 1) Frontend (Next.js)

```bash
bun run dev
```

Disponible en:
- http://localhost:3000

### 2) Backend mock con JSON Server

```bash
bun run server
```

Este comando ejecuta:

```bash
npx json-server --watch db.json --port 3001
```

Salida esperada (ejemplo):

```text
JSON Server started on PORT :3001
Press CTRL-C to stop
Watching db.json...

Index:
http://localhost:3001/

Endpoints:
http://localhost:3001/leads
```

## Calidad de codigo

Este proyecto incluye:
- Linter con ESLint
- Tests con Vitest + React Testing Library

Comandos recomendados:

```bash
bun run lint
bun run test
```

Alternativa con npm:

```bash
npm run lint
npm run test
```

Antes de hacer push o abrir PR, estos comandos deben pasar.

## CI/CD sugerido (GitHub Actions)

Este repositorio ya incluye CI con GitHub Actions en `.github/workflows/ci.yml`.

El workflow se ejecuta automaticamente en:
- Pull Request hacia `main`
- Push directo a `main`

Validaciones del pipeline:
- Instalar dependencias
- Ejecutar `bun run lint`
- Ejecutar `bun run test`
- Bloquear merge si falla alguna validacion

Con esto se asegura que el codigo que llega a produccion mantenga calidad y no rompa funcionalidades existentes.



## Nota importante para evaluacion en Vercel

Este proyecto se evalua por frontend, por eso se uso `json-server` como mock local.

- Vercel no mantiene `json-server` como backend persistente de este proyecto.
- Para probar completo (UI + datos), el evaluador debe correr el mock backend localmente con:



```bash
npx json-server --watch db.json --port 3001
```

## Siguiente paso para escalar

Como evolucion natural, se puede reemplazar el mock por una API real con:
- Hono (minimalista y muy rapido)
- Express (simple y ampliamente adoptado)
- NestJS (arquitectura modular para equipos y proyectos grandes)

Cuando el alcance incluya backend productivo, esta migracion permitiria autenticacion, reglas de negocio, persistencia real, observabilidad y despliegue backend separado.
