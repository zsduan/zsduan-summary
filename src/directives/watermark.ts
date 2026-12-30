import type { Directive } from 'vue'
import { createWatermarkTiles } from '../shared/watermark'

interface State {
  layer: HTMLElement
  originalPosition?: string
  text: string
  rows: number
  cols: number
  observer?: ResizeObserver
}

const states = new WeakMap<HTMLElement, State>()

function clear(el: HTMLElement) {
  const state = states.get(el)
  if (!state) return
  state.observer?.disconnect()
  state.layer.remove()
  if (state.originalPosition !== undefined && el.style.position === 'relative') {
    el.style.position = state.originalPosition
  }
  states.delete(el)
}

function render(el: HTMLElement, text: string) {
  const rows = Math.max(1, Math.round(el.clientHeight / 100))
  const cols = Math.max(1, Math.round(el.clientWidth / 210))
  const state = states.get(el)
  if (!state) return
  if (state.layer.parentNode !== el) el.appendChild(state.layer)
  if (text === state.text && rows === state.rows && cols === state.cols) return
  Object.assign(state, { text, rows, cols })
  state.layer.replaceChildren(
    createWatermarkTiles(
      {
        watermark_txt: text,
        watermark_rows: rows,
        watermark_cols: cols,
        watermark_color: 'currentColor',
        watermark_alpha: 0.2,
      },
      true,
    ),
  )
}

function update(el: HTMLElement, value: string) {
  const text = typeof value === 'string' ? value.replace(/[\r\n\u2028\u2029]+/g, ' ').trim() : ''
  if (!text) return clear(el)
  if (!states.has(el)) {
    const layer = document.createElement('div')
    layer.className = 'dzs-watermark'
    layer.setAttribute('aria-hidden', 'true')
    Object.assign(layer.style, {
      position: 'absolute',
      inset: '0',
      pointerEvents: 'none',
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      userSelect: 'none',
      borderRadius: 'inherit',
      zIndex: '1',
    })
    const state: State = { layer, text, rows: 0, cols: 0 }
    const layout = getComputedStyle(el).position
    if (!layout || layout === 'static') {
      state.originalPosition = el.style.position
      el.style.position = 'relative'
    }
    states.set(el, state)
    if (typeof ResizeObserver !== 'undefined') {
      state.observer = new ResizeObserver(() => render(el, state.text))
      state.observer.observe(el)
    }
  }
  render(el, text)
}

export const watermarkDirective: Directive<HTMLElement, string> = {
  mounted(el, { value }) {
    update(el, value)
  },
  updated(el, { value }) {
    update(el, value)
  },
  beforeUnmount: clear,
}
