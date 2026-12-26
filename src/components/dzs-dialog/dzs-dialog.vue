<template>
  <el-dialog ref="dialogRef" v-bind="{ ...options, ...$attrs }" class="dzs-dialog" :style="headerVariables"
    :model-value="visible" :title="title" :width="resizedWidth ?? width" :fullscreen="isFullscreen"
    :draggable="draggable ?? options.draggable ?? true" :append-to-body="appendToBody()"
    @update:model-value="setVisible" @open="emit('open')" @opened="emit('opened')" @close="onClose" @closed="onClosed">
    <template #header="scope">
      <slot name="header" v-bind="scope" :fullscreen="isFullscreen" :toggle-fullscreen="toggleFullscreen">
        <div class="dzs-dialog__header" @dblclick="onHeaderDoubleClick">
          <div :id="scope.titleId" class="dzs-dialog__title"><slot name="title">{{ title }}</slot></div>
          <button v-if="showFullscreen" type="button" class="dzs-dialog__fullscreen" :aria-label="isFullscreen ? '退出全屏' : '全屏'" :aria-pressed="isFullscreen" @click.stop="toggleFullscreen" @dblclick.stop>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
              <path v-if="!isFullscreen" d="M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6" />
              <path v-else d="M3 9h6V3m6 0v6h6M9 21v-6H3m18 0h-6v6" />
            </svg>
          </button>
        </div>
      </slot>
    </template>
    <div class="dzs-dialog__content content-box" :class="{ 'content-box-height': height }" :style="{ height: isFullscreen ? undefined : cssSize(height, '') }"><slot /></div>
    <template v-if="resizable && !isFullscreen">
      <span v-for="side in sides" :key="side" class="dzs-dialog__resize" :class="'is-' + side" role="separator" aria-orientation="vertical" :aria-label="side === 'left' ? '调整左边界' : '调整右边界'" tabindex="0" @pointerdown="startResize($event, side)" @keydown.left.prevent="resizeBy(-16, side, $event)" @keydown.right.prevent="resizeBy(16, side, $event)" />
    </template>
    <template v-if="$slots.footer" #footer><slot name="footer" /></template>
    <template v-for="(_, name) in forwardedSlots()" #[name]="scope"><slot :name="name" v-bind="scope || {}" /></template>
  </el-dialog>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useAttrs, useSlots, watch } from 'vue'
import { cssSize } from '../shared/content'
import type { DzsDialogExpose, DzsDialogProps } from './types'

defineOptions({ name: 'DzsDialog', inheritAttrs: false })
const props = withDefaults(defineProps<DzsDialogProps>(), {
  modelValue: undefined, isShow: undefined, title: '', width: '50%', height: '', options: () => ({}),
  fullscreen: false, showFullscreen: true, backgroundColor: 'transparent', fontColor: 'var(--el-text-color-primary, #333)',
  draggable: undefined, resizable: true, minWidth: 400,
})
const emit = defineEmits<{
  (event: 'update:modelValue' | 'update:isShow' | 'update:fullscreen' | 'fullscreen-change', value: boolean): void
  (event: 'open' | 'opened' | 'close' | 'closed'): void
  (event: 'resize', width: number): void
}>()
const attrs = useAttrs()
const slots = useSlots()
function appendToBody() { return Boolean(attrs.appendToBody ?? attrs['append-to-body'] ?? props.options.appendToBody ?? true) }
function forwardedSlots() { return Object.fromEntries(Object.entries(slots).filter(([name]) => !['default', 'title', 'header', 'footer'].includes(name))) }
const headerVariables = computed(() => ({ '--el-dialog-header-background': props.backgroundColor, '--el-dialog-header-color': props.fontColor }))
const internalVisible = ref(false)
const visible = computed(() => props.modelValue ?? props.isShow ?? internalVisible.value)
const isFullscreen = ref(props.fullscreen)
const resizedWidth = ref<string>()
const dialogRef = ref<{ handleClose(): void }>()
const sides = ['left', 'right'] as const
let stopResize: (() => void) | undefined

function setVisible(value: boolean) {
  if (value === visible.value) return
  internalVisible.value = value
  emit('update:modelValue', value)
  emit('update:isShow', value)
}
function onClose() { stopResize?.(); setVisible(false); emit('close') }
function onClosed() { stopResize?.(); emit('closed') }
function setFullscreen(value: boolean) {
  if (value === isFullscreen.value) return
  stopResize?.()
  isFullscreen.value = value
  emit('update:fullscreen', value)
  emit('fullscreen-change', value)
}
function toggleFullscreen() { setFullscreen(!isFullscreen.value) }
function onHeaderDoubleClick(event: MouseEvent) {
  if (props.showFullscreen && !(event.target as HTMLElement).closest('button, a, input, select, textarea, [role="button"]')) toggleFullscreen()
}
function applyWidth(width: number) {
  const maximum = Math.max(1, window.innerWidth - 32)
  const result = Math.max(Math.min(props.minWidth, maximum), Math.min(maximum, width))
  resizedWidth.value = `${result}px`
  emit('resize', result)
}
function resizeBy(delta: number, side: 'left' | 'right', event: Event) {
  const dialog = (event.target as HTMLElement).closest('.el-dialog')
  if (dialog) applyWidth(dialog.getBoundingClientRect().width + (side === 'left' ? -delta : delta) * 2)
}
function startResize(event: PointerEvent, side: 'left' | 'right') {
  if (event.button !== 0 || isFullscreen.value || !props.resizable) return
  const dialog = (event.target as HTMLElement).closest('.el-dialog')
  if (!dialog) return
  event.preventDefault()
  stopResize?.()
  const startX = event.clientX
  const width = dialog.getBoundingClientRect().width
  const move = (next: PointerEvent) => applyWidth(width + (next.clientX - startX) * (side === 'left' ? -2 : 2))
  const stop = () => {
    document.removeEventListener('pointermove', move)
    document.removeEventListener('pointerup', stop)
    document.removeEventListener('pointercancel', stop)
    window.removeEventListener('blur', stop)
    stopResize = undefined
  }
  document.addEventListener('pointermove', move)
  document.addEventListener('pointerup', stop)
  document.addEventListener('pointercancel', stop)
  window.addEventListener('blur', stop)
  stopResize = stop
}
watch(() => props.fullscreen, value => { stopResize?.(); isFullscreen.value = value })
watch(() => props.width, () => { resizedWidth.value = undefined })
onBeforeUnmount(() => stopResize?.())
defineExpose<DzsDialogExpose>({ isFullscreen, open: () => setVisible(true), close: () => dialogRef.value?.handleClose(), openFullscreen: () => setFullscreen(true), closeFullscreen: () => setFullscreen(false), toggleFullscreen })
</script>
