<template>
  <div class="dzs-ip-input ip-input" role="group" :aria-label="ariaLabel" :class="{ 'is-disabled': disabled }">
    <template v-for="(_, index) in segments" :key="index">
      <el-input :ref="segmentRefs[index]" :model-value="segments[index]" :disabled="disabled" :readonly="readonly" :size="size" :placeholder="placeholder" :aria-label="`${ariaLabel}第 ${index + 1} 段`" inputmode="numeric" autocomplete="off" :maxlength="3" class="dzs-ip-input__segment"
        @update:model-value="input(String($event), index)" @keydown="keydown($event, index)" @paste="paste($event, index)" />
      <span v-if="index < 3" class="dzs-ip-input__dot" aria-hidden="true">.</span>
    </template>
  </div>
</template>
<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import type { DzsIpInputExpose, DzsIpInputProps } from './types'
defineOptions({ name: 'DzsIpInput' })
const props = withDefaults(defineProps<DzsIpInputProps>(), { modelValue: undefined, value: undefined, disabled: false, readonly: false, size: '', placeholder: '', ariaLabel: 'IPv4 地址' })
const emit = defineEmits<{
  (event: 'update:modelValue' | 'update:value' | 'input' | 'change' | 'invalid', value: string): void
}>()
interface SegmentInput { input?: HTMLInputElement; focus(): void; blur(): void }
const inputs: Array<SegmentInput | null> = []
const segmentRefs = [0, 1, 2, 3].map(index => (value: unknown) => setInput(value, index))
const segments = ref(['', '', '', ''])
const clean = (value: string) => { const digits = value.replace(/\D/g, '').slice(0, 3); return digits ? String(Math.min(255, Number(digits))) : '' }
watch(() => props.modelValue ?? props.value ?? '', value => { const parts = value.split('.'); segments.value = Array.from({ length: 4 }, (_, index) => clean(parts[index] ?? '')) }, { immediate: true })
function setInput(value: unknown, index: number) { inputs[index] = value as SegmentInput | null }
function serialize() { return segments.value.every(value => !value) ? '' : segments.value.join('.') }
function publish() { const value = serialize(); emit('update:modelValue', value); emit('update:value', value); emit('input', value); emit('change', value) }
function focus(index = 0) { inputs[Math.max(0, Math.min(3, index))]?.focus() }
function move(index: number, end = false) { if (index < 0 || index > 3) return; void nextTick(() => { focus(index); const node = inputs[index]?.input; const position = end ? node?.value.length ?? 0 : 0; node?.setSelectionRange(position, position) }) }
function input(value: string, index: number) {
  if (props.disabled || props.readonly) return
  const caret = inputs[index]?.input?.selectionStart
  const next = clean(value)
  if (segments.value[index] !== next) { segments.value[index] = next; publish() }
  if (/^\d{3}$/.test(value) && caret === value.length) move(index + 1)
}
function keydown(event: KeyboardEvent, index: number) {
  if (props.disabled || props.readonly || event.isComposing) return
  const node = inputs[index]?.input
  if ((event.key === '.' || event.key === 'Decimal') && segments.value[index]) { event.preventDefault(); move(index + 1) }
  else if (event.key === 'Backspace' && !segments.value[index]) { event.preventDefault(); move(index - 1, true) }
  else if (event.key === 'ArrowLeft' && node?.selectionStart === 0 && node.selectionEnd === 0 && index > 0) { event.preventDefault(); move(index - 1, true) }
  else if (event.key === 'ArrowRight' && node?.selectionStart === node?.value.length && node?.selectionEnd === node?.value.length && index < 3) { event.preventDefault(); move(index + 1) }
}
function paste(event: ClipboardEvent, index: number) {
  if (props.disabled || props.readonly) return
  const text = event.clipboardData?.getData('text')?.trim() ?? ''
  if (/^\d{1,3}$/.test(text)) return
  event.preventDefault()
  const parts = text.split('.')
  if (parts.length !== 4 || !parts.every(value => /^\d{1,3}$/.test(value) && Number(value) <= 255)) { emit('invalid', text); return }
  segments.value = parts.map(value => String(Number(value)))
  publish(); move(Math.max(index, 3), true)
}
function blur() { inputs.forEach(input => input?.blur()) }
function clear() { if (serialize()) { segments.value = ['', '', '', '']; publish() } }
function validate() { return segments.value.every(value => /^\d{1,3}$/.test(value) && Number(value) <= 255) }
defineExpose<DzsIpInputExpose>({ focus, blur, clear, validate })
</script>
