import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { ElMessage, genFileId } from 'element-plus'
import type { UploadFile, UploadInstance, UploadProps, UploadRawFile } from 'element-plus'

export interface DzsUploadItem extends UploadFile {
  path?: string
  uploadUrl?: string
  fromItem?: string
  formItem?: string
  file?: File | UploadFile
  data?: unknown
  fileIndex?: number
}
export type DzsUploadValue = string | Array<string | Partial<DzsUploadItem>>
export type UploadSuccess = (response: unknown, file?: Partial<DzsUploadItem>) => void
export type UploadHandler = (file: DzsUploadItem, success: UploadSuccess, error: (error: unknown) => void) => unknown | Promise<unknown>
export interface UploadCommonProps {
  modelValue?: DzsUploadValue
  value?: DzsUploadValue
  action?: string
  limit?: number
  maxSize?: number
  autoUpload?: boolean
  disabled?: boolean
  status?: string
  uploadFun?: UploadHandler
  openUploadFun?: boolean
  headers?: Record<string, string>
  data?: Record<string, string | number | boolean | Blob>
  name?: string
  withCredentials?: boolean
  multiple?: boolean
}
export interface UploadEvents {
  (event: 'update:modelValue' | 'update:value' | 'change', files: DzsUploadItem[]): void
  (event: 'upload-success', file: DzsUploadItem, response?: unknown): void
  (event: 'upload-remove', files: DzsUploadItem[], removed: DzsUploadItem): void
  (event: 'error', error: Error, file?: DzsUploadItem): void
  (event: 'exceed', selected: File[], files: DzsUploadItem[]): void
}

// 仅共用值同步和旧回调适配，选择、拖拽、请求、进度与取消仍由 el-upload 处理。
export function useUpload(props: UploadCommonProps, emit: UploadEvents, kind: 'upload-img' | 'upload-file', validate: (file: File) => string | undefined) {
  const uploadRef = ref<UploadInstance>()
  const fileList = ref<DzsUploadItem[]>([])
  const readonly = computed(() => props.disabled || props.status === 'details')
  const autoUpload = computed(() => props.autoUpload && !props.uploadFun && !props.openUploadFun)
  const ownedUrls = new Set<string>()
  let alive = true
  function publish() {
    const result = fileList.value.map(file => ({ ...file }))
    emit('update:modelValue', result)
    emit('update:value', result)
    emit('change', result)
  }
  function report(cause: unknown, file?: DzsUploadItem) {
    const error = cause instanceof Error ? cause : new Error(String(cause))
    ElMessage.error(error.message)
    emit('error', error, file)
  }
  function beforeUpload(raw: UploadRawFile) {
    const error = validate(raw)
    if (error) report(error)
    return !error
  }
  function normalize(value: DzsUploadValue | undefined): DzsUploadItem[] {
    const list = typeof value === 'string' ? (value ? [value] : []) : value || []
    return list.map(item => {
      const file = typeof item === 'string' ? { url: item, name: item.split('/').pop() || item } : item
      const current = fileList.value.find(entry => file.uid != null ? entry.uid === file.uid : entry.url === file.url)
      return { ...file, uid: file.uid ?? current?.uid ?? genFileId(), name: file.name || '文件', url: file.url || `${file.path || ''}${file.uploadUrl || ''}`, status: file.status || 'success', fromItem: kind }
    })
  }
  function handleSuccess(response: unknown, file: UploadFile, override: Partial<DzsUploadItem> = {}) {
    const index = fileList.value.findIndex(item => item.uid === file.uid)
    if (!alive || index < 0) return
    const outer = response && typeof response === 'object' ? response as Record<string, unknown> : {}
    const result = outer.data && typeof outer.data === 'object' ? outer.data as Record<string, unknown> : outer
    const path = typeof result.path === 'string' ? result.path : ''
    const url = typeof response === 'string' ? response : typeof result.url === 'string' ? result.url : ''
    const remoteUrl = /^(https?:|data:|blob:|\/)/i.test(url) ? url : path + url
    const finalUrl = override.url && override.url !== file.url ? override.url : remoteUrl || override.url || file.url
    const info: DzsUploadItem = { ...fileList.value[index], ...file, ...override, uid: file.uid, path, uploadUrl: url, url: finalUrl, status: 'success', fromItem: kind, formItem: kind, data: response, response, file: file.raw }
    fileList.value[index] = info
    publish()
    emit('upload-success', info, response)
  }
  function handleError(error: Error, file: UploadFile, list: UploadFile[]) { fileList.value = list as DzsUploadItem[]; report(error, file); publish() }
  function customUpload(file: DzsUploadItem) {
    if (!props.uploadFun) { report('请提供 upload-fun', file); return }
    file.status = 'uploading'
    let settled = false
    const success: UploadSuccess = (response, override) => {
      if (settled) return
      settled = true
      handleSuccess(response, file, override)
    }
    const failure = (cause: unknown) => {
      if (settled || !alive || !fileList.value.some(item => item.uid === file.uid)) return
      settled = true
      // Vue 2 文件组件的第三个回调原为 deleteFile(index)。
      if (typeof cause === 'number') { const target = fileList.value[cause]; if (target) remove(target); return }
      fileList.value.find(item => item.uid === file.uid)!.status = 'fail'
      report(cause, file)
      publish()
    }
    try {
      const returned = props.uploadFun(file, success, failure)
      if (returned && typeof (returned as Promise<unknown>).then === 'function') Promise.resolve(returned).then(value => { if (value !== undefined) success(value) }, failure)
      else if (returned !== undefined) success(returned)
    } catch (error) { failure(error) }
  }
  const handleChange: UploadProps['onChange'] = (file, list) => {
    if (file.status !== 'ready' || !file.raw) return
    fileList.value = list as DzsUploadItem[]
    const error = validate(file.raw)
    if (error) { void uploadRef.value?.handleRemove(file); report(error, file); return }
    if (!file.url) { file.url = URL.createObjectURL(file.raw); ownedUrls.add(file.url) }
    Object.assign(file, { fromItem: kind, file: file.raw, data: file.raw, fileIndex: list.length - 1 })
    if (props.uploadFun || props.openUploadFun) {
      file.status = 'uploading'
      publish()
      customUpload(file as DzsUploadItem)
    } else {
      publish()
      if (!props.autoUpload) emit('upload-success', file as DzsUploadItem)
    }
  }
  const handleRemove: UploadProps['onRemove'] = (file, list) => {
    fileList.value = list as DzsUploadItem[]
    publish()
    emit('upload-remove', [...fileList.value], file as DzsUploadItem)
  }
  const handleExceed: UploadProps['onExceed'] = selected => {
    ElMessage.warning(`当前最多选择 ${props.limit} 个文件`)
    emit('exceed', selected, [...fileList.value])
  }
  function remove(file: DzsUploadItem | number | string) {
    if (readonly.value) return
    const target = fileList.value.find(item => item.uid === (typeof file === 'object' ? file.uid : file))
    if (target) void uploadRef.value?.handleRemove(target)
  }
  function clearFiles() {
    if (readonly.value) return
    uploadRef.value?.abort()
    for (const file of [...fileList.value]) remove(file)
  }
  async function submit() {
    if (readonly.value) return
    if (props.uploadFun || props.openUploadFun) fileList.value.filter(file => file.raw && file.status === 'ready').forEach(customUpload)
    else uploadRef.value?.submit()
  }
  watch(() => props.modelValue ?? props.value, value => { fileList.value = normalize(value) }, { immediate: true, deep: true })
  watch(() => fileList.value.map(file => file.url), urls => {
    for (const url of ownedUrls) if (!urls.includes(url)) { URL.revokeObjectURL(url); ownedUrls.delete(url) }
  }, { flush: 'post' })
  onBeforeUnmount(() => { alive = false; uploadRef.value?.abort(); ownedUrls.forEach(url => URL.revokeObjectURL(url)) })
  return { uploadRef, fileList, readonly, autoUpload, beforeUpload, handleSuccess: (response: unknown, file: UploadFile) => handleSuccess(response, file), handleError, handleChange, handleRemove, handleExceed, remove, clearFiles, submit, getFiles: () => fileList.value.map(file => ({ ...file })) }
}
