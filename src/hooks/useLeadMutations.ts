"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { createLead, updateLead, deleteLead } from "@/services/api"
import { LEADS_QUERY_KEY } from "@/hooks/useLeads"
import type { LeadFormData } from "@/types"

export function useLeadMutations() {
  const queryClient = useQueryClient()

  const invalidate = () => queryClient.invalidateQueries({ queryKey: LEADS_QUERY_KEY })

  const create = useMutation({
    mutationFn: (data: LeadFormData) => createLead(data),
    onSuccess: () => {
      invalidate()
      toast.success("Lead creado exitosamente")
    },
    onError: () => toast.error("Error al crear el lead"),
  })

  const update = useMutation({
    mutationFn: ({ id, data }: { id: string; data: LeadFormData }) => updateLead(id, data),
    onSuccess: () => {
      invalidate()
      toast.success("Lead actualizado")
    },
    onError: () => toast.error("Error al actualizar el lead"),
  })

  const remove = useMutation({
    mutationFn: (id: string) => deleteLead(id),
    onSuccess: () => {
      invalidate()
      toast.success("Lead eliminado")
    },
    onError: () => toast.error("Error al eliminar el lead"),
  })

  return { create, update, remove }
}
