import { describe, it, expect, beforeEach, vi } from 'vitest'

describe('useTheme', () => {
  beforeEach(() => {
    // Clean slate before each test
    localStorage.clear()
    document.documentElement.classList.remove('dark')
    vi.resetModules()
  })

  async function loadUseTheme() {
    const mod = await import('../../src/composables/useTheme')
    return mod.useTheme()
  }

  it('defaults to light mode when localStorage is empty', async () => {
    const { isDark } = await loadUseTheme()

    expect(isDark.value).toBe(false)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('initializes dark mode when localStorage has "dark"', async () => {
    localStorage.setItem('theme', 'dark')

    const { isDark } = await loadUseTheme()

    expect(isDark.value).toBe(true)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('toggleTheme switches from light to dark', async () => {
    const { isDark, toggleTheme } = await loadUseTheme()

    toggleTheme()

    expect(isDark.value).toBe(true)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(localStorage.getItem('theme')).toBe('dark')
  })

  it('toggleTheme switches from dark to light', async () => {
    localStorage.setItem('theme', 'dark')

    const { isDark, toggleTheme } = await loadUseTheme()
    expect(isDark.value).toBe(true)

    toggleTheme()

    expect(isDark.value).toBe(false)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(localStorage.getItem('theme')).toBe('light')
  })

  it('double toggle returns to original state', async () => {
    const { isDark, toggleTheme } = await loadUseTheme()

    toggleTheme()
    toggleTheme()

    expect(isDark.value).toBe(false)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(localStorage.getItem('theme')).toBe('light')
  })

  it('shares state across multiple calls', async () => {
    const mod = await import('../../src/composables/useTheme')
    const first = mod.useTheme()
    const second = mod.useTheme()

    first.toggleTheme()

    expect(second.isDark.value).toBe(true)
  })
})
