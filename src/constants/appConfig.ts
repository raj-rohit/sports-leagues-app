// =============================================================================
// Centralized App Configuration
// All magic numbers and shared constants live here.
// =============================================================================

/** Number of league cards loaded per infinite-scroll page */
export const PAGE_SIZE = 48

/** Debounce delay (ms) for the search input */
export const SEARCH_DEBOUNCE_MS = 300

/** Number of top sports shown in the distribution chart */
export const CHART_TOP_SPORTS = 12

/** IntersectionObserver rootMargin for triggering the next page load */
export const SCROLL_ROOT_MARGIN = '600px'

/** Number of skeleton cards shown while loading */
export const SKELETON_COUNT = 8

// =============================================================================
// Layout (used in both TS and SCSS via CSS custom properties)
// =============================================================================

/** Sticky header height in pixels */
export const HEADER_HEIGHT_PX = 60

/** Desktop sidebar width in pixels */
export const SIDEBAR_WIDTH_PX = 260

/** Max width of the main content area in pixels */
export const CONTENT_MAX_WIDTH_PX = 1200

/** Mobile breakpoint in pixels (at or below this width the sidebar collapses) */
export const MOBILE_BREAKPOINT_PX = 1024

/** Scroll distance (px) before the back-to-top button appears */
export const BACK_TO_TOP_VISIBLE_OFFSET = 400

// =============================================================================
// Data Fetching
// =============================================================================

/** Default stale time for TanStack Query queries (5 minutes) */
export const QUERY_STALE_TIME = 5 * 60 * 1000
