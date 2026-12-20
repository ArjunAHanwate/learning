import { cn } from '@/utils'
import './Button.css'

/**
 * The house style for a reusable component:
 *  - props in, JSX out, no data fetching
 *  - `...rest` spread so it still behaves like a real <button>
 */
export function Button({ variant = 'primary', type = 'button', className, children, ...rest }) {
  return (
    <button type={type} className={cn('btn', `btn--${variant}`, className)} {...rest}>
      {children}
    </button>
  )
}
