// =============================================================================
// useRouteFilters Composable
// Two-way sync between the Pinia filter store and URL query params.
//
// This lets users share/bookmark a filtered view, e.g.
//   /?search=premier&sport=Soccer
//
// Flow:
//   1. On page load — reads ?search= and ?sport= from the URL into the store.
//   2. On filter change — writes the store values back to the URL (replace, no
//      new history entry) so the address bar always reflects the active filters.
// =============================================================================

import { watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useFilterStore } from '../stores/filterStore'

export function useRouteFilters() {
  const route = useRoute()
  const router = useRouter()
  const filterStore = useFilterStore()

  // Step 1: Hydrate store from URL on initial load
  if (route.query.search) {
    filterStore.searchQuery = route.query.search as string
  }
  if (route.query.sport) {
    filterStore.selectedSport = route.query.sport as string
  }

  // Step 2: Keep the URL in sync whenever filters change
  watch(
    () => ({ search: filterStore.searchQuery, sport: filterStore.selectedSport }),
    (filters) => {
      const query: Record<string, string> = {}
      if (filters.search) query.search = filters.search
      if (filters.sport) query.sport = filters.sport

      // replace (not push) so filtering doesn't pollute browser history
      router.replace({ query })
    },
  )
}
