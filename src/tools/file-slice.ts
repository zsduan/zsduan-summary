import SparkMD5 from 'spark-md5'

export interface FileSliceOptions {
  file: File | FileList | Blob[]
  type?: 'slice' | 'merge'
  md5?: boolean
  chunkSize?: number
  fileName?: string
  sort?: boolean
  success?: (result: SliceResult | MergeResult) => void
  fail?: (error: Error) => void
}
export interface FileChunk { sort: number; file: Blob; filename: string; md5: string }
export interface SliceResult { code: 200; list: FileChunk[]; filename: string; file: File; md5: string }
export interface MergeResult { code: 200; file: File; filename: string }

async function digest(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(SparkMD5.ArrayBuffer.hash(reader.result as ArrayBuffer))
    reader.onerror = () => reject(reader.error ?? new Error('文件读取失败'))
    reader.readAsArrayBuffer(blob)
  })
}

function firstFile(value: File | FileList | Blob[]): File {
  const file = value instanceof FileList ? value.item(0) : Array.isArray(value) ? value[0] : value
  if (!(file instanceof Blob)) throw new TypeError('file 必须是 File、FileList 或 Blob 数组')
  return file instanceof File ? file : new File([file], 'file')
}

/** 浏览器端文件切片与合并；不会依赖 Vue 实例或 $refs。 */
export async function fileSliceMerge(options: FileSliceOptions): Promise<SliceResult | MergeResult> {
  if (!options?.file) throw new TypeError('file 必填')
  const type = options.type ?? 'slice'
  if (type === 'merge') {
    const files = Array.from(options.file instanceof FileList ? options.file : options.file as Blob[])
    if (!files.length) throw new TypeError('merge 需要非空分片数组')
    const sorted = options.sort === false ? files : files.slice().sort((a, b) => Number((a as File).name?.match(/-(\d+)$/)?.[1] ?? 0) - Number((b as File).name?.match(/-(\d+)$/)?.[1] ?? 0))
    const filename = options.fileName || ((sorted[0] as File).name ?? 'merged-file').replace(/-\d+$/, '')
    const result: MergeResult = { code: 200, file: new File(sorted, filename), filename }
    options.success?.(result)
    return result
  }
  const file = firstFile(options.file)
  const chunkSize = Math.max(1, options.chunkSize ?? 5 * 1024 * 1024)
  const list: FileChunk[] = []
  for (let offset = 0, index = 1; offset < file.size; offset += chunkSize, index += 1) {
    const chunk = file.slice(offset, Math.min(file.size, offset + chunkSize))
    list.push({ sort: index, file: chunk, filename: `${file.name}-${index}`, md5: options.md5 ? await digest(chunk) : '' })
  }
  const result: SliceResult = { code: 200, list, filename: file.name, file, md5: options.md5 ? await digest(file) : '' }
  options.success?.(result)
  return result
}

export default fileSliceMerge
