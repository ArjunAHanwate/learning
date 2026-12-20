import { useCallback, useState } from 'react'
import { readStorage, writeStorage } from '@/utils'

/**
 * useState, but persisted to localStorage.
 * Usage: const [todos, setTodos] = useLocalStorage(STORAGE_KEYS.TODOS, [])
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStorage(key, initialValue))

  const setStoredValue = useCallback(
    (next) => {
      setValue((current) => {
        const resolved = typeof next === 'function' ? next(current) : next
        writeStorage(key, resolved)
        return resolved
      })
    },
    [key],
  )

  return [value, setStoredValue]
}
