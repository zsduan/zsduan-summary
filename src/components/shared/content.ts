export function cssSize(value: string | number | undefined, fallback = 'auto'): string {
  return typeof value === 'number' ? `${value}px` : value || fallback
}
