"use client"

import { format } from "date-fns"
import { es } from "date-fns/locale"
import { Mail, Phone, Tag, DollarSign, Calendar, Edit, Trash2 } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { LeadSourceBadge } from "./LeadSourceBadge"
import type { Lead } from "@/types"

interface Props {
  lead: Lead | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onEdit: (lead: Lead) => void
  onDelete: (lead: Lead) => void
}

function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType
  label: string
  value: React.ReactNode
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-muted shrink-0 mt-0.5">
        <Icon className="w-4 h-4 text-muted-foreground" />
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-sm font-medium">{value}</span>
      </div>
    </div>
  )
}

export function LeadDetailSheet({ lead, open, onOpenChange, onEdit, onDelete }: Props) {
  if (!lead) return null

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col gap-0 p-0" showCloseButton>
        <SheetHeader className="px-6 pt-6 pb-4 border-b">
          <SheetTitle className="text-lg">{lead.nombre}</SheetTitle>
          <div className="mt-1 flex items-center gap-2 flex-wrap">
            <LeadSourceBadge source={lead.fuente} />
            {lead.fuente === "otro" && lead.fuente_descripcion && (
              <span className="text-xs text-muted-foreground">({lead.fuente_descripcion})</span>
            )}
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          <DetailRow icon={Mail} label="Email" value={lead.email} />

          {lead.telefono && (
            <DetailRow icon={Phone} label="Teléfono" value={lead.telefono} />
          )}

          {lead.producto_interes && (
            <DetailRow icon={Tag} label="Producto de interés" value={lead.producto_interes} />
          )}

          <DetailRow
            icon={DollarSign}
            label="Presupuesto"
            value={
              lead.presupuesto !== null && lead.presupuesto !== undefined
                ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(lead.presupuesto)
                : "—"
            }
          />

          <DetailRow
            icon={Calendar}
            label="Fecha de registro"
            value={format(new Date(lead.fecha_creacion), "d 'de' MMMM yyyy, HH:mm", { locale: es })}
          />

          <Separator />

          <div className="text-xs text-muted-foreground">
            ID: <span className="font-mono">{lead.id}</span>
          </div>
        </div>

        <SheetFooter className="px-6 py-4 border-t gap-2 flex-row">
          <Button
            variant="destructive"
            className="flex-1"
            onClick={() => {
              onOpenChange(false)
              onDelete(lead)
            }}
          >
            <Trash2 /> Eliminar
          </Button>
          <Button
            className="flex-1"
            onClick={() => {
              onOpenChange(false)
              onEdit(lead)
            }}
          >
            <Edit /> Editar
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
