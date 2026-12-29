import type { Directive, DirectiveBinding } from 'vue'
import type { DzsDirectiveCallback, DzsThrottleBinding } from './types'

interface State { event: string; listener: (event: Event) => void; lastRun: number; value: DzsThrottleBinding }
const states = new WeakMap<HTMLElement, State>()

function callbackOf(value: DzsThrottleBinding): DzsDirectiveCallback | undefined {
  return typeof value === 'function' ? value : typeof value === 'object' ? value.callback : undefined
}
function delayOf(value: DzsThrottleBinding) {
  return Math.max(0, typeof value === 'number' ? value : typeof value === 'object' ? value.time ?? 500 : 500)
}
function eventOf(el: HTMLElement, value: DzsThrottleBinding) {
  if (typeof value === 'object' && typeof value.event === 'string') return value.event
  return el.matches('input, textarea, select') ? 'input' : 'click'
}
function attach(el: HTMLElement, binding: DirectiveBinding<DzsThrottleBinding>) {
  const old = states.get(el)
  const event = eventOf(el, binding.value)
  if (old?.event === event) {
    old.value = binding.value
    return
  }
  if (old) el.removeEventListener(old.event, old.listener)
  const state: State = {
    event,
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
  el.addEventListener(event, state.listener)
}

export const throttleDirective: Directive<HTMLElement, DzsThrottleBinding> = {
  deep: true,
  mounted: attach,
  updated: attach,
  beforeUnmount(el) {
    const state = states.get(el)
    if (!state) return
    el.removeEventListener(state.event, state.listener)
    states.delete(el)
  },
}
