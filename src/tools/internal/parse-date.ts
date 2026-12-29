/** 纯日期按本地日历解析，带时间的字符串保留时区偏移和毫秒。 */
export function parseDate(value?: Date | string | number): Date {
  if (value === undefined) return new Date()
  const dateOnly = typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
  const date = new Date(dateOnly ? value + 'T00:00:00' : value)
  if (Number.isNaN(date.getTime()) || (dateOnly && date.getDate() !== Number(value.slice(-2)))) {
    throw new Error('时间格式错误')
  }
  return date
}
