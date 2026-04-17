import { describe, it, expect, beforeEach, afterEach, vi } from "vitest"
import { subDays, formatISO } from "date-fns"
import { computeMetrics, computeSourceCounts, computeDailyCounts } from "@/lib/metrics"
import type { Lead } from "@/types"

function makeDate(daysAgo: number) {
  return formatISO(subDays(new Date(), daysAgo))
}

const LEADS: Lead[] = [
  { id: "1", nombre: "A", email: "a@a.com", telefono: null, fuente: "instagram", fuente_descripcion: null, producto_interes: "Curso", presupuesto: 500, fecha_creacion: makeDate(2) },
  { id: "2", nombre: "B", email: "b@b.com", telefono: null, fuente: "instagram", fuente_descripcion: null, producto_interes: "Curso", presupuesto: 200, fecha_creacion: makeDate(3) },
  { id: "3", nombre: "C", email: "c@c.com", telefono: null, fuente: "facebook", fuente_descripcion: null, producto_interes: null, presupuesto: 0, fecha_creacion: makeDate(10) },
  { id: "4", nombre: "D", email: "d@d.com", telefono: null, fuente: "referido", fuente_descripcion: null, producto_interes: null, presupuesto: null, fecha_creacion: makeDate(20) },
]

describe("computeMetrics", () => {
  it("returns the correct total leads count", () => {
    expect(computeMetrics(LEADS).totalLeads).toBe(4)
  })

  it("computes average budget excluding null and zero", () => {
    // Only leads with presupuesto > 0: 500 and 200 → avg 350
    expect(computeMetrics(LEADS).avgBudget).toBe(350)
  })

  it("returns null avgBudget when no leads have a budget", () => {
    const nobudget: Lead[] = LEADS.map((l) => ({ ...l, presupuesto: null }))
    expect(computeMetrics(nobudget).avgBudget).toBeNull()
  })

  it("counts only leads in the last 7 days", () => {
    expect(computeMetrics(LEADS).leadsLast7Days).toBe(2)
  })

  it("identifies instagram as the top source", () => {
    expect(computeMetrics(LEADS).topSource).toBe("instagram")
  })

  it("returns null topSource for empty array", () => {
    expect(computeMetrics([]).topSource).toBeNull()
  })
})

describe("computeSourceCounts", () => {
  it("returns correct counts per source", () => {
    const counts = computeSourceCounts(LEADS)
    const ig = counts.find((c) => c.source === "instagram")
    const fb = counts.find((c) => c.source === "facebook")
    expect(ig?.count).toBe(2)
    expect(fb?.count).toBe(1)
  })
})

describe("computeDailyCounts", () => {
  it("returns the requested number of days", () => {
    expect(computeDailyCounts(LEADS, 30)).toHaveLength(30)
  })

  it("includes counts for days that have leads", () => {
    const counts = computeDailyCounts(LEADS, 30)
    const total = counts.reduce((s, d) => s + d.count, 0)
    expect(total).toBe(LEADS.length)
  })
})
