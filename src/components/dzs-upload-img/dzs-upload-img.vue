<template>
  <div class="dzs-upload-img" :class="{ 'is-readonly': readonly, 'is-full': fileList.length >= limit }" :style="cardStyle" @click.stop>
    <el-upload ref="uploadRef" v-bind="$attrs" :action="uploadUrl || upFile || action" list-type="picture-card"
      :file-list="fileList" :limit="limit" :accept="imgType" :multiple="multiple ?? limit > 1" :disabled="readonly"
      :auto-upload="autoUpload" :headers="headers" :data="data" :name="name" :with-credentials="withCredentials"
      :before-upload="beforeUpload" :on-change="handleChange" :on-success="handleSuccess" :on-error="handleError"
      :on-remove="handleRemove" :on-exceed="handleExceed" :on-preview="preview">
      <slot><span class="dzs-upload-img__plus" aria-label="选择图片">＋</span></slot>
      <template #tip><slot name="tip" /></template>
      <template v-for="(_, name) in forwardedSlots" #[name]="scope"><slot :name="name" v-bind="scope || {}" /></template>
    </el-upload>
    <el-dialog v-model="dialogVisible" append-to-body title="图片预览" width="min(90vw, 800px)">
      <img class="dzs-upload-img__preview" :src="dialogImageUrl" alt="图片预览" />
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useSlots } from 'vue'
import { cssSize } from '../shared/content'
import { useUpload } from '../shared/upload'
import type { UploadEvents } from '../shared/upload'
import type { DzsUploadImgProps, DzsUploadImage, DzsUploadImgExpose } from './types'

defineOptions({ name: 'DzsUploadImg', inheritAttrs: false })
const props = withDefaults(defineProps<DzsUploadImgProps>(), {
  uploadUrl: '', upFile: '', action: '#', imgWidth: '80px', imgHeight: '80px', limit: 1, maxSize: 3,
  imgType: 'image/jpeg,image/png,image/gif', autoUpload: true, disabled: false, status: 'add', openUploadFun: false,
  headers: () => ({}), data: () => ({}), name: 'file', withCredentials: false,
})
const emit = defineEmits<{
  (event: 'update:modelValue' | 'update:value' | 'change', files: DzsUploadImage[]): void
  (event: 'upload-success', file: DzsUploadImage, response?: unknown): void
  (event: 'upload-remove', files: DzsUploadImage[], removed: DzsUploadImage): void
  (event: 'preview', file: DzsUploadImage): void
  (event: 'exceed', selected: File[], files: DzsUploadImage[]): void
  (event: 'error', error: Error, file?: DzsUploadImage): void
}>()
const slots = useSlots()
const forwardedSlots = computed(() => Object.fromEntries(Object.entries(slots).filter(([name]) => !['default', 'tip'].includes(name))))
const { uploadRef, fileList, readonly, autoUpload, beforeUpload, handleChange, handleSuccess, handleError, handleRemove, handleExceed, ...methods } = useUpload(props, emit as UploadEvents, 'upload-img', file => {
  const types = props.imgType.split(',').map(type => type.trim().toLowerCase()).filter(Boolean)
  const extension = '.' + file.name.split('.').pop()?.toLowerCase()
  if (types.length && !types.some(type => type === file.type.toLowerCase() || type === extension || (type.endsWith('/*') && file.type.startsWith(type.slice(0, -1))))) return '请上传正确的图片格式'
  if (file.size > props.maxSize * 1024 * 1024) return `上传图片大小不能超过 ${props.maxSize}MB`
})
const dialogVisible = ref(false)
const dialogImageUrl = ref('')
function preview(file: DzsUploadImage) {
  dialogImageUrl.value = file.url || ''
  dialogVisible.value = true
  emit('preview', file)
}
const cardStyle = computed(() => {
  const legacy = typeof document === 'undefined' ? undefined : document.createElement('div')
  if (legacy) legacy.style.cssText = props.imgStyle || ''
  return { '--el-upload-picture-card-size': legacy?.style.width || cssSize(props.imgWidth), '--el-upload-picture-card-height': legacy?.style.height || cssSize(props.imgHeight) }
})
defineExpose<DzsUploadImgExpose>({ ...methods, preview })
</script>
