import type { Lead } from "@/types"
import { DEFAULT_MODELS, PROVIDER_URLS } from "@/lib/ai-summary/constants"
import { buildSummaryPrompt } from "@/lib/ai-summary/prompt"
import type { Provider, SummaryMode } from "@/lib/ai-summary/types"

function getProviderConfig(provider: Provider) {
  const apiKey = provider === "groq" ? process.env.GROQ_API_KEY : process.env.CEREBRAS_API_KEY
  const model = provider === "groq"
    ? (process.env.GROQ_MODEL ?? DEFAULT_MODELS.groq)
    : (process.env.CEREBRAS_MODEL ?? DEFAULT_MODELS.cerebras)

  if (!apiKey) {
    throw new Error(
      `Falta la variable de entorno ${provider === "groq" ? "GROQ_API_KEY" : "CEREBRAS_API_KEY"}`
    )
  }

  return {
    url: PROVIDER_URLS[provider],
    apiKey,
    model,
  }
}

export async function requestAiSummary(provider: Provider, leads: Lead[], mode: SummaryMode): Promise<string> {
  const config = getProviderConfig(provider)
  const prompt = buildSummaryPrompt(leads, mode)

  const response = await fetch(config.url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      messages: [{ role: "user", content: prompt }],
      max_tokens: 700,
      temperature: 0.3,
    }),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`${provider} error ${response.status}: ${errorText}`)
  }

  const payload = await response.json()
  return payload.choices?.[0]?.message?.content ?? ""
}
