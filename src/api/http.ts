export class ApiError extends Error {
  public readonly status: number
  public readonly url: string

  constructor(message: string, status: number, url: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.url = url
  }
}

function devFallbackUrl(input: string): string | null {
  if (!import.meta.env.DEV) return null
  if (!input.startsWith('/api/')) return null
  return `http://127.0.0.1:5174${input.replace(/^\/api/, '')}`
}

async function parseErrorMessage(res: Response): Promise<string> {
  try {
    const contentType = res.headers.get('content-type') ?? ''
    if (contentType.includes('application/json')) {
      const data = (await res.json()) as unknown
      return typeof (data as any)?.message === 'string' ? (data as any).message : JSON.stringify(data)
    }
    return await res.text()
  } catch {
    return 'Request failed'
  }
}

export async function apiRequest<T>(input: string, init?: RequestInit): Promise<T> {
  const headers: HeadersInit = {
    accept: 'application/json',
    'content-type': 'application/json',
    ...(init?.headers ?? {}),
  }

  let res: Response
  try {
    res = await fetch(input, {
      headers,
      ...init,
    })
  } catch (e) {
    const fallback = devFallbackUrl(input)
    if (!fallback) throw e
    res = await fetch(fallback, {
      headers,
      ...init,
    })
  }

  if (res.status === 404) {
    const fallback = devFallbackUrl(input)
    if (fallback) {
      const text = await res.text()
      if (text.trim().toLowerCase() === 'not found') {
        res = await fetch(fallback, {
          headers,
          ...init,
        })
      }
    }
  }

  if (!res.ok) {
    const msg = await parseErrorMessage(res)
    throw new ApiError(msg || res.statusText, res.status, input)
  }

  if (res.status === 204) {
    return undefined as T
  }

  const contentType = res.headers.get('content-type') ?? ''
  if (!contentType.includes('application/json')) {
    const text = await res.text()
    const preview = text.slice(0, 120).replace(/\s+/g, ' ').trim()
    throw new ApiError(
      `API returned non-JSON response. Is json-server running and Vite proxy configured? Preview: ${preview}`,
      res.status,
      input,
    )
  }

  return (await res.json()) as T
}
