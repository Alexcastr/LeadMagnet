import type { Lead, LeadFormData } from "@/types"

const BASE_URL = "http://localhost:3001"

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`)
  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}

export const getLeads = (): Promise<Lead[]> => request("/leads")

export const getLeadById = (id: string): Promise<Lead> => request(`/leads/${id}`)

export const createLead = (data: LeadFormData): Promise<Lead> =>
  request("/leads", {
    method: "POST",
    body: JSON.stringify({ ...data, fecha_creacion: new Date().toISOString() }),
  })

export const updateLead = (id: string, data: LeadFormData): Promise<Lead> =>
  request(`/leads/${id}`, { method: "PUT", body: JSON.stringify(data) })

export const deleteLead = (id: string): Promise<void> =>
  request(`/leads/${id}`, { method: "DELETE" })
