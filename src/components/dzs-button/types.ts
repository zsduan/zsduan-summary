import type { Component, Ref } from 'vue'

export type DzsButtonType = '' | 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
export type DzsButtonSize = '' | 'default' | 'large' | 'small' | 'medium' | 'mini'

export interface DzsButtonProps {
  type?: DzsButtonType
  size?: DzsButtonSize
  loading?: boolean
  disabled?: boolean
  /** 加载时替换默认插槽的文字；为空时保留原内容。 */
  loadingText?: string
  /** 兼容参考组件，额外 class 与原生 class 同时生效。 */
  className?: string
  plain?: boolean
  round?: boolean
  circle?: boolean
  text?: boolean
  nativeType?: 'button' | 'submit' | 'reset'
  /** 左侧图标组件，也可使用 icon-left 插槽。 */
  icon?: Component
}

export interface DzsButtonExpose {
  buttonRef: Ref<HTMLButtonElement | undefined>
  focus(): void
  blur(): void
}
