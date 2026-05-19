import { describe, expect, it, vi } from 'vitest'
import { apiRequest, ApiError } from '@/api/http'

describe('apiRequest', () => {
  it('returns parsed json when response ok and content-type json', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () =>
        new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        }),
      ),
    )

    const data = await apiRequest<{ ok: boolean }>('/api/test')
    expect(data.ok).toBe(true)
  })

  it('throws ApiError when response ok but not json', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () =>
        new Response('<!DOCTYPE html><html></html>', {
          status: 200,
          headers: { 'content-type': 'text/html' },
        }),
      ),
    )

    await expect(apiRequest('/api/test')).rejects.toBeInstanceOf(ApiError)
  })

  it('throws ApiError on non-2xx', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () =>
        new Response('Not Found', {
          status: 404,
          headers: { 'content-type': 'text/plain' },
        }),
      ),
    )

    await expect(apiRequest('/api/test')).rejects.toBeInstanceOf(ApiError)
  })
})
