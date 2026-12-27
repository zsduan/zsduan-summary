import { isRecord } from './path'
import type { DzsFormData, DzsFormProps, FormItemConfig } from './types'

export function simpleHash(text: string) {
  let hash = 0
  for (let index = 0; index < text.length; index++) hash = ((hash << 5) - hash + text.charCodeAt(index)) | 0
  return hash.toString(16)
}
export interface FormClipboard {
  simple: string
  formData: DzsFormData
}
type StorageMode = NonNullable<DzsFormProps['clipboardStorage']>
const storageKey = 'dzs-ui:form-clipboard:v2'
const defaultTtl = 15 * 60 * 1000
let memory: (FormClipboard & { expires: number }) | undefined
let expiration: ReturnType<typeof setTimeout> | undefined
let localFallback = false

export function isPasswordField(item: FormItemConfig) {
  const input = item.props
  return (
    item.type === 'password' ||
    String(input?.type).toLowerCase() === 'password' ||
    Boolean(input?.showPassword || input?.['show-password']) ||
    /(?:^|\s)(?:current|new)-password(?:\s|$)/i.test(String(input?.autocomplete))
  )
}

export function isCopyable(item: FormItemConfig) {
  if (!item.key || item.type === 'divider' || item.isNull) return false
  return item.copyable ?? !isPasswordField(item)
}

export function removeLegacyClipboard() {
  try {
    localStorage.removeItem('dzs-ui:form-clipboard:v1')
  } catch {
    /* 浏览器禁用存储。 */
  }
}

export function clearClipboard() {
  memory = undefined
  localFallback = false
  clearTimeout(expiration)
  removeLegacyClipboard()
  try {
    localStorage.removeItem(storageKey)
  } catch {
    /* 内存副本已清除。 */
  }
}

export function saveClipboard(payload: FormClipboard, mode: StorageMode = 'memory', ttl = defaultTtl) {
  clearClipboard()
  const delay = Number.isFinite(ttl) ? Math.min(Math.max(0, ttl), 2147483647) : defaultTtl
  memory = { ...payload, expires: Date.now() + delay }
  let serialized: string | undefined
  if (mode === 'local') {
    serialized = JSON.stringify(memory)
    try {
      localStorage.setItem(storageKey, serialized)
    } catch {
      localFallback = true
    }
  }
  expiration = setTimeout(() => {
    memory = undefined
    if (serialized && !localFallback) {
      // 其他标签页可能已经写入了新的副本。
      try {
        if (localStorage.getItem(storageKey) === serialized) localStorage.removeItem(storageKey)
      } catch {
        /* 无权限。 */
      }
    }
  }, delay)
}

export function readClipboard(mode: StorageMode = 'memory'): FormClipboard | undefined {
  let entry: unknown = memory
  if (mode === 'local' && !localFallback) {
    let stored: string | null | undefined
    try {
      stored = localStorage.getItem(storageKey)
    } catch {
      /* 读取内存副本。 */
    }
    if (stored !== undefined) {
      if (stored === null) return
      try {
        entry = JSON.parse(stored)
      } catch {
        entry = null
      }
    }
  }
  if (entry === undefined) return
  if (
    !isRecord(entry) ||
    typeof entry.simple !== 'string' ||
    !isRecord(entry.formData) ||
    typeof entry.expires !== 'number' ||
    !Number.isFinite(entry.expires)
  ) {
    clearClipboard()
    throw new Error('复制的数据已损坏，请重新复制')
  }
  if (entry.expires <= Date.now()) {
    clearClipboard()
    return
  }
  return { simple: entry.simple, formData: entry.formData }
}
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* 非安全上下文尝试传统复制。 */
  }
  if (typeof document.execCommand !== 'function') return false
  const active = document.activeElement
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.style.cssText = 'position:fixed;left:-9999px;top:0'
  document.body.appendChild(textarea)
  textarea.select()
  try {
    return document.execCommand('copy')
  } finally {
    textarea.remove()
    if (active instanceof HTMLElement) active.focus()
  }
}
