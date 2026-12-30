import type { Directive, VNode } from 'vue'

type Button = HTMLButtonElement | HTMLInputElement
interface State {
  duration: number
  disabled: boolean
  timer?: ReturnType<typeof setTimeout>
  disableTimer?: ReturnType<typeof setTimeout>
  click: (event: Event) => void
}

const states = new WeakMap<Button, State>()

function duration(value?: number) {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : 1000
}

function isDisabled(vnode: VNode) {
  return vnode.props?.disabled === '' || Boolean(vnode.props?.disabled)
}

export const preventReClickDirective: Directive<Button, number | undefined> = {
  mounted(el, { value }, vnode) {
    const state: State = {
      duration: duration(value),
      disabled: isDisabled(vnode),
      click(event) {
        if (state.timer !== undefined || el.disabled) {
          event.preventDefault()
          event.stopImmediatePropagation()
          return
        }
        // 表单提交依赖本次点击的默认行为，先锁定重复事件，待提交后再禁用。
        if (el.form && el.type === 'submit') {
          state.disableTimer = setTimeout(() => {
            state.disableTimer = undefined
            el.disabled = true
          }, 0)
        } else {
          el.disabled = true
        }
        state.timer = setTimeout(() => {
          state.timer = undefined
          el.disabled = state.disabled
        }, state.duration)
      },
    }
    states.set(el, state)
    el.addEventListener('click', state.click, true)
  },
  updated(el, { value }, vnode) {
    const state = states.get(el)
    if (!state) return
    state.duration = duration(value)
    state.disabled = isDisabled(vnode)
    if (state.timer !== undefined && state.disableTimer === undefined) el.disabled = true
  },
  beforeUnmount(el) {
    const state = states.get(el)
    if (!state) return
    clearTimeout(state.timer)
    clearTimeout(state.disableTimer)
    el.removeEventListener('click', state.click, true)
    if (state.timer !== undefined) el.disabled = state.disabled
    states.delete(el)
  },
}
