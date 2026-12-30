export type DzsDirectiveCallback = (event: Event) => void
export type DzsDebounceBinding = number | DzsDirectiveCallback | {
  time?: number
  event?: string
  callback?: DzsDirectiveCallback
}
export type DzsThrottleBinding = number | DzsDirectiveCallback | {
  time?: number
  event?: string
  callback?: DzsDirectiveCallback
}
export interface DzsVersionSuffixRule { name: string; desc?: string; isHide?: boolean }
export interface DzsVersionControlOptions {
  currentVersion?: string
  suffixRules?: DzsVersionSuffixRule[]
  isDev?: boolean
}
export type DzsLongpressHandler = (event: PointerEvent) => void

export interface DzsResizeInfo {
  el: HTMLElement
  contentRect: DOMRectReadOnly
  width: number
  height: number
  clientWidth: number
  clientHeight: number
  offsetWidth: number
  offsetHeight: number
  scrollWidth: number
  scrollHeight: number
}
export type DzsResizeHandler = (info: DzsResizeInfo) => void

export interface DzsPhoneFormatOptions {
  /** 输入时返回不含分隔符的号码。开启校验后，未通过校验时返回空字符串。 */
  callback?: (digits: string) => void
  /** 自动校验手机号、带区号的座机号和 400 号码，默认关闭。 */
  verify?: boolean
}

export interface DzsHighlightOptions {
  /** 要匹配的关键词。 */
  title: string
  /** 高亮背景色，支持合法的 CSS 颜色值。 */
  background?: string
}
export type DzsHighlightBinding = string | DzsHighlightOptions
