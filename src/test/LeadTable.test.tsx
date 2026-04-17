import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { LeadTable } from "@/components/features/leads/LeadTable"
import type { Lead } from "@/types"

const MOCK_LEADS: Lead[] = [
  {
    id: "1",
    nombre: "María García",
    email: "maria@ejemplo.com",
    telefono: "+57 3001234567",
    fuente: "instagram",
    fuente_descripcion: null,
    producto_interes: "Curso de Copywriting",
    presupuesto: 500,
    fecha_creacion: "2024-04-01T10:00:00.000Z",
  },
  {
    id: "2",
    nombre: "Carlos López",
    email: "carlos@correo.com",
    telefono: null,
    fuente: "facebook",
    fuente_descripcion: null,
    producto_interes: null,
    presupuesto: null,
    fecha_creacion: "2024-04-02T12:00:00.000Z",
  },
]

const noop = vi.fn()

function renderTable(leads: Lead[] = MOCK_LEADS, isLoading = false, isError = false) {
  return render(
    <LeadTable
      leads={leads}
      isLoading={isLoading}
      isError={isError}
      sortOrder="desc"
      onSortOrderChange={noop}
      onView={noop}
      onEdit={noop}
      onDelete={noop}
      onNewLead={noop}
      refetch={noop}
    />
  )
}

describe("LeadTable", () => {
  it("renders lead names", () => {
    renderTable()
    expect(screen.getByText("María García")).toBeInTheDocument()
    expect(screen.getByText("Carlos López")).toBeInTheDocument()
  })

  it("renders lead emails", () => {
    renderTable()
    expect(screen.getByText("maria@ejemplo.com")).toBeInTheDocument()
    expect(screen.getByText("carlos@correo.com")).toBeInTheDocument()
  })

  it("renders formatted budget for leads with presupuesto", () => {
    renderTable()
    expect(screen.getByText("$500")).toBeInTheDocument()
  })

  it("renders em dash for null presupuesto", () => {
    renderTable()
    expect(screen.getAllByText("—").length).toBeGreaterThan(0)
  })

  it("shows skeleton rows while loading", () => {
    renderTable([], true)
    const skeletons = document.querySelectorAll("[data-slot='skeleton']")
    expect(skeletons.length).toBeGreaterThan(0)
  })

  it("shows error state when isError is true", () => {
    renderTable([], false, true)
    expect(screen.getByText(/error al cargar/i)).toBeInTheDocument()
  })

  it("shows empty state when no leads and not loading", () => {
    renderTable([])
    expect(screen.getByText("No hay leads")).toBeInTheDocument()
  })
})
