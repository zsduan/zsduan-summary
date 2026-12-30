<script setup lang="ts">
import { computed, ref } from 'vue'

const keyword = ref('Vue')
const titles = ['Vue 3 表单开发', '在 Vue 中使用 dzs-ui 指令', 'JavaScript 正则示例 a+b', 'Vue 与 TypeScript']
const results = computed(() => titles.filter((title) => title.toLowerCase().includes(keyword.value.toLowerCase())))
</script>

<template>
  <div class="demo-box">
    <div class="demo-row">
      <label>关键词 <input v-model="keyword" type="search" placeholder="试试 Vue 或 a+b" /></label>
    </div>
    <ul v-if="results.length">
      <li v-for="title in results" :key="title" v-highlight="keyword">{{ title }}</li>
    </ul>
    <p v-else>没有匹配的文章</p>
  </div>
</template>
