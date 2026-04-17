import { Skeleton } from "@/components/ui/skeleton"

export function LeadsPageSkeleton() {
  return (
    <section className="space-y-5" aria-label="Cargando módulo de leads">
      <header className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-7 w-24" />
          <Skeleton className="h-4 w-48" />
        </div>
        <Skeleton className="h-8 w-28" />
      </header>
      <div className="flex gap-2">
        <Skeleton className="h-8 flex-1" />
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-8 w-40" />
      </div>
      <Skeleton className="h-64 w-full rounded-lg" />
    </section>
  )
}
