<template>
  <div class="dzs-multimodal-input" :class="{ 'is-disabled': disabled }">
    <div
      v-if="$slots.top || shortcuts.length"
      class="dzs-multimodal-input__top"
      role="group"
      aria-label="快捷操作"
      @pointerdown="startShortcutDrag"
      @click.capture="guardShortcutClick"
    >
      <slot name="top" :focus="focus" :clear="clear">
        <button
          v-for="item in shortcuts"
          :key="item.value ?? item.label"
          type="button"
          class="dzs-multimodal-input__shortcut"
          :disabled="disabled"
          @click="chooseShortcut(item)"
        >
          <span v-if="item.icon" class="dzs-multimodal-input__shortcut-icon" aria-hidden="true">
            <svg v-if="item.icon === 'hot'" viewBox="0 0 24 24" fill="var(--el-color-danger)">
              <path
                fill-rule="evenodd"
                d="M10 1c6 3 7 7 7 10 1-1 2-2 2-4 1.5 2 2 4 2 6a9 9 0 1 1-18 0c0-3 1.5-6 4-8 0 2 .5 3 1.5 4C10 7 11 4 10 1Zm2 11c0 3-3 4-3 6a3 3 0 0 0 6 0c0-2-1-4-3-6Z"
              />
            </svg>
            <svg
              v-else-if="item.icon === 'promotion'"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--el-color-primary)"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M8 8 18 3v16L8 14H5a3 3 0 0 1 0-6h3Zm0 0v6m-3 0 2 7h4l-2-6.5M21 9v4" />
            </svg>
            <component :is="item.icon" v-else />
          </span>
          {{ item.label }}
        </button>
      </slot>
    </div>
    <div class="dzs-multimodal-input__box">
    <div v-if="files.length" class="dzs-multimodal-input__files" aria-live="polite">
      <div v-for="file in files" :key="file.uid" class="dzs-multimodal-input__file" :class="'is-' + file.status">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M9 12h6m-6 4h4" />
        </svg>
        <span :title="file.name">{{ file.name }}</span>
        <small v-if="file.status === 'fail'">上传失败</small>
        <small v-else-if="pending(file)">上传中</small>
        <button type="button" :aria-label="'移除 ' + file.name" :disabled="disabled" @click="upload?.remove(file)">
          ×
        </button>
      </div>
    </div>

    <el-popover
      :visible="popupVisible"
      placement="top-start"
      :width="236"
      :show-arrow="false"
      :persistent="false"
      :tabindex="-1"
      popper-class="dzs-multimodal-input__popup"
    >
      <template #reference>
        <div class="dzs-multimodal-input__editor">
          <textarea
            ref="textarea"
            v-model="draft"
            rows="2"
            :placeholder="placeholder"
            :disabled="disabled"
            :maxlength="maxLength"
            aria-label="消息内容"
            aria-autocomplete="list"
            :aria-controls="popupVisible && !$slots.mention ? menuId : undefined"
            :aria-activedescendant="popupVisible && !$slots.mention ? menuId + '-' + activeIndex : undefined"
            @keydown="keydown"
            @click="close"
            @blur="onBlur"
          />
        </div>
      </template>
      <div v-if="mention" @mousedown.prevent>
        <slot name="mention" v-bind="mention">
          <div :id="menuId" ref="menu" role="listbox" aria-label="选择功能">
            <button
              v-for="(item, index) in options"
              :id="menuId + '-' + index"
              :key="item.value"
              type="button"
              role="option"
              tabindex="-1"
              :aria-selected="index === activeIndex"
              @mouseenter="activeIndex = index"
              @click="mention.select(item)"
            >
              <span>{{ item.label }}</span
              ><small v-if="item.description">{{ item.description }}</small>
            </button>
          </div>
        </slot>
      </div>
    </el-popover>

    <div class="dzs-multimodal-input__toolbar">
      <div class="dzs-multimodal-input__tools">
        <DzsUploadFile
          ref="upload"
          is-button
          :disabled="disabled"
          :is-open-tip="false"
          :show-file-list="false"
          :action="action"
          :upload-fun="uploadFun"
          :auto-upload="autoUpload"
          :multiple="multiple"
          :limit="limit"
          :max-size="maxSize"
          :file-type="fileType"
          @change="onFilesChange"
          @upload-success="(file, response) => emit('upload-success', file, response)"
          @error="(error, file) => emit('upload-error', error, file)"
        >
          <span class="dzs-multimodal-input__add" title="添加附件">
            <svg viewBox="0 0 24 24" role="img" aria-label="添加附件"><path d="M5 12h14M12 5v14" /></svg>
          </span>
        </DzsUploadFile>
        <div v-if="models.length" class="dzs-multimodal-input__choices">
        <ChoiceMenu
          v-model="selectedModel"
          title="选择模型"
          :options="models"
          :disabled="disabled"
        />
        <ChoiceMenu
          v-if="qualityOptions.length"
          v-model="selectedQuality"
          title="选择强度"
          :options="qualityOptions"
          :disabled="disabled"
        />
        </div>
        <div v-if="$slots.left" class="dzs-multimodal-input__left">
          <slot name="left" :files="files" :focus="focus" />
        </div>
      </div>
      <div class="dzs-multimodal-input__actions">
        <span
          v-if="showCount"
          class="dzs-multimodal-input__count"
          :class="{ 'is-full': text.length === maxLength }"
        >
          {{ text.length }}/{{ maxLength }}
        </span>
        <slot name="before-send" :send="send" :can-send="canSend" />
        <button
          v-if="showStop"
          class="dzs-multimodal-input__stop"
          aria-label="停止"
          type="button"
          :disabled="disabled"
          @click="emit('stop')"
        >
          <slot name="stop-icon"
            ><svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" stroke="none" /></svg
          ></slot>
        </button>
        <button
          v-else-if="showSend"
          class="dzs-multimodal-input__send"
          aria-label="发送"
          type="button"
          :disabled="!canSend"
          @click="send"
        >
          <slot name="send-icon">
            <component :is="sendIcon" v-if="sendIcon" />
            <svg v-else class="dzs-multimodal-input__arrow" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20V4m-7 7 7-7 7 7" />
            </svg>
          </slot>
        </button>
        <slot name="after-send" :send="send" :can-send="canSend" />
      </div>
    </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import { useId } from 'element-plus'
import { trackPointerDrag } from '../../shared/pointer-drag'
import { DzsUploadFile } from '../dzs-upload-file'
import type { DzsUploadFileExpose, DzsUploadFileItem } from '../dzs-upload-file'
import ChoiceMenu from './choice-menu.vue'
import { useMentions } from './mention'
import type {
  DzsMentionContext,
  DzsMentionOption,
  DzsMultimodalInputExpose,
  DzsMultimodalInputProps,
  DzsMultimodalMessage,
  DzsMultimodalQuality,
  DzsMultimodalSendScope,
  DzsMultimodalShortcut,
} from './types'

defineOptions({ name: 'DzsMultimodalInput' })
const props = withDefaults(defineProps<DzsMultimodalInputProps>(), {
  modelValue: '',
  placeholder: '输入消息…',
  shortcuts: () => [],
  models: () => [],
  multiple: true,
  limit: Infinity,
  maxSize: Infinity,
  fileType: () => [],
  showSend: true,
  showWordLimit: 'auto',
  wordLimitThreshold: 80,
})
const emit = defineEmits<{
  (event: 'update:modelValue', value: string): void
  (event: 'update:model', model: string | undefined): void
  (event: 'update:quality', quality: DzsMultimodalQuality | undefined): void
  (event: 'send', message: DzsMultimodalMessage): void
  (event: 'stop'): void
  (event: 'mention', context: DzsMentionContext): void
  (event: 'mention-close'): void
  (event: 'mention-select', option: DzsMentionOption): void
  (event: 'files-change', files: DzsUploadFileItem[]): void
  (event: 'upload-success', file: DzsUploadFileItem, response?: unknown): void
  (event: 'upload-error', error: Error, file?: DzsUploadFileItem): void
}>()
const slots = defineSlots<{
  top?(scope: { focus(): void; clear(): void }): unknown
  left?(scope: { files: DzsUploadFileItem[]; focus(): void }): unknown
  'before-send'?(scope: DzsMultimodalSendScope): unknown
  'after-send'?(scope: DzsMultimodalSendScope): unknown
  'send-icon'?(): unknown
  'stop-icon'?(): unknown
  mention?(scope: DzsMentionContext): unknown
}>()

// 触屏沿用浏览器滚动。鼠标拖动超过阈值后，拦截松开时产生的点击。
let endShortcutDrag: (() => void) | undefined
let dragged = false
function startShortcutDrag(event: PointerEvent) {
  endShortcutDrag?.()
  dragged = false
  const row = event.currentTarget as HTMLElement
  if (event.pointerType !== 'mouse' || event.button !== 0 || row.scrollWidth <= row.clientWidth) return
  const start = row.scrollLeft
  endShortcutDrag = trackPointerDrag(event, (dx) => {
    if (!dragged && Math.abs(dx) < 5) return
    dragged = true
    row.scrollLeft = start - dx
  })
}
function guardShortcutClick(event: MouseEvent) {
  if (!dragged || !event.detail) return
  dragged = false
  event.preventDefault()
  event.stopPropagation()
}
onBeforeUnmount(() => endShortcutDrag?.())

const labels = { low: '低', medium: '中', high: '高', ultra: '超高' }
const levels = Object.keys(labels) as DzsMultimodalQuality[]
// 列表可以晚于 v-model 到达。只在当前选项不可用时回退到列表第一项。
function useSelection<T extends string>(
  getValue: () => T | undefined,
  getOptions: () => T[],
  notify: (value: T | undefined) => void,
) {
  const selected = shallowRef<T>()
  watch(
    [getValue, getOptions],
    ([value, list], [previous]) => {
      const preferred = value === previous ? (selected.value ?? value) : value
      selected.value = preferred !== undefined && list.includes(preferred) ? preferred : list[0]
    },
    { immediate: true },
  )
  watch(selected, (value) => {
    if (value === undefined || value !== getValue()) notify(value)
  })
  return selected
}
const selectedModel = useSelection(
  () => props.model,
  () => props.models.map((item) => item.value),
  (value) => emit('update:model', value),
)
const currentModel = computed(() => props.models.find((item) => item.value === selectedModel.value))
const qualities = computed(() =>
  props.showQuality && currentModel.value ? (currentModel.value.qualities ?? levels) : [],
)
const qualityOptions = computed(() =>
  qualities.value.map((value) => ({ value, label: labels[value], level: levels.indexOf(value) + 1 })),
)
const selectedQuality = useSelection(
  () => props.quality,
  () => qualities.value.slice(),
  (value) => emit('update:quality', value),
)

const textarea = ref<HTMLTextAreaElement>()
const upload = ref<DzsUploadFileExpose>()
const files = shallowRef<DzsUploadFileItem[]>([])
const autoUpload = computed(() => Boolean(props.uploadFun || props.action))
function pending(file: DzsUploadFileItem) {
  return file.status === 'uploading' || (autoUpload.value && file.status === 'ready')
}
function onFilesChange(list: DzsUploadFileItem[]) {
  files.value = list
  emit('files-change', list)
}
function getFiles() {
  return upload.value?.getFiles() ?? []
}
function clearFiles() {
  upload.value?.clearFiles()
}

const text = ref('')
const menuId = useId()
const {
  mention,
  options,
  menu,
  activeIndex,
  detect,
  close,
  keydown: mentionKeydown,
} = useMentions(props, textarea, text, update, emit)
const popupVisible = computed(() => Boolean(mention.value && (slots.mention || options.value.length)))
const showCount = computed(
  () =>
    props.maxLength != null &&
    (props.showWordLimit === true ||
      (props.showWordLimit === 'auto' && text.value.length * 100 >= props.maxLength * props.wordLimitThreshold)),
)
const canSend = computed(
  () =>
    !props.disabled &&
    !props.showStop &&
    Boolean(text.value.trim() || files.value.length) &&
    !files.value.some((file) => pending(file) || file.status === 'fail'),
)

function truncate(value: string) {
  if (props.maxLength == null || value.length <= props.maxLength) return value
  return value.slice(0, Math.max(0, props.maxLength)).replace(/[\uD800-\uDBFF]$/, '')
}
watch(
  () => props.modelValue,
  (value) => {
    if (text.value !== value) {
      close()
      text.value = truncate(value)
    }
  },
  { immediate: true },
)
watch(
  () => props.maxLength,
  () => {
    close()
    update(truncate(text.value))
  },
)
function update(value: string) {
  if (value === text.value) return
  text.value = value
  emit('update:modelValue', value)
}
const draft = computed({
  get: () => text.value,
  set(value: string) {
    if (props.disabled) return
    const previous = text.value
    const next = truncate(value)
    if (next !== value && textarea.value) textarea.value.value = next
    update(next)
    detect(previous)
  },
})
function focus() {
  textarea.value?.focus()
}
function chooseShortcut(item: DzsMultimodalShortcut) {
  if (props.disabled) return
  close()
  update(truncate(item.value ?? item.label))
  focus()
}
function blur() {
  textarea.value?.blur()
}
function onBlur() {
  if (popupVisible.value) close()
}
function clear() {
  close()
  update('')
  clearFiles()
}
function send() {
  if (!canSend.value) return
  close()
  emit('send', { text: text.value, model: selectedModel.value, quality: selectedQuality.value, files: getFiles() })
}
function keydown(event: KeyboardEvent) {
  if (props.disabled || event.isComposing || event.keyCode === 229 || mentionKeydown(event)) return
  if (event.key === 'Enter' && !event.shiftKey && props.showSend && !props.showStop) {
    event.preventDefault()
    if (!event.repeat) send()
  }
}
defineExpose<DzsMultimodalInputExpose>({ focus, blur, clear, send, getFiles, clearFiles })
</script>
