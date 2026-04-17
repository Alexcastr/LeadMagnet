"use client"

import { useMemo } from "react"
import { useQuery } from "@tanstack/react-query"
import { isWithinInterval, parseISO, startOfDay, endOfDay } from "date-fns"
import { getLeads } from "@/services/api"
import type { Lead, LeadFilters } from "@/types"

export const LEADS_QUERY_KEY = ["leads"] as const

interface UseLeadsResult {
  leads: Lead[]
  total: number
  totalPages: number
  isLoading: boolean
  isError: boolean
  error: Error | null
  refetch: () => void
}

export function useLeads(filters: LeadFilters): UseLeadsResult {
  const query = useQuery({
    queryKey: LEADS_QUERY_KEY,
    queryFn: getLeads,
  })

  const result = useMemo(() => {
    const all = query.data ?? []
    const search = filters.search.toLowerCase().trim()

    let filtered = all.filter((lead) => {
      if (search) {
        const matchesSearch =
          lead.nombre.toLowerCase().includes(search) ||
          lead.email.toLowerCase().includes(search)
        if (!matchesSearch) return false
      }

      if (filters.fuente !== "all" && lead.fuente !== filters.fuente) return false

      if (filters.dateFrom) {
        const from = startOfDay(parseISO(filters.dateFrom))
        const leadDate = parseISO(lead.fecha_creacion)
        if (leadDate < from) return false
      }

      if (filters.dateTo) {
        const to = endOfDay(parseISO(filters.dateTo))
        const leadDate = parseISO(lead.fecha_creacion)
        if (leadDate > to) return false
      }

      return true
    })

    filtered = filtered.sort((a, b) => {
      const dateA = new Date(a.fecha_creacion).getTime()
      const dateB = new Date(b.fecha_creacion).getTime()
      return filters.sortOrder === "desc" ? dateB - dateA : dateA - dateB
    })

    const total = filtered.length
    const totalPages = Math.max(1, Math.ceil(total / filters.pageSize))
    const start = (filters.page - 1) * filters.pageSize
    const leads = filtered.slice(start, start + filters.pageSize)

    return { leads, total, totalPages }
  }, [query.data, filters])

  return {
    ...result,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  }
}
