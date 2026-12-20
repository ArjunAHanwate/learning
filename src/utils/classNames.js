/**
 * Join class names, skipping falsy values.
 *   cn('btn', isActive && 'btn--active')  ->  "btn btn--active"
 */
export function cn(...values) {
  return values.filter(Boolean).join(' ')
}
