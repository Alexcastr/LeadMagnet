import { NextResponse } from "next/server"
import { z } from "zod"
import { redis, LEADS_KEY } from "@/lib/redis"
import type { Lead, LeadFormData } from "@/types"
import { LEAD_SOURCES } from "@/types"

const leadApiSchema = z.object({
  nombre: z.string().min(1),
  email: z.string().email(),
  telefono: z.string().nullable(),
  fuente: z.enum(LEAD_SOURCES),
  fuente_descripcion: z.string().nullable(),
  producto_interes: z.string().nullable(),
  presupuesto: z.number().nullable(),
}) satisfies z.ZodType<LeadFormData>

type Params = { params: Promise<{ id: string }> }

export async function GET(_req: Request, { params }: Params) {
  try {
    const { id } = await params
    const leads = await redis.get<Lead[]>(LEADS_KEY)
    const lead = leads?.find((l) => l.id === id)
    if (!lead) return NextResponse.json({ error: "Lead no encontrado" }, { status: 404 })
    return NextResponse.json(lead)
  } catch {
    return NextResponse.json({ error: "Error al obtener el lead" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: Params) {
  try {
    const { id } = await params
    const body = await request.json()
    const result = leadApiSchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json({ error: "Datos inválidos", details: result.error.flatten() }, { status: 400 })
    }
    const leads = await redis.get<Lead[]>(LEADS_KEY)
    if (!leads) return NextResponse.json({ error: "Lead no encontrado" }, { status: 404 })
    const index = leads.findIndex((l) => l.id === id)
    if (index === -1) return NextResponse.json({ error: "Lead no encontrado" }, { status: 404 })
    const updated: Lead = { ...leads[index], ...result.data }
    const newLeads = [...leads]
    newLeads[index] = updated
    await redis.set(LEADS_KEY, newLeads)
    return NextResponse.json(updated)
  } catch {
    return NextResponse.json({ error: "Error al actualizar el lead" }, { status: 500 })
  }
}

export async function DELETE(_req: Request, { params }: Params) {
  try {
    const { id } = await params
    const leads = await redis.get<Lead[]>(LEADS_KEY)
    if (!leads) return NextResponse.json({ error: "Lead no encontrado" }, { status: 404 })
    const filtered = leads.filter((l) => l.id !== id)
    if (filtered.length === leads.length) {
      return NextResponse.json({ error: "Lead no encontrado" }, { status: 404 })
    }
    await redis.set(LEADS_KEY, filtered)
    return new NextResponse(null, { status: 204 })
  } catch {
    return NextResponse.json({ error: "Error al eliminar el lead" }, { status: 500 })
  }
}
