<script setup lang="ts">
import { computed, ref } from 'vue'
import search from '../../src/tools/search'

const props = defineProps<{ mode: 'key' | 'no-key' | 'tree' | 'exact' }>()
const keyword = ref(props.mode === 'tree' ? '桂花园' : '重庆')
const selectedKey = ref<'name' | 'pinyin'>('name')
const cities = [{ name: '重庆', pinyin: 'chongqing' }, { name: '北京', pinyin: 'beijing' }, { name: '天津', pinyin: 'tianjin' }, { name: '上海', pinyin: 'shanghai' }]
const tree = [{ name: '重庆', pinyin: 'chongqing', children: [{ name: '渝中', pinyin: 'yuzhong', children: [{ name: '桂花园街道', pinyin: 'guihuayuan' }, { name: '渝北', pinyin: 'yubei' }] }] }, { name: '北京', pinyin: 'beijing', children: [{ name: '朝阳', pinyin: 'chaoyang' }, { name: '海淀', pinyin: 'haidian' }] }]
const result = computed(() => {
  if (props.mode === 'key') return search({ data: cities, keyword: keyword.value, key: selectedKey.value })
  if (props.mode === 'no-key') return search({ data: cities, keyword: keyword.value })
  if (props.mode === 'tree') return search({ data: tree, keyword: keyword.value, key: selectedKey.value, childrenKey: 'children' })
  return search({ data: cities, keyword: keyword.value, key: selectedKey.value, exact: true })
})
</script>

<template>
  <div class="search-tool-demo">
    <div class="search-tool-demo__controls">
      <el-select v-if="mode !== 'no-key'" v-model="selectedKey" aria-label="选择搜索字段">
        <el-option label="名称（name）" value="name" />
        <el-option label="拼音（pinyin）" value="pinyin" />
      </el-select>
      <el-input v-model="keyword" placeholder="请输入搜索内容" clearable />
    </div>
    <pre class="search-tool-demo__result">{{ JSON.stringify(result, null, 2) }}</pre>
  </div>
</template>

<style scoped>
.search-tool-demo { display: grid; gap: 10px; }
.search-tool-demo__controls { display: flex; gap: 8px; }
.search-tool-demo__controls .el-select { width: 170px; flex: 0 0 170px; }
.search-tool-demo__controls .el-input { flex: 1; min-width: 0; }
.search-tool-demo__result { margin: 0; padding: 12px; max-height: 220px; overflow: auto; border-radius: 6px; background: var(--el-fill-color-light); white-space: pre-wrap; font: 12px/1.6 ui-monospace, Consolas, monospace; }
@media (max-width: 520px) { .search-tool-demo__controls { flex-direction: column; } .search-tool-demo__controls .el-select { width: 100%; flex-basis: auto; } }
</style>
