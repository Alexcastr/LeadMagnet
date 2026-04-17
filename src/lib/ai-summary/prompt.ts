import type { Lead } from "@/types"
import { MODE_INSTRUCTIONS } from "./constants"
import type { SummaryMode } from "./types"
import { calculateSummaryStats } from "./utils"

export function buildSummaryPrompt(leads: Lead[], mode: SummaryMode): string {
  const stats = calculateSummaryStats(leads)

  const statsBlock = `
DATOS EXACTOS DEL PIPELINE (usa estos números, no los recalcules):
- Total leads: ${stats.total}
- Distribución por fuente:
${stats.sourceBreakdown}
- Fuente principal: ${stats.topSourceLabel}
- Leads sin presupuesto o con $0: ${stats.zeroBudget} de ${stats.total}
- Presupuesto promedio (excluyendo $0): ${stats.avgBudget !== null ? `$${stats.avgBudget} USD` : "sin datos"}
- Presupuesto máximo registrado: ${stats.maxBudget !== null ? `$${stats.maxBudget} USD` : "sin datos"}
- Producto más solicitado: ${stats.topProduct}
`.trim()

  return `Eres un analista de marketing digital para One Million Copy SAS, empresa que ayuda a creadores digitales a vender sus productos online.

${statsBlock}

Con base en estos datos exactos, genera un análisis profesional en español con el siguiente formato markdown:

## Análisis General
2-3 oraciones describiendo el estado del pipeline. Menciona el total exacto de leads y la fuente dominante.

## Fuente Principal
Explica por qué ${stats.topSourceLabel} lidera y cómo aprovecharla mejor.

## Recomendaciones
1. Recomendación accionable basada en los datos
2. Recomendación accionable basada en los datos
3. Recomendación accionable basada en los datos

Modo de salida: ${mode.toUpperCase()}.
${MODE_INSTRUCTIONS[mode]}

Sé conciso y específico. Usa los números exactos proporcionados arriba.`
}
