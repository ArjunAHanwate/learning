import { env } from '@/config'

/**
 * Thin `fetch` wrapper. Every service file goes through this one function, so
 * base URL, headers, and error shape are handled in exactly one place.
 *
 * Later you can add: auth token injection, retries, request cancellation.
 */

export class ApiError extends Error {
  constructor(message, { status, data }) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

export async function apiClient(path, { method = 'GET', body, headers, ...rest } = {}) {
  const response = await fetch(`${env.apiBaseUrl}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    ...rest,
  })

  const isJson = response.headers.get('content-type')?.includes('application/json')
  const data = isJson ? await response.json() : await response.text()

  if (!response.ok) {
    throw new ApiError(data?.message || `Request failed with ${response.status}`, {
      status: response.status,
      data,
    })
  }

  return data
}

export const api = {
  get: (path, options) => apiClient(path, { ...options, method: 'GET' }),
  post: (path, body, options) => apiClient(path, { ...options, method: 'POST', body }),
  put: (path, body, options) => apiClient(path, { ...options, method: 'PUT', body }),
  patch: (path, body, options) => apiClient(path, { ...options, method: 'PATCH', body }),
  delete: (path, options) => apiClient(path, { ...options, method: 'DELETE' }),
}
