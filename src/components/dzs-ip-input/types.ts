export interface DzsIpInputProps {
  modelValue?: string
  value?: string
  disabled?: boolean
  readonly?: boolean
  size?: '' | 'small' | 'default' | 'large'
  placeholder?: string
  ariaLabel?: string
}
export interface DzsIpInputExpose {
  focus(index?: number): void
  blur(): void
  clear(): void
  validate(): boolean
}
