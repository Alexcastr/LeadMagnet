import { Skeleton } from "@/components/ui/skeleton"

export function AiSummaryContentSkeleton() {
  return (
    <div className="space-y-2.5" role="status" aria-label="Generando resumen">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-4 w-full" />
    </div>
  )
}
