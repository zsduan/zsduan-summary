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
