export interface DzsBacktopProps {
  target?: string | HTMLElement | null
  visibilityHeight?: number
  duration?: number
  right?: number | string
  bottom?: number | string
}
export interface DzsBacktopExpose { backToTop(): void; refresh(): void }
