import type { Directive } from 'vue'
import type { DzsResizeHandler } from './types'

interface State {
  observer: ResizeObserver
  handler: DzsResizeHandler
}

const states = new WeakMap<HTMLElement, State>()

export const resizeDirective: Directive<HTMLElement, DzsResizeHandler> = {
  mounted(el, { value }) {
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(([entry]) => {
      const handler = states.get(el)?.handler
      if (!entry || typeof handler !== 'function') return
      const { contentRect } = entry
      const { clientWidth, clientHeight, offsetWidth, offsetHeight, scrollWidth, scrollHeight } = el
      handler({
        el,
        contentRect,
        width: contentRect.width,
        height: contentRect.height,
        clientWidth,
        clientHeight,
        offsetWidth,
        offsetHeight,
        scrollWidth,
        scrollHeight,
      })
    })
    states.set(el, { observer, handler: value })
    observer.observe(el)
  },
  updated(el, { value }) {
    const state = states.get(el)
    if (state) state.handler = value
  },
  beforeUnmount(el) {
    states.get(el)?.observer.disconnect()
    states.delete(el)
  },
}
