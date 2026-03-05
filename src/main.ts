// =============================================================================
// Application Entry Point
// Bootstraps the Vue app with all required plugins and theming.
// =============================================================================

import 'primeicons/primeicons.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { VueQueryPlugin } from '@tanstack/vue-query'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import { definePreset } from '@primeuix/themes'

// Custom PrimeVue theme preset — overrides Aura's default primary palette
// with an indigo-blue scale used throughout the app (buttons, links, accents).
const AppPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#eef2ff',
      100: '#dbe4ff',
      200: '#bac8ff',
      300: '#91a7ff',
      400: '#748ffc',
      500: '#4c6ef5',
      600: '#3b5bdb',
      700: '#364fc7',
      800: '#2b44a8',
      900: '#1e3a8a',
      950: '#172554',
    },
  },
})

import router from './router'
import App from './App.vue'
import './style.scss'

const app = createApp(App)

app.use(createPinia())       // Pinia — lightweight client-side state (search/sport filters)
app.use(VueQueryPlugin)      // TanStack Query — server-state caching & background refetching
app.use(router)              // Vue Router — SPA routing (currently single home route)
app.use(PrimeVue, {
  theme: {
    preset: AppPreset,
    options: {
      // Dark mode is toggled by adding/removing the "dark" class on <html>.
      // See composables/useTheme.ts for the toggle logic.
      darkModeSelector: '.dark',
    },
  },
})

app.mount('#app')
