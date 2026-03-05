import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/vue'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import SearchBar from '../../src/components/common/SearchBar.vue'

function renderSearchBar(modelValue = '') {
  return render(SearchBar, {
    props: { modelValue },
    global: {
      plugins: [[PrimeVue, { theme: { preset: Aura } }]],
    },
  })
}

describe('SearchBar', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders an input with the correct placeholder', () => {
    renderSearchBar()
    expect(screen.getByPlaceholderText('Search leagues...')).toBeTruthy()
  })

  it('renders with the initial modelValue', () => {
    renderSearchBar('hello')
    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(input.value).toBe('hello')
  })

  it('does NOT emit immediately on input', async () => {
    const { emitted } = renderSearchBar()
    const input = screen.getByRole('textbox')
    await fireEvent.update(input, 'test')
    expect(emitted()['update:modelValue']).toBeUndefined()
  })

  it('emits update:modelValue after 300ms debounce', async () => {
    const { emitted } = renderSearchBar()
    const input = screen.getByRole('textbox')
    await fireEvent.update(input, 'premier')
    vi.advanceTimersByTime(300)
    expect(emitted()['update:modelValue']).toHaveLength(1)
    expect(emitted()['update:modelValue'][0]).toEqual(['premier'])
  })

  it('debounces rapid input, emitting only the final value', async () => {
    const { emitted } = renderSearchBar()
    const input = screen.getByRole('textbox')
    await fireEvent.update(input, 'a')
    vi.advanceTimersByTime(100)
    await fireEvent.update(input, 'ab')
    vi.advanceTimersByTime(100)
    await fireEvent.update(input, 'abc')
    vi.advanceTimersByTime(300)
    expect(emitted()['update:modelValue']).toHaveLength(1)
    expect(emitted()['update:modelValue'][0]).toEqual(['abc'])
  })

  it('syncs local value when modelValue prop changes externally', async () => {
    const { rerender } = renderSearchBar('initial')
    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(input.value).toBe('initial')
    await rerender({ modelValue: 'updated' })
    expect(input.value).toBe('updated')
  })

  it('clears immediately without debounce when clear button is clicked', async () => {
    const { emitted } = renderSearchBar('hello')
    const clearBtn = screen.getByRole('button', { name: 'Clear search' })
    await fireEvent.click(clearBtn)
    // Should emit immediately — no need to advance timers
    expect(emitted()['update:modelValue']).toHaveLength(1)
    expect(emitted()['update:modelValue'][0]).toEqual([''])
    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(input.value).toBe('')
  })
})
