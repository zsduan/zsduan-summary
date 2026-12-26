<script setup lang="tsx">
import { ref } from 'vue'
import { DzsButton } from '../../src/components/dzs-button'
import { DzsTable } from '../../src/components/dzs-table'
import type { TableHeader } from '../../src'

interface Row extends Record<string, unknown> { id: number; name: string; count: number }
const rows = ref<Row[]>([{ id: 1, name: 'Vue 单文件组件', count: 0 }, { id: 2, name: 'TSX 动态单元格', count: 2 }])
const headers: TableHeader<Row>[] = [
  { label: '名称', key: 'name' },
  { label: 'render 返回 div', key: 'count', render: row => <div class="table-demo-tag">当前计数：{row.count}</div> },
  { label: '交互按钮', key: 'actions', render: (row, { $index }) => <DzsButton type="primary" text onClick={() => { rows.value[$index].count++ }}>给 {row.name} +1</DzsButton> },
]
</script>
<template>
  <div class="demo-box table-demo vp-raw"><dzs-table :list="rows" :table-header="headers" :show-sider="false" :show-operation="false" :show-page="false" border /></div>
</template>
