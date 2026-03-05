// =============================================================================
// Vue Router Configuration
// Single-page app with one route. HomePage is lazy-loaded for code splitting.
// =============================================================================

import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      // Lazy-loaded — keeps the initial bundle small
      component: () => import('./pages/HomePage.vue'),
    },
  ],
})

export default router
