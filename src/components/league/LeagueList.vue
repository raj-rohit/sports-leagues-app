<!--
  LeagueList.vue — Infinite-scroll grid of league cards
  ======================================================
  Responsibilities:
    1. Filters the full league list by search query + selected sport.
    2. Implements client-side infinite scroll using IntersectionObserver:
       - Only `displayCount` leagues are rendered at a time.
       - When the invisible "sentinel" div scrolls into view, the next
         page of cards is added (PAGE_SIZE at a time).
    3. Handles loading / error / empty states with appropriate UI.
    4. Opens the SeasonBadgeModal when a card is clicked.
    5. Exposes `filteredLeagues` so the parent (HomePage) can show the count.
-->
<script setup lang="ts">
import { computed, onUnmounted, ref, useTemplateRef, watch } from 'vue'
import { useLeagues } from '../../composables/useLeagues'
import { useFilterStore } from '../../stores/filterStore'
import { PAGE_SIZE, SCROLL_ROOT_MARGIN, SKELETON_COUNT } from '../../constants/appConfig'
import type { League } from '../../types/league'
import EmptyState from '../common/EmptyState.vue'
import LeagueCard from './LeagueCard.vue'
import LeagueCardSkeleton from './LeagueCardSkeleton.vue'
import SeasonBadgeModal from './SeasonBadgeModal.vue'

const { data: leagues, isLoading, isError, error } = useLeagues()
const filterStore = useFilterStore()

// ── Filtering ──────────────────────────────────────────────────────────────
// Runs on every keystroke / sport change (cheap because it's purely in-memory)
const filteredLeagues = computed(() => {
  if (!leagues.value) return []

  const query = filterStore.searchQuery?.toLowerCase()
  const sport = filterStore.selectedSport

  return leagues.value.filter((league) => {
    const matchesSearch =
      !query ||
      league.strLeague.toLowerCase().includes(query) ||
      league.strLeagueAlternate?.toLowerCase().includes(query)

    const matchesSport = !sport || league.strSport === sport

    return matchesSearch && matchesSport
  })
})

// ── Infinite Scroll ────────────────────────────────────────────────────────
// We render only `displayCount` cards at a time and bump it when the user
// scrolls near the bottom (detected via IntersectionObserver on a sentinel).
const displayCount = ref(PAGE_SIZE)
const visibleLeagues = computed(() => filteredLeagues.value.slice(0, displayCount.value))
const hasMore = computed(() => displayCount.value < filteredLeagues.value.length)

// Reset to the first page whenever filters change and scroll to top
watch(
  () => [filterStore.searchQuery, filterStore.selectedSport],
  () => {
    displayCount.value = PAGE_SIZE
    window.scrollTo(0, 0)
    requestAnimationFrame(() => window.scrollTo(0, 0))
  },
)

// The sentinel is a 1px-tall invisible div placed after the last card.
// When it enters the viewport (plus rootMargin buffer), we load more cards.
const sentinel = useTemplateRef<HTMLElement>('sentinel')
let observer: IntersectionObserver | null = null

observer = new IntersectionObserver(
  (entries) => {
    if (entries[0]?.isIntersecting && hasMore.value) {
      displayCount.value += PAGE_SIZE
    }
  },
  { rootMargin: SCROLL_ROOT_MARGIN },
)

// Re-observe whenever the sentinel element mounts/unmounts (conditional rendering)
watch(sentinel, (el) => {
  observer?.disconnect()
  if (el) observer?.observe(el)
})

onUnmounted(() => {
  observer?.disconnect()
  observer = null
})

// ── Season Badge Modal ─────────────────────────────────────────────────────
const modalVisible = ref(false)
const selectedLeague = ref<League | null>(null)

/** Called when a LeagueCard is clicked — opens the badge modal */
function onLeagueSelect(league: League) {
  selectedLeague.value = league
  modalVisible.value = true
}

// Expose filteredLeagues so HomePage can display "Showing X of Y"
defineExpose({ filteredLeagues })
</script>

<template>
  <div class="league-list">
    <!-- Error state -->
    <EmptyState
      v-if="isError"
      icon="pi pi-exclamation-triangle"
      severity="error"
      :message="`Failed to load leagues: ${error?.message}`"
    />

    <!-- Loading state -->
    <div v-else-if="isLoading" class="league-list__grid">
      <LeagueCardSkeleton v-for="i in SKELETON_COUNT" :key="i" />
    </div>

    <!-- Empty state -->
    <EmptyState
      v-else-if="filteredLeagues.length === 0"
      icon="pi pi-search"
      title="No leagues found"
      message="Try broadening your search or changing the sport filter."
    />

    <!-- League grid -->
    <template v-else>
      <div class="league-list__grid">
        <LeagueCard
          v-for="league in visibleLeagues"
          :key="league.idLeague"
          :league="league"
          @select="onLeagueSelect"
        />
      </div>

      <div ref="sentinel" class="league-list__sentinel" />
    </template>

    <!-- Season Badge Modal -->
    <SeasonBadgeModal
      v-model:visible="modalVisible"
      :leagueId="selectedLeague?.idLeague ?? null"
      :leagueName="selectedLeague?.strLeague ?? ''"
    />
  </div>
</template>

<style scoped lang="scss">
.league-list {
  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.25rem;
  }

  &__sentinel {
    height: 1px;
  }
}
</style>
