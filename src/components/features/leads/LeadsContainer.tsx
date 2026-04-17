"use client"

import { useState } from "react"
import { UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LeadFiltersBar } from "./LeadFiltersBar"
import { LeadTable } from "./LeadTable"
import { LeadPagination } from "./LeadPagination"
import { LeadFormSheet } from "./LeadFormSheet"
import { LeadDetailSheet } from "./LeadDetailSheet"
import { DeleteLeadDialog } from "./DeleteLeadDialog"
import { useLeads } from "@/hooks/useLeads"
import { useFiltersStore } from "@/stores/filtersStore"
import { useDebounce } from "@/hooks/useDebounce"
import type { Lead } from "@/types"

export function LeadsContainer() {
  const { filters, setSearch, setFuente, setDateFrom, setDateTo, setSortOrder, setPage, setPageSize, resetFilters } =
    useFiltersStore()

  const [searchInput, setSearchInput] = useState(filters.search)
  const debouncedSearch = useDebounce(searchInput, 300)

  const activeFilters = { ...filters, search: debouncedSearch }
  const { leads, total, totalPages, isLoading, isError, refetch } = useLeads(activeFilters)

  const [formOpen, setFormOpen] = useState(false)
  const [detailOpen, setDetailOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)

  const handleView = (lead: Lead) => {
    setSelectedLead(lead)
    setDetailOpen(true)
  }

  const handleEdit = (lead: Lead) => {
    setSelectedLead(lead)
    setFormOpen(true)
  }

  const handleDelete = (lead: Lead) => {
    setSelectedLead(lead)
    setDeleteOpen(true)
  }

  const handleNewLead = () => {
    setSelectedLead(null)
    setFormOpen(true)
  }

  const handleSearchChange = (v: string) => {
    setSearchInput(v)
    setSearch(v)
  }

  return (
    <section className="space-y-5" aria-label="Módulo de leads">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Leads</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Gestiona y filtra todos tus leads
          </p>
        </div>
        <Button onClick={handleNewLead} aria-label="Crear nuevo lead">
          <UserPlus /> Nuevo lead
        </Button>
      </header>

      <section aria-label="Filtros de leads">
        <LeadFiltersBar
          filters={activeFilters}
          search={searchInput}
          onSearchChange={handleSearchChange}
          onFuenteChange={setFuente}
          onDateFromChange={setDateFrom}
          onDateToChange={setDateTo}
          onSortOrderChange={setSortOrder}
          onReset={() => {
            setSearchInput("")
            resetFilters()
          }}
          total={total}
        />
      </section>

      <section aria-label="Listado de leads">
        <LeadTable
          leads={leads}
          isLoading={isLoading}
          isError={isError}
          sortOrder={filters.sortOrder}
          onSortOrderChange={setSortOrder}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onNewLead={handleNewLead}
          refetch={refetch}
        />
      </section>

      {!isLoading && !isError && leads.length > 0 && (
        <nav aria-label="Paginación de leads">
          <LeadPagination
            page={filters.page}
            pageSize={filters.pageSize}
            total={total}
            totalPages={totalPages}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
          />
        </nav>
      )}

      <LeadFormSheet
        open={formOpen}
        onOpenChange={setFormOpen}
        lead={selectedLead}
      />

      <LeadDetailSheet
        lead={selectedLead}
        open={detailOpen}
        onOpenChange={setDetailOpen}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <DeleteLeadDialog
        lead={selectedLead}
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
      />
    </section>
  )
}
