import type { Ref } from 'vue'
export interface DzsIdentifyingCodeCanvansProps {
  modelValue?: string
  value?: string
  codeArr?: Array<string | number>
  uppercase?: boolean
  /** 比较时是否区分大小写，默认 false；不影响图片中的字符。 */
  caseSensitive?: boolean
  length?: number
  width?: number
  height?: number
  disabled?: boolean
}
export interface DzsIdentifyingCodeCanvansExpose {
  canvasRef: Ref<HTMLCanvasElement | undefined>
  generateCode(): string
  getCode(): string
  compare(value: string): boolean
}
