<!--
  SportDistributionChart.vue — Interactive bar chart showing league counts per sport
  ==================================================================================
  Features:
    - Displays the top 12 sports ranked by number of leagues (logarithmic Y axis).
    - Bars are coloured by sport; unselected bars dim when a filter is active.
    - Clicking a bar toggles the sport filter (same as the sidebar).
    - Collapsible via the header toggle.
    - Reacts to dark/light theme changes by re-reading CSS colour variables.
    - Shows an animated skeleton while data is loading.
-->
<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue'
import Chart from 'primevue/chart'
import { useLeagues } from '../../composables/useLeagues'
import { useSportCounts } from '../../composables/useSportCounts'
import { useFilterStore } from '../../stores/filterStore'
import { useTheme } from '../../composables/useTheme'
import { getCSSVar, getSportColor } from '../../constants/sportColors'
import { CHART_TOP_SPORTS } from '../../constants/appConfig'

const { isLoading } = useLeagues()
const { sortedSportCounts } = useSportCounts()
const filterStore = useFilterStore()
const { isDark } = useTheme()

/** Whether the chart section is collapsed */
const collapsed = ref(false)
const chartBodyRef = useTemplateRef<HTMLDivElement>('chartBody')

// Take only the top N sports for the chart (avoids clutter)
const sportLabels = computed(() =>
  sortedSportCounts.value
    .slice(0, CHART_TOP_SPORTS)
    .map(({ sport, count }) => [sport, count] as [string, number]),
)

// ── Chart.js data object ───────────────────────────────────────────────────
const chartData = computed(() => {
  if (!sportLabels.value.length) return null

  const labels = sportLabels.value.map(([sport]) => sport)
  const data   = sportLabels.value.map(([, n]) => n)
  const active = filterStore.selectedSport

  // Append hex alpha to sport colours: dim inactive bars, highlight active
  const colors = labels.map((s) => {
    const base = getSportColor(s)
    if (active && s !== active) return base + '40' // ~25% opacity (dimmed)
    return base + 'bf' // ~75% opacity (normal)
  })

  return {
    labels,
    datasets: [
      {
        label: 'Leagues',
        data,
        backgroundColor: colors,
        borderWidth: 0,
        borderRadius: { topLeft: 6, topRight: 6, bottomLeft: 0, bottomRight: 0 },
        borderSkipped: false,
      },
    ],
  }
})

// ── Bar click handler ──────────────────────────────────────────────────────
/** Clicking a bar toggles the sport filter on/off */
function onBarClick(_event: unknown, elements: { index: number }[]) {
  if (!elements.length) return
  const sport = sportLabels.value[elements[0]!.index]?.[0]
  if (!sport) return
  filterStore.selectedSport = filterStore.selectedSport === sport ? '' : sport
}

// ── Chart.js options ───────────────────────────────────────────────────────
const chartOptions = computed(() => {
  // Reading isDark.value forces this computed to re-evaluate on theme toggle,
  // which re-reads CSS vars so chart colours update without a page refresh.
  void isDark.value
  const tickColor = getCSSVar('--color-chart-tick')
  const gridColor = getCSSVar('--color-chart-grid')

  return {
    responsive: true,
    maintainAspectRatio: false,
    onClick: onBarClick,
    // Show pointer cursor when hovering over a clickable bar
    onHover: (_event: unknown, elements: unknown[]) => {
      const canvas = chartBodyRef.value?.querySelector('canvas')
      if (canvas) canvas.style.cursor = elements.length ? 'pointer' : 'default'
    },
    plugins: {
      legend: { display: false },       // Legend is unnecessary — one dataset
      tooltip: {
        callbacks: {
          label: (ctx: { parsed: { y: number } }) => ` ${ctx.parsed.y} leagues`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: { font: { size: 12 }, color: tickColor },
      },
      y: {
        // Logarithmic scale because Soccer dwarfs smaller sports
        type: 'logarithmic' as const,
        grid: { color: gridColor },
        border: { display: false },
        ticks: {
          font: { size: 11 },
          color: tickColor,
          // Only show tick labels at powers of 10 (1, 10, 100, …)
          callback: (value: number) => Number.isInteger(Math.log10(value)) ? value : '',
        },
      },
    },
  }
})
</script>

<template>
  <div class="sport-chart">
    <button class="sport-chart__header" @click="collapsed = !collapsed">
      <div class="sport-chart__header-text">
        <h3 class="sport-chart__title">Sport Analytics</h3>
        <p class="sport-chart__subtitle">
          Top {{ CHART_TOP_SPORTS }} sports by number of leagues
          <span v-if="filterStore.selectedSport" class="sport-chart__active-hint">
            — click again to clear filter
          </span>
        </p>
      </div>
      <i class="pi" :class="collapsed ? 'pi-chevron-down' : 'pi-chevron-up'" />
    </button>

    <template v-if="!collapsed">
      <div v-if="isLoading" class="sport-chart__skeleton">
        <div v-for="i in CHART_TOP_SPORTS" :key="i" class="sport-chart__skeleton-bar" :style="{ height: `${90 - i * 5}%` }" />
      </div>

      <div v-else-if="chartData" ref="chartBody" class="sport-chart__body">
        <Chart type="bar" :data="chartData" :options="chartOptions" />
      </div>
    </template>
  </div>
</template>

<style scoped lang="scss">
.sport-chart {
  background: var(--p-surface-card);
  border: 1px solid var(--p-surface-border);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1.75rem;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    text-align: left;

    .pi {
      font-size: 0.85rem;
      color: var(--p-text-muted-color);
      flex-shrink: 0;
    }
  }

  &__header-text {
    flex: 1;
  }

  &__title {
    margin: 0 0 0.2rem 0;
    font-size: 1rem;
    font-weight: 700;
    color: var(--p-text-color);
  }

  &__subtitle {
    margin: 0;
    font-size: 0.8rem;
    color: var(--p-text-muted-color);
  }

  &__active-hint {
    font-style: italic;
  }

  &__body {
    height: 150px;
    margin-top: 1rem;
  }

  &__skeleton {
    height: 150px;
    margin-top: 1rem;
    display: flex;
    align-items: flex-end;
    gap: 0.5rem;
  }

  &__skeleton-bar {
    flex: 1;
    border-radius: 6px 6px 0 0;
    background: var(--p-surface-border);
    animation: pulse 1.4s ease-in-out infinite alternate;

    &:nth-child(odd)  { animation-delay: 0.2s; }
    &:nth-child(even) { animation-delay: 0.5s; }
  }
}

@keyframes pulse {
  from { opacity: 0.4; }
  to   { opacity: 0.9; }
}
</style>
