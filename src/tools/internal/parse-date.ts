/** 纯日期按本地日历解析，带时间的字符串保留时区偏移和毫秒。 */
export function parseDate(value?: Date | string | number): Date {
  if (value === undefined) return new Date()
  // 先校验源日期，避免 Date 把 2 月 30 日等自动进位，或因时区转换而误判跨日。
  const source = typeof value === 'string' && /^\d{4}-\d{2}-(\d{2})(?=$|[TtZz\s])/.exec(value.trim())
  if (source && new Date(source[0] + 'T00:00:00Z').getUTCDate() !== Number(source[1])) {
    throw new Error('时间格式错误')
  }
  const dateOnly = source && value === source[0]
  const date = new Date(dateOnly ? value + 'T00:00:00' : value)
  if (Number.isNaN(date.getTime()) || (dateOnly && date.getDate() !== Number(source[1]))) {
    throw new Error('时间格式错误')
  }
  return date
}
