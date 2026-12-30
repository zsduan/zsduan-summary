<template>
  <div
    class="dzs-verification-code-input"
    :class="'dzs-verification-code-input--' + sendPosition"
    role="group"
    :aria-label="ariaLabel"
  >
    <div class="dzs-verification-code-input__fields">
      <input
        v-for="(char, index) in cells"
        :key="index"
        ref="inputs"
        class="dzs-verification-code-input__cell"
        :value="char"
        :type="numeric ? 'tel' : 'text'"
        :inputmode="numeric ? 'numeric' : 'text'"
        :pattern="numeric ? '[0-9]*' : undefined"
        :autocomplete="index === 0 ? 'one-time-code' : 'off'"
        autocapitalize="off"
        autocorrect="off"
        :spellcheck="false"
        :disabled="disabled"
        :readonly="readonly"
        :aria-label="`${ariaLabel}第 ${index + 1} 位，共 ${count} 位`"
        @focus="selectCell"
        @click="selectCell"
        @input="onInput($event, index)"
        @compositionend="onInput($event, index)"
        @paste="paste($event, index)"
        @keydown="keydown($event, index)"
        @beforeinput="beforeInput($event, index)"
      />
    </div>
    <DzsButton
      v-if="showSend"
      class="dzs-verification-code-input__send"
      type="primary"
      plain
      :loading="sending"
      loading-text="发送中"
      :disabled="disabled || readonly || remaining > 0"
      @click="send"
    >
      {{ remaining ? remaining + ' 秒后重发' : '发送验证码' }}
    </DzsButton>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { DzsButton } from '../dzs-button'
import type { DzsVerificationCodeInputExpose, DzsVerificationCodeInputProps } from './types'

defineOptions({ name: 'DzsVerificationCodeInput' })
const props = withDefaults(defineProps<DzsVerificationCodeInputProps>(), {
  modelValue: '',
  length: 4,
  type: 'number',
  ariaLabel: '验证码',
  sendPosition: 'bottom',
  countdown: 60,
})
const emit = defineEmits<{
  (event: 'update:modelValue' | 'change' | 'complete', code: string): void
  (event: 'verify-success', code: string): void
  (event: 'verify-error' | 'send-error', error: unknown): void
  (event: 'send'): void
}>()

const count = computed(() =>
  Number.isFinite(props.length) ? Math.min(12, Math.max(1, Math.trunc(props.length))) : 4,
)
const numeric = computed(() => props.type === 'number')
const locked = computed(() => props.disabled || props.readonly)
const inputs = ref<HTMLInputElement[]>([])
let revision = 0

function characters(value: string) {
  const result: string[] = []
  for (const char of value) {
    if (numeric.value && !/[0-9]/.test(char)) continue
    if (props.type === 'alphanumeric' && !/[a-zA-Z0-9]/.test(char)) continue
    if (char === '\n' || char === '\r') continue
    result.push(char)
    if (result.length === count.value) break
  }
  return result
}
function split(value: string) {
  const chars = characters(value)
  return Array.from({ length: count.value }, (_, index) => chars[index] ?? '')
}
const cells = ref(split(props.modelValue))
watch(
  [() => props.modelValue, count, () => props.type],
  ([value, length, type], [previous, oldLength, oldType]) => {
    const code = cells.value.join('')
    const resized = length !== oldLength || type !== oldType
    // v-model 回写时保留用户在中间删除的一格。
    if (!resized && value === code) return
    revision++
    cells.value = split(value !== previous ? value : code)
    if (resized && value === previous && cells.value.join('') !== code)
      emit('update:modelValue', cells.value.join(''))
  },
)

function focus(index = 0) {
  if (props.disabled) return
  const node = inputs.value[Math.max(0, Math.min(count.value - 1, index))]
  node?.focus()
  node?.select()
}
function selectCell(event: Event) {
  const input = event.currentTarget as HTMLInputElement
  if (input.value) input.select()
}
function blur() {
  inputs.value.forEach((input) => input.blur())
}
onMounted(() => {
  if (props.autofocus) focus()
})
watch(
  () => props.autofocus,
  (enabled) => {
    if (enabled) focus()
  },
  { flush: 'post' },
)

async function verify(code: string, version: number) {
  if (!props.verifyFun) return
  try {
    const result = await props.verifyFun(code)
    if (version !== revision) return
    if (result === false) emit('verify-error', false)
    else emit('verify-success', code)
  } catch (error) {
    if (version === revision) emit('verify-error', error)
  }
}
function publish(next: string[]) {
  if (next.every((char, index) => char === cells.value[index])) return
  cells.value = next
  revision++
  const code = next.join('')
  emit('update:modelValue', code)
  emit('change', code)
  if (next.every(Boolean)) {
    emit('complete', code)
    void verify(code, revision)
  }
}
function clear() {
  publish(split(''))
}
function fill(value: string, index: number) {
  const chars = characters(value)
  if (!chars.length) return
  // 短信自动填充或粘贴整串时，从第一格开始写入。
  const start = chars.length === count.value ? 0 : index
  const next = cells.value.slice()
  const end = Math.min(start + chars.length, count.value)
  for (let i = start; i < end; i++) next[i] = chars[i - start]
  publish(next)
  focus(end)
}
function remove(index: number) {
  const next = cells.value.slice()
  next[index] = ''
  publish(next)
  focus(index)
}
function onInput(event: Event, index: number) {
  const input = event.currentTarget as HTMLInputElement
  const edit = event as InputEvent
  if (edit.isComposing) return
  const value = input.value
  if (!locked.value) {
    if (!value) remove(index)
    else fill(edit.inputType === 'insertText' && edit.data ? edit.data : value, index)
  }
  input.value = cells.value[index]
}
function paste(event: ClipboardEvent, index: number) {
  if (locked.value || !event.clipboardData) return
  event.preventDefault()
  fill(event.clipboardData.getData('text/plain'), index)
}
function keydown(event: KeyboardEvent, index: number) {
  if (locked.value || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    focus(index + (event.key === 'ArrowLeft' ? -1 : 1))
  } else if (event.key === 'Backspace' || event.key === 'Delete') {
    event.preventDefault()
    remove(event.key === 'Backspace' && !cells.value[index] && index > 0 ? index - 1 : index)
  }
}
// 部分软键盘退格时只触发 beforeinput。
function beforeInput(event: InputEvent, index: number) {
  if (locked.value || event.isComposing || event.inputType !== 'deleteContentBackward') return
  if (index > 0 && !cells.value[index]) {
    event.preventDefault()
    remove(index - 1)
  }
}

const sending = ref(false)
const remaining = ref(0)
let timer: ReturnType<typeof setInterval> | undefined
let disposed = false
function startCountdown() {
  const seconds = Number.isFinite(props.countdown) ? Math.trunc(props.countdown) : 60
  if (seconds <= 0) return
  remaining.value = seconds
  const deadline = Date.now() + seconds * 1000
  timer = setInterval(() => {
    remaining.value = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
    if (!remaining.value) clearInterval(timer)
  }, 1000)
}
async function send() {
  if (locked.value || sending.value || remaining.value) return
  sending.value = true
  try {
    emit('send')
    const result = await props.sendFun?.()
    if (disposed) return
    if (result === false) emit('send-error', false)
    else startCountdown()
  } catch (error) {
    if (!disposed) emit('send-error', error)
  } finally {
    sending.value = false
  }
}
onBeforeUnmount(() => {
  disposed = true
  revision++
  clearInterval(timer)
})
defineExpose<DzsVerificationCodeInputExpose>({ focus, blur, clear })
</script>
