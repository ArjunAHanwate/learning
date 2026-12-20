import { useCallback, useState } from 'react'

/** const [isOpen, toggle, setOpen] = useToggle(false) */
export function useToggle(initial = false) {
  const [value, setValue] = useState(initial)
  const toggle = useCallback(() => setValue((v) => !v), [])
  return [value, toggle, setValue]
}
