export const LEAD_SOURCES = [
  "instagram",
  "facebook",
  "landing_page",
  "referido",
  "otro",
] as const

export type LeadSource = (typeof LEAD_SOURCES)[number]

export interface Lead {
  id: string
  nombre: string
  email: string
  telefono: string | null
  fuente: LeadSource
  fuente_descripcion: string | null
  producto_interes: string | null
  presupuesto: number | null
  fecha_creacion: string
}

export type LeadFormData = Omit<Lead, "id" | "fecha_creacion">

export interface LeadFilters {
  search: string
  fuente: LeadSource | "all"
  dateFrom: string
  dateTo: string
  sortOrder: "desc" | "asc"
  page: number
  pageSize: number
}
