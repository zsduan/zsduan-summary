import { digestChunks } from './internal/file-digest'
import { runTask } from './internal/worker'

export interface FileSliceOptions {
  file: File | FileList | Blob[]
  type?: 'slice' | 'merge'
  md5?: boolean
  worker?: boolean
  chunkSize?: number
  fileName?: string
  sort?: boolean
  success?: (result: SliceResult | MergeResult) => void
  fail?: (error: Error) => void
}
export interface FileChunk {
  sort: number
  file: Blob
  filename: string
  md5: string
}
export interface SliceResult {
  code: 200
  list: FileChunk[]
  filename: string
  file: File
  md5: string
}
export interface MergeResult {
  code: 200
  file: File
  filename: string
}

function firstFile(value: File | FileList | Blob[]): File {
  const file =
    typeof FileList !== 'undefined' && value instanceof FileList
      ? value.item(0)
      : Array.isArray(value)
        ? value[0]
        : value
  if (!(file instanceof Blob)) throw new TypeError('file 必须是 File、FileList 或 Blob 数组')
  return file instanceof File ? file : new File([file], 'file')
}

/** 浏览器端文件切片与合并；不会依赖 Vue 实例或 $refs。 */
async function processFile(options: FileSliceOptions): Promise<SliceResult | MergeResult> {
  if (!options?.file) throw new TypeError('file 必填')
  const type = options.type ?? 'slice'
  if (type === 'merge') {
    const files = Array.from(options.file as ArrayLike<Blob>)
    if (files.some((file) => !(file instanceof Blob))) throw new TypeError('分片必须是 Blob 或 File')
    if (!files.length) throw new TypeError('merge 需要非空分片数组')
    const sorted =
      options.sort === false
        ? files
        : files
            .slice()
            .sort(
              (a, b) =>
                Number((a as File).name?.match(/-(\d+)$/)?.[1] ?? 0) -
                Number((b as File).name?.match(/-(\d+)$/)?.[1] ?? 0),
            )
    const filename = options.fileName || ((sorted[0] as File).name ?? 'merged-file').replace(/-\d+$/, '')
    const result: MergeResult = { code: 200, file: new File(sorted, filename), filename }
    return result
  }
  const file = firstFile(options.file)
  const chunkSize = options.chunkSize ?? 5 * 1024 * 1024
  if (!Number.isSafeInteger(chunkSize) || chunkSize <= 0) throw new RangeError('chunkSize 必须是正整数')
  const digest = options.md5
    ? await runTask(
        file.size,
        options.worker,
        () => import('./internal/digest.worker?worker&inline'),
        { file, chunkSize },
        digestChunks,
      )
    : undefined
  const list: FileChunk[] = []
  for (let offset = 0, index = 1; offset < file.size; offset += chunkSize, index += 1) {
    const chunk = file.slice(offset, Math.min(file.size, offset + chunkSize))
    list.push({
      sort: index,
      file: chunk,
      filename: `${file.name}-${index}`,
      md5: digest?.chunks[index - 1] ?? '',
    })
  }
  return { code: 200, list, filename: file.name, file, md5: digest?.md5 ?? '' }
}

export async function fileSliceMerge(options: FileSliceOptions): Promise<SliceResult | MergeResult> {
  let result: SliceResult | MergeResult
  try {
    result = await processFile(options)
  } catch (cause) {
    const error = cause instanceof Error ? cause : new Error(String(cause))
    options?.fail?.(error)
    throw error
  }
  options.success?.(result)
  return result
}

export default fileSliceMerge
