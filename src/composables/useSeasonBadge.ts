// =============================================================================
// useSeasonBadge Composable
// Lazily fetches the most recent season badge for a league.
// The query is disabled until a valid leagueId is provided, so it won't
// fire on initial render — only when the user clicks a league card.
// =============================================================================

import { computed, type Ref } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import { fetchSeasonBadge } from '../services/api'
import { QUERY_STALE_TIME } from '../constants/appConfig'

export function useSeasonBadge(leagueId: Ref<string | null>) {
  return useQuery({
    queryKey: ['badge', leagueId],
    queryFn: () => fetchSeasonBadge(leagueId.value!),
    // Only fetch when a league is actually selected (non-null id)
    enabled: computed(() => !!leagueId.value),
    staleTime: QUERY_STALE_TIME,
  })
}
