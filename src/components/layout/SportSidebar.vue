<!--
  SportSidebar.vue — Sidebar navigation for filtering leagues by sport
  Renders a scrollable list of all sports (sorted by league count, descending).
  The "All" option at the top clears the sport filter.
  Each item shows an emoji icon, sport name, and a badge with the league count.
  Used in both the desktop sidebar and the mobile drawer (same component, two hosts).
-->
<script setup lang="ts">
import { computed } from 'vue'
import Badge from 'primevue/badge'
import { useSportCounts } from '../../composables/useSportCounts'
import { useFilterStore } from '../../stores/filterStore'
import { getSportIcon } from '../../constants/sportColors'

const { sortedSportCounts, totalLeagues } = useSportCounts()
const filterStore = useFilterStore()

// Build the sidebar items: "All" first, then each sport sorted by count
const sidebarItems = computed(() => {
  const sportItems = sortedSportCounts.value.map(({ sport, count }) => ({
    id: sport, label: sport, icon: getSportIcon(sport), count, value: sport,
  }))
  return [
    { id: 'all', label: 'All', icon: '', count: totalLeagues.value, value: '' },
    ...sportItems,
  ]
})

/** Sets the global sport filter (empty string = "All") */
function selectSport(sport: string) {
  filterStore.selectedSport = sport
}
</script>

<template>
  <nav class="sport-sidebar" aria-label="Filter by sport">
    <div class="sport-sidebar__header">
      <h2 class="sport-sidebar__title">Sports</h2>
    </div>

    <ul class="sport-sidebar__list" role="listbox" :aria-activedescendant="filterStore.selectedSport || 'all'">
      <li
        v-for="item in sidebarItems"
        :id="item.id"
        :key="item.id"
        role="option"
        tabindex="0"
        class="sport-sidebar__item"
        :class="{ 'sport-sidebar__item--active': filterStore.selectedSport === item.value }"
        :aria-selected="filterStore.selectedSport === item.value"
        @click="selectSport(item.value)"
        @keydown.enter.space.prevent="selectSport(item.value)"
      >
        <span v-if="item.icon" class="sport-sidebar__icon">{{ item.icon }}</span>
        <span v-else class="sport-sidebar__dot" style="background-color: var(--p-primary-color)" />
        <span class="sport-sidebar__name">{{ item.label }}</span>
        <Badge :value="item.count" severity="secondary" class="sport-sidebar__count" />
      </li>
    </ul>
  </nav>
</template>

<style scoped lang="scss">
.sport-sidebar {
  height: 100%;
  overflow-y: auto;
  padding: 1rem 0;

  &__header {
    padding: 0 1.25rem 0.75rem;
    border-bottom: 1px solid var(--p-surface-border, var(--color-border));
    margin-bottom: 0.5rem;
  }

  &__title {
    margin: 0;
    font-size: 0.85rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--p-text-muted-color);
  }

  &__list {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.6rem 1.25rem;
    cursor: pointer;
    transition: background-color 0.15s ease, border-left 0.15s ease;
    border-left: 3px solid transparent;
    font-size: 0.9rem;
    color: var(--p-text-color);

    &:hover {
      background-color: var(--p-surface-hover, var(--color-bg-hover));
    }

    &--active {
      background-color: var(--color-bg-active);
      border-left-color: var(--color-brand-primary);
      font-weight: 600;
    }
  }

  &__icon {
    font-size: 1.15rem;
    line-height: 1;
    flex-shrink: 0;
    font-family: 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif;
  }

  &__dot {
    width: 1rem;
    height: 1rem;
    border-radius: 50%;
    flex-shrink: 0;
  }

  &__name {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__count {
    flex-shrink: 0;
    font-size: 0.75rem;
  }
}
</style>
