export interface DzsSlideVerificationProps {
  modelValue?: boolean
  isShow?: boolean
  errorRange?: number
  images?: string[]
  puzzleSize?: number
  successDelay?: number
  title?: string
  autoClose?: boolean
}
export interface DzsSlideVerificationExpose { show(): void; close(): void; reset(): void; verify(): boolean }
