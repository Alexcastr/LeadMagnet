import type { Lead } from "@/types"

export type Provider = "groq" | "cerebras"

export type SummaryMode = "ejecutivo" | "comercial" | "operativo"

export interface AiSummaryPayload {
  leads: Lead[]
  provider: Provider
  mode?: SummaryMode
}
