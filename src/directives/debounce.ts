import type { Directive, DirectiveBinding } from 'vue'
import type { DzsDebounceBinding, DzsDirectiveCallback } from './types'

interface State { event: string; listener: (event: Event) => void; timer?: ReturnType<typeof setTimeout>; value: DzsDebounceBinding }
const states = new WeakMap<HTMLElement, State>()

function callbackOf(value: DzsDebounceBinding): DzsDirectiveCallback | undefined {
  return typeof value === 'function' ? value : typeof value === 'object' ? value.callback : undefined
}
function delayOf(value: DzsDebounceBinding) {
  return Math.max(0, typeof value === 'number' ? value : typeof value === 'object' ? value.time ?? 500 : 500)
}
function eventOf(el: HTMLElement, value: DzsDebounceBinding) {
  if (typeof value === 'object' && typeof value.event === 'string') return value.event
  return el.matches('input, textarea, select') ? 'input' : 'click'
}
function attach(el: HTMLElement, binding: DirectiveBinding<DzsDebounceBinding>) {
  const old = states.get(el)
  const value = binding.value
  const event = eventOf(el, value)
  if (old?.event === event) {
    old.value = value
    return
  }
  if (old) { el.removeEventListener(old.event, old.listener); clearTimeout(old.timer) }
  const state: State = {
    event,
    value,
    listener: event => {
      clearTimeout(state.timer)
      state.timer = setTimeout(() => callbackOf(state.value)?.(event), delayOf(state.value))
    },
  }
  states.set(el, state)
  el.addEventListener(event, state.listener)
}

export const debounceDirective: Directive<HTMLElement, DzsDebounceBinding> = {
  deep: true,
  mounted: attach,
  updated: attach,
  beforeUnmount(el) {
    const state = states.get(el)
    if (!state) return
    el.removeEventListener(state.event, state.listener)
    clearTimeout(state.timer)
    states.delete(el)
  },
}
