// =============================================================================
// useLeagues Composable
// Wraps TanStack Query to fetch and cache the full list of leagues.
// The data is shared across every component that calls useLeagues() —
// TanStack Query deduplicates requests automatically.
// =============================================================================

import { useQuery } from '@tanstack/vue-query'
import { fetchAllLeagues } from '../services/api'
import { QUERY_STALE_TIME } from '../constants/appConfig'

export function useLeagues() {
  return useQuery({
    queryKey: ['leagues'],
    queryFn: fetchAllLeagues,
    staleTime: QUERY_STALE_TIME, // avoid refetching within 5 minutes
  })
}
