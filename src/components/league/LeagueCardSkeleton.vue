<!--
  LeagueCardSkeleton.vue — Loading placeholder card
  Mimics the shape of a real LeagueCard (tag + title + subtitle)
  using PrimeVue Skeleton components. Shown during initial data fetch.
-->
<script setup lang="ts">
import Card from 'primevue/card'
import Skeleton from 'primevue/skeleton'
</script>

<template>
  <Card class="league-card-skeleton">
    <template #content>
      <Skeleton width="80px" height="24px" borderRadius="12px" class="league-card-skeleton__tag" />
      <Skeleton width="75%" height="1.25rem" class="league-card-skeleton__title" />
      <Skeleton width="50%" height="1rem" class="league-card-skeleton__subtitle" />
    </template>
  </Card>
</template>

<style scoped lang="scss">
.league-card-skeleton {
  &__tag {
    margin-bottom: 0.75rem;
  }

  &__title {
    margin-bottom: 0.5rem;
  }

  &__subtitle {
    margin: 0;
  }
}
</style>
