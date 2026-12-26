import type { Directive, DirectiveBinding } from 'vue'
import type { DzsDirectiveCallback, DzsThrottleBinding } from './types'

interface State { listener: (event: Event) => void; lastRun: number; value: DzsThrottleBinding }
const states = new WeakMap<HTMLElement, State>()

function callbackOf(value: DzsThrottleBinding): DzsDirectiveCallback | undefined {
  return typeof value === 'function' ? value : typeof value === 'object' ? value.callback : undefined
}
function delayOf(value: DzsThrottleBinding) {
  return Math.max(0, typeof value === 'number' ? value : typeof value === 'object' ? value.time ?? 500 : 500)
}
function eventOf(el: HTMLElement, value: DzsThrottleBinding) {
  if (typeof value === 'object' && typeof value.event === 'string') return value.event
  if (typeof value === 'object' && value.type) return value.type
  return el.matches('input, textarea, select') ? 'input' : 'click'
}
function attach(el: HTMLElement, binding: DirectiveBinding<DzsThrottleBinding>) {
  const old = states.get(el)
  if (old) el.removeEventListener(eventOf(el, old.value), old.listener)
  const state: State = {
    value: binding.value,
    lastRun: Number.NEGATIVE_INFINITY,
    listener: event => {
      const now = Date.now()
      if (now - state.lastRun < delayOf(state.value)) return
      state.lastRun = now
      callbackOf(state.value)?.(event)
    },
  }
  states.set(el, state)
  el.addEventListener(eventOf(el, state.value), state.listener)
}

export const throttleDirective: Directive<HTMLElement, DzsThrottleBinding> = {
  mounted: attach,
  updated(el, binding) { if (binding.value !== binding.oldValue) attach(el, binding) },
  beforeUnmount(el) {
    const state = states.get(el)
    if (!state) return
    el.removeEventListener(eventOf(el, state.value), state.listener)
    states.delete(el)
  },
}
