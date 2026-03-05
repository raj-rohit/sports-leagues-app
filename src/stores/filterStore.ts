// =============================================================================
// Filter Store (Pinia)
// Global UI state for the search bar and sport dropdown.
// Both values are also synced to the URL via useRouteFilters composable.
// =============================================================================

import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useFilterStore = defineStore('filters', () => {
  /** Free-text search string typed into the SearchBar */
  const searchQuery = ref('')

  /** Currently selected sport (empty string = "All Sports") */
  const selectedSport = ref('')

  /** Clears both filters — used when the user wants a fresh view */
  function resetFilters() {
    searchQuery.value = ''
    selectedSport.value = ''
  }

  return { searchQuery, selectedSport, resetFilters }
})
