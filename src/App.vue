<!--
  App.vue — Root layout component
  ================================
  Defines the overall page shell:
    - Sticky header with logo, brand text, and dark-mode toggle
    - Desktop sidebar (visible on screens wider than 1024px)
    - Mobile slide-out drawer (replaces sidebar on smaller screens)
    - Main content area (<RouterView /> renders the active page)
    - Back-to-top floating button
    - Footer with branding and copyright
-->
<script setup lang="ts">
import { ref } from 'vue'
import Button from 'primevue/button'
import Drawer from 'primevue/drawer'
import SportSidebar from './components/layout/SportSidebar.vue'
import BackToTop from './components/common/BackToTop.vue'
import { useTheme } from './composables/useTheme'
import logoUrl from './assets/logo.svg'

/** Controls the mobile sidebar drawer open/close state */
const drawerVisible = ref(false)
const { isDark, toggleTheme } = useTheme()
</script>

<template>
  <div class="app">
    <!-- Header -->
    <header class="app__header">
      <Button
        icon="pi pi-bars"
        text
        rounded
        class="app__menu-toggle"
        aria-label="Toggle menu"
        @click="drawerVisible = true"
      />
      <div class="app__brand">
        <img :src="logoUrl" alt="Sports Leagues logo" class="app__logo" />
        <div class="app__brand-text">
          <h1 class="app__title">Sports Leagues</h1>
          <span class="app__tagline">Track. Compare. Compete.</span>
        </div>
      </div>
      <Button
        :icon="isDark ? 'pi pi-sun' : 'pi pi-moon'"
        text
        rounded
        class="app__theme-toggle"
        :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        @click="toggleTheme"
      />
    </header>

    <div class="app__body">
      <!-- Desktop sidebar -->
      <aside class="app__sidebar">
        <SportSidebar />
      </aside>

      <!-- Mobile drawer -->
      <Drawer
        v-model:visible="drawerVisible"
        :showCloseIcon="true"
        class="app__drawer"
      >
        <template #header>
          <h2 class="app__drawer-title">Sports</h2>
        </template>
        <SportSidebar @click="drawerVisible = false" />
      </Drawer>

      <!-- Main content -->
      <main class="app__main">
        <RouterView />
      </main>
    </div>

    <BackToTop />

    <!-- Footer -->
    <footer class="app__footer">
      <div class="app__footer-inner">
        <div class="app__footer-brand">
          <img :src="logoUrl" alt="Sports Leagues logo" class="app__footer-logo" />
          <span class="app__footer-name">Sports Leagues</span>
        </div>
        <p class="app__footer-copy">&copy; {{ new Date().getFullYear() }} Sports Leagues. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<style scoped lang="scss">
// Layout dimensions — keep in sync with appConfig.ts constants
$header-height: 60px;
$sidebar-width: 260px;
$content-max-width: 1200px;
$mobile-breakpoint: 1024px;

.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;

  &__header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.65rem 1.5rem;
    background: linear-gradient(135deg, #0f172a 0%, #1e3a5f 40%, #2563eb 100%);
    border-bottom: none;
    position: sticky;
    top: 0;
    z-index: 100;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25), 0 0 40px rgba(37, 99, 235, 0.15);

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, #f59e0b, #ef4444, #7c3aed, #2563eb, #10b981);
    }
  }

  &__brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex: 1;
  }

  &__logo {
    width: 40px;
    height: 40px;
    filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.3));
    transition: transform 0.3s ease;

    &:hover {
      transform: scale(1.1) rotate(-3deg);
    }
  }

  &__brand-text {
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  &__title {
    margin: 0;
    font-size: 1.3rem;
    font-weight: 800;
    color: white;
    letter-spacing: 0.02em;
    line-height: 1.2;
  }

  &__tagline {
    font-size: 0.7rem;
    color: rgba(255, 255, 255, 0.6);
    letter-spacing: 0.15em;
    text-transform: uppercase;
    font-weight: 500;
  }

  &__header :deep(.app__theme-toggle.p-button) {
    color: rgba(255, 255, 255, 0.8);
    flex-shrink: 0;
    border: 1px solid rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(4px);
    transition: all 0.2s ease;

    &:not(:disabled):hover {
      background: rgba(255, 255, 255, 0.15);
      color: white;
      border-color: rgba(255, 255, 255, 0.3);
    }
  }

  &__header :deep(.app__menu-toggle.p-button) {
    display: none;
    color: white;
  }

  &__body {
    display: flex;
    flex: 1;
  }

  &__sidebar {
    width: $sidebar-width;
    flex-shrink: 0;
    background-color: var(--p-surface-card, var(--color-white));
    border-right: 1px solid var(--p-surface-border, var(--color-border));
    position: sticky;
    top: $header-height;
    height: calc(100vh - #{$header-height});
    overflow-y: auto;
  }

  &__main {
    flex: 1;
    min-width: 0;
    padding: 1.5rem;
  }

  &__drawer-title {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 700;
  }

  &__footer {
    background: linear-gradient(135deg, #0f172a 0%, #1e3a5f 40%, #2563eb 100%);
    padding: 1.5rem 2rem;
    position: relative;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, #10b981, #2563eb, #7c3aed, #ef4444, #f59e0b);
    }
  }

  &__footer-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: $content-max-width;
    margin: 0 auto;
  }

  &__footer-brand {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  &__footer-logo {
    width: 24px;
    height: 24px;
    opacity: 0.8;
  }

  &__footer-name {
    font-size: 0.85rem;
    font-weight: 700;
    color: rgba(255, 255, 255, 0.85);
    letter-spacing: 0.02em;
  }

  &__footer-copy {
    margin: 0;
    font-size: 0.75rem;
    color: rgba(255, 255, 255, 0.5);
  }
}

@media (max-width: $mobile-breakpoint) {
  .app {
    &__sidebar {
      display: none;
    }

    &__header :deep(.app__menu-toggle.p-button) {
      display: inline-flex;
    }

    &__main {
      padding: 1rem;
    }

    &__footer {
      padding: 1.25rem 1rem;
    }

    &__footer-inner {
      flex-direction: column;
      gap: 0.5rem;
      text-align: center;
    }
  }
}
</style>
