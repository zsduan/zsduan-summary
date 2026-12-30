export interface DzsProgressColor {
  color: string
  percentage: number
}

export interface DzsProgressProps {
  percentage: number
  type?: 'line' | 'circle' | 'dashboard'
  strokeWidth?: number
  textInside?: boolean
  status?: 'success' | 'exception' | 'warning'
  indeterminate?: boolean
  duration?: number
  color?: string | ((percentage: number) => string) | Array<string | DzsProgressColor>
  width?: number
  showText?: boolean
  strokeLinecap?: 'butt' | 'round' | 'square'
  format?: (percentage: number) => string
  striped?: boolean
  stripedFlow?: boolean
}
