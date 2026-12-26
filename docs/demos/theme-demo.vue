<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { generateTheme, setTheme } from '../../src/tools/color'
const primary = ref('#409eff')
const colors = ['#409eff', '#7254f3', '#16a085', '#ff6b6b']
const theme = computed(() => Object.entries(generateTheme(primary.value)))
function update(value: string) { primary.value = value; setTheme(value) }
onMounted(() => { primary.value = getComputedStyle(document.documentElement).getPropertyValue('--el-color-primary').trim() || '#409eff' })
</script>
<template>
  <div class="demo-box"><h3>全站主题同步</h3><div class="demo-row"><div class="demo-colors"><button v-for="color in colors" :key="color" :style="{ background: color }" :aria-label="'切换为 ' + color" @click="update(color)">{{ primary === color ? '✓' : '' }}</button></div><label>自定义 <input type="color" :value="primary" aria-label="自定义主题色" @input="update(($event.target as HTMLInputElement).value)" /></label><code>{{ primary }}</code></div><p>dzs-ui 自定义按钮</p><div class="demo-row"><dzs-button type="primary">主要按钮</dzs-button><dzs-button type="primary" plain>朴素按钮</dzs-button><dzs-button type="primary" disabled>禁用状态</dzs-button></div><p>Element Plus 原生组件</p><div class="demo-row"><el-button type="primary">原生按钮</el-button><el-button type="primary" plain>原生朴素</el-button><el-button type="primary" disabled>原生禁用</el-button></div><div class="demo-palette"><div v-for="[key, value] in theme" :key="key"><span :style="{ background: value }"/><code>{{ value }}</code></div></div><p>文档站链接、导航和两组按钮同时变色。所选主题在本次浏览期间保留。</p></div>
</template>
