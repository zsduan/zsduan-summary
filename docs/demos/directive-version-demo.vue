<script setup lang="ts">
import { reactive } from 'vue'
import { createVersionDirective } from '../../src/directives'
const options = reactive({ currentVersion: '1.0.0', isDev: false })
const vVersion = createVersionDirective(options)
const entries = [
  { required: '0.9.0', label: '基础功能（需要 0.9.0）' },
  { required: '1.0.0', label: '正式功能（需要 1.0.0）' },
  { required: '1.1.0', label: '新增功能（需要 1.1.0）' },
  { required: '1.0.0-alpha.1', label: 'Alpha 版本：默认隐藏' },
]
</script>

<template>
  <div class="demo-box version-demo">
    <div class="version-demo__controls">
      <span>当前版本</span>
      <el-select v-model="options.currentVersion" style="width: 140px"><el-option v-for="version in ['0.8.0', '1.0.0', '1.1.0']" :key="version" :label="version" :value="version" /></el-select>
      <el-switch v-model="options.isDev" active-text="开发模式（全部显示）" />
    </div>
    <div :key="options.currentVersion + options.isDev" class="version-demo__rows">
    <div v-for="entry in entries" :key="entry.required" v-version="entry.required" class="version-demo__item">
      <span>{{ entry.label }}</span><code>{{ entry.required }}</code>
    </div>
    </div>
    <small>切换版本观察内容显隐；开启开发模式后所有内容都会显示。</small>
  </div>
</template>

<style scoped>
.version-demo { display: grid; gap: 10px; }
.version-demo__controls { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; }
.version-demo__rows { display: grid; gap: 10px; }
.version-demo__current { margin: 0 0 4px; }
.version-demo__item { display: flex; justify-content: space-between; gap: 12px; padding: 10px 12px; border: 1px solid var(--el-border-color-lighter); border-radius: 6px; background: var(--el-fill-color-light); }
.version-demo small { color: var(--el-text-color-secondary); }
</style>
