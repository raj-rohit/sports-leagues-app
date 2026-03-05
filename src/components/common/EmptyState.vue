<!--
  EmptyState.vue — Reusable placeholder for "nothing to show" scenarios
  Used when:
    - No leagues match the current filters (icon: pi-search)
    - An API call fails (icon: pi-exclamation-triangle, severity: error)
    - No badge is available for a league (icon: pi-image)
  Accepts a default slot for additional content (e.g. a retry button).
-->
<script setup lang="ts">
defineProps<{
  icon: string        // PrimeIcons class, e.g. "pi pi-search"
  title?: string      // Optional heading above the message
  message: string     // Descriptive text shown to the user
  severity?: 'error' | 'info'  // 'error' renders the icon in red
}>()
</script>

<template>
  <div class="empty-state">
    <i class="empty-state__icon" :class="[icon, { 'empty-state__icon--error': severity === 'error' }]" />
    <h3 v-if="title" class="empty-state__title">{{ title }}</h3>
    <p class="empty-state__message">{{ message }}</p>
    <slot />
  </div>
</template>

<style scoped lang="scss">
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 1rem;
  text-align: center;

  &__icon {
    font-size: 3rem;
    color: var(--p-text-muted-color);
    margin-bottom: 1rem;
    opacity: 0.4;

    &--error {
      color: var(--p-red-500);
      opacity: 1;
    }
  }

  &__title {
    margin: 0 0 0.5rem 0;
    color: var(--p-text-color);
  }

  &__message {
    margin: 0;
    color: var(--p-text-muted-color);
  }
}
</style>
