<script setup lang="ts">
import { ref } from 'vue'
import type { DzsUploadFileItem, FileUploadHandler } from '../../src'
withDefaults(defineProps<{ variant?: 'drag' | 'button' | 'custom' }>(), { variant: 'drag' })
const files = ref<DzsUploadFileItem[]>([])
const message = ref('示例只在本地处理文件，不发送请求。')
const upload: FileUploadHandler = file => new Promise(resolve => {
  setTimeout(() => resolve({ url: file.url }), 400)
})
</script>

<template>
  <div class="demo-box migration-demo">
    <dzs-upload-file v-model="files" :auto-upload="variant === 'custom'" :limit="3" :is-button="variant === 'button'"
      :upload-fun="variant === 'custom' ? upload : undefined"
      @select="message = '已选择：' + $event.name" @upload-success="message = '已处理：' + $event.name" @error="message = $event.message" />
    <div class="demo-status" aria-live="polite">{{ message }}</div>
  </div>
</template>
