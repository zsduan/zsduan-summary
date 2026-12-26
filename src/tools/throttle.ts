import { debounce } from './debounce'
import type { Debounced } from './debounce'

export interface ThrottleOptions {
  leading?: boolean
  trailing?: boolean
}

/**
 * 每个时间窗口最多执行一次，保留最近一次参数和 this。
 * @param fn 待节流函数。
 * @param wait 时间窗口毫秒数。
 * @param options 首次和末次执行开关，默认均开启。
 * @returns 带 cancel、flush、pending 的节流函数。
 * @example const onScroll = throttle((position: number) => position, 100)
 */
export function throttle<F extends (...args: never[]) => unknown>(fn: F, wait = 0, options: ThrottleOptions = {}): Debounced<F> {
  if (options.leading === false && options.trailing === false) {
    const noop = (() => undefined) as unknown as Debounced<F>
    noop.cancel = () => {}
    noop.flush = () => undefined
    noop.pending = () => false
    return noop
  }
  return debounce(fn, wait, { leading: options.leading ?? true, trailing: options.trailing ?? true, maxWait: wait })
}
