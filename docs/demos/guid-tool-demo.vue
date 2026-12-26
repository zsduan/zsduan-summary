<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { guid } from '../../src/tools/guid'

const currentId = ref('')
const history = ref<string[]>([])
function create() {
  currentId.value = guid()
  history.value.unshift(currentId.value)
  history.value = history.value.slice(0, 4)
}
onMounted(create)
</script>

<template>
  <div class="guid-tool-demo">
    <div class="guid-tool-demo__row"><code>{{ currentId }}</code><el-button type="primary" @click="create">重新生成 GUID</el-button></div>
    <p>页面打开时自动生成；每点击一次都会生成一个新 GUID。</p>
    <ul><li v-for="id in history" :key="id"><code>{{ id }}</code></li></ul>
  </div>
</template>

<style scoped>
.guid-tool-demo { display: grid; gap: 10px; }
.guid-tool-demo__row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
.guid-tool-demo code { padding: 10px 12px; border-radius: 6px; background: var(--el-fill-color-light); overflow-wrap: anywhere; }
.guid-tool-demo p { margin: 0; color: var(--el-text-color-secondary); font-size: 13px; }
.guid-tool-demo ul { display: grid; gap: 6px; margin: 0; padding-left: 20px; }
</style>
