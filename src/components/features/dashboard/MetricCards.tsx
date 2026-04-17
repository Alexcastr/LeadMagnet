"use client"

import { Users, TrendingUp, Calendar, Zap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { DashboardMetrics } from "@/lib/metrics"

const SOURCE_LABELS: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  landing_page: "Landing Page",
  referido: "Referido",
  otro: "Otro",
}

function MetricCard({
  title,
  value,
  sub,
  icon: Icon,
  deltaPositive,
}: {
  title: string
  value: string
  sub?: string
  icon: React.ElementType
  deltaPositive?: boolean
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{title}</p>
            <p className="text-2xl font-bold tabular-nums truncate">{value}</p>
            {sub && (
              <p
                className={`text-xs font-medium ${
                  deltaPositive === undefined
                    ? "text-muted-foreground"
                    : deltaPositive
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-rose-500"
                }`}
              >
                {sub}
              </p>
            )}
          </div>
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 shrink-0">
            <Icon className="w-4 h-4 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function MetricCards({ metrics }: { metrics: DashboardMetrics }) {
  const { totalLeads, avgBudget, leadsLast7Days, leadsLast7DaysDelta, topSource } = metrics

  const deltaLabel =
    leadsLast7DaysDelta > 0
      ? `+${leadsLast7DaysDelta} vs semana anterior`
      : leadsLast7DaysDelta < 0
      ? `${leadsLast7DaysDelta} vs semana anterior`
      : "igual que semana anterior"

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard title="Total leads" value={String(totalLeads)} icon={Users} />
      <MetricCard
        title="Presupuesto promedio"
        value={avgBudget !== null ? `$${avgBudget.toLocaleString("en-US", { maximumFractionDigits: 0 })}` : "—"}
        sub="USD"
        icon={TrendingUp}
      />
      <MetricCard
        title="Últimos 7 días"
        value={String(leadsLast7Days)}
        sub={deltaLabel}
        deltaPositive={leadsLast7DaysDelta >= 0}
        icon={Calendar}
      />
      <MetricCard
        title="Fuente principal"
        value={topSource ? SOURCE_LABELS[topSource] : "—"}
        icon={Zap}
      />
    </div>
  )
}
