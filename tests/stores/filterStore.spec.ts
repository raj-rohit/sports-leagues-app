import { describe, it, expect, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useFilterStore } from '../../src/stores/filterStore'

describe('filterStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('initializes with empty searchQuery and selectedSport', () => {
    const store = useFilterStore()
    expect(store.searchQuery).toBe('')
    expect(store.selectedSport).toBe('')
  })

  it('allows setting searchQuery', () => {
    const store = useFilterStore()
    store.searchQuery = 'premier'
    expect(store.searchQuery).toBe('premier')
  })

  it('allows setting selectedSport', () => {
    const store = useFilterStore()
    store.selectedSport = 'Soccer'
    expect(store.selectedSport).toBe('Soccer')
  })

  it('resetFilters clears both searchQuery and selectedSport', () => {
    const store = useFilterStore()
    store.searchQuery = 'test'
    store.selectedSport = 'Basketball'
    store.resetFilters()
    expect(store.searchQuery).toBe('')
    expect(store.selectedSport).toBe('')
  })
})
