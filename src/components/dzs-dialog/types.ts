import type { Ref } from 'vue'
import type { DialogProps } from 'element-plus'

export type DzsDialogOptions = Partial<Omit<DialogProps, 'modelValue' | 'fullscreen' | 'width' | 'title'>> & Record<string, unknown>
export interface DzsDialogProps {
  modelValue?: boolean
  /** 兼容原组件 v-model:is-show / v-model:isShow。 */
  isShow?: boolean
  title?: string
  width?: string | number
  height?: string | number
  options?: DzsDialogOptions
  fullscreen?: boolean
  showFullscreen?: boolean
  backgroundColor?: string
  fontColor?: string
  draggable?: boolean
  resizable?: boolean
  minWidth?: number
}
export interface DzsDialogExpose {
  isFullscreen: Ref<boolean>
  open(): void
  close(): void
  openFullscreen(): void
  closeFullscreen(): void
  toggleFullscreen(): void
}
