import type { Directive, DirectiveBinding } from 'vue'
import type { DzsLongpressHandler } from './types'

interface State {
  handler: DzsLongpressHandler
  duration: number
  timer?: ReturnType<typeof setTimeout>
  startX: number
  startY: number
  sourceEvent?: PointerEvent
  cleanup: () => void
}
const states = new WeakMap<HTMLElement, State>()

function cancel(state: State) {
  clearTimeout(state.timer)
  state.timer = undefined
  state.sourceEvent = undefined
}

function attach(el: HTMLElement, binding: DirectiveBinding<DzsLongpressHandler>) {
  states.get(el)?.cleanup()
  const state = {} as State
  state.handler = binding.value
  state.duration = Math.max(0, Number(binding.arg) || 550)
  state.startX = 0
  state.startY = 0
  const onDown = (event: PointerEvent) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    cancel(state)
    state.startX = event.clientX
    state.startY = event.clientY
    state.sourceEvent = event
    state.timer = setTimeout(() => {
      const source = state.sourceEvent
      cancel(state)
      if (source) state.handler(source)
    }, state.duration)
  }
  const onMove = (event: PointerEvent) => {
    if (Math.abs(event.clientX - state.startX) > 10 || Math.abs(event.clientY - state.startY) > 10) cancel(state)
  }
  const onCancel = () => cancel(state)
  const onContextMenu = (event: Event) => event.preventDefault()
  state.cleanup = () => {
    cancel(state)
    el.removeEventListener('pointerdown', onDown)
    el.removeEventListener('pointermove', onMove)
    el.removeEventListener('pointerup', onCancel)
    el.removeEventListener('pointercancel', onCancel)
    el.removeEventListener('pointerleave', onCancel)
    el.removeEventListener('contextmenu', onContextMenu)
  }
  el.addEventListener('pointerdown', onDown)
  el.addEventListener('pointermove', onMove)
  el.addEventListener('pointerup', onCancel)
  el.addEventListener('pointercancel', onCancel)
  el.addEventListener('pointerleave', onCancel)
  el.addEventListener('contextmenu', onContextMenu)
  states.set(el, state)
}

export const longpressDirective: Directive<HTMLElement, DzsLongpressHandler> = {
  mounted: attach,
  updated(el, binding) {
    const state = states.get(el)
    const duration = Math.max(0, Number(binding.arg) || 550)
    if (!state || state.duration !== duration) attach(el, binding)
    else state.handler = binding.value
  },
  beforeUnmount(el) {
    states.get(el)?.cleanup()
    states.delete(el)
  },
}

export default longpressDirective
