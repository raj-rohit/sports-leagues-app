import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/vue'
import { createPinia } from 'pinia'
import { VueQueryPlugin, QueryClient } from '@tanstack/vue-query'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import DashboardStats from '../../src/components/dashboard/DashboardStats.vue'

function renderDashboardStats() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  const pinia = createPinia()

  return render(DashboardStats, {
    global: {
      plugins: [
        pinia,
        [VueQueryPlugin, { queryClient }],
        [PrimeVue, { theme: { preset: Aura } }],
      ],
    },
  })
}

describe('DashboardStats', () => {
  it('shows loading skeletons while data is loading', () => {
    const { container } = renderDashboardStats()
    expect(container.querySelectorAll('[data-pc-name="skeleton"]').length).toBeGreaterThan(0)
  })

  it('shows total leagues count after loading', async () => {
    renderDashboardStats()
    await waitFor(() => {
      expect(screen.getByText('Total Leagues')).toBeTruthy()
    })
    // Mock data has 6 leagues
    expect(screen.getByText('6')).toBeTruthy()
  })

  it('shows unique sports count after loading', async () => {
    renderDashboardStats()
    await waitFor(() => {
      expect(screen.getByText('Sports')).toBeTruthy()
    })
    // Mock data has 4 unique sports: Soccer, Basketball, Motorsport, Hockey
    expect(screen.getByText('4')).toBeTruthy()
  })
})
