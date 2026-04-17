"use client"

import { useQuery } from "@tanstack/react-query"
import { getLeads } from "@/services/api"
import { computeMetrics, computeSourceCounts, computeDailyCounts } from "@/lib/metrics"
import { MetricCards } from "./MetricCards"
import { LeadsBySourceChart, LeadsOverTimeChart } from "./LeadsCharts"
import { RecentLeads } from "./RecentLeads"
import { MetricCardsSkeleton } from "./skeletons/MetricCardsSkeleton"
import { ChartsSkeleton } from "./skeletons/ChartsSkeleton"
import { RecentLeadsSkeleton } from "./skeletons/RecentLeadsSkeleton"
import { AiSummary } from "@/components/features/ai/AiSummary"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Lead } from "@/types"

const SOURCE_LABELS: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  landing_page: "Landing Page",
  referido: "Referido",
  otro: "Otro",
}

export function DashboardContent() {
  const { data: leads, isLoading } = useQuery<Lead[]>({
    queryKey: ["leads"],
    queryFn: getLeads,
  })

  const metrics = leads ? computeMetrics(leads) : null
  const sourceCounts = leads ? computeSourceCounts(leads) : []
  const dailyCounts = leads ? computeDailyCounts(leads) : []
  const sortedSources = [...sourceCounts].sort((a, b) => b.count - a.count)

  const topSource = sortedSources[0]
  const topSourceShare = leads?.length
    ? Math.round((topSource?.count ?? 0) / leads.length * 100)
    : 0
  const momentumLabel =
    (metrics?.leadsLast7DaysDelta ?? 0) > 0
      ? "Acelerando"
      : (metrics?.leadsLast7DaysDelta ?? 0) < 0
      ? "Desacelerando"
      : "Estable"
  const sourceRisk = topSourceShare >= 60 ? "Alto" : topSourceShare >= 45 ? "Medio" : "Bajo"

  return (
    <section className="space-y-6" aria-label="Contenido del dashboard">
      {isLoading || !metrics ? (
        <MetricCardsSkeleton />
      ) : (
        <section className="space-y-4" aria-label="Métricas y pulso del funnel">
          <MetricCards metrics={metrics} />
          <Card>
            <CardContent className="p-4 sm:p-5">
              <header className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Pulso del funnel</p>
                  <h3 className="text-sm font-semibold mt-0.5">Estado actual de captacion</h3>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {momentumLabel}
                </Badge>
              </header>

              <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4" aria-label="Indicadores de salud del funnel">
                <article className="rounded-lg border bg-muted/30 p-3">
                  <p className="text-xs text-muted-foreground">Fuente dominante</p>
                  <p className="text-sm font-semibold mt-1">
                    {topSource ? SOURCE_LABELS[topSource.source] : "Sin datos"}
                  </p>
                </article>
                <article className="rounded-lg border bg-muted/30 p-3">
                  <p className="text-xs text-muted-foreground">Concentracion</p>
                  <p className="text-sm font-semibold mt-1 tabular-nums">{topSourceShare}% del total</p>
                </article>
                <article className="rounded-lg border bg-muted/30 p-3">
                  <p className="text-xs text-muted-foreground">Riesgo por dependencia</p>
                  <p className="text-sm font-semibold mt-1">{sourceRisk}</p>
                </article>
              </section>
            </CardContent>
          </Card>
        </section>
      )}

      {isLoading ? (
        <ChartsSkeleton />
      ) : (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4" aria-label="Visualizaciones de leads">
          <LeadsBySourceChart data={sourceCounts} />
          <LeadsOverTimeChart data={dailyCounts} />
        </section>
      )}

      {isLoading ? (
        <RecentLeadsSkeleton />
      ) : (
        <RecentLeads leads={leads ?? []} />
      )}

      <AiSummary />
    </section>
  )
}
