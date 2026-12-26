import type { DzsFormData } from './types'

export function simpleHash(text: string) {
  let hash = 0
  for (let index = 0; index < text.length; index++) hash = ((hash << 5) - hash + text.charCodeAt(index)) | 0
  return hash.toString(16)
}
export interface FormClipboard { simple: string; formData: DzsFormData }
let memory: FormClipboard | undefined
export function saveClipboard(payload: FormClipboard) {
  memory = payload
  try { localStorage.setItem('dzs-ui:form-clipboard:v1', JSON.stringify(payload)) } catch { /* 文件协议或禁用存储时仍支持本页粘贴。 */ }
}
export function readClipboard(): FormClipboard | undefined {
  let stored: string | null = null
  try { stored = localStorage.getItem('dzs-ui:form-clipboard:v1') } catch { return memory }
  if (!stored) return memory
  try {
    const parsed: unknown = JSON.parse(stored)
    if (!parsed || typeof parsed !== 'object' || typeof (parsed as FormClipboard).simple !== 'string' || !(parsed as FormClipboard).formData || typeof (parsed as FormClipboard).formData !== 'object') throw new Error()
    return parsed as FormClipboard
  } catch { throw new Error('复制的数据已损坏，请重新复制') }
}
export async function copyToClipboard(text: string): Promise<boolean> {
  try { if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return true } } catch { /* 非安全上下文尝试传统复制。 */ }
  if (typeof document.execCommand !== 'function') return false
  const active = document.activeElement
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.style.cssText = 'position:fixed;left:-9999px;top:0'
  document.body.appendChild(textarea)
  textarea.select()
  try { return document.execCommand('copy') } finally { textarea.remove(); if (active instanceof HTMLElement) active.focus() }
}
