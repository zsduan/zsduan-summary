<script setup lang="ts">
import { ref } from 'vue'
import type { DzsResizeInfo } from 'dzs-ui/directives'

const percent = ref(75)
const size = ref('')

function onResize({ width, height, offsetWidth, offsetHeight }: DzsResizeInfo) {
  size.value = `内容区 ${Math.round(width)} × ${Math.round(height)} px　含内边距和边框 ${offsetWidth} × ${offsetHeight} px`
}
</script>

<template>
  <div class="demo-box">
    <div class="demo-row">
      <label>宽度 <input v-model.number="percent" type="range" min="35" max="100" /> {{ percent }}%</label>
    </div>
    <div v-dzs-resize="onResize" class="resize-box" :style="{ width: percent + '%' }">拖动滑块改变宽度</div>
    <div class="demo-status">{{ size }}</div>
  </div>
</template>

<style scoped>
.resize-box {
  box-sizing: border-box;
  padding: 20px;
  border: 1px solid var(--el-color-primary);
  border-radius: 8px;
  color: var(--el-color-primary);
  background: var(--el-color-primary-light-9);
}
</style>
