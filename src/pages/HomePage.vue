<!--
  HomePage.vue — Main (and only) page of the app
  =================================================
  Orchestrates the full user-facing view:
    1. Sticky filter bar (search input + sport dropdown)
    2. "Showing X of Y leagues" result count
    3. Dashboard summary stat cards
    4. Sport distribution bar chart
    5. Infinite-scroll league card grid (wrapped in an ErrorBoundary)
-->
<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import Select from 'primevue/select'
import { useFilterStore } from '../stores/filterStore'
import { useRouteFilters } from '../composables/useRouteFilters'
import { useLeagues } from '../composables/useLeagues'
import SearchBar from '../components/common/SearchBar.vue'
import DashboardStats from '../components/dashboard/DashboardStats.vue'
import SportDistributionChart from '../components/dashboard/SportDistributionChart.vue'
import LeagueList from '../components/league/LeagueList.vue'
import ErrorBoundary from '../components/common/ErrorBoundary.vue'

const filterStore = useFilterStore()
const { data: leagues } = useLeagues()

// Sync filters ↔ URL query params (enables shareable links)
useRouteFilters()

// Template ref to access LeagueList's exposed filteredLeagues count
const leagueListRef = useTemplateRef<InstanceType<typeof LeagueList>>('leagueList')

// Build dropdown options from the unique sports found in the API response
const sportOptions = computed(() => {
  if (!leagues.value) return []
  const sports = [...new Set(leagues.value.map((l) => l.strSport))].sort()
  return [{ label: 'All Sports', value: '' }, ...sports.map((s) => ({ label: s, value: s }))]
})

// Counts displayed above the grid: "Showing 42 of 680 leagues"
const filteredCount = computed(() => leagueListRef.value?.filteredLeagues?.length ?? 0)
const totalCount = computed(() => leagues.value?.length ?? 0)
</script>

<template>
  <div class="home-page">
    <div class="home-page__hero">
      <h2 class="home-page__title">Explore the World of Sports</h2>
      <div class="home-page__filters">
        <SearchBar v-model="filterStore.searchQuery" />
        <Select
          v-model="filterStore.selectedSport"
          :options="sportOptions"
          optionLabel="label"
          optionValue="value"
          placeholder="All Sports"
          :focusOnHover="false"
          class="home-page__sport-dropdown"
        />
      </div>
    </div>
    <p v-if="totalCount > 0" class="home-page__result-count">
      Showing {{ filteredCount.toLocaleString() }} of {{ totalCount.toLocaleString() }} leagues
      <span v-if="filterStore.selectedSport" class="home-page__active-filter">
        in {{ filterStore.selectedSport }}
      </span>
    </p>

    <DashboardStats />

    <SportDistributionChart />

    <ErrorBoundary>
      <LeagueList ref="leagueList" />
    </ErrorBoundary>
  </div>
</template>

<style scoped lang="scss">
$header-height: 60px;
$content-max-width: 1200px;

.home-page {
  max-width: $content-max-width;
  margin: 0 auto;
  width: 100%;

  &__hero {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
    margin-bottom: 0.5rem;
    padding: 1rem 1.5rem;
    position: sticky;
    top: $header-height;
    z-index: 50;
    background: var(--p-surface-ground, var(--color-surface-ground));
    margin-left: -1.5rem;
    margin-right: -1.5rem;
    border-bottom: 1px solid var(--p-surface-border, var(--color-border));
  }

  &__title {
    margin: 0;
    font-size: 1.6rem;
    font-weight: 800;
    background: linear-gradient(135deg, var(--color-brand-dark), var(--color-brand-primary), var(--color-brand-purple));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    line-height: 1.3;
  }

  &__filters {
    display: flex;
    gap: 0.75rem;
    align-items: center;
  }

  &__sport-dropdown {
    min-width: 180px;
  }

  &__result-count {
    margin: 0 0 1rem 0;
    font-size: 0.85rem;
    color: var(--p-text-muted-color);
  }

  &__active-filter {
    font-weight: 600;
    color: var(--p-primary-color, var(--color-brand-primary));
  }
}

@media (max-width: 600px) {
  .home-page {
    &__hero {
      flex-direction: column;
      align-items: flex-start;
      margin-left: -1rem;
      margin-right: -1rem;
      padding: 0.75rem 1rem;
      top: calc(#{$header-height} + 0.5rem);
    }

    &__title {
      font-size: 1.25rem;
    }

    &__filters {
      width: 100%;
      flex-direction: column;
    }

    &__sport-dropdown {
      width: 100%;
      min-width: 0;
    }
  }
}
</style>
