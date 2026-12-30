export type DzsVerificationCodeType = 'number' | 'alphanumeric' | 'text'

export interface DzsVerificationCodeInputProps {
  modelValue?: string
  /** 验证码位数，限制在 1–12 之间。 */
  length?: number
  type?: DzsVerificationCodeType
  autofocus?: boolean
  disabled?: boolean
  readonly?: boolean
  ariaLabel?: string
  /** 用户填满时调用。返回 false 或抛错表示验证失败。 */
  verifyFun?: (code: string) => boolean | void | Promise<boolean | void>
  showSend?: boolean
  sendPosition?: 'bottom' | 'right'
  /** 发送成功后的倒计时秒数，0 表示不倒计时。 */
  countdown?: number
  /** 返回 false 或抛错时允许立即重试。 */
  sendFun?: () => boolean | void | Promise<boolean | void>
}

export interface DzsVerificationCodeInputExpose {
  focus(index?: number): void
  blur(): void
  clear(): void
}
