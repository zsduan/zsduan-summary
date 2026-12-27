<script setup lang="ts">
import { ref } from 'vue'
import type { DzsUploadImage, ImageUploadHandler } from '../../src'

const props = withDefaults(defineProps<{ variant?: 'local' | 'custom' | 'details' }>(), { variant: 'local' })
const picture = (color: string, label: string) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="180"><rect width="240" height="180" rx="16" fill="${color}"/><text x="120" y="100" text-anchor="middle" fill="white" font-size="26" font-family="sans-serif">${label}</text></svg>`)
const images = ref<DzsUploadImage[]>(props.variant === 'details' ? [
  { uid: 1, name: '紫色示例', url: picture('#7254f3', 'DZS UI'), status: 'success' },
  { uid: 2, name: '绿色示例', url: picture('#16a085', 'PREVIEW'), status: 'success' },
] : [])
const status = ref('选择本地图片体验，演示不会向服务器发送文件。')
const upload: ImageUploadHandler = (file, success) => new Promise<void>(resolve => {
  setTimeout(() => { success({ url: file.url }, file); resolve() }, 450)
})
</script>

<template>
  <div class="demo-box migration-demo">
    <dzs-upload-img v-model="images" :auto-upload="variant === 'custom'" :limit="3" :max-size="3" img-type="image/jpeg,image/png,image/gif,image/webp" :img-width="100" :img-height="90" :status="variant === 'details' ? 'details' : 'add'" :upload-fun="variant === 'custom' ? upload : undefined"  @select="status = '已选择：' + $event.name" @upload-success="status = '已处理：' + ($event.name || '图片')" @upload-remove="status = '删除完成，剩余 ' + $event.length + ' 张'" @error="status = $event.message" />
    <div class="demo-status" aria-live="polite">{{ status }}</div>
  </div>
</template>
