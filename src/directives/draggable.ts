import type { Directive } from 'vue'
import { trackPointerDrag } from '../shared/pointer-drag'

const states = new WeakMap<HTMLElement, { enable: (enabled: boolean) => void; cleanup: () => void }>()

export const draggableDirective: Directive<HTMLElement, boolean | undefined> = {
  mounted(el, { value, modifiers }) {
    const { cursor, touchAction, userSelect, translate } = el.style
    let x = 0
    let y = 0
    let stop: (() => void) | undefined

    function start(event: PointerEvent) {
      if (event.button !== 0 || (event.pointerType === 'touch' && !event.isPrimary)) return
      const control = (event.target as Element).closest('button, a, input, textarea, select, [contenteditable]')
      if (control && control !== el && el.contains(control)) return
      event.preventDefault()
      stop?.()
      const rect = el.getBoundingClientRect()
      const bounds =
        modifiers.parent && el.parentElement
          ? el.parentElement.getBoundingClientRect()
          : { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight }
      const startX = x
      const startY = y
      stop = trackPointerDrag(event, (dx, dy) => {
        x = startX + Math.max(bounds.left - rect.left, Math.min(dx, bounds.right - rect.right))
        y = startY + Math.max(bounds.top - rect.top, Math.min(dy, bounds.bottom - rect.bottom))
        el.style.translate = `${x}px ${y}px`
      })
    }

    function enable(enabled: boolean) {
      if (enabled) {
        Object.assign(el.style, { cursor: 'move', touchAction: 'none', userSelect: 'none' })
        el.addEventListener('pointerdown', start)
      } else {
        stop?.()
        el.removeEventListener('pointerdown', start)
        Object.assign(el.style, { cursor, touchAction, userSelect })
      }
    }
    enable(value !== false)
    states.set(el, {
      enable,
      cleanup() {
        enable(false)
        el.style.translate = translate
      },
    })
  },
  updated(el, { value, oldValue }) {
    if (value !== oldValue) states.get(el)?.enable(value !== false)
  },
  beforeUnmount(el) {
    states.get(el)?.cleanup()
    states.delete(el)
  },
}
