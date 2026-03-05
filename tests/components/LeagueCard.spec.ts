import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/vue'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import LeagueCard from '../../src/components/league/LeagueCard.vue'
import type { League } from '../../src/types/league'

const soccerLeague: League = {
  idLeague: '4328',
  strLeague: 'English Premier League',
  strSport: 'Soccer',
  strLeagueAlternate: 'Premier League, EPL',
}

const noAlternateLeague: League = {
  idLeague: '4424',
  strLeague: 'Indian Super League',
  strSport: 'Soccer',
  strLeagueAlternate: null,
}

function renderCard(league: League = soccerLeague) {
  return render(LeagueCard, {
    props: { league },
    global: {
      plugins: [[PrimeVue, { theme: { preset: Aura } }]],
    },
  })
}

describe('LeagueCard', () => {
  it('renders the league name', () => {
    renderCard()
    expect(screen.getByText('English Premier League')).toBeTruthy()
  })

  it('renders the sport tag', () => {
    renderCard()
    expect(screen.getByText('Soccer')).toBeTruthy()
  })

  it('renders the alternate name when present', () => {
    renderCard(soccerLeague)
    expect(screen.getByText('Premier League, EPL')).toBeTruthy()
  })

  it('renders "No alternate name" when strLeagueAlternate is null', () => {
    renderCard(noAlternateLeague)
    expect(screen.getByText('No alternate name')).toBeTruthy()
  })

  it('emits "select" with the league when card is clicked', async () => {
    const { emitted } = renderCard(soccerLeague)
    const card = screen.getByText('English Premier League').closest('.league-card')!
    await fireEvent.click(card)
    expect(emitted()['select']).toHaveLength(1)
    expect(emitted()['select'][0]).toEqual([soccerLeague])
  })
})
