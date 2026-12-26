<template>
  <aside v-if="showSiders.length" class="dzs-table__sider" aria-label="表格工具">
    <el-popover v-if="showSiders.includes('search')" placement="left-start" :width="300" trigger="click" popper-class="dzs-table__popover">
      <div class="dzs-table__panel-title">搜索当前数据</div>
      <div class="dzs-table__search-fields">
        <el-select :model-value="searchKey" placeholder="选择字段" aria-label="搜索字段" @update:model-value="emit('searchKey', String($event))">
          <el-option v-for="(column, index) in searchColumns" :key="columnId(column, index)" :label="column.label || column.key" :value="column.key || String(column.props?.prop || '')" />
        </el-select>
        <el-input :model-value="query" clearable placeholder="输入关键词" aria-label="表格搜索关键词" @update:model-value="emit('search', String($event))" />
      </div>
      <p class="dzs-table__panel-note">仅筛选当前传入的 list，不请求接口。</p>
      <template #reference><button type="button" class="dzs-table__tool" aria-label="搜索当前数据"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg></button></template>
    </el-popover>
    <el-popover v-if="showSiders.includes('column')" placement="left-start" :width="260" trigger="click" popper-class="dzs-table__popover">
      <div class="dzs-table__panel-title">列设置</div>
      <div class="dzs-table__column-list">
        <el-checkbox v-for="(column, index) in columns" :key="columnId(column, index)" :model-value="!hidden.has(columnId(column, index))" @change="emit('column', columnId(column, index), Boolean($event))">{{ column.label || column.key || '未命名列' }}</el-checkbox>
      </div>
      <template #reference><button type="button" class="dzs-table__tool" aria-label="列设置"><svg viewBox="0 0 24 24"><path d="M4 5h16v14H4zM9 5v14m6-14v14" /></svg></button></template>
    </el-popover>
    <el-popover v-if="showSiders.includes('height')" placement="left-start" :width="270" trigger="click" popper-class="dzs-table__popover">
      <div class="dzs-table__panel-title">行高设置</div>
      <el-radio-group :model-value="density" @update:model-value="emit('density', $event as DzsTableDensity)">
        <el-radio-button v-for="item in densities" :key="item.value" :label="item.value" :value="item.value">{{ item.label }}</el-radio-button>
      </el-radio-group>
      <template #reference><button type="button" class="dzs-table__tool" aria-label="行高设置"><svg viewBox="0 0 24 24"><path d="M4 5h16M4 12h16M4 19h16" /></svg></button></template>
    </el-popover>
  </aside>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { columnId, leafColumns } from './helpers'
import type { DzsTableDensity, DzsTableSider, TableHeader } from './types'
defineOptions({ name: 'DzsTableSider' })
const props = defineProps<{ columns: TableHeader[]; hidden: Set<string>; showSiders: DzsTableSider[]; searchKey: string; query: string; density: DzsTableDensity }>()
const emit = defineEmits<{
  (event: 'search' | 'searchKey', value: string): void
  (event: 'column', key: string, visible: boolean): void
  (event: 'density', density: DzsTableDensity): void
}>()
const searchColumns = computed(() => leafColumns(props.columns).filter(column => column.key || column.props?.prop))
const densities: Array<{ label: string; value: DzsTableDensity }> = [{ label: '自动', value: '' }, { label: '小', value: 'mini' }, { label: '中', value: 'middle' }, { label: '大', value: 'max' }]
</script>
