import * as XLSX from 'xlsx'

export interface ExcelReadOptions {
  file: File | Blob | ArrayBuffer | string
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

async function readBytes(file: ExcelReadOptions['file']): Promise<{ bytes: ArrayBuffer; name: string }> {
  if (typeof file === 'string') {
    const response = await fetch(file)
    if (!response.ok) throw new Error(`读取文件失败（${response.status}）`)
    return { bytes: await response.arrayBuffer(), name: file.split('/').pop() || 'file.xlsx' }
  }
  if (file instanceof ArrayBuffer) return { bytes: file, name: 'file.xlsx' }
  return { bytes: await file.arrayBuffer(), name: file instanceof File ? file.name : 'file.xlsx' }
}

/** 读取 xls/xlsx，返回各工作表 JSON、HTML、CSV 和公式。 */
export async function readeExcel(options: ExcelReadOptions): Promise<ExcelResult> {
  try {
    const source = await readBytes(options.file)
    const workbook = XLSX.read(source.bytes, { type: 'array' })
    const result: ExcelResult = { code: 200, msg: 'success', xlsxname: source.name, sheet_name: workbook.SheetNames, data: {}, jsonData: {}, html: {}, cvs: {}, formulae: {}, TextUtf16: {} }
    for (const name of workbook.SheetNames) {
      const sheet = workbook.Sheets[name]
      result.data[name] = XLSX.utils.sheet_to_json(sheet)
      result.cvs[name] = XLSX.utils.sheet_to_csv(sheet)
      result.formulae[name] = XLSX.utils.sheet_to_formulae(sheet)
      result.TextUtf16[name] = XLSX.utils.sheet_to_txt(sheet)
      const style = options.tableConfig ?? {}
      result.html[name] = `${XLSX.utils.sheet_to_html(sheet)}<style>table{border-collapse:collapse}td{border:${style.border ?? '1px solid #ccc'};padding:${style.padding ?? '5px'}}</style>`
      result.jsonData[name] = []
    }
    options.success?.(result)
    return result
  } catch (error) {
    const reason = error instanceof Error ? error : new Error(String(error))
    options.fail?.(reason)
    throw reason
  }
}

export const asyncReadeExcel = readeExcel
export const readeXlsx = readeExcel
export const readExcel = readeExcel
export const readXlsx = readeExcel

/** 将读取结果中的工作表数据导出为 CSV、XLS 或 XLSX 并触发浏览器下载。 */
export function exportExcel(result: ExcelResult, format: ExcelExportFormat = 'xlsx', fileName = result.xlsxname.replace(/\.[^.]+$/, '') || 'export') : void {
  const workbook = XLSX.utils.book_new()
  const names = result.sheet_name.length ? result.sheet_name : Object.keys(result.data)
  for (const name of names) {
    const sheet = XLSX.utils.json_to_sheet(result.data[name] ?? [])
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
export default readeExcel
