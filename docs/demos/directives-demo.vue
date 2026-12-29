<script setup lang="ts">
import { ref } from 'vue'
const inputValue = ref('')
const debouncedValue = ref('还没有触发')
const clicks = ref(0)
function saveInput(event: Event) { debouncedValue.value = (event.target as HTMLInputElement).value || '输入为空' }
</script>

<template>
  <div class="demo-box directive-demo">
    <label>防抖输入 <el-input v-model="inputValue" v-dzs-debounce="{ time: 500, event: 'input', callback: saveInput }" placeholder="停止输入 500ms 后更新" /></label>
    <p>防抖结果：{{ debouncedValue }}</p>
    <dzs-button v-dzs-throttle="{ time: 1000, event: 'click', callback: () => clicks++ }">节流点击（1 秒一次）</dzs-button>
    <span>执行次数：{{ clicks }}</span>
  </div>
</template>

<style scoped>
.directive-demo { display: grid; gap: 12px; }
.directive-demo label { display: grid; gap: 8px; max-width: 420px; }
.directive-demo__panel { padding: 12px; border-radius: 6px; background: var(--el-fill-color-light); }
</style>
