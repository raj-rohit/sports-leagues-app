// =============================================================================
// Sport Colors & Icons
// Maps each sport to a colour (via CSS custom properties) and an emoji icon.
// Colours are defined in _variables.scss so they respect the dark/light theme;
// this file bridges those SCSS values into TypeScript at runtime.
// =============================================================================

/** Reads a CSS custom property value from :root (defined in _variables.scss) */
export function getCSSVar(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

// Maps sport names → CSS variable names declared in _variables.scss.
// Only popular sports are mapped; everything else falls back to --color-sport-default.
const sportCSSVars: Record<string, string> = {
  Soccer: '--color-sport-soccer',
  Basketball: '--color-sport-basketball',
  Motorsport: '--color-sport-motorsport',
  Baseball: '--color-sport-baseball',
  Hockey: '--color-sport-hockey',
  Fighting: '--color-sport-fighting',
  Tennis: '--color-sport-tennis',
  Golf: '--color-sport-golf',
  Cycling: '--color-sport-cycling',
  'American Football': '--color-sport-american-football',
  'Ice Hockey': '--color-sport-ice-hockey',
  Rugby: '--color-sport-rugby',
  Cricket: '--color-sport-cricket',
  Esports: '--color-sport-esports',
}

/** Emoji icons shown in the sidebar, league cards, and chart labels */
export const sportIcons: Record<string, string> = {
  Soccer: '\u26BD',
  Basketball: '\uD83C\uDFC0',
  Motorsport: '\uD83C\uDFCE\uFE0F',
  Baseball: '\u26BE',
  Hockey: '\uD83C\uDFD1',
  Fighting: '\uD83E\uDD4A',
  Tennis: '\uD83C\uDFBE',
  Golf: '\u26F3',
  Cycling: '\uD83D\uDEB4',
  'American Football': '\uD83C\uDFC8',
  'Ice Hockey': '\uD83E\uDD4F',
  Rugby: '\uD83C\uDFC9',
  Cricket: '\uD83C\uDFCF',
  Esports: '\uD83C\uDFAE',
}

/** Trophy icon used for any sport not in the sportIcons map */
export const defaultSportIcon = '\uD83C\uDFC6'

/** Grey fallback if CSS variables haven't loaded yet */
const FALLBACK_COLOR = '#6b7280'

/** Returns the resolved hex colour for a sport, reading from the CSS theme */
export function getSportColor(sport: string): string {
  const varName = sportCSSVars[sport]
  if (!varName) return getCSSVar('--color-sport-default') || FALLBACK_COLOR
  return getCSSVar(varName) || FALLBACK_COLOR
}

/** Returns the emoji icon for a sport, falling back to the trophy */
export function getSportIcon(sport: string): string {
  return sportIcons[sport] ?? defaultSportIcon
}
