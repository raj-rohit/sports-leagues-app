import { describe, it, expect } from 'vitest'
import { render, screen, waitFor, fireEvent } from '@testing-library/vue'
import { createPinia } from 'pinia'
import { VueQueryPlugin, QueryClient } from '@tanstack/vue-query'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import LeagueList from '../../src/components/league/LeagueList.vue'
import { useFilterStore } from '../../src/stores/filterStore'


function renderLeagueList() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  })

  const pinia = createPinia()

  return {
    ...render(LeagueList, {
      global: {
        plugins: [pinia, [VueQueryPlugin, { queryClient }], [PrimeVue, { theme: { preset: Aura } }]],
      },
    }),
    pinia,
    queryClient,
  }
}

describe('LeagueList', () => {
  it('renders loading skeletons initially', () => {
    renderLeagueList()
    const skeletons = document.querySelectorAll('.league-card-skeleton')
    expect(skeletons.length).toBeGreaterThan(0)
  })

  it('renders leagues after loading', async () => {
    renderLeagueList()

    await waitFor(() => {
      expect(screen.getByText('English Premier League')).toBeTruthy()
    })

    expect(screen.getByText('NBA')).toBeTruthy()
    expect(screen.getByText('Formula 1')).toBeTruthy()
  })

  it('displays sport tags for each league', async () => {
    renderLeagueList()

    await waitFor(() => {
      expect(screen.getByText('English Premier League')).toBeTruthy()
    })

    expect(screen.getAllByText('Soccer').length).toBe(3)
    expect(screen.getByText('Basketball')).toBeTruthy()
    expect(screen.getByText('Motorsport')).toBeTruthy()
  })

  it('displays alternate names', async () => {
    renderLeagueList()

    await waitFor(() => {
      expect(screen.getByText('Premier League, EPL')).toBeTruthy()
    })

    expect(screen.getByText('National Basketball Association')).toBeTruthy()
  })

  it('shows fallback text when alternate name is null', async () => {
    renderLeagueList()

    await waitFor(() => {
      expect(screen.getByText('Indian Super League')).toBeTruthy()
    })

    expect(screen.getByText('No alternate name')).toBeTruthy()
  })

  it('filters leagues by search query', async () => {
    const { pinia } = renderLeagueList()

    await waitFor(() => {
      expect(screen.getByText('English Premier League')).toBeTruthy()
    })

    const filterStore = useFilterStore(pinia)
    filterStore.searchQuery = 'premier'

    await waitFor(() => {
      expect(screen.getByText('English Premier League')).toBeTruthy()
      expect(screen.queryByText('NBA')).toBeNull()
      expect(screen.queryByText('Formula 1')).toBeNull()
    })
  })

  it('filters leagues by sport type', async () => {
    const { pinia } = renderLeagueList()

    await waitFor(() => {
      expect(screen.getByText('English Premier League')).toBeTruthy()
    })

    const filterStore = useFilterStore(pinia)
    filterStore.selectedSport = 'Soccer'

    await waitFor(() => {
      expect(screen.getByText('English Premier League')).toBeTruthy()
      expect(screen.getByText('MLS')).toBeTruthy()
      expect(screen.queryByText('NBA')).toBeNull()
      expect(screen.queryByText('Formula 1')).toBeNull()
    })
  })

  it('shows empty state when no leagues match', async () => {
    const { pinia } = renderLeagueList()

    await waitFor(() => {
      expect(screen.getByText('English Premier League')).toBeTruthy()
    })

    const filterStore = useFilterStore(pinia)
    filterStore.searchQuery = 'zzzznonexistent'

    await waitFor(() => {
      expect(screen.getByText('No leagues found')).toBeTruthy()
    })
  })

  it('opens modal when a league card is clicked', async () => {
    renderLeagueList()

    await waitFor(() => {
      expect(screen.getByText('English Premier League')).toBeTruthy()
    })

    const card = screen.getByText('English Premier League').closest('.league-card')!
    await fireEvent.click(card)

    await waitFor(() => {
      // The SeasonBadgeModal dialog should appear with the league name in the header
      const dialogs = document.querySelectorAll('.p-dialog')
      expect(dialogs.length).toBeGreaterThan(0)
    })
  })

  it('combines search and sport filters', async () => {
    const { pinia } = renderLeagueList()

    await waitFor(() => {
      expect(screen.getByText('English Premier League')).toBeTruthy()
    })

    const filterStore = useFilterStore(pinia)
    filterStore.selectedSport = 'Soccer'
    filterStore.searchQuery = 'MLS'

    await waitFor(() => {
      expect(screen.getByText('MLS')).toBeTruthy()
      expect(screen.queryByText('English Premier League')).toBeNull()
    })
  })
})
