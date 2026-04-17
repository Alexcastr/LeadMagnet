import type { Provider, SummaryMode } from "./types"

export const PROVIDER_URLS: Record<Provider, string> = {
  groq: "https://api.groq.com/openai/v1/chat/completions",
  cerebras: "https://api.cerebras.ai/v1/chat/completions",
}

export const SOURCE_LABELS: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  landing_page: "Landing Page",
  referido: "Referido",
  otro: "Otro",
}

export const MODE_INSTRUCTIONS: Record<SummaryMode, string> = {
  ejecutivo:
    "Enfócate en estado general, oportunidades y decisiones de alto nivel.",
  comercial:
    "Enfócate en acciones para cerrar ventas, priorización de leads y seguimiento comercial.",
  operativo:
    "Enfócate en tareas concretas del equipo, orden de ejecución y mejoras del proceso.",
}

export const DEFAULT_MODELS: Record<Provider, string> = {
  groq: "llama-3.3-70b-versatile",
  cerebras: "llama3.1-8b",
}
