import { NextRequest, NextResponse } from "next/server"
import type { AiSummaryPayload, Provider, SummaryMode } from "@/lib/ai-summary/types"
import { requestAiSummary } from "@/services/ai/summaryProvider"

function normalizeProvider(provider?: Provider): Provider {
  return provider === "cerebras" ? "cerebras" : "groq"
}

function normalizeMode(mode?: SummaryMode): SummaryMode {
  return mode === "comercial" || mode === "operativo" || mode === "ejecutivo"
    ? mode
    : "ejecutivo"
}

export async function POST(req: NextRequest) {
  try {
    const { leads, provider, mode }: AiSummaryPayload = await req.json()

    if (!leads?.length) {
      return NextResponse.json({ error: "No hay leads para analizar" }, { status: 400 })
    }

    const usedProvider = normalizeProvider(provider)
    const usedMode = normalizeMode(mode)
    const content = await requestAiSummary(usedProvider, leads, usedMode)

    return NextResponse.json({ content, provider: usedProvider, mode: usedMode })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error desconocido"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
