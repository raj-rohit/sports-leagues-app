import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/vue'
import { defineComponent, h, onMounted, ref } from 'vue'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import ErrorBoundary from '../../src/components/common/ErrorBoundary.vue'

const GoodChild = defineComponent({
  template: '<div>Slot content works</div>',
})

const ThrowingChild = defineComponent({
  setup() {
    onMounted(() => {
      throw new Error('Child component exploded')
    })
    return {}
  },
  template: '<div>child content</div>',
})

function renderBoundary(child: ReturnType<typeof defineComponent>) {
  return render(ErrorBoundary, {
    global: {
      plugins: [[PrimeVue, { theme: { preset: Aura } }]],
    },
    slots: {
      default: () => h(child),
    },
  })
}

describe('ErrorBoundary', () => {
  it('renders slot content when no error occurs', () => {
    renderBoundary(GoodChild)
    expect(screen.getByText('Slot content works')).toBeTruthy()
    expect(screen.queryByText('Something went wrong')).toBeNull()
  })

  it('shows error UI when a child component throws', async () => {
    renderBoundary(ThrowingChild)
    await waitFor(() => {
      expect(screen.getByText('Something went wrong')).toBeTruthy()
    })
    expect(screen.getByText('Child component exploded')).toBeTruthy()
    expect(screen.getByText('Try again')).toBeTruthy()
  })

  it('clears error when retry button is clicked', async () => {
    const shouldThrow = ref(true)
    const ConditionalChild = defineComponent({
      setup() {
        onMounted(() => {
          if (shouldThrow.value) throw new Error('Oops')
        })
        return {}
      },
      template: '<div>Recovered!</div>',
    })

    renderBoundary(ConditionalChild)
    await waitFor(() => {
      expect(screen.getByText('Something went wrong')).toBeTruthy()
    })

    shouldThrow.value = false
    await fireEvent.click(screen.getByText('Try again'))

    await waitFor(() => {
      expect(screen.getByText('Recovered!')).toBeTruthy()
    })
  })
})
