const API_URL = import.meta.env.VITE_API_URL ?? ''

/** Ошибка, которую вернул бэкенд: `{ detail, error_code }`. */
export class ApiError extends Error {
  readonly status: number
  readonly code: string

  constructor(status: number, code: string, detail: string) {
    super(detail)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

/** Сеть недоступна или сервер не ответил. */
export class NetworkError extends Error {
  constructor() {
    super('Network error')
    this.name = 'NetworkError'
  }
}

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...init?.headers },
    })
  } catch {
    throw new NetworkError()
  }

  const body: unknown = await response.json().catch(() => null)

  if (!response.ok) {
    const { detail = response.statusText, error_code = 'unknown' } =
      (body ?? {}) as { detail?: string; error_code?: string }
    throw new ApiError(response.status, error_code, detail)
  }

  return body as T
}
