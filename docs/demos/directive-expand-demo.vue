<script setup lang="ts">
import { ref } from 'vue'
const expanded = ref(false)
const extra = ref(false)
</script>

<template>
  <div class="demo-box expand-demo">
    <div class="expand-demo__actions">
      <dzs-button type="primary" @click="expanded = !expanded">{{ expanded ? '收起内容' : '展开内容' }}</dzs-button>
      <dzs-button @click="extra = !extra">{{ extra ? '减少内容' : '增加内容' }}</dzs-button>
    </div>
    <div v-dzs-auto-expand="expanded" class="expand-demo__content">
      <p>这块区域会按实际内容高度展开和收起。</p>
      <p v-if="extra">这是额外的一段内容，用于观察展开区域的高度变化。</p>
    </div>
    <small>当前状态：{{ expanded ? '已展开' : '已收起' }} · 内容：{{ extra ? '两行' : '一行' }}</small>
  </div>
</template>

<style scoped>
.expand-demo { display: grid; gap: 12px; }
.expand-demo__actions { display: flex; flex-wrap: wrap; gap: 8px; }
.expand-demo__content { border: 1px solid var(--el-border-color-lighter); border-radius: 6px; background: var(--el-fill-color-light); }
.expand-demo__content p { margin: 0; padding: 12px; }
.expand-demo small { color: var(--el-text-color-secondary); }
</style>
