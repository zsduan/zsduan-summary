import type { Directive, DirectiveBinding } from 'vue'
import type { DzsPhoneFormatOptions } from './types'

const configs = new WeakMap<HTMLElement, DzsPhoneFormatOptions | undefined>()
const inputResults = new WeakMap<Event, string>()
const invalidMessage = '请输入正确的手机号、带区号的座机号或 400 号码'

function getInput(el: HTMLElement) {
  return el instanceof HTMLInputElement ? el : el.querySelector('input')
}

function format(digits: string, area?: string) {
  if (area) return [digits.slice(0, area.length), digits.slice(area.length)].filter(Boolean).join('-')
  const split = digits.startsWith('400') ? 6 : 7
  return [digits.slice(0, 3), digits.slice(3, split), digits.slice(split)].filter(Boolean).join('-')
}

function isValid(digits: string, area?: string) {
  if (area) return /^\d{7,8}$/.test(digits.slice(area.length))
  return /^1[3-9]\d{9}$/.test(digits) || /^400\d{7}$/.test(digits)
}

function clearError(input: HTMLInputElement) {
  if (input.validationMessage === invalidMessage) input.setCustomValidity('')
}

function formatInput(input: HTMLInputElement, options?: DzsPhoneFormatOptions) {
  const { value, selectionStart } = input
  const digits = value.replace(/\D/g, '')
  const area = digits.match(/^(?:010|02\d|0[3-9]\d{2})/)?.[0]
  // 无参时保留原有的长度限制。对象用法保留完整输入，避免把超长号码截成有效号码。
  const maxLength = area ? area.length + 8 : digits.startsWith('400') ? 10 : 11
  const raw = options ? digits : digits.slice(0, maxLength)
  const formatted = format(raw, area)
  if (formatted !== value) {
    input.value = formatted
    if (selectionStart !== null) {
      const count = value.slice(0, selectionStart).replace(/\D/g, '').length
      const caret = format(raw.slice(0, count), area).length
      input.setSelectionRange(caret, caret)
    }
  }

  if (options?.verify === true && raw && !isValid(raw, area)) {
    if (!input.validity.customError) input.setCustomValidity(invalidMessage)
    return ''
  }
  clearError(input)
  return raw
}

function onInputCapture(this: HTMLElement, event: Event) {
  if ((event as InputEvent).isComposing || !(event.target instanceof HTMLInputElement)) return
  const options = configs.get(this)
  const digits = formatInput(event.target, options)
  if (options?.callback) inputResults.set(event, digits)
}

function onInput(this: HTMLElement, event: Event) {
  const digits = inputResults.get(event)
  if (digits === undefined) return
  inputResults.delete(event)
  configs.get(this)?.callback?.(digits)
}

function update(el: HTMLElement, { value }: DirectiveBinding<DzsPhoneFormatOptions | undefined>) {
  configs.set(el, value)
  const input = getInput(el)
  if (input) formatInput(input, value)
}

// 删除分隔符时同时选中相邻数字，避免格式化后光标卡在短横线上。
function onBeforeInput(event: Event) {
  const input = event.target
  if (!(input instanceof HTMLInputElement)) return
  const { selectionStart: caret, selectionEnd, value } = input
  if (caret === null || caret !== selectionEnd) return
  const { inputType } = event as InputEvent
  if (inputType === 'deleteContentBackward' && caret >= 2 && value[caret - 1] === '-') {
    input.setSelectionRange(caret - 2, caret)
  }
  if (inputType === 'deleteContentForward' && value[caret] === '-') input.setSelectionRange(caret, caret + 2)
}

export const phoneFormatDirective: Directive<HTMLElement, DzsPhoneFormatOptions | undefined> = {
  deep: true,
  mounted(el, binding) {
    update(el, binding)
    // 捕获阶段只格式化。等 v-model 读取新值后再回调，避免回调触发重绘时旧值覆盖输入。
    el.addEventListener('input', onInputCapture, true)
    el.addEventListener('input', onInput)
    el.addEventListener('beforeinput', onBeforeInput, true)
  },
  updated: update,
  beforeUnmount(el) {
    const input = getInput(el)
    if (input) clearError(input)
    configs.delete(el)
    el.removeEventListener('input', onInputCapture, true)
    el.removeEventListener('input', onInput)
    el.removeEventListener('beforeinput', onBeforeInput, true)
  },
}
