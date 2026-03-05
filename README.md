# Sports Leagues SPA

A single-page application that consumes TheSportsDB API to display sports leagues with filtering and season badge viewing.

**[Live Demo](https://sports-leagues-app.vercel.app)**

## Setup

```bash
npm install
npm run dev
```

> **Note:** A `.env` file is included with the API key so the app works out of the box — no extra configuration needed. In a real production environment, the `.env` file would not be committed and would instead be managed through secure environment variables.

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Type-check and build for production |
| `npm run test` | Run tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint with auto-fix |
| `npm run format` | Format code with Prettier |
| `npm run preview` | Preview production build |

## Architecture

```
App.vue (layout: sticky header + sidebar + main + footer)
├── Header                            ← gradient banner, logo, tagline, theme toggle (dark/light)
├── SportSidebar.vue                  ← sidebar (desktop) / Drawer (mobile ≤1024px)
│   └── sport list with counts + emoji icons
├── RouterView
│   └── HomePage.vue (orchestrator)
│       ├── SearchBar.vue             ← filters by league name (debounced 300ms)
│       ├── Select (PrimeVue)         ← filters by sport type
│       ├── DashboardStats.vue        ← total leagues + sport count cards
│       ├── SportDistributionChart.vue ← top 12 sports bar chart (Chart.js, clickable, collapsible)
│       └── ErrorBoundary.vue
│           └── LeagueList.vue        ← infinite scroll (48/page, Intersection Observer)
│               ├── LeagueCardSkeleton.vue  ← loading placeholder
│               ├── LeagueCard.vue          ← individual league, sport-colored border
│               └── SeasonBadgeModal.vue    ← shows season badge on click
└── Footer                            ← gradient banner, logo, copyright
```

### File Structure

```
src/
├── components/
│   ├── common/          SearchBar, ErrorBoundary
│   ├── layout/          SportSidebar
│   ├── league/          LeagueList, LeagueCard, LeagueCardSkeleton, SeasonBadgeModal
│   └── dashboard/       DashboardStats, SportDistributionChart
├── pages/               HomePage
├── composables/         useLeagues, useSeasonBadge, useRouteFilters, useTheme
├── stores/              filterStore (Pinia)
├── services/            api (Axios)
├── types/               league (TypeScript interfaces + template literal types)
└── constants/           sportColors (per-sport colors + emoji icons)
```

## Key Decisions

**State management split:**
- **TanStack Vue Query** manages all server/async state (API responses, caching, loading, errors)
- **Pinia** manages only client/UI state (search query, selected sport filter)

This separation keeps server state concerns (caching, staleness, refetching) cleanly isolated from UI concerns.

**Caching:** TanStack Query caches API responses with a 5-minute `staleTime`. Clicking the same league within 5 minutes serves the badge instantly from cache. After 5 minutes, it shows the cached data while refetching in the background.

**URL-synced filters:** Search and sport filters sync to URL query params via `useRouteFilters` composable (`?search=&sport=`), making filtered views bookmarkable and back-button friendly.

**Dark mode:** `useTheme` composable toggles a `.dark` class on the document root and persists the preference to localStorage. PrimeVue Aura theme adapts via CSS variables.

**Infinite scroll:** LeagueList uses Intersection Observer with a sentinel element to load 48 leagues at a time, resetting pagination when filters change.

**Interactive chart:** SportDistributionChart bars are clickable to toggle sport filters. Uses logarithmic Y-axis, dims inactive sports at 25% opacity, and is collapsible.

**Strict TypeScript:** Template literal types (`LeagueId`, `Sport`, `SeasonString`, `BadgeUrl`) enforce data shape at compile time. Strict mode enabled in tsconfig.

**Responsive design:** Desktop shows a fixed sidebar; mobile (≤1024px) collapses it into a PrimeVue Drawer with hamburger toggle. Filters and footer stack vertically on small screens.

**Testing:** Uses MSW (Mock Service Worker) to intercept API calls at the network level, testing the full component flow from fetch to render without mocking implementation details. Mocks cover both happy-path responses and negative cases (null badges, missing season data, null alternate names, API errors).

## Tech Stack

- Vue 3 (Composition API + `<script setup>`)
- TypeScript
- Vite
- PrimeVue (Aura theme)
- TanStack Vue Query
- Pinia
- Vue Router
- Chart.js
- SCSS
- Vitest + Testing Library + MSW
