<script setup lang="ts">
import { computed, h, nextTick, onBeforeUnmount, ref } from 'vue'
import { DzsButton } from '../../src/components/dzs-button'
import { DzsTable } from '../../src/components/dzs-table'
import type { DzsTableChange, DzsTableExpose, DzsTablePageChange, TableHeader } from '../../src'
import { tableDemoRows } from './table-data'
import type { TableDemoRow } from './table-data'

const props = withDefaults(defineProps<{ variant?: 'basic' | 'slots' | 'render' | 'selection' | 'pagination' | 'tools' | 'tree' | 'grouped' | 'native' | 'states' }>(), { variant: 'basic' })
const table = ref<DzsTableExpose>()
const allRows = ref(tableDemoRows(props.variant === 'pagination' ? 32 : 4))
const page = ref(1)
const size = ref(10)
const loading = ref(false)
const empty = ref(false)
const border = ref(true)
const selected = ref<number[]>([])
const message = ref('可以操作上方按钮或表格。')
const toolQuery = ref('')
const visible = ref(true)
let timer: ReturnType<typeof setTimeout> | undefined
onBeforeUnmount(() => clearTimeout(timer))
const treeRows = computed(() => [{ ...allRows.value[0], name: '研发团队', nodes: [allRows.value[1], allRows.value[2]] }, { ...allRows.value[3], name: '产品团队' }])
const rows = computed(() => empty.value ? [] : props.variant === 'pagination' ? allRows.value.slice((page.value - 1) * size.value, page.value * size.value) : props.variant === 'tree' ? treeRows.value : allRows.value)
const baseHeaders: TableHeader<TableDemoRow>[] = [
  { key: 'name', label: '姓名', props: { minWidth: 120 } },
  { key: 'profile.city', label: '城市', props: { minWidth: 100 } },
  { key: 'department', label: '部门', props: { minWidth: 110 } },
  { key: 'amount', label: '金额', props: { minWidth: 100, sortable: true } },
]
function toggle(row: TableDemoRow) { const original = allRows.value.find(item => item.id === row.id); if (original) original.enabled = !original.enabled }
const headers = computed<TableHeader<TableDemoRow>[]>(() => {
  if (props.variant === 'render') return [baseHeaders[0], { key: 'enabled', label: '状态（render）', render: row => h('span', { class: ['table-demo-tag', row.enabled ? 'is-enabled' : 'is-disabled'] }, row.enabled ? '启用' : '停用') },
    { key: 'renderAction', label: '函数返回按钮', props: { minWidth: 160 }, render: (row, { $index }) => h(DzsButton, { type: 'primary', text: true, onClick: () => { toggle(row); message.value = `第 ${$index + 1} 行状态已改变` } }, () => '切换 ' + row.name) }]
  if (props.variant === 'grouped') return [{ key: 'id', label: '序号', width: 75 }, { label: '用户信息', key: 'group', children: [baseHeaders[0], baseHeaders[1]] }, { ...baseHeaders[3], renderHeader: () => h('span', { title: '金额单位为人民币元' }, '金额（元） ⓘ') }]
  if (props.variant === 'slots') return [baseHeaders[0], { key: 'enabled', label: '状态', isSlot: true }, { key: 'profile.city', label: '城市（动态插槽）', isSlot: true }]
  if (props.variant === 'native') return [baseHeaders[0], { ...baseHeaders[1], props: { minWidth: 110, filters: [{ text: '杭州', value: '杭州' }, { text: '上海', value: '上海' }], filterMethod: (value: string, row: TableDemoRow) => row.profile.city === value } }, { ...baseHeaders[3], props: { sortable: true, minWidth: 140, formatter: (row: TableDemoRow) => '¥ ' + row.amount.toFixed(2) } }]
  return baseHeaders
})
const nativeOptions = computed(() => ({ rowKey: 'id', ...(props.variant === 'tree' ? { treeProps: { children: 'nodes' }, defaultExpandAll: true } : {}), ...(props.variant === 'native' ? { showSummary: true, highlightCurrentRow: true } : {}) }))
function changed(event: DzsTableChange) { message.value = event.title + '：' + JSON.stringify(event.data) }
function rowClicked(row: Record<string, unknown>) { if (props.variant === 'native') message.value = '原生 row-click：' + row.name }
function pageChanged(event: DzsTablePageChange) { if (event.status === 'size') page.value = 1; message.value = `分页事件 ${event.status}=${event.data}，当前显示第 ${page.value} 页` }
async function selectRows() { await table.value?.setSelection([allRows.value[0], allRows.value[2]]); message.value = '按 row-key 选中第 1、3 行，重复点击不会反选。' }
function refresh() { allRows.value = tableDemoRows(); allRows.value[0].name = '新数据'; message.value = '数据已刷新，搜索使用的是新列表。' }
function load() { clearTimeout(timer); loading.value = true; timer = setTimeout(() => { loading.value = false; message.value = '加载完成' }, 800) }
async function filter() { await nextTick(); table.value?.search(toolQuery.value, 'name') }
</script>

<template>
  <div class="demo-box migration-demo table-demo vp-raw">
    <div v-if="variant === 'selection'" class="demo-row">
      <dzs-button @click="selectRows">选中第 1、3 行</dzs-button><dzs-button @click="table?.setSelection()">清空选择</dzs-button>
      <span>已选 ID：{{ selected.join('、') || '无' }}；第 2 行不可选</span>
    </div>
    <div v-if="variant === 'tools'" class="demo-row">
      <label>搜索姓名 <input v-model="toolQuery" placeholder="输入张三或新数据" @input="filter" /></label>
      <dzs-button @click="refresh">刷新列表</dzs-button>
      <dzs-button @click="visible = !visible; table?.setVisibleColumns(visible ? ['name', 'profile.city', 'department', 'amount'] : ['name', 'amount'])">{{ visible ? '只显示姓名和金额' : '恢复所有列' }}</dzs-button>
      <dzs-button @click="table?.setDensity('mini')">紧凑行高</dzs-button><dzs-button @click="table?.setDensity('')">恢复行高</dzs-button>
    </div>
    <div v-if="variant === 'states'" class="demo-row"><dzs-button @click="empty = !empty">{{ empty ? '恢复数据' : '清空列表' }}</dzs-button><dzs-button :loading="loading" @click="load">模拟加载</dzs-button><label><input v-model="border" type="checkbox" />边框</label></div>
    <dzs-table ref="table" v-model:current-page="page" v-model:page-size="size" :table-header="headers" :list="rows" :border="border" :table-options="nativeOptions" :loading="loading" :height="variant === 'native' ? 230 : undefined"
      :show-checkbox="variant === 'selection'" :selection-option="{ reserveSelection: true }" :show-sider="variant === 'tools' || variant === 'basic' || variant === 'tree'" :show-page="variant === 'pagination'" :total="variant === 'pagination' ? allRows.length : 0"
      :operation="variant === 'basic' ? ['edit', 'detail', 'delete'] : []" :operation-option="{ fixed: 'right', width: variant === 'slots' ? 200 : 190 }" :footer-position="variant === 'pagination' ? 'left' : 'right'"
      @change="changed" @on-page-change="pageChanged" @selection-change="selected = $event.map(row => Number(row.id))" @sider-search="message = '搜索结果：' + $event.length + ' 行'" @height-change="message = '行高：' + ($event || '自动')" @row-click="rowClicked">
      <template v-if="variant === 'slots'" #enabled="{ row, $index }"><dzs-button text type="primary" @click="toggle(row as TableDemoRow)">{{ row.enabled ? '启用' : '停用' }}（第 {{ $index + 1 }} 行）</dzs-button></template>
      <template v-if="variant === 'slots'" #enabledHeader><strong>状态（自定义表头）</strong></template>
      <template v-if="variant === 'slots'" #['profile.city']="{ value }"><span class="table-demo-tag">{{ value }}</span></template>
      <template v-if="variant === 'slots'" #button="{ row }"><dzs-button text type="primary" @click="message = '查看 ' + row.name">查看</dzs-button><dzs-button text @click="message = '归档 ' + row.name">归档</dzs-button></template>
      <template v-if="variant === 'states'" #empty><span>暂时没有数据，点击“恢复数据”继续。</span></template>
      <template v-if="variant === 'native'" #append><div class="table-demo-append">append：金额列可排序；城市列可筛选；点击行查看原生事件。</div></template>
    </dzs-table>
    <div class="demo-status" aria-live="polite">{{ message }}</div>
  </div>
</template>
