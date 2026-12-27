<template>
  <div class="dzs-form__control dzs-item">
    <template v-if="details && !['uploadImg', 'uploadFile', 'editor', 'markdown'].includes(type)">
      <span v-if="type === 'color' && value" class="dzs-form__color" :style="{ backgroundColor: String(value) }" />
      <span class="dzs-form__detail dzs-suffix">{{ detailText }}</span>
    </template>
    <component v-else :is="control" v-bind="controlProps" :model-value="controlValue" @update:model-value="updateValue">
      <template v-if="optionType" #default>
        <component :is="optionControls[optionType]" v-for="(option, index) in item.children || []" :key="index"
          v-bind="option.props" :disabled="option.disabled ?? option.props?.disabled" :label="optionType === 'select' ? option.label : option.value" :value="option.value">
          <template v-if="optionType !== 'select'">{{ option.label }}</template>
        </component>
      </template>
      <template v-if="item.slots" #[item.slots.name]>{{ item.slots.text }}</template>
    </component>
    <div v-if="item.props?.tips" class="dzs-form__tips from-item-tips">{{ item.props.tips }}</div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { controls, optionControls } from './controls'
import { sameValue } from './path'
import { isPasswordField } from './tool'
import type { DzsFormData, FormItemConfig } from './types'

defineOptions({ name: 'DzsFormControl' })
const props = withDefaults(defineProps<{ item: FormItemConfig; value?: unknown; model: DzsFormData; details?: boolean; disabled?: boolean; mobile?: boolean }>(), { details: false, disabled: false, mobile: false })
const emit = defineEmits<{ (event: 'change', value: unknown): void }>()
const type = computed(() => props.item.type === 'divider' ? 'input' : props.item.type || 'input')
const control = computed(() => controls[type.value])
const optionType = computed(() => ['select', 'checkbox', 'radio'].includes(type.value) ? type.value as 'select' | 'checkbox' | 'radio' : undefined)
const controlValue = computed(() => {
  if (type.value === 'number') return props.value === '' || props.value == null ? undefined : Number(props.value)
  return props.value
})
const controlProps = computed(() => {
  const native = { ...props.item.props }
  delete native.tips; delete native.isSlot
  const selection = ['select', 'date', 'time', 'timeSelect', 'uploadImg', 'uploadFile'].includes(type.value)
  const result: Record<string, unknown> = { placeholder: `${selection ? '请选择' : '请输入'}${props.item.label || ''}`, ...native, disabled: props.disabled || Boolean(native.disabled) }
  if (type.value === 'textarea' || type.value === 'password') result.type = type.value
  if (type.value === 'uploadImg' || type.value === 'uploadFile') { result.status = props.details ? 'details' : native.status || 'add'; result.isPhone = props.mobile }
  if (type.value === 'editor') {
    result.showSave = false
    result.readonly = props.details || props.disabled || Boolean(native.readonly)
    if (props.details) result.options = { ...(native.options as Record<string, unknown> || {}), toolbar: false, menubar: false, statusbar: false }
    // Keep form state in sync when editor auto-save is disabled.
    result.onChange = (value: unknown) => { if (typeof native.onChange === 'function') native.onChange(value); updateValue(value) }
  }
  if (type.value === 'markdown') { result.isPreview = props.details || props.disabled || Boolean(native.isPreview); if (props.mobile) result.markdownOption = { ...(native.markdownOption as Record<string, unknown> || {}), subfield: false } }
  return result
})
function updateValue(value: unknown) { if (!props.details && !props.disabled && !sameValue(value, props.value)) emit('change', value) }
function optionLabel(value: unknown): string {
  const option = props.item.children?.find(option => sameValue(option.value, value) || (option.value != null && value != null && typeof option.value !== 'object' && typeof value !== 'object' && String(option.value) === String(value)))
  return String(option?.label ?? value ?? '—')
}
const detailText = computed(() => {
  if (isPasswordField(props.item)) return props.value ? '••••••' : '—'
  if (props.item.formatter) return props.item.formatter(props.value, props.model, props.item)
  const value = props.value
  if (value == null || value === '') return '—'
  if (optionType.value) return Array.isArray(value) ? value.map(optionLabel).join('、') || '—' : optionLabel(value)
  if (type.value === 'switch') {
    const native = props.item.props || {}
    const active = native.activeValue ?? native['active-value'] ?? true
    const enabled = sameValue(value, active) || (active === true && [true, 1, 'true', '1'].includes(value as string | number | boolean))
    return String(enabled ? native.activeText ?? native['active-text'] ?? '是' : native.inactiveText ?? native['inactive-text'] ?? '否')
  }
  if (Array.isArray(value)) return value.map(item => item instanceof Date ? item.toLocaleString() : String(item)).join(' ~ ') || '—'
  if (value instanceof Date) return value.toLocaleString()
  return typeof value === 'object' ? JSON.stringify(value) : String(value)
})
</script>
