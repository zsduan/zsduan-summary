export function cssSize(value: string | number | undefined, fallback = 'auto'): string {
  return typeof value === 'number' ? `${value}px` : value || fallback
}

export function readContent(value: string | undefined, escapeQuotes = false): string {
  return escapeQuotes ? (value || '').replace(/&#39;/g, "'") : value || ''
}

export function writeContent(value: string, escapeQuotes = false): string {
  return escapeQuotes ? value.replace(/'/g, '&#39;') : value
}
