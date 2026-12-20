import { useCallback, useEffect, useMemo } from 'react'
import { useLocalStorage } from '@/hooks'
import { STORAGE_KEYS } from '@/constants'
import { ThemeContext } from './ThemeContext'

/**
 * The Context pattern in three files:
 *   ThemeContext.js   -> createContext
 *   ThemeProvider.jsx -> holds the state, renders the Provider   (this file)
 *   useTheme.js       -> the hook components actually call
 *
 * Copy this shape for TodosContext, AuthContext, etc.
 */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage(STORAGE_KEYS.THEME, 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }, [setTheme])

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, setTheme, toggleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
