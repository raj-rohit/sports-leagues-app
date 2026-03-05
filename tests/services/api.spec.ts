import { describe, it, expect } from 'vitest'
import { http, HttpResponse } from 'msw'
import { server } from '../setup'

const API_BASE = 'https://www.thesportsdb.com/api/v1/json/:key'

describe('api service', () => {
  describe('fetchAllLeagues', () => {
    it('returns leagues filtered by underscore prefix', async () => {
      server.use(
        http.get(`${API_BASE}/all_leagues.php`, () => {
          return HttpResponse.json({
            leagues: [
              { idLeague: '1', strLeague: 'Valid League', strSport: 'Soccer', strLeagueAlternate: null },
              { idLeague: '2', strLeague: '_Hidden League', strSport: 'Soccer', strLeagueAlternate: null },
            ],
          })
        }),
      )
      const { fetchAllLeagues } = await import('../../src/services/api')
      const leagues = await fetchAllLeagues()
      expect(leagues).toHaveLength(1)
      expect(leagues[0].strLeague).toBe('Valid League')
    })

    it('rejects with API error on server error', async () => {
      server.use(
        http.get(`${API_BASE}/all_leagues.php`, () => {
          return new HttpResponse(null, { status: 500, statusText: 'Internal Server Error' })
        }),
      )
      const { fetchAllLeagues } = await import('../../src/services/api')
      await expect(fetchAllLeagues()).rejects.toThrow(/API error 500/)
    })

    it('rejects with network error when no response received', async () => {
      server.use(
        http.get(`${API_BASE}/all_leagues.php`, () => {
          return HttpResponse.error()
        }),
      )
      const { fetchAllLeagues } = await import('../../src/services/api')
      await expect(fetchAllLeagues()).rejects.toThrow()
    })
  })

  describe('fetchSeasonBadge', () => {
    it('returns the last season entry on success', async () => {
      const { fetchSeasonBadge } = await import('../../src/services/api')
      const badge = await fetchSeasonBadge('4328')
      expect(badge).not.toBeNull()
      expect(badge!.strSeason).toBe('2023-2024')
    })

    it('returns null when seasons is null', async () => {
      const { fetchSeasonBadge } = await import('../../src/services/api')
      const badge = await fetchSeasonBadge('4424')
      expect(badge).toBeNull()
    })
  })
})
