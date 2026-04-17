"use client"

import { useState } from "react"
import { Search, X, CalendarIcon, SlidersHorizontal } from "lucide-react"
import type { DateRange } from "react-day-picker"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { LEAD_SOURCES, type LeadFilters, type LeadSource } from "@/types"

const SOURCE_LABELS: Record<LeadSource, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  landing_page: "Landing Page",
  referido: "Referido",
  otro: "Otro",
}

interface Props {
  filters: LeadFilters
  search: string
  onSearchChange: (v: string) => void
  onFuenteChange: (v: LeadSource | "all") => void
  onDateFromChange: (v: string) => void
  onDateToChange: (v: string) => void
  onSortOrderChange: (v: "asc" | "desc") => void
  onReset: () => void
  total: number
}

export function LeadFiltersBar({
  filters,
  search,
  onSearchChange,
  onFuenteChange,
  onDateFromChange,
  onDateToChange,
  onSortOrderChange,
  onReset,
  total,
}: Props) {
  const [dateRange, setDateRange] = useState<DateRange | undefined>(
    filters.dateFrom
      ? { from: new Date(filters.dateFrom), to: filters.dateTo ? new Date(filters.dateTo) : undefined }
      : undefined
  )

  const hasFilters =
    filters.search ||
    filters.fuente !== "all" ||
    filters.dateFrom ||
    filters.dateTo ||
    filters.sortOrder !== "desc"

  const handleDateSelect = (range: DateRange | undefined) => {
    setDateRange(range)
    onDateFromChange(range?.from ? range.from.toISOString() : "")
    onDateToChange(range?.to ? range.to.toISOString() : "")
  }

  const handleReset = () => {
    setDateRange(undefined)
    onReset()
  }

  const dateLabel = dateRange?.from
    ? dateRange.to
      ? `${format(dateRange.from, "d MMM", { locale: es })} — ${format(dateRange.to, "d MMM", { locale: es })}`
      : format(dateRange.from, "d MMM yyyy", { locale: es })
    : "Rango de fecha"

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {/* Search */}
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Buscar por nombre o email..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9"
            aria-label="Buscar leads"
          />
        </div>

        {/* Fuente filter */}
        <Select
          value={filters.fuente}
          onValueChange={(v) => onFuenteChange(v as LeadSource | "all")}
        >
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Fuente" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las fuentes</SelectItem>
            {LEAD_SOURCES.map((s) => (
              <SelectItem key={s} value={s}>
                {SOURCE_LABELS[s]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Date range picker */}
        <Popover>
          <PopoverTrigger
            className={cn(
              buttonVariants({ variant: "outline" }),
              "gap-2 font-normal",
              dateRange?.from ? "text-foreground" : "text-muted-foreground"
            )}
            aria-label="Seleccionar rango de fechas"
          >
            <CalendarIcon className="w-4 h-4" />
            {dateLabel}
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="range"
              selected={dateRange}
              onSelect={handleDateSelect}
              initialFocus
            />
            {dateRange?.from && (
              <div className="px-3 pb-3">
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full"
                  onClick={() => handleDateSelect(undefined)}
                >
                  Limpiar fechas
                </Button>
              </div>
            )}
          </PopoverContent>
        </Popover>

        {/* Sort order */}
        <Select
          value={filters.sortOrder}
          onValueChange={(v) => onSortOrderChange(v as "asc" | "desc")}
        >
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="desc">Más recientes</SelectItem>
            <SelectItem value="asc">Más antiguos</SelectItem>
          </SelectContent>
        </Select>

        {/* Reset */}
        {hasFilters && (
          <Button variant="ghost" onClick={handleReset} aria-label="Limpiar filtros">
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Limpiar</span>
          </Button>
        )}
      </div>

      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        <SlidersHorizontal className="w-3 h-3" />
        <span>{total} lead{total !== 1 ? "s" : ""} encontrado{total !== 1 ? "s" : ""}</span>
      </div>
    </div>
  )
}
