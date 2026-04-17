"use client"

import Link from "next/link"
import { format, parseISO } from "date-fns"
import { es } from "date-fns/locale"
import { ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Lead } from "@/types"

const SOURCE_LABELS: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  landing_page: "Landing Page",
  referido: "Referido",
  otro: "Otro",
}

const SOURCE_VARIANTS: Record<string, string> = {
  instagram: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  facebook: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  landing_page: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  referido: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  otro: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
}

export function RecentLeads({ leads }: { leads: Lead[] }) {
  const recent = [...leads]
    .sort((a, b) => new Date(b.fecha_creacion).getTime() - new Date(a.fecha_creacion).getTime())
    .slice(0, 5)

  return (
    <Card>
      <CardHeader className="pb-3 flex-row items-center justify-between gap-2">
        <CardTitle className="text-sm font-semibold">Leads recientes</CardTitle>
        <Link
          href="/leads"
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "text-xs gap-1 h-7")}
        >
          Ver todos <ArrowRight className="w-3 h-3" />
        </Link>
      </CardHeader>
      <CardContent>
        {recent.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">Sin leads aún</p>
        ) : (
          <ul className="divide-y">
            {recent.map((lead) => (
              <li key={lead.id} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{lead.nombre}</p>
                  <p className="text-xs text-muted-foreground truncate">{lead.email}</p>
                </div>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium shrink-0 ${SOURCE_VARIANTS[lead.fuente]}`}
                >
                  {SOURCE_LABELS[lead.fuente]}
                </span>
                <span className="text-xs text-muted-foreground shrink-0 tabular-nums">
                  {format(parseISO(lead.fecha_creacion), "d MMM", { locale: es })}
                </span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
