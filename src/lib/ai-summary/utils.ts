import type { Lead } from "@/types"
import { SOURCE_LABELS } from "./constants"

interface SummaryStats {
  total: number
  sourceBreakdown: string
  topSourceLabel: string
  zeroBudget: number
  avgBudget: string | null
  maxBudget: number | null
  topProduct: string
}

export function calculateSummaryStats(leads: Lead[]): SummaryStats {
  const total = leads.length

  const bySource = leads.reduce<Record<string, number>>((acc, lead) => {
    const key = lead.fuente === "otro" && lead.fuente_descripcion
      ? `otro (${lead.fuente_descripcion})`
      : lead.fuente

    acc[key] = (acc[key] ?? 0) + 1
    return acc
  }, {})

  const sourceBreakdown = Object.entries(bySource)
    .sort((a, b) => b[1] - a[1])
    .map(([source, count]) => `  - ${SOURCE_LABELS[source] ?? source}: ${count} lead${count !== 1 ? "s" : ""}`)
    .join("\n")

  const topSource = Object.entries(bySource).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—"

  const withBudget = leads.filter((lead) => lead.presupuesto !== null && lead.presupuesto > 0)
  const zeroBudget = leads.filter((lead) => lead.presupuesto === null || lead.presupuesto === 0).length
  const avgBudget = withBudget.length > 0
    ? (withBudget.reduce((sum, lead) => sum + (lead.presupuesto ?? 0), 0) / withBudget.length).toFixed(0)
    : null
  const maxBudget = withBudget.length > 0 ? Math.max(...withBudget.map((lead) => lead.presupuesto ?? 0)) : null

  const byProduct = leads
    .filter((lead) => lead.producto_interes)
    .reduce<Record<string, number>>((acc, lead) => {
      acc[lead.producto_interes!] = (acc[lead.producto_interes!] ?? 0) + 1
      return acc
    }, {})

  const topProduct = Object.entries(byProduct).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "sin especificar"

  return {
    total,
    sourceBreakdown,
    topSourceLabel: SOURCE_LABELS[topSource] ?? topSource,
    zeroBudget,
    avgBudget,
    maxBudget,
    topProduct,
  }
}
