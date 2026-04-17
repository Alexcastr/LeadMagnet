"use client"

import { useEffect } from "react"
import { useForm, Controller, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet"
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { PhoneInput, parsePhone } from "@/components/ui/phone-input"
import { leadFormSchema, type LeadFormValues } from "@/lib/leadSchema"
import { LEAD_SOURCES, type Lead } from "@/types"
import { useLeadMutations } from "@/hooks/useLeadMutations"

const SOURCE_LABELS: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  landing_page: "Landing Page",
  referido: "Referido",
  otro: "Otro...",
}

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  lead?: Lead | null
}

export function LeadFormSheet({ open, onOpenChange, lead }: Props) {
  const { create, update } = useLeadMutations()
  const isEditing = Boolean(lead)

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      nombre: "",
      email: "",
      telefono_prefijo: "+57",
      telefono_numero: "",
      fuente: undefined,
      fuente_descripcion: "",
      producto_interes: "",
      presupuesto: "",
    },
  })

  const selectedFuente = useWatch({ control: form.control, name: "fuente" })

  useEffect(() => {
    if (open) {
      const parsed = parsePhone(lead?.telefono)
      form.reset(
        lead
          ? {
              nombre: lead.nombre,
              email: lead.email,
              telefono_prefijo: parsed.prefix,
              telefono_numero: parsed.number,
              fuente: lead.fuente,
              fuente_descripcion: lead.fuente_descripcion ?? "",
              producto_interes: lead.producto_interes ?? "",
              presupuesto: lead.presupuesto !== null && lead.presupuesto !== undefined ? String(lead.presupuesto) : "",
            }
          : {
              nombre: "",
              email: "",
              telefono_prefijo: "+57",
              telefono_numero: "",
              fuente: undefined,
              fuente_descripcion: "",
              producto_interes: "",
              presupuesto: "",
            }
      )
    }
  }, [open, lead, form])

  const isPending = create.isPending || update.isPending

  const onSubmit = async (values: LeadFormValues) => {
    const telefono =
      values.telefono_numero?.trim()
        ? `${values.telefono_prefijo} ${values.telefono_numero.trim()}`
        : null

    const data = {
      nombre: values.nombre,
      email: values.email,
      telefono,
      fuente: values.fuente,
      fuente_descripcion: values.fuente === "otro" ? (values.fuente_descripcion?.trim() || null) : null,
      producto_interes: values.producto_interes?.trim() || null,
      presupuesto: values.presupuesto?.trim() ? parseFloat(values.presupuesto) : null,
    }

    if (isEditing && lead) {
      await update.mutateAsync({ id: lead.id, data })
    } else {
      await create.mutateAsync(data)
    }
    onOpenChange(false)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col gap-0 p-0" showCloseButton={false}>
        <SheetHeader className="px-6 pt-6 pb-4 border-b">
          <SheetTitle>{isEditing ? "Editar lead" : "Nuevo lead"}</SheetTitle>
          <SheetDescription>
            {isEditing
              ? "Actualiza la información del lead."
              : "Completa los datos para registrar un nuevo lead."}
          </SheetDescription>
        </SheetHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col flex-1 overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

              {/* Nombre */}
              <FormField
                control={form.control}
                name="nombre"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre <span className="text-destructive">*</span></FormLabel>
                    <FormControl>
                      <Input placeholder="Ej: María García" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Email */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email <span className="text-destructive">*</span></FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="correo@ejemplo.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Teléfono con prefijo */}
              <FormItem>
                <FormLabel>Teléfono</FormLabel>
                <FormControl>
                  <Controller
                    control={form.control}
                    name="telefono_prefijo"
                    render={({ field: prefixField }) => (
                      <Controller
                        control={form.control}
                        name="telefono_numero"
                        render={({ field: numberField }) => (
                          <PhoneInput
                            prefix={prefixField.value ?? "+57"}
                            number={numberField.value ?? ""}
                            onPrefixChange={prefixField.onChange}
                            onNumberChange={numberField.onChange}
                          />
                        )}
                      />
                    )}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>

              {/* Fuente */}
              <FormField
                control={form.control}
                name="fuente"
                render={() => (
                  <FormItem>
                    <FormLabel>Fuente <span className="text-destructive">*</span></FormLabel>
                    <FormControl>
                      <Controller
                        control={form.control}
                        name="fuente"
                        render={({ field: f }) => (
                          <Select
                            value={f.value ?? ""}
                            onValueChange={(v) => {
                              f.onChange(v)
                              if (v !== "otro") form.setValue("fuente_descripcion", "")
                            }}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Seleccionar fuente" />
                            </SelectTrigger>
                            <SelectContent>
                              {LEAD_SOURCES.map((s) => (
                                <SelectItem key={s} value={s}>
                                  {SOURCE_LABELS[s]}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Especificar "otro" — visible solo cuando fuente === "otro" */}
              {selectedFuente === "otro" && (
                <FormField
                  control={form.control}
                  name="fuente_descripcion"
                  render={({ field }) => (
                    <FormItem className="animate-in fade-in-0 slide-in-from-top-1 duration-200">
                      <FormLabel>
                        Especificar fuente <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Ej: TikTok, evento presencial, podcast…"
                          autoFocus
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              {/* Producto de interés */}
              <FormField
                control={form.control}
                name="producto_interes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Producto de interés</FormLabel>
                    <FormControl>
                      <Input placeholder="Ej: Curso de Copywriting" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Presupuesto */}
              <FormField
                control={form.control}
                name="presupuesto"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Presupuesto (USD)</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground text-sm pointer-events-none">
                          $
                        </span>
                        <Input
                          type="number"
                          min="0"
                          step="1"
                          placeholder="0"
                          className="pl-6"
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) => field.onChange(e.target.value)}
                          onBlur={field.onBlur}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <SheetFooter className="px-6 py-4 border-t gap-2 flex-row justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isPending}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={isPending} className="min-w-24">
                {isPending ? (
                  <Loader2 className="animate-spin" />
                ) : isEditing ? (
                  "Guardar cambios"
                ) : (
                  "Crear lead"
                )}
              </Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  )
}
