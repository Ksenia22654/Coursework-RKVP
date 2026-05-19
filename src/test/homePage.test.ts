import { describe, expect, it, vi } from 'vitest'
import { render } from '@testing-library/vue'
import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'

function okJson(data: unknown) {
  return new Response(JSON.stringify(data), { status: 200, headers: { 'content-type': 'application/json' } })
}

describe('HomePage', () => {
  it('renders dashboard title', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: any) => {
        if (String(url).includes('/products')) return okJson([])
        if (String(url).includes('/suppliers')) return okJson([])
        if (String(url).includes('/deliveries')) return okJson([])
        return okJson([])
      }),
    )

    const router = createRouter({ history: createWebHistory(), routes: [] })

    const { findByText } = render(HomePage, {
      global: { plugins: [router] },
    })

    expect(await findByText('Cosmetic Company DB')).toBeTruthy()
  })
})
