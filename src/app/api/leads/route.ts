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

const SEED_LEADS: Lead[] = [
  { id: "1", nombre: "Valentina Ríos", email: "valentina.rios@gmail.com", telefono: "+57 310 234 5678", fuente: "instagram", fuente_descripcion: null, producto_interes: "Curso de Copywriting", presupuesto: 350, fecha_creacion: "2026-04-16T09:15:00.000Z" },
  { id: "2", nombre: "Andrés Moreno", email: "andres.moreno@hotmail.com", telefono: "+57 320 456 7890", fuente: "facebook", fuente_descripcion: null, producto_interes: "Mentorship 1-on-1", presupuesto: 1200, fecha_creacion: "2026-04-15T14:30:00.000Z" },
  { id: "3", nombre: "Camila Jiménez", email: "camila.j@empresa.co", telefono: null, fuente: "landing_page", fuente_descripcion: null, producto_interes: "Curso de Ventas Digitales", presupuesto: 580, fecha_creacion: "2026-04-14T11:00:00.000Z" },
  { id: "4", nombre: "Diego Salcedo", email: "diego.salcedo@outlook.com", telefono: "+57 315 789 0123", fuente: "referido", fuente_descripcion: null, producto_interes: "Pack Completo OMC", presupuesto: 2500, fecha_creacion: "2026-04-13T08:45:00.000Z" },
  { id: "5", nombre: "Laura Espinosa", email: "laura.espinosa@gmail.com", telefono: "+57 300 111 2222", fuente: "instagram", fuente_descripcion: null, producto_interes: "Taller de Email Marketing", presupuesto: 0, fecha_creacion: "2026-04-12T16:20:00.000Z" },
  { id: "6", nombre: "Santiago Vargas", email: "santi.vargas@gmail.com", telefono: null, fuente: "otro", fuente_descripcion: null, producto_interes: null, presupuesto: 800, fecha_creacion: "2026-04-10T10:00:00.000Z" },
  { id: "7", nombre: "María Fernanda Leal", email: "mf.leal@protonmail.com", telefono: "+57 318 555 6666", fuente: "facebook", fuente_descripcion: null, producto_interes: "Curso de Copywriting", presupuesto: 420, fecha_creacion: "2026-04-08T13:10:00.000Z" },
  { id: "8", nombre: "Carlos Mendoza", email: "c.mendoza@corporativo.com", telefono: "+57 312 987 6543", fuente: "landing_page", fuente_descripcion: null, producto_interes: "Mentoría Grupal", presupuesto: 950, fecha_creacion: "2026-04-05T09:30:00.000Z" },
  { id: "9", nombre: "Isabella Torres", email: "isabellatorresc@yahoo.com", telefono: "+57 321 333 4444", fuente: "instagram", fuente_descripcion: null, producto_interes: "Taller de Email Marketing", presupuesto: 300, fecha_creacion: "2026-04-02T15:45:00.000Z" },
  { id: "10", nombre: "Felipe Arango", email: "felipe.arango@gmail.com", telefono: null, fuente: "referido", fuente_descripcion: null, producto_interes: "Pack Completo OMC", presupuesto: 3000, fecha_creacion: "2026-03-28T11:20:00.000Z" },
  { id: "11", nombre: "Natalia Guerrero", email: "nat.guerrero@designer.io", telefono: "+57 305 777 8888", fuente: "landing_page", fuente_descripcion: null, producto_interes: "Curso de Ventas Digitales", presupuesto: 650, fecha_creacion: "2026-03-22T14:00:00.000Z" },
  { id: "12", nombre: "Julián Castro", email: "julian.castro.dev@gmail.com", telefono: "+57 317 222 3333", fuente: "facebook", fuente_descripcion: null, producto_interes: "Mentorship 1-on-1", presupuesto: 1500, fecha_creacion: "2026-03-18T09:00:00.000Z" },
  { id: "13", nombre: "Sofía Herrera", email: "sofia.h@emprendesmart.co", telefono: null, fuente: "otro", fuente_descripcion: null, producto_interes: "Mentoría Grupal", presupuesto: 700, fecha_creacion: "2026-03-12T17:30:00.000Z" },
  { id: "14", nombre: "Mateo Restrepo", email: "mateo.restrepo@live.com", telefono: "+57 311 444 5555", fuente: "instagram", fuente_descripcion: null, producto_interes: null, presupuesto: 200, fecha_creacion: "2026-03-07T10:50:00.000Z" },
  { id: "15", nombre: "Daniela Patiño", email: "dani.patino@gmail.com", telefono: "+57 325 999 0000", fuente: "referido", fuente_descripcion: null, producto_interes: "Curso de Copywriting", presupuesto: 480, fecha_creacion: "2026-02-28T12:15:00.000Z" },
  { id: "16", nombre: "Martín Salazar", email: "martin.salazar90@gmail.com", telefono: "+57 301 222 3344", fuente: "facebook", fuente_descripcion: null, producto_interes: "Curso de automatización", presupuesto: 200, fecha_creacion: "2024-04-20T19:00:00.000Z" },
  { id: "17", nombre: "Juliana Peña", email: "juli.pena@gmail.com", telefono: "+54 9 11 3333 4444", fuente: "instagram", fuente_descripcion: null, producto_interes: "Mentoría Grupal", presupuesto: 400, fecha_creacion: "2024-05-24T08:15:00.000Z" },
  { id: "18", nombre: "Nicolás Ríos", email: "nicolas.rios@hotmail.com", telefono: null, fuente: "otro", fuente_descripcion: null, producto_interes: null, presupuesto: 0, fecha_creacion: "2024-05-21T12:30:00.000Z" },
  { id: "19", nombre: "Valeria Pineda", email: "valeria.pineda@design.com", telefono: "+52 55 9988 7766", fuente: "referido", fuente_descripcion: null, producto_interes: "Servicio Setup CRM", presupuesto: 950, fecha_creacion: "2024-05-18T16:20:00.000Z" },
  { id: "20", nombre: "Emilio Vargas", email: "emilio.vargas@startup.com", telefono: "+34 611 222 333", fuente: "landing_page", fuente_descripcion: null, producto_interes: "Mentoría 1 a 1 - Alto Valor", presupuesto: 1800, fecha_creacion: "2024-05-14T09:45:00.000Z" },
  { id: "21", nombre: "Daniela Cruz", email: "dany.cruz88@gmail.com", telefono: "+57 310 444 5566", fuente: "facebook", fuente_descripcion: null, producto_interes: "Ebook Copywriting", presupuesto: 20, fecha_creacion: "2024-05-11T14:10:00.000Z" },
  { id: "sMqypcruVrc", nombre: "Alex Castro", email: "castro.t.alex@gmail.com", telefono: null, fuente: "otro", fuente_descripcion: null, producto_interes: "Merchandising", presupuesto: 15000, fecha_creacion: "2026-04-17T15:20:51.111Z" },
]

async function getLeads(): Promise<Lead[]> {
  const leads = await redis.get<Lead[]>(LEADS_KEY)
  if (leads !== null) return leads
  await redis.set(LEADS_KEY, SEED_LEADS)
  return SEED_LEADS
}

export async function GET() {
  try {
    const leads = await getLeads()
    return NextResponse.json(leads)
  } catch {
    return NextResponse.json({ error: "Error al obtener los leads" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const result = leadApiSchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json({ error: "Datos inválidos", details: result.error.flatten() }, { status: 400 })
    }
    const newLead: Lead = {
      ...result.data,
      id: crypto.randomUUID(),
      fecha_creacion: new Date().toISOString(),
    }
    const leads = await getLeads()
    await redis.set(LEADS_KEY, [...leads, newLead])
    return NextResponse.json(newLead, { status: 201 })
  } catch {
    return NextResponse.json({ error: "Error al crear el lead" }, { status: 500 })
  }
}
