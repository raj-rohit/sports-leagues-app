<!--
  LeagueCard.vue — Individual league card in the grid
  Displays the sport tag (coloured by sport), league name, and alternate name.
  Clicking the card opens the SeasonBadgeModal (event emitted to parent).
  The left border colour matches the sport for quick visual grouping.
-->
<script setup lang="ts">
import { computed } from 'vue'
import Card from 'primevue/card'
import Tag from 'primevue/tag'
import type { League } from '../../types/league'
import { getSportColor, getSportIcon } from '../../constants/sportColors'

const props = defineProps<{
  league: League
}>()

const emit = defineEmits<{
  select: [league: League]
}>()

// Resolve the sport's theme colour — used for the left border and tag background
const sportColor = computed(() => getSportColor(props.league.strSport))
const tagStyle = computed(() => ({ backgroundColor: sportColor.value, color: 'var(--color-white)' }))
</script>

<template>
  <Card
    class="league-card"
    tabindex="0"
    role="button"
    :aria-label="league.strLeague"
    @click="emit('select', league)"
    @keydown.enter.space.prevent="emit('select', league)"
  >
    <template #content>
      <Tag
        :style="tagStyle"
        class="league-card__tag"
      >
        <span class="league-card__tag-icon">{{ getSportIcon(league.strSport) }}</span>
        {{ league.strSport }}
      </Tag>
      <h3 class="league-card__name">{{ league.strLeague }}</h3>
      <p v-if="league.strLeagueAlternate" class="league-card__alternate">
        {{ league.strLeagueAlternate }}
      </p>
      <p v-else class="league-card__alternate league-card__alternate--empty">No alternate name</p>
    </template>
  </Card>
</template>

<style scoped lang="scss">
@use '../../styles/mixins' as *;

.league-card {
  cursor: pointer;
  border-left: 3px solid v-bind(sportColor);
  @include card-hover(3px, (0 8px 24px var(--color-shadow-heavy), 0 0 0 1px var(--color-shadow-primary-subtle)));

  &__tag {
    margin-bottom: 0.75rem;
    font-size: 0.75rem;
    font-weight: 500;

    &-icon {
      font-size: 0.85rem;
      margin-right: 0.25rem;
    }
  }

  &__name {
    margin: 0 0 0.25rem 0;
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--p-text-color);
    line-height: 1.3;
  }

  &__alternate {
    margin: 0;
    font-size: 0.875rem;
    color: var(--p-text-muted-color);

    &--empty {
      font-style: italic;
      opacity: 0.5;
    }
  }
}
</style>
