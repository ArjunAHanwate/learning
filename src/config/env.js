/**
 * Single place where raw `import.meta.env` values are read.
 *
 * Why bother? Reading `import.meta.env.VITE_...` all over the app means a typo
 * silently becomes `undefined`. Here we read once, validate, and export clean
 * values — so the rest of the app imports `env` and never touches Vite's globals.
 */

function required(key) {
  const value = import.meta.env[key]
  if (value === undefined || value === '') {
    throw new Error(`Missing environment variable: ${key}. Check your .env file.`)
  }
  return value
}

function optional(key, fallback) {
  const value = import.meta.env[key]
  return value === undefined || value === '' ? fallback : value
}

function boolean(key, fallback = false) {
  const value = import.meta.env[key]
  if (value === undefined) return fallback
  return value === 'true' || value === '1'
}

export const env = {
  appName: optional('VITE_APP_NAME', 'Learning App'),
  apiBaseUrl: required('VITE_API_BASE_URL'),
  enableDevtools: boolean('VITE_ENABLE_DEVTOOLS', false),

  // Vite built-ins — always available, no .env entry needed.
  mode: import.meta.env.MODE,
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
}
