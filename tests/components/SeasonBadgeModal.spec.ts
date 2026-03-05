import { describe, it, expect } from 'vitest'
import { render, screen, waitFor, fireEvent } from '@testing-library/vue'
import { VueQueryPlugin, QueryClient } from '@tanstack/vue-query'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import SeasonBadgeModal from '../../src/components/league/SeasonBadgeModal.vue'

function renderModal(props: { leagueId: string | null; leagueName: string; visible: boolean }) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  })

  return render(SeasonBadgeModal, {
    props,
    global: {
      plugins: [
        [VueQueryPlugin, { queryClient }],
        [PrimeVue, { theme: { preset: Aura } }],
      ],
    },
  })
}

describe('SeasonBadgeModal', () => {
  it('does not render content when not visible', () => {
    renderModal({
      leagueId: null,
      leagueName: 'Test League',
      visible: false,
    })

    expect(screen.queryByText('Test League')).toBeNull()
  })

  it('shows league name in dialog header when visible', async () => {
    renderModal({
      leagueId: '4328',
      leagueName: 'English Premier League',
      visible: true,
    })

    await waitFor(() => {
      expect(screen.getByText('English Premier League')).toBeTruthy()
    })
  })

  it('shows season badge image after loading', async () => {
    renderModal({
      leagueId: '4328',
      leagueName: 'English Premier League',
      visible: true,
    })

    await waitFor(() => {
      const img = screen.getByAltText('English Premier League season badge')
      expect(img).toBeTruthy()
      expect((img as HTMLImageElement).src).toContain('test.png')
    })
  })

  it('shows season text after loading', async () => {
    renderModal({
      leagueId: '4328',
      leagueName: 'English Premier League',
      visible: true,
    })

    await waitFor(() => {
      expect(screen.getByAltText('English Premier League season badge')).toBeTruthy()
    })

    // Fire the image load event so showSkeleton becomes false and season text renders
    const img = screen.getByAltText('English Premier League season badge')
    await fireEvent.load(img)

    await waitFor(() => {
      expect(screen.getByText('Season 2023-2024')).toBeTruthy()
    })
  })

  it('shows empty state when badge is null', async () => {
    renderModal({
      leagueId: '4387',
      leagueName: 'NBA',
      visible: true,
    })

    await waitFor(() => {
      expect(screen.getByText('No badge available for this league')).toBeTruthy()
    })

    expect(screen.queryByAltText('NBA season badge')).toBeNull()
  })

  it('shows empty state when seasons data is null', async () => {
    renderModal({
      leagueId: '4424',
      leagueName: 'Indian Super League',
      visible: true,
    })

    await waitFor(() => {
      expect(screen.getByText('No badge available for this league')).toBeTruthy()
    })
  })

  it('shows fallback when image fails to load', async () => {
    renderModal({
      leagueId: '4328',
      leagueName: 'English Premier League',
      visible: true,
    })

    await waitFor(() => {
      expect(screen.getByAltText('English Premier League season badge')).toBeTruthy()
    })

    const img = screen.getByAltText('English Premier League season badge')
    await fireEvent.error(img)

    await waitFor(() => {
      expect(screen.getByText('No badge available for this league')).toBeTruthy()
    })
  })

  it('emits update:visible when dialog is closed', async () => {
    const { emitted } = renderModal({
      leagueId: '4328',
      leagueName: 'English Premier League',
      visible: true,
    })

    await waitFor(() => {
      expect(screen.getByText('English Premier League')).toBeTruthy()
    })

    const closeButton = document.querySelector('.p-dialog-close-button') as HTMLElement
    if (closeButton) {
      await fireEvent.click(closeButton)
      expect(emitted()['update:visible']).toBeTruthy()
      expect(emitted()['update:visible'][0]).toEqual([false])
    }
  })

  it('shows error state when API fails', async () => {
    const { server } = await import('../setup')
    const { errorHandlers } = await import('../mocks/handlers')
    server.use(...errorHandlers)

    renderModal({
      leagueId: '4328',
      leagueName: 'English Premier League',
      visible: true,
    })

    await waitFor(() => {
      expect(screen.getByText('Failed to load badge')).toBeTruthy()
    })
  })
})
