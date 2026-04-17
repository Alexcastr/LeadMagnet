"use client"

import {
  BarChart,
  Bar,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { format, parseISO } from "date-fns"
import { es } from "date-fns/locale"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { SourceCount, DailyCount } from "@/lib/metrics"

const SOURCE_LABELS: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  landing_page: "Landing Page",
  referido: "Referido",
  otro: "Otro",
}

const SOURCE_COLORS: Record<string, string> = {
  instagram: "#a855f7",
  facebook: "#3b82f6",
  landing_page: "#10b981",
  referido: "#f59e0b",
  otro: "#6b7280",
}

const LEADS_AREA_COLOR = "var(--chart-1)"

function CustomBarTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border bg-popover px-3 py-2 text-sm shadow-md">
      <p className="font-medium">{SOURCE_LABELS[label ?? ""] ?? label}</p>
      <p className="text-muted-foreground">{payload[0].value} leads</p>
    </div>
  )
}

function CustomAreaTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
  if (!active || !payload?.length) return null
  const date = label ? format(parseISO(label), "d MMM", { locale: es }) : ""
  return (
    <div className="rounded-lg border bg-popover px-3 py-2 text-sm shadow-md">
      <p className="font-medium">{date}</p>
      <p className="text-muted-foreground">{payload[0].value} leads</p>
    </div>
  )
}

export function LeadsBySourceChart({ data }: { data: SourceCount[] }) {
  const chartData = data.map((d) => ({
    source: d.source,
    count: d.count,
    fill: SOURCE_COLORS[d.source] ?? "#6b7280",
  }))

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-semibold">Leads por fuente</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={208}>
          <BarChart data={chartData} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
            <XAxis
              dataKey="source"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11 }}
              tickFormatter={(v) => SOURCE_LABELS[v] ?? v}
            />
            <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11 }} allowDecimals={false} />
            <Tooltip content={<CustomBarTooltip />} cursor={{ fill: "#64748b22" }} />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {chartData.map((entry) => (
                <Cell key={entry.source} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

export function LeadsOverTimeChart({ data }: { data: DailyCount[] }) {
  const nonEmpty = data.filter((d) => d.count > 0)
  const displayData = nonEmpty.length < 3 ? data.slice(-14) : data

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-semibold">Leads últimos 30 días</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={208}>
          <AreaChart data={displayData} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="leadGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={LEADS_AREA_COLOR} stopOpacity={0.35} />
                <stop offset="95%" stopColor={LEADS_AREA_COLOR} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 10 }}
              interval="preserveStartEnd"
              tickFormatter={(v) => {
                try { return format(parseISO(v), "d/M") } catch { return v }
              }}
            />
            <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11 }} allowDecimals={false} />
            <Tooltip content={<CustomAreaTooltip />} />
            <Area
              type="monotone"
              dataKey="count"
              stroke={LEADS_AREA_COLOR}
              strokeWidth={2}
              fill="url(#leadGradient)"
              dot={{ r: 1.5, fill: LEADS_AREA_COLOR, strokeWidth: 0 }}
              activeDot={{ r: 4, strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
