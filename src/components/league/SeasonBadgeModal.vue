<!--
  SeasonBadgeModal.vue — Dialog that shows a league's season badge image
  ======================================================================
  Opens when the user clicks a LeagueCard. Fetches the most recent season
  badge from the API (via useSeasonBadge) and displays:
    - A skeleton placeholder while the API + image load
    - The badge image + season label once ready
    - An empty/error state if no badge exists or the fetch fails

  The image is rendered (but hidden via CSS) alongside the skeleton so it
  begins loading immediately — once the <img> fires @load, the skeleton
  is swapped out for the real image with no visible flash.
-->
<script setup lang="ts">
import { ref, toRef, watch, computed } from 'vue'
import Dialog from 'primevue/dialog'
import Skeleton from 'primevue/skeleton'
import { useSeasonBadge } from '../../composables/useSeasonBadge'
import EmptyState from '../common/EmptyState.vue'

const props = defineProps<{
  leagueId: string | null   // null until a league is selected
  leagueName: string         // shown as the dialog header
  visible: boolean           // v-model:visible from parent
}>()

const emit = defineEmits<{
  'update:visible': [value: boolean]
}>()

// Convert prop to ref so TanStack Query can watch for changes
const leagueIdRef = toRef(() => props.leagueId)
const { data, isLoading, isError } = useSeasonBadge(leagueIdRef)

// Track whether the badge <img> has finished loading or errored
const imgLoaded = ref(false)
const imgError = ref(false)

// Reset image state when switching to a different league
watch(leagueIdRef, () => {
  imgLoaded.value = false
  imgError.value = false
})

// Show the skeleton while: API is loading OR image hasn't finished loading yet
const showSkeleton = computed(() => {
  if (isLoading.value) return true
  if (!data.value || !data.value.strBadge || imgError.value) return false
  return !imgLoaded.value
})

function onImgLoad() {
  imgLoaded.value = true
}

function onImgError() {
  imgError.value = true
}

const dialogStyle = { width: '450px', maxWidth: '90vw' }
</script>

<template>
  <Dialog
    :visible="visible"
    :header="leagueName"
    modal
    dismissableMask
    :style="dialogStyle"
    @update:visible="emit('update:visible', false)"
  >
    <div class="season-badge">
      <template v-if="showSkeleton">
        <Skeleton width="200px" height="200px" borderRadius="12px" class="season-badge__badge-skeleton" />
        <Skeleton width="120px" height="1rem" class="season-badge__season-skeleton" />
      </template>

      <!-- Rendered while skeleton shows so the image starts loading immediately;
           hidden via CSS until imgLoaded, then revealed without a flash -->
      <template v-if="data?.strBadge && !imgError">
        <img
          :src="data.strBadge"
          :alt="`${leagueName} season badge`"
          class="season-badge__image"
          :class="{ 'season-badge__image--loading': showSkeleton }"
          @load="onImgLoad"
          @error="onImgError"
        />
        <p v-if="data.strSeason && !showSkeleton" class="season-badge__season-text">Season {{ data.strSeason }}</p>
      </template>

      <EmptyState
        v-if="isError"
        icon="pi pi-exclamation-triangle"
        severity="error"
        message="Failed to load badge"
        class="season-badge__empty"
      />

      <EmptyState
        v-else-if="!showSkeleton && (!data?.strBadge || imgError)"
        icon="pi pi-image"
        message="No badge available for this league"
        class="season-badge__empty"
      />
    </div>
  </Dialog>
</template>

<style scoped lang="scss">
.season-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem 0;
  min-height: 260px;

  &__badge-skeleton {
    margin-bottom: 1rem;
  }

  &__season-skeleton {
    margin-top: 0.5rem;
  }

  &__image {
    width: 200px;
    height: 200px;
    object-fit: contain;
    border-radius: 12px;
    margin-bottom: 1rem;

    &--loading {
      display: none;
    }
  }

  &__season-text {
    margin: 0.5rem 0 0;
    font-size: 0.9rem;
    color: var(--p-text-muted-color);
    font-weight: 500;
  }

  &__empty {
    height: 220px;
    padding: 0;
  }
}
</style>
