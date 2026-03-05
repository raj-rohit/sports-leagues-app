// =============================================================================
// TheSportsDB API Client
// Thin wrapper around Axios for fetching league data and season badges.
// Base URL and API key are read from environment variables (see .env).
// =============================================================================

import axios, { type AxiosError } from 'axios'
import type { League, LeaguesResponse, SeasonEntry, SeasonsListResponse } from '../types/league'

/** Preconfigured Axios instance pointing at TheSportsDB API */
const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL}/${import.meta.env.VITE_API_KEY}`,
  timeout: 5000,
})

// Global error interceptor — normalises Axios errors into plain Error objects
// so consumers (TanStack Query) get consistent, human-readable messages.
api.interceptors.response.use(
  undefined,
  (error: AxiosError) => {
    if (error.response) {
      // Server responded with a non-2xx status
      return Promise.reject(
        new Error(`API error ${error.response.status}: ${error.response.statusText}`),
      )
    }
    if (error.request) {
      // Request was made but no response received (network failure / timeout)
      return Promise.reject(new Error('Network error: no response received from API'))
    }
    return Promise.reject(new Error(`Request setup error: ${error.message}`))
  },
)

/**
 * Fetches every league from TheSportsDB.
 * Leagues whose name starts with "_" are internal/test entries and are filtered out.
 */
export async function fetchAllLeagues(): Promise<League[]> {
  const { data } = await api.get<LeaguesResponse>('all_leagues.php')
  const leagues = data.leagues ?? []
  return leagues.filter((l) => !l.strLeague.startsWith('_'))
}

/**
 * Fetches the most recent season badge image for a given league.
 * Returns `null` when no seasons exist for the league.
 */
export async function fetchSeasonBadge(leagueId: string): Promise<SeasonEntry | null> {
  const { data } = await api.get<SeasonsListResponse>('search_all_seasons.php', { params: { badge: 1, id: leagueId } })
  const list = data.seasons ?? []
  // The API returns seasons in chronological order — grab the last (most recent)
  return list[list.length - 1] ?? null
}
