<template>
  <div class="dzs-upload-file" :class="{ 'is-phone': isPhone, 'is-readonly': readonly }" @click.stop>
    <el-upload ref="uploadRef" v-bind="$attrs" :drag="!isButton" :action="action" :file-list="fileList" :limit="limit"
      :multiple="multiple ?? limit > 1" :accept="accept" :disabled="readonly" :auto-upload="autoUpload"
      :headers="headers" :data="data" :name="name" :with-credentials="withCredentials"
      :before-upload="beforeUpload" :on-success="handleSuccess" :on-error="handleError" :on-change="handleChange"
      :on-remove="handleRemove" :on-exceed="handleExceed">
      <slot>
        <dzs-button v-if="isButton" type="primary" :disabled="readonly">点击上传</dzs-button>
        <template v-else>
          <span class="dzs-upload-file__icon" aria-hidden="true">⇧</span>
          <div class="el-upload__text"><template v-if="!isPhone">将文件拖到此处，或</template><em>点击上传文件</em></div>
        </template>
      </slot>
      <template #tip><slot name="tip"><div v-if="isOpenTip" class="el-upload__tip">
        <div>只能上传不超过 {{ maxSize / 1024 / 1024 }}MB 的{{ fileType.join('、') }}文件</div>
        <div v-if="limit > 1">最多上传 {{ limit }} 个文件</div>
      </div></slot></template>
      <template v-for="(_, name) in forwardedSlots" #[name]="scope"><slot :name="name" v-bind="scope || {}" /></template>
    </el-upload>
  </div>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { DzsButton } from '../dzs-button'
import { useUpload } from '../shared/upload'
import type { UploadEvents } from '../shared/upload'
import type { DzsUploadFileProps, DzsUploadFileExpose, DzsUploadFileItem } from './types'

defineOptions({ name: 'DzsUploadFile', inheritAttrs: false })
const props = withDefaults(defineProps<DzsUploadFileProps>(), {
  action: '#', limit: 1, maxSize: 5 * 1024 * 1024,
  fileType: () => ['doc', 'docx', 'ppt', 'pptx', 'zip', 'rar', 'pdf', 'xls', 'xlsx', 'txt', 'jpg', 'png', 'jpeg'],
  autoUpload: true, multiple: undefined, disabled: false, status: 'add', isPhone: false, isButton: false, isOpenTip: true,
  headers: () => ({}), data: () => ({}), name: 'file', withCredentials: false,
})
const emit = defineEmits<{
  (event: 'update:modelValue' | 'change', files: DzsUploadFileItem[]): void
  (event: 'select', file: DzsUploadFileItem): void
  (event: 'upload-success', file: DzsUploadFileItem, response?: unknown): void
  (event: 'upload-remove', files: DzsUploadFileItem[], removed: DzsUploadFileItem): void
  (event: 'exceed', selected: File[], files: DzsUploadFileItem[]): void
  (event: 'error', error: Error, file?: DzsUploadFileItem): void
}>()
const slots = useSlots()
const forwardedSlots = computed(() => Object.fromEntries(Object.entries(slots).filter(([name]) => !['default', 'tip'].includes(name))))
const accept = computed(() => props.fileType.map(type => type.includes('/') || type.startsWith('.') ? type : '.' + type).join(','))
const { uploadRef, fileList, readonly, autoUpload, beforeUpload, handleChange, handleSuccess, handleError, handleRemove, handleExceed, ...methods } = useUpload(props, emit as UploadEvents, 'upload-file', file => {
  const dot = file.name.lastIndexOf('.')
  const extension = dot > 0 ? file.name.slice(dot + 1).toLowerCase() : ''
  const allowed = props.fileType.some(type => type.includes('/')
    ? type.toLowerCase() === file.type.toLowerCase()
    : extension && type.toLowerCase().replace(/^\./, '') === extension)
  if (props.fileType.length && !allowed) return `上传文件格式不正确，目前仅支持 ${props.fileType.join('、')}`
  if (file.size > props.maxSize) return `上传文件大小不能超过 ${props.maxSize / 1024 / 1024}MB`
})
defineExpose<DzsUploadFileExpose>(methods)
</script>
