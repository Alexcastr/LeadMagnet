import { describe, it, expect, beforeEach } from "vitest"
import { act } from "@testing-library/react"
import { useFiltersStore } from "@/stores/filtersStore"

// Reset store state before each test
beforeEach(() => {
  useFiltersStore.getState().resetFilters()
})

describe("filtersStore", () => {
  it("starts with default filter values", () => {
    const { filters } = useFiltersStore.getState()
    expect(filters.search).toBe("")
    expect(filters.fuente).toBe("all")
    expect(filters.sortOrder).toBe("desc")
    expect(filters.page).toBe(1)
    expect(filters.pageSize).toBe(10)
  })

  it("setSearch updates search and resets page to 1", () => {
    const store = useFiltersStore.getState()
    act(() => store.setPage(3))
    act(() => store.setSearch("María"))

    const { filters } = useFiltersStore.getState()
    expect(filters.search).toBe("María")
    expect(filters.page).toBe(1)
  })

  it("setFuente updates fuente and resets page to 1", () => {
    const store = useFiltersStore.getState()
    act(() => store.setPage(2))
    act(() => store.setFuente("instagram"))

    const { filters } = useFiltersStore.getState()
    expect(filters.fuente).toBe("instagram")
    expect(filters.page).toBe(1)
  })

  it("setSortOrder updates sortOrder and resets page", () => {
    act(() => useFiltersStore.getState().setSortOrder("asc"))
    expect(useFiltersStore.getState().filters.sortOrder).toBe("asc")
    expect(useFiltersStore.getState().filters.page).toBe(1)
  })

  it("setPage only changes page", () => {
    act(() => useFiltersStore.getState().setSearch("test"))
    act(() => useFiltersStore.getState().setPage(5))

    const { filters } = useFiltersStore.getState()
    expect(filters.page).toBe(5)
    expect(filters.search).toBe("test")
  })

  it("resetFilters restores all defaults", () => {
    const store = useFiltersStore.getState()
    act(() => store.setSearch("algo"))
    act(() => store.setFuente("facebook"))
    act(() => store.setPage(4))
    act(() => store.resetFilters())

    const { filters } = useFiltersStore.getState()
    expect(filters.search).toBe("")
    expect(filters.fuente).toBe("all")
    expect(filters.page).toBe(1)
  })

  it("setDateFrom and setDateTo update date range", () => {
    act(() => useFiltersStore.getState().setDateFrom("2024-01-01"))
    act(() => useFiltersStore.getState().setDateTo("2024-01-31"))

    const { filters } = useFiltersStore.getState()
    expect(filters.dateFrom).toBe("2024-01-01")
    expect(filters.dateTo).toBe("2024-01-31")
  })
})
