import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest'
import {
  getSportColor,
  getSportIcon,
  defaultSportIcon,
} from '../../src/constants/sportColors'

const cssVarValues: Record<string, string> = {
  '--color-sport-soccer': '#10b981',
  '--color-sport-basketball': '#f59e0b',
  '--color-sport-default': '#6b7280',
}

describe('sportColors', () => {
  describe('getSportColor', () => {
    const originalGetComputedStyle = window.getComputedStyle

    beforeAll(() => {
      window.getComputedStyle = vi.fn().mockReturnValue({
        getPropertyValue: (name: string) => cssVarValues[name] ?? '',
      }) as unknown as typeof window.getComputedStyle
    })

    afterAll(() => {
      window.getComputedStyle = originalGetComputedStyle
    })

    it('returns the mapped color for a known sport', () => {
      expect(getSportColor('Soccer')).toBe('#10b981')
      expect(getSportColor('Basketball')).toBe('#f59e0b')
    })

    it('returns the default color for an unknown sport', () => {
      expect(getSportColor('Quidditch')).toBe('#6b7280')
    })

    it('returns the default color for an empty string', () => {
      expect(getSportColor('')).toBe('#6b7280')
    })

    it('returns fallback color when a known sport CSS var is empty', () => {
      // Override mock so CSS vars return empty strings (simulating vars not loaded)
      window.getComputedStyle = vi.fn().mockReturnValue({
        getPropertyValue: () => '',
      }) as unknown as typeof window.getComputedStyle

      expect(getSportColor('Soccer')).toBe('#6b7280')
    })
  })

  describe('getSportIcon', () => {
    it('returns the mapped emoji for a known sport', () => {
      expect(getSportIcon('Soccer')).toBe('\u26BD')
    })

    it('returns defaultSportIcon for an unknown sport', () => {
      expect(getSportIcon('Quidditch')).toBe(defaultSportIcon)
    })

    it('returns defaultSportIcon for an empty string', () => {
      expect(getSportIcon('')).toBe(defaultSportIcon)
    })
  })
})
