import { z } from "zod"
import { LEAD_SOURCES } from "@/types"

export const leadFormSchema = z
  .object({
    nombre: z.string().min(2, "Mínimo 2 caracteres"),
    email: z.string().email("Email inválido"),
    telefono_prefijo: z.string().optional(),
    telefono_numero: z.string().optional(),
    fuente: z.enum(LEAD_SOURCES, { message: "Selecciona una fuente válida" }),
    fuente_descripcion: z.string().optional(),
    producto_interes: z.string().optional(),
    presupuesto: z
      .string()
      .optional()
      .superRefine((val, ctx) => {
        if (!val || val.trim() === "") return
        const n = Number(val)
        if (isNaN(n)) {
          ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Debe ser un número válido" })
        } else if (n < 0) {
          ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Debe ser >= $0" })
        }
      }),
  })
  .superRefine((data, ctx) => {
    if (data.fuente === "otro" && (!data.fuente_descripcion || data.fuente_descripcion.trim() === "")) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Especifica la fuente",
        path: ["fuente_descripcion"],
      })
    }
  })

export type LeadFormValues = z.infer<typeof leadFormSchema>
