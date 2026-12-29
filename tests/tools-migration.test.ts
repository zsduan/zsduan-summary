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
import { fileSliceMerge } from '../src/tools/file-slice'
import { exportExcel, readExcel } from '../src/tools/excel'

vi.mock('xlsx', async importOriginal => ({ ...await importOriginal<typeof XLSX>(), writeFile: vi.fn() }))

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

  it('creates a date/time based GUID without browser UUID APIs', () => {
    expect(guid()).toMatch(/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i)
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

  it('默认读取和仅 HTML 均保留无范围的空表，不影响其他工作表', async () => {
    const book = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(book, XLSX.utils.aoa_to_sheet([['A', 'B'], [1, 2]]), 'Data')
    XLSX.utils.book_append_sheet(book, XLSX.utils.aoa_to_sheet([]), 'Blank')
    const file = XLSX.write(book, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer
    const fail = vi.fn()
    const result = await readExcel({ file, fail })
    expect(result.jsonData).toEqual({ Data: [['A', 'B'], [1, 2]], Blank: [] })
    expect(result.data.Blank).toEqual([])
    expect(result.html.Blank).toBe('')
    expect(result.html.Data).toContain('<table')
    const htmlOnly = await readExcel({ file, formats: ['html'], fail })
    expect(htmlOnly.sheet_name).toEqual(['Data', 'Blank'])
    expect(htmlOnly.html).toEqual(result.html)
    expect(htmlOnly.data).toEqual({})
    expect(fail).not.toHaveBeenCalled()
  })

  it('默认再导出保留稀疏列、仅表头模板、重复表头及空行，兼容仅 data', async () => {
    const book = XLSX.utils.book_new()
    const sheets = {
      Sparse: [['A', 'B', 'C'], [null, 2, null], [3, 4, null]],
      Template: [['A', 'B', 'C']],
      Duplicate: [['A', 'A', 'B'], [1, 2, 3], [null, null, null], [4, 5, 6]],
      Blank: [],
    }
    for (const [name, matrix] of Object.entries(sheets)) {
      XLSX.utils.book_append_sheet(book, XLSX.utils.aoa_to_sheet(matrix), name)
    }
    const file = XLSX.write(book, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer
    const result = await readExcel({ file })
    const write = vi.mocked(XLSX.writeFile)
    exportExcel(result)
    const exported = XLSX.write(write.mock.calls[0][0], { bookType: 'xlsx', type: 'array' }) as ArrayBuffer
    expect((await readExcel({ file: exported })).jsonData).toEqual(sheets)
    const rows = await readExcel({ file, formats: ['data'] })
    rows.data.Sparse = [{ A: 'edited' }]
    exportExcel(rows)
    expect(XLSX.utils.sheet_to_json(write.mock.calls[1][0].Sheets.Sparse)).toEqual(rows.data.Sparse)
  })

  it('reads xlsx from File and ArrayBuffer and exports supported formats', async () => {
    const sheet = XLSX.utils.aoa_to_sheet([['name', 'age'], ['Zhang', 48]])
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, sheet, 'People')
    const bytes = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer
    const file = new File([bytes], 'people.xlsx')
    const byFile = await readExcel({ file })
    const byBuffer = await readExcel({ file: bytes })
    expect(byFile.sheet_name).toEqual(['People'])
    expect(byFile.data.People[0]).toEqual({ name: 'Zhang', age: 48 })
    expect(byBuffer.data.People).toEqual(byFile.data.People)
    expect(byFile.jsonData.People).toEqual([['name', 'age'], ['Zhang', 48]])
    const selected = await readExcel({ file: bytes, formats: ['data', 'csv'] })
    expect(selected.data).toEqual(byFile.data)
    expect(selected.cvs.People).toContain('Zhang')
    expect(selected.html).toEqual({})
    expect(selected.jsonData).toEqual({})
    expect(selected.formulae).toEqual({})
    expect(selected.TextUtf16).toEqual({})
    expect(exportExcel).toBeTypeOf('function')
  })

  it('增量计算文件及分片摘要，合并保持内容，失败回调仅触发一次', async () => {
    const file = new File(['abc'], 'a.txt')
    const readFull = vi.spyOn(file, 'arrayBuffer')
    const result = await fileSliceMerge({ file, chunkSize: 2, md5: true })
    if (!('list' in result)) throw new Error('未切片')
    expect(readFull).not.toHaveBeenCalled()
    expect(result.md5).toBe('900150983cd24fb0d6963f7d28e17f72')
    expect(result.list.map(item => item.md5)).toEqual(['187ef4436122d1cc2f40dc2b92f0eba0', '4a8a08f09d37b73795649038408b5f33'])
    const chunks = result.list.map(item => new File([item.file], item.filename)).reverse()
    const merged = await fileSliceMerge({ file: chunks, type: 'merge' })
    expect(await merged.file.text()).toBe('abc')
    const fail = vi.fn()
    await expect(fileSliceMerge({ file: [], type: 'merge', fail })).rejects.toThrow()
    expect(fail).toHaveBeenCalledOnce()
    await expect(fileSliceMerge({ file, chunkSize: NaN, fail })).rejects.toThrow('chunkSize')
    expect(fail).toHaveBeenCalledTimes(2)
  })
})
