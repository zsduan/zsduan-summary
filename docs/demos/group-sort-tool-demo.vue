<script setup lang="ts">
import { computed, ref } from 'vue'
import { groupSort } from '../../src/tools/group-sort'

const action = ref<'sort' | 'group'>('sort')
const key = ref<'age' | 'name' | 'department'>('age')
const order = ref<'asc' | 'desc'>('asc')
const people = [
  { name: '张三', age: 18, department: '研发' },
  { name: '李四', age: 16, department: '设计' },
  { name: '王五', age: 17, department: '研发' },
  { name: '赵六', age: 17, department: '产品' },
]
const output = computed(() => action.value === 'sort'
  ? groupSort({ list: people, key: key.value, order: order.value })
  : groupSort({ list: people, key: key.value, type: 'group' }))
</script>

<template>
  <div class="group-sort-demo">
    <div class="group-sort-demo__controls">
      <label>处理方式<el-select v-model="action"><el-option label="排序 sort" value="sort" /><el-option label="分组 group" value="group" /></el-select></label>
      <label>按字段<el-select v-model="key"><el-option label="年龄 age" value="age" /><el-option label="姓名 name" value="name" /><el-option label="部门 department" value="department" /></el-select></label>
      <label v-if="action === 'sort'">顺序<el-select v-model="order"><el-option label="升序 asc" value="asc" /><el-option label="降序 desc" value="desc" /></el-select></label>
    </div>
    <h3>原始数据</h3><pre>{{ JSON.stringify(people, null, 2) }}</pre>
    <h3>处理结果</h3><pre>{{ JSON.stringify(output instanceof Map ? Object.fromEntries(output) : output, null, 2) }}</pre>
  </div>
</template>

<style scoped>
.group-sort-demo { display: grid; gap: 12px; }
.group-sort-demo__controls { display: flex; flex-wrap: wrap; gap: 14px; }
.group-sort-demo__controls label { display: grid; gap: 5px; min-width: 160px; color: var(--el-text-color-secondary); font-size: 13px; }
.group-sort-demo h3 { margin: 4px 0 0; font-size: 14px; }
.group-sort-demo pre { max-height: 220px; overflow: auto; margin: 0; padding: 12px; border-radius: 6px; background: var(--el-fill-color-light); white-space: pre-wrap; font: 12px/1.6 ui-monospace, Consolas, monospace; }
</style>
