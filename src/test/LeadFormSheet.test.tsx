import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { LeadFormSheet } from "@/components/features/leads/LeadFormSheet"

// Mock mutations so no HTTP calls happen
vi.mock("@/hooks/useLeadMutations", () => ({
  useLeadMutations: () => ({
    create: { isPending: false, mutateAsync: vi.fn().mockResolvedValue({}) },
    update: { isPending: false, mutateAsync: vi.fn().mockResolvedValue({}) },
  }),
}))

function wrapper({ children }: { children: React.ReactNode }) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return <QueryClientProvider client={qc}>{children}</QueryClientProvider>
}

describe("LeadFormSheet", () => {
  const onOpenChange = vi.fn()

  beforeEach(() => {
    onOpenChange.mockClear()
  })

  it("renders form fields when open", () => {
    render(<LeadFormSheet open onOpenChange={onOpenChange} />, { wrapper })
    expect(screen.getByLabelText(/nombre/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
  })

  it("shows validation errors on empty submit", async () => {
    render(<LeadFormSheet open onOpenChange={onOpenChange} />, { wrapper })
    await userEvent.click(screen.getByRole("button", { name: /crear lead/i }))

    await waitFor(() => {
      expect(screen.getByText(/mínimo 2 caracteres/i)).toBeInTheDocument()
    })
  })

  it("shows fuente_descripcion field when 'otro' is selected", async () => {
    render(<LeadFormSheet open onOpenChange={onOpenChange} />, { wrapper })

    // base-ui Select trigger has role="button" — find by placeholder text of the select trigger
    const fuenteTrigger = screen.getByText("Seleccionar fuente")
    await userEvent.click(fuenteTrigger)
    await userEvent.click(screen.getByText("Otro..."))

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/tiktok/i)).toBeInTheDocument()
    })
  })

  it("closes sheet on cancel", async () => {
    render(<LeadFormSheet open onOpenChange={onOpenChange} />, { wrapper })
    await userEvent.click(screen.getByRole("button", { name: /cancelar/i }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it("renders in edit mode with lead title", () => {
    const lead = {
      id: "1",
      nombre: "María García",
      email: "maria@test.com",
      telefono: "+57 3001234567",
      fuente: "instagram" as const,
      fuente_descripcion: null,
      producto_interes: "Curso",
      presupuesto: 500,
      fecha_creacion: "2024-04-01T00:00:00.000Z",
    }
    render(<LeadFormSheet open onOpenChange={onOpenChange} lead={lead} />, { wrapper })
    expect(screen.getByText("Editar lead")).toBeInTheDocument()
  })
})
