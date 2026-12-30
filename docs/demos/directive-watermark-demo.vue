<script setup lang="ts">
import { ref } from 'vue'

const text = ref('dzs-ui · 内部资料')
</script>

<template>
  <div class="demo-box">
    <div class="demo-row">
      <label>水印文字 <input v-model="text" placeholder="输入单行文字" /></label>
      <dzs-button @click="text = ''">清空</dzs-button>
    </div>
    <div v-dzs-watermark="text" class="document">
      <strong>项目周报</strong>
      <p>本周完成了搜索功能和表单校验，下周开始验收。</p>
      <p>水印仅覆盖这份周报，正文仍可选中和复制。</p>
    </div>
  </div>
</template>

<style scoped>
.document {
  min-height: 200px;
  padding: 24px;
  border: 1px solid var(--el-border-color);
  border-radius: 8px;
  background: var(--el-fill-color-lighter);
}
</style>
