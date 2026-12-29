import * as XLSX from 'xlsx'
import type { ExcelReadOptions, ExcelResult } from '../excel'

interface ExcelTask extends Pick<ExcelReadOptions, 'formats' | 'tableConfig'> {
  source: Blob | ArrayBuffer
  name: string
}

export async function parseWorkbook({ source, name, formats, tableConfig }: ExcelTask): Promise<ExcelResult> {
  const bytes = source instanceof ArrayBuffer ? source : await source.arrayBuffer()
  const workbook = XLSX.read(bytes, { type: 'array' })
  const result: ExcelResult = {
    code: 200,
    msg: 'success',
    xlsxname: name,
    sheet_name: workbook.SheetNames,
    data: {},
    jsonData: {},
    html: {},
    cvs: {},
    formulae: {},
    TextUtf16: {},
  }
  const selected = new Set(formats ?? ['data', 'jsonData', 'html', 'cvs', 'formulae', 'TextUtf16'])
  for (const name of workbook.SheetNames) {
    const sheet = workbook.Sheets[name]
    if (selected.has('data')) result.data[name] = XLSX.utils.sheet_to_json(sheet)
    if (selected.has('jsonData'))
      result.jsonData[name] = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: null })
    if (selected.has('cvs') || selected.has('csv')) result.cvs[name] = XLSX.utils.sheet_to_csv(sheet)
    if (selected.has('formulae')) result.formulae[name] = XLSX.utils.sheet_to_formulae(sheet)
    if (selected.has('TextUtf16')) result.TextUtf16[name] = XLSX.utils.sheet_to_txt(sheet)
    if (selected.has('html')) {
      if (!sheet['!ref']) {
        result.html[name] = ''
        continue
      }
      const style = tableConfig ?? {}
      result.html[name] =
        `${XLSX.utils.sheet_to_html(sheet)}<style>table{border-collapse:collapse}td{border:${style.border ?? '1px solid #ccc'};padding:${style.padding ?? '5px'}}</style>`
    }
  }
  return result
}
