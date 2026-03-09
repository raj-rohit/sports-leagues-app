# Code Improvements

## What I improved and why

---

### 1. Extracted shared filtering logic into a composable ✅
**Problem:** `HomePage` was reading `filteredLeagues.length` by reaching into a child component (`LeagueList`) via `defineExpose` + `useTemplateRef` — a pattern that tightly couples parent to child internals.

**Fix:** Moved the filter logic into a `useFilteredLeagues` composable. Both components now call it independently. This follows the **single responsibility** and **DRY** principles, and makes each component easier to test in isolation.

> *"I noticed the parent was using a template ref to read data from a child, which is an anti-pattern in Vue. I refactored it by lifting the shared logic into a composable so both components could consume it directly."*

---

### 2. Fixed invalid HTML `id` attributes breaking accessibility ✅
**Problem:** Sport names like `"American Football"` were used as element `id` values directly. HTML `id`s must not contain spaces — this silently broke `aria-activedescendant`, which assistive technologies rely on to track the active listbox item.

**Fix:** Added a `toItemId()` slugifier (`"American Football"` → `"sport-american-football"`). Every `id` and `aria-activedescendant` now uses the sanitized value.

> *"There was an accessibility bug where multi-word sport names produced invalid element IDs, which broke the ARIA listbox pattern. I added a slugify helper to ensure all IDs are spec-compliant."*

---

### 3. `sportOptions` re-derives data that already exists _(pending)_
**Problem:** The sport dropdown in `HomePage` iterates all leagues and deduplicates sports with a `Set`, even though `useSportCounts()` already exposes exactly that list sorted by count.

**Fix:** Replace the manual derivation with `sortedSportCounts` from `useSportCounts()` — one fewer iteration over ~700 leagues on every render.

---

### 4. Silent failure in dashboard stats _(pending)_
**Problem:** If the API call fails, the stats cards show `0` for Total Leagues and Sports with no indication anything went wrong — looks like real data to the user.

**Fix:** Check `isError` from `useLeagues()` in `DashboardStats` and render an error indicator instead of zeroes.

---

### 5. Chart height too small for the data _(pending)_
**Problem:** The bar chart is hardcoded to `150px` for 12 bars. Low-count sports are nearly invisible at that height.

**Fix:** Increase to `~240px` so all bars are legible without crowding.

---

### 6. Chart collapse preference resets on every load _(pending)_
**Problem:** The collapsed/expanded state of the chart is a local `ref` — it resets on every page refresh.

**Fix:** Persist the value to `localStorage` so the user's preference is remembered.

---

### 7. Redundant `scrollTo` call on filter change _(pending)_
**Problem:** On filter change, `window.scrollTo(0, 0)` is called twice — once directly and once inside `requestAnimationFrame`. The direct call fires before Vue updates the DOM, so it has no effect and is dead code.

**Fix:** Remove the direct call, keep only the `rAF` version.

---

### 8. Hardcoded hex colors in header/footer gradients _(pending)_
**Problem:** `App.vue` uses raw hex values (`#0f172a`, `#2563eb`, etc.) for the header and footer gradients in two separate places. Any brand color change requires hunting for hex strings.

**Fix:** Extract to SCSS variables or CSS custom properties so they're changed once and apply everywhere.

---

## Architecture Improvements

---

### 9. Replace manual browser API wrappers with VueUse _(pending)_
**Problem:** The app reimplements several utilities that VueUse already provides, battle-tested and SSR-safe:

| Current custom code | VueUse equivalent |
|---|---|
| Manual `scroll` listener in `BackToTop.vue` (`addEventListener` + `removeEventListener` in `onMounted`/`onUnmounted`) | `useWindowScroll()` or `useScroll()` |
| Manual `IntersectionObserver` lifecycle in `LeagueList.vue` | `useIntersectionObserver()` |
| `localStorage` reads/writes in `useTheme` | `useLocalStorage()` — reactive, SSR-safe, auto-serialised |
| Manual `setTimeout` debounce in `SearchBar.vue` | `useDebounceFn()` |

Adopting VueUse removes boilerplate, eliminates memory-leak risks from forgotten cleanup, and gives free SSR compatibility.

> *"I identified several places where we were hand-rolling browser API integrations. I'd replace those with VueUse equivalents to reduce boilerplate and eliminate the risk of forgetting to clean up listeners."*

---

### 10. Internationalisation (i18n) with vue-i18n _(pending)_
**Problem:** All UI strings are hardcoded in English throughout the component tree — labels, placeholders, error messages, aria-labels, and tooltip text. Adding a second language later would require touching every component.

**Fix:** Introduce `vue-i18n`. Extract all strings into a locale file (`en.json` to start), replace inline text with `t('key')` calls. The app then supports new languages by adding a single JSON file — no component changes needed.

```
src/
  locales/
    en.json        ← "search.placeholder": "Search leagues..."
    es.json        ← "search.placeholder": "Buscar ligas..."
```

> *"Every string is currently hardcoded in English. I'd introduce vue-i18n early — before the codebase grows — so all text lives in locale files. Adding a new language then requires only a new JSON file, not touching every component."*

---

### 11. Virtual list instead of infinite scroll _(pending)_
**Problem:** The current infinite scroll renders an ever-growing number of DOM nodes as the user scrolls — after loading all ~700 leagues, every node stays in the DOM. This increases memory usage and layout recalculation cost.

**Fix:** Replace with a virtual list (e.g. `vue-virtual-scroller` or `@tanstack/vue-virtual`). Only the cards currently in the viewport (plus a small buffer) are rendered — the rest are recycled. DOM node count stays constant regardless of dataset size.

> *"Infinite scroll solves the initial load problem but not the memory problem — you keep accumulating DOM nodes. A virtual list keeps the rendered count fixed, which is important when you have 700+ items."*

---

### 12. Route-level code splitting _(pending)_
**Problem:** The app currently has one route (`HomePage`) but the router imports it statically. As more pages are added, everything ships in one bundle.

**Fix:** Use dynamic imports for route components so each page is only downloaded when navigated to:

```ts
// router.ts
{ path: '/', component: () => import('./pages/HomePage.vue') }
```

Vite automatically splits this into a separate chunk at build time.

---

### 13. Unit and component tests _(pending)_
**Problem:** There are no tests. Composables like `useFilteredLeagues` and `useSportCounts` contain logic that is easy to verify but currently unprotected against regressions.

**Fix:** Add **Vitest** (zero-config with Vite) and **Vue Testing Library**. Composables can be tested as plain functions; components can be mounted and interacted with. Priority targets:
- `useFilteredLeagues` — filter logic covering search, sport, and combined cases
- `useSportCounts` — aggregation correctness
- `SearchBar` — debounce behaviour and clear action

> *"The filtering and aggregation logic is pure and deterministic — perfect candidates for unit tests. I'd add Vitest since it shares Vite's config with zero extra setup."*

---

### 14. Global toast / notification layer for API errors _(pending)_
**Problem:** Errors are currently handled inline per-component — `LeagueList` renders an `EmptyState`, the modal renders its own error state. There is no consistent, centralised feedback channel.

**Fix:** Add a global notification system (PrimeVue's `Toast` component is already available as part of the library). An Axios response interceptor (already in `api.ts`) can dispatch toast notifications for unexpected errors, while expected empty states stay inline where they are.
