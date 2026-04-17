import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function RecentLeadsSkeleton() {
  return (
    <Card>
      <CardHeader className="pb-2 flex-row items-center justify-between">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-7 w-20" />
      </CardHeader>
      <CardContent className="space-y-3" role="status" aria-label="Cargando leads recientes">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="space-y-1.5 flex-1">
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-3 w-48" />
            </div>
            <Skeleton className="h-5 w-20 rounded-full" />
            <Skeleton className="h-3 w-16" />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
