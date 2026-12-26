import type { Ref } from 'vue'
export interface DzsLicensePlateKeyboardProps {
  modelValue?: string
  visible?: boolean
  bottom?: string
  allowPoliceO?: boolean
  maxLength?: number
  /** 遮罩从该元素的下边缘开始，页面上方不会变暗；不传时不显示背景遮罩。 */
  overlayTarget?: string | HTMLElement | null
}
export interface DzsLicensePlateKeyboardExpose {
  show(): void
  hide(): void
  toggle(): void
  append(value: string): void
  removeLast(): void
  validatePlateNumber(value?: string): boolean
  refreshOverlay(): void
  plateNumber: Ref<string>
}
