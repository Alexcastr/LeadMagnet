import type { Metadata } from "next"
import { Suspense } from "react"
import { LeadsContainer } from "@/components/features/leads/LeadsContainer"
import { LeadsPageSkeleton } from "@/components/features/leads/skeletons/LeadsPageSkeleton"

export const metadata: Metadata = {
  title: "Gestión de Leads",
  description: "Administra, filtra y segmenta tus leads para optimizar el seguimiento comercial.",
  keywords: ["leads", "crm", "filtros", "pipeline", "ventas"],
  alternates: {
    canonical: "/leads",
  },
}

export default function LeadsPage() {
  return (
    <Suspense fallback={<LeadsPageSkeleton />}>
      <LeadsContainer />
    </Suspense>
  )
}
