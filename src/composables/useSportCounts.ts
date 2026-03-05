// =============================================================================
// useSportCounts Composable
// Derives aggregated sport statistics from the leagues list.
// Used by the sidebar (badge counts), dashboard stats cards, and the chart.
// All computed values react automatically when the leagues query resolves.
// =============================================================================

import { computed } from 'vue'
import { useLeagues } from './useLeagues'

/** Shape returned for each sport: its name and how many leagues belong to it */
export interface SportCount {
  sport: string
  count: number
}

export function useSportCounts() {
  const { data: leagues } = useLeagues()

  // Raw map: sport name → number of leagues
  const sportCountMap = computed(() => {
    if (!leagues.value) return new Map<string, number>()
    const counts = new Map<string, number>()
    for (const l of leagues.value) {
      counts.set(l.strSport, (counts.get(l.strSport) ?? 0) + 1)
    }
    return counts
  })

  /** Sorted descending by count — the most popular sport comes first */
  const sortedSportCounts = computed<SportCount[]>(() =>
    [...sportCountMap.value.entries()]
      .sort(([, a], [, b]) => b - a)
      .map(([sport, count]) => ({ sport, count })),
  )

  /** Number of distinct sports (e.g. "35 Sports") */
  const totalSports = computed(() => sportCountMap.value.size)

  /** Total number of leagues across all sports */
  const totalLeagues = computed(() => leagues.value?.length ?? 0)

  return { sportCountMap, sortedSportCounts, totalSports, totalLeagues }
}
