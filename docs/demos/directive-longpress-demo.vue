<script setup lang="ts">
import { ref } from 'vue'
const messages = ref<string[]>([])
function onLongpress(event: PointerEvent) {
  messages.value = [`长按触发（${event.pointerType || 'pointer'}），时间 ${new Date().toLocaleTimeString()}`, ...messages.value].slice(0, 3)
}
</script>

<template>
  <div class="demo-box longpress-demo">
    <dzs-button v-longpress:650="onLongpress" class="longpress-demo__target">按住 650ms 触发</dzs-button>
    <small>移动超过 10px 或提前松开会取消，支持鼠标和触屏。</small>
    <div class="longpress-demo__result"><strong>触发记录</strong><span v-if="!messages.length">还没有长按</span><ol v-else><li v-for="(message, index) in messages" :key="index">{{ message }}</li></ol></div>
  </div>
</template>

<style scoped>
.longpress-demo { display: grid; gap: 14px; }
.longpress-demo__target { min-height: 104px; border: 1px dashed var(--el-border-color); border-radius: 8px; background: var(--el-fill-color-light); color: var(--el-text-color-primary); cursor: pointer; touch-action: pan-y; user-select: none; }
.longpress-demo__target small { color: var(--el-text-color-secondary); }
.longpress-demo__result { display: grid; gap: 6px; }
.longpress-demo__result ol { margin: 0; padding-left: 22px; }
</style>
