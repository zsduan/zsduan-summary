<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

withDefaults(defineProps<{ variant?: 'import' | 'basic' | 'appearance' | 'icons' | 'loading' | 'sizes' | 'disabled' }>(), { variant: 'basic' })
const loading = ref(false)
const count = ref(0)
const status = ref('点击任意按钮，查看交互结果。')
let timer: ReturnType<typeof setTimeout> | undefined
function submit() {
  loading.value = true; status.value = '正在提交…'
  timer = setTimeout(() => { loading.value = false; count.value++; status.value = `提交成功，累计 ${count.value} 次。` }, 1200)
}
onBeforeUnmount(() => clearTimeout(timer))
</script>
<template>
  <div class="demo-box">
    <div v-if="variant === 'import'" class="demo-row"><dzs-button type="primary" @click="status = '主要按钮 click'">主要按钮</dzs-button></div>
    <div v-else-if="variant === 'basic'" class="demo-row"><dzs-button @click="status = '默认按钮 click'">默认按钮</dzs-button><dzs-button type="primary" @click="status = '主要按钮 click'">主要按钮</dzs-button><dzs-button type="success" @click="status = '成功按钮 click'">成功按钮</dzs-button><dzs-button type="warning" @click="status = '警告按钮 click'">警告按钮</dzs-button><dzs-button type="danger" @click="status = '危险按钮 click'">危险按钮</dzs-button><dzs-button type="info" @click="status = '信息按钮 click'">信息按钮</dzs-button></div>
    <div v-else-if="variant === 'appearance'" class="demo-row"><dzs-button type="primary" plain @click="status = '朴素按钮 click'">朴素按钮</dzs-button><dzs-button type="primary" round @click="status = '圆角按钮 click'">圆角按钮</dzs-button><dzs-button type="primary" text @click="status = '文字按钮 click'">文字按钮</dzs-button><dzs-button type="primary" circle aria-label="新建" @click="status = '圆形按钮 click'"><template #icon-left>＋</template></dzs-button></div>
    <div v-else-if="variant === 'icons'" class="demo-row">
      <dzs-button type="primary" @click="status = '左侧图标 click'"><template #icon-left>＋</template>新建项目</dzs-button>
      <dzs-button type="primary" plain @click="status = '右侧图标 click'">下一步<template #icon-right>→</template></dzs-button>
      <dzs-button @click="status = '左右图标 click'"><template #icon-left>↓</template>下载文件<template #icon-right>↗</template></dzs-button>
    </div>
    <div v-else-if="variant === 'loading'" class="demo-row"><dzs-button type="primary" :loading="loading" loading-text="提交中…" @click="submit">提交表单</dzs-button><dzs-button :loading="loading" @click="submit">保留原文字</dzs-button></div>
    <div v-else-if="variant === 'sizes'" class="demo-row"><dzs-button v-for="size in (['large', 'default', 'medium', 'small', 'mini'] as const)" :key="size" :size="size" @click="status = 'size: ' + size">{{ size }}</dzs-button></div>
    <div v-else class="demo-row"><dzs-button disabled>默认禁用</dzs-button><dzs-button type="primary" disabled>主要禁用</dzs-button><dzs-button type="primary" plain disabled>朴素禁用</dzs-button></div>
    <div v-if="variant !== 'disabled'" class="demo-status" aria-live="polite">{{ status }}</div>
  </div>
</template>
