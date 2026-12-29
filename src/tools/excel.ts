import * as XLSX from 'xlsx'
import { parseWorkbook } from './internal/excel-reader'
import { runTask } from './internal/worker'

export type ExcelReadFormat = 'data' | 'jsonData' | 'html' | 'csv' | 'cvs' | 'formulae' | 'TextUtf16'

export interface ExcelReadOptions {
  file: File | Blob | ArrayBuffer | string
  formats?: readonly ExcelReadFormat[]
  worker?: boolean
  tableConfig?: Record<string, string>
  success?: (result: ExcelResult) => void
  fail?: (error: Error) => void
}
export interface ExcelResult {
  code: 200
  msg: 'success'
  xlsxname: string
  sheet_name: string[]
  data: Record<string, unknown[]>
  jsonData: Record<string, unknown[][]>
  html: Record<string, string>
  cvs: Record<string, string>
  formulae: Record<string, string[]>
  TextUtf16: Record<string, string>
}
export type ExcelExportFormat = 'csv' | 'xls' | 'xlsx'

/** 未提供 formats 时保留全部格式；指定格式后，其他字段保留空对象。 */
export async function readExcel(options: ExcelReadOptions): Promise<ExcelResult> {
  let result: ExcelResult
  try {
    let source = options.file
    let name = 'file.xlsx'
    if (typeof source === 'string') {
      const response = await fetch(source)
      if (!response.ok) throw new Error(`读取文件失败（${response.status}）`)
      name = source.split(/[?#]/)[0].split('/').pop() || name
      source = await response.blob()
    } else if (typeof File !== 'undefined' && source instanceof File) {
      name = source.name
    }
    const size = source instanceof ArrayBuffer ? source.byteLength : source.size
    const { formats, tableConfig } = options
    result = await runTask(
      size,
      options.worker,
      () => import('./internal/excel.worker?worker&inline'),
      { source, name, formats, tableConfig },
      parseWorkbook,
    )
  } catch (error) {
    const reason = error instanceof Error ? error : new Error(String(error))
    options.fail?.(reason)
    throw reason
  }
  options.success?.(result)
  return result
}

/** 将读取结果中的工作表数据导出为 CSV、XLS 或 XLSX 并触发浏览器下载。 */
export function exportExcel(
  result: ExcelResult,
  format: ExcelExportFormat = 'xlsx',
  fileName = result.xlsxname.replace(/\.[^.]+$/, '') || 'export',
): void {
  const workbook = XLSX.utils.book_new()
  const names = result.sheet_name.length ? result.sheet_name : Object.keys(result.data)
  for (const name of names) {
    const rows = result.data[name]
    const matrix = result.jsonData[name]
    if (!rows && !matrix) throw new Error('导出需要读取 data 或 jsonData 格式')
    // 对象行无法还原重复表头、全空列或空白行。
    const sheet = matrix ? XLSX.utils.aoa_to_sheet(matrix) : XLSX.utils.json_to_sheet(rows)
    XLSX.utils.book_append_sheet(workbook, sheet, name.slice(0, 31) || 'Sheet1')
  }
  const bookType = format === 'csv' ? 'csv' : format
  if (format === 'csv' && workbook.SheetNames.length > 1) {
    const first = workbook.Sheets[workbook.SheetNames[0]]
    const csv = XLSX.utils.sheet_to_csv(first)
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `${fileName}.csv`
    anchor.click()
    URL.revokeObjectURL(url)
    return
  }
  XLSX.writeFile(workbook, `${fileName}.${format}`, { bookType })
}

export const exportCsv = (result: ExcelResult, fileName?: string): void => exportExcel(result, 'csv', fileName)
export const exportXls = (result: ExcelResult, fileName?: string): void => exportExcel(result, 'xls', fileName)
export const exportXlsx = (result: ExcelResult, fileName?: string): void => exportExcel(result, 'xlsx', fileName)
export default readExcel
