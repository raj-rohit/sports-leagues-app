// =============================================================================
// useTheme Composable
// Manages dark/light mode across the app.
//
// How it works:
//   1. On first import, reads the user's preference from localStorage.
//   2. Adds/removes the "dark" class on <html> — PrimeVue and our SCSS
//      both key off this class to switch palettes.
//   3. Persists the choice so it survives page reloads.
//
// The isDark ref lives at module scope (singleton) so every component
// that calls useTheme() shares the same reactive state.
// =============================================================================

import { ref } from 'vue'

const STORAGE_KEY = 'theme'

// Module-level state — initialised once when the module is first imported
const isDark = ref(localStorage.getItem(STORAGE_KEY) === 'dark')

// Apply the saved preference immediately (before any component renders)
if (isDark.value) {
  document.documentElement.classList.add('dark')
}

export function useTheme() {
  /** Flips between dark and light mode, persisting to localStorage */
  function toggleTheme() {
    isDark.value = !isDark.value
    document.documentElement.classList.toggle('dark', isDark.value)
    localStorage.setItem(STORAGE_KEY, isDark.value ? 'dark' : 'light')
  }

  return { isDark, toggleTheme }
}
