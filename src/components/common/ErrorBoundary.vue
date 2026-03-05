<!--
  ErrorBoundary.vue — Catches runtime errors in child components
  Wraps any subtree (via the default slot) and shows a friendly error UI
  with a "Try again" button when something throws.
  Returning false from onErrorCaptured prevents the error from bubbling further.
-->
<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue'
import Button from 'primevue/button'

const error = ref<Error | null>(null)

// Vue lifecycle hook — catches errors thrown by any descendant component
onErrorCaptured((err: Error) => {
  error.value = err
  return false // stop propagation so the rest of the app stays intact
})

/** Clears the captured error so the child tree re-renders (retries) */
function retry() {
  error.value = null
}
</script>

<template>
  <div v-if="error" class="error-boundary">
    <div class="error-boundary__content">
      <i class="pi pi-exclamation-triangle error-boundary__icon" />
      <h3 class="error-boundary__title">Something went wrong</h3>
      <p class="error-boundary__message">{{ error.message }}</p>
      <Button label="Try again" icon="pi pi-refresh" @click="retry" />
    </div>
  </div>
  <slot v-else />
</template>

<style scoped lang="scss">
.error-boundary {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 3rem 1rem;

  &__content {
    text-align: center;
    max-width: 400px;
  }

  &__title {
    margin: 0 0 0.5rem 0;
    font-size: 1.25rem;
    color: var(--p-text-color);
  }

  &__message {
    margin: 0 0 1.5rem 0;
    color: var(--p-text-muted-color);
  }

  &__icon {
    font-size: 3rem;
    color: var(--p-red-500);
    margin-bottom: 1rem;
  }
}
</style>
