import { describe, it, expect } from "vitest"
import { leadFormSchema } from "@/lib/leadSchema"

const VALID_BASE = {
  nombre: "María García",
  email: "maria@ejemplo.com",
  fuente: "instagram" as const,
}

describe("leadFormSchema", () => {
  it("accepts a valid minimal lead", () => {
    const result = leadFormSchema.safeParse(VALID_BASE)
    expect(result.success).toBe(true)
  })

  it("accepts a fully populated lead", () => {
    const result = leadFormSchema.safeParse({
      ...VALID_BASE,
      telefono_prefijo: "+57",
      telefono_numero: "3001234567",
      fuente_descripcion: "",
      producto_interes: "Curso de Copywriting",
      presupuesto: "500",
    })
    expect(result.success).toBe(true)
  })

  it("rejects nombre shorter than 2 characters", () => {
    const result = leadFormSchema.safeParse({ ...VALID_BASE, nombre: "A" })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0].path).toContain("nombre")
  })

  it("rejects an invalid email", () => {
    const result = leadFormSchema.safeParse({ ...VALID_BASE, email: "not-an-email" })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0].path).toContain("email")
  })

  it("rejects an invalid fuente value", () => {
    const result = leadFormSchema.safeParse({ ...VALID_BASE, fuente: "twitter" })
    expect(result.success).toBe(false)
  })

  it("requires fuente_descripcion when fuente is otro", () => {
    const result = leadFormSchema.safeParse({
      ...VALID_BASE,
      fuente: "otro",
      fuente_descripcion: "",
    })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0].path).toContain("fuente_descripcion")
  })

  it("accepts otro with a non-empty fuente_descripcion", () => {
    const result = leadFormSchema.safeParse({
      ...VALID_BASE,
      fuente: "otro",
      fuente_descripcion: "TikTok",
    })
    expect(result.success).toBe(true)
  })

  it("rejects a negative presupuesto", () => {
    const result = leadFormSchema.safeParse({ ...VALID_BASE, presupuesto: "-100" })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0].path).toContain("presupuesto")
  })

  it("rejects a non-numeric presupuesto", () => {
    const result = leadFormSchema.safeParse({ ...VALID_BASE, presupuesto: "abc" })
    expect(result.success).toBe(false)
  })

  it("accepts an empty presupuesto (optional)", () => {
    const result = leadFormSchema.safeParse({ ...VALID_BASE, presupuesto: "" })
    expect(result.success).toBe(true)
  })
})
