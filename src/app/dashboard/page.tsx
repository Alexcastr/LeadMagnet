import type { Metadata } from "next"
import { DashboardContent } from "@/components/features/dashboard/DashboardContent"

export const metadata: Metadata = {
  title: "Dashboard de Leads",
  description: "Métricas, tendencias de captación y resumen inteligente de leads con IA.",
  keywords: ["dashboard", "leads", "analítica", "crm", "ia"],
  alternates: {
    canonical: "/dashboard",
  },
}

export default function DashboardPage() {
  return (
    <section className="space-y-6" aria-labelledby="dashboard-heading">
      <header>
        <h1 id="dashboard-heading" className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Métricas y resumen inteligente de tus leads
        </p>
      </header>
      <DashboardContent />
    </section>
  )
}
