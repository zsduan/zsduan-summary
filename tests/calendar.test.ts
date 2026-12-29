import { describe, expect, it, vi } from 'vitest'
import { getCalendar, getSolarByLunar } from '../src/tools/calendar'
import { formatTime } from '../src/tools/format-time'

describe('日期输入与农历换算', () => {
  it('支持直接传 Date、时间戳 0 和本地纯日期', () => {
    const date = new Date(2024, 1, 10, 12)
    expect(getCalendar(date)).toEqual(getCalendar({ time: date }))
    expect(getCalendar(date)).toMatchObject({ lunarYear: '2024', lunarMonth: '1', lunarDay: '1' })
    expect(getCalendar(0)).toEqual(getCalendar(new Date(0)))
    expect(getCalendar({ time: 0 })).toEqual(getCalendar(new Date(0)))
    expect(getCalendar('2026-12-25')).toMatchObject({ gregorianDay: '25', hours: '00' })
  })

  it('区分正常月和闰月，按腊月实际天数识别除夕', () => {
    expect(getCalendar('2025-06-25')).toMatchObject({ lunarMonthCn: '六月', lunarDayCn: '初一', isLeap: false })
    expect(getCalendar('2025-07-25')).toMatchObject({ lunarMonthCn: '闰六月', lunarDayCn: '初一', isLeap: true })
    expect(getCalendar('2024-02-08').lunarFestival).toBe('')
    expect(getCalendar('2024-02-09').lunarFestival).toBe('除夕')
    expect(getCalendar('2024-02-10').lunarFestival).toBe('大年初一')
    expect(getCalendar('2025-01-28')).toMatchObject({ lunarFestival: '除夕', lunarDayCn: '廿九' })
  })

  it('数据范围的两端可读，越界和无效日期触发一次 fail', () => {
    expect(getCalendar('1900-01-31')).toMatchObject({ lunarYear: '1900', lunarDay: '1' })
    expect(getCalendar('2050-01-22')).toMatchObject({ lunarYear: '2049', lunarFestival: '除夕' })
    for (const time of ['1900-01-30', '2050-01-23', '2051-03-01', '2026-02-30', new Date(NaN)]) {
      const fail = vi.fn(), success = vi.fn()
      expect(() => getCalendar({ time, fail, success })).toThrow()
      expect(fail).toHaveBeenCalledOnce()
      expect(success).not.toHaveBeenCalled()
    }
  })

  it('拒绝非法中文月日、非整数和非有限数值', () => {
    for (const option of [
      { day: '初零' }, { month: '零月' }, { day: '十零' }, { day: 0 }, { month: 13 },
      { year: NaN }, { year: 2026.5 }, { year: undefined, offset: NaN },
      { minutes: NaN }, { hours: Infinity }, { seconds: 0.5 }, { month: '闰五月' },
    ]) {
      const fail = vi.fn(), success = vi.fn()
      expect(getSolarByLunar({ year: 2026, month: 1, ...option, fail, success })).toBeUndefined()
      expect(fail).toHaveBeenCalledOnce()
      expect(success).not.toHaveBeenCalled()
    }
  })

  it.each(['America/New_York', 'Asia/Shanghai', 'UTC'])('%s 夏令时和闰月均可逐日往返', zone => {
    const previous = process.env.TZ
    try {
      process.env.TZ = zone
      expect(new Date(2026, 5, 12).getTimezoneOffset()).toBe(zone === 'America/New_York' ? 240 : zone === 'UTC' ? 0 : -480)
      const format = 'yyyy-MM-dd HH:mm:ss.SSS'
      for (const date of ['2026-12-25T14:00:00.789Z', '2026-12-25T09:00:00.125+08:00']) {
        expect(formatTime({ date, format })).toBe(formatTime({ date: new Date(date), format }))
      }
      expect(getCalendar('2026-12-25').gregorianDay).toBe('25')
      for (let i = 1; i <= 730; i++) {
        const date = new Date(2025, 0, i, 12)
        const c = getCalendar(date)
        const result = getSolarByLunar({ year: Number(c.lunarYear), month: Number(c.lunarMonth), day: Number(c.lunarDay), isLeap: c.isLeap })
        expect(result?.date.toDateString()).toBe(date.toDateString())
      }
    } finally {
      if (previous === undefined) delete process.env.TZ
      else process.env.TZ = previous
    }
  })
})
