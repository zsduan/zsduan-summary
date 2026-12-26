export interface DzsNoticeBarProps {
  modelValue?: boolean
  text?: string
  icon?: string
  imgSrc?: string
  closeIcon?: string
  closeImgSrc?: string
  speed?: number | string
  isMove?: boolean
  isEline?: boolean
  showIcon?: boolean
  showCloseIcon?: boolean
  color?: string
  backgroundColor?: string
  type?: 'info' | 'success' | 'warning' | 'error'
}
export interface DzsNoticeBarExpose { closeNoticeBar(): void; open(): void }
