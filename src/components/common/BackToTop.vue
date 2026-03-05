<!--
  BackToTop.vue — Floating "scroll to top" button
  Appears in the bottom-right corner after the user scrolls past a threshold.
  Uses a Vue <Transition> for a smooth fade-in / slide-up animation.
-->
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { BACK_TO_TOP_VISIBLE_OFFSET } from '../../constants/appConfig'

/** Whether the button is visible (user scrolled past threshold) */
const visible = ref(false)

function onScroll() {
  visible.value = window.scrollY > BACK_TO_TOP_VISIBLE_OFFSET
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// passive: true tells the browser we won't call preventDefault, improving scroll perf
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <Transition name="back-to-top">
    <button
      v-if="visible"
      class="back-to-top"
      aria-label="Back to top"
      @click="scrollToTop"
    >
      <i class="pi pi-arrow-up" />
    </button>
  </Transition>
</template>

<style scoped lang="scss">
.back-to-top {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 90;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--p-surface-border, var(--color-border));
  background: var(--p-surface-card, var(--color-white));
  color: var(--p-text-color);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px var(--color-shadow, rgba(0, 0, 0, 0.08));
  transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;

  .pi {
    font-size: 1rem;
  }

  &:hover {
    background: var(--p-primary-color, var(--color-brand-primary));
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 6px 16px var(--color-shadow-primary, rgba(37, 99, 235, 0.2));
  }

  &:active {
    transform: translateY(0);
  }
}

.back-to-top-enter-active,
.back-to-top-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.back-to-top-enter-from,
.back-to-top-leave-to {
  opacity: 0;
  transform: translateY(16px);
}
</style>
