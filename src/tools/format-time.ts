export type DateInput = Date | string | number
export interface FormatTimeOptions {
  date?: DateInput
  format?: string
  success?: (value: string) => void
  fail?: (error: Error) => void
  complete?: (result: { code: number; msg: string; data?: string }) => void
}
export interface DateInfo { year: number; month: number; day: number; hour: number; minutes: number; seconds: number; time: number; date: string }
export interface TimeDiffResult { allday: number; day: number; hours: number; allHours: number; minutes: number; allMinutes: number; seconds: number; allSeconds: number; timeDiff: number }
export interface TimePositionResult { previousDate: string; nextDate: string; nowDate: string; dateInfo: DateInfo }
export interface TimeDateResult { format: string; date: Date; dateInfo: DateInfo; num: number }

function parseDate(value?: DateInput): Date {
  const date = value === undefined ? new Date() : value instanceof Date ? new Date(value.getTime()) : new Date(typeof value === 'string' ? value.replace(/-/g, '/').replace('T', ' ').slice(0, 19) : value)
  if (Number.isNaN(date.getTime())) throw new Error('时间格式错误')
  return date
}

function formatDate(date: Date, format = 'yyyy-MM-dd HH:mm:ss'): string {
  if (typeof format !== 'string') throw new TypeError('format 必须是字符串')
  const values: Record<string, number> = { 'M+': date.getMonth() + 1, 'd+': date.getDate(), 'H+': date.getHours(), 'm+': date.getMinutes(), 's+': date.getSeconds(), 'S+': date.getMilliseconds() }
  let result = format.replace(/y+/g, match => String(date.getFullYear()).slice(4 - match.length))
  for (const [token, value] of Object.entries(values)) result = result.replace(new RegExp(token), match => match.length === 1 ? String(value) : String(value).padStart(match.length, '0'))
  return result
}

function dateInfo(date: Date): DateInfo {
  return { year: date.getFullYear(), month: date.getMonth() + 1, day: date.getDate(), hour: date.getHours(), minutes: date.getMinutes(), seconds: date.getSeconds(), time: date.getTime(), date: formatDate(date) }
}

/** 格式化日期，支持 Date、日期字符串、时间戳和回调配置。 */
export function formatTime(input: FormatTimeOptions | DateInput = {}): string {
  const options: FormatTimeOptions = input instanceof Date || typeof input === 'string' || typeof input === 'number' ? { date: input } : input
  try {
    const result = formatDate(parseDate(options.date), options.format ?? 'yyyy-MM-dd HH:mm:ss')
    options.success?.(result)
    options.complete?.({ code: 200, msg: 'success', data: result })
    return result
  } catch (error) {
    const reason = error instanceof Error ? error : new Error(String(error))
    options.fail?.(reason)
    options.complete?.({ code: -1, msg: reason.message })
    throw reason
  }
}

/** formatTime 的 Promise 版本，支持与 formatTime 相同的输入。 */
export async function asyncFormatTime(input: FormatTimeOptions | DateInput = {}): Promise<string> { return formatTime(input) }

/** 链式格式化：chainFormatTime(date).format('yyyy-MM-dd').time。 */
export function chainFormatTime(time?: DateInput): { format: (pattern: string) => ReturnType<typeof chainFormatTime>; readonly time: string } {
  const date = parseDate(time)
  let value = ''
  const chain = { format(pattern: string) { value = formatDate(date, pattern); return chain }, get time() { return value } }
  return chain
}

export class Time {
  format(input: FormatTimeOptions | DateInput = {}, callback?: (info: { dateInfo: DateInfo; date: string }) => void): string {
    const date = input instanceof Date || typeof input === 'string' || typeof input === 'number' ? input : input.date
    const result = formatTime(input)
    callback?.({ dateInfo: dateInfo(parseDate(date)), date: result })
    return result
  }

  diff(options: { startDate: DateInput; endDate?: DateInput }, callback?: (result: TimeDiffResult) => void): TimeDiffResult {
    const start = parseDate(options.startDate).getTime()
    const end = parseDate(options.endDate).getTime()
    const timeDiff = end - start
    const result: TimeDiffResult = { allday: Number((timeDiff / 86400000).toFixed(3)), day: Math.floor(timeDiff / 86400000), hours: Math.floor(timeDiff % 86400000 / 3600000), allHours: Number((timeDiff / 3600000).toFixed(3)), minutes: Math.floor(timeDiff % 3600000 / 60000), allMinutes: Number((timeDiff / 60000).toFixed(3)), seconds: Math.floor(timeDiff % 60000 / 1000), allSeconds: Number((timeDiff / 1000).toFixed(3)), timeDiff }
    callback?.(result)
    return result
  }

  last(options: { date?: DateInput; num?: number; type?: 'day' | 'hour' | 'week'; format?: string }, callback?: (result: TimePositionResult) => void): TimePositionResult {
    const original = parseDate(options.date)
    const amount = options.num ?? 1
    const type = options.type ?? 'day'
    const shifted = new Date(original)
    if (type === 'day') shifted.setDate(shifted.getDate() + amount)
    else if (type === 'hour') shifted.setHours(shifted.getHours() + amount)
    else if (type === 'week') shifted.setDate(shifted.getDate() + amount * 7)
    else throw new TypeError('type 仅支持 day、hour、week')
    const pattern = options.format ?? (type === 'hour' ? 'yyyy-MM-dd HH:mm' : 'yyyy-MM-dd')
    const result: TimePositionResult = { previousDate: amount < 0 ? formatDate(shifted, pattern) : '', nextDate: amount >= 0 ? formatDate(shifted, pattern) : '', nowDate: formatDate(original, pattern), dateInfo: dateInfo(original) }
    callback?.(result)
    return result
  }

  week(date?: DateInput, callback?: (result: { format: string; date: Date; dateInfo: DateInfo; week: string }) => void): string {
    const current = parseDate(date)
    const result = { format: formatDate(current, 'yyyy-MM-dd'), date: current, dateInfo: dateInfo(current), week: ['日', '一', '二', '三', '四', '五', '六'][current.getDay()] }
    callback?.(result)
    return result.week
  }

  day(options: { date?: DateInput; type?: 'year' | 'month' | 'week' }, callback?: (result: TimeDateResult) => void): number {
    const date = parseDate(options?.date)
    const type = options?.type ?? 'year'
    let num: number
    if (type === 'year') num = Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 86400000)
    else if (type === 'month') num = date.getDate()
    else if (type === 'week') num = date.getDay()
    else throw new TypeError('type 仅支持 year、month、week')
    const result = { format: formatDate(date, 'yyyy-MM-dd'), date, dateInfo: dateInfo(date), num }
    callback?.(result)
    return num
  }

  leapYear(date?: DateInput, callback?: (result: { format: string; date: Date; dateInfo: DateInfo; leapYear: boolean }) => void): boolean {
    const current = parseDate(date)
    const year = current.getFullYear()
    const result = { format: formatDate(current, 'yyyy-MM-dd'), date: current, dateInfo: dateInfo(current), leapYear: year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) }
    callback?.(result)
    return result.leapYear
  }
}

export const setTime = new Time()
export default { formatTime, asyncFormatTime, chainFormatTime, setTime }
