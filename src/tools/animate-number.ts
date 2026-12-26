export interface AnimateNumberOptions {
  start?: number
  end: number
  duration?: number
  element?: HTMLElement
  id?: string
  success?: () => void
  fail?: (error: Error) => void
}

/** 以缓动动画更新元素数字；返回取消动画的函数。 */
export default function animateNumber(options: AnimateNumberOptions): () => void {
  const element = options.element ?? (options.id ? document.getElementById(options.id) : null)
  if (!element) {
    const error = new Error('需要传入 element 或有效的 id')
    options.fail?.(error)
    throw error
  }
  const start = options.start ?? (Number.parseFloat(element.textContent || '') || 0)
  const end = options.end
  const duration = Math.max(0, options.duration ?? 1000)
  let frame = 0
  let began = 0
  const tick = (now: number) => {
    if (!began) began = now
    const progress = duration === 0 ? 1 : Math.min(1, (now - began) / duration)
    const eased = progress < 0.5 ? 2 * progress * progress : 1 - (-2 * progress + 2) ** 2 / 2
    element.textContent = String(Math.round(start + (end - start) * eased))
    if (progress < 1) frame = requestAnimationFrame(tick)
    else options.success?.()
  }
  frame = requestAnimationFrame(tick)
  return () => cancelAnimationFrame(frame)
}
