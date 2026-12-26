export interface DebounceOptions {
  leading?: boolean
  trailing?: boolean
  maxWait?: number
}

export interface Debounced<F extends (...args: never[]) => unknown> {
  (this: ThisParameterType<F>, ...args: Parameters<F>): ReturnType<F> | undefined
  cancel(): void
  flush(): ReturnType<F> | undefined
  pending(): boolean
}

/**
 * 合并连续调用，保留最后一次参数和 this。支持取消、立即执行及最大等待时间。
 * @param fn 待执行函数。
 * @param wait 静默等待毫秒数，负数按 0 处理。
 * @param options 首次执行、末次执行及最大等待配置。
 * @returns 保留原函数参数与返回值类型的防抖函数。
 * @example const save = debounce((text: string) => text.trim(), 300, { maxWait: 1000 })
 */
export function debounce<F extends (...args: never[]) => unknown>(
  fn: F,
  wait = 0,
  options: DebounceOptions = {},
): Debounced<F> {
  const delay = Number.isFinite(wait) ? Math.max(0, wait) : 0
  const leading = options.leading ?? false
  const trailing = options.trailing ?? true
  const hasMax = options.maxWait !== undefined
  const maxWait = hasMax ? Math.max(delay, Number.isFinite(options.maxWait) ? options.maxWait! : delay) : 0
  let timer: ReturnType<typeof setTimeout> | undefined
  let lastArgs: Parameters<F> | undefined
  let lastThis: ThisParameterType<F> | undefined
  let lastCall: number | undefined
  let lastInvoke = 0
  let result: ReturnType<F> | undefined

  function invoke(time: number) {
    const args = lastArgs!
    const context = lastThis
    lastArgs = lastThis = undefined
    lastInvoke = time
    result = fn.apply(context, args) as ReturnType<F>
    return result
  }

  function shouldInvoke(time: number) {
    const sinceCall = time - (lastCall ?? 0)
    return lastCall === undefined || sinceCall >= delay || sinceCall < 0 || (hasMax && time - lastInvoke >= maxWait)
  }

  function trailingEdge(time: number) {
    timer = undefined
    if (trailing && lastArgs) return invoke(time)
    lastArgs = lastThis = undefined
    return result
  }

  function expire() {
    const time = Date.now()
    if (shouldInvoke(time)) return void trailingEdge(time)
    const remaining = delay - (time - (lastCall ?? 0))
    timer = setTimeout(expire, hasMax ? Math.min(remaining, maxWait - (time - lastInvoke)) : remaining)
  }

  const debounced = function (this: ThisParameterType<F>, ...args: Parameters<F>) {
    const time = Date.now()
    const ready = shouldInvoke(time)
    lastArgs = args
    lastThis = this
    lastCall = time
    if (ready) {
      if (timer === undefined) {
        lastInvoke = time
        timer = setTimeout(expire, delay)
        return leading ? invoke(time) : result
      }
      if (hasMax) {
        clearTimeout(timer)
        timer = setTimeout(expire, delay)
        return invoke(time)
      }
    }
    if (timer === undefined) timer = setTimeout(expire, delay)
    return result
  } as Debounced<F>

  debounced.cancel = () => {
    clearTimeout(timer)
    timer = lastCall = undefined
    lastArgs = lastThis = undefined
    lastInvoke = 0
  }
  debounced.flush = () => {
    if (timer === undefined) return result
    clearTimeout(timer)
    return trailingEdge(Date.now())
  }
  debounced.pending = () => timer !== undefined
  return debounced
}
