import type { Component } from 'vue'
import type { DzsUploadFileItem, FileUploadHandler } from '../dzs-upload-file'

export type DzsMultimodalQuality = 'low' | 'medium' | 'high' | 'ultra'

export interface DzsMultimodalShortcut {
  label: string
  /** 点击后填入的文本，默认使用 label。 */
  value?: string
  icon?: 'hot' | 'promotion' | Component
}

export interface DzsMultimodalModel {
  value: string
  label: string
  /** 仅在下拉菜单中显示的模型说明。 */
  description?: string
  /** 开启质量选择后，省略表示全部档位，空数组表示此模型不支持质量选择。 */
  qualities?: DzsMultimodalQuality[]
}

export interface DzsMentionOption {
  value: string
  label: string
  description?: string
}

export interface DzsMentionContext {
  keyword: string
  start: number
  end: number
  select(option: DzsMentionOption): void
  close(): void
}

export interface DzsMultimodalInputProps {
  modelValue?: string
  placeholder?: string
  disabled?: boolean
  shortcuts?: DzsMultimodalShortcut[]
  models?: DzsMultimodalModel[]
  model?: string
  showQuality?: boolean
  quality?: DzsMultimodalQuality
  action?: string
  uploadFun?: FileUploadHandler
  fileType?: string[]
  multiple?: boolean
  limit?: number
  maxSize?: number
  showSend?: boolean
  sendIcon?: Component
  showStop?: boolean
  mentions?: DzsMentionOption[]
  maxLength?: number
  showWordLimit?: boolean | 'auto'
  wordLimitThreshold?: number
}

export interface DzsMultimodalMessage {
  text: string
  model?: string
  quality?: DzsMultimodalQuality
  files: DzsUploadFileItem[]
}

export interface DzsMultimodalSendScope {
  send(): void
  canSend: boolean
}

export interface DzsMultimodalInputExpose {
  focus(): void
  blur(): void
  clear(): void
  send(): void
  clearFiles(): void
  getFiles(): DzsUploadFileItem[]
}
