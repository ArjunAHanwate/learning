/** Small pure formatting helpers. Pure = easy to unit test later. */

export function formatDate(value, locale = 'en-IN') {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(date)
}

export function truncate(text, max = 60) {
  if (typeof text !== 'string' || text.length <= max) return text
  return `${text.slice(0, max - 1).trimEnd()}…`
}
