<template>
  <div ref="root" class="dzs-form dzs-form-box" :class="$attrs.class as string" :style="$attrs.style as Record<string, string>">
    <form-clipboard v-if="copyAndPaste && !inline" :details="details" :disabled="formDisabled" @copy="copyData" @paste="pasteData" />
    <el-form :key="validationEpoch" ref="formRef" v-loading="Boolean(loadingOption.loading)" v-bind="nativeFormProps()" :model="model" :rules="rules"
      :label-position="labelPosition" :disabled="formDisabled" :element-loading-text="loadingOption.loadingText ?? '加载中…'"
      :element-loading-background="loadingOption.background" :element-loading-spinner="loadingOption.spinner"
      class="ruleForm" :class="{ 'phone-form': mobile, 'form-box-scroll': isScroll, noScroll: loadingOption.loading }"
      :style="{ height: isScroll ? cssSize(height) : undefined, paddingInline: `${gutter / 2}px` }" @submit.prevent="handleSubmit(inline ? 'search' : 'submit')">
      <slot name="form-header" :model="model" :set-value="setFieldValue" />
      <el-row :gutter="gutter">
        <el-col v-for="(item, index) in visibleItems" :key="(item.key || 'divider') + ':' + index" v-show="shown(index)" v-bind="item.colProps" :span="span(item)">
          <el-divider v-if="item.type === 'divider'" v-bind="item.props"><span v-if="item.props?.tips">{{ item.props.tips }}</span><i v-if="item.props?.icon" :class="String(item.props.icon)" /></el-divider>
          <slot v-else-if="item.isSlot" :name="item.key || ''" v-bind="slotScope(item)" />
          <el-form-item v-else v-bind="item.formItemProps" :label="item.label" :prop="item.key" class="dzs-form-item">
            <template v-if="item.key && $slots[item.key + 'Label']" #label><slot :name="item.key + 'Label'" v-bind="slotScope(item)" /></template>
            <slot :name="(item.key || '') + 'Before'" v-bind="slotScope(item)" />
            <slot v-if="item.props?.isSlot" :name="item.key || ''" v-bind="slotScope(item)" />
            <form-control v-else :data-dzs-field="item.key" :item="item" :value="item.key ? getFieldValue(item.key) : undefined" :model="model" :details="details" :disabled="formDisabled" :mobile="mobile" @change="item.key && setFieldValue(item.key, $event)" />
            <slot :name="(item.key || '') + 'After'" v-bind="slotScope(item)" />
          </el-form-item>
        </el-col>
        <el-col v-if="inline" :span="buttonSpan">
          <el-form-item class="dzs-form__search-actions" :label-width="0">
            <template v-if="labelPosition === 'top'" #label><span aria-hidden="true">&nbsp;</span></template>
            <div class="dzs-form__actions form-sbumit-box form-sbumit-search-box">
              <dzs-button v-if="showButton" type="primary" :loading="submitting" :disabled="Boolean(loadingOption.loading) || formDisabled" @click="handleSubmit('search')">{{ text.searchText }}</dzs-button>
              <dzs-button v-if="showButton" :disabled="Boolean(loadingOption.loading) || formDisabled" @click="onReset">{{ text.resetText }}</dzs-button>
              <dzs-button v-if="canCollapse" text type="primary" @click="expanded = !expanded">{{ expanded ? '收起 ⌃' : '展开 ⌄' }}</dzs-button>
              <slot name="button" :model="model" :submit="onSubmit" :reset="onReset" />
            </div>
          </el-form-item>
        </el-col>
      </el-row>
      <slot :model="model" :set-value="setFieldValue" />
    </el-form>
    <div v-if="showFooter && !inline" class="dzs-form__actions form-sbumit-box" :class="buttonFlex">
      <dzs-button v-if="showButton" :disabled="Boolean(loadingOption.loading)" @click="onCancel()">{{ details ? text.closeText : text.cancelText }}</dzs-button>
      <slot name="footerBtn" :model="model" :submit="onSubmit" :cancel="onCancel" />
      <dzs-button v-if="showButton && !details" type="primary" :loading="submitting" :disabled="Boolean(loadingOption.loading) || formDisabled" @click="handleSubmit()">{{ text.submitText }}</dzs-button>
      <slot name="footer" :model="model" :submit="onSubmit" :cancel="onCancel" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, toRaw, useAttrs, watch } from 'vue'
import { ElMessage, ElMessageBox, vLoading } from 'element-plus'
import type { FormInstance, FormItemRule, FormRules } from 'element-plus'
import { DzsButton } from '../dzs-button'
import { cssSize } from '../shared/content'
import FormControl from './dzs-item.vue'
import FormClipboard from './dzs-form-data-copy-and-paste.vue'
import { cloneValue, deletePath, getPath, isRecord, itemHidden, mergeData, pathParts, sameValue, seedData, setPath, snapshotChange } from './path'
import { clearClipboard, copyToClipboard, isCopyable, readClipboard, removeLegacyClipboard, saveClipboard, simpleHash } from './tool'
import type { DzsFormChange, DzsFormData, DzsFormExpose, DzsFormFailure, DzsFormProps, DzsFormSubmitEvent, FormItemConfig } from './types'

defineOptions({ name: 'DzsForm', inheritAttrs: false })
const props = withDefaults(defineProps<DzsFormProps>(), {
  options: () => ({}), modelValue: undefined, buttonText: () => ({}),
  showButton: true, showFooter: true, antiShakeTime: 1000, loadingOption: () => ({}), gutter: 10,
  isScroll: true, height: '100%', buttonFlex: 'right', inline: false, status: 'add', disabled: undefined, copyAndPaste: true,
})
const emit = defineEmits<{
  (event: 'update:modelValue' | 'submit' | 'search' | 'reset' | 'cancel' | 'copy' | 'paste', data: DzsFormData): void
  (event: 'change', change: DzsFormChange): void
  (event: 'error', error: DzsFormFailure): void
}>()
const attrs = useAttrs()
const formRef = ref<FormInstance>()
const root = ref<HTMLElement>()
const items = computed(() => props.options.formItem || [])
const model = ref<DzsFormData>(seedData(props.modelValue ?? {}, items.value))
let baseline = cloneValue(model.value)
const width = ref(0)
const expanded = ref(false)
const submitting = ref(false)
const validationEpoch = ref(0)
let activeValidation: { stop: () => void; pending: boolean } | undefined
function finishSubmission() {
  activeValidation?.stop()
  activeValidation = undefined
  submitting.value = false
}
function invalidateSubmission() {
  // Element Plus 的异步校验仍会写入原字段。仅作废在途校验时隔离原生表单实例。
  if (activeValidation?.pending && !disposed) validationEpoch.value++
  finishSubmission()
}
let lastSubmit = 0
let disposed = false
let observer: ResizeObserver | undefined
const mobile = computed(() => width.value > 0 && width.value <= 768)
const details = computed(() => props.status === 'details')
const formDisabled = computed(() => props.disabled ?? Boolean(props.options.formProps?.disabled))
const text = computed(() => ({ submitText: '提交', cancelText: '取消', resetText: '重置', searchText: '搜索', closeText: '关闭', ...props.buttonText }))
const visibleItems = computed(() => items.value.filter(item => !itemHidden(item, model.value)))
function span(item: FormItemConfig) { return mobile.value ? 24 : item.span ?? (props.inline ? 6 : 24) }
const totalSpan = computed(() => visibleItems.value.reduce((sum, item) => sum + span(item), 0))
const canCollapse = computed(() => props.inline && !mobile.value && totalSpan.value > 18)
function shown(index: number) { return !canCollapse.value || expanded.value || index === 0 || visibleItems.value.slice(0, index + 1).reduce((sum, item) => sum + span(item), 0) <= 18 }
const buttonSpan = computed(() => mobile.value ? 24 : Math.max(6, 24 - visibleItems.value.reduce((sum, item, index) => sum + (shown(index) ? span(item) : 0), 0) % 24))
const labelPosition = computed(() => props.options.formProps?.['label-position'] ?? props.options.formProps?.labelPosition ?? (mobile.value ? 'top' : 'left'))
const rules = computed<FormRules>(() => {
  const globalRules = props.options.formProps?.rules || {}
  const result: Record<string, FormItemRule[]> = { ...globalRules } as Record<string, FormItemRule[]>
  for (const item of items.value) {
    if (item.key && !visibleItems.value.some(visible => visible.key === item.key && !visible.isSlot)) delete result[item.key]
  }
  for (const item of visibleItems.value) {
    if (!item.key || item.type === 'divider' || item.isSlot) continue
    const own = item.rules ?? getPath(globalRules, item.key)
    if (own) result[item.key] = (Array.isArray(own) ? own : [own]) as FormItemRule[]
  }
  return result
})
// 规则移除后清理旧错误，避免原生表单把失效的错误状态当作重置请求。
watch(rules, (current, previous) => {
  for (const key of new Set([...Object.keys(previous), ...Object.keys(current)])) {
    if (!sameValue(previous[key], current[key])) formRef.value?.clearValidate(key)
  }
}, { flush: 'sync' })
function nativeFormProps(): Record<string, unknown> {
  const native: Record<string, unknown> = { labelWidth: '80px', ...props.options.formProps, ...attrs }
  delete native.class; delete native.style
  return native
}
function publish(path?: string) {
  const data = path && props.modelValue
    ? snapshotChange(toRaw(model.value), toRaw(props.modelValue), path)
    : cloneValue(model.value)
  emit('update:modelValue', data)
}
function getFieldValue(path: string) { return getPath(model.value, path) }
async function restoreInputFocus(path: string) {
  const input = root.value?.querySelector<HTMLInputElement | HTMLTextAreaElement>('input:focus, textarea:focus')
  if (!input || input.closest<HTMLElement>('[data-dzs-field]')?.dataset.dzsField !== path) return
  const { selectionStart, selectionEnd, ownerDocument } = input
  const record = model.value
  await nextTick()
  if (model.value !== record || ownerDocument.activeElement !== ownerDocument.body) return
  const field = root.value?.querySelector(`[data-dzs-field="${CSS.escape(path)}"]`)
  const target = field?.querySelector<HTMLInputElement | HTMLTextAreaElement>('input, textarea')
  target?.focus({ preventScroll: true })
  if (selectionStart !== null && selectionEnd !== null) target?.setSelectionRange(selectionStart, selectionEnd)
}
function setFieldValue(path: string, value: unknown) {
  if (sameValue(getPath(model.value, path), value)) return
  const editingDuringValidation = activeValidation?.pending
  setPath(model.value, path, value)
  if (editingDuringValidation) void restoreInputFocus(path)
  publish(path)
  emit('change', { key: path, value: cloneValue(value) })
}
function slotScope(item: FormItemConfig) { return { item, model: model.value, value: item.key ? getFieldValue(item.key) : undefined, setValue: (value: unknown) => { if (item.key) setFieldValue(item.key, value) } } }
function setFormData(data: DzsFormData, options: { merge?: boolean; resetBaseline?: boolean } = {}) {
  model.value = seedData(options.merge ? mergeData(model.value, data) : data, items.value)
  if (options.resetBaseline !== false) baseline = cloneValue(model.value)
  publish()
}
function getFormData<T extends DzsFormData = DzsFormData>() { return cloneValue(model.value) as T }
function getSubmitData<T extends DzsFormData = DzsFormData>() {
  const data = getFormData()
  for (const item of items.value) if (item.key && item.isNull) deletePath(data, item.key)
  return data as T
}
function failure(message: string, code = -1, fields?: unknown): DzsFormFailure { return Object.assign(new Error(message), { code, msg: message, fields }) }
async function onSubmit<T extends DzsFormData = DzsFormData>(event: DzsFormSubmitEvent = 'submit'): Promise<T> {
  if (submitting.value || props.loadingOption.loading || (lastSubmit > 0 && Date.now() - lastSubmit < props.antiShakeTime)) throw failure('请勿重复提交，请稍后再试', 429)
  // 仅在提交期间跟踪编辑和规则变化。即使值被改回原样，也不能复用旧校验。
  const validation = { stop: watch([model, rules], invalidateSubmission, { deep: true, flush: 'sync' }), pending: false }
  activeValidation = validation
  function ensureCurrent() {
    if (disposed) throw failure('表单已卸载', 499)
    if (activeValidation !== validation) throw failure('本次提交已取消', 499)
  }
  submitting.value = true
  try {
    await nextTick()
    ensureCurrent()
    const data = getSubmitData<T>()
    validation.pending = true
    try { await formRef.value?.validate() } catch (fields) {
      ensureCurrent()
      expanded.value = true
      throw failure('请完善表单信息', -1, fields)
    } finally { validation.pending = false }
    ensureCurrent()
    lastSubmit = Date.now()
    emit('submit', data)
    if (event === 'search') { emit('search', data) }
    return data
  } finally {
    if (activeValidation === validation) finishSubmission()
  }
}
async function handleSubmit(event: DzsFormSubmitEvent = 'submit') {
  try { await onSubmit(event) } catch (cause) {
    const error = cause instanceof Error ? cause as DzsFormFailure : failure('请完善表单信息', -1, cause)
    if (error.code === 499) return
    ElMessage.error(error.message)
    emit('error', error)
  }
}
async function clearForm(callback?: () => void): Promise<boolean> {
  invalidateSubmission()
  model.value = seedData(baseline, items.value)
  lastSubmit = 0
  publish()
  await nextTick()
  formRef.value?.clearValidate()
  callback?.()
  return true
}
async function onCancel<T extends DzsFormData = DzsFormData>(sendEvent = true, options?: { success?: (data: T) => void }): Promise<T> {
  if (details.value) invalidateSubmission()
  else await clearForm()
  const data = getFormData<T>()
  if (sendEvent) { emit('cancel', data) }
  options?.success?.(data)
  return data
}
async function onReset() { await clearForm(); const data = getFormData(); emit('reset', data); return data }
const signature = computed(() => simpleHash(JSON.stringify(Object.fromEntries(items.value.filter(item => item.key && item.type !== 'divider').map(item => [item.key!, ''])))))
// 父对象和子字段可以同时配置，复制和粘贴都必须保护被排除的子路径。
const clipboardFields = computed(() => {
  const allowed = new Set<string>()
  const blocked = new Set<string>()
  const visible = new Set(visibleItems.value)
  const hidden = new Set<string>()
  for (const item of items.value) {
    if (!item.key || item.type === 'divider') continue
    const key = pathParts(item.key).join('.')
    if (!isCopyable(item)) blocked.add(key)
    else if (visible.has(item)) allowed.add(key)
    else hidden.add(key)
  }
  for (const key of hidden) if (!allowed.has(key)) blocked.add(key)
  for (const key of blocked) allowed.delete(key)
  return { allowed, blocked }
})
async function copyData() {
  try {
    const snapshot: DzsFormData = {}
    const { allowed, blocked } = clipboardFields.value
    for (const key of allowed) setPath(snapshot, key, getFieldValue(key))
    for (const key of blocked) deletePath(snapshot, key)
    const json = JSON.stringify(snapshot, (_, value: unknown) => (typeof Blob !== 'undefined' && value instanceof Blob) ? undefined : value)
    const data = JSON.parse(json) as DzsFormData
    saveClipboard({ simple: signature.value, formData: data }, props.clipboardStorage, props.clipboardTtl)
    const written = props.copyToSystemClipboard && await copyToClipboard(json)
    emit('copy', cloneValue(data))
    ElMessage.success(written ? '表单数据已复制' : '已保存到本页，可使用“粘贴表单数据”')
    return true
  } catch (cause) { ElMessage.error(cause instanceof Error ? cause.message : '复制失败'); return false }
}
async function pasteData() {
  if (details.value || formDisabled.value) return false
  try {
    const saved = readClipboard(props.clipboardStorage)
    if (!saved) throw new Error('没有复制的内容')
    if (saved.simple !== signature.value || !isRecord(saved.formData)) throw new Error('复制的内容和当前表单不一致')
    try { await ElMessageBox.confirm('是否覆盖当前表单内容？', '提示', { confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning' }) } catch { return false }
    if (disposed || details.value || formDisabled.value) return false
    if (saved.simple !== signature.value || !sameValue(saved, readClipboard(props.clipboardStorage))) {
      throw new Error('复制的内容已失效或发生变化，请重新粘贴')
    }
    const next = getFormData()
    const { allowed, blocked } = clipboardFields.value
    for (const key of allowed) {
      const value = getPath(saved.formData, key)
      if (value !== undefined) setPath(next, key, value)
    }
    for (const key of blocked) {
      const previous = getFieldValue(key)
      if (previous === undefined) deletePath(next, key)
      else setPath(next, key, previous)
    }
    model.value = next
    publish()
    emit('paste', getFormData())
    await nextTick(); formRef.value?.clearValidate()
    return true
  } catch (cause) { ElMessage.error(cause instanceof Error ? cause.message : '粘贴失败'); return false }
}
watch(() => props.modelValue, value => {
  if (value === undefined || sameValue(value, model.value)) return
  const next = seedData(value, items.value)
  if (!sameValue(model.value, next)) { model.value = next; baseline = cloneValue(next); lastSubmit = 0 }
}, { deep: true })
watch(items, value => { model.value = seedData(model.value, value); baseline = seedData(baseline, value) }, { deep: true })
function measure() { const measured = root.value?.getBoundingClientRect().width; if (measured && measured > 0) width.value = measured }
onMounted(() => {
  removeLegacyClipboard()
  measure()
  if (typeof ResizeObserver !== 'undefined' && root.value) { observer = new ResizeObserver(entries => { const entry = entries[0]; if (entry?.contentRect.width) width.value = entry.contentRect.width }); observer.observe(root.value) }
  else window.addEventListener('resize', measure)
})
onBeforeUnmount(() => { disposed = true; invalidateSubmission(); observer?.disconnect(); window.removeEventListener('resize', measure) })
defineExpose<DzsFormExpose>({ formRef, getFormMethod: () => formRef.value, getFormData, getSubmitData, getFieldValue, setFieldValue, setFormData, onSubmit, onCancel, clearForm, onReset, openItem: () => { expanded.value = true }, retractItem: () => { expanded.value = false }, copyData, pasteData, clearClipboard })
</script>
