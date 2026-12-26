import type { Directive, DirectiveBinding } from 'vue'
import type { DzsDebounceBinding, DzsDirectiveCallback } from './types'

interface State { listener: (event: Event) => void; timer?: ReturnType<typeof setTimeout>; value: DzsDebounceBinding }
const states = new WeakMap<HTMLElement, State>()

function callbackOf(value: DzsDebounceBinding): DzsDirectiveCallback | undefined {
  return typeof value === 'function' ? value : typeof value === 'object' ? value.callback : undefined
}
function delayOf(value: DzsDebounceBinding) {
  return Math.max(0, typeof value === 'number' ? value : typeof value === 'object' ? value.time ?? 500 : 500)
}
function eventOf(el: HTMLElement, value: DzsDebounceBinding) {
  if (typeof value === 'object' && typeof value.event === 'string') return value.event
  if (typeof value === 'object' && value.type) return value.type
  return el.matches('input, textarea, select') ? 'input' : 'click'
}
function attach(el: HTMLElement, binding: DirectiveBinding<DzsDebounceBinding>) {
  const old = states.get(el)
  if (old) { el.removeEventListener(eventOf(el, old.value), old.listener); clearTimeout(old.timer) }
  const value = binding.value
  const state: State = {
    value,
    listener: event => {
      clearTimeout(state.timer)
      state.timer = setTimeout(() => callbackOf(state.value)?.(event), delayOf(state.value))
    },
  }
  states.set(el, state)
  el.addEventListener(eventOf(el, value), state.listener)
}

export const debounceDirective: Directive<HTMLElement, DzsDebounceBinding> = {
  mounted: attach,
  updated(el, binding) { if (binding.value !== binding.oldValue) attach(el, binding) },
  beforeUnmount(el) {
    const state = states.get(el)
    if (!state) return
    el.removeEventListener(eventOf(el, state.value), state.listener)
    clearTimeout(state.timer)
    states.delete(el)
  },
}
