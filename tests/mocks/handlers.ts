import { http, HttpResponse } from 'msw'

const API_BASE = 'https://www.thesportsdb.com/api/v1/json/:key'

export const mockLeagues = [
  {
    idLeague: '4328',
    strLeague: 'English Premier League',
    strSport: 'Soccer',
    strLeagueAlternate: 'Premier League, EPL',
  },
  {
    idLeague: '4387',
    strLeague: 'NBA',
    strSport: 'Basketball',
    strLeagueAlternate: 'National Basketball Association',
  },
  {
    idLeague: '4370',
    strLeague: 'Formula 1',
    strSport: 'Motorsport',
    strLeagueAlternate: 'F1',
  },
  {
    idLeague: '4346',
    strLeague: 'MLS',
    strSport: 'Soccer',
    strLeagueAlternate: 'Major League Soccer',
  },
  {
    idLeague: '4380',
    strLeague: 'NHL',
    strSport: 'Hockey',
    strLeagueAlternate: 'National Hockey League',
  },
  {
    idLeague: '4424',
    strLeague: 'Indian Super League',
    strSport: 'Soccer',
    strLeagueAlternate: null,
  },
]

export const mockSeasonBadge = {
  seasons: [
    {
      strSeason: '2023-2024',
      strBadge: 'https://www.thesportsdb.com/images/media/league/badge/test.png',
    },
  ],
}

export const mockSeasonNoBadge = {
  seasons: [
    {
      strSeason: '2023',
      strBadge: null,
    },
  ],
}

export const mockSeasonNoData = {
  seasons: null,
}

export const handlers = [
  http.get(`${API_BASE}/all_leagues.php`, () => {
    return HttpResponse.json({ leagues: mockLeagues })
  }),

  http.get(`${API_BASE}/search_all_seasons.php`, ({ request }) => {
    const url = new URL(request.url)
    const id = url.searchParams.get('id')

    if (id === '4328') {
      return HttpResponse.json(mockSeasonBadge)
    }

    if (id === '4387') {
      return HttpResponse.json(mockSeasonNoBadge)
    }

    if (id === '4424') {
      return HttpResponse.json(mockSeasonNoData)
    }

    return HttpResponse.json({ seasons: null })
  }),
]

export const errorHandlers = [
  http.get(`${API_BASE}/all_leagues.php`, () => {
    return new HttpResponse(null, { status: 500 })
  }),

  http.get(`${API_BASE}/search_all_seasons.php`, () => {
    return new HttpResponse(null, { status: 500 })
  }),
]
