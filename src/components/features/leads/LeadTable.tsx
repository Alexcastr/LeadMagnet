"use client"

import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  type ColumnDef,
} from "@tanstack/react-table"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { ArrowUpDown, ArrowUp, ArrowDown, Eye, Edit, Trash2, UserPlus, Mail, Phone } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { LeadSourceBadge } from "./LeadSourceBadge"
import { LeadTableSkeleton } from "./skeletons/LeadTableSkeleton"
import type { Lead } from "@/types"

const formatUSD = (n: number | null | undefined) =>
  n !== null && n !== undefined
    ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n)
    : "—"

interface Props {
  leads: Lead[]
  isLoading: boolean
  isError: boolean
  sortOrder: "asc" | "desc"
  onSortOrderChange: (o: "asc" | "desc") => void
  onView: (lead: Lead) => void
  onEdit: (lead: Lead) => void
  onDelete: (lead: Lead) => void
  onNewLead: () => void
  refetch: () => void
}

export function LeadTable({
  leads,
  isLoading,
  isError,
  sortOrder,
  onSortOrderChange,
  onView,
  onEdit,
  onDelete,
  onNewLead,
  refetch,
}: Props) {
  const columns: ColumnDef<Lead>[] = [
    {
      accessorKey: "nombre",
      header: "Nombre",
      cell: ({ row }) => (
        <button
          onClick={() => onView(row.original)}
          className="font-medium hover:text-primary transition-colors text-left"
        >
          {row.original.nombre}
        </button>
      ),
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-xs">{row.original.email}</span>
      ),
    },
    {
      accessorKey: "fuente",
      header: "Fuente",
      cell: ({ row }) => <LeadSourceBadge source={row.original.fuente} />,
    },
    {
      accessorKey: "producto_interes",
      header: "Producto",
      cell: ({ row }) => (
        <span className="text-muted-foreground text-xs truncate max-w-32 block">
          {row.original.producto_interes || "—"}
        </span>
      ),
    },
    {
      accessorKey: "presupuesto",
      header: "Presupuesto",
      cell: ({ row }) => (
        <span className="font-medium tabular-nums text-sm">
          {formatUSD(row.original.presupuesto)}
        </span>
      ),
    },
    {
      accessorKey: "fecha_creacion",
      header: () => (
        <Button
          variant="ghost"
          size="sm"
          className="-ml-2 h-7 gap-1"
          onClick={() => onSortOrderChange(sortOrder === "desc" ? "asc" : "desc")}
          aria-label="Ordenar por fecha"
        >
          Fecha
          {sortOrder === "desc" ? (
            <ArrowDown className="w-3 h-3" />
          ) : sortOrder === "asc" ? (
            <ArrowUp className="w-3 h-3" />
          ) : (
            <ArrowUpDown className="w-3 h-3 opacity-50" />
          )}
        </Button>
      ),
      cell: ({ row }) => (
        <span className="text-xs text-muted-foreground whitespace-nowrap">
          {format(new Date(row.original.fecha_creacion), "d MMM yyyy", { locale: es })}
        </span>
      ),
    },
    {
      id: "acciones",
      header: "",
      cell: ({ row }) => (
        <div className="flex items-center gap-1 justify-end opacity-80 group-hover:opacity-100 transition-opacity">
          {row.original.email && (
            <a
              href={`mailto:${row.original.email}`}
              aria-label="Enviar email"
              title="Enviar email"
              className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }))}
              onClick={(e) => e.stopPropagation()}
            >
              <Mail className="w-4 h-4" />
            </a>
          )}
          {row.original.telefono && (
            <a
              href={`tel:${row.original.telefono}`}
              aria-label="Llamar"
              title="Llamar"
              className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }))}
              onClick={(e) => e.stopPropagation()}
            >
              <Phone className="w-4 h-4" />
            </a>
          )}
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => onView(row.original)}
            aria-label="Ver detalle"
          >
            <Eye className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => onEdit(row.original)}
            aria-label="Editar lead"
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => onDelete(row.original)}
            aria-label="Eliminar lead"
            className="hover:text-destructive"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      ),
    },
  ]

  const table = useReactTable({ data: leads, columns, getCoreRowModel: getCoreRowModel() })

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-destructive/10">
          <span className="text-2xl">⚠️</span>
        </div>
        <div>
          <p className="font-medium">Error al cargar los leads</p>
          <p className="text-sm text-muted-foreground mt-1">
            Asegúrate de que el JSON server este corriendo con
            <code className="bg-muted px-1 rounded text-xs">npx json-server --watch db.json --port 3001</code>
          </p>
        </div>
        <Button variant="outline" onClick={refetch}>Reintentar</Button>
      </div>
    )
  }

  if (isLoading) {
    return <LeadTableSkeleton />
  }

  if (leads.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4 text-center rounded-lg border border-dashed">
        <div className="flex items-center justify-center w-14 h-14 rounded-full bg-muted">
          <UserPlus className="w-6 h-6 text-muted-foreground" />
        </div>
        <div>
          <p className="font-medium">No hay leads</p>
          <p className="text-sm text-muted-foreground mt-1">
            Ajusta los filtros o crea el primer lead para empezar a medir conversiones
          </p>
        </div>
        <Button onClick={onNewLead}>
          <UserPlus /> Agregar primer lead
        </Button>
      </div>
    )
  }

  return (
    <div className="rounded-lg border overflow-hidden">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((hg) => (
            <TableRow key={hg.id} className="bg-muted/40 hover:bg-muted/40">
              {hg.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className={cn(
                    "text-xs font-semibold",
                    header.column.id === "nombre" && "sticky left-0 z-20 bg-muted/40",
                    header.column.id === "acciones" && "sticky right-0 z-20 bg-muted/40 text-right"
                  )}
                >
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow
              key={row.id}
              className="group hover:bg-muted/30 cursor-pointer transition-colors"
              onClick={() => onView(row.original)}
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell
                  key={cell.id}
                  className={cn(
                    cell.column.id === "nombre" && "sticky left-0 z-10 bg-background group-hover:bg-muted/30",
                    cell.column.id === "acciones" && "sticky right-0 z-10 bg-background group-hover:bg-muted/30"
                  )}
                  onClick={
                    cell.column.id === "acciones"
                      ? (e) => e.stopPropagation()
                      : undefined
                  }
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
