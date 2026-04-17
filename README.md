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
