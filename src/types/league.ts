// =============================================================================
// TypeScript type definitions for TheSportsDB API responses.
// Template literal types (LeagueId, SeasonString, BadgeUrl) give us
// compile-time safety while still working with the string-based API.
// =============================================================================

// Numeric IDs are returned as strings by the API (e.g. "4328")
type LeagueId = `${number}`

// All sports supported by TheSportsDB
type Sport =
  | 'Soccer'
  | 'Baseball'
  | 'Basketball'
  | 'American Football'
  | 'Ice Hockey'
  | 'Rugby'
  | 'Cricket'
  | 'Volleyball'
  | 'Netball'
  | 'Handball'
  | 'Field Hockey'
  | 'Australian Football'
  | 'Lacrosse'
  | 'Gaelic'
  | 'Tennis'
  | 'Golf'
  | 'Cycling'
  | 'Darts'
  | 'Athletics'
  | 'Badminton'
  | 'Table Tennis'
  | 'Shooting'
  | 'Weightlifting'
  | 'Skiing'
  | 'Skating'
  | 'Climbing'
  | 'Equestrian'
  | 'Gymnastics'
  | 'Fighting'
  | 'Motorsport'
  | 'Esports'
  | 'Extreme Sports'
  | 'Watersports'
  | 'Wintersports'
  | 'Snooker'
  | 'Multi-Sports'
  | (string & {}) // escape hatch for any sport not yet in the union

// Season format: "2023-2024" (multi-year) or "2023" (single year)
type SeasonString = `${number}-${number}` | `${number}`

// Badge images are always served over HTTPS
type BadgeUrl = `https://${string}`

/** A single league as returned by the /all_leagues.php endpoint */
export interface League {
  idLeague: LeagueId              // Unique numeric ID (as string)
  strLeague: string               // Primary league name, e.g. "English Premier League"
  strSport: Sport                 // Sport category this league belongs to
  strLeagueAlternate: string | null  // Secondary name (often localised), or null
}

/** Generic wrapper for TheSportsDB API responses containing a nullable array */
export type ApiListResponse<K extends string, T> = Record<K, T[] | null>

export type LeaguesResponse = ApiListResponse<'leagues', League>

/** A single season record with an optional badge image URL */
export interface SeasonEntry {
  strSeason: SeasonString          // e.g. "2023-2024" or "2024"
  strBadge: BadgeUrl | null        // Badge image URL, or null if unavailable
}

export type SeasonsListResponse = ApiListResponse<'seasons', SeasonEntry>
