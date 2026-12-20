import { createContext } from 'react'

/**
 * The context object only. It lives alone in a .js file so that
 * ThemeProvider.jsx exports *only* a component — that's what keeps
 * Vite's fast-refresh working.
 */
export const ThemeContext = createContext(null)
