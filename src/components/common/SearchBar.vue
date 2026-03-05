<!--
  SearchBar.vue — Debounced search input with clear button
  Implements v-model with a local buffer:
    - Typing updates the local value instantly (no lag for the user).
    - The parent's modelValue is only emitted after a 300ms debounce
      to avoid excessive filtering/re-renders on every keystroke.
    - Clearing fires immediately (no debounce) for a snappy feel.
-->
<script setup lang="ts">
import { ref, watch, onUnmounted } from 'vue'
import InputText from 'primevue/inputtext'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import { SEARCH_DEBOUNCE_MS } from '../../constants/appConfig'

const props = withDefaults(
  defineProps<{
    modelValue: string
    placeholder?: string
    ariaLabel?: string
  }>(),
  {
    placeholder: 'Search leagues...',
    ariaLabel: 'Search leagues by name',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

// Local copy of the input value — updates instantly on each keystroke
const localValue = ref(props.modelValue)
let debounceTimer: ReturnType<typeof setTimeout>

// Keep local value in sync if the parent resets it externally
watch(
  () => props.modelValue,
  (val) => {
    localValue.value = val
  },
)

/** Debounced input handler — waits before emitting to the parent */
function onInput(event: Event) {
  const value = (event.target as HTMLInputElement).value
  localValue.value = value
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    emit('update:modelValue', value)
  }, SEARCH_DEBOUNCE_MS)
}

/** Immediately clears the search (no debounce needed for clearing) */
function onClear() {
  localValue.value = ''
  clearTimeout(debounceTimer)
  emit('update:modelValue', '')
}

// Clean up any pending timer when the component is destroyed
onUnmounted(() => {
  clearTimeout(debounceTimer)
})
</script>

<template>
  <div class="search-bar">
    <IconField>
      <InputIcon class="pi pi-search" />
      <InputText
        :value="localValue"
        :placeholder="placeholder"
        :aria-label="ariaLabel"
        @input="onInput"
      />
      <button
        v-if="localValue"
        class="search-bar__clear"
        aria-label="Clear search"
        @click="onClear"
      >
        <i class="pi pi-times" />
      </button>
    </IconField>
  </div>
</template>

<style scoped lang="scss">
.search-bar {
  :deep(.p-inputtext) {
    width: 100%;
    padding-right: 2.5rem;
  }

  &__clear {
    position: absolute;
    right: 0.75rem;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    cursor: pointer;
    color: var(--p-text-muted-color);
    padding: 0.25rem;
    display: flex;
    align-items: center;

    &:hover {
      color: var(--p-text-color);
    }
  }
}
</style>
