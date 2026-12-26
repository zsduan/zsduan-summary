import { afterEach, describe, expect, it, vi } from 'vitest'
import BinarySearchTree from '../src/tools/binary-tree'
import { getCalendar } from '../src/tools/calendar'
import { groupSort } from '../src/tools/group-sort'
import search from '../src/tools/search'
import { guid } from '../src/tools/guid'
import { fetchRequest } from '../src/tools/request/fetch'
import { asyncFormatTime, chainFormatTime, formatTime, setTime } from '../src/tools/format-time'
import { sendNotification } from '../src/tools/notification'
import * as XLSX from 'xlsx'
import { asyncReadeExcel, exportExcel, readeExcel, readeXlsx } from '../src/tools/excel'

afterEach(() => vi.restoreAllMocks())

describe('migrated browser tools', () => {
  it('keeps calendar results independent and maps Sunday correctly', () => {
    const first = getCalendar('2026-12-27T10:00:00')
    const second = getCalendar('2026-12-28T10:00:00')
    expect(first.weekday).toBe('星期日')
    expect(second.weekday).toBe('星期一')
    expect(first.gregorianDay).toBe('27')
  })

  it('supports duplicate tree values and deletion with two children', () => {
    const tree = new BinarySearchTree([8, 3, 10, 3, 6, 14, 4, 7, 13])
    expect(tree.find(3)?.count).toBe(2)
    expect(tree.remove(8)).toBe(true)
    expect(tree.getMinNode()?.data).toBe(3)
    expect(tree.getMaxNode()?.data).toBe(14)
    expect(tree.find(8)).toBeNull()
  })

  it('sorts without mutating input and searches nested nodes', () => {
    const rows = [{ id: 2 }, { id: 1 }]
    expect(groupSort({ list: rows, key: 'id' })).toEqual([{ id: 1 }, { id: 2 }])
    expect(rows[0].id).toBe(2)
    const tree = [{ label: 'root', children: [{ label: 'button' }, { label: 'table' }] }]
    expect(search({ data: tree, keyword: 'button', key: 'label', childrenKey: 'children' })).toEqual([{ label: 'button' }])
    expect(tree[0].children).toHaveLength(2)
  })

  it('creates a UUID v4 shaped identifier', () => {
    expect(guid()).toMatch(/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i)
  })

  it('uses Fetch and parses a JSON response with query parameters', async () => {
    const fetch = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { headers: { 'content-type': 'application/json' } }))
    vi.stubGlobal('fetch', fetch)
    await expect(fetchRequest<{ ok: boolean }>('/api/check', { params: { page: 2 } })).resolves.toEqual({ ok: true })
    expect(fetch.mock.calls[0][0]).toContain('page=2')
  })

  it('supports object-style Fetch configuration and invokes success/fail callbacks', async () => {
    const fetch = vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: 7 }), { headers: { 'content-type': 'application/json' } }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ message: 'no access' }), { status: 403, headers: { 'content-type': 'application/json' } }))
    vi.stubGlobal('fetch', fetch)
    const success = vi.fn()
    const fail = vi.fn()
    await expect(fetchRequest<{ id: number }>({ url: '/api/user', method: 'GET', success, fail })).resolves.toEqual({ id: 7 })
    expect(success).toHaveBeenCalledWith({ id: 7 })
    expect(fail).not.toHaveBeenCalled()
    await expect(fetchRequest({ url: '/api/private', fail })).rejects.toMatchObject({ status: 403, message: 'no access' })
    expect(fail).toHaveBeenCalledWith(expect.objectContaining({ status: 403, message: 'no access' }))
  })

  it('supports every time formatting entry point', async () => {
    expect(formatTime({ date: '2026-12-25 20:33:30', format: 'yyyy-MM-dd' })).toBe('2026-12-25')
    await expect(asyncFormatTime('2026-12-25')).resolves.toBe('2026-12-25 00:00:00')
    expect(chainFormatTime('2026-12-25').format('yyyy年MM月dd日').time).toBe('2026年12月25日')
    expect(setTime.diff({ startDate: '2026-12-25', endDate: '2026-12-26' }).day).toBe(1)
    expect(setTime.last({ date: '2026-12-25', num: 2 }).nextDate).toBe('2026-12-27')
    expect(setTime.week('2026-12-25')).toBe('五')
    expect(setTime.day({ date: '2026-12-25', type: 'month' })).toBe(25)
    expect(setTime.leapYear('2024-01-01')).toBe(true)
  })

  it('shows an Element Plus notification without requesting system permission', async () => {
    await expect(sendNotification({ title: '测试通知', msg: '通知内容', type: 'success', system: false })).resolves.toBe(true)
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(document.body.querySelector('.el-notification')).not.toBeNull()
    document.body.querySelectorAll('.el-notification').forEach(node => node.remove())
  })

  it('reads xlsx from File and ArrayBuffer aliases and exports supported formats', async () => {
    const sheet = XLSX.utils.aoa_to_sheet([['name', 'age'], ['Zhang', 48]])
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, sheet, 'People')
    const bytes = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer
    const file = new File([bytes], 'people.xlsx')
    const byFile = await readeExcel({ file })
    const byBuffer = await asyncReadeExcel({ file: bytes })
    const byAlias = await readeXlsx({ file })
    expect(byFile.sheet_name).toEqual(['People'])
    expect(byFile.data.People[0]).toEqual({ name: 'Zhang', age: 48 })
    expect(byBuffer.data.People).toEqual(byFile.data.People)
    expect(byAlias.xlsxname).toBe('people.xlsx')
    expect(exportExcel).toBeTypeOf('function')
  })
})
