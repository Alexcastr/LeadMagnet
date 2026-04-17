"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { LeadFilters, LeadSource } from "@/types"

const DEFAULT_FILTERS: LeadFilters = {
  search: "",
  fuente: "all",
  dateFrom: "",
  dateTo: "",
  sortOrder: "desc",
  page: 1,
  pageSize: 10,
}

interface FiltersStore {
  filters: LeadFilters
  setSearch: (search: string) => void
  setFuente: (fuente: LeadSource | "all") => void
  setDateFrom: (date: string) => void
  setDateTo: (date: string) => void
  setSortOrder: (order: "asc" | "desc") => void
  setPage: (page: number) => void
  setPageSize: (size: number) => void
  resetFilters: () => void
}

export const useFiltersStore = create<FiltersStore>()(
  persist(
    (set) => ({
      filters: DEFAULT_FILTERS,
      setSearch: (search) => set((s) => ({ filters: { ...s.filters, search, page: 1 } })),
      setFuente: (fuente) => set((s) => ({ filters: { ...s.filters, fuente, page: 1 } })),
      setDateFrom: (dateFrom) => set((s) => ({ filters: { ...s.filters, dateFrom, page: 1 } })),
      setDateTo: (dateTo) => set((s) => ({ filters: { ...s.filters, dateTo, page: 1 } })),
      setSortOrder: (sortOrder) => set((s) => ({ filters: { ...s.filters, sortOrder, page: 1 } })),
      setPage: (page) => set((s) => ({ filters: { ...s.filters, page } })),
      setPageSize: (pageSize) => set((s) => ({ filters: { ...s.filters, pageSize, page: 1 } })),
      resetFilters: () => set({ filters: DEFAULT_FILTERS }),
    }),
    { name: "lead-magnet-filters" }
  )
)
