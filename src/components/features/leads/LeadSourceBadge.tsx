import { Badge } from "@/components/ui/badge"
import type { LeadSource } from "@/types"
import { cn } from "@/lib/utils"

const SOURCE_STYLES: Record<LeadSource, string> = {
  instagram:
    "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  facebook:
    "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  landing_page:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  referido:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  otro:
    "bg-zinc-100 text-zinc-600 dark:bg-zinc-800/60 dark:text-zinc-400",
}

const SOURCE_LABELS: Record<LeadSource, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  landing_page: "Landing Page",
  referido: "Referido",
  otro: "Otro",
}

interface Props {
  source: LeadSource
  className?: string
}

export function LeadSourceBadge({ source, className }: Props) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "border-transparent font-medium capitalize",
        SOURCE_STYLES[source],
        className
      )}
    >
      {SOURCE_LABELS[source]}
    </Badge>
  )
}
