<!--
  DashboardStats.vue — Summary stat cards at the top of the page
  Renders two cards:
    1. Total Leagues — overall count from the API
    2. Sports — number of distinct sport categories
  Shows skeleton placeholders while the leagues query is loading.
-->
<script setup lang="ts">
import { computed } from 'vue'
import Card from 'primevue/card'
import Skeleton from 'primevue/skeleton'
import { useLeagues } from '../../composables/useLeagues'
import { useSportCounts } from '../../composables/useSportCounts'

const { isLoading } = useLeagues()
const { totalLeagues, totalSports } = useSportCounts()

// Each stat card is data-driven — easy to add more cards in the future
const stats = computed(() => [
  { key: 'leagues', emoji: '\u{1F3DF}\uFE0F', value: totalLeagues.value, label: 'Total Leagues', modifier: 'leagues' },
  { key: 'sports', emoji: '\u{1F3C5}', value: totalSports.value, label: 'Sports', modifier: 'sports' },
])
</script>

<template>
  <div class="dashboard-stats">
    <Card
      v-for="stat in stats"
      :key="stat.key"
      class="dashboard-stats__card"
      :class="`dashboard-stats__card--${stat.modifier}`"
    >
      <template #content>
        <template v-if="isLoading">
          <Skeleton width="60px" height="1.75rem" />
          <Skeleton width="80px" height="0.85rem" class="dashboard-stats__label--skeleton" />
        </template>
        <template v-else>
          <div class="dashboard-stats__row">
            <span class="dashboard-stats__emoji">{{ stat.emoji }}</span>
            <div>
              <div class="dashboard-stats__value">{{ stat.value.toLocaleString() }}</div>
              <div class="dashboard-stats__label">{{ stat.label }}</div>
            </div>
          </div>
        </template>
      </template>
    </Card>

  </div>
</template>

<style scoped lang="scss">
@use '../../styles/mixins' as *;

.dashboard-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;

  &__card {
    border-top: 3px solid transparent;
    @include card-hover;

    :deep(.p-card-body) {
      padding: 1rem;
    }

    :deep(.p-card-content) {
      padding: 0;
    }

    &--leagues {
      border-top-color: var(--color-brand-primary);
    }

    &--sports {
      border-top-color: var(--color-brand-emerald);
    }
  }

  &__row {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  &__emoji {
    font-size: 1.75rem;
    line-height: 1;
  }

  &__value {
    font-size: 1.75rem;
    font-weight: 700;
    color: var(--p-primary-color, var(--color-brand-primary));
    line-height: 1.2;
  }

  &__label {
    font-size: 0.85rem;
    color: var(--p-text-muted-color);
    margin-top: 0.15rem;
    font-weight: 500;

    &--skeleton {
      margin-top: 0.5rem;
    }
  }
}
</style>
