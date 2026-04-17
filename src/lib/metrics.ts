import { subDays, parseISO, isAfter, format, isValid } from "date-fns"
import type { Lead, LeadSource } from "@/types"

export interface DashboardMetrics {
  totalLeads: number
  avgBudget: number | null
  leadsLast7Days: number
  leadsLast7DaysDelta: number
  topSource: LeadSource | null
}

export interface SourceCount {
  source: LeadSource
  count: number
}

export interface DailyCount {
  date: string
  count: number
}

export function computeMetrics(leads: Lead[]): DashboardMetrics {
  const now = new Date()
  const since7 = subDays(now, 7)
  const since14 = subDays(now, 14)

  const leadsLast7Days = leads.filter((l) => isAfter(parseISO(l.fecha_creacion), since7)).length
  const leadsLast14to7 = leads.filter(
    (l) => isAfter(parseISO(l.fecha_creacion), since14) && !isAfter(parseISO(l.fecha_creacion), since7)
  ).length
  const leadsLast7DaysDelta = leadsLast7Days - leadsLast14to7

  const withBudget = leads.filter((l) => l.presupuesto !== null && l.presupuesto > 0)
  const avgBudget =
    withBudget.length > 0
      ? withBudget.reduce((sum, l) => sum + (l.presupuesto ?? 0), 0) / withBudget.length
      : null

  const sourceCounts = leads.reduce<Record<string, number>>((acc, l) => {
    acc[l.fuente] = (acc[l.fuente] ?? 0) + 1
    return acc
  }, {})
  const topSource =
    Object.keys(sourceCounts).length > 0
      ? (Object.entries(sourceCounts).sort((a, b) => b[1] - a[1])[0][0] as LeadSource)
      : null

  return { totalLeads: leads.length, avgBudget, leadsLast7Days, leadsLast7DaysDelta, topSource }
}

export function computeSourceCounts(leads: Lead[]): SourceCount[] {
  const map = leads.reduce<Record<string, number>>((acc, l) => {
    acc[l.fuente] = (acc[l.fuente] ?? 0) + 1
    return acc
  }, {})
  return Object.entries(map).map(([source, count]) => ({ source: source as LeadSource, count }))
}

export function computeDailyCounts(leads: Lead[], days = 30): DailyCount[] {
  const now = new Date()
  const result: DailyCount[] = []
  const countsByDate = leads.reduce<Record<string, number>>((acc, lead) => {
    const parsed = parseISO(lead.fecha_creacion)
    if (!isValid(parsed)) return acc

    const key = format(parsed, "yyyy-MM-dd")
    acc[key] = (acc[key] ?? 0) + 1
    return acc
  }, {})

  for (let i = days - 1; i >= 0; i--) {
    const day = subDays(now, i)
    const dateStr = format(day, "yyyy-MM-dd")
    const count = countsByDate[dateStr] ?? 0
    result.push({ date: dateStr, count })
  }

  return result
}
