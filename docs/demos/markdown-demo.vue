<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref } from 'vue'
import type { DzsMarkdownExpose, MarkdownStreamChunk } from '../../src'

withDefaults(defineProps<{ variant?: 'edit' | 'preview' | 'stream' | 'dark'; themeDark?: boolean }>(), { variant: 'edit', themeDark: false })
const dark = ref(true)
const initial = "# dzs-ui Markdown\n\n支持 **粗体**、表格、图片和代码。\n\n```ts\nconst message = 'Hello Vue 3'\nconsole.log(message)\n```\n\n| 组件 | 状态 |\n| --- | --- |\n| Markdown | 已就绪 |"
const value = ref(initial)
const streamText = ref('')
const chunks = ref<MarkdownStreamChunk[]>([])
const streaming = ref(false)
const markdown = ref<DzsMarkdownExpose>()
const status = ref('可编辑内容，或使用工具栏保存。')
let timer: ReturnType<typeof setInterval> | undefined
async function startStream() {
  clearInterval(timer); streaming.value = false; chunks.value = []; streamText.value = ''
  await nextTick()
  markdown.value?.resetStream(); streaming.value = true
  const messages = ['## 流式输出示例\n\n', '内容分段到达，', '组件会逐字展示。\n\n', '**不会修改传入的 streamList。**']
  let index = 0
  timer = setInterval(() => {
    chunks.value.push(index < messages.length ? { message: messages[index++] } : { isEnd: true })
    if (index >= messages.length && chunks.value.at(-1)?.isEnd) clearInterval(timer)
  }, 180)
}
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div class="demo-box migration-demo">
    <template v-if="variant === 'stream'">
      <div class="demo-row"><dzs-button type="primary" @click="startStream">开始／重新演示流式输出</dzs-button></div>
      <dzs-markdown ref="markdown" v-model="streamText" :dark="themeDark" :ai-stream="streaming" :stream-list="chunks" :typing-speed="12" is-preview :code-style="themeDark ? 'dark' : 'github'" @stream-end="status = '流式输出完成'" />
      <div class="demo-status">{{ status }}</div>
    </template>
    <template v-else>
      <div v-if="variant === 'dark'" class="demo-row"><el-switch v-model="dark" active-text="暗黑模式" /></div>
      <dzs-markdown v-model="value" :dark="variant === 'dark' ? dark : themeDark" :is-preview="variant === 'preview'" :height="variant === 'preview' ? 'auto' : '380px'" :code-style="variant === 'preview' && !themeDark ? 'github' : 'dark'" @save="status = '已保存，共 ' + $event.length + ' 个字符'" />
      <div v-if="variant === 'edit'" class="demo-status">{{ status }}</div>
    </template>
  </div>
</template>
